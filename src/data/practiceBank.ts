import type { PracticeExercise, PracticeTier } from '../types/learning';
import { LESSONS } from './curriculum';

interface LessonPracticeSeed {
  lessonId: string;
  basic: {
    title: string;
    objective: string;
    requirements: string[];
    inputData: string;
    steps: string[];
    expectedResult: string;
  };
  advanced: {
    title: string;
    objective: string;
    requirements: string[];
    inputData: string;
    steps: string[];
    expectedResult: string;
  };
  realWorld: {
    title: string;
    objective: string;
    requirements: string[];
    inputData: string;
    steps: string[];
    expectedResult: string;
  };
}

const CUSTOM_PRACTICE_SEEDS: Record<string, LessonPracticeSeed> = {
  'bai-1': {
    lessonId: 'bai-1',
    basic: {
      title: 'Phân loại thông tin và dữ liệu trong học tập',
      objective: 'Nhận diện chính xác sự khác biệt giữa dữ liệu thô và thông tin có ý nghĩa.',
      requirements: ['Phân tích 4 tình huống thực tế bên dưới và chỉ rõ đâu là dữ liệu, đâu là thông tin, đâu là vật mang tin.'],
      inputData: '1) Con số 38.5°C trên nhiệt kế; 2) Bảng điểm 9.0, 8.5, 9.5; 3) Tiếng chuông báo hết tiết; 4) Ảnh chụp biển báo giao thông.',
      steps: ['Đọc từng mục trong dữ liệu đầu vào.', 'Xác định dạng biểu diễn (số, âm thanh, hình ảnh) và vật mang tin.', 'Diễn giải thông tin rút ra để con người ra quyết định.'],
      expectedResult: 'Bảng phân tích đầy đủ 4 tình huống rõ ràng, chính xác.',
    },
    advanced: {
      title: 'Quy đổi đơn vị đo dung lượng dữ liệu',
      objective: 'Thành thạo chuyển đổi giữa bit, Byte, KB, MB, GB, TB theo bội số 1024.',
      requirements: ['Tính toán chính xác và trình bày các bước quy đổi cho 3 bài toán dung lượng.'],
      inputData: 'a) 4 GB = ? MB = ? KB; b) 16.384 bit = ? Byte = ? KB; c) Một video 512 MB và 200 ảnh (mỗi ảnh 2 MB) có vừa USB 1 GB không?',
      steps: ['Áp dụng 1 Byte = 8 bit và các cấp KB, MB, GB cách nhau 1024 lần.', 'Tính dung lượng tổng ở câu c theo đơn vị MB.', 'So sánh với 1 GB = 1024 MB để kết luận.'],
      expectedResult: 'a) 4096 MB = 4.194.304 KB; b) 2048 Byte = 2 KB; c) 512 + 400 = 912 MB < 1024 MB → Lưu trữ đủ.',
    },
    realWorld: {
      title: 'Lập kế hoạch sao lưu dữ liệu học tập năm học lớp 10',
      objective: 'Vận dụng quy trình xử lí thông tin và tính toán dung lượng để tổ chức kho lưu trữ số.',
      requirements: ['Thiết kế cấu trúc thư mục và ước lượng tổng dung lượng cần thiết cho 1 năm học môn Tin học 10.'],
      inputData: 'Dự kiến: 34 bài giảng PDF (3 MB/bài), 15 video bài giảng (120 MB/video), 50 tệp bài tập Python & Inkscape (500 KB/tệp).',
      steps: ['Tính tổng dung lượng từng nhóm tài liệu quy đổi về MB/GB.', 'Mô tả quy trình 4 bước: Tiếp nhận → Xử lí → Lưu trữ → Chia sẻ.', 'Đề xuất dung lượng đám mây tối thiểu cần có.'],
      expectedResult: 'Tổng dung lượng ≈ 1927 MB (~1.88 GB), kèm sơ đồ thư mục và quy trình sao lưu an toàn.',
    },
  },
  'bai-4': {
    lessonId: 'bai-4',
    basic: {
      title: 'Chuyển đổi hệ thập phân ↔ hệ nhị phân cơ bản',
      objective: 'Thực hiện thuần thục phép chia 2 lấy dư và khai triển lũy thừa cơ số 2.',
      requirements: ['Chuyển các số 18, 45 sang hệ nhị phân; chuyển 10110₂ và 110011₂ sang hệ thập phân.'],
      inputData: 'Số thập phân: 18, 45 | Số nhị phân: 10110₂, 110011₂',
      steps: ['Chia liên tiếp 18 và 45 cho 2, ghi phần dư từ dưới lên.', 'Khai triển từng bit nhân 2^i với i từ 0 (phải sang trái).', 'Kiểm tra lại kết quả hai chiều.'],
      expectedResult: '18 = 10010₂; 45 = 101101₂; 10110₂ = 22; 110011₂ = 51.',
    },
    advanced: {
      title: 'Thực hiện phép cộng nhị phân và biểu diễn 8 bit',
      objective: 'Thành thạo quy tắc cộng 1+1=10 và biểu diễn số nguyên trong thanh ghi 8 bit.',
      requirements: ['Thực hiện phép cộng nhị phân: 101101₂ + 011011₂ và kiểm chứng bằng hệ thập phân.'],
      inputData: 'A = 101101₂, B = 011011₂',
      steps: ['Đặt tính cộng thẳng cột từ phải sang trái.', 'Áp dụng quy tắc nhớ 1 khi tổng cột bằng 2 hoặc 3.', 'Quy đổi A, B và kết quả sang hệ thập phân để đối chiếu.'],
      expectedResult: 'A = 45, B = 27 → A + B = 72 = 1001000₂.',
    },
    realWorld: {
      title: 'Giải mã thông điệp nhị phân thành kí tự',
      objective: 'Kết nối kiến thức hệ nhị phân với bảng mã ASCII trong truyền tin số.',
      requirements: ['Chuyển dãy mã nhị phân 8-bit sau sang số thập phân và tra kí tự ASCII tương ứng (biết A=65, B=66...).'],
      inputData: '01001110  01000111  01001111  01001001',
      steps: ['Đổi từng nhóm 8 bit sang giá trị thập phân.', 'Tra vị trí chữ cái từ mã A = 65 (A=65, G=71, I=73, N=78, O=79).', 'Ghép thành từ có nghĩa.'],
      expectedResult: '78 (N), 71 (G), 79 (O), 73 (I) → Thông điệp là "NGOI".',
    },
  },
  'bai-17': {
    lessonId: 'bai-17',
    basic: {
      title: 'Khai báo biến và thực hiện các phép toán số học Python',
      objective: 'Sử dụng đúng lệnh gán và các phép toán +, -, *, /, //, %, **.',
      requirements: ['Viết đoạn lệnh gán a = 23, b = 5 rồi in ra thương thực, phần nguyên, phần dư và a mũ b.'],
      inputData: 'a = 23, b = 5',
      steps: ['Gán a = 23 và b = 5.', 'Tính a / b, a // b, a % b, a ** b.', 'Dùng hàm print() xuất từng kết quả kèm chú thích rõ ràng.'],
      expectedResult: 'a/b = 4.6; a//b = 4; a%b = 3; a**b = 6436343.',
    },
    advanced: {
      title: 'Kiểm tra tên biến và sửa lỗi câu lệnh gán',
      objective: 'Phát hiện và sửa các lỗi đặt tên biến hoặc nhầm lẫn toán tử trong Python.',
      requirements: ['Xác định lỗi trong đoạn mã sau và viết lại cho đúng chuẩn PEP8.'],
      inputData: '1_chieu_dai = 12\nchieu rong = 5\nclass = "10A1"\ndien_tich == 1_chieu_dai * chieu rong',
      steps: ['Kiểm tra tên biến bắt đầu bằng số, chứa dấu cách hoặc trùng từ khóa (class).', 'Sửa phép so sánh == thành phép gán =.', 'Viết lại toàn bộ 4 dòng lệnh hợp lệ.'],
      expectedResult: 'chieu_dai = 12; chieu_rong = 5; ten_lop = "10A1"; dien_tich = chieu_dai * chieu_rong.',
    },
    realWorld: {
      title: 'Quy đổi thời gian từ giây sang giờ, phút, giây',
      objective: 'Vận dụng phép chia nguyên (//) và chia dư (%) giải quyết bài toán thực tế.',
      requirements: ['Cho tổng số giây T = 7525. Viết đoạn lệnh Python quy đổi T thành dạng: X giờ Y phút Z giây.'],
      inputData: 'T = 7525 (giây)',
      steps: ['Tính số giờ = T // 3600.', 'Tính số giây còn lại = T % 3600.', 'Tính số phút = con_lai // 60 và số giây = con_lai % 60.'],
      expectedResult: '7525 giây = 2 giờ 5 phút 25 giây.',
    },
  },
  'bai-19': {
    lessonId: 'bai-19',
    basic: {
      title: 'Kiểm tra số chẵn lẻ và số chia hết bằng lệnh if-else',
      objective: 'Viết đúng cú pháp if-else và quy tắc thụt lề trong Python.',
      requirements: ['Viết chương trình nhập một số nguyên n, thông báo n là số chẵn hay số lẻ, và có chia hết cho 5 hay không.'],
      inputData: 'Thử với n = 24 và n = 35',
      steps: ['Nhập n = int(input("Nhập n: ")).', 'Dùng if n % 2 == 0 để kiểm tra chẵn/lẻ.', 'Dùng if n % 5 == 0 để kiểm tra chia hết cho 5.'],
      expectedResult: 'Với n=24: Số chẵn, không chia hết cho 5. Với n=35: Số lẻ, chia hết cho 5.',
    },
    advanced: {
      title: 'Xếp loại học lực theo điểm trung bình',
      objective: 'Thành thạo cấu trúc rẽ nhánh nhiều nhánh if-elif-else.',
      requirements: ['Viết chương trình nhập điểm TB (0–10): >= 8.0 Giỏi, >= 6.5 Khá, >= 5.0 Đạt, < 5.0 Chưa đạt; kiểm tra nếu điểm ngoài [0, 10] thì báo không hợp lệ.'],
      inputData: 'Thử với dtb = 8.6, dtb = 6.2, dtb = 11.5',
      steps: ['Kiểm tra điều kiện biên dtb < 0 or dtb > 10 trước.', 'Dùng elif từ ngưỡng cao xuống thấp.', 'Kiểm thử đủ 4 nhánh kết quả.'],
      expectedResult: '8.6 → Giỏi; 6.2 → Đạt; 11.5 → Điểm không hợp lệ.',
    },
    realWorld: {
      title: 'Tính tiền điện bậc thang đơn giản cho hộ gia đình',
      objective: 'Áp dụng rẽ nhánh lồng nhau vào bài toán tính hóa đơn thực tế.',
      requirements: ['Với số kWh tiêu thụ `k`: 50 số đầu giá 1.800đ/kWh; từ 51 đến 100 giá 2.000đ/kWh; trên 100 giá 2.500đ/kWh. Viết mã Python tính tổng tiền.'],
      inputData: 'Thử tính với k = 120 kWh',
      steps: ['Chia 3 khoảng k <= 50, k <= 100 và k > 100.', 'Tính lũy tiến từng bậc (50 * 1800 + 50 * 2000 + (k - 100) * 2500).', 'In kết quả theo đơn vị đồng.'],
      expectedResult: 'Với k = 120: 90.000 + 100.000 + 50.000 = 240.000 đồng.',
    },
  },
  'bai-26': {
    lessonId: 'bai-26',
    basic: {
      title: 'Viết hàm tính chu vi và diện tích hình tròn',
      objective: 'Biết định nghĩa hàm bằng từ khóa def và trả về giá trị bằng return.',
      requirements: ['Viết hàm dien_tich_tron(r) nhận bán kính r, trả về diện tích 3.14 * r * r và gọi thử với r = 5.'],
      inputData: 'r = 5',
      steps: ['Khai báo def dien_tich_tron(r):', 'Viết return 3.14 * r * r', 'Gọi hàm và in kết quả bằng print().'],
      expectedResult: 'Diện tích hình tròn bán kính 5 là 78.5.',
    },
    advanced: {
      title: 'Xây dựng hàm kiểm tra số nguyên tố',
      objective: 'Kết hợp định nghĩa hàm, vòng lặp và rẽ nhánh trong thuật toán số học.',
      requirements: ['Viết hàm la_nguyen_to(n) trả về True nếu n là số nguyên tố, ngược lại trả về False. Dùng hàm để liệt kê các số nguyên tố nhỏ hơn 30.'],
      inputData: 'n trong khoảng 2..29',
      steps: ['Nếu n < 2 trả về False.', 'Duyệt i từ 2 đến int(n**0.5) + 1: nếu n % i == 0 trả về False.', 'Sau vòng lặp trả về True; dùng for gọi hàm từ 2 đến 29.'],
      expectedResult: 'Các số nguyên tố < 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.',
    },
    realWorld: {
      title: 'Module hàm phân tích điểm kiểm tra lớp học',
      objective: 'Tổ chức chương trình theo các hàm độc lập để tái sử dụng.',
      requirements: ['Viết 2 hàm: diem_trung_binh(ds) và dem_gioi(ds) đếm số điểm >= 8.0. Áp dụng cho danh sách điểm tổ 1.'],
      inputData: 'ds = [8.5, 7.0, 9.2, 6.5, 8.0, 9.5]',
      steps: ['Định nghĩa hàm diem_trung_binh(ds) dùng sum(ds)/len(ds).', 'Định nghĩa hàm dem_gioi(ds) duyệt từng phần tử và tăng biến đếm nếu >= 8.0.', 'Gọi cả hai hàm và in báo cáo.'],
      expectedResult: 'Điểm TB ≈ 8.12; Số bài đạt Giỏi (>= 8.0): 4.',
    },
  },
};

