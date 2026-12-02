import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BarChart3,
  BookMarked,
  BookOpen,
  Bot,
  ClipboardCheck,
  FileText,
  Home,
  Laptop,
  Layers,
  UserCog,
  X,
} from 'lucide-react';
import type { ModuleId, UserRole } from '../types/learning';

interface SidebarProps {
  activeModule: ModuleId;
  onSelectModule: (id: ModuleId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  completedCount: number;
  totalLessons: number;
  pendingAiCount: number;
  studentName: string;
  role: UserRole;
  onOpenStudentModal: () => void;
}

const MODULE_ITEMS: { id: ModuleId; num: string; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'overview', num: '1', label: 'Tổng quan', icon: BarChart3 },
  { id: 'lessons', num: '2', label: 'Chủ đề & Bài học', icon: BookOpen },
  { id: 'summary', num: '3', label: 'Tóm tắt kiến thức', icon: FileText },
  { id: 'quiz', num: '4', label: 'Luyện tập & Thi thử', icon: ClipboardCheck },
  { id: 'practice', num: '5', label: 'Bài tập thực hành', icon: Laptop },
  { id: 'ai-tutor', num: '6', label: 'Trợ lý Cô Ra AI', icon: Bot },
  { id: 'reports', num: '7', label: 'Kết quả & Báo cáo', icon: BookMarked },
  { id: 'flashcards', num: '8', label: 'Flashcard & Thuật ngữ', icon: Layers },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule,
  onSelectModule,
  mobileOpen,
  onCloseMobile,
  completedCount,
  totalLessons,
  pendingAiCount,
  studentName,
  role,
  onOpenStudentModal,
}) => {
  const progressPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const content = (
    <div className="h-full flex flex-col bg-gradient-to-b from-[#052E22] via-[#064E3B] to-[#052E22] text-white border-r border-[#34D399]/35">
      <div className="px-4 py-3 border-b border-[#34D399]/25 flex items-center justify-between lg:hidden">
        <span className="text-sm font-bold text-[#34D399]">8 Phân hệ học tập</span>
        <button
          type="button"
          onClick={onCloseMobile}
          className="p-1.5 rounded-lg hover:bg-white/10 text-white"
          aria-label="Đóng menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Vertical Navigation: Home + 8 Modules along vertical line */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-2" aria-label="Menu 8 phân hệ">
        <motion.button
          type="button"
          onClick={() => {
            onSelectModule('home');
            onCloseMobile();
          }}
          whileHover={{ x: 3 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className={`relative w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-left cursor-pointer ${
            activeModule === 'home'
              ? 'text-white'
              : 'text-[#FED7AA] hover:bg-white/10'
          }`}
        >
          {activeModule === 'home' && (
            <motion.span
              layoutId="sidebar-active-pill"
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#047857] to-[#059669] border border-[#34D399] shadow-[0_0_16px_rgba(52,211,153,0.35)]"
              aria-hidden="true"
            />
          )}
          <Home className={`relative z-10 w-4 h-4 shrink-0 ${activeModule === 'home' ? 'text-[#34D399]' : 'text-[#FDBA74]'}`} />
          <span className="relative z-10 text-sm font-bold truncate">Trang chủ</span>
        </motion.button>

        <div className="px-2 pt-1.5 text-[11px] font-bold uppercase tracking-wider text-[#34D399]">
          8 Phân hệ học tập
        </div>

        <div className="relative pl-3 space-y-1">
          {/* Vertical connecting guide line */}
          <div
            aria-hidden="true"
            className="absolute left-[18px] top-3 bottom-3 w-0.5 bg-[#34D399]/30 rounded-full"
          />

          {MODULE_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeModule === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectModule(item.id);
                  onCloseMobile();
                }}
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className={`relative w-full flex items-center gap-2.5 pl-1 pr-3 py-2 rounded-xl text-left cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-[#FED7AA] hover:bg-white/10'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebar-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#047857] to-[#059669] border border-[#34D399] shadow-[0_0_14px_rgba(52,211,153,0.32)]"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`relative z-10 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 border transition-colors ${
                    isActive
                      ? 'bg-[#34D399] text-[#052E22] border-[#34D399]'
                      : 'bg-[#052E22] text-[#FDBA74] border-[#34D399]/45'
                  }`}
                >
                  {item.num}
                </span>
                <Icon
                  className={`relative z-10 w-4 h-4 shrink-0 ${
                    isActive ? 'text-[#34D399]' : 'text-[#FDBA74]'
                  }`}
                />
                <span className="relative z-10 text-sm font-bold truncate flex-1">{item.label}</span>
                {item.id === 'ai-tutor' && pendingAiCount > 0 && (
                  <span className="relative z-10 text-[11px] font-bold text-[#34D399] tabular-nums">
                    {pendingAiCount}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </nav>

      {/* Bottom Quote & Compact Progress + Account Switcher (Inspired by Reference Sidebar) */}
      <div className="p-3 border-t border-[#34D399]/25 bg-[#052E22]/90 space-y-2.5">
        <div className="text-center italic text-xs text-[#FED7AA] leading-snug px-1">
          “Học tốt Tin học
          <br />
          Kiến tạo tương lai”
        </div>

        <div className="px-2.5 py-2 rounded-xl bg-[#064E3B]/70 border border-[#34D399]/30">
          <div className="flex items-center justify-between text-[11px] text-[#FED7AA] mb-1">
            <span>Tiến độ</span>
            <span className="font-bold text-[#34D399] tabular-nums">
              {completedCount}/{totalLessons} bài ({progressPct}%)
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-[#021811] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#047857] to-[#34D399] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        <motion.button
          type="button"
          onClick={() => {
            onOpenStudentModal();
            onCloseMobile();
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="btn-tech-shine w-full flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#047857]/40 hover:bg-[#059669]/60 border border-[#34D399]/40 text-xs text-white transition-colors cursor-pointer"
        >
          <UserCog className="w-4 h-4 text-[#34D399] shrink-0" />
          <div className="text-left min-w-0 flex-1">
            <div className="font-bold truncate">{studentName}</div>
            <div className="text-[11px] text-[#FED7AA] truncate">
              {role === 'teacher' ? 'Giáo viên' : 'Học sinh'}
            </div>
          </div>
        </motion.button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="no-print hidden lg:block w-64 shrink-0 sticky top-[68px] h-[calc(100vh-68px)]">
        {content}
      </aside>

      {/* Mobile slide-over drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="no-print fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="fixed inset-0 bg-[#052E22]/70 backdrop-blur-xs"
              onClick={onCloseMobile}
            />
            <motion.aside
              initial={{ x: -264 }}
              animate={{ x: 0 }}
              exit={{ x: -264 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-64 max-w-[85vw] h-full z-10 shadow-2xl"
            >
              {content}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
