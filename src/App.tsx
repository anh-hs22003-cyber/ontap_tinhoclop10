import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import type {
  ChatMessage,
  ExamResult,
  ModuleId,
  PendingQuestion,
  PracticeSubmission,
  Question,
  StudentRecord,
  UserRole,
} from './types/learning';
import { LESSONS } from './data/curriculum';
import { OFFICIAL_QUESTIONS } from './data/questionBank';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { StudentLoginModal } from './components/StudentLoginModal';
import { HomeDashboard } from './components/HomeDashboard';
import { OverviewModule } from './components/OverviewModule';
import { LessonsModule } from './components/LessonsModule';
import { SummaryModule } from './components/SummaryModule';
import { QuizExamModule } from './components/QuizExamModule';
import { PracticeModule } from './components/PracticeModule';
import { AiTutorModule } from './components/AiTutorModule';
import { ReportsModule } from './components/ReportsModule';
import { FlashcardsModule } from './components/FlashcardsModule';

const STORAGE_PREFIX = 'smart_learning_th10_student_';
const ACTIVE_NAME_KEY = 'smart_learning_th10_active_name';
const ACTIVE_ROLE_KEY = 'smart_learning_th10_active_role';
const FIRST_VISIT_DONE_KEY = 'smart_learning_th10_welcomed';

const DEFAULT_STUDENT_NAME = 'Trần Kỳ Anh';
const DEFAULT_CLASS_NAME = '10A2';
const MIGRATED_DEFAULT_KEY = 'smart_learning_th10_migrated_tran_ky_anh_v3';

function createEmptyStudent(name: string, className = DEFAULT_CLASS_NAME): StudentRecord {
  return {
    name,
    className,
    schoolName: 'THCS & THPT Ngôi Sao',
    teacherName: 'Cô Ra AI',
    completedLessonIds: [],
    flashcardMastery: {},
    examResults: [],
    practiceSubmissions: [],
    chatHistory: [],
    lastActiveAt: new Date().toISOString(),
  };
}

function loadLocalStudent(name: string): StudentRecord {
  try {
    const raw = localStorage.getItem(`${STORAGE_PREFIX}${name}`);
    if (raw) {
      return JSON.parse(raw) as StudentRecord;
    }
  } catch {
    // ignore storage errors
  }
  return createEmptyStudent(name);
}

