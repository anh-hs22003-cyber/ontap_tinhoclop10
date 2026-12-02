import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CheckCircle2,
  ClipboardList,
  History,
  Laptop,
  Save,
  Sparkles,
} from 'lucide-react';
import type { PracticeSubmission } from '../types/learning';
import { LESSONS, getTopicById } from '../data/curriculum';
import { getPracticesByLesson } from '../data/practiceBank';

interface PracticeModuleProps {
  studentName: string;
  selectedLessonId: string;
  submissions: PracticeSubmission[];
  onSelectLesson: (lessonId: string) => void;
  onSaveSubmission: (sub: PracticeSubmission) => Promise<void>;
}

export const PracticeModule: React.FC<PracticeModuleProps> = ({
  studentName,
  selectedLessonId,
  submissions,
  onSelectLesson,
  onSaveSubmission,
}) => {
  const lesson = LESSONS.find((l) => l.id === selectedLessonId) || LESSONS[0];
  const topic = getTopicById(lesson.topicId);
  const exercises = getPracticesByLesson(lesson.id);

  const [activeExIdx, setActiveExIdx] = useState(0);
  const currentExercise = exercises[activeExIdx] || exercises[0];

  const existingSubmission = submissions.find(
    (s) => s.exerciseId === currentExercise?.id
  );

  const [answerText, setAnswerText] = useState(existingSubmission?.answerText || '');
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [showSavedList, setShowSavedList] = useState(false);

  useEffect(() => {
    const found = submissions.find((s) => s.exerciseId === currentExercise?.id);
    setAnswerText(found?.answerText || '');
    setNotice(null);
  }, [currentExercise?.id, submissions]);

  const handleSave = async () => {
    if (!currentExercise) return;
    if (!answerText.trim()) {
      setNotice({
        type: 'err',
        text: 'Vui lòng nhập nội dung câu trả lời hoặc kết quả thực hành trước khi lưu.',
      });
      return;
    }

    setSaving(true);
    setNotice(null);
    try {
      const sub: PracticeSubmission = {
        id: `prac-sub-${Date.now()}`,
        studentName,
        exerciseId: currentExercise.id,
        lessonId: lesson.id,
        tier: currentExercise.tier,
        title: currentExercise.title,
        answerText: answerText.trim(),
        submittedAt: new Date().toISOString(),
      };
      await onSaveSubmission(sub);
      setNotice({
        type: 'ok',
        text: `Đã lưu kết quả "${currentExercise.tier}" cho ${lesson.title} thành công!`,
      });
    } catch (err) {
      setNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Không thể lưu bài thực hành.',
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="bg-white rounded-2xl p-6 border border-[#047857]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-[#C2410C] uppercase tracking-wider">
            Phân hệ 5 · Bài tập thực hành (3 bài thực hành / mỗi bài học)
          </div>
          <h2 className="text-2xl font-bold text-[#052E22] mt-0.5">
            {lesson.title}
          </h2>
          <p className="text-xs text-[#36594B] mt-1">{topic?.title}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={lesson.id}
            onChange={(e) => {
              onSelectLesson(e.target.value);
              setActiveExIdx(0);
            }}
            className="px-3.5 py-2.5 rounded-xl border border-[#047857]/35 bg-[#FFF4E6] text-sm font-bold text-[#052E22] max-w-xs sm:max-w-sm"
          >
            {LESSONS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.title}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setShowSavedList((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#052E22] text-white text-xs font-bold hover:bg-[#047857] transition-colors"
          >
            <History className="w-4 h-4 text-[#34D399]" />
            <span>Bài đã lưu ({submissions.length})</span>
          </button>
        </div>
      </div>

      {/* Saved Review Drawer / Section */}
      <AnimatePresence>
        {showSavedList && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-2xl p-6 border border-[#34D399] space-y-4"
          >
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-[#052E22]">
              Lịch sử bài thực hành đã lưu của {studentName}
            </h3>
            <button
              type="button"
              onClick={() => setShowSavedList(false)}
              className="text-xs font-bold text-[#047857] hover:underline"
            >
              Ẩn danh sách
            </button>
          </div>

          {submissions.length === 0 ? (
            <p className="text-sm text-[#4E6E61]">
              Chưa có bài thực hành nào được lưu. Hãy hoàn thành bài tập bên dưới và nhấn "Lưu kết quả thực hành".
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {submissions.map((sub) => (
                <div
                  key={sub.id}
                  className="p-4 rounded-xl bg-[#FFF4E6]/70 border border-[#047857]/25 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#047857]">{sub.tier}</span>
                    <span className="text-[#4E6E61] tabular-nums">
                      {new Date(sub.submittedAt).toLocaleString('vi-VN')}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-[#052E22]">{sub.title}</div>
                  <p className="text-xs text-[#294A3D] line-clamp-3 whitespace-pre-wrap bg-white p-2.5 rounded-lg border border-slate-100">
                    {sub.answerText}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectLesson(sub.lessonId);
                      const tierIdx = sub.tier === 'Cơ bản' ? 0 : sub.tier === 'Nâng cao' ? 1 : 2;
                      setActiveExIdx(tierIdx);
                      setShowSavedList(false);
                    }}
                    className="text-xs font-bold text-[#047857] hover:underline"
                  >
                    Mở lại bài tập này →
                  </button>
                </div>
              ))}
            </div>
          )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3 Tiers Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {exercises.map((ex, idx) => {
          const isSaved = submissions.some((s) => s.exerciseId === ex.id);
          const isActive = activeExIdx === idx;
          return (
            <motion.button
              key={ex.id}
              type="button"
              onClick={() => setActiveExIdx(idx)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.14 }}
              className={`p-4 rounded-2xl border text-left transition-colors ${
                isActive
                  ? 'bg-[#052E22] text-white border-[#34D399] shadow-[0_0_18px_rgba(52,211,153,0.3)]'
                  : 'bg-[#FFF4E6] text-[#052E22] border-[#34D399]/40 hover:bg-white'
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-1">
                <span className={isActive ? 'text-[#34D399] font-bold' : 'text-[#047857] font-bold'}>
                  Bài {idx + 1}: {ex.tier}
                </span>
                {isSaved && (
                  <span className={isActive ? 'text-emerald-300 font-bold' : 'text-emerald-700 font-bold'}>
                    ✓ Đã lưu
                  </span>
                )}
              </div>
              <div className="text-sm font-bold line-clamp-1">{ex.title}</div>
            </motion.button>
          );
        })}
      </div>

      {/* Selected Practice Detail & Student Submission Form */}
      <AnimatePresence mode="wait" initial={false}>
        {currentExercise && (
          <motion.div
            key={currentExercise.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
          {/* Instructions */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-5">
            <div className="flex items-start gap-3 border-b border-slate-100 pb-4">
              <div className="w-10 h-10 rounded-xl bg-[#047857] text-white flex items-center justify-center shrink-0">
                <Laptop className="w-5 h-5 text-[#34D399]" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#047857]">
                  Cấp độ: {currentExercise.tier}
                </div>
                <h3 className="text-xl font-bold text-[#052E22]">{currentExercise.title}</h3>
              </div>
            </div>

            <div className="space-y-4 text-sm text-[#052E22]">
              <div className="p-4 rounded-xl bg-[#FFF4E6]/70 border border-[#34D399]/35">
                <div className="font-bold text-[#052E22] mb-1">Mục tiêu</div>
                <p>{currentExercise.objective}</p>
              </div>

              <div>
                <div className="font-bold text-[#052E22] mb-1.5">Yêu cầu thực hiện</div>
                <ul className="list-disc pl-5 space-y-1">
                  {currentExercise.requirements.map((req, i) => (
                    <li key={i}>{req}</li>
                  ))}
                </ul>
              </div>

              {currentExercise.inputData && (
                <div>
                  <div className="font-bold text-[#052E22] mb-1.5">Dữ liệu đầu vào</div>
                  <pre className="p-3.5 rounded-xl bg-[#052E22] text-[#34D399] text-xs font-mono-code whitespace-pre-wrap overflow-x-auto">
                    {currentExercise.inputData}
                  </pre>
                </div>
              )}

              <div>
                <div className="font-bold text-[#052E22] mb-1.5">Hướng dẫn từng bước</div>
                <ol className="list-decimal pl-5 space-y-1.5">
                  {currentExercise.steps.map((st, i) => (
                    <li key={i}>{st}</li>
                  ))}
                </ol>
              </div>

              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="font-bold text-emerald-900 mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  <span>Kết quả mong đợi</span>
                </div>
                <p className="text-emerald-950 text-sm">{currentExercise.expectedResult}</p>
              </div>

              <div>
                <div className="font-bold text-[#052E22] mb-1.5 flex items-center gap-1.5">
                  <ClipboardList className="w-4 h-4 text-[#047857]" />
                  <span>Tiêu chí đánh giá</span>
                </div>
                <ul className="list-disc pl-5 space-y-1 text-xs text-[#36594B]">
                  {currentExercise.criteria.map((cr, i) => (
                    <li key={i}>{cr}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Student Answer Workspace */}
          <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-[#047857]/25 space-y-3.5 sticky top-[90px]">
            <h3 className="text-base font-bold text-[#052E22]">
              Bài làm của {studentName}
            </h3>

            <textarea
              rows={12}
              value={answerText}
              onChange={(e) => setAnswerText(e.target.value)}
              placeholder="Nhập kết quả thực hiện hoặc mã nguồn Python của em tại đây..."
              className="w-full p-4 rounded-xl border border-[#047857]/35 bg-[#FFFBF5] text-sm text-[#052E22] font-mono-code focus:outline-none focus:border-[#047857] focus:ring-2 focus:ring-[#34D399]/40"
            />

            {notice && (
              <div
                className={`p-3 rounded-xl text-xs font-bold flex items-start gap-2 ${
                  notice.type === 'ok'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-red-50 text-red-700 border border-red-200'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{notice.text}</span>
              </div>
            )}

            <motion.button
              type="button"
              disabled={saving}
              onClick={handleSave}
              whileHover={saving ? undefined : { y: -1, scale: 1.015 }}
              whileTap={saving ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.14 }}
              className="btn-tech-shine w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#047857] hover:bg-[#052E22] disabled:opacity-50 text-white text-sm font-bold shadow-md"
            >
              <Save className="w-4 h-4 text-[#34D399]" />
              <span>{saving ? 'Đang lưu...' : 'Lưu kết quả thực hành'}</span>
            </motion.button>
          </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
