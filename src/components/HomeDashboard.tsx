import React from 'react';
import { motion } from 'motion/react';
import {
  Award,
  BarChart3,
  BookMarked,
  BookOpen,
  Bot,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  Hand,
  Laptop,
  Layers,
  Lightbulb,
  Play,
  School,
  Sparkles,
  Star,
  TrendingUp,
} from 'lucide-react';
import type { ModuleId, StudentRecord } from '../types/learning';
import { LESSONS } from '../data/curriculum';
import { MEDIA_ASSETS } from '../data/mediaAssets';

interface HomeDashboardProps {
  student: StudentRecord;
  officialQuestionCount: number;
  onNavigate: (module: ModuleId) => void;
}

const ModuleIllustration: React.FC<{ id: ModuleId }> = ({ id }) => {
  switch (id) {
    case 'overview':
      return (
        <svg viewBox="0 0 80 72" className="w-16 h-14 shrink-0" aria-hidden="true">
          <rect x="8" y="8" width="64" height="44" rx="7" fill="#052E22" stroke="#34D399" strokeWidth="2.5" />
          <rect x="13" y="13" width="54" height="34" rx="4" fill="#FFF4E6" />
          <path d="M40 20 L56 27 L40 34 L24 27 Z" fill="#047857" />
          <path d="M30 30 V37 C30 40 50 40 50 37 V30" fill="#FB923C" />
          <rect x="33" y="52" width="14" height="7" rx="1.5" fill="#047857" />
          <rect x="24" y="59" width="32" height="5" rx="2.5" fill="#052E22" />
        </svg>
      );
    case 'lessons':
      return (
        <svg viewBox="0 0 80 72" className="w-16 h-14 shrink-0" aria-hidden="true">
          <rect x="14" y="42" width="52" height="14" rx="4" fill="#052E22" stroke="#34D399" strokeWidth="1.8" />
          <rect x="18" y="45" width="44" height="8" rx="2" fill="#FFF4E6" />
          <rect x="16" y="27" width="48" height="14" rx="4" fill="#047857" stroke="#34D399" strokeWidth="1.8" />
          <rect x="20" y="30" width="40" height="8" rx="2" fill="#FFFBF5" />
          <rect x="14" y="12" width="52" height="14" rx="4" fill="#FB923C" stroke="#C2410C" strokeWidth="1.8" />
          <rect x="18" y="15" width="44" height="8" rx="2" fill="#FFF4E6" />
        </svg>
      );
    case 'summary':
      return (
        <svg viewBox="0 0 80 72" className="w-16 h-14 shrink-0" aria-hidden="true">
          <circle cx="40" cy="36" r="24" fill="#052E22" stroke="#34D399" strokeWidth="2.5" />
          <circle cx="40" cy="24" r="6" fill="#FB923C" />
          <circle cx="25" cy="43" r="5" fill="#34D399" />
          <circle cx="55" cy="43" r="5" fill="#34D399" />
          <line x1="40" y1="30" x2="28" y2="40" stroke="#FED7AA" strokeWidth="2" />
          <line x1="40" y1="30" x2="52" y2="40" stroke="#FED7AA" strokeWidth="2" />
          <line x1="30" y1="43" x2="50" y2="43" stroke="#FED7AA" strokeWidth="2" />
        </svg>
      );
    case 'quiz':
      return (
        <svg viewBox="0 0 80 72" className="w-16 h-14 shrink-0" aria-hidden="true">
          <rect x="14" y="10" width="42" height="54" rx="6" fill="#FFFFFF" stroke="#047857" strokeWidth="2.5" />
          <rect x="26" y="6" width="18" height="8" rx="3" fill="#052E22" />
          <rect x="21" y="21" width="7" height="7" rx="1.5" fill="#047857" />
          <rect x="32" y="23" width="18" height="3.5" rx="1.5" fill="#052E22" />
          <rect x="21" y="33" width="7" height="7" rx="1.5" fill="#047857" />
          <rect x="32" y="35" width="18" height="3.5" rx="1.5" fill="#052E22" />
          <rect x="21" y="45" width="7" height="7" rx="1.5" fill="#FB923C" />
          <rect x="32" y="47" width="16" height="3.5" rx="1.5" fill="#052E22" />
          <path d="M56 26 L68 14 L73 19 L61 31 L54 33 Z" fill="#FB923C" stroke="#C2410C" strokeWidth="1.5" />
        </svg>
      );
    case 'practice':
      return (
        <svg viewBox="0 0 80 72" className="w-16 h-14 shrink-0" aria-hidden="true">
          <rect x="12" y="12" width="56" height="36" rx="6" fill="#052E22" stroke="#34D399" strokeWidth="2.5" />
          <text x="40" y="35" textAnchor="middle" fontSize="15" fontWeight="bold" fill="#34D399" fontFamily="monospace">
            &lt;/&gt;
          </text>
          <path d="M6 50 H74 L70 59 H10 Z" fill="#047857" stroke="#052E22" strokeWidth="1.5" />
          <rect x="32" y="52" width="16" height="3" rx="1.5" fill="#FED7AA" />
        </svg>
      );
    case 'ai-tutor':
      return (
        <div className="w-16 h-14 rounded-xl overflow-hidden border-2 border-[#34D399] bg-[#052E22] shrink-0 shadow-sm">
          <img
            src={MEDIA_ASSETS.coRaAvatar}
            alt="Cô Ra AI"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      );
    case 'reports':
      return (
        <svg viewBox="0 0 80 72" className="w-16 h-14 shrink-0" aria-hidden="true">
          <rect x="14" y="40" width="10" height="20" rx="2" fill="#FB923C" />
          <rect x="28" y="31" width="10" height="29" rx="2" fill="#34D399" />
          <rect x="42" y="23" width="10" height="37" rx="2" fill="#047857" />
          <rect x="56" y="15" width="10" height="45" rx="2" fill="#052E22" />
          <path d="M14 33 L32 23 L46 16 L65 8" fill="none" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="65" cy="8" r="3" fill="#FB923C" />
        </svg>
      );
    case 'flashcards':
    default:
      return (
        <svg viewBox="0 0 80 72" className="w-16 h-14 shrink-0" aria-hidden="true">
          <rect x="10" y="16" width="32" height="42" rx="6" transform="rotate(-8 26 37)" fill="#FB923C" stroke="#C2410C" strokeWidth="2" />
          <text x="24" y="42" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#FFFFFF">
            A
          </text>
          <rect x="36" y="14" width="32" height="42" rx="6" transform="rotate(8 52 35)" fill="#047857" stroke="#34D399" strokeWidth="2" />
          <text x="53" y="41" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#FFF4E6">
            B
          </text>
        </svg>
      );
  }
};

