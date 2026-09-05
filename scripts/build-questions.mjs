import fs from 'node:fs';

const source = JSON.parse(fs.readFileSync('tmp-extracted.json', 'utf8'));
const body = source.pages
  .filter((page) => page.page < 31)
  .map((page) => page.text)
  .join('\n')
  .replace(/^\s*\d{1,2}\s*$/gm, '')
  .replace(/^\s*A\s*$/gm, '')
  .replace(/[□■]/g, '')
  .replace(/\r/g, '');

const starts = [...body.matchAll(/(?:^|\n)Câu\s+(\d+)\.\s*/g)];
const tidy = (value) => value.replace(/\s*\n\s*/g, ' ').replace(/\s+/g, ' ').trim();

const sectionFor = (number) => {
  if (number <= 49) return 'Hệ điều hành';
  if (number <= 96) return 'Microsoft Word';
  return 'LaTeX';
};

const questions = starts.map((start, index) => {
  const number = Number(start[1]);
  const end = starts[index + 1]?.index ?? body.length;
  const block = body.slice(start.index + start[0].length, end);
  const solutionIndex = block.indexOf('Lời giải.');
  const promptAndOptions = solutionIndex >= 0 ? block.slice(0, solutionIndex) : block;
  const explanationBlock = solutionIndex >= 0 ? block.slice(solutionIndex + 'Lời giải.'.length) : '';
  const answerMatch = explanationBlock.match(/Chọn đáp án\s+([A-D])/);
  const explanation = tidy(explanationBlock.slice(0, answerMatch?.index ?? explanationBlock.length)) || `Đáp án đúng là ${answerMatch?.[1] ?? ''}.`;

  const optionMatches = [...promptAndOptions.matchAll(/(?:^|\n|\s)([A-D])\s*\.\s+/g)];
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
    answer: answerMatch?.[1] ?? '',
    explanation,
  };
});

const issues = questions.filter((question) => question.options.length !== 4 || !question.answer || !question.prompt);
if (questions.length !== 140 || issues.length) {
  console.error(JSON.stringify({ count: questions.length, issues: issues.map((q) => ({ id: q.id, options: q.options.length, answer: q.answer })) }, null, 2));
  process.exit(1);
}

const output = `export type QuizQuestion = {\n  id: number;\n  section: 'Hệ điều hành' | 'Microsoft Word' | 'LaTeX';\n  prompt: string;\n  options: { label: string; text: string }[];\n  answer: string;\n  explanation: string;\n};\n\nexport const questions: QuizQuestion[] = ${JSON.stringify(questions, null, 2)};\n`;
fs.writeFileSync('app/questions.ts', output);
console.log(`Built ${questions.length} questions (${questions.filter((q) => q.section === 'Hệ điều hành').length}/${questions.filter((q) => q.section === 'Microsoft Word').length}/${questions.filter((q) => q.section === 'LaTeX').length}).`);
