import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  ClipboardPlus,
  Loader2,
  Send,
  ShieldCheck,
  Sparkles,
  Trash2,
  User,
  XCircle,
} from 'lucide-react';
import type {
  ChatMessage,
  CognitiveLevel,
  PendingQuestion,
  UserRole,
} from '../types/learning';
import { LESSONS, TOPICS, getLessonById, getTopicById } from '../data/curriculum';
import { MEDIA_ASSETS } from '../data/mediaAssets';

interface AiTutorModuleProps {
  studentName: string;
  role: UserRole;
  chatHistory: ChatMessage[];
  pendingQuestions: PendingQuestion[];
  approvedAiCount: number;
  onUpdateChatHistory: (history: ChatMessage[]) => void;
  onPendingUpdated: (pending: PendingQuestion[], approvedCountDelta?: number) => void;
  onSwitchRolePrompt: () => void;
}

const SUGGESTED_PROMPTS = [
  'Cô Ra AI ơi, giải thích giúp em cách chuyển số thập phân sang hệ nhị phân với ạ!',
  'Trong Python, hàm input() trả về kiểu gì và vì sao hay gặp lỗi khi cộng hai số nhập vào?',
  'Phân biệt đồ họa điểm ảnh (Bitmap) và đồ họa vectơ trong Inkscape giúp em.',
  'Cho em 1 ví dụ thực tế về câu lệnh lặp for và range() trong Python lớp 10.',
  'Giải thích sự khác nhau giữa Virus, Worm và Trojan trong Bài 9.',
];

