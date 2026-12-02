export type ModuleId =
  | 'home'
  | 'overview'
  | 'lessons'
  | 'summary'
  | 'quiz'
  | 'practice'
  | 'ai-tutor'
  | 'reports'
  | 'flashcards';

export type CognitiveLevel = 'Nhận biết' | 'Thông hiểu' | 'Vận dụng';

export type UserRole = 'student' | 'teacher';

export interface MindMapBranch {
  title: string;
  items: string[];
}

export interface SelfCheckItem {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonSummary {
  objectives: string[];
  coreKnowledge: {
    heading: string;
    points: string[];
    codeExample?: string;
  }[];
  keyConcepts: {
    term: string;
    definition: string;
  }[];
  mindMap: {
    center: string;
    branches: MindMapBranch[];
  };
  illustration: {
    imageUrl: string;
    caption: string;
    diagramType: 'binary' | 'network' | 'ethics' | 'graphics' | 'python' | 'career' | 'general';
  };
  realWorldExamples: {
    title: string;
    description: string;
  }[];
  takeaways: string[];
  selfCheck: SelfCheckItem[];
}

export interface Lesson {
  id: string;
  number: number;
  topicId: string;
  title: string;
  durationMinutes: number;
  shortDesc: string;
  summary: LessonSummary;
}

export interface Topic {
  id: string;
  number: number;
  title: string;
  description: string;
  lessonIds: string[];
}

export interface Question {
  id: string;
  code: string;
  topicId: string;
  lessonId: string;
  content: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  level: CognitiveLevel;
  explanation: string;
  source?: 'official' | 'ai-approved';
}

export interface PendingQuestion extends Omit<Question, 'source'> {
  createdAt: string;
  createdBy: string;
  status: 'pending' | 'approved' | 'rejected';
}

export type PracticeTier = 'Cơ bản' | 'Nâng cao' | 'Vận dụng thực tế';

export interface PracticeExercise {
  id: string;
  lessonId: string;
  topicId: string;
  tier: PracticeTier;
  title: string;
  objective: string;
  requirements: string[];
  inputData?: string;
  steps: string[];
  expectedResult: string;
  criteria: string[];
}

export interface PracticeSubmission {
  id: string;
  studentName: string;
  exerciseId: string;
  lessonId: string;
  tier: PracticeTier;
  title: string;
  answerText: string;
  submittedAt: string;
  selfEvaluatedScore?: number;
}

export interface FlashcardItem {
  id: string;
  topicId: string;
  lessonId: string;
  front: string;
  back: string;
  example?: string;
}

export interface ExamLevelBreakdown {
  level: CognitiveLevel;
  total: number;
  correct: number;
}

export interface ExamResult {
  id: string;
  studentName: string;
  mode: 'practice' | 'exam';
  examTitle: string;
  topicId?: string;
  lessonId?: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  score: number; // scale 0-10
  completionRate: number; // percentage 0-100
  durationSeconds: number;
  completedAt: string;
  levelBreakdown: ExamLevelBreakdown[];
  questionIds: string[];
  answers: Record<string, number>;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface StudentRecord {
  name: string;
  className: string;
  schoolName: string;
  teacherName: string;
  completedLessonIds: string[];
  flashcardMastery: Record<string, 'remembered' | 'review'>;
  examResults: ExamResult[];
  practiceSubmissions: PracticeSubmission[];
  chatHistory: ChatMessage[];
  lastActiveAt: string;
}
