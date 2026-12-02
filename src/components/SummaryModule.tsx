import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpenCheck,
  CheckCircle2,
  GitBranch,
  HelpCircle,
  Image as ImageIcon,
  Lightbulb,
  Network,
  Target,
  XCircle,
} from 'lucide-react';
import { LESSONS, getTopicById } from '../data/curriculum';

interface SummaryModuleProps {
  selectedLessonId: string;
  onSelectLesson: (lessonId: string) => void;
}

export const SummaryModule: React.FC<SummaryModuleProps> = ({
  selectedLessonId,
  onSelectLesson,
}) => {
  const lesson = LESSONS.find((l) => l.id === selectedLessonId) || LESSONS[0];
  const topic = getTopicById(lesson.topicId);
  const [selfAnswers, setSelfAnswers] = useState<Record<string, number>>({});

  const handleLessonChange = (id: string) => {
    setSelfAnswers({});
    onSelectLesson(id);
  };

  return (
    <div className="space-y-6">
      {/* Header & Lesson Selector */}
      <div className="bg-white rounded-2xl p-5 border border-[#047857]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-[#C2410C] uppercase tracking-wider">
            Phân hệ 3 · Tóm tắt kiến thức
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#052E22] mt-0.5">
            {lesson.title}
          </h2>
          <p className="text-xs text-[#36594B] mt-0.5">{topic?.title}</p>
        </div>

        <div className="w-full lg:w-96">
          <label htmlFor="summary-lesson-select" className="block text-xs font-bold text-[#052E22] mb-1">
            Chọn bài học
          </label>
          <select
            id="summary-lesson-select"
            value={lesson.id}
            onChange={(e) => handleLessonChange(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl border border-[#047857]/35 bg-[#FFF4E6] text-sm font-bold text-[#052E22] focus:outline-none focus:border-[#047857]"
          >
            {LESSONS.map((l) => (
              <option key={l.id} value={l.id}>
                {l.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={lesson.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6"
        >
      {/* 1. Mục tiêu bài học & 2. Kiến thức trọng tâm */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-[#FFF4E6] rounded-2xl p-6 border border-[#34D399]/45 space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#052E22] text-[#34D399] flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#052E22]">1. Mục tiêu bài học</h3>
          </div>
          <ul className="space-y-2.5 text-sm text-[#052E22] leading-relaxed">
            {lesson.summary.objectives.map((obj, i) => (
              <li key={i} className="flex items-start gap-2.5 bg-white/80 p-3 rounded-xl border border-[#047857]/15">
                <CheckCircle2 className="w-4 h-4 text-[#047857] shrink-0 mt-0.5" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#047857] text-white flex items-center justify-center">
              <BookOpenCheck className="w-5 h-5 text-[#34D399]" />
            </div>
            <h3 className="text-lg font-bold text-[#052E22]">2. Kiến thức trọng tâm</h3>
          </div>

          <div className="space-y-3">
            {lesson.summary.coreKnowledge.map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#F4FBF8] border border-[#047857]/15 space-y-2">
                <h4 className="text-sm font-bold text-[#047857]">{item.heading}</h4>
                <ul className="list-disc pl-5 space-y-1 text-sm text-[#052E22]">
                  {item.points.map((p, pIdx) => (
                    <li key={pIdx}>{p}</li>
                  ))}
                </ul>
                {item.codeExample && (
                  <pre className="mt-2 p-3.5 rounded-xl bg-[#052E22] text-[#34D399] text-xs font-mono-code overflow-x-auto">
                    <code>{item.codeExample}</code>
                  </pre>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Khái niệm quan trọng */}
      <div className="bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#FFF4E6] text-[#047857] flex items-center justify-center border border-[#34D399]/50">
            <Network className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-[#052E22]">3. Khái niệm quan trọng</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#052E22] text-white">
                <th className="py-3 px-4 rounded-tl-xl w-1/3">Thuật ngữ / Khái niệm</th>
                <th className="py-3 px-4 rounded-tr-xl">Định nghĩa chuẩn SGK</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {lesson.summary.keyConcepts.map((kc, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FFF4E6]/45'}>
                  <td className="py-3 px-4 font-bold text-[#047857]">{kc.term}</td>
                  <td className="py-3 px-4 text-[#052E22]">{kc.definition}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. Sơ đồ tư duy & 5. Hình minh họa */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* 4. Sơ đồ tư duy trực quan */}
        <div className="lg:col-span-7 bg-[#052E22] text-white rounded-2xl p-6 border border-[#34D399]/50 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <GitBranch className="w-5 h-5 text-[#34D399]" />
              <h3 className="text-lg font-bold text-white">4. Sơ đồ tư duy bài học</h3>
            </div>

            <div className="flex flex-col items-center space-y-5 py-2">
              {/* Root Node */}
              <div className="px-6 py-3 rounded-2xl bg-gradient-to-r from-[#047857] to-[#10B981] border-2 border-[#34D399] text-center font-bold text-base shadow-[0_0_24px_rgba(52,211,153,0.4)]">
                {lesson.summary.mindMap.center}
              </div>

              {/* Connector stem */}
              <div className="w-0.5 h-4 bg-[#34D399]/70" />

              {/* Branches */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-3">
                {lesson.summary.mindMap.branches.map((branch, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#084735] border border-[#34D399]/45 p-3.5 space-y-2"
                  >
                    <div className="text-xs font-bold text-[#34D399] border-b border-[#34D399]/25 pb-1.5">
                      Nhánh {idx + 1}: {branch.title}
                    </div>
                    <ul className="space-y-1.5 text-xs text-[#FFEDD5]">
                      {branch.items.map((node, nIdx) => (
                        <li key={nIdx} className="flex items-start gap-1.5">
                          <span className="text-[#34D399]">•</span>
                          <span>{node}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 5. Hình minh họa */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-[#047857]/25 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <ImageIcon className="w-5 h-5 text-[#047857]" />
              <h3 className="text-lg font-bold text-[#052E22]">5. Hình minh họa trực quan</h3>
            </div>
            <div className="rounded-xl overflow-hidden border border-[#34D399]/45 bg-[#052E22]">
              <img
                src={lesson.summary.illustration.imageUrl}
                alt={lesson.summary.illustration.caption}
                referrerPolicy="no-referrer"
                className="w-full h-52 object-cover"
              />
            </div>
            <p className="text-xs text-[#36594B] italic mt-3 leading-relaxed">
              Hình minh họa: {lesson.summary.illustration.caption}
            </p>
          </div>
        </div>
      </div>

      {/* 6. Ví dụ thực tế & 7. Những nội dung cần ghi nhớ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-3">
          <div className="flex items-center gap-2.5">
            <Lightbulb className="w-5 h-5 text-[#047857]" />
            <h3 className="text-lg font-bold text-[#052E22]">6. Ví dụ thực tế</h3>
          </div>
          <div className="space-y-3">
            {lesson.summary.realWorldExamples.map((ex, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-[#FFF4E6] border border-[#34D399]/35">
                <div className="text-sm font-bold text-[#052E22]">{ex.title}</div>
                <p className="text-sm text-[#294A3D] mt-1 leading-relaxed">{ex.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#FFF4E6] rounded-2xl p-6 border border-[#34D399]/45 space-y-3">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#047857]" />
            <h3 className="text-lg font-bold text-[#052E22]">7. Những nội dung cần ghi nhớ</h3>
          </div>
          <ul className="space-y-2.5 text-sm text-[#052E22]">
            {lesson.summary.takeaways.map((tk, idx) => (
              <li key={idx} className="p-3.5 rounded-xl bg-white border border-[#047857]/15 flex items-start gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#052E22] text-[#34D399] text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                  {idx + 1}
                </span>
                <span>{tk}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 8. Câu hỏi tự kiểm tra cuối bài */}
      <div className="bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-4">
        <div className="flex items-center gap-2.5">
          <HelpCircle className="w-5 h-5 text-[#047857]" />
          <h3 className="text-lg font-bold text-[#052E22]">8. Câu hỏi tự kiểm tra cuối bài</h3>
        </div>

        <div className="space-y-4">
          {lesson.summary.selfCheck.map((item, qIdx) => {
            const key = `${lesson.id}-${qIdx}`;
            const picked = selfAnswers[key];
            const answered = typeof picked === 'number';
            return (
              <div key={key} className="p-4 rounded-xl bg-[#F4FBF8] border border-[#047857]/20 space-y-3">
                <div className="text-sm font-bold text-[#052E22]">
                  Câu {qIdx + 1}: {item.question}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {item.options.map((opt, optIdx) => {
                    const isSelected = picked === optIdx;
                    const isCorrect = optIdx === item.correctIndex;
                    let btnStyle = 'bg-white border-slate-200 text-[#052E22] hover:border-[#047857]';
                    if (answered) {
                      if (isCorrect) {
                        btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                      } else if (isSelected) {
                        btnStyle = 'bg-red-50 border-red-400 text-red-900';
                      }
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => setSelfAnswers((prev) => ({ ...prev, [key]: optIdx }))}
                        className={`p-3 rounded-xl border text-left text-sm transition-all flex items-center gap-2 ${btnStyle}`}
                      >
                        <span className="font-bold text-[#047857]">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <span className="flex-1">{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div
                    className={`p-3 rounded-xl text-xs flex items-start gap-2 ${
                      picked === item.correctIndex
                        ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                        : 'bg-amber-50 text-amber-900 border border-amber-200'
                    }`}
                  >
                    {picked === item.correctIndex ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    )}
                    <div>
                      <strong>
                        {picked === item.correctIndex ? 'Chính xác! ' : 'Chưa đúng. '}
                      </strong>
                      {item.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
