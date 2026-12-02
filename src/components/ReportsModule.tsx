import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import * as XLSX from 'xlsx';
import {
  Award,
  Download,
  FileSpreadsheet,
  FileText,
  Printer,
  TrendingUp,
} from 'lucide-react';
import type { CognitiveLevel, StudentRecord } from '../types/learning';
import { LESSONS, TOPICS } from '../data/curriculum';

interface ReportsModuleProps {
  student: StudentRecord;
}

export const ReportsModule: React.FC<ReportsModuleProps> = ({ student }) => {
  const exams = student.examResults;
  const completedLessons = student.completedLessonIds.length;
  const totalLessons = LESSONS.length;
  const curriculumPct = Math.round((completedLessons / totalLessons) * 100);

  const avgScore = useMemo(() => {
    if (exams.length === 0) return 0;
    return Number((exams.reduce((s, e) => s + e.score, 0) / exams.length).toFixed(2));
  }, [exams]);

  // 1. Cognitive Level Aggregate
  const levelStats = useMemo(() => {
    const levels: CognitiveLevel[] = ['Nhận biết', 'Thông hiểu', 'Vận dụng'];
    return levels.map((lvl) => {
      let total = 0;
      let correct = 0;
      for (const e of exams) {
        const found = e.levelBreakdown.find((b) => b.level === lvl);
        if (found) {
          total += found.total;
          correct += found.correct;
        }
      }
      const pct = total > 0 ? Math.round((correct / total) * 100) : 0;
      return { level: lvl, total, correct, pct };
    });
  }, [exams]);

  // 2. Topic Competence (combining lesson progress & exam scores per topic)
  const topicCompetence = useMemo(() => {
    return TOPICS.map((t) => {
      const done = t.lessonIds.filter((id) => student.completedLessonIds.includes(id)).length;
      const lessonPct = Math.round((done / t.lessonIds.length) * 100);
      const topicExams = exams.filter((e) => e.topicId === t.id);
      const avgTopicScore =
        topicExams.length > 0
          ? Number(
              (topicExams.reduce((s, e) => s + e.score, 0) / topicExams.length).toFixed(1)
            )
          : null;
      return {
        id: t.id,
        shortLabel: `CĐ ${t.number}`,
        title: t.title,
        lessonPct,
        done,
        total: t.lessonIds.length,
        avgTopicScore,
      };
    });
  }, [exams, student.completedLessonIds]);

  // Chronological scores for line chart (oldest -> newest)
  const scoreSeries = useMemo(() => {
    return [...exams].reverse().slice(-10);
  }, [exams]);

  const formatDuration = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}p ${s}s`;
  };

  const handleExportExcel = () => {
    const wb = XLSX.utils.book_new();

    const summaryRows = [
      ['BÁO CÁO KẾT QUẢ HỌC TẬP – SMART LEARNING TIN HỌC 10'],
      ['Trường học', student.schoolName],
      ['Học sinh', `${student.name} (Lớp ${student.className})`],
      ['Giáo viên hướng dẫn', student.teacherName],
      ['Môn học', 'Tin học 10 – Kết nối tri thức với cuộc sống'],
      ['Thời gian xuất báo cáo', new Date().toLocaleString('vi-VN')],
      [],
      ['CHỈ SỐ TỔNG HỢP', 'GIÁ TRỊ'],
      ['Bài học đã hoàn thành', `${completedLessons} / ${totalLessons} (${curriculumPct}%)`],
      ['Tổng số bài kiểm tra', exams.length],
      ['Điểm trung bình', exams.length > 0 ? avgScore : 'Chưa có'],
      ['Số bài thực hành đã lưu', student.practiceSubmissions.length],
      [],
      ['KẾT QUẢ THEO MỨC ĐỘ NHẬN THỨC', 'Số câu đúng', 'Tổng số câu', 'Tỷ lệ (%)'],
      ...levelStats.map((ls) => [ls.level, ls.correct, ls.total, ls.pct]),
    ];
    const wsSummary = XLSX.utils.aoa_to_sheet(summaryRows);
    XLSX.utils.book_append_sheet(wb, wsSummary, 'TongQuan');

    const historyRows = [
      [
        'STT',
        'Tên bài kiểm tra',
        'Chế độ',
        'Thời gian làm bài',
        'Tổng số câu',
        'Số câu đúng',
        'Số câu sai',
        'Điểm số (10)',
        'Tỷ lệ hoàn thành (%)',
        'Ngày kiểm tra',
      ],
      ...exams.map((ex, idx) => [
        idx + 1,
        ex.examTitle,
        ex.mode === 'exam' ? 'Thi thử' : 'Luyện tập',
        formatDuration(ex.durationSeconds),
        ex.totalQuestions,
        ex.correctCount,
        ex.wrongCount,
        ex.score,
        ex.completionRate,
        new Date(ex.completedAt).toLocaleString('vi-VN'),
      ]),
    ];
    const wsHistory = XLSX.utils.aoa_to_sheet(historyRows);
    XLSX.utils.book_append_sheet(wb, wsHistory, 'LichSuKiemTra');

    XLSX.writeFile(
      wb,
      `BaoCao_TinHoc10_${student.name.replace(/\s+/g, '_')}.xlsx`
    );
  };

  const handlePrintPdf = () => {
    window.print();
  };

  return (
    <div className="space-y-6 print-full-width">
      {/* Print-only Institutional Header */}
      <div className="hidden print-only border-b-2 border-[#052E22] pb-4 mb-6">
        <div className="flex justify-between items-start">
          <div>
            <div className="text-sm font-bold uppercase">{student.schoolName}</div>
            <div className="text-xl font-bold mt-1">
              BÁO CÁO KẾT QUẢ HỌC TẬP – SMART LEARNING TIN HỌC 10
            </div>
            <div className="text-sm mt-1">
              Bộ sách: Kết nối tri thức với cuộc sống · Giáo viên hướng dẫn: {student.teacherName}
            </div>
          </div>
          <div className="text-right text-sm">
            <div>Học sinh: <strong>{student.name}</strong> ({student.className})</div>
            <div>Ngày xuất báo cáo: {new Date().toLocaleString('vi-VN')}</div>
          </div>
        </div>
      </div>

      {/* Screen Header + Export Buttons */}
      <div className="no-print bg-white rounded-2xl p-6 border border-[#047857]/25 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-[#C2410C] uppercase tracking-wider">
            Phân hệ 7 · Kết quả và Báo cáo năng lực
          </div>
          <h2 className="text-2xl font-bold text-[#052E22] mt-0.5">
            Hồ sơ kết quả của {student.name} ({student.className})
          </h2>
          <p className="text-xs text-[#36594B] mt-1">
            Trường {student.schoolName} · Môn Tin học 10 · GVHD: {student.teacherName}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <motion.button
            type="button"
            onClick={handleExportExcel}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.14 }}
            className="btn-tech-shine inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Xuất Excel (.xlsx)</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={handlePrintPdf}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.14 }}
            className="btn-tech-shine inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#047857] hover:bg-[#059669] text-white text-xs font-bold shadow-xs transition-colors"
          >
            <Download className="w-4 h-4 text-[#34D399]" />
            <span>Xuất PDF</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={handlePrintPdf}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.14 }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFF4E6] hover:bg-[#FFE4C4] text-[#052E22] border border-[#FDBA74] text-xs font-bold transition-colors"
          >
            <Printer className="w-4 h-4 text-[#C2410C]" />
            <span>In báo cáo</span>
          </motion.button>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#FFF4E6] rounded-2xl p-5 border border-[#FDBA74]">
          <div className="text-xs font-bold text-[#C2410C]">Họ tên học sinh</div>
          <div className="text-xl font-bold text-[#052E22] mt-1">{student.name}</div>
          <div className="text-xs text-[#047857] mt-1">Lớp {student.className} · {student.schoolName}</div>
        </div>

        <div className="bg-[#FFF4E6] rounded-2xl p-5 border border-[#FDBA74]">
          <div className="text-xs font-bold text-[#C2410C]">Điểm trung bình</div>
          <div className="text-3xl font-bold text-[#052E22] mt-1 tabular-nums">
            {exams.length > 0 ? `${avgScore}/10` : '—'}
          </div>
          <div className="text-xs text-[#047857] mt-1 tabular-nums">
            Tổng {exams.length} bài kiểm tra
          </div>
        </div>

        <div className="bg-[#FFF4E6] rounded-2xl p-5 border border-[#FDBA74]">
          <div className="text-xs font-bold text-[#C2410C]">Tỷ lệ hoàn thành chương trình</div>
          <div className="text-3xl font-bold text-[#047857] mt-1 tabular-nums">
            {curriculumPct}%
          </div>
          <div className="text-xs text-[#36594B] mt-1 tabular-nums">
            {completedLessons}/{totalLessons} bài học
          </div>
        </div>

        <div className="bg-[#FFF4E6] rounded-2xl p-5 border border-[#FDBA74]">
          <div className="text-xs font-bold text-[#C2410C]">Tổng số câu đúng / đã làm</div>
          <div className="text-3xl font-bold text-[#052E22] mt-1 tabular-nums">
            {exams.reduce((s, e) => s + e.correctCount, 0)}/
            {exams.reduce((s, e) => s + e.totalQuestions, 0)}
          </div>
          <div className="text-xs text-[#36594B] mt-1">Trên các bài kiểm tra</div>
        </div>
      </div>

      {/* 4 Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart 1: Score Over Time (Line SVG Chart) */}
        <div className="bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#052E22] flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#047857]" />
              <span>1. Biểu đồ điểm số theo thời gian</span>
            </h3>
            <span className="text-xs text-[#4E6E61]">10 lượt gần nhất</span>
          </div>

          {scoreSeries.length === 0 ? (
            <div className="h-48 flex items-center justify-center rounded-xl bg-[#FFF4E6]/50 border border-dashed border-[#047857]/30 text-xs text-[#4E6E61]">
              Chưa có dữ liệu điểm số. Hãy hoàn thành bài luyện tập hoặc thi thử trong Phân hệ 4.
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <svg viewBox="0 0 460 190" className="w-full h-48">
                {/* Horizontal grid lines 0, 5, 10 */}
                {[0, 5, 10].map((val) => {
                  const y = 155 - (val / 10) * 125;
                  return (
                    <g key={val}>
                      <line x1="36" y1={y} x2="440" y2={y} stroke="#E2E8F0" strokeDasharray="3 3" />
                      <text x="10" y={y + 4} fontSize="11" fill="#4E6E61">
                        {val}
                      </text>
                    </g>
                  );
                })}
                {/* Polyline */}
                {scoreSeries.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#047857"
                    strokeWidth="3"
                    points={scoreSeries
                      .map((ex, i) => {
                        const x = 55 + (i * 370) / Math.max(scoreSeries.length - 1, 1);
                        const y = 155 - (ex.score / 10) * 125;
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />
                )}
                {/* Data points */}
                {scoreSeries.map((ex, i) => {
                  const x =
                    scoreSeries.length === 1
                      ? 230
                      : 55 + (i * 370) / Math.max(scoreSeries.length - 1, 1);
                  const y = 155 - (ex.score / 10) * 125;
                  return (
                    <g key={ex.id}>
                      <circle cx={x} cy={y} r="5.5" fill="#FB923C" stroke="#052E22" strokeWidth="2" />
                      <text x={x} y={y - 10} textAnchor="middle" fontSize="11" fontWeight="bold" fill="#052E22">
                        {ex.score.toFixed(1)}
                      </text>
                      <text x={x} y="176" textAnchor="middle" fontSize="10" fill="#4E6E61">
                        Lần {i + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </div>

        {/* Chart 2: Learning Progress across Topics */}
        <div className="bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-4">
          <h3 className="text-base font-bold text-[#052E22]">
            2. Biểu đồ tiến độ học tập theo chủ đề
          </h3>
          <div className="space-y-3">
            {topicCompetence.map((tc) => (
              <div key={tc.id} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-[#052E22] truncate pr-2">{tc.title}</span>
                  <span className="font-bold text-[#047857] tabular-nums shrink-0">
                    {tc.done}/{tc.total} ({tc.lessonPct}%)
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-[#FFF4E6] overflow-hidden border border-[#047857]/20">
                  <div
                    className="h-full bg-gradient-to-r from-[#052E22] via-[#047857] to-[#34D399]"
                    style={{ width: `${tc.lessonPct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 3: Competence by Topic (Bar SVG Chart) */}
        <div className="bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-4">
          <h3 className="text-base font-bold text-[#052E22]">
            3. Biểu đồ năng lực theo chủ đề (Điểm TB &amp; Tiến độ)
          </h3>
          <div className="grid grid-cols-6 gap-2 items-end h-44 pt-4 px-2 bg-[#FFFBF5] rounded-xl border border-slate-100">
            {topicCompetence.map((tc) => {
              const scoreVal = tc.avgTopicScore !== null ? tc.avgTopicScore * 10 : tc.lessonPct;
              const hPct = Math.max(scoreVal, 6);
              return (
                <div key={tc.id} className="flex flex-col items-center justify-end h-full gap-1.5">
                  <span className="text-[11px] font-bold text-[#052E22] tabular-nums">
                    {tc.avgTopicScore !== null ? `${tc.avgTopicScore}đ` : `${tc.lessonPct}%`}
                  </span>
                  <div className="w-full max-w-[38px] flex-1 flex items-end">
                    <div
                      className="w-full rounded-t-lg bg-gradient-to-t from-[#047857] to-[#34D399] border border-[#052E22]/20 transition-all"
                      style={{ height: `${hPct}%` }}
                      title={`${tc.title}: ${tc.avgTopicScore !== null ? `${tc.avgTopicScore} điểm` : `${tc.lessonPct}% bài học`}`}
                    />
                  </div>
                  <span className="text-[11px] font-bold text-[#36594B]">{tc.shortLabel}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chart 4: Results by Cognitive Level */}
        <div className="bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-4">
          <h3 className="text-base font-bold text-[#052E22] flex items-center gap-2">
            <Award className="w-5 h-5 text-[#047857]" />
            <span>4. Biểu đồ kết quả theo mức độ nhận thức</span>
          </h3>
          <div className="space-y-4 pt-1">
            {levelStats.map((ls) => (
              <div key={ls.level} className="p-3.5 rounded-xl bg-[#FFF4E6]/65 border border-[#34D399]/35">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="font-bold text-[#052E22]">{ls.level}</span>
                  <span className="font-bold text-[#047857] tabular-nums">
                    {ls.correct}/{ls.total} câu đúng ({ls.pct}%)
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-white overflow-hidden border border-[#047857]/20">
                  <div
                    className="h-full bg-gradient-to-r from-[#047857] to-[#34D399]"
                    style={{ width: `${ls.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Exam History Table */}
      <div className="bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#052E22] flex items-center gap-2">
            <FileText className="w-5 h-5 text-[#047857]" />
            <span>Lịch sử kiểm tra chi tiết</span>
          </h3>
          <span className="text-xs font-bold text-[#047857] tabular-nums">
            {exams.length} bài kiểm tra
          </span>
        </div>

        {exams.length === 0 ? (
          <div className="p-8 text-center rounded-xl bg-[#FFF4E6]/50 border border-dashed border-[#047857]/30 text-sm text-[#4E6E61]">
            Chưa có bài kiểm tra nào được ghi nhận. Khi em hoàn thành Luyện tập hoặc Thi thử, hệ thống sẽ tự động lưu kết quả vào bảng này.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#052E22] text-white">
                  <th className="py-3 px-3 rounded-tl-xl">Tên bài kiểm tra</th>
                  <th className="py-3 px-3">Thời gian làm</th>
                  <th className="py-3 px-3 text-right">Tổng câu</th>
                  <th className="py-3 px-3 text-right">Đúng</th>
                  <th className="py-3 px-3 text-right">Sai</th>
                  <th className="py-3 px-3 text-right">Điểm số</th>
                  <th className="py-3 px-3 text-right">Hoàn thành</th>
                  <th className="py-3 px-3 rounded-tr-xl text-right">Ngày kiểm tra</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 tabular-nums">
                {exams.map((ex, idx) => (
                  <tr key={ex.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FFF4E6]/35'}>
                    <td className="py-3 px-3 font-bold text-[#052E22]">{ex.examTitle}</td>
                    <td className="py-3 px-3 text-[#36594B]">{formatDuration(ex.durationSeconds)}</td>
                    <td className="py-3 px-3 text-right">{ex.totalQuestions}</td>
                    <td className="py-3 px-3 text-right font-bold text-emerald-700">
                      {ex.correctCount}
                    </td>
                    <td className="py-3 px-3 text-right font-bold text-red-600">
                      {ex.wrongCount}
                    </td>
                    <td className="py-3 px-3 text-right font-bold text-[#047857]">
                      {ex.score.toFixed(2)}
                    </td>
                    <td className="py-3 px-3 text-right">{ex.completionRate}%</td>
                    <td className="py-3 px-3 text-right text-xs text-[#4E6E61]">
                      {new Date(ex.completedAt).toLocaleString('vi-VN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
