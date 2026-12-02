import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Eye,
  Flag,
  Play,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import type {
  CognitiveLevel,
  ExamLevelBreakdown,
  ExamResult,
  Question,
} from '../types/learning';
import { LESSONS, TOPICS, getLessonById, getTopicById } from '../data/curriculum';
import { generateStratifiedExam } from '../data/questionBank';

interface QuizExamModuleProps {
  studentName: string;
  allQuestions: Question[];
  initialLessonId?: string | null;
  onSaveExamResult: (result: ExamResult) => void;
}

type QuizMode = 'practice' | 'exam';
type SessionStage = 'setup' | 'running' | 'submitted';

export const QuizExamModule: React.FC<QuizExamModuleProps> = ({
  studentName,
  allQuestions,
  initialLessonId,
  onSaveExamResult,
}) => {
  const [mode, setMode] = useState<QuizMode>('practice');
  const [scopeType, setScopeType] = useState<'all' | 'topic' | 'lesson'>(
    initialLessonId ? 'lesson' : 'all'
  );
  const [selectedTopicId, setSelectedTopicId] = useState<string>('chu-de-1');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    initialLessonId || 'bai-1'
  );
  const [examSize, setExamSize] = useState<10 | 20 | 30>(10);

  const [stage, setStage] = useState<SessionStage>('setup');
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [supplementedNotice, setSupplementedNotice] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(900);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [savedResult, setSavedResult] = useState<ExamResult | null>(null);
  const [sessionTitle, setSessionTitle] = useState('');

  // Sync if user jumps directly from a lesson
  useEffect(() => {
    if (initialLessonId && stage === 'setup') {
      setScopeType('lesson');
      setSelectedLessonId(initialLessonId);
      const l = getLessonById(initialLessonId);
      if (l) setSelectedTopicId(l.topicId);
    }
  }, [initialLessonId, stage]);

  // Countdown timer for exam mode & elapsed counter for both modes
  useEffect(() => {
    if (stage !== 'running') return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (mode === 'exam') {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            window.clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage, mode]);

  // Auto-submit when countdown hits 0 in exam mode
  useEffect(() => {
    if (stage === 'running' && mode === 'exam' && secondsLeft === 0) {
      finalizeAndSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, stage, mode]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const levelTargets = useMemo(() => {
    if (examSize === 10) return { nb: 4, th: 3, vd: 3, minutes: 15 };
    if (examSize === 20) return { nb: 8, th: 6, vd: 6, minutes: 30 };
    return { nb: 12, th: 9, vd: 9, minutes: 45 };
  }, [examSize]);

  const startSession = () => {
    let qs: Question[] = [];
    let supplemented = false;
    let title = '';

    if (mode === 'exam') {
      const topicParam = scopeType === 'topic' ? selectedTopicId : 'all';
      const generated = generateStratifiedExam(allQuestions, examSize, topicParam);
      qs = generated.questions;
      supplemented = generated.supplementedFromAllTopics;
      const scopeLabel =
        scopeType === 'topic'
          ? getTopicById(selectedTopicId)?.title || 'Chủ đề'
          : 'Toàn bộ chương trình Tin học 10';
      title = `Đề thi thử ${examSize} câu – ${scopeLabel}`;
    } else {
      if (scopeType === 'lesson') {
        qs = allQuestions.filter((q) => q.lessonId === selectedLessonId);
        title = `Luyện tập ${getLessonById(selectedLessonId)?.title || 'Bài học'}`;
      } else if (scopeType === 'topic') {
        qs = allQuestions.filter((q) => q.topicId === selectedTopicId);
        title = `Luyện tập ${getTopicById(selectedTopicId)?.title || 'Chủ đề'}`;
      } else {
        const generated = generateStratifiedExam(allQuestions, examSize, 'all');
        qs = generated.questions;
        title = `Luyện tập tổng hợp ${examSize} câu`;
      }
    }

    if (qs.length === 0) return;

    setActiveQuestions(qs);
    setSupplementedNotice(supplemented);
    setSessionTitle(title);
    setCurrentIdx(0);
    setAnswers({});
    setRevealedIds({});
    setSavedResult(null);
    setElapsedSeconds(0);
    setSecondsLeft(levelTargets.minutes * 60);
    setStage('running');
  };

  const finalizeAndSubmit = () => {
    const levels: CognitiveLevel[] = ['Nhận biết', 'Thông hiểu', 'Vận dụng'];
    let correctCount = 0;

    const breakdown: ExamLevelBreakdown[] = levels.map((lvl) => {
      const lvlQs = activeQuestions.filter((q) => q.level === lvl);
      const lvlCorrect = lvlQs.filter((q) => answers[q.id] === q.correctIndex).length;
      return { level: lvl, total: lvlQs.length, correct: lvlCorrect };
    });

    for (const q of activeQuestions) {
      if (answers[q.id] === q.correctIndex) {
        correctCount += 1;
      }
    }

    const total = activeQuestions.length;
    const answeredCount = Object.keys(answers).length;
    const score = total > 0 ? Number(((correctCount / total) * 10).toFixed(2)) : 0;
    const completionRate = total > 0 ? Math.round((answeredCount / total) * 100) : 0;

    const result: ExamResult = {
      id: `res-${Date.now()}`,
      studentName,
      mode,
      examTitle: sessionTitle,
      topicId: scopeType === 'topic' ? selectedTopicId : undefined,
      lessonId: scopeType === 'lesson' ? selectedLessonId : undefined,
      totalQuestions: total,
      correctCount,
      wrongCount: total - correctCount,
      score,
      completionRate,
      durationSeconds: elapsedSeconds,
      completedAt: new Date().toISOString(),
      levelBreakdown: breakdown,
      questionIds: activeQuestions.map((q) => q.id),
      answers,
    };

    setSavedResult(result);
    setStage('submitted');
    onSaveExamResult(result);
  };

  const currentQuestion = activeQuestions[currentIdx];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-[#047857]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-[#C2410C] uppercase tracking-wider">
            Phân hệ 4 · Luyện tập và Thi thử (Ngân hàng {allQuestions.length} câu chuẩn)
          </div>
          <h2 className="text-2xl font-bold text-[#052E22] mt-0.5">
            Luyện tập kiến thức &amp; Thi thử theo ma trận chuẩn
          </h2>
        </div>

        {stage !== 'setup' && (
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFF4E6] hover:bg-[#FFE4C4] text-[#052E22] text-xs font-bold border border-[#047857]/30"
          >
            <RotateCcw className="w-4 h-4 text-[#047857]" />
            <span>Quay lại cấu hình đề mới</span>
          </button>
        )}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {/* STAGE 1: SETUP */}
        {stage === 'setup' && (
          <motion.div
            key="stage-setup"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-6">
            {/* Mode switch */}
            <div>
              <h3 className="text-base font-bold text-[#052E22] mb-3">1. Chọn chế độ làm bài</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setMode('practice')}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    mode === 'practice'
                      ? 'bg-[#FFF4E6] border-[#047857] ring-2 ring-[#34D399]/50'
                      : 'bg-white border-slate-200 hover:border-[#047857]/40'
                  }`}
                >
                  <div className="font-bold text-[#052E22] text-base">A. Luyện tập</div>
                  <p className="text-xs text-[#36594B] mt-1">
                    Xem đáp án và giải thích ngay sau mỗi câu.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setMode('exam')}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    mode === 'exam'
                      ? 'bg-[#FFF4E6] border-[#047857] ring-2 ring-[#34D399]/50'
                      : 'bg-white border-slate-200 hover:border-[#047857]/40'
                  }`}
                >
                  <div className="font-bold text-[#052E22] text-base">B. Thi thử</div>
                  <p className="text-xs text-[#36594B] mt-1">
                    Đếm ngược, chấm điểm &amp; xem lời giải sau khi nộp.
                  </p>
                </button>
              </div>
            </div>

            {/* Scope selector */}
            <div className="space-y-3">
              <h3 className="text-base font-bold text-[#052E22]">2. Chọn phạm vi kiến thức</h3>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setScopeType('all')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    scopeType === 'all'
                      ? 'bg-[#047857] text-white border-[#047857]'
                      : 'bg-[#FFF4E6] text-[#052E22] border-[#047857]/25'
                  }`}
                >
                  Toàn bộ chương trình (34 bài)
                </button>
                <button
                  type="button"
                  onClick={() => setScopeType('topic')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                    scopeType === 'topic'
                      ? 'bg-[#047857] text-white border-[#047857]'
                      : 'bg-[#FFF4E6] text-[#052E22] border-[#047857]/25'
                  }`}
                >
                  Theo Chủ đề
                </button>
                {mode === 'practice' && (
                  <button
                    type="button"
                    onClick={() => setScopeType('lesson')}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                      scopeType === 'lesson'
                        ? 'bg-[#047857] text-white border-[#047857]'
                        : 'bg-[#FFF4E6] text-[#052E22] border-[#047857]/25'
                    }`}
                  >
                    Theo từng Bài học
                  </button>
                )}
              </div>

              {scopeType === 'topic' && (
                <select
                  value={selectedTopicId}
                  onChange={(e) => setSelectedTopicId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#047857]/35 bg-[#FFF4E6]/70 text-sm font-bold text-[#052E22]"
                >
                  {TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              )}

              {mode === 'practice' && scopeType === 'lesson' && (
                <select
                  value={selectedLessonId}
                  onChange={(e) => setSelectedLessonId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#047857]/35 bg-[#FFF4E6]/70 text-sm font-bold text-[#052E22]"
                >
                  {LESSONS.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.title}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {/* Question Count Selector (for Exam or Full Practice) */}
            {(mode === 'exam' || scopeType === 'all') && (
              <div className="space-y-3">
                <h3 className="text-base font-bold text-[#052E22]">
                  3. Chọn số lượng câu hỏi (Ma trận 40% – 30% – 30%)
                </h3>
                <div className="grid grid-cols-3 gap-3">
                  {([10, 20, 30] as const).map((cnt) => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setExamSize(cnt)}
                      className={`p-3.5 rounded-xl border text-center transition-all ${
                        examSize === cnt
                          ? 'bg-[#052E22] text-white border-[#34D399] shadow-[0_0_16px_rgba(52,211,153,0.3)]'
                          : 'bg-[#FFF4E6]/60 text-[#052E22] border-[#047857]/25 hover:bg-[#FFF4E6]'
                      }`}
                    >
                      <div className="text-xl font-bold tabular-nums">{cnt} câu</div>
                      <div
                        className={`text-xs mt-0.5 tabular-nums ${
                          examSize === cnt ? 'text-[#34D399]' : 'text-[#4E6E61]'
                        }`}
                      >
                        {cnt === 10 ? '15 phút' : cnt === 20 ? '30 phút' : '45 phút'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <motion.button
              type="button"
              onClick={startSession}
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="btn-tech-shine w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#047857] hover:bg-[#052E22] text-white text-base font-bold shadow-[0_6px_20px_rgba(4,120,87,0.35)]"
            >
              <Play className="w-5 h-5 text-[#34D399]" />
              <span>
                {mode === 'exam' ? `Bắt đầu thi thử (${examSize} câu)` : 'Bắt đầu luyện tập ngay'}
              </span>
            </motion.button>
          </div>

          <div className="lg:col-span-5 navy-hero-gradient text-white rounded-2xl p-6 border border-[#34D399]/45 space-y-4">
            <div className="flex items-center gap-2.5">
              <ClipboardCheck className="w-5 h-5 text-[#34D399]" />
              <h3 className="text-lg font-bold">Ma trận đề chuẩn ({examSize} câu)</h3>
            </div>

            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#34D399]/30 text-[#34D399]">
                  <th className="py-2 text-left">Mức độ</th>
                  <th className="py-2 text-right">Tỷ lệ</th>
                  <th className="py-2 text-right">Số câu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 tabular-nums">
                <tr>
                  <td className="py-2.5 font-bold">Nhận biết</td>
                  <td className="py-2.5 text-right">40%</td>
                  <td className="py-2.5 text-right font-bold text-[#34D399]">{levelTargets.nb} câu</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold">Thông hiểu</td>
                  <td className="py-2.5 text-right">30%</td>
                  <td className="py-2.5 text-right font-bold text-[#34D399]">{levelTargets.th} câu</td>
                </tr>
                <tr>
                  <td className="py-2.5 font-bold">Vận dụng</td>
                  <td className="py-2.5 text-right">30%</td>
                  <td className="py-2.5 text-right font-bold text-[#34D399]">{levelTargets.vd} câu</td>
                </tr>
              </tbody>
            </table>
          </div>
          </motion.div>
        )}

        {/* STAGE 2: RUNNING QUIZ / EXAM */}
        {stage === 'running' && currentQuestion && (
          <motion.div
            key="stage-running"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Question Card */}
            <div className="lg:col-span-8 bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-5 overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <div className="text-xs font-bold text-[#047857]">
                  {sessionTitle}
                </div>
                <div className="text-xs text-[#4E6E61] mt-0.5">
                  Mã câu: <span className="font-mono-code font-bold">{currentQuestion.code}</span> ·{' '}
                  {getLessonById(currentQuestion.lessonId)?.title} · Mức độ:{' '}
                  <strong className="text-[#052E22]">{currentQuestion.level}</strong>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {mode === 'exam' && (
                  <div
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold text-sm tabular-nums border ${
                      secondsLeft < 120
                        ? 'bg-red-50 text-red-700 border-red-300'
                        : 'bg-[#052E22] text-[#34D399] border-[#34D399]/50'
                    }`}
                  >
                    <Clock className="w-4 h-4" />
                    <span>{formatTimer(secondsLeft)}</span>
                  </div>
                )}
                <span className="text-sm font-bold text-[#052E22] tabular-nums">
                  Câu {currentIdx + 1}/{activeQuestions.length}
                </span>
              </div>
            </div>

            {supplementedNotice && (
              <div className="p-3 rounded-xl bg-[#FFF4E6] border border-[#34D399]/50 text-xs text-[#052E22] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-[#047857] shrink-0" />
                <span>
                  Chủ đề này có ít hơn {examSize} câu nên hệ thống đã bổ sung thêm câu hỏi từ các chủ đề khác để đảm bảo đúng tỉ lệ 40% – 30% – 30%.
                </span>
              </div>
            )}

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentQuestion.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -14 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                {/* Question Content */}
                <div className="text-base sm:text-lg font-bold text-[#052E22] whitespace-pre-line leading-relaxed">
                  {currentQuestion.content}
                </div>

                {/* 4 Options */}
                <div className="space-y-3">
                  {currentQuestion.options.map((opt, idx) => {
                    const selected = answers[currentQuestion.id] === idx;
                    const isRevealed = mode === 'practice' && revealedIds[currentQuestion.id];
                    const isCorrect = idx === currentQuestion.correctIndex;

                    let style =
                      'bg-[#FFFBF5] border-slate-200 text-[#052E22] hover:border-[#047857] hover:bg-[#FFF4E6]/60';
                    if (isRevealed) {
                      if (isCorrect) {
                        style = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                      } else if (selected) {
                        style = 'bg-red-50 border-red-400 text-red-900';
                      }
                    } else if (selected) {
                      style = 'bg-[#FFF4E6] border-[#047857] ring-2 ring-[#34D399]/50 font-bold text-[#052E22]';
                    }

                    return (
                      <motion.button
                        key={idx}
                        type="button"
                        whileHover={isRevealed ? undefined : { x: 3 }}
                        whileTap={isRevealed ? undefined : { scale: 0.985 }}
                        transition={{ duration: 0.12 }}
                        onClick={() => {
                          if (isRevealed) return;
                          setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }));
                        }}
                        className={`w-full p-4 rounded-xl border text-left text-sm sm:text-base transition-colors flex items-start gap-3 ${style}`}
                      >
                        <span
                          className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 transition-colors ${
                            selected
                              ? 'bg-[#047857] text-white'
                              : 'bg-white border border-[#047857]/30 text-[#052E22]'
                          }`}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span className="flex-1 pt-0.5">{opt}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Practice Mode Immediate Check & Explanation */}
            {mode === 'practice' && (
              <div className="space-y-3 pt-1">
                {!revealedIds[currentQuestion.id] ? (
                  <button
                    type="button"
                    disabled={answers[currentQuestion.id] === undefined}
                    onClick={() =>
                      setRevealedIds((prev) => ({ ...prev, [currentQuestion.id]: true }))
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#052E22] hover:bg-[#047857] disabled:opacity-45 text-white text-xs font-bold transition-colors"
                  >
                    <Eye className="w-4 h-4 text-[#34D399]" />
                    <span>Kiểm tra đáp án &amp; xem giải thích</span>
                  </button>
                ) : (
                  <div
                    className={`p-4 rounded-xl border text-sm space-y-1.5 ${
                      answers[currentQuestion.id] === currentQuestion.correctIndex
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                        : 'bg-amber-50 border-amber-300 text-amber-950'
                    }`}
                  >
                    <div className="font-bold flex items-center gap-2">
                      {answers[currentQuestion.id] === currentQuestion.correctIndex ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          <span>Chính xác! Đáp án đúng là {String.fromCharCode(65 + currentQuestion.correctIndex)}.</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4 text-red-600" />
                          <span>Chưa đúng. Đáp án đúng là {String.fromCharCode(65 + currentQuestion.correctIndex)}.</span>
                        </>
                      )}
                    </div>
                    <p className="text-xs leading-relaxed">
                      <strong>Giải thích:</strong> {currentQuestion.explanation}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Prev / Next Navigation */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFF4E6] hover:bg-[#FFE4C4] disabled:opacity-40 text-[#052E22] text-sm font-bold"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Câu trước</span>
              </button>

              {currentIdx < activeQuestions.length - 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIdx((i) => Math.min(activeQuestions.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#047857] hover:bg-[#052E22] text-white text-sm font-bold"
                >
                  <span>Câu tiếp theo</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finalizeAndSubmit}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>Nộp bài &amp; Chấm điểm</span>
                </button>
              )}
            </div>
          </div>

          {/* Question Navigator Grid */}
          <div className="lg:col-span-4 bg-white rounded-2xl p-5 border border-[#047857]/25 space-y-4 sticky top-[96px]">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#052E22]">Bảng số câu hỏi</h3>
              <span className="text-xs font-bold text-[#047857] tabular-nums">
                Đã chọn: {Object.keys(answers).length}/{activeQuestions.length}
              </span>
            </div>

            <div className="grid grid-cols-5 gap-2">
              {activeQuestions.map((q, idx) => {
                const answered = answers[q.id] !== undefined;
                const isCurrent = idx === currentIdx;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={`h-10 rounded-xl text-xs font-bold tabular-nums border transition-all ${
                      isCurrent
                        ? 'bg-[#052E22] text-[#34D399] border-[#34D399] ring-2 ring-[#34D399]/40'
                        : answered
                        ? 'bg-[#047857] text-white border-[#047857]'
                        : 'bg-[#FFF4E6]/60 text-[#052E22] border-[#047857]/25 hover:bg-[#FFF4E6]'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="text-xs text-[#4E6E61] space-y-1 pt-2 border-t border-slate-100">
              <div>• Ô xanh đậm: Đã trả lời</div>
              <div>• Ô viền phát sáng: Câu đang xem</div>
              {mode === 'exam' && (
                <div>• Đáp án chỉ hiển thị sau khi nộp bài.</div>
              )}
            </div>

            <motion.button
              type="button"
              onClick={finalizeAndSubmit}
              whileHover={{ y: -1, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.14 }}
              className="btn-tech-shine w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-sm transition-colors"
            >
              <Flag className="w-4 h-4" />
              <span>Nộp bài ngay</span>
            </motion.button>
          </div>
          </motion.div>
        )}

        {/* STAGE 3: SUBMITTED RESULTS & SOLUTIONS */}
        {stage === 'submitted' && savedResult && (
          <motion.div
            key="stage-submitted"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6"
          >
          <div className="navy-hero-gradient rounded-2xl p-6 text-white border border-[#34D399]/50 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-2">
              <div className="text-xs font-bold text-[#34D399]">
                Đã lưu tự động vào Kết quả học tập của {studentName}
              </div>
              <h3 className="text-2xl font-bold">{savedResult.examTitle}</h3>
              <div className="text-4xl font-bold text-[#34D399] tabular-nums pt-1">
                {savedResult.score.toFixed(2)} / 10 điểm
              </div>
              <div className="text-sm text-[#FFEDD5] tabular-nums">
                Số câu đúng: <strong>{savedResult.correctCount}/{savedResult.totalQuestions}</strong> · Thời gian làm bài:{' '}
                <strong>{formatTimer(savedResult.durationSeconds)}</strong>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {savedResult.levelBreakdown.map((lb) => (
                <div
                  key={lb.level}
                  className="p-4 rounded-xl bg-[#031D15]/85 border border-[#34D399]/35"
                >
                  <div className="text-xs text-[#FED7AA]">{lb.level}</div>
                  <div className="text-2xl font-bold text-white mt-1 tabular-nums">
                    {lb.correct}/{lb.total}
                  </div>
                  <div className="text-xs text-[#34D399] mt-1 tabular-nums">
                    {lb.total > 0 ? Math.round((lb.correct / lb.total) * 100) : 0}% chính xác
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={startSession}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#047857] hover:bg-[#052E22] text-white text-sm font-bold transition-colors"
            >
              <RotateCcw className="w-4 h-4 text-[#34D399]" />
              <span>Làm lại bài tập / Đề tương tự</span>
            </button>
          </div>

          {/* Detailed Solutions */}
          <div className="bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-4">
            <h3 className="text-lg font-bold text-[#052E22]">
              Đáp án &amp; Lời giải chi tiết từng câu
            </h3>
            <div className="space-y-4">
              {activeQuestions.map((q, idx) => {
                const picked = answers[q.id];
                const isRight = picked === q.correctIndex;
                return (
                  <div
                    key={q.id}
                    className={`p-5 rounded-xl border space-y-2.5 ${
                      isRight
                        ? 'bg-emerald-50/40 border-emerald-200'
                        : 'bg-red-50/40 border-red-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-[#047857]">
                        Câu {idx + 1} · {q.code} · {q.level}
                      </span>
                      <span
                        className={`font-bold ${
                          isRight ? 'text-emerald-700' : 'text-red-700'
                        }`}
                      >
                        {isRight
                          ? '✓ Trả lời đúng'
                          : picked === undefined
                          ? '✕ Chưa trả lời'
                          : `✕ Chọn ${String.fromCharCode(65 + picked)} (Đáp án đúng: ${String.fromCharCode(65 + q.correctIndex)})`}
                      </span>
                    </div>

                    <div className="text-sm font-bold text-[#052E22] whitespace-pre-line">
                      {q.content}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {q.options.map((opt, oIdx) => (
                        <div
                          key={oIdx}
                          className={`p-2.5 rounded-lg border ${
                            oIdx === q.correctIndex
                              ? 'bg-emerald-100/80 border-emerald-400 font-bold text-emerald-950'
                              : picked === oIdx
                              ? 'bg-red-100/70 border-red-300 text-red-950'
                              : 'bg-white border-slate-200 text-[#36594B]'
                          }`}
                        >
                          <strong>{String.fromCharCode(65 + oIdx)}.</strong> {opt}
                        </div>
                      ))}
                    </div>

                    <div className="p-3 rounded-lg bg-[#FFF4E6] text-xs text-[#052E22]">
                      <strong>Giải thích:</strong> {q.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
