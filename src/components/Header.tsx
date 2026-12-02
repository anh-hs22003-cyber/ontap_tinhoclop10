import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Menu, ShieldCheck, UserCheck } from 'lucide-react';
import type { UserRole } from '../types/learning';
import { MEDIA_ASSETS } from '../data/mediaAssets';

interface HeaderProps {
  studentName: string;
  className: string;
  role: UserRole;
  onOpenStudentModal: () => void;
  onToggleMobileMenu: () => void;
  onGoHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  studentName,
  className,
  role,
  onOpenStudentModal,
  onToggleMobileMenu,
  onGoHome,
}) => {
  return (
    <header className="no-print sticky top-0 z-40 bg-gradient-to-r from-[#052E22] via-[#064E3B] to-[#052E22] text-white border-b-2 border-[#34D399]/60 shadow-[0_4px_20px_rgba(5,46,34,0.35)]">
      <div className="max-w-[1600px] mx-auto px-4 lg:px-6 py-2.5 flex flex-col lg:grid lg:grid-cols-12 items-center gap-2.5">
        {/* Left: School crest, name & motto */}
        <div className="w-full lg:col-span-4 flex items-center justify-between lg:justify-start gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <motion.button
              type="button"
              onClick={onToggleMobileMenu}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden p-2 rounded-lg border border-[#34D399]/50 text-[#34D399] hover:bg-[#047857]/40 transition-colors"
              aria-label="Mở menu điều hướng"
            >
              <Menu className="w-5 h-5" />
            </motion.button>

            <motion.button
              type="button"
              onClick={onGoHome}
              whileHover={{ scale: 1.015 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-3 text-left group focus:outline-none min-w-0"
            >
              <div className="relative w-11 h-11 rounded-xl overflow-hidden border border-[#34D399]/75 bg-[#052E22] cyan-border-glow shrink-0 flex items-center justify-center group-hover:scale-105 transition-transform duration-200">
                <img
                  src={MEDIA_ASSETS.schoolLogo}
                  alt="Logo THCS & THPT Ngôi Sao"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <BookOpen className="w-5 h-5 text-[#34D399] absolute -z-10" />
              </div>
              <div className="min-w-0">
                <div className="text-sm sm:text-base font-bold text-white group-hover:text-[#34D399] transition-colors truncate">
                  THCS &amp; THPT Ngôi Sao
                </div>
                <div className="text-[11px] sm:text-xs text-[#FED7AA] italic truncate">
                  Tri thức hôm nay – Thành công ngày mai
                </div>
              </div>
            </motion.button>
          </div>

          <motion.button
            type="button"
            onClick={onOpenStudentModal}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden btn-tech-shine px-3 py-1.5 rounded-lg bg-[#047857] hover:bg-[#059669] border border-[#34D399]/60 text-xs font-bold text-white whitespace-nowrap"
          >
            {studentName}
          </motion.button>
        </div>

        {/* Center: Platform Title & Slogan (Perfectly centered on desktop) */}
        <div className="lg:col-span-4 text-center px-3 lg:border-x lg:border-[#34D399]/35">
          <div className="flex items-center justify-center gap-2">
            <BookOpen className="w-4 h-4 text-[#34D399] shrink-0 hidden sm:block" />
            <h1 className="text-base sm:text-xl font-bold tracking-wide text-white drop-shadow-[0_0_10px_rgba(52,211,153,0.35)] whitespace-nowrap">
              SMART LEARNING – TIN HỌC 10
            </h1>
          </div>
          <p className="text-[11px] sm:text-xs text-[#FDBA74] font-semibold">
            — Học thông minh – Ôn luyện hiệu quả – Vững bước tương lai —
          </p>
        </div>

        {/* Right: Student & Teacher Info + Switcher */}
        <div className="hidden lg:col-span-4 lg:flex items-center justify-end gap-3">
          <div className="text-right pr-1 min-w-0">
            <div className="text-xs sm:text-sm font-bold text-white truncate">
              Người thực hiện: <span className="text-[#FDBA74]">{studentName}</span>{' '}
              <span className="text-xs sm:text-sm font-semibold text-[#FED7AA]">{className}</span>
            </div>
            <div className="text-xs text-[#FED7AA] truncate">
              Giáo viên hướng dẫn: <span className="font-bold text-[#34D399]">Cô Ra AI</span>
            </div>
          </div>

          <motion.button
            type="button"
            onClick={onOpenStudentModal}
            whileHover={{ y: -1, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="btn-tech-shine flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#047857] hover:bg-[#059669] border border-[#34D399]/70 text-xs font-bold text-white shadow-[0_0_12px_rgba(52,211,153,0.25)] whitespace-nowrap cursor-pointer shrink-0"
          >
            {role === 'teacher' ? (
              <>
                <ShieldCheck className="w-4 h-4 text-[#34D399]" />
                <span>Giáo viên</span>
              </>
            ) : (
              <>
                <UserCheck className="w-4 h-4 text-[#34D399]" />
                <span>Đổi tài khoản</span>
              </>
            )}
          </motion.button>
        </div>
      </div>
    </header>
  );
};
