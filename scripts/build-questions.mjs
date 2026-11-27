import fs from 'node:fs';

const source = JSON.parse(fs.readFileSync('tmp-extracted.json', 'utf8'));
const questionText = source.pages
  .filter((page) => page.page <= 30)
  .map((page) => page.text)
  .join('\n')
  .replace(/^\s*\d{1,2}\s*$/gm, '')
  .replace(/^\s*A\s*$/gm, '')
  .replace(/[□■]/g, '')
  .replace(/\r/g, '');

const answerPage = source.pages.find((page) => page.page === 31)?.text ?? '';
const answerKey = new Map(
  [...answerPage.matchAll(/\b(\d{1,3})\s+([A-D])\b/g)].map((match) => [Number(match[1]), match[2]]),
);
const starts = [...questionText.matchAll(/(?:^|\n)Câu\s+(\d+)\.\s*/g)];
const tidy = (value) =>
  value
    .replace(/\s*\n\s*/g, ' ')
    .replace(/\s+/g, ' ')
    // pdf.js extracts the LaTeX logo's raised "A" as a separate line.
    .replace(/\bL TEX\b/g, 'LaTeX')
    // Remove a line-wrap artifact in "Windows" on page 9.
    .replace(/\bWin-\s+dows\b/g, 'Windows')
    .trim();

const sectionFor = (number) => {
  if (number <= 49) return 'Hệ điều hành';
  if (number <= 96) return 'Microsoft Word';
  return 'LaTeX';
};

const questions = starts.map((start, index) => {
  const number = Number(start[1]);
  const end = starts[index + 1]?.index ?? questionText.length;
  const block = questionText.slice(start.index + start[0].length, end);
  const solutionIndex = block.indexOf('Lời giải.');
  const promptAndOptions = solutionIndex >= 0 ? block.slice(0, solutionIndex) : block;
  const solution = solutionIndex >= 0 ? block.slice(solutionIndex + 'Lời giải.'.length) : '';
  const answerMarker = solution.search(/Chọn đáp án\s+[A-D]/);
  const explanation = tidy(solution.slice(0, answerMarker >= 0 ? answerMarker : solution.length));

  const optionMatches = [...promptAndOptions.matchAll(/(?:^|\s)([A-D])\s*\.\s+/g)];
  const firstOptionIndex = optionMatches[0]?.index ?? promptAndOptions.length;
  const prompt = tidy(promptAndOptions.slice(0, firstOptionIndex));
  const options = optionMatches.map((match, optionIndex) => {
    const valueStart = match.index + match[0].length;
    const valueEnd = optionMatches[optionIndex + 1]?.index ?? promptAndOptions.length;
    return { label: match[1], text: tidy(promptAndOptions.slice(valueStart, valueEnd)) };
  });

  return {
    id: number,
    section: sectionFor(number),
    prompt,
    options,
    answer: answerKey.get(number) ?? '',
    explanation,
  };
});

const issues = questions.filter(
  (question) => question.options.length !== 4 || !question.answer || !question.prompt,
);
if (questions.length !== 140 || answerKey.size !== 140 || issues.length) {
  console.error(
    JSON.stringify(
      {
        questionCount: questions.length,
        answerCount: answerKey.size,
        issues: issues.map((question) => ({
          id: question.id,
          options: question.options.length,
          answer: question.answer,
        })),
      },
      null,
      2,
    ),
  );
  process.exit(1);
}

const output = `export type QuizQuestion = {\n  id: number;\n  section: 'Hệ điều hành' | 'Microsoft Word' | 'LaTeX';\n  prompt: string;\n  options: { label: string; text: string }[];\n  answer: string;\n  explanation: string;\n};\n\nexport const questions: QuizQuestion[] = ${JSON.stringify(questions, null, 2)};\n`;
fs.writeFileSync('app/questions.ts', output);
console.log(
  `Built ${questions.length} questions (${questions.filter((q) => q.section === 'Hệ điều hành').length}/${questions.filter((q) => q.section === 'Microsoft Word').length}/${questions.filter((q) => q.section === 'LaTeX').length}).`,
);
