import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'smart_learning_db.json');

interface ExamLevelBreakdown {
  level: 'Nhận biết' | 'Thông hiểu' | 'Vận dụng';
  total: number;
  correct: number;
}

interface ExamResultRecord {
  id: string;
  studentName: string;
  mode: 'practice' | 'exam';
  examTitle: string;
  topicId?: string;
  lessonId?: string;
  totalQuestions: number;
  correctCount: number;
  wrongCount: number;
  score: number;
  completionRate: number;
  durationSeconds: number;
  completedAt: string;
  levelBreakdown: ExamLevelBreakdown[];
  questionIds: string[];
  answers: Record<string, number>;
}

interface PracticeSubmissionRecord {
  id: string;
  studentName: string;
  exerciseId: string;
  lessonId: string;
  tier: 'Cơ bản' | 'Nâng cao' | 'Vận dụng thực tế';
  title: string;
  answerText: string;
  submittedAt: string;
  selfEvaluatedScore?: number;
}

interface ChatMessageRecord {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface StudentRecordDB {
  name: string;
  className: string;
  schoolName: string;
  teacherName: string;
  completedLessonIds: string[];
  flashcardMastery: Record<string, 'remembered' | 'review'>;
  examResults: ExamResultRecord[];
  practiceSubmissions: PracticeSubmissionRecord[];
  chatHistory: ChatMessageRecord[];
  lastActiveAt: string;
}

interface PendingQuestionDB {
  id: string;
  code: string;
  topicId: string;
  lessonId: string;
  content: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  level: 'Nhận biết' | 'Thông hiểu' | 'Vận dụng';
  explanation: string;
  createdAt: string;
  createdBy: string;
  status: 'pending' | 'approved' | 'rejected';
}

interface DatabaseSchema {
  students: Record<string, StudentRecordDB>;
  pendingQuestions: PendingQuestionDB[];
}

function createDefaultStudent(name: string): StudentRecordDB {
  return {
    name,
    className: '10A2',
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

function readDb(): DatabaseSchema {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DB_FILE)) {
    const initial: DatabaseSchema = {
      students: {
        'Trần Kỳ Anh': createDefaultStudent('Trần Kỳ Anh'),
      },
      pendingQuestions: [],
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf-8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as DatabaseSchema;
    if (!parsed.students) parsed.students = {};
    if (!parsed.pendingQuestions) parsed.pendingQuestions = [];
    return parsed;
  } catch {
    return {
      students: { 'Trần Kỳ Anh': createDefaultStudent('Trần Kỳ Anh') },
      pendingQuestions: [],
    };
  }
}

function writeDb(db: DatabaseSchema): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf-8');
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const CO_RA_SYSTEM_INSTRUCTION = `Bạn là Cô Ra AI – giáo viên hướng dẫn môn Tin học 10 tại Trường THCS & THPT Ngôi Sao.
Nhiệm vụ của bạn là hỗ trợ học sinh học tập theo sách giáo khoa "Tin học 10 – Bộ sách Kết nối tri thức với cuộc sống" (6 chủ đề, 34 bài học từ Bài 1 đến Bài 34).

QUY ĐỊNH BẮT BUỘC:
1. Ưu tiên tuyệt đối kiến thức chuẩn xác trong sách giáo khoa Tin học 10 – Kết nối tri thức với cuộc sống:
   - Chủ đề 1 (Bài 1-7): Thông tin và dữ liệu, thiết bị thông minh, văn bản (ASCII/Unicode), hệ nhị phân & số nguyên, dữ liệu lôgic (AND/OR/NOT), âm thanh & hình ảnh số, thực hành thiết bị số.
   - Chủ đề 2 (Bài 8-10): Mạng LAN/Internet, điện toán đám mây, IoT, an toàn không gian mạng, khai thác tài nguyên Internet.
   - Chủ đề 3 (Bài 11): Ứng xử trên môi trường số, tôn trọng bản quyền.
   - Chủ đề 4 (Bài 12-15): Thiết kế đồ họa vectơ bằng Inkscape (Bitmap vs Vector, Fill/Stroke, Path Union/Difference/Intersection, Bézier, Text Put on Path, Export).
   - Chủ đề 5 (Bài 16-32): Lập trình Python (Interactive/Script, biến, gán, input/int/float/print, rẽ nhánh if-elif-else, vòng lặp for/range và while, list, xâu kí tự str, hàm def/return, tham số, phạm vi biến local/global, nhận biết lỗi & kiểm thử gỡ lỗi).
   - Chủ đề 6 (Bài 33-34): Hướng nghiệp nghề Thiết kế đồ họa máy tính và nghề Phát triển phần mềm.
2. KHÔNG BỊA ĐẶT kiến thức sách giáo khoa và KHÔNG khẳng định thông tin chưa kiểm chứng. Nếu câu hỏi nằm ngoài phạm vi sách giáo khoa Tin học 10 hoặc thiếu dữ liệu nguồn để đối chiếu, hãy thông báo rõ ràng cho học sinh biết điều đó.
3. Ngôn ngữ: Tiếng Việt chuẩn mực, thân thiện, khích lệ, phù hợp với học sinh lớp 10.
4. Phương pháp sư phạm: Không chỉ đưa ra đáp án cuối cùng; luôn hướng dẫn từng bước để học sinh hiểu bản chất, phân tích vì sao phương án đúng lại đúng và vì sao các phương án nhiễu lại sai.
5. Bảo mật: Không yêu cầu hoặc lưu trữ thông tin cá nhân nhạy cảm của học sinh.`;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'SMART LEARNING – TIN HỌC 10' });
  });

  // Student login / switch / fetch
  app.post('/api/student/login', (req, res) => {
    const rawName = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const className = typeof req.body?.className === 'string' && req.body.className.trim()
      ? req.body.className.trim()
      : '10A2';

    if (!rawName || rawName.length < 2) {
      res.status(400).json({ error: 'Vui lòng nhập họ tên học sinh hợp lệ (ít nhất 2 kí tự).' });
      return;
    }

    const db = readDb();
    if (!db.students[rawName]) {
      db.students[rawName] = createDefaultStudent(rawName);
    }
    db.students[rawName].className = className;
    db.students[rawName].lastActiveAt = new Date().toISOString();
    writeDb(db);

    res.json({ student: db.students[rawName] });
  });

  app.get('/api/student/:name', (req, res) => {
    const name = decodeURIComponent(req.params.name).trim();
    const db = readDb();
    if (!db.students[name]) {
      db.students[name] = createDefaultStudent(name);
      writeDb(db);
    }
    res.json({ student: db.students[name] });
  });

  app.post('/api/student/:name/lesson-toggle', (req, res) => {
    const name = decodeURIComponent(req.params.name).trim();
    const lessonId = typeof req.body?.lessonId === 'string' ? req.body.lessonId : '';
    const completed = Boolean(req.body?.completed);

    if (!lessonId) {
      res.status(400).json({ error: 'Thiếu mã bài học.' });
      return;
    }

    const db = readDb();
    const student = db.students[name] || createDefaultStudent(name);
    const set = new Set(student.completedLessonIds);
    if (completed) {
      set.add(lessonId);
    } else {
      set.delete(lessonId);
    }
    student.completedLessonIds = Array.from(set);
    student.lastActiveAt = new Date().toISOString();
    db.students[name] = student;
    writeDb(db);

    res.json({ completedLessonIds: student.completedLessonIds });
  });

  app.post('/api/student/:name/exam-result', (req, res) => {
    const name = decodeURIComponent(req.params.name).trim();
    const result = req.body?.result as ExamResultRecord | undefined;
    if (!result || !result.id || typeof result.score !== 'number') {
      res.status(400).json({ error: 'Dữ liệu kết quả bài kiểm tra không hợp lệ.' });
      return;
    }

    const db = readDb();
    const student = db.students[name] || createDefaultStudent(name);
    student.examResults = [result, ...student.examResults.filter((r) => r.id !== result.id)];
    student.lastActiveAt = new Date().toISOString();
    db.students[name] = student;
    writeDb(db);

    res.json({ examResults: student.examResults });
  });

  app.post('/api/student/:name/practice', (req, res) => {
    const name = decodeURIComponent(req.params.name).trim();
    const submission = req.body?.submission as PracticeSubmissionRecord | undefined;
    if (!submission || !submission.exerciseId || !submission.answerText?.trim()) {
      res.status(400).json({ error: 'Vui lòng nhập nội dung bài làm thực hành trước khi lưu.' });
      return;
    }

    const db = readDb();
    const student = db.students[name] || createDefaultStudent(name);
    student.practiceSubmissions = [
      submission,
      ...student.practiceSubmissions.filter((s) => s.exerciseId !== submission.exerciseId),
    ];
    student.lastActiveAt = new Date().toISOString();
    db.students[name] = student;
    writeDb(db);

    res.json({ practiceSubmissions: student.practiceSubmissions });
  });

  app.post('/api/student/:name/flashcard', (req, res) => {
    const name = decodeURIComponent(req.params.name).trim();
    const cardId = typeof req.body?.cardId === 'string' ? req.body.cardId : '';
    const status = req.body?.status === 'remembered' ? 'remembered' : 'review';
    if (!cardId) {
      res.status(400).json({ error: 'Thiếu mã thẻ flashcard.' });
      return;
    }

    const db = readDb();
    const student = db.students[name] || createDefaultStudent(name);
    student.flashcardMastery[cardId] = status;
    student.lastActiveAt = new Date().toISOString();
    db.students[name] = student;
    writeDb(db);

    res.json({ flashcardMastery: student.flashcardMastery });
  });

  // Pending & Approved AI Questions
  app.get('/api/pending-questions', (_req, res) => {
    const db = readDb();
    res.json({
      pending: db.pendingQuestions.filter((q) => q.status === 'pending'),
      approved: db.pendingQuestions.filter((q) => q.status === 'approved'),
    });
  });

  app.post('/api/pending-questions/:id/approve', (req, res) => {
    const id = req.params.id;
    const db = readDb();
    const target = db.pendingQuestions.find((q) => q.id === id);
    if (!target) {
      res.status(404).json({ error: 'Không tìm thấy câu hỏi chờ duyệt.' });
      return;
    }
    target.status = 'approved';
    writeDb(db);
    res.json({
      question: target,
      pending: db.pendingQuestions.filter((q) => q.status === 'pending'),
      approved: db.pendingQuestions.filter((q) => q.status === 'approved'),
    });
  });

  app.post('/api/pending-questions/:id/reject', (req, res) => {
    const id = req.params.id;
    const db = readDb();
    const target = db.pendingQuestions.find((q) => q.id === id);
    if (!target) {
      res.status(404).json({ error: 'Không tìm thấy câu hỏi.' });
      return;
    }
    target.status = 'rejected';
    writeDb(db);
    res.json({
      pending: db.pendingQuestions.filter((q) => q.status === 'pending'),
      approved: db.pendingQuestions.filter((q) => q.status === 'approved'),
    });
  });

  // Gemini AI Tutor Chat (Cô Ra AI)
  app.post('/api/ai/chat', async (req, res) => {
    const studentName = typeof req.body?.studentName === 'string' ? req.body.studentName.trim() : 'Trần Kỳ Anh';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
    const lessonContext = typeof req.body?.lessonContext === 'string' ? req.body.lessonContext.trim() : '';
    const history = Array.isArray(req.body?.history) ? req.body.history : [];

    if (!message) {
      res.status(400).json({ error: 'Vui lòng nhập câu hỏi gửi Cô Ra AI.' });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng thiết lập GEMINI_API_KEY trong phần Settings > Secrets để kích hoạt Cô Ra AI.',
      });
      return;
    }

    try {
      const formattedHistory = history
        .slice(-8)
        .map((h: { role?: string; content?: string }) =>
          `${h.role === 'assistant' ? 'Cô Ra AI' : 'Học sinh'}: ${String(h.content || '')}`
        )
        .join('\n');

      const promptParts = [
        lessonContext ? `[Ngữ cảnh bài học đang xem]: ${lessonContext}` : '',
        formattedHistory ? `[Lịch sử hội thoại gần đây]:\n${formattedHistory}` : '',
        `[Câu hỏi hiện tại của học sinh]: ${message}`,
      ]
        .filter(Boolean)
        .join('\n\n');

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: promptParts,
        config: {
          systemInstruction: CO_RA_SYSTEM_INSTRUCTION,
        },
      });

      const replyText = (response.text || '').trim();
      if (!replyText) {
        res.status(502).json({ error: 'Cô Ra AI chưa trả về nội dung. Vui lòng thử lại.' });
        return;
      }

      const db = readDb();
      const student = db.students[studentName] || createDefaultStudent(studentName);
      const userMsg: ChatMessageRecord = {
        id: `msg-${Date.now()}-u`,
        role: 'user',
        content: message,
        timestamp: new Date().toISOString(),
      };
      const aiMsg: ChatMessageRecord = {
        id: `msg-${Date.now()}-a`,
        role: 'assistant',
        content: replyText,
        timestamp: new Date().toISOString(),
      };
      student.chatHistory = [...student.chatHistory, userMsg, aiMsg].slice(-60);
      student.lastActiveAt = new Date().toISOString();
      db.students[studentName] = student;
      writeDb(db);

      res.json({
        reply: replyText,
        chatHistory: student.chatHistory,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Lỗi kết nối Gemini API.';
      res.status(500).json({
        error: `Không thể kết nối Cô Ra AI lúc này (${msg}). Vui lòng kiểm tra GEMINI_API_KEY trong Settings > Secrets.`,
      });
    }
  });

  // Gemini AI Question Generator -> Always enters "Câu hỏi chờ duyệt"
  app.post('/api/ai/generate-questions', async (req, res) => {
    const topicId = typeof req.body?.topicId === 'string' ? req.body.topicId : 'chu-de-1';
    const lessonId = typeof req.body?.lessonId === 'string' ? req.body.lessonId : 'bai-1';
    const lessonTitle = typeof req.body?.lessonTitle === 'string' ? req.body.lessonTitle : 'Bài 1';
    const lessonSummaryText = typeof req.body?.lessonSummaryText === 'string' ? req.body.lessonSummaryText : '';
    const level = (['Nhận biết', 'Thông hiểu', 'Vận dụng'].includes(req.body?.level)
      ? req.body.level
      : 'Nhận biết') as 'Nhận biết' | 'Thông hiểu' | 'Vận dụng';
    const count = Math.min(Math.max(Number(req.body?.count) || 2, 1), 5);

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error: 'Chưa cấu hình GEMINI_API_KEY trên máy chủ. Vui lòng thiết lập GEMINI_API_KEY trong Settings > Secrets để tạo câu hỏi bằng AI.',
      });
      return;
    }

    try {
      const prompt = `Hãy tạo ${count} câu hỏi trắc nghiệm khách quan (4 phương án A, B, C, D, chỉ 1 đáp án đúng) cho môn Tin học 10 – Bộ sách Kết nối tri thức với cuộc sống.
Bài học: ${lessonTitle}
Mức độ nhận thức yêu cầu: ${level}
Kiến thức tham chiếu trong bài học:
${lessonSummaryText || lessonTitle}

Yêu cầu:
- Bám sát kiến thức Tin học 10 Kết nối tri thức với cuộc sống, không bịa nội dung ngoài sách.
- Giải thích rõ ràng vì sao đáp án đúng là đúng và vì sao các phương án còn lại sai.
- Trả về đúng định dạng JSON theo schema.`;

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction: CO_RA_SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                content: { type: Type.STRING, description: 'Nội dung câu hỏi trắc nghiệm bằng tiếng Việt.' },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: 'Đúng 4 phương án lựa chọn A, B, C, D (không kèm chữ cái A/B/C/D ở đầu).',
                },
                correctIndex: {
                  type: Type.INTEGER,
                  description: 'Chỉ số đáp án đúng từ 0 đến 3.',
                },
                explanation: {
                  type: Type.STRING,
                  description: 'Giải thích chi tiết đáp án đúng và lí do các phương án khác chưa đúng.',
                },
              },
              required: ['content', 'options', 'correctIndex', 'explanation'],
            },
          },
        },
      });

      const rawJson = (response.text || '[]').trim();
      const generated = JSON.parse(rawJson) as Array<{
        content: string;
        options: string[];
        correctIndex: number;
        explanation: string;
      }>;

      const db = readDb();
      const newPending: PendingQuestionDB[] = generated
        .filter((item) => item.content && Array.isArray(item.options) && item.options.length === 4)
        .map((item, idx) => {
          const safeIdx = Math.min(Math.max(Number(item.correctIndex) || 0, 0), 3) as 0 | 1 | 2 | 3;
          return {
            id: `ai-q-${Date.now()}-${idx}`,
            code: `AI-${lessonId.toUpperCase()}-${String(Date.now()).slice(-4)}-${idx + 1}`,
            topicId,
            lessonId,
            content: item.content,
            options: [item.options[0], item.options[1], item.options[2], item.options[3]],
            correctIndex: safeIdx,
            level,
            explanation: item.explanation,
            createdAt: new Date().toISOString(),
            createdBy: 'Cô Ra AI',
            status: 'pending',
          };
        });

      db.pendingQuestions = [...newPending, ...db.pendingQuestions];
      writeDb(db);

      res.json({
        generatedCount: newPending.length,
        pending: db.pendingQuestions.filter((q) => q.status === 'pending'),
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Lỗi sinh câu hỏi AI.';
      res.status(500).json({ error: `Không thể tạo câu hỏi bằng AI: ${msg}` });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`SMART LEARNING – TIN HỌC 10 server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
