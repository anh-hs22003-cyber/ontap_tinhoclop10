import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Sparkles, User, X } from 'lucide-react';
import type { UserRole } from '../types/learning';
import { MEDIA_ASSETS } from '../data/mediaAssets';

interface StudentLoginModalProps {
  isOpen: boolean;
  isFirstVisit: boolean;
  currentName: string;
  currentClass: string;
  currentRole: UserRole;
  onConfirm: (name: string, className: string, role: UserRole) => void;
  onClose: () => void;
}

export const StudentLoginModal: React.FC<StudentLoginModalProps> = ({
  isOpen,
  isFirstVisit,
  currentName,
  currentClass,
  currentRole,
  onConfirm,
  onClose,
}) => {
  const [nameInput, setNameInput] = useState(currentName || 'Trần Kỳ Anh');
  const [classInput, setClassInput] = useState(currentClass || '10A2');
  const [selectedRole, setSelectedRole] = useState<UserRole>(currentRole);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setNameInput(currentName || 'Trần Kỳ Anh');
      setClassInput(currentClass || '10A2');
      setSelectedRole(currentRole);
      setError('');
    }
  }, [isOpen, currentName, currentClass, currentRole]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (cleaned.length < 2) {
      setError('Vui lòng nhập họ tên từ 2 kí tự trở lên.');
      return;
    }
    setError('');
    onConfirm(cleaned, classInput.trim() || '10A2', selectedRole);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.985 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="no-print fixed inset-0 z-50 flex flex-col bg-gradient-to-b from-[#F4FBF8] via-[#FFFFFF] to-[#FFF4E6]/75 text-[#052E22] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Nhập thông tin học tập"
        >
      {/* Minimal Top Bar */}
      <div className="w-full max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img
            src={MEDIA_ASSETS.schoolLogo}
            alt="Logo THCS & THPT Ngôi Sao"
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-xl border border-[#047857]/30 object-cover shadow-xs"
          />
          <div>
            <div className="text-sm sm:text-base font-bold text-[#052E22]">
              THCS &amp; THPT Ngôi Sao
            </div>
            <div className="text-xs text-[#36594B]">
              SMART LEARNING – TIN HỌC 10
            </div>
          </div>
        </div>

        {!isFirstVisit && (
          <motion.button
            type="button"
            onClick={onClose}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.14 }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#FFF4E6] border border-[#047857]/20 text-sm font-bold text-[#052E22] shadow-xs transition-colors"
            aria-label="Đóng"
          >
            <X className="w-4 h-4 text-[#047857]" />
            <span>Quay lại</span>
          </motion.button>
        )}
      </div>

      {/* Centered Google / ChatGPT-style Spacious Canvas */}
      <div className="flex-1 flex flex-col items-center justify-center px-5 sm:px-8 pb-12">
        <div className="w-full max-w-3xl mx-auto text-center space-y-8">
          {/* Calm Greeting Headline */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF4E6] border border-[#FDBA74] text-xs sm:text-sm font-bold text-[#C2410C]">
              <Sparkles className="w-4 h-4 text-[#047857]" />
              <span>Kết nối tri thức với cuộc sống</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold text-[#052E22] tracking-tight leading-tight [text-wrap:balance]">
              {isFirstVisit ? 'Chào mừng em! Em tên là gì?' : 'Nhập thông tin học tập'}
            </h1>
            <p className="text-base sm:text-lg text-[#36594B]">
              Nhập tên và lớp để mở không gian học tập riêng cùng Cô Ra AI
            </p>
          </div>

          {/* Giant Google/ChatGPT-style Input Bar */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-white rounded-3xl p-2.5 sm:p-3 border-2 border-[#047857]/25 focus-within:border-[#047857] focus-within:shadow-[0_12px_40px_rgba(4,120,87,0.16)] shadow-[0_8px_30px_rgba(5,46,34,0.08)] transition-all flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              {/* Name Input */}
              <div className="flex-1 flex items-center gap-3 px-4 py-2 sm:py-1">
                <User className="w-6 h-6 text-[#047857] shrink-0" />
                <input
                  id="student-name-input"
                  type="text"
                  autoFocus
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Nhập họ tên của em (vd: Trần Kỳ Anh)..."
                  className="w-full bg-transparent text-xl sm:text-2xl font-bold text-[#052E22] placeholder:text-[#36594B]/45 placeholder:font-normal focus:outline-none"
                />
              </div>

              {/* Subtle Divider + Class Input */}
              <div className="flex items-center gap-2 sm:border-l sm:border-slate-200 px-4 sm:pl-4 sm:pr-2 py-2 sm:py-1 bg-[#FFF4E6]/60 sm:bg-transparent rounded-2xl sm:rounded-none">
                <label
                  htmlFor="student-class-input"
                  className="text-sm font-bold text-[#36594B] whitespace-nowrap"
                >
                  Lớp
                </label>
                <input
                  id="student-class-input"
                  type="text"
                  value={classInput}
                  onChange={(e) => setClassInput(e.target.value)}
                  placeholder="10A2"
                  className="w-24 bg-transparent text-lg sm:text-xl font-bold text-[#047857] text-center focus:outline-none border-b border-transparent focus:border-[#047857]"
                />
              </div>

              {/* Large Primary Submit Button */}
              <motion.button
                type="submit"
                whileHover={{ y: -1, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="btn-tech-shine group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-2xl bg-[#047857] hover:bg-[#052E22] text-white text-base sm:text-lg font-bold shadow-[0_6px_20px_rgba(4,120,87,0.3)] shrink-0 cursor-pointer"
              >
                <span>Bắt đầu</span>
                <ArrowRight className="w-5 h-5 text-[#34D399] group-hover:translate-x-1 transition-transform duration-150" />
              </motion.button>
            </div>

            {error && (
              <div className="max-w-md mx-auto px-4 py-2.5 rounded-2xl bg-red-50 border border-red-200 text-sm text-red-700 font-bold">
                {error}
              </div>
            )}

            {/* Simple Spacious Role Pills & Quick Start */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-1">
              <div className="inline-flex items-center p-1.5 rounded-2xl bg-white border border-[#047857]/20 shadow-xs gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedRole('student')}
                  className={`relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm sm:text-base font-bold transition-colors cursor-pointer ${
                    selectedRole === 'student'
                      ? 'text-white'
                      : 'text-[#36594B] hover:bg-[#FFF4E6]'
                  }`}
                >
                  {selectedRole === 'student' && (
                    <motion.span
                      layoutId="login-role-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      className="absolute inset-0 rounded-xl bg-[#052E22] shadow-sm"
                      aria-hidden="true"
                    />
                  )}
                  <User className={`relative z-10 w-4 h-4 ${selectedRole === 'student' ? 'text-[#34D399]' : 'text-[#047857]'}`} />
                  <span className="relative z-10">Học sinh</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedRole('teacher')}
                  className={`relative inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm sm:text-base font-bold transition-colors cursor-pointer ${
                    selectedRole === 'teacher'
                      ? 'text-white'
                      : 'text-[#36594B] hover:bg-[#FFF4E6]'
                  }`}
                >
                  {selectedRole === 'teacher' && (
                    <motion.span
                      layoutId="login-role-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      className="absolute inset-0 rounded-xl bg-[#052E22] shadow-sm"
                      aria-hidden="true"
                    />
                  )}
                  <ShieldCheck className={`relative z-10 w-4 h-4 ${selectedRole === 'teacher' ? 'text-[#34D399]' : 'text-[#047857]'}`} />
                  <span className="relative z-10">Giáo viên</span>
                </button>
              </div>

              <motion.button
                type="button"
                onClick={() => onConfirm('Trần Kỳ Anh', '10A2', selectedRole)}
                whileHover={{ y: -1, scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.14 }}
                className="px-5 py-3 rounded-2xl bg-[#FFF4E6] hover:bg-[#FFE4C4] border border-[#FDBA74] text-sm sm:text-base font-bold text-[#052E22] transition-colors cursor-pointer"
              >
                Vào nhanh: Trần Kỳ Anh 10A2
              </motion.button>
            </div>
          </form>
        </div>
      </div>

      {/* Subtle Bottom Footer */}
      <div className="py-4 text-center text-xs sm:text-sm text-[#4E6E61]">
        “Tri thức hôm nay – Thành công ngày mai” · Giáo viên hướng dẫn: <strong className="text-[#052E22]">Cô Ra AI</strong>
      </div>
    </motion.div>
      )}
    </AnimatePresence>
  );
};
