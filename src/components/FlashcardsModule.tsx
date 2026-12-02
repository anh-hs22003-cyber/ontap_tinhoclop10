import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  RotateCw,
  Timer,
  Zap,
} from 'lucide-react';
import { LESSONS, TOPICS, getLessonById, getTopicById } from '../data/curriculum';
import { FLASHCARDS } from '../data/flashcards';

interface FlashcardsModuleProps {
  mastery: Record<string, 'remembered' | 'review'>;
  onUpdateMastery: (cardId: string, status: 'remembered' | 'review') => void;
}

type FlashcardMode = 'study' | 'concepts' | 'quiz' | 'sprint';

export const FlashcardsModule: React.FC<FlashcardsModuleProps> = ({
  mastery,
  onUpdateMastery,
}) => {
  const [mode, setMode] = useState<FlashcardMode>('study');
  const [topicFilter, setTopicFilter] = useState<string>('all');
  const [lessonFilter, setLessonFilter] = useState<string>('all');
  const [onlyUnremembered, setOnlyUnremembered] = useState(false);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Quick Quiz / 60s Sprint state
  const [quizChoices, setQuizChoices] = useState<string[]>([]);
  const [quizFeedback, setQuizFeedback] = useState<string | null>(null);
  const [sprintActive, setSprintActive] = useState(false);
  const [sprintSeconds, setSprintSeconds] = useState(60);
  const [sprintScore, setSprintScore] = useState(0);
  const [sprintTotal, setSprintTotal] = useState(0);
  const [sprintFinished, setSprintFinished] = useState(false);

  const filteredCards = useMemo(() => {
    return FLASHCARDS.filter((c) => {
      const mTopic = topicFilter === 'all' || c.topicId === topicFilter;
      const mLesson = lessonFilter === 'all' || c.lessonId === lessonFilter;
      const mStatus = !onlyUnremembered || mastery[c.id] !== 'remembered';
      return mTopic && mLesson && mStatus;
    });
  }, [topicFilter, lessonFilter, onlyUnremembered, mastery]);

  const safeIdx = filteredCards.length > 0 ? Math.min(currentIdx, filteredCards.length - 1) : 0;
  const currentCard = filteredCards[safeIdx];

  const rememberedCount = FLASHCARDS.filter((c) => mastery[c.id] === 'remembered').length;

  // Build 4 choices for Quiz / Sprint mode
  const buildChoicesForCard = (targetCardId: string) => {
    const target = FLASHCARDS.find((c) => c.id === targetCardId);
    if (!target) return [];
    const distractors = FLASHCARDS.filter((c) => c.id !== targetCardId)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3)
      .map((c) => c.back);
    return [target.back, ...distractors].sort(() => Math.random() - 0.5);
  };

  useEffect(() => {
    if ((mode === 'quiz' || (mode === 'sprint' && sprintActive)) && currentCard) {
      setQuizChoices(buildChoicesForCard(currentCard.id));
      setQuizFeedback(null);
    }
  }, [mode, safeIdx, currentCard?.id, sprintActive]);

  // 60s Sprint Timer
  useEffect(() => {
    if (!sprintActive) return;
    const t = window.setInterval(() => {
      setSprintSeconds((prev) => {
        if (prev <= 1) {
          window.clearInterval(t);
          setSprintActive(false);
          setSprintFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [sprintActive]);

  const startSprint = () => {
    setSprintScore(0);
    setSprintTotal(0);
    setSprintSeconds(60);
    setSprintFinished(false);
    setSprintActive(true);
    setCurrentIdx(0);
  };

  const handleQuizPick = (chosenBack: string) => {
    if (!currentCard) return;
    const isCorrect = chosenBack === currentCard.back;

    if (mode === 'sprint') {
      setSprintTotal((t) => t + 1);
      if (isCorrect) setSprintScore((s) => s + 1);
      setCurrentIdx((idx) => (idx + 1) % Math.max(filteredCards.length, 1));
      return;
    }

    setQuizFeedback(
      isCorrect
        ? 'Chính xác! Em đã ghi nhớ đúng thuật ngữ này.'
        : `Chưa chính xác. Đáp án đúng: ${currentCard.back}`
    );
  };

  return (
    <div className="space-y-6">
      {/* Header & Mode Switch */}
      <div className="bg-white rounded-2xl p-6 border border-[#047857]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-[#C2410C] uppercase tracking-wider">
            Phân hệ 8 · Flashcard và Thuật ngữ ({FLASHCARDS.length} thẻ · Đã nhớ: {rememberedCount})
          </div>
          <h2 className="text-2xl font-bold text-[#052E22] mt-0.5">
            Hệ thống thẻ ghi nhớ Tin học 10
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'study', label: 'Ôn tập thuật ngữ' },
            { id: 'concepts', label: 'Ghi nhớ khái niệm' },
            { id: 'quiz', label: 'Tự kiểm tra kiến thức' },
            { id: 'sprint', label: 'Thử thách 60 giây' },
          ].map((m) => (
            <motion.button
              key={m.id}
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.14 }}
              onClick={() => {
                setMode(m.id as FlashcardMode);
                setSprintActive(false);
                setIsFlipped(false);
              }}
              className={`relative px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                mode === m.id
                  ? 'text-[#34D399] border-[#34D399]'
                  : 'bg-[#FFF4E6] text-[#052E22] border-[#047857]/25 hover:bg-white'
              }`}
            >
              {mode === m.id && (
                <motion.span
                  layoutId="flashcard-mode-pill"
                  transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                  className="absolute inset-0 rounded-[11px] bg-[#052E22]"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{m.label}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-[#047857]/20 flex flex-wrap items-center gap-3">
        <select
          value={topicFilter}
          onChange={(e) => {
            setTopicFilter(e.target.value);
            setLessonFilter('all');
            setCurrentIdx(0);
            setIsFlipped(false);
          }}
          className="px-3 py-2 rounded-xl border border-[#047857]/30 bg-[#FFF4E6]/60 text-xs font-bold text-[#052E22]"
        >
          <option value="all">Tất cả 6 chủ đề</option>
          {TOPICS.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>

        <select
          value={lessonFilter}
          onChange={(e) => {
            setLessonFilter(e.target.value);
            setCurrentIdx(0);
            setIsFlipped(false);
          }}
          className="px-3 py-2 rounded-xl border border-[#047857]/30 bg-[#FFF4E6]/60 text-xs font-bold text-[#052E22] max-w-xs"
        >
          <option value="all">Tất cả bài học</option>
          {LESSONS.filter((l) => topicFilter === 'all' || l.topicId === topicFilter).map((l) => (
            <option key={l.id} value={l.id}>
              {l.title}
            </option>
          ))}
        </select>

        <label className="inline-flex items-center gap-2 text-xs font-bold text-[#052E22] cursor-pointer ml-auto">
          <input
            type="checkbox"
            checked={onlyUnremembered}
            onChange={(e) => {
              setOnlyUnremembered(e.target.checked);
              setCurrentIdx(0);
            }}
            className="w-4 h-4 accent-[#047857]"
          />
          <span>Chỉ hiện thẻ chưa nhớ</span>
        </label>
      </div>

      {/* Empty Filter State */}
      {filteredCards.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center border border-[#047857]/25">
          <Layers className="w-10 h-10 text-[#047857] mx-auto mb-2" />
          <p className="text-base font-bold text-[#052E22]">
            Tuyệt vời! Em đã đánh dấu nhớ hết các thẻ trong bộ lọc này.
          </p>
          <button
            type="button"
            onClick={() => setOnlyUnremembered(false)}
            className="mt-3 px-4 py-2 rounded-xl bg-[#047857] text-white text-xs font-bold"
          >
            Xem lại toàn bộ thẻ
          </button>
        </div>
      ) : (
        <AnimatePresence mode="wait" initial={false}>
          {/* MODE 1: STUDY 3D FLIP CARD */}
          {mode === 'study' && currentCard && (
            <motion.div
              key="fc-mode-study"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl mx-auto space-y-5"
            >
              <div className="flex items-center justify-between text-xs font-bold text-[#36594B] tabular-nums">
                <span>
                  {getTopicById(currentCard.topicId)?.title} · {getLessonById(currentCard.lessonId)?.title}
                </span>
                <span>
                  Thẻ {safeIdx + 1} / {filteredCards.length}
                </span>
              </div>

              {/* 3D Flip Container */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={currentCard.id}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="perspective-1000"
                >
                <div
                  onClick={() => setIsFlipped((f) => !f)}
                  className={`relative w-full min-h-[290px] cursor-pointer transition-transform duration-500 transform-style-3d ${
                    isFlipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  <div className="absolute inset-0 backface-hidden rounded-3xl navy-hero-gradient text-white p-8 border-2 border-[#34D399] shadow-xl flex flex-col items-center justify-center text-center">
                    <div className="text-xs font-bold text-[#34D399] uppercase tracking-widest mb-3">
                      Mặt trước · Thuật ngữ / Câu hỏi
                    </div>
                    <div className="text-2xl sm:text-3xl font-bold leading-snug">
                      {currentCard.front}
                    </div>
                    <div className="mt-6 text-xs text-[#FED7AA]">
                      Nhấn vào thẻ hoặc nút “Lật thẻ” để xem định nghĩa
                    </div>
                  </div>

                  {/* Back */}
                  <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-white p-8 border-2 border-[#047857] shadow-xl flex flex-col items-center justify-center text-center">
                    <div className="text-xs font-bold text-[#047857] uppercase tracking-widest mb-3">
                      Mặt sau · Định nghĩa &amp; Giải thích
                    </div>
                    <div className="text-lg sm:text-xl font-bold text-[#052E22] leading-relaxed">
                      {currentCard.back}
                    </div>
                    {currentCard.example && (
                      <div className="mt-4 p-3 rounded-xl bg-[#FFF4E6] text-xs text-[#36594B] max-w-lg">
                        {currentCard.example}
                      </div>
                    )}
                  </div>
                </div>
                </motion.div>
              </AnimatePresence>

              {/* Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsFlipped(false);
                    setCurrentIdx((i) => (i - 1 + filteredCards.length) % filteredCards.length);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#047857]/30 text-[#052E22] text-xs font-bold hover:bg-[#FFF4E6]"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Quay lại</span>
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsFlipped((f) => !f)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#047857] text-white text-xs font-bold hover:bg-[#052E22]"
                  >
                    <RotateCw className="w-4 h-4 text-[#34D399]" />
                    <span>Lật thẻ</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onUpdateMastery(currentCard.id, 'remembered')}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border ${
                      mastery[currentCard.id] === 'remembered'
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Đã nhớ</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onUpdateMastery(currentCard.id, 'review')}
                    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border ${
                      mastery[currentCard.id] === 'review'
                        ? 'bg-amber-600 text-white border-amber-600'
                        : 'bg-amber-50 text-amber-800 border-amber-300 hover:bg-amber-100'
                    }`}
                  >
                    <span>Chưa nhớ</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setIsFlipped(false);
                    setCurrentIdx((i) => (i + 1) % filteredCards.length);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#047857]/30 text-[#052E22] text-xs font-bold hover:bg-[#FFF4E6]"
                >
                  <span>Tiếp theo</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* MODE 2: CONCEPTS GALLERY */}
          {mode === 'concepts' && (
            <motion.div
              key="fc-mode-concepts"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
            >
              {filteredCards.map((c) => {
                const isRemembered = mastery[c.id] === 'remembered';
                return (
                  <div
                    key={c.id}
                    className="bg-white rounded-2xl p-5 border border-[#047857]/25 tech-card-glow flex flex-col justify-between gap-3"
                  >
                    <div>
                      <div className="text-[11px] font-bold text-[#047857]">
                        {getLessonById(c.lessonId)?.title}
                      </div>
                      <h4 className="text-base font-bold text-[#052E22] mt-1">{c.front}</h4>
                      <p className="text-sm text-[#294A3D] mt-2 leading-relaxed">{c.back}</p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span
                        className={`text-xs font-bold ${
                          isRemembered ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {isRemembered ? '✓ Đã nhớ' : 'Cần ôn tập'}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateMastery(c.id, isRemembered ? 'review' : 'remembered')
                        }
                        className="text-xs font-bold text-[#047857] hover:underline"
                      >
                        {isRemembered ? 'Đánh dấu chưa nhớ' : 'Đánh dấu đã nhớ'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {/* MODE 3: SELF QUIZ */}
          {mode === 'quiz' && currentCard && (
            <motion.div
              key="fc-mode-quiz"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl mx-auto bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-4"
            >
              <div className="flex justify-between text-xs font-bold text-[#047857]">
                <span>Tự kiểm tra khái niệm</span>
                <span className="tabular-nums">
                  Câu {safeIdx + 1}/{filteredCards.length}
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#052E22]">
                Định nghĩa đúng của thuật ngữ “{currentCard.front}” là gì?
              </h3>

              <div className="space-y-2.5">
                {quizChoices.map((ch, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleQuizPick(ch)}
                    className="w-full p-3.5 rounded-xl bg-[#FFF4E6]/60 hover:bg-[#FFF4E6] border border-[#047857]/25 text-left text-sm text-[#052E22] transition-colors"
                  >
                    <strong>{String.fromCharCode(65 + idx)}.</strong> {ch}
                  </button>
                ))}
              </div>

              {quizFeedback && (
                <div className="p-3.5 rounded-xl bg-[#052E22] text-[#34D399] text-xs font-bold">
                  {quizFeedback}
                </div>
              )}

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => (i + 1) % filteredCards.length)}
                  className="px-4 py-2 rounded-xl bg-[#047857] text-white text-xs font-bold"
                >
                  Câu tiếp theo →
                </button>
              </div>
            </motion.div>
          )}

          {/* MODE 4: 60s MEMORY SPRINT */}
          {mode === 'sprint' && (
            <motion.div
              key="fc-mode-sprint"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl mx-auto bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-5"
            >
              {!sprintActive && !sprintFinished && (
                <div className="text-center space-y-3 py-6">
                  <Zap className="w-12 h-12 text-[#047857] mx-auto" />
                  <h3 className="text-xl font-bold text-[#052E22]">
                    Thử thách 60 giây
                  </h3>
                  <p className="text-sm text-[#36594B] max-w-sm mx-auto">
                    Trả lời nhanh thuật ngữ Tin học 10 trước khi hết giờ.
                  </p>
                  <button
                    type="button"
                    onClick={startSprint}
                    className="px-6 py-3 rounded-xl bg-[#047857] hover:bg-[#052E22] text-white text-sm font-bold shadow-md"
                  >
                    Bắt đầu thử thách 60s
                  </button>
                </div>
              )}

              {sprintActive && currentCard && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#052E22] text-[#34D399] text-sm font-bold tabular-nums">
                      <Timer className="w-4 h-4" />
                      <span>{sprintSeconds}s</span>
                    </div>
                    <div className="text-sm font-bold text-[#047857] tabular-nums">
                      Điểm hiện tại: {sprintScore}/{sprintTotal}
                    </div>
                  </div>

                  <h4 className="text-lg font-bold text-[#052E22]">{currentCard.front}</h4>
                  <div className="space-y-2.5">
                    {quizChoices.map((ch, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleQuizPick(ch)}
                        className="w-full p-3.5 rounded-xl bg-[#FFF4E6]/70 hover:bg-[#047857] hover:text-white border border-[#047857]/30 text-left text-sm font-semibold text-[#052E22] transition-colors"
                      >
                        {ch}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {sprintFinished && (
                <div className="text-center space-y-3 py-6">
                  <div className="text-3xl font-bold text-[#047857] tabular-nums">
                    Hoàn thành: {sprintScore} / {sprintTotal} câu đúng!
                  </div>
                  <p className="text-sm text-[#36594B]">
                    Tốc độ phản xạ thuật ngữ rất ấn tượng. Em có thể thử lại để phá kỉ lục của chính mình.
                  </p>
                  <button
                    type="button"
                    onClick={startSprint}
                    className="px-6 py-2.5 rounded-xl bg-[#047857] text-white text-sm font-bold"
                  >
                    Chơi lại thử thách
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
};