interface ModuleCardConfig {
  id: ModuleId;
  num: string;
  title: string;
  tag: string;
  bullets: string[];
  btnLabel: string;
  icon: React.FC<{ className?: string }>;
}

const MODULE_CARDS: ModuleCardConfig[] = [
  {
    id: 'overview',
    num: '1',
    title: '1. Tổng quan',
    tag: 'Phân hệ 01',
    bullets: ['Theo dõi tiến độ học tập', 'Tổng hợp điểm số & kết quả', 'Lịch sử hoạt động gần đây'],
    btnLabel: 'Bắt đầu ngay',
    icon: BarChart3,
  },
  {
    id: 'lessons',
    num: '2',
    title: '2. Chủ đề & Bài học',
    tag: 'Phân hệ 02',
    bullets: ['Chủ đề 1–2: Máy tính & Mạng', 'Chủ đề 3–4: Đạo đức & Đồ họa', 'Chủ đề 5–6: Python & Hướng nghiệp'],
    btnLabel: 'Chọn bài học',
    icon: BookOpen,
  },
  {
    id: 'summary',
    num: '3',
    title: '3. Tóm tắt kiến thức',
    tag: 'Phân hệ 03',
    bullets: ['Nội dung trọng tâm SGK', 'Sơ đồ tư duy & Ví dụ', 'Kiến thức cần ghi nhớ'],
    btnLabel: 'Xem tóm tắt',
    icon: Lightbulb,
  },
  {
    id: 'quiz',
    num: '4',
    title: '4. Luyện tập & Thi thử',
    tag: 'Phân hệ 04',
    bullets: ['Ôn tập 10, 20, 30 câu', 'Phân bố 40% - 30% - 30%', 'Thi thử bấm giờ thực tế'],
    btnLabel: 'Làm bài ngay',
    icon: ClipboardCheck,
  },
  {
    id: 'practice',
    num: '5',
    title: '5. Bài tập thực hành',
    tag: 'Phân hệ 05',
    bullets: ['Thực hành 1: Cơ bản', 'Thực hành 2: Nâng cao', 'Thực hành 3: Vận dụng'],
    btnLabel: 'Vào thực hành',
    icon: Laptop,
  },
  {
    id: 'ai-tutor',
    num: '6',
    title: '6. Trợ lý AI học tập',
    tag: 'Phân hệ 06',
    bullets: ['Giải thích bài khó từng bước', 'Tạo câu hỏi trắc nghiệm mới', 'Đồng hành cùng Cô Ra AI'],
    btnLabel: 'Hỏi ngay',
    icon: Bot,
  },
  {
    id: 'reports',
    num: '7',
    title: '7. Kết quả & Báo cáo',
    tag: 'Phân hệ 07',
    bullets: ['Xem kết quả kiểm tra', 'Biểu đồ phân tích năng lực', 'Xuất báo cáo Excel / PDF'],
    btnLabel: 'Xem báo cáo',
    icon: TrendingUp,
  },
  {
    id: 'flashcards',
    num: '8',
    title: '8. Flashcard & Thuật ngữ',
    tag: 'Phân hệ 08',
    bullets: ['Ghi nhớ thuật ngữ nhanh', 'Tự kiểm tra khái niệm', 'Thử thách phản xạ 60 giây'],
    btnLabel: 'Bắt đầu học',
    icon: Layers,
  },
];

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  student,
  officialQuestionCount,
  onNavigate,
}) => {
  const completedLessons = student.completedLessonIds.length;
  const totalLessons = LESSONS.length;
  const progressPct = Math.round((completedLessons / totalLessons) * 100);
  const exams = student.examResults;
  const latestExam = exams[0];

  return (
    <div className="space-y-4">
      {/* BAND 1: Welcome Banner (9 cols) + Recent Score Card (3 cols) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-9 tech-dark-panel rounded-2xl p-5 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-5">
          {/* Subtle glowing tech book visual cleanly integrated without crowding text */}
          <img
            src={MEDIA_ASSETS.heroTechBook}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="hidden 2xl:block w-40 h-28 rounded-xl object-cover border border-[#34D399]/40 opacity-90 shrink-0 order-2"
          />

          <div className="space-y-2 flex-1 min-w-0 order-1">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-xl bg-[#047857] border border-[#34D399]/70 flex items-center justify-center shrink-0">
                <Hand className="w-5 h-5 text-[#FDBA74]" />
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-white leading-tight [text-wrap:balance]">
                Chào mừng bạn trở lại, {student.name}!
              </h2>
            </div>
            <p className="text-sm text-[#FED7AA] italic pl-13">
              Hãy bắt đầu hành trình chinh phục Tin học 10 ngay hôm nay nhé!
            </p>
            <div className="pl-13 flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="text-[#34D399]">Kết nối tri thức với cuộc sống</span>
              <span className="text-[#FED7AA]">·</span>
              <span className="text-[#FDBA74] tabular-nums">{officialQuestionCount} câu hỏi chuẩn</span>
            </div>
          </div>

          <div className="w-full md:w-64 shrink-0 order-3 bg-[#052E22]/90 border border-[#34D399]/45 rounded-xl p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-[#FED7AA] flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-[#34D399]" />
                <span>Tiến độ học tập</span>
              </span>
              <span className="text-base text-[#34D399] tabular-nums">{progressPct}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-[#021811] overflow-hidden border border-[#34D399]/35">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: Math.max(progressPct, 0) / 100 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full origin-left bg-gradient-to-r from-[#047857] via-[#059669] to-[#34D399]"
              />
            </div>
            <div className="text-xs text-[#FED7AA] tabular-nums">
              Đã hoàn thành: <strong className="text-white">{completedLessons} / {totalLessons}</strong> bài học
            </div>
          </div>
        </div>

        {/* Right Card: Điểm số gần đây */}
        <div className="lg:col-span-3 tech-dark-panel rounded-2xl p-4 text-white flex flex-col justify-between text-center">
          <div className="flex items-center justify-center gap-1.5 text-sm font-bold text-[#FED7AA]">
            <Star className="w-4 h-4 text-[#FB923C] fill-[#FB923C]" />
            <span>Điểm số gần đây</span>
          </div>

          <div className="flex items-center justify-center gap-3 my-2">
            <div className="w-11 h-11 rounded-xl bg-[#047857]/60 border border-[#34D399]/50 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-[#FB923C]" />
            </div>
            <div className="text-3xl font-bold text-[#FDBA74] tabular-nums leading-none">
              {latestExam ? latestExam.score.toFixed(1) : '—'}
              <span className="text-base text-white font-semibold">/10</span>
            </div>
          </div>

          <div className="text-xs text-[#FED7AA] tabular-nums">
            {latestExam
              ? `Ngày: ${new Date(latestExam.completedAt).toLocaleDateString('vi-VN')}`
              : 'Chưa có bài kiểm tra'}
          </div>
        </div>
      </section>

      {/* BAND 2: 8 Symmetrical Functional Module Cards (2 rows x 4 columns) */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
        {MODULE_CARDS.map((card, cardIdx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.24,
                delay: cardIdx * 0.03,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -3 }}
              className="h-full rounded-2xl overflow-hidden bg-[#FFFBF5] border border-[#FDBA74] tech-card-glow flex flex-col justify-between"
            >
              {/* Dark Tech Green Ribbon Header */}
              <div className="bg-gradient-to-r from-[#052E22] to-[#064E3B] px-3.5 py-2.5 flex items-center gap-2 border-b border-[#34D399]/50">
                <span className="w-7 h-7 rounded-lg bg-[#047857] border border-[#34D399]/70 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-[#34D399]" />
                </span>
                <h3 className="text-sm font-bold text-white truncate flex-1">
                  {card.title}
                </h3>
              </div>

              {/* Light Orange Card Body */}
              <div className="p-3.5 bg-gradient-to-b from-[#FFF4E6]/75 to-[#FFFBF5] flex-1 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2.5 flex-1">
                  <ul className="space-y-1.5 text-xs text-[#052E22] font-medium min-w-0 flex-1">
                    {card.bullets.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#047857] shrink-0 mt-0.5" />
                        <span className="leading-snug">{b}</span>
                      </li>
                    ))}
                  </ul>

                  <ModuleIllustration id={card.id} />
                </div>

                <div className="flex justify-center pt-1">
                  <motion.button
                    type="button"
                    onClick={() => onNavigate(card.id)}
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                    className="btn-tech-shine group/btn w-full max-w-[175px] inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#047857] hover:bg-[#059669] text-white text-xs font-bold shadow-[0_4px_12px_rgba(4,120,87,0.28)] hover:shadow-[0_6px_18px_rgba(52,211,153,0.4)] border border-[#34D399]/60 cursor-pointer"
                  >
                    <Play className="w-3 h-3 fill-current text-[#FED7AA] group-hover/btn:translate-x-0.5 transition-transform duration-150" />
                    <span>{card.btnLabel}</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* BAND 3: Symmetrical Bottom 3-Column Strip */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* Left: Thông tin lớp học */}
        <div className="lg:col-span-4 tech-dark-panel rounded-2xl overflow-hidden text-white flex flex-col">
          <div className="px-4 py-2 bg-[#052E22] border-b border-[#34D399]/35 flex items-center gap-2 text-sm font-bold text-[#FED7AA]">
            <GraduationCap className="w-4 h-4 text-[#34D399]" />
            <span>Thông tin lớp học</span>
          </div>
          <div className="p-4 flex items-center gap-3.5 flex-1">
            <div className="w-12 h-12 rounded-xl bg-[#FFF4E6] border border-[#FDBA74] flex items-center justify-center shrink-0">
              <School className="w-6 h-6 text-[#C2410C]" />
            </div>
            <div className="text-xs sm:text-sm space-y-1 min-w-0">
              <div className="truncate">
                <span className="text-[#FED7AA]">Trường:</span>{' '}
                <strong className="text-white">{student.schoolName}</strong>
              </div>
              <div className="truncate">
                <span className="text-[#FED7AA]">Môn học:</span>{' '}
                <strong className="text-white">Tin học 10 – Kết nối tri thức</strong>
              </div>
              <div className="truncate">
                <span className="text-[#FED7AA]">Giáo viên:</span>{' '}
                <strong className="text-[#34D399]">{student.teacherName}</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Middle: Thống kê nhanh */}
        <div className="lg:col-span-4 tech-dark-panel rounded-2xl overflow-hidden text-white flex flex-col">
          <div className="px-4 py-2 bg-[#052E22] border-b border-[#34D399]/35 flex items-center gap-2 text-sm font-bold text-[#FED7AA]">
            <BarChart3 className="w-4 h-4 text-[#34D399]" />
            <span>Thống kê nhanh</span>
          </div>
          <div className="p-4 grid grid-cols-3 gap-2 items-center flex-1 text-center">
            <div className="flex items-center justify-center gap-2">
              <BookMarked className="w-5 h-5 text-[#34D399] shrink-0" />
              <div className="text-left">
                <div className="text-lg font-bold text-white tabular-nums leading-none">
                  {totalLessons}
                </div>
                <div className="text-[11px] text-[#FED7AA] mt-0.5">Bài học</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 border-x border-[#34D399]/25 px-1">
              <FileText className="w-5 h-5 text-[#FB923C] shrink-0" />
              <div className="text-left">
                <div className="text-lg font-bold text-white tabular-nums leading-none">
                  {exams.length}
                </div>
                <div className="text-[11px] text-[#FED7AA] mt-0.5">Bài kiểm tra</div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2">
              <Award className="w-5 h-5 text-[#FDBA74] shrink-0" />
              <div className="text-left">
                <div className="text-lg font-bold text-[#34D399] tabular-nums leading-none">
                  {progressPct}%
                </div>
                <div className="text-[11px] text-[#FED7AA] mt-0.5">Hoàn thành</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Trợ lý AI luôn bên bạn! (Matching header bar for 3-card symmetry) */}
        <motion.button
          type="button"
          onClick={() => onNavigate('ai-tutor')}
          whileHover={{ y: -3, scale: 1.01 }}
          whileTap={{ scale: 0.985 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="btn-tech-shine lg:col-span-4 tech-dark-panel rounded-2xl overflow-hidden text-white flex flex-col text-left hover:border-[#34D399] cursor-pointer group"
        >
          <div className="w-full px-4 py-2 bg-[#052E22] border-b border-[#34D399]/35 flex items-center justify-between gap-2 text-sm font-bold text-[#FED7AA]">
            <span className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FB923C]" />
              <span>Trợ lý AI luôn bên bạn!</span>
            </span>
            <span className="text-xs text-[#34D399] group-hover:translate-x-0.5 transition-transform duration-150">Hỏi ngay →</span>
          </div>
          <div className="w-full p-4 flex items-center justify-between gap-3 flex-1">
            <p className="text-xs sm:text-sm italic text-[#FED7AA] leading-snug">
              “Học tập hiệu quả hơn với sự hỗ trợ của Cô Ra AI!”
            </p>
            <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-[#34D399] shrink-0 bg-[#052E22] group-hover:scale-105 transition-transform duration-150">
              <img
                src={MEDIA_ASSETS.coRaAvatar}
                alt="Cô Ra AI"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.button>
      </section>
    </div>
  );
};