export const AiTutorModule: React.FC<AiTutorModuleProps> = ({
  studentName,
  role,
  chatHistory,
  pendingQuestions,
  approvedAiCount,
  onUpdateChatHistory,
  onPendingUpdated,
  onSwitchRolePrompt,
}) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'generator' | 'approval'>('chat');
  const [inputMsg, setInputMsg] = useState('');
  const [contextLessonId, setContextLessonId] = useState<string>('none');
  const [sending, setSending] = useState(false);
  const [chatError, setChatError] = useState('');

  // Generator state
  const [genTopicId, setGenTopicId] = useState('chu-de-1');
  const [genLessonId, setGenLessonId] = useState('bai-1');
  const [genLevel, setGenLevel] = useState<CognitiveLevel>('Nhận biết');
  const [genCount, setGenCount] = useState<number>(2);
  const [generating, setGenerating] = useState(false);
  const [genFeedback, setGenFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [approvingId, setApprovingId] = useState<string | null>(null);

  const lessonsInTopic = useMemo(
    () => LESSONS.filter((l) => l.topicId === genTopicId),
    [genTopicId]
  );

  const handleTopicChange = (newTopicId: string) => {
    setGenTopicId(newTopicId);
    const first = LESSONS.find((l) => l.topicId === newTopicId);
    if (first) setGenLessonId(first.id);
  };

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? inputMsg).trim();
    if (!text || sending) return;

    setChatError('');
    setSending(true);
    if (!textOverride) setInputMsg('');

    const optimisticUser: ChatMessage = {
      id: `local-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toISOString(),
    };
    const nextHistory = [...chatHistory, optimisticUser];
    onUpdateChatHistory(nextHistory);

    const ctxLesson = contextLessonId !== 'none' ? getLessonById(contextLessonId) : undefined;
    const lessonContext = ctxLesson
      ? `${ctxLesson.title}: ${ctxLesson.shortDesc}. Khái niệm: ${ctxLesson.summary.keyConcepts
          .map((k) => `${k.term} (${k.definition})`)
          .join('; ')}`
      : '';

    try {
      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName,
          message: text,
          lessonContext,
          history: chatHistory.slice(-8),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Lỗi phản hồi từ Cô Ra AI.');
      }
      if (Array.isArray(data.chatHistory)) {
        onUpdateChatHistory(data.chatHistory);
      } else {
        onUpdateChatHistory([
          ...nextHistory,
          {
            id: `ai-${Date.now()}`,
            role: 'assistant',
            content: data.reply,
            timestamp: new Date().toISOString(),
          },
        ]);
      }
    } catch (err) {
      setChatError(
        err instanceof Error ? err.message : 'Không thể kết nối tới Cô Ra AI.'
      );
    } finally {
      setSending(false);
    }
  };

  const handleGenerateQuestions = async () => {
    setGenerating(true);
    setGenFeedback(null);
    const lesson = getLessonById(genLessonId);
    const summaryText = lesson
      ? `${lesson.shortDesc}\n${lesson.summary.coreKnowledge
          .map((c) => `${c.heading}: ${c.points.join(' ')}`)
          .join('\n')}`
      : '';

    try {
      const res = await fetch('/api/ai/generate-questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topicId: genTopicId,
          lessonId: genLessonId,
          lessonTitle: lesson?.title || genLessonId,
          lessonSummaryText: summaryText,
          level: genLevel,
          count: genCount,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Không thể sinh câu hỏi.');
      }
      onPendingUpdated(data.pending || []);
      setGenFeedback({
        type: 'ok',
        text: `Cô Ra AI đã tạo ${data.generatedCount} câu hỏi mới và đưa vào mục "Câu hỏi chờ duyệt". Giáo viên cần phê duyệt trước khi đưa vào ngân hàng đề chính thức.`,
      });
    } catch (err) {
      setGenFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Lỗi khi tạo câu hỏi AI.',
      });
    } finally {
      setGenerating(false);
    }
  };

  const handleApprove = async (id: string) => {
    if (role !== 'teacher') return;
    setApprovingId(id);
    try {
      const res = await fetch(`/api/pending-questions/${id}/approve`, { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        onPendingUpdated(data.pending || [], 1);
      }
    } finally {
      setApprovingId(null);
    }
  };

  const handleReject = async (id: string) => {
    if (role !== 'teacher') return;
    setApprovingId(id);
    try {
      const res = await fetch(`/api/pending-questions/${id}/reject`, { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        onPendingUpdated(data.pending || [], 0);
      }
    } finally {
      setApprovingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="navy-hero-gradient text-white rounded-2xl p-6 border border-[#34D399]/45 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <img
            src={MEDIA_ASSETS.coRaAvatar}
            alt="Cô Ra AI"
            referrerPolicy="no-referrer"
            className="w-16 h-16 rounded-2xl border-2 border-[#34D399] object-cover shrink-0 shadow-[0_0_20px_rgba(52,211,153,0.4)]"
          />
          <div>
            <div className="text-xs font-bold text-[#34D399] uppercase tracking-wider">
              Phân hệ 6 · Trợ lý AI – Cô Ra AI
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
              Cô Ra AI – Tin học 10
            </h2>
          </div>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'chat' as const, label: 'Hỏi đáp cùng Cô Ra AI' },
            { id: 'generator' as const, label: 'AI tạo câu hỏi mới' },
            { id: 'approval' as const, label: `Câu hỏi chờ duyệt (${pendingQuestions.length})` },
          ].map((tab) => {
            const isTabActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.14 }}
                className={`relative px-4 py-2 rounded-xl text-xs font-bold border transition-colors ${
                  isTabActive
                    ? 'text-[#052E22] border-[#34D399]'
                    : 'bg-white/10 text-white border-white/25 hover:bg-white/20'
                }`}
              >
                {isTabActive && (
                  <motion.span
                    layoutId="ai-tutor-tab-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                    className="absolute inset-0 rounded-[11px] bg-[#34D399]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {/* TAB 1: CHAT WITH CÔ RA AI */}
        {activeTab === 'chat' && (
          <motion.div
            key="ai-tab-chat"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
          {/* Chat Area */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-[#047857]/25 overflow-hidden flex flex-col h-[620px]">
            <div className="px-5 py-3.5 bg-[#FFF4E6] border-b border-[#047857]/20 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#052E22]">
                <Bot className="w-5 h-5 text-[#047857]" />
                <span>Khung trò chuyện học tập</span>
              </div>

              <select
                value={contextLessonId}
                onChange={(e) => setContextLessonId(e.target.value)}
                className="px-3 py-1.5 rounded-lg border border-[#047857]/30 bg-white text-xs font-bold text-[#052E22] max-w-xs"
              >
                <option value="none">Ngữ cảnh: Chung toàn chương trình</option>
                {LESSONS.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-[#FFFBF5]">
              {chatHistory.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6">
                  <img
                    src={MEDIA_ASSETS.coRaAvatar}
                    alt="Cô Ra AI"
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-full border-2 border-[#34D399] object-cover mb-3"
                  />
                  <h3 className="text-lg font-bold text-[#052E22]">
                    Xin chào {studentName}!
                  </h3>
                  <p className="text-sm text-[#36594B] max-w-sm mt-1">
                    Hỏi cô về bài học Tin học 10 hoặc bài tập Python bên dưới.
                  </p>
                </div>
              ) : (
                chatHistory.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className={`flex items-start gap-3 ${
                      msg.role === 'user' ? 'flex-row-reverse' : ''
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${
                        msg.role === 'user'
                          ? 'bg-[#047857] text-white border-[#34D399]'
                          : 'bg-[#052E22] text-[#34D399] border-[#34D399]/60'
                      }`}
                    >
                      {msg.role === 'user' ? (
                        <User className="w-4 h-4" />
                      ) : (
                        <Bot className="w-4 h-4" />
                      )}
                    </div>
                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
                        msg.role === 'user'
                          ? 'bg-[#047857] text-white'
                          : 'bg-white border border-[#047857]/20 text-[#052E22] shadow-xs'
                      }`}
                    >
                      <div className="text-[11px] font-bold opacity-80 mb-1">
                        {msg.role === 'user' ? studentName : 'Cô Ra AI'} ·{' '}
                        {new Date(msg.timestamp).toLocaleTimeString('vi-VN', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                      {msg.content}
                    </div>
                  </motion.div>
                ))
              )}

              {sending && (
                <div className="flex items-center gap-2 text-xs font-bold text-[#047857] p-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Cô Ra AI đang phân tích bài học và soạn hướng dẫn...</span>
                </div>
              )}

              {chatError && (
                <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                  <span>{chatError}</span>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-4 bg-white border-t border-slate-200 flex items-center gap-3"
            >
              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder="Nhập câu hỏi Tin học 10 gửi Cô Ra AI..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-[#047857]/35 bg-[#FFF4E6]/50 text-sm text-[#052E22] focus:outline-none focus:border-[#047857]"
              />
              <motion.button
                type="submit"
                disabled={sending || !inputMsg.trim()}
                whileHover={sending || !inputMsg.trim() ? undefined : { scale: 1.03 }}
                whileTap={sending || !inputMsg.trim() ? undefined : { scale: 0.96 }}
                transition={{ duration: 0.14 }}
                className="btn-tech-shine inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#047857] hover:bg-[#052E22] disabled:opacity-45 text-white text-sm font-bold transition-colors"
              >
                <Send className="w-4 h-4 text-[#34D399]" />
                <span>Gửi</span>
              </motion.button>
            </form>
          </div>

          {/* Right: Suggested Prompts & AI Rules */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white rounded-2xl p-5 border border-[#047857]/25 space-y-3">
              <h3 className="text-base font-bold text-[#052E22] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#047857]" />
                <span>Câu hỏi gợi ý nhanh</span>
              </h3>
              <div className="space-y-2">
                {SUGGESTED_PROMPTS.map((q, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="w-full p-3 rounded-xl bg-[#FFF4E6]/70 hover:bg-[#FFF4E6] border border-[#34D399]/40 text-left text-xs text-[#052E22] font-semibold transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-[#052E22] text-white rounded-2xl p-4 border border-[#34D399]/45 space-y-1.5 text-xs">
              <div className="font-bold text-[#34D399]">Nguyên tắc Cô Ra AI</div>
              <p>• Bám sát SGK Tin học 10 – Kết nối tri thức.</p>
              <p>• Giải thích từng bước, không bịa kiến thức.</p>
            </div>
          </div>
          </motion.div>
        )}

        {/* TAB 2: AI QUESTION GENERATOR */}
        {activeTab === 'generator' && (
          <motion.div
            key="ai-tab-generator"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-5">
            <div>
              <h3 className="text-lg font-bold text-[#052E22]">
                Tạo câu hỏi trắc nghiệm bổ sung bằng Cô Ra AI
              </h3>
              <p className="text-sm text-[#36594B] mt-1">
                Câu hỏi được AI tạo ra sẽ tự động đưa vào khu vực <strong>“Câu hỏi chờ duyệt”</strong>. Chỉ khi giáo viên phê duyệt mới được bổ sung vào ngân hàng câu hỏi chính thức.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#052E22] mb-1.5">Chủ đề</label>
                <select
                  value={genTopicId}
                  onChange={(e) => handleTopicChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#047857]/35 bg-[#FFF4E6]/60 text-sm font-bold text-[#052E22]"
                >
                  {TOPICS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#052E22] mb-1.5">Bài học</label>
                <select
                  value={genLessonId}
                  onChange={(e) => setGenLessonId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#047857]/35 bg-[#FFF4E6]/60 text-sm font-bold text-[#052E22]"
                >
                  {lessonsInTopic.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#052E22] mb-1.5">
                  Mức độ nhận thức
                </label>
                <select
                  value={genLevel}
                  onChange={(e) => setGenLevel(e.target.value as CognitiveLevel)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#047857]/35 bg-[#FFF4E6]/60 text-sm font-bold text-[#052E22]"
                >
                  <option value="Nhận biết">Nhận biết</option>
                  <option value="Thông hiểu">Thông hiểu</option>
                  <option value="Vận dụng">Vận dụng</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#052E22] mb-1.5">
                  Số lượng câu tạo (1–5 câu)
                </label>
                <select
                  value={genCount}
                  onChange={(e) => setGenCount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#047857]/35 bg-[#FFF4E6]/60 text-sm font-bold text-[#052E22]"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>
                      {n} câu hỏi
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {genFeedback && (
              <div
                className={`p-4 rounded-xl text-sm border ${
                  genFeedback.type === 'ok'
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                    : 'bg-red-50 border-red-300 text-red-900'
                }`}
              >
                {genFeedback.text}
              </div>
            )}

            <button
              type="button"
              disabled={generating}
              onClick={handleGenerateQuestions}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#047857] hover:bg-[#052E22] disabled:opacity-50 text-white text-sm font-bold shadow-md transition-all"
            >
              {generating ? (
                <Loader2 className="w-4 h-4 animate-spin text-[#34D399]" />
              ) : (
                <ClipboardPlus className="w-4 h-4 text-[#34D399]" />
              )}
              <span>
                {generating ? 'Cô Ra AI đang biên soạn câu hỏi...' : 'Tạo câu hỏi gửi vào hàng chờ duyệt'}
              </span>
            </button>
          </div>

          <div className="lg:col-span-5 bg-[#FFF4E6] rounded-2xl p-6 border border-[#34D399]/45 space-y-3">
            <h4 className="text-base font-bold text-[#052E22]">
              Quy trình kiểm duyệt câu hỏi AI
            </h4>
            <ol className="list-decimal pl-5 space-y-2 text-sm text-[#1E3A2F]">
              <li>Cô Ra AI tạo câu hỏi trắc nghiệm bám sát nội dung bài học đã chọn.</li>
              <li>Tất cả câu hỏi mới được đưa vào danh sách <strong>Câu hỏi chờ duyệt</strong> (hiện có {pendingQuestions.length} câu).</li>
              <li>Giáo viên kiểm tra tính chính xác theo SGK Kết nối tri thức và nhấn <strong>Phê duyệt</strong>.</li>
              <li>Câu hỏi được duyệt sẽ tự động tham gia vào ngân hàng đề chính thức (đã duyệt: {approvedAiCount} câu).</li>
            </ol>
          </div>
          </motion.div>
        )}

        {/* TAB 3: PENDING QUESTION APPROVAL */}
        {activeTab === 'approval' && (
          <motion.div
            key="ai-tab-approval"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-2xl p-6 border border-[#047857]/25 space-y-5"
          >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-lg font-bold text-[#052E22]">
                Khu vực Câu hỏi chờ duyệt ({pendingQuestions.length} câu)
              </h3>
              <p className="text-xs text-[#4E6E61] mt-0.5">
                Đã duyệt vào ngân hàng chính thức: <strong>{approvedAiCount}</strong> câu hỏi AI.
              </p>
            </div>

            {role !== 'teacher' && (
              <button
                type="button"
                onClick={onSwitchRolePrompt}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-bold hover:bg-amber-100 transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-amber-700" />
                <span>Chuyển sang vai trò Giáo viên để phê duyệt</span>
              </button>
            )}
          </div>

          {pendingQuestions.length === 0 ? (
            <div className="p-8 text-center bg-[#FFF4E6]/50 rounded-2xl border border-dashed border-[#047857]/30">
              <p className="text-sm font-bold text-[#052E22]">
                Hiện chưa có câu hỏi nào đang chờ duyệt.
              </p>
              <p className="text-xs text-[#4E6E61] mt-1">
                Hãy chuyển sang thẻ “AI tạo câu hỏi mới” để yêu cầu Cô Ra AI biên soạn thêm câu hỏi theo bài học.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {pendingQuestions.map((pq) => (
                <div
                  key={pq.id}
                  className="p-5 rounded-2xl bg-[#FFFBF5] border border-[#047857]/25 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[#047857]">
                      {pq.code} · {getTopicById(pq.topicId)?.title} · {getLessonById(pq.lessonId)?.title}
                    </span>
                    <span className="font-bold text-[#052E22]">
                      Mức độ: {pq.level} · Trạng thái: Chờ duyệt
                    </span>
                  </div>

                  <div className="text-sm font-bold text-[#052E22]">{pq.content}</div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    {pq.options.map((opt, idx) => (
                      <div
                        key={idx}
                        className={`p-2.5 rounded-lg border ${
                          idx === pq.correctIndex
                            ? 'bg-emerald-50 border-emerald-400 font-bold text-emerald-900'
                            : 'bg-white border-slate-200 text-[#36594B]'
                        }`}
                      >
                        <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                      </div>
                    ))}
                  </div>

                  <div className="p-3 rounded-xl bg-[#FFF4E6] text-xs text-[#052E22]">
                    <strong>Giải thích:</strong> {pq.explanation}
                  </div>

                  {role === 'teacher' ? (
                    <div className="flex flex-wrap gap-3 pt-1">
                      <button
                        type="button"
                        disabled={approvingId === pq.id}
                        onClick={() => handleApprove(pq.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Phê duyệt vào ngân hàng</span>
                      </button>
                      <button
                        type="button"
                        disabled={approvingId === pq.id}
                        onClick={() => handleReject(pq.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Từ chối</span>
                      </button>
                    </div>
                  ) : (
                    <div className="text-xs text-amber-800 flex items-center gap-1.5 font-semibold">
                      <XCircle className="w-4 h-4" />
                      <span>Chỉ tài khoản Giáo viên / Quản trị viên mới có quyền phê duyệt câu hỏi này.</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