function saveLocalStudent(record: StudentRecord): void {
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${record.name}`, JSON.stringify(record));
  } catch {
    // ignore storage errors
  }
}

function resolveInitialStudentName(): string {
  const saved = localStorage.getItem(ACTIVE_NAME_KEY);
  const migrated = localStorage.getItem(MIGRATED_DEFAULT_KEY) === '1';
  if (!migrated) {
    localStorage.setItem(MIGRATED_DEFAULT_KEY, '1');
    if (!saved || saved === 'Kỳ Anh' || saved === 'Trân Kỳ Anh') {
      localStorage.setItem(ACTIVE_NAME_KEY, DEFAULT_STUDENT_NAME);
      return DEFAULT_STUDENT_NAME;
    }
  }
  return saved || DEFAULT_STUDENT_NAME;
}

export default function App() {
  const [initialName] = useState<string>(() => resolveInitialStudentName());
  const initialRole = (localStorage.getItem(ACTIVE_ROLE_KEY) as UserRole) || 'student';
  const hasWelcomed = localStorage.getItem(FIRST_VISIT_DONE_KEY) === '1';

  const [student, setStudent] = useState<StudentRecord>(() => loadLocalStudent(initialName));
  const [role, setRole] = useState<UserRole>(initialRole);
  const [activeModule, setActiveModule] = useState<ModuleId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [showStudentModal, setShowStudentModal] = useState(!hasWelcomed);
  const [isFirstVisit, setIsFirstVisit] = useState(!hasWelcomed);

  // Shared lesson selection across Modules 2, 3, 4, 5
  const [selectedLessonDetailId, setSelectedLessonDetailId] = useState<string | null>(null);
  const [selectedSummaryLessonId, setSelectedSummaryLessonId] = useState<string>('bai-1');
  const [selectedPracticeLessonId, setSelectedPracticeLessonId] = useState<string>('bai-1');
  const [quizInitialLessonId, setQuizInitialLessonId] = useState<string | null>(null);

  // AI Questions state
  const [pendingQuestions, setPendingQuestions] = useState<PendingQuestion[]>([]);
  const [approvedAiQuestions, setApprovedAiQuestions] = useState<Question[]>([]);

  // Toast feedback
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3200);
  }, []);

  // Sync student from backend
  const syncStudentFromServer = useCallback(async (name: string) => {
    try {
      const res = await fetch(`/api/student/${encodeURIComponent(name)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.student) {
          setStudent(data.student);
          saveLocalStudent(data.student);
        }
      }
    } catch {
      // Fallback gracefully to local state
    }
  }, []);

  const fetchPendingQuestions = useCallback(async () => {
    try {
      const res = await fetch('/api/pending-questions');
      if (res.ok) {
        const data = await res.json();
        setPendingQuestions(data.pending || []);
        const approved: Question[] = (data.approved || []).map((q: PendingQuestion) => ({
          id: q.id,
          code: q.code,
          topicId: q.topicId,
          lessonId: q.lessonId,
          content: q.content,
          options: q.options,
          correctIndex: q.correctIndex,
          level: q.level,
          explanation: q.explanation,
          source: 'ai-approved',
        }));
        setApprovedAiQuestions(approved);
      }
    } catch {
      // ignore if offline
    }
  }, []);

  useEffect(() => {
    syncStudentFromServer(initialName);
    fetchPendingQuestions();
  }, [initialName, syncStudentFromServer, fetchPendingQuestions]);

  const allQuestions = useMemo(
    () => [...OFFICIAL_QUESTIONS, ...approvedAiQuestions],
    [approvedAiQuestions]
  );

  const handleConfirmStudent = async (name: string, className: string, nextRole: UserRole) => {
    localStorage.setItem(ACTIVE_NAME_KEY, name);
    localStorage.setItem(ACTIVE_ROLE_KEY, nextRole);
    localStorage.setItem(FIRST_VISIT_DONE_KEY, '1');
    setRole(nextRole);
    setShowStudentModal(false);
    setIsFirstVisit(false);

    const local = loadLocalStudent(name);
    const updatedLocal = { ...local, className };
    setStudent(updatedLocal);
    saveLocalStudent(updatedLocal);

    try {
      const res = await fetch('/api/student/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, className }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.student) {
          setStudent(data.student);
          saveLocalStudent(data.student);
        }
      }
    } catch {
      // local state already updated
    }
    showToast(`Đã kích hoạt hồ sơ học tập của ${name} (${className}).`);
  };

  const handleToggleLessonComplete = async (lessonId: string, completed: boolean) => {
    const nextSet = new Set(student.completedLessonIds);
    if (completed) nextSet.add(lessonId);
    else nextSet.delete(lessonId);

    const nextStudent: StudentRecord = {
      ...student,
      completedLessonIds: Array.from(nextSet),
      lastActiveAt: new Date().toISOString(),
    };
    setStudent(nextStudent);
    saveLocalStudent(nextStudent);

    try {
      await fetch(`/api/student/${encodeURIComponent(student.name)}/lesson-toggle`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lessonId, completed }),
      });
    } catch {
      // local saved
    }
    showToast(
      completed
        ? 'Đã đánh dấu hoàn thành bài học!'
        : 'Đã bỏ đánh dấu hoàn thành bài học.'
    );
  };

  const handleSaveExamResult = async (result: ExamResult) => {
    const nextStudent: StudentRecord = {
      ...student,
      examResults: [result, ...student.examResults],
      lastActiveAt: new Date().toISOString(),
    };
    setStudent(nextStudent);
    saveLocalStudent(nextStudent);

    try {
      await fetch(`/api/student/${encodeURIComponent(student.name)}/exam-result`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ result }),
      });
    } catch {
      // local saved
    }
    showToast(`Đã lưu kết quả: ${result.score.toFixed(2)}/10 điểm!`);
  };

  const handleSavePracticeSubmission = async (submission: PracticeSubmission) => {
    const nextSubs = [
      submission,
      ...student.practiceSubmissions.filter((s) => s.exerciseId !== submission.exerciseId),
    ];
    const nextStudent: StudentRecord = {
      ...student,
      practiceSubmissions: nextSubs,
      lastActiveAt: new Date().toISOString(),
    };
    setStudent(nextStudent);
    saveLocalStudent(nextStudent);

    const res = await fetch(`/api/student/${encodeURIComponent(student.name)}/practice`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ submission }),
    });
    if (!res.ok) {
      throw new Error('Không thể đồng bộ lên máy chủ, dữ liệu đã được lưu cục bộ.');
    }
    showToast('Đã lưu bài tập thực hành thành công!');
  };

  const handleUpdateFlashcardMastery = async (
    cardId: string,
    status: 'remembered' | 'review'
  ) => {
    const nextStudent: StudentRecord = {
      ...student,
      flashcardMastery: {
        ...student.flashcardMastery,
        [cardId]: status,
      },
      lastActiveAt: new Date().toISOString(),
    };
    setStudent(nextStudent);
    saveLocalStudent(nextStudent);

    try {
      await fetch(`/api/student/${encodeURIComponent(student.name)}/flashcard`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cardId, status }),
      });
    } catch {
      // local saved
    }
  };

  const handleUpdateChatHistory = (chatHistory: ChatMessage[]) => {
    const nextStudent: StudentRecord = {
      ...student,
      chatHistory,
      lastActiveAt: new Date().toISOString(),
    };
    setStudent(nextStudent);
    saveLocalStudent(nextStudent);
  };

  const handleJumpToModuleFromLesson = (module: ModuleId, lessonId: string) => {
    if (module === 'summary') setSelectedSummaryLessonId(lessonId);
    if (module === 'practice') setSelectedPracticeLessonId(lessonId);
    if (module === 'quiz') setQuizInitialLessonId(lessonId);
    setActiveModule(module);
  };

  const handleOpenLessonFromOverview = (lessonId: string) => {
    setSelectedLessonDetailId(lessonId);
    setActiveModule('lessons');
  };

  const navigateToModule = useCallback((mod: ModuleId) => {
    if (mod !== 'quiz') setQuizInitialLessonId(null);
    setActiveModule(mod);
    if (typeof window !== 'undefined' && window.scrollY > 40) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen flex flex-col bg-[#F4FBF8] text-[#052E22]">
      {/* Top Navy Header */}
      <Header
        studentName={student.name}
        className={student.className}
        role={role}
        onOpenStudentModal={() => {
          setIsFirstVisit(false);
          setShowStudentModal(true);
        }}
        onToggleMobileMenu={() => setMobileMenuOpen((v) => !v)}
        onGoHome={() => navigateToModule('home')}
      />

      {/* Body Layout: Left Sidebar + Main Viewport */}
      <div className="flex-1 flex max-w-[1600px] w-full mx-auto">
        <Sidebar
          activeModule={activeModule}
          onSelectModule={navigateToModule}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          completedCount={student.completedLessonIds.length}
          totalLessons={LESSONS.length}
          pendingAiCount={pendingQuestions.length}
          studentName={student.name}
          role={role}
          onOpenStudentModal={() => {
            setIsFirstVisit(false);
            setShowStudentModal(true);
          }}
        />

        <main className="flex-1 min-w-0 p-4 sm:p-5 lg:p-6 flex flex-col justify-between gap-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              {activeModule === 'home' && (
                <HomeDashboard
                  student={student}
                  officialQuestionCount={allQuestions.length}
                  onNavigate={navigateToModule}
                />
              )}

              {activeModule === 'overview' && (
                <OverviewModule
                  student={student}
                  onNavigate={navigateToModule}
                  onOpenLesson={handleOpenLessonFromOverview}
                />
              )}

              {activeModule === 'lessons' && (
                <LessonsModule
                  selectedLessonId={selectedLessonDetailId}
                  completedLessonIds={student.completedLessonIds}
                  onSelectLesson={setSelectedLessonDetailId}
                  onToggleComplete={handleToggleLessonComplete}
                  onJumpToModule={handleJumpToModuleFromLesson}
                />
              )}

              {activeModule === 'summary' && (
                <SummaryModule
                  selectedLessonId={selectedSummaryLessonId}
                  onSelectLesson={setSelectedSummaryLessonId}
                />
              )}

              {activeModule === 'quiz' && (
                <QuizExamModule
                  studentName={student.name}
                  allQuestions={allQuestions}
                  initialLessonId={quizInitialLessonId}
                  onSaveExamResult={handleSaveExamResult}
                />
              )}

              {activeModule === 'practice' && (
                <PracticeModule
                  studentName={student.name}
                  selectedLessonId={selectedPracticeLessonId}
                  submissions={student.practiceSubmissions}
                  onSelectLesson={setSelectedPracticeLessonId}
                  onSaveSubmission={handleSavePracticeSubmission}
                />
              )}

              {activeModule === 'ai-tutor' && (
                <AiTutorModule
                  studentName={student.name}
                  role={role}
                  chatHistory={student.chatHistory}
                  pendingQuestions={pendingQuestions}
                  approvedAiCount={approvedAiQuestions.length}
                  onUpdateChatHistory={handleUpdateChatHistory}
                  onPendingUpdated={(nextPending, approvedDelta) => {
                    setPendingQuestions(nextPending);
                    if (approvedDelta && approvedDelta > 0) {
                      fetchPendingQuestions();
                      showToast('Đã phê duyệt câu hỏi vào ngân hàng chính thức!');
                    }
                  }}
                  onSwitchRolePrompt={() => {
                    setIsFirstVisit(false);
                    setShowStudentModal(true);
                  }}
                />
              )}

              {activeModule === 'reports' && <ReportsModule student={student} />}

              {activeModule === 'flashcards' && (
                <FlashcardsModule
                  mastery={student.flashcardMastery}
                  onUpdateMastery={handleUpdateFlashcardMastery}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Institutional Slogan Footer */}
          <footer className="no-print px-4 py-3 rounded-xl bg-gradient-to-r from-[#052E22] via-[#064E3B] to-[#052E22] border border-[#34D399]/40 text-center text-xs sm:text-sm text-[#FED7AA]">
            Cùng <strong className="text-white">SMART LEARNING – TIN HỌC 10</strong> chinh phục tri thức số!
          </footer>
        </main>
      </div>

      {/* Student Name & Role Entry Modal */}
      <StudentLoginModal
        isOpen={showStudentModal}
        isFirstVisit={isFirstVisit}
        currentName={student.name}
        currentClass={student.className}
        currentRole={role}
        onConfirm={handleConfirmStudent}
        onClose={() => setShowStudentModal(false)}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            key={toastMsg}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="no-print fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#052E22] text-white border border-[#34D399] shadow-2xl text-xs sm:text-sm font-bold"
          >
            <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </MotionConfig>
  );
}
