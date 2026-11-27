import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { questions } from '../app/questions.ts';

const pdf = process.argv[2] ?? 'NoiDungOnTapLyThuyet-THUD.pdf';
// Use Poppler as an independent check of the PDF.js import.
const text = execFileSync('pdftotext', ['-layout', '-enc', 'UTF-8', pdf, '-'], {
  encoding: 'utf8',
  stdio: ['ignore', 'pipe', 'pipe'],
});
const [body, answerTable] = text.split('BẢNG ĐÁP ÁN CÂU HỎI TRẮC NGHIỆM');
assert.ok(answerTable, 'Missing answer table');
const answerEntries = [...answerTable.matchAll(/\b(\d+)\s+([A-D])\b/g)];
const answerKey = new Map(answerEntries.map(([, number, answer]) => [Number(number), answer]));
const questionText = body
  .replace(/^[ \t]*\d+[ \t]*\r?$(?=\n\f)/gm, '')
  .replace(/\f/g, '\n')
  .replace(/^[ \t]*PHẦN [IVX]+\..*$/gm, '');
const sourceBlocks = [...questionText.matchAll(/^[ \t]*Câu (\d+)\.\s*([\s\S]*?)(?=^[ \t]*Câu \d+\.|(?![\s\S]))/gm)];

assert.equal(questions.length, 140);
assert.equal(sourceBlocks.length, questions.length);
assert.equal(answerEntries.length, questions.length);
assert.equal(answerKey.size, questions.length);

const normalize = (value) =>
  value
    .normalize('NFC')
    .replace(/\bLATEX\b/g, 'LaTeX')
    .replace(/\bWin-\s+dows\b/g, 'Windows')
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,;:?!%)])/g, '$1')
    .replace(/([(])\s+/g, '$1')
    .trim();

const mismatches = [];
const duplicateOptions = [];
for (const [index, question] of questions.entries()) {
  const [, number, block] = sourceBlocks[index];
  assert.equal(question.id, index + 1);
  assert.equal(question.id, Number(number));
  const [questionAndOptions, solution] = block.split(/^Lời giải\.\s*/m);
  const inlineAnswer = solution.match(/^Chọn đáp án\s+([A-D])/m);
  assert.ok(inlineAnswer, 'Missing inline answer for question ' + question.id);
  assert.equal(question.answer, inlineAnswer[1], 'Inline answer for question ' + question.id);
  assert.equal(question.answer, answerKey.get(question.id), 'Answer table for question ' + question.id);

  const fields = questionAndOptions.split(/(?:^[ \t]*|[ \t]+)([A-D])\.[ \t]+/m);
  assert.equal(fields.length, 9, 'PDF option count for question ' + question.id);
  assert.equal(question.options.length, 4, 'Website option count for question ' + question.id);
  const compare = (field, website, pdfText) => {
    if (normalize(website) !== normalize(pdfText)) {
      mismatches.push({ id: question.id, field, website: normalize(website), pdf: normalize(pdfText) });
    }
  };
  compare('prompt', question.prompt, fields[0]);
  for (const [offset, option] of question.options.entries()) {
    assert.equal(option.label, fields[offset * 2 + 1]);
    compare(option.label, option.text, fields[offset * 2 + 2]);
  }
  compare('explanation', question.explanation, solution.slice(0, inlineAnswer.index));

  if (new Set(question.options.map((option) => normalize(option.text))).size < 4) {
    duplicateOptions.push(question.id);
  }
}

if (mismatches.length) {
  console.error(JSON.stringify(mismatches, null, 2));
  process.exitCode = 1;
} else {
  console.log('Verified 140 prompts, 560 options, 140 explanations, and 140 answers against the PDF.');
}
console.log('Question numbers with duplicate option text in the source:', duplicateOptions);
