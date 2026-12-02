import React from 'react';
import { motion } from 'motion/react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Laptop,
  PlayCircle,
  TrendingUp,
} from 'lucide-react';
import type { ModuleId, StudentRecord } from '../types/learning';
import { LESSONS, TOPICS } from '../data/curriculum';

interface OverviewModuleProps {
  student: StudentRecord;
  onNavigate: (module: ModuleId) => void;
  onOpenLesson: (lessonId: string) => void;
}

export const OverviewModule: React.FC<OverviewModuleProps> = ({
  student,
  onNavigate,
  onOpenLesson,
}) => {
  const totalLessons = LESSONS.length;
  const completedCount = student.completedLessonIds.length;
  const progressPct = Math.round((completedCount / totalLessons) * 100);
  const exams = student.examResults;
  const avgScore =
    exams.length > 0
      ? (exams.reduce((s, e) => s + e.score, 0) / exams.length).toFixed(2)
      : '0.00';

  const nextUnfinishedLesson =
    LESSONS.find((l) => !student.completedLessonIds.includes(l.id)) || LESSONS[0];

  // Build real recent learning activity feed from student's actual actions
  const recentActivities: {
    id: string;
    type: 'exam' | 'practice' | 'lesson';
    title: string;
    detail: string;
    time: string;
  }[] = [
    ...exams.slice(0, 5).map((e) => ({
      id: `act-ex-${e.id}`,
      type: 'exam' as const,
      title: `${e.mode === 'exam' ? 'Thi thử' : 'Luyện tập'}: ${e.examTitle}`,
      detail: `Đạt ${e.score.toFixed(1)}/10 (${e.correctCount}/${e.totalQuestions} câu đúng)`,
      time: new Date(e.completedAt).toLocaleString('vi-VN'),
    })),
    ...student.practiceSubmissions.slice(0, 5).map((p) => ({
      id: `act-pr-${p.id}`,
      type: 'practice' as const,
      title: `Thực hành (${p.tier}): ${p.title}`,
      detail: 'Đã lưu bài làm thực hành',
      time: new Date(p.submittedAt).toLocaleString('vi-VN'),
    })),
  ].slice(0, 8);

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl p-5 border border-[#FDBA74] tech-card-glow flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-[#C2410C] uppercase tracking-wider">
            Phân hệ 1 · Tổng quan
          </div>
          <h2 className="text-2xl font-bold text-[#052E22] mt-0.5">
            Tổng quan học tập – {student.name}
          </h2>
        </div>

        <motion.button
          type="button"
          onClick={() => onOpenLesson(nextUnfinishedLesson.id)}
          whileHover={{ y: -2, scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="btn-tech-shine inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#047857] hover:bg-[#059669] text-white text-sm font-bold shadow-[0_4px_14px_rgba(4,120,87,0.3)] shrink-0"
        >
          <PlayCircle className="w-5 h-5 text-[#34D399]" />
          <span>Bắt đầu học ngay</span>
        </motion.button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-[#FFF4E6] rounded-2xl p-4 border border-[#FDBA74]">
          <div className="flex items-center justify-between text-xs font-bold text-[#052E22]">
            <span>Số bài học</span>
            <BookOpen className="w-4 h-4 text-[#047857]" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-[#052E22] mt-1.5 tabular-nums">
            {completedCount}/{totalLessons}
          </div>
        </div>

        <div className="bg-[#FFF4E6] rounded-2xl p-4 border border-[#FDBA74]">
          <div className="flex items-center justify-between text-xs font-bold text-[#052E22]">
            <span>Bài kiểm tra</span>
            <ClipboardCheck className="w-4 h-4 text-[#047857]" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-[#052E22] mt-1.5 tabular-nums">
            {exams.length}
          </div>
        </div>

        <div className="bg-[#FFF4E6] rounded-2xl p-4 border border-[#FDBA74]">
          <div className="flex items-center justify-between text-xs font-bold text-[#052E22]">
            <span>Điểm trung bình</span>
            <Award className="w-4 h-4 text-[#047857]" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-[#052E22] mt-1.5 tabular-nums">
            {exams.length > 0 ? `${avgScore}/10` : '—'}
          </div>
        </div>

        <div className="bg-[#FFF4E6] rounded-2xl p-4 border border-[#FDBA74]">
          <div className="flex items-center justify-between text-xs font-bold text-[#052E22]">
            <span>Tiến độ hoàn thành</span>
            <TrendingUp className="w-4 h-4 text-[#047857]" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold text-[#047857] mt-1.5 tabular-nums">
            {progressPct}%
          </div>
          <div className="w-full h-1.5 rounded-full bg-white mt-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#047857] to-[#34D399]"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Topic Progress & Recent History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Progress by Topic */}
        <div className="lg:col-span-7 bg-white rounded-2xl p-5 border border-[#047857]/20">
          <div className="flex items-center justify-between mb-3.5">
            <h3 className="text-base font-bold text-[#052E22]">
              Tiến độ theo 6 Chủ đề
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('lessons')}
              className="text-xs font-bold text-[#047857] hover:underline"
            >
              Xem bài học
            </button>
          </div>

          <div className="space-y-3">
            {TOPICS.map((topic) => {
              const done = topic.lessonIds.filter((id) =>
                student.completedLessonIds.includes(id)
              ).length;
              const total = topic.lessonIds.length;
              const pct = Math.round((done / total) * 100);
              return (
                <div key={topic.id} className="p-3 rounded-xl bg-[#FFF4E6]/60 border border-[#047857]/15">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-bold text-[#052E22]">{topic.title}</span>
                    <span className="font-bold text-[#047857] tabular-nums shrink-0">
                      {done}/{total} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white mt-1.5 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#047857] to-[#34D399] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Recent History */}
        <div className="lg:col-span-5 bg-white rounded-2xl p-5 border border-[#047857]/20 flex flex-col">
          <div className="flex items-center justify-between mb-3.5">
            <h3 className="text-base font-bold text-[#052E22]">Lịch sử học tập gần đây</h3>
            <Clock className="w-4 h-4 text-[#047857]" />
          </div>

          {recentActivities.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-5 bg-[#FFF4E6]/50 rounded-xl border border-dashed border-[#047857]/30">
              <CheckCircle2 className="w-8 h-8 text-[#047857] mb-2 opacity-75" />
              <p className="text-sm font-bold text-[#052E22]">Chưa có lịch sử học tập</p>
              <button
                type="button"
                onClick={() => onOpenLesson(nextUnfinishedLesson.id)}
                className="mt-3 px-4 py-2 rounded-xl bg-[#047857] text-white text-xs font-bold hover:bg-[#052E22] transition-colors"
              >
                Học {nextUnfinishedLesson.title}
              </button>
            </div>
          ) : (
            <div className="space-y-3 overflow-y-auto max-h-[420px]">
              {recentActivities.map((act) => (
                <div
                  key={act.id}
                  className="p-3.5 rounded-xl bg-[#FFF4E6]/70 border border-[#34D399]/35 flex items-start gap-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#052E22] text-[#34D399] flex items-center justify-center shrink-0 mt-0.5">
                    {act.type === 'exam' ? (
                      <ClipboardCheck className="w-4 h-4" />
                    ) : (
                      <Laptop className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-[#052E22] truncate">
                      {act.title}
                    </div>
                    <div className="text-xs text-[#047857] font-semibold mt-0.5">
                      {act.detail}
                    </div>
                    <div className="text-[11px] text-[#4E6E61] mt-1 tabular-nums">
                      {act.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