function buildPracticeForLesson(lessonId: string): PracticeExercise[] {
  const lesson = LESSONS.find((l) => l.id === lessonId);
  if (!lesson) return [];

  const criteriaBase = [
    'Đúng kiến thức trọng tâm theo sách giáo khoa Tin học 10 – Kết nối tri thức với cuộc sống.',
    'Trình bày đầy đủ các bước thực hiện, giải thích rõ ràng và kiểm tra lại kết quả.',
  ];

  const seed = CUSTOM_PRACTICE_SEEDS[lessonId];
  if (seed) {
    const tiers: { tier: PracticeTier; data: LessonPracticeSeed['basic'] }[] = [
      { tier: 'Cơ bản', data: seed.basic },
      { tier: 'Nâng cao', data: seed.advanced },
      { tier: 'Vận dụng thực tế', data: seed.realWorld },
    ];
    return tiers.map((t, idx) => ({
      id: `prac-${lessonId}-${idx + 1}`,
      lessonId,
      topicId: lesson.topicId,
      tier: t.tier,
      title: t.data.title,
      objective: t.data.objective,
      requirements: t.data.requirements,
      inputData: t.data.inputData,
      steps: t.data.steps,
      expectedResult: t.data.expectedResult,
      criteria: [
        ...criteriaBase,
        t.tier === 'Vận dụng thực tế'
          ? 'Giải pháp gắn liền thực tế học tập/đời sống và tối ưu hiệu quả.'
          : 'Đảm bảo độ chính xác kĩ thuật theo chuẩn bài học.',
      ],
    }));
  }

  const cleanTitle = lesson.title.replace(/^Bài \d+:\s*/, '');
  const isPython = lesson.topicId === 'chu-de-5';
  const isGraphics = lesson.topicId === 'chu-de-4';

  const conceptsText = lesson.summary.keyConcepts.map((c) => c.term).join(', ');
  const firstCode = lesson.summary.coreKnowledge.find((k) => k.codeExample)?.codeExample;

  return [
    {
      id: `prac-${lessonId}-1`,
      lessonId,
      topicId: lesson.topicId,
      tier: 'Cơ bản',
      title: `Thực hành nhận diện và thao tác cơ bản: ${cleanTitle}`,
      objective: lesson.summary.objectives[0] || `Nắm vững kiến thức nền tảng của ${cleanTitle}.`,
      requirements: [
        `Trình bày ngắn gọn bằng lời của em về các khái niệm cốt lõi: ${conceptsText || cleanTitle}.`,
        isPython
          ? 'Viết và chạy thử đoạn lệnh mẫu minh họa đúng cú pháp Python.'
          : isGraphics
          ? 'Mô tả thao tác thực hiện trên công cụ Inkscape cho đối tượng cơ bản.'
          : 'Hoàn thành ví dụ minh họa cơ bản bám sát nội dung bài học.',
      ],
      inputData: firstCode || `Nội dung trọng tâm ${lesson.title}`,
      steps: [
        'Xem lại mục Kiến thức trọng tâm và Khái niệm quan trọng của bài.',
        isPython
          ? 'Gõ lại đoạn mã mẫu, thay đổi giá trị đầu vào và quan sát kết quả.'
          : 'Liệt kê lần lượt từng thao tác hoặc bước phân tích theo hướng dẫn.',
        'Kiểm tra đối chiếu với kết quả mong đợi.',
      ],
      expectedResult: `Hoàn thành chính xác bài tập nhận biết và thao tác nền tảng của ${cleanTitle}.`,
      criteria: [
        ...criteriaBase,
        'Sử dụng đúng thuật ngữ chuyên môn Tin học 10.',
      ],
    },
    {
      id: `prac-${lessonId}-2`,
      lessonId,
      topicId: lesson.topicId,
      tier: 'Nâng cao',
      title: `Phân tích, mở rộng và xử lí tình huống: ${cleanTitle}`,
      objective: lesson.summary.objectives[1] || `Phân tích sâu và giải quyết yêu cầu nâng cao của ${cleanTitle}.`,
      requirements: [
        `Giải thích cơ chế hoạt động và chỉ ra điểm dễ nhầm lẫn khi áp dụng ${cleanTitle}.`,
        isPython
          ? 'Cải tiến đoạn chương trình để xử lí thêm trường hợp mở rộng và tránh lỗi phổ biến.'
          : 'So sánh hai phương án thực hiện khác nhau và chọn phương án tối ưu hơn.',
      ],
      inputData: lesson.summary.realWorldExamples[0]?.description || `Tình huống mở rộng cho ${cleanTitle}`,
      steps: [
        'Đọc kĩ dữ liệu tình huống và xác định yêu cầu đầu ra.',
        'Phân tích các trường hợp đặc biệt hoặc điều kiện biên cần lưu ý.',
        'Viết lời giải chi tiết hoặc mã nguồn hoàn chỉnh vào khung trả lời.',
      ],
      expectedResult: `Giải quyết trọn vẹn bài toán nâng cao, tránh được lỗi thường gặp trong ${cleanTitle}.`,
      criteria: [
        ...criteriaBase,
        'Phát hiện và giải thích được nguyên nhân lỗi hoặc ưu/nhược điểm phương án.',
      ],
    },
    {
      id: `prac-${lessonId}-3`,
      lessonId,
      topicId: lesson.topicId,
      tier: 'Vận dụng thực tế',
      title: `Vận dụng giải quyết bài toán thực tiễn: ${cleanTitle}`,
      objective: lesson.summary.objectives[lesson.summary.objectives.length - 1] || `Áp dụng ${cleanTitle} vào thực tế học tập.`,
      requirements: [
        `Xây dựng một sản phẩm nhỏ hoặc phương án giải quyết vấn đề thực tế tại trường THCS & THPT Ngôi Sao ứng dụng ${cleanTitle}.`,
        'Trình bày rõ: Đầu vào (Input) → Các bước thực hiện → Sản phẩm/Kết quả đầu ra (Output).',
      ],
      inputData: `Bối cảnh lớp học 10 tại THCS & THPT Ngôi Sao – Môn Tin học 10.`,
      steps: [
        'Xác định một vấn đề thực tế gần gũi (quản lí học tập, an toàn số, ấn phẩm CLB, chương trình tiện ích).',
        `Thiết kế giải pháp cụ thể có sử dụng kiến thức từ ${lesson.title}.`,
        'Tự kiểm thử/đánh giá tính khả thi và ghi lại kết quả hoàn chỉnh.',
      ],
      expectedResult: `Sản phẩm/phương án vận dụng hoàn chỉnh, có tính thực tiễn cao và trình bày mạch lạc.`,
      criteria: [
        ...criteriaBase,
        'Sản phẩm thể hiện tư duy sáng tạo, gắn với thực tiễn học đường.',
      ],
    },
  ];
}

export const PRACTICE_EXERCISES: PracticeExercise[] = LESSONS.flatMap((lesson) =>
  buildPracticeForLesson(lesson.id)
);

export function getPracticesByLesson(lessonId: string): PracticeExercise[] {
  return PRACTICE_EXERCISES.filter((p) => p.lessonId === lessonId);
}
