'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Award, BookOpenCheck, Check, CheckCircle2, ChevronLeft, ChevronRight, Clock3, FileQuestion, Flag, GraduationCap, LayoutGrid, ListChecks, RotateCcw, Sparkles, Timer, X, XCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { questions, type QuizQuestion } from './questions';
import { selectQuiz, sourceNote, type Mode, type QuestionOrder } from './quiz';

type Screen = 'home' | 'quiz' | 'result';
type Section = 'Tất cả' | QuizQuestion['section'];

const sections: { name: Section; count: number; tone: string; icon: typeof FileQuestion }[] = [
  { name: 'Tất cả', count: 140, tone: 'blue', icon: LayoutGrid },
  { name: 'Hệ điều hành', count: 49, tone: 'violet', icon: FileQuestion },
  { name: 'Microsoft Word', count: 47, tone: 'cyan', icon: ListChecks },
  { name: 'LaTeX', count: 44, tone: 'amber', icon: GraduationCap },
];

const formatTime = (seconds: number) => `${Math.floor(seconds / 60).toString().padStart(2, '0')}:${(seconds % 60).toString().padStart(2, '0')}`;

export default function Home() {
  const [screen, setScreen] = useState<Screen>('home');
  const [mode, setMode] = useState<Mode>('exam');
  const [questionOrder, setQuestionOrder] = useState<QuestionOrder>('pdf');
  const [section, setSection] = useState<Section>('Tất cả');
  const [amount, setAmount] = useState(40);
  const [quiz, setQuiz] = useState<QuizQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [flags, setFlags] = useState<number[]>([]);
  const [remaining, setRemaining] = useState(30 * 60);
  const [finishedSeconds, setFinishedSeconds] = useState(0);
  const [lastScore, setLastScore] = useState<number | null>(null);
  const [resultFilter, setResultFilter] = useState<'all' | 'wrong'>('all');

  const activeQuestion = quiz[current];
  const questionNumber = (question: QuizQuestion, index: number) =>
    mode === 'practice' && questionOrder === 'pdf' ? question.id : index + 1;
  const answeredCount = Object.keys(answers).length;
  const correctCount = quiz.filter((question) => answers[question.id] === question.answer).length;
  const score = quiz.length ? Math.round((correctCount / quiz.length) * 100) : 0;
  const totalSeconds = Math.max(10 * 60, Math.ceil(quiz.length * 45));

  useEffect(() => {
    const saved = window.localStorage.getItem('ontap-last-score');
    if (saved !== null) setLastScore(Number(saved));
  }, []);

  useEffect(() => {
    if (screen !== 'quiz' || mode !== 'exam') return;
    if (remaining <= 0) {
      submitQuiz();
      return;
    }
    const timer = window.setInterval(() => setRemaining((value) => value - 1), 1000);
    return () => window.clearInterval(timer);
  }, [screen, mode, remaining]);

  const availableCount = section === 'Tất cả' ? questions.length : questions.filter((q) => q.section === section).length;

  const startQuiz = () => {
    const pool = section === 'Tất cả' ? questions : questions.filter((question) => question.section === section);
    const count = Math.min(amount, pool.length);
    const selected = selectQuiz(pool, count, mode, questionOrder);
    setQuiz(selected);
    setAnswers({});
    setFlags([]);
    setCurrent(0);
    setRemaining(Math.max(10 * 60, Math.ceil(selected.length * 45)));
    setFinishedSeconds(0);
    setResultFilter('all');
    setScreen('quiz');
  };

  const submitQuiz = () => {
    const elapsed = Math.max(0, totalSeconds - remaining);
    setFinishedSeconds(elapsed);
    const finalCorrect = quiz.filter((question) => answers[question.id] === question.answer).length;
    const finalScore = quiz.length ? Math.round((finalCorrect / quiz.length) * 100) : 0;
    window.localStorage.setItem('ontap-last-score', String(finalScore));
    setLastScore(finalScore);
    setScreen('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const chooseAnswer = (label: string, question = activeQuestion) => {
    if (!question || (mode === 'practice' && answers[question.id])) return;
    setAnswers((value) => ({ ...value, [question.id]: label }));
  };

  const setSectionAndAmount = (value: Section) => {
    const count = value === 'Tất cả' ? questions.length : questions.filter((q) => q.section === value).length;
    setSection(value);
    setAmount((currentAmount) => Math.min(currentAmount, count));
  };

  useEffect(() => {
    const context = (document as Document & { modelContext?: { registerTool: (tool: unknown, options?: { signal: AbortSignal }) => void | Promise<void> } }).modelContext;
    if (!context?.registerTool) return;
    const lifecycle = new AbortController();
    void Promise.resolve(context.registerTool({
      name: 'start_quiz_session',
      title: 'Bắt đầu phiên ôn tập',
      description: 'Mở một phiên ôn tập hoặc thi thử từ ngân hàng câu hỏi Tin học ứng dụng.',
      inputSchema: {
        type: 'object',
        properties: {
          mode: { type: 'string', enum: ['practice', 'exam'] },
          section: { type: 'string', enum: ['Tất cả', 'Hệ điều hành', 'Microsoft Word', 'LaTeX'] },
          amount: { type: 'integer', minimum: 1, maximum: 140 },
          questionOrder: { type: 'string', enum: ['pdf', 'shuffle'], description: 'Thứ tự câu hỏi khi ôn tập, mặc định theo PDF.' },
        },
        required: ['mode', 'section', 'amount'],
        additionalProperties: false,
      },
      annotations: { readOnlyHint: false, untrustedContentHint: false },
      execute(input: unknown) {
        const value = input as { mode?: Mode; section?: Section; amount?: number; questionOrder?: QuestionOrder };
        if (!['practice', 'exam'].includes(value.mode ?? '') || !sections.some((item) => item.name === value.section) || !Number.isInteger(value.amount) || (value.amount ?? 0) < 1) throw new Error('Cấu hình phiên học không hợp lệ.');
        const selectedSection = value.section as Section;
        const selectedMode = value.mode as Mode;
        const pool = selectedSection === 'Tất cả' ? questions : questions.filter((question) => question.section === selectedSection);
        const selectedAmount = Math.min(value.amount as number, pool.length);
        const selectedOrder = value.questionOrder === 'shuffle' ? 'shuffle' : 'pdf';
        const selectedQuestions = selectQuiz(pool, selectedAmount, selectedMode, selectedOrder);
        setMode(selectedMode); setQuestionOrder(selectedOrder); setSection(selectedSection); setAmount(selectedAmount); setQuiz(selectedQuestions); setAnswers({}); setFlags([]); setCurrent(0); setRemaining(Math.max(10 * 60, Math.ceil(selectedQuestions.length * 45))); setFinishedSeconds(0); setResultFilter('all'); setScreen('quiz');
        return { status: 'started', mode: selectedMode, section: selectedSection, questionCount: selectedQuestions.length };
      },
    }, { signal: lifecycle.signal })).catch(() => undefined);
    return () => lifecycle.abort();
  }, []);

  if (screen === 'home') {
    return (
      <main className="app-shell">
        <header className="topbar">
          <a className="brand" href="#" aria-label="Trang chủ Ôn Tập Tin Học"><span className="brand-mark"><BookOpenCheck /></span><span><b>Ôn Tập</b><small>Tin học ứng dụng</small></span></a>
          <div className="header-badge"><Sparkles /> 140 câu hỏi từ PDF</div>
        </header>

        <section className="hero">
          <div className="eyebrow"><span /> Ngân hàng câu hỏi học phần</div>
          <h1><em>Tin học ứng dụng</em></h1>
          <p>Ôn tập theo từng chủ đề hoặc mô phỏng bài thi với bộ câu hỏi được biên soạn từ tài liệu môn Tin học ứng dụng.</p>
          <div className="hero-stats">
            <div><strong>140</strong><span>Câu hỏi</span></div><div><strong>3</strong><span>Chủ đề</span></div><div><strong>100%</strong><span>Có lời giải</span></div>
            {lastScore !== null && <div className="last-result"><strong>{lastScore}%</strong><span>Kết quả gần nhất</span></div>}
          </div>
        </section>

        <section className="setup-card" aria-labelledby="setup-title">
          <div className="setup-heading"><div><span className="step-number">01</span><div><h2 id="setup-title">Chọn hình thức học</h2><p>Bạn muốn luyện từng câu hay thi như thật?</p></div></div></div>
          <div className="mode-grid">
            <button className={`mode-card ${mode === 'practice' ? 'selected' : ''}`} onClick={() => setMode('practice')}><span className="mode-icon practice"><BookOpenCheck /></span><span><b>Ôn tập</b><small>Xem đáp án và lời giải ngay sau mỗi câu</small></span><span className="radio-dot">{mode === 'practice' && <Check />}</span></button>
            <button className={`mode-card ${mode === 'exam' ? 'selected' : ''}`} onClick={() => setMode('exam')}><span className="mode-icon exam"><Timer /></span><span><b>Thi thử</b><small>Trộn câu, đếm giờ và chấm điểm cuối bài</small></span><span className="radio-dot">{mode === 'exam' && <Check />}</span></button>
          </div>

          <div className="divider" />
          <div className="setup-heading compact"><div><span className="step-number">02</span><div><h2>Chọn nội dung</h2><p>Tập trung vào phần bạn cần cải thiện</p></div></div></div>
          <div className="section-grid">
            {sections.map((item) => { const Icon = item.icon; return <button key={item.name} className={`section-card ${section === item.name ? 'selected' : ''}`} onClick={() => setSectionAndAmount(item.name)}><span className={`section-icon ${item.tone}`}><Icon /></span><span><b>{item.name}</b><small>{item.count} câu hỏi</small></span><span className="section-check"><Check /></span></button>; })}
          </div>

          <div className="quiz-options">
            <label><span>Số lượng câu</span><select value={amount} onChange={(event) => setAmount(Number(event.target.value))}>{[...new Set([20, 40, 60, 100, availableCount, amount])].filter((value) => value <= availableCount).sort((a, b) => a - b).map((value) => <option key={value} value={value}>{value === availableCount ? `Tất cả (${value})` : `${value} câu`}</option>)}</select></label>
            {mode === 'practice' ? (
              <label>
                <span>Thứ tự câu hỏi</span>
                <select value={questionOrder} onChange={(event) => setQuestionOrder(event.target.value === 'shuffle' ? 'shuffle' : 'pdf')}>
                  <option value="pdf">Giữ nguyên theo PDF</option>
                  <option value="shuffle">Đảo câu hỏi</option>
                </select>
              </label>
            ) : <div className="time-estimate"><Clock3 /><span><b>{Math.max(10, Math.ceil(Math.min(amount, availableCount) * .75))} phút</b><small>Thời gian dự kiến</small></span></div>}
            <Button className="start-button" size="lg" onClick={startQuiz}>Bắt đầu ngay <ArrowRight /></Button>
          </div>
        </section>
        <footer>
          <p>Nguồn câu hỏi: Nội dung ôn tập lý thuyết THUD · Trường Đại học Kỹ thuật - Công nghệ Cần Thơ</p>
          <p className="mt-2 text-xs font-medium text-slate-600">© Bản quyền thuộc về Khánh Duy 2026</p>
        </footer>
      </main>
    );
  }

  if (screen === 'result') {
    return (
      <main className="result-page">
        <header className="quiz-topbar"><button className="quiz-brand" onClick={() => setScreen('home')}><BookOpenCheck /><b>Ôn Tập</b></button><span>Kết quả bài làm</span></header>
        <section className="result-hero"><div className={`score-ring ${score >= 80 ? 'great' : score >= 50 ? 'okay' : 'retry'}`}><strong>{score}</strong><span>điểm</span></div><div><p className="eyebrow-text"><Award /> Hoàn thành bài thi</p><h1>{score >= 80 ? 'Làm rất tốt!' : score >= 50 ? 'Bạn đang tiến bộ!' : 'Cùng ôn lại nhé!'}</h1><p>Bạn trả lời đúng <b>{correctCount}/{quiz.length}</b> câu. Hãy xem lại phần giải thích để nhớ kiến thức lâu hơn.</p></div></section>
        <section className="result-stats"><div><CheckCircle2 /><span><strong>{correctCount}</strong> câu đúng</span></div><div><XCircle /><span><strong>{quiz.length - correctCount}</strong> câu sai</span></div><div><Clock3 /><span><strong>{formatTime(finishedSeconds)}</strong> thời gian</span></div></section>
        <div className="result-actions"><div className="filter-tabs"><button className={resultFilter === 'all' ? 'active' : ''} onClick={() => setResultFilter('all')}>Tất cả ({quiz.length})</button><button className={resultFilter === 'wrong' ? 'active' : ''} onClick={() => setResultFilter('wrong')}>Câu sai ({quiz.length - correctCount})</button></div><div><Button variant="outline" onClick={() => setScreen('home')}><ArrowLeft /> Về trang chủ</Button><Button onClick={startQuiz}><RotateCcw /> Làm lại</Button></div></div>
        <section className="review-list">
          {quiz.map((question, index) => {
            const isCorrect = answers[question.id] === question.answer;
            if (resultFilter === 'wrong' && isCorrect) return null;
            const note = sourceNote(question);

            return (
              <article key={question.id} className={`review-card ${isCorrect ? 'correct' : 'wrong'}`}>
                <div className="review-number">{isCorrect ? <CheckCircle2 /> : <XCircle />} Câu {questionNumber(question, index)} · {question.section}</div>
                <h3>{question.prompt}</h3>
                <div className="review-answer">
                  <span>Bạn chọn: <b>{answers[question.id] || 'Chưa trả lời'}</b></span>
                  {!isCorrect && <span>Đáp án đúng: <b>{question.answer}</b></span>}
                </div>
                {question.explanation && (
                  <details>
                    <summary>Xem lời giải</summary>
                    <p>{question.explanation}</p>
                    {note && <p role="note">{note}</p>}
                  </details>
                )}
              </article>
            );
          })}
        </section>
      </main>
    );
  }

  const progress = quiz.length ? Math.round((answeredCount / quiz.length) * 100) : 0;
  return (
    <main className="quiz-page">
      <header className="quiz-topbar"><button className="quiz-brand" onClick={() => setScreen('home')}><BookOpenCheck /><b>Ôn Tập</b></button><div className="quiz-title"><strong>{mode === 'exam' ? 'Bài thi thử' : 'Ôn tập theo chủ đề'}</strong><span>{section} · {quiz.length} câu</span></div><div className={`timer ${remaining < 300 ? 'warning' : ''}`}><Clock3 /><span>{mode === 'exam' ? formatTime(remaining) : 'Tự do'}</span></div></header>
      <div className="quiz-progress"><span style={{ width: `${progress}%` }} /></div>
      <div className="quiz-layout">
        <section className="question-feed">
          <div className="exam-banner"><div><span>{mode === 'exam' ? 'ĐỀ THI TRẮC NGHIỆM' : 'BÀI ÔN TẬP'}</span><h1>Tin học ứng dụng</h1><p>{section} · {quiz.length} câu · Chọn một đáp án đúng cho mỗi câu</p></div><div className="banner-progress"><strong>{progress}%</strong><span>Hoàn thành</span></div></div>
          {quiz.map((question, index) => {
            const selected = answers[question.id];
            const revealed = mode === 'practice' && Boolean(selected);
            return <article className="question-card" id={`question-${question.id}`} key={question.id}>
              <div className="question-meta"><span className="question-number">Câu {questionNumber(question, index)}</span><span className="topic-pill">{question.section}</span><button className={flags.includes(question.id) ? 'flagged' : ''} onClick={() => setFlags((value) => value.includes(question.id) ? value.filter((id) => id !== question.id) : [...value, question.id])}><Flag /> Đánh dấu</button></div>
              <h2>{question.prompt}</h2>
              <div className="answer-list">{question.options.map((option) => { const chosen = selected === option.label; const correct = option.label === question.answer; const state = revealed ? correct ? 'correct' : chosen ? 'wrong' : '' : chosen ? 'chosen' : ''; return <button key={option.label} className={`answer-option ${state}`} onClick={() => chooseAnswer(option.label, question)}><span className="option-letter">{option.label}</span><span>{option.text}</span><span className="option-status">{revealed && correct ? <Check /> : revealed && chosen ? <X /> : chosen ? <Check /> : null}</span></button>; })}</div>
              {revealed && <div className={`explanation ${selected === question.answer ? 'correct' : 'wrong'}`}><div>{selected === question.answer ? <CheckCircle2 /> : <XCircle />}<b>{selected === question.answer ? 'Chính xác!' : `Chưa đúng. Đáp án là ${question.answer}.`}</b></div>{question.explanation && <p>{question.explanation}</p>}{sourceNote(question) && <p role="note">{sourceNote(question)}</p>}</div>}
            </article>;
          })}
          <div className="feed-finish"><CheckCircle2 /><div><b>Bạn đã xem hết bài</b><span>Kiểm tra lại các câu còn trống trước khi nộp.</span></div><Button onClick={submitQuiz}>Nộp bài</Button></div>
        </section>
        <aside className="question-map"><div className="map-heading"><div><LayoutGrid /><b>Phiếu trả lời</b></div><span>{answeredCount}/{quiz.length}</span></div><div className="map-legend"><span><i className="answered" />Đã làm</span><span><i className="flagged" />Đánh dấu</span></div><div className="map-grid">{quiz.map((question, index) => <button key={question.id} aria-label={`Đến câu ${questionNumber(question, index)}`} className={`${answers[question.id] ? 'answered' : ''} ${flags.includes(question.id) ? 'flagged' : ''}`} onClick={() => { setCurrent(index); document.getElementById(`question-${question.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>{questionNumber(question, index)}</button>)}</div><div className="map-summary"><span><b>{answeredCount}</b> Đã trả lời</span><span><b>{quiz.length - answeredCount}</b> Chưa làm</span></div><Button className="submit-button" onClick={submitQuiz}>Nộp bài</Button></aside>
      </div>
      <div className="mobile-submit"><span><b>{answeredCount}/{quiz.length}</b> câu đã làm</span><Button onClick={submitQuiz}>Nộp bài</Button></div>
    </main>
  );
}
