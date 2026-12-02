import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  FileText,
  Laptop,
  Search,
} from 'lucide-react';
import type { Lesson, ModuleId } from '../types/learning';
import { LESSONS, TOPICS, getTopicById } from '../data/curriculum';

interface LessonsModuleProps {
  selectedLessonId: string | null;
  completedLessonIds: string[];
  onSelectLesson: (lessonId: string | null) => void;
  onToggleComplete: (lessonId: string, completed: boolean) => void;
  onJumpToModule: (module: ModuleId, lessonId: string) => void;
}

export const LessonsModule: React.FC<LessonsModuleProps> = ({
  selectedLessonId,
  completedLessonIds,
  onSelectLesson,
  onToggleComplete,
  onJumpToModule,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTopicFilter, setActiveTopicFilter] = useState<string>('all');

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LESSONS.filter((lesson) => {
      const matchTopic = activeTopicFilter === 'all' || lesson.topicId === activeTopicFilter;
      const matchQuery =
        !q ||
        lesson.title.toLowerCase().includes(q) ||
        lesson.shortDesc.toLowerCase().includes(q);
      return matchTopic && matchQuery;
    });
  }, [searchQuery, activeTopicFilter]);

  const currentLesson: Lesson | undefined = useMemo(
    () => (selectedLessonId ? LESSONS.find((l) => l.id === selectedLessonId) : undefined),
    [selectedLessonId]
  );

  const currentTopic = currentLesson ? getTopicById(currentLesson.topicId) : undefined;
  const isCompleted = currentLesson ? completedLessonIds.includes(currentLesson.id) : false;

  return (
    <div className="space-y-5">
      {/* Header bar */}
      <div className="bg-white rounded-2xl p-5 border border-[#047857]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-[#C2410C] uppercase tracking-wider">
            Phân hệ 2 · Chủ đề và Bài học (Kết nối tri thức với cuộc sống)
          </div>
          <h2 className="text-2xl font-bold text-[#052E22] mt-0.5">
            Chương trình Tin học 10 ({LESSONS.length} bài học · {TOPICS.length} chủ đề)
          </h2>
        </div>

        {/* Search input */}
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-[#047857] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm tên bài học hoặc từ khóa..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#047857]/30 bg-[#FFF4E6]/60 text-sm text-[#052E22] focus:outline-none focus:border-[#047857] focus:ring-2 focus:ring-[#34D399]/40"
          />
        </div>
      </div>

      {/* Main Split: Sidebar Lesson List + Lesson Detail / Topic Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar Lesson List */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-[#047857]/25 overflow-hidden">
          <div className="p-4 bg-[#052E22] text-white">
            <div className="text-sm font-bold">Mục lục chủ đề &amp; bài học</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setActiveTopicFilter('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                  activeTopicFilter === 'all'
                    ? 'bg-[#34D399] text-[#052E22]'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                Tất cả (34)
              </button>
              {TOPICS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTopicFilter(t.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                    activeTopicFilter === t.id
                      ? 'bg-[#34D399] text-[#052E22]'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  CĐ {t.number}
                </button>
              ))}
            </div>
          </div>

          <div className="max-h-[650px] overflow-y-auto divide-y divide-slate-100">
            {filteredLessons.length === 0 ? (
              <div className="p-6 text-center text-sm text-[#4E6E61]">
                Không tìm thấy bài học phù hợp với từ khóa “{searchQuery}”.
              </div>
            ) : (
              filteredLessons.map((lesson) => {
                const done = completedLessonIds.includes(lesson.id);
                const selected = selectedLessonId === lesson.id;
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => onSelectLesson(lesson.id)}
                    className={`w-full px-4 py-3 text-left flex items-start gap-3 transition-colors ${
                      selected
                        ? 'bg-[#FFF4E6] border-r-4 border-[#047857]'
                        : 'hover:bg-[#FFF4E6]/50'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <Circle className="w-5 h-5 text-[#047857]/45 shrink-0 mt-0.5" />
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-bold text-[#052E22] leading-snug">
                        {lesson.title}
                      </div>
                      <div className="text-xs text-[#4E6E61] mt-0.5">
                        Chủ đề {getTopicById(lesson.topicId)?.number} · {lesson.durationMinutes} phút
                      </div>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Area: Lesson Content OR Full Curriculum Catalog */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait" initial={false}>
            {currentLesson ? (
              <motion.div
                key={currentLesson.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white rounded-2xl p-6 border border-[#047857]/25 tech-card-glow space-y-6"
              >
              {/* Top actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <button
                  type="button"
                  onClick={() => onSelectLesson(null)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#FFF4E6] hover:bg-[#FFE4C4] text-[#052E22] text-xs font-bold transition-colors"
                >
                  <ArrowLeft className="w-4 h-4 text-[#047857]" />
                  <span>Quay lại danh sách bài học</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleComplete(currentLesson.id, !isCompleted)}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                    isCompleted
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-800 hover:bg-emerald-100'
                      : 'bg-[#047857] border-[#34D399] text-white hover:bg-[#052E22]'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {isCompleted ? 'Đã hoàn thành (Nhấn để bỏ đánh dấu)' : 'Đánh dấu đã hoàn thành'}
                  </span>
                </button>
              </div>

              {/* Lesson Title & Meta */}
              <div>
                <div className="text-xs font-bold text-[#047857]">
                  {currentTopic?.title} · Thời lượng: {currentLesson.durationMinutes} phút
                </div>
                <h3 className="text-2xl font-bold text-[#052E22] mt-1">
                  {currentLesson.title}
                </h3>
                <p className="text-sm text-[#36594B] mt-2 leading-relaxed">
                  {currentLesson.shortDesc}
                </p>
              </div>

              {/* Objectives */}
              <div className="bg-[#FFF4E6] rounded-2xl p-5 border border-[#34D399]/40">
                <h4 className="text-base font-bold text-[#052E22] mb-2.5">
                  Mục tiêu cần đạt
                </h4>
                <ul className="space-y-2 text-sm text-[#1E3A2F]">
                  {currentLesson.summary.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-bold text-[#047857] tabular-nums">{idx + 1}.</span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Core Lesson Content */}
              <div className="space-y-4">
                <h4 className="text-lg font-bold text-[#052E22]">
                  Nội dung kiến thức bài học
                </h4>
                {currentLesson.summary.coreKnowledge.map((sec, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-white border border-slate-200 space-y-2.5"
                  >
                    <h5 className="text-base font-bold text-[#047857]">{sec.heading}</h5>
                    <ul className="space-y-1.5 text-sm text-[#052E22] leading-relaxed list-disc pl-5">
                      {sec.points.map((pt, pIdx) => (
                        <li key={pIdx}>{pt}</li>
                      ))}
                    </ul>
                    {sec.codeExample && (
                      <pre className="mt-3 p-4 rounded-xl bg-[#052E22] text-[#34D399] text-xs font-mono-code overflow-x-auto border border-[#34D399]/35">
                        <code>{sec.codeExample}</code>
                      </pre>
                    )}
                  </div>
                ))}
              </div>

              {/* Key Takeaways */}
              <div className="p-5 rounded-2xl bg-[#052E22] text-white space-y-2">
                <h4 className="text-base font-bold text-[#34D399]">Ghi nhớ nhanh</h4>
                <ul className="space-y-1.5 text-sm text-[#FFEDD5] list-disc pl-5">
                  {currentLesson.summary.takeaways.map((tk, idx) => (
                    <li key={idx}>{tk}</li>
                  ))}
                </ul>
              </div>

              {/* Action links to Summary, Quiz, Practice */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <motion.button
                  type="button"
                  onClick={() => onJumpToModule('summary', currentLesson.id)}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.14 }}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FFF4E6] hover:bg-[#FFE4C4] text-[#052E22] border border-[#047857]/30 text-sm font-bold transition-colors"
                >
                  <FileText className="w-4 h-4 text-[#047857]" />
                  <span>Xem Tóm tắt &amp; Sơ đồ</span>
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => onJumpToModule('quiz', currentLesson.id)}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.14 }}
                  className="btn-tech-shine flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#047857] hover:bg-[#052E22] text-white text-sm font-bold transition-colors"
                >
                  <ClipboardCheck className="w-4 h-4 text-[#34D399]" />
                  <span>Luyện tập bài này</span>
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => onJumpToModule('practice', currentLesson.id)}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ duration: 0.14 }}
                  className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#FFF4E6] hover:bg-[#FFE4C4] text-[#052E22] border border-[#047857]/30 text-sm font-bold transition-colors"
                >
                  <Laptop className="w-4 h-4 text-[#047857]" />
                  <span>Làm 3 bài thực hành</span>
                </motion.button>
              </div>
            </motion.div>
            ) : (
            <motion.div
              key={`catalog-${activeTopicFilter}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-5"
            >
              {TOPICS.filter((t) => activeTopicFilter === 'all' || t.id === activeTopicFilter).map(
                (topic) => {
                  const topicLessons = filteredLessons.filter((l) => l.topicId === topic.id);
                  if (topicLessons.length === 0) return null;
                  const doneCount = topic.lessonIds.filter((id) =>
                    completedLessonIds.includes(id)
                  ).length;
                  return (
                    <div
                      key={topic.id}
                      className="bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                        <h3 className="text-base sm:text-lg font-bold text-[#052E22]">{topic.title}</h3>
                        <span className="text-xs font-bold text-[#047857] tabular-nums">
                          {doneCount}/{topic.lessonIds.length} bài
                        </span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {topicLessons.map((lesson) => {
                          const done = completedLessonIds.includes(lesson.id);
                          return (
                            <button
                              key={lesson.id}
                              type="button"
                              onClick={() => onSelectLesson(lesson.id)}
                              className="p-3.5 rounded-xl bg-[#FFF4E6]/65 hover:bg-[#FFF4E6] border border-[#34D399]/35 transition-all text-left flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <div className="flex items-center gap-2 text-xs">
                                  <span className="font-bold text-[#047857] tabular-nums">
                                    Bài {lesson.number}
                                  </span>
                                  <span className="text-[#36594B]">
                                    {done ? '· ✓ Hoàn thành' : ''}
                                  </span>
                                </div>
                                <h4 className="text-sm font-bold text-[#052E22] mt-0.5 line-clamp-1">
                                  {lesson.title}
                                </h4>
                              </div>
                              <BookOpen className="w-4 h-4 text-[#047857] shrink-0" />
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                }
              )}
            </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
