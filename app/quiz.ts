import type { QuizQuestion } from './questions';

export type Mode = 'practice' | 'exam';
export type QuestionOrder = 'pdf' | 'shuffle';

function shuffle<T>(values: T[]): T[] {
  const result = [...values];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

export function selectQuiz(pool: QuizQuestion[], count: number, mode: Mode, order: QuestionOrder) {
  if (mode === 'practice' && order === 'pdf') return pool.slice(0, count);

  const selected = shuffle(pool).slice(0, count);
  if (mode === 'practice') return selected;

  return selected.map((question) => {
    // Retain the source labels when two options have identical text.
    if (new Set(question.options.map((option) => option.text)).size !== question.options.length) return question;

    const options = shuffle(question.options);
    const answerIndex = options.findIndex((option) => option.label === question.answer);
    return {
      ...question,
      options: options.map((option, index) => ({ label: 'ABCD'[index], text: option.text })),
      answer: 'ABCD'[answerIndex],
    };
  });
}

export function sourceNote(question: QuizQuestion) {
  if (question.id === 135) {
    return 'PDF ghi đáp án C nhưng phương án C in \\ref{cap:system}, giống phương án B. Lệnh đúng theo lời giải là \\ref{fig:system}, không có trong các phương án.';
  }
}
