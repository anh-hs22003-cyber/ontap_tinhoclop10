import type { Lesson } from '../types/learning';
import { MEDIA_ASSETS } from './mediaAssets';

export const LESSONS_PART_2: Lesson[] = [
  {
    id: 'bai-16',
    number: 16,
    topicId: 'chu-de-5',
    title: 'Bài 16: Ngôn ngữ lập trình bậc cao và Python',
    durationMinutes: 45,
    shortDesc: 'Giới thiệu ngôn ngữ lập trình bậc cao, môi trường lập trình Python (chế độ gõ lệnh trực tiếp và soạn thảo chương trình).',
    summary: {
      objectives: [
        'Biết được ưu điểm của ngôn ngữ lập trình bậc cao so với ngôn ngữ máy và hợp ngữ.',
        'Nhận biết hai chế độ làm việc của Python: chế độ gõ lệnh trực tiếp (Interactive) và chế độ soạn thảo (Script).',
        'Viết và chạy được chương trình Python đầu tiên với lệnh print().',
      ],
      coreKnowledge: [
        {
          heading: '1. Ngôn ngữ lập trình bậc cao',
          points: [
            'Gần với ngôn ngữ tự nhiên và kí hiệu toán học, dễ đọc, dễ viết và không phụ thuộc vào phần cứng máy tính cụ thể.',
            'Chương trình viết bằng ngôn ngữ bậc cao được chương trình dịch (thông dịch hoặc biên dịch) chuyển sang ngôn ngữ máy.',
          ],
        },
        {
          heading: '2. Làm quen với Python',
          points: [
            'Python là ngôn ngữ thông dịch phổ biến, cú pháp ngắn gọn, ứng dụng rộng rãi trong giáo dục, AI và khoa học dữ liệu.',
            'Chế độ trực tiếp (dấu nhắc >>>): Thực thi ngay từng lệnh đơn.',
            'Chế độ soạn thảo (.py): Lưu toàn bộ chương trình thành tệp để chạy nhiều lần.',
          ],
          codeExample: '# Chương trình Python đầu tiên\nprint("Chào mừng bạn đến với Tin học 10!")\nprint("Kết quả 15 + 27 =", 15 + 27)',
        },
      ],
      keyConcepts: [
        { term: 'Ngôn ngữ bậc cao', definition: 'Ngôn ngữ lập trình có cú pháp gần với ngôn ngữ tự nhiên, thuận tiện cho con người viết thuật toán.' },
        { term: 'Chế độ Interactive (>>>)', definition: 'Chế độ gõ từng câu lệnh và nhận kết quả ngay lập tức.' },
        { term: 'Chế độ Script (.py)', definition: 'Chế độ soạn thảo toàn bộ mã nguồn vào tệp .py rồi chạy chương trình.' },
      ],
      mindMap: {
        center: 'Bài 16: Ngôn ngữ Python',
        branches: [
          { title: 'Ngôn ngữ bậc cao', items: ['Gần ngôn ngữ tự nhiên', 'Cần thông dịch/biên dịch', 'Độc lập phần cứng'] },
          { title: '2 chế độ Python', items: ['Trực tiếp (>>>)', 'Soạn thảo (Script .py)'] },
          { title: 'Lệnh đầu tiên', items: ['print("...") xuất ra màn hình', 'Phép toán +, -, *, /'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Môi trường lập trình Python hỗ trợ chế độ tương tác và soạn thảo chương trình.',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Sử dụng Python như máy tính cầm tay',
          description: 'Tại dấu nhắc >>>, gõ 2 ** 10 rồi nhấn Enter, Python lập tức trả về 1024.',
        },
      ],
      takeaways: [
        'Python phân biệt chữ hoa và chữ thường (print khác với Print).',
        'Tệp chương trình Python có phần mở rộng là .py.',
      ],
      selfCheck: [
        {
          question: 'Dấu nhắc lệnh đặc trưng của Python ở chế độ gõ lệnh trực tiếp là gì?',
          options: ['C:\\>', '>>>', '$', 'py:'],
          correctIndex: 1,
          explanation: 'Ở chế độ tương tác (Interactive shell), Python hiển thị dấu nhắc ba dấu lớn hơn (>>>).',
        },
      ],
    },
  },
  {
    id: 'bai-17',
    number: 17,
    topicId: 'chu-de-5',
    title: 'Bài 17: Biến và lệnh gán',
    durationMinutes: 45,
    shortDesc: 'Khái niệm biến, quy tắc đặt tên biến trong Python, câu lệnh gán (=) và các phép toán số học cơ bản.',
    summary: {
      objectives: [
        'Hiểu khái niệm biến nhớ và câu lệnh gán giá trị cho biến trong Python.',
        'Nắm vững quy tắc đặt tên biến hợp lệ và các từ khóa cần tránh.',
        'Thực hiện được các phép toán số học (+, -, *, /, //, %, **) và phép gán đồng thời.',
      ],
      coreKnowledge: [
        {
          heading: '1. Biến và lệnh gán',
          points: [
            'Biến là tên gọi của vùng nhớ dùng để lưu trữ giá trị, có thể thay đổi trong quá trình thực hiện chương trình.',
            'Cú pháp lệnh gán: <tên biến> = <biểu thức>. Python tự động xác định kiểu dữ liệu của biến theo giá trị được gán.',
          ],
          codeExample: 'a = 10\nb = 3\ntong = a + b\nchia_nguyen = a // b   # kết quả: 3\nchia_du = a % b        # kết quả: 1\nluy_thua = a ** 2      # kết quả: 100',
        },
        {
          heading: '2. Quy tắc đặt tên biến',
          points: [
            'Chỉ gồm chữ cái (a-z, A-Z), chữ số (0-9) và dấu gạch dưới (_).',
            'Không bắt đầu bằng chữ số, không chứa khoảng trắng và không trùng với từ khóa của Python (if, for, while, def, class, True...).',
            'Có phân biệt chữ hoa và chữ thường (diemToan khác với diemtoan).',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Biến (Variable)', definition: 'Tên định danh gắn với một giá trị lưu trong bộ nhớ.' },
        { term: 'Lệnh gán (=)', definition: 'Gán giá trị của biểu thức bên phải cho biến bên trái dấu =.' },
        { term: 'Phép // và %', definition: 'Trong Python, // là chia lấy phần nguyên, % là chia lấy phần dư.' },
      ],
      mindMap: {
        center: 'Bài 17: Biến & Lệnh gán',
        branches: [
          { title: 'Lệnh gán', items: ['ten_bien = gia_tri', 'Gán đồng thời: x, y = 1, 2'] },
          { title: 'Quy tắc đặt tên', items: ['Chữ, số, gạch dưới (_)', 'Không bắt đầu bằng số', 'Không trùng từ khóa'] },
          { title: 'Phép toán số học', items: ['+, -, *, /', '// (chia nguyên), % (chia dư)', '** (lũy thừa)'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.diagramBinary,
        caption: 'Biến ánh xạ tới vùng nhớ lưu trữ giá trị và thay đổi theo từng lệnh gán.',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Hoán đổi giá trị hai biến nhanh trong Python',
          description: 'Câu lệnh a, b = b, a cho phép đổi giá trị hai biến chỉ trong một dòng lệnh mà không cần biến trung gian.',
        },
      ],
      takeaways: [
        'Luôn phân biệt phép gán (=) và phép so sánh bằng (==).',
        'Đặt tên biến gợi nhớ ý nghĩa giúp chương trình dễ đọc và dễ bảo trì.',
      ],
      selfCheck: [
        {
          question: 'Tên biến nào sau đây HỢP LỆ trong Python?',
          options: ['10tin_hoc', 'tin hoc', 'diem_tin_10', 'for'],
          correctIndex: 2,
          explanation: 'diem_tin_10 chỉ gồm chữ cái, số và gạch dưới, không bắt đầu bằng số và không trùng từ khóa.',
        },
        {
          question: 'Kết quả của biểu thức 17 // 5 + 17 % 5 trong Python là:',
          options: ['5', '6', '5.4', '7'],
          correctIndex: 0,
          explanation: '17 // 5 = 3 (chia nguyên), 17 % 5 = 2 (chia dư), tổng bằng 3 + 2 = 5.',
        },
      ],
    },
  },
  {
    id: 'bai-18',
    number: 18,
    topicId: 'chu-de-5',
    title: 'Bài 18: Các lệnh vào ra đơn giản',
    durationMinutes: 45,
    shortDesc: 'Nhập dữ liệu từ bàn phím bằng input(), chuyển đổi kiểu int()/float()/str() và xuất dữ liệu với print().',
    summary: {
      objectives: [
        'Sử dụng được hàm input() để nhập dữ liệu từ bàn phím.',
        'Biết cách chuyển đổi kiểu dữ liệu bằng int(), float(), str() và kiểm tra kiểu bằng type().',
        'Sử dụng linh hoạt hàm print() với nhiều đối số để xuất kết quả.',
      ],
      coreKnowledge: [
        {
          heading: '1. Lệnh nhập dữ liệu input()',
          points: [
            'Hàm input(lời_nhắc) dừng chương trình chờ người dùng nhập từ bàn phím và luôn trả về một xâu kí tự (kiểu str).',
            'Muốn tính toán số học, phải ép kiểu bằng int(input(...)) cho số nguyên hoặc float(input(...)) cho số thực.',
          ],
          codeExample: 'ten = input("Nhập tên học sinh: ")\ndiem = float(input("Nhập điểm Tin học: "))\nprint("Học sinh:", ten, "- Điểm:", diem)',
        },
        {
          heading: '2. Các kiểu dữ liệu cơ bản & ép kiểu',
          points: [
            'int (số nguyên), float (số thực), str (xâu kí tự), bool (lôgic).',
            'Hàm type(x) trả về kiểu dữ liệu hiện tại của biến x.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'input()', definition: 'Hàm nhập dữ liệu từ bàn phím, kết quả mặc định có kiểu xâu kí tự (str).' },
        { term: 'int() / float()', definition: 'Các hàm chuyển đổi dữ liệu sang số nguyên và số thực.' },
        { term: 'type()', definition: 'Hàm kiểm tra kiểu dữ liệu của một biểu thức hoặc biến.' },
      ],
      mindMap: {
        center: 'Bài 18: Vào ra đơn giản',
        branches: [
          { title: 'Nhập dữ liệu', items: ['input("Lời nhắc")', 'Luôn trả về kiểu str'] },
          { title: 'Ép kiểu dữ liệu', items: ['int() → số nguyên', 'float() → số thực', 'str() → xâu kí tự'] },
          { title: 'Xuất dữ liệu', items: ['print(a, b, c)', 'Kiểm tra kiểu: type(x)'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Chu trình Input → Ép kiểu & Xử lí → Output trong chương trình Python.',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Tính chu vi và diện tích hình chữ nhật',
          description: 'Nhập chiều dài và chiều rộng bằng float(input(...)), tính chu vi 2*(a+b) và diện tích a*b rồi in ra màn hình.',
        },
      ],
      takeaways: [
        'Quên ép kiểu int()/float() sau input() là lỗi phổ biến khiến phép cộng trở thành phép nối chuỗi (ví dụ "2" + "3" = "23").',
      ],
      selfCheck: [
        {
          question: 'Khi chạy lệnh x = input("Nhập số: ") và người dùng gõ 25 rồi nhấn Enter, kiểu dữ liệu của biến x là gì?',
          options: ['int', 'float', 'str', 'bool'],
          correctIndex: 2,
          explanation: 'Hàm input() trong Python luôn trả về dữ liệu kiểu xâu kí tự (str).',
        },
      ],
    },
  },
  {
    id: 'bai-19',
    number: 19,
    topicId: 'chu-de-5',
    title: 'Bài 19: Câu lệnh rẽ nhánh if',
    durationMinutes: 45,
    shortDesc: 'Biểu thức điều kiện, phép toán so sánh, lôgic (and, or, not) và cấu trúc rẽ nhánh if, if-else, if-elif-else.',
    summary: {
      objectives: [
        'Viết được biểu thức lôgic sử dụng phép so sánh (==, !=, >, <, >=, <=) và phép toán and, or, not.',
        'Sử dụng đúng cú pháp và quy tắc thụt lề của câu lệnh rẽ nhánh if, if-else và if-elif-else.',
        'Giải quyết được các bài toán phân loại, kiểm tra điều kiện trong thực tế.',
      ],
      coreKnowledge: [
        {
          heading: '1. Cấu trúc rẽ nhánh if và if-else',
          points: [
            'Dạng thiếu: if <điều kiện>: <khối lệnh>',
            'Dạng đủ: if <điều kiện>: <khối lệnh 1> else: <khối lệnh 2>',
            'Lưu ý dấu hai chấm (:) cuối dòng điều kiện và thụt đầu dòng (thường 4 dấu cách) cho khối lệnh bên trong.',
          ],
          codeExample: 'diem = float(input("Nhập điểm: "))\nif diem >= 8.0:\n    print("Xếp loại Giỏi")\nelif diem >= 6.5:\n    print("Xếp loại Khá")\nelse:\n    print("Cần cố gắng thêm")',
        },
      ],
      keyConcepts: [
        { term: 'Thụt lề (Indentation)', definition: 'Khoảng trắng đầu dòng bắt buộc trong Python để xác định phạm vi khối lệnh.' },
        { term: 'if - elif - else', definition: 'Cấu trúc rẽ nhánh nhiều điều kiện, kiểm tra tuần tự từ trên xuống dưới.' },
      ],
      mindMap: {
        center: 'Bài 19: Câu lệnh rẽ nhánh if',
        branches: [
          { title: 'Điều kiện lôgic', items: ['So sánh: ==, !=, <, <=, >, >=', 'Kết hợp: and, or, not'] },
          { title: '3 dạng cấu trúc', items: ['if (dạng thiếu)', 'if ... else (dạng đủ)', 'if ... elif ... else (nhiều nhánh)'] },
          { title: 'Quy tắc cú pháp', items: ['Có dấu : sau điều kiện', 'Thụt lề đồng nhất (4 spaces)'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.diagramBinary,
        caption: 'Sơ đồ khối luồng rẽ nhánh Đúng/Sai của cấu trúc điều kiện if - else.',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Kiểm tra năm nhuận',
          description: 'Năm n nhuận nếu (n % 400 == 0) or (n % 4 == 0 and n % 100 != 0).',
        },
      ],
      takeaways: [
        'Khối lệnh trong nhánh if/else phải thụt lề thẳng hàng nhau, nếu sai sẽ gặp lỗi IndentationError.',
      ],
      selfCheck: [
        {
          question: 'Phép so sánh "bằng nhau" trong biểu thức điều kiện Python được viết là:',
          options: ['=', '==', ':=', '!='],
          correctIndex: 1,
          explanation: 'Dấu == dùng để so sánh bằng; dấu = là phép gán.',
        },
      ],
    },
  },
  {
    id: 'bai-20',
    number: 20,
    topicId: 'chu-de-5',
    title: 'Bài 20: Câu lệnh lặp for',
    durationMinutes: 45,
    shortDesc: 'Vòng lặp với số lần biết trước for và hàm range(n), range(start, stop, step) trong Python.',
    summary: {
      objectives: [
        'Hiểu được cơ chế hoạt động của câu lệnh lặp với số lần biết trước for.',
        'Sử dụng thành thạo hàm range(stop), range(start, stop) và range(start, stop, step).',
        'Viết được chương trình tính tổng, đếm phần tử hoặc lặp theo dãy số bằng for.',
      ],
      coreKnowledge: [
        {
          heading: '1. Cú pháp vòng lặp for và hàm range()',
          points: [
            'Cú pháp: for <biến_chạy> in range(...): <khối lệnh>',
            'range(n) sinh dãy số nguyên từ 0 đến n - 1 (gồm n phần tử).',
            'range(a, b) sinh dãy số từ a đến b - 1.',
          ],
          codeExample: '# Tính tổng các số từ 1 đến 10\ntong = 0\nfor i in range(1, 11):\n    tong += i\nprint("Tổng 1..10 =", tong)',
        },
      ],
      keyConcepts: [
        { term: 'Vòng lặp for', definition: 'Cấu trúc lặp thực hiện một khối lệnh với số lần xác định hoặc duyệt qua từng phần tử của dãy.' },
        { term: 'range(start, stop)', definition: 'Hàm tạo dãy số nguyên bắt đầu từ start và dừng trước stop (không bao gồm stop).' },
      ],
      mindMap: {
        center: 'Bài 20: Câu lệnh lặp for',
        branches: [
          { title: 'Hàm range()', items: ['range(n): 0 → n-1', 'range(a, b): a → b-1', 'range(a, b, step): bước nhảy step'] },
          { title: 'Ứng dụng phổ biến', items: ['Tính tổng, tích dãy số', 'Đếm số thỏa mãn điều kiện', 'In bảng cửu chương'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.diagramBinary,
        caption: 'Biến lặp duyệt lần lượt qua từng giá trị của range() cho đến hết dãy.',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Đếm số chia hết cho 3 từ 1 đến 100',
          description: 'Dùng for i in range(1, 101): if i % 3 == 0: dem += 1 để đếm nhanh và chính xác.',
        },
      ],
      takeaways: [
        'Giá trị kết thúc (stop) trong range(start, stop) không nằm trong dãy được tạo.',
      ],
      selfCheck: [
        {
          question: 'Vòng lặp `for i in range(2, 7):` sẽ lặp bao nhiêu lần?',
          options: ['4 lần', '5 lần', '6 lần', '7 lần'],
          correctIndex: 1,
          explanation: 'range(2, 7) tạo các số 2, 3, 4, 5, 6 — gồm đúng 5 giá trị.',
        },
      ],
    },
  },
  {
    id: 'bai-21',
    number: 21,
    topicId: 'chu-de-5',
    title: 'Bài 21: Câu lệnh lặp while',
    durationMinutes: 45,
    shortDesc: 'Vòng lặp với số lần chưa biết trước while, câu lệnh break và cách tránh vòng lặp vô hạn.',
    summary: {
      objectives: [
        'Phân biệt được khi nào nên dùng vòng lặp while (chưa biết trước số lần lặp) và for.',
        'Viết được chương trình sử dụng vòng lặp while đúng điều kiện dừng.',
        'Biết cách phòng tránh lỗi vòng lặp vô hạn và sử dụng lệnh break khi cần.',
      ],
      coreKnowledge: [
        {
          heading: '1. Cú pháp và hoạt động của while',
          points: [
            'Cú pháp: while <điều kiện>: <khối lệnh>',
            'Kiểm tra điều kiện trước mỗi lần lặp; nếu điều kiện đúng (True) thì thực hiện khối lệnh, khi sai (False) thì kết thúc vòng lặp.',
            'Phải cập nhật biến điều kiện bên trong thân vòng lặp để tránh lặp vô hạn.',
          ],
          codeExample: '# Nhập mật khẩu đến khi đúng\nmk = ""\nwhile mk != "ngoisao10":\n    mk = input("Nhập mật khẩu lớp học: ")\nprint("Đăng nhập thành công!")',
        },
      ],
      keyConcepts: [
        { term: 'Vòng lặp while', definition: 'Cấu trúc lặp tiếp tục chạy khối lệnh chừng nào điều kiện kiểm tra còn đúng.' },
        { term: 'Vòng lặp vô hạn', definition: 'Lỗi khi điều kiện của while luôn luôn đúng khiến chương trình không tự dừng.' },
        { term: 'break', definition: 'Câu lệnh thoát ngay lập tức khỏi vòng lặp hiện tại.' },
      ],
      mindMap: {
        center: 'Bài 21: Câu lệnh lặp while',
        branches: [
          { title: 'Cơ chế', items: ['Kiểm tra điều kiện trước', 'Lặp khi điều kiện True', 'Dừng khi điều kiện False'] },
          { title: 'Lưu ý an toàn', items: ['Cập nhật biến điều kiện', 'Tránh lặp vô hạn', 'Dùng break để ngắt sớm'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.diagramBinary,
        caption: 'Vòng lặp kiểm tra điều kiện tại mỗi chu kì trước khi thực thi thân lệnh.',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Tìm ước chung lớn nhất (Thuật toán Euclid)',
          description: 'Sử dụng while b != 0: a, b = b, a % b để tìm ƯCLN mà không biết trước số bước chia.',
        },
      ],
      takeaways: [
        'Dùng for khi biết trước số lần lặp hoặc duyệt danh sách; dùng while khi chỉ biết điều kiện dừng.',
      ],
      selfCheck: [
        {
          question: 'Điều gì xảy ra nếu điều kiện của vòng lặp while luôn có giá trị True và không có lệnh break?',
          options: ['Chương trình bỏ qua vòng lặp', 'Báo lỗi cú pháp ngay lập tức', 'Xảy ra vòng lặp vô hạn', 'Chỉ chạy đúng 1 lần'],
          correctIndex: 2,
          explanation: 'Nếu điều kiện luôn đúng và không có lệnh ngắt break, vòng lặp sẽ chạy mãi (vòng lặp vô hạn).',
        },
      ],
    },
  },
  {
    id: 'bai-22',
    number: 22,
    topicId: 'chu-de-5',
    title: 'Bài 22: Kiểu dữ liệu danh sách',
    durationMinutes: 45,
    shortDesc: 'Khởi tạo danh sách (list), truy cập phần tử qua chỉ số (index), hàm len() và duyệt danh sách bằng vòng lặp.',
    summary: {
      objectives: [
        'Khai báo và khởi tạo được kiểu dữ liệu danh sách (list) trong Python.',
        'Truy cập, thay đổi giá trị phần tử bằng chỉ số bắt đầu từ 0 và tính độ dài bằng len().',
        'Duyệt qua toàn bộ phần tử trong danh sách bằng vòng lặp for.',
      ],
      coreKnowledge: [
        {
          heading: '1. Danh sách (list) và chỉ số',
          points: [
            'Danh sách là dãy các phần tử đặt trong cặp ngoặc vuông [...], cách nhau bởi dấu phẩy.',
            'Các phần tử được đánh chỉ số từ 0 đến len(A) - 1 (chỉ số âm -1 là phần tử cuối cùng).',
          ],
          codeExample: 'diem = [8.5, 9.0, 7.5, 10.0]\nprint("Số đầu điểm:", len(diem))\nprint("Điểm đầu tiên:", diem[0])\nfor x in diem:\n    print(x)',
        },
      ],
      keyConcepts: [
        { term: 'Danh sách (list)', definition: 'Kiểu dữ liệu có thứ tự chứa nhiều phần tử có thể thay đổi giá trị.' },
        { term: 'Chỉ số (Index)', definition: 'Vị trí của phần tử trong danh sách, bắt đầu từ 0.' },
        { term: 'len(A)', definition: 'Hàm trả về số lượng phần tử hiện có trong danh sách A.' },
      ],
      mindMap: {
        center: 'Bài 22: Kiểu dữ liệu danh sách',
        branches: [
          { title: 'Khởi tạo & Truy cập', items: ['A = [1, 2, 3]', 'Chỉ số đầu là 0', 'Chỉ số cuối là len(A) - 1'] },
          { title: 'Thao tác duyệt', items: ['for x in A:', 'for i in range(len(A)):'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Cấu trúc chỉ số 0, 1, 2... của một danh sách trong bộ nhớ Python.',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Lưu bảng điểm của cả tổ học sinh',
          description: 'Thay vì tạo 10 biến riêng lẻ, lưu vào một list `diem_to = [8, 9, 7.5, ...]` rồi tính điểm trung bình bằng `sum(diem_to) / len(diem_to)`.',
        },
      ],
      takeaways: [
        'Truy cập chỉ số vượt quá len(A) - 1 sẽ gây lỗi IndexError.',
      ],
      selfCheck: [
        {
          question: 'Cho danh sách A = [10, 20, 30, 40]. Giá trị của A[2] là bao nhiêu?',
          options: ['10', '20', '30', '40'],
          correctIndex: 2,
          explanation: 'Chỉ số bắt đầu từ 0: A[0]=10, A[1]=20, A[2]=30.',
        },
      ],
    },
  },
  {
    id: 'bai-23',
    number: 23,
    topicId: 'chu-de-5',
    title: 'Bài 23: Một số lệnh làm việc với dữ liệu danh sách',
    durationMinutes: 45,
    shortDesc: 'Toán tử in, thêm phần tử (append, insert), xóa phần tử (remove, pop, clear) và sắp xếp danh sách.',
    summary: {
      objectives: [
        'Sử dụng được toán tử in để kiểm tra một giá trị có thuộc danh sách hay không.',
        'Thực hiện được các phương thức thêm/xóa phần tử: append(), insert(), remove(), pop(), clear().',
        'Biết kết hợp cắt lát (slicing) hoặc các lệnh xử lí danh sách vào bài toán thực tế.',
      ],
      coreKnowledge: [
        {
          heading: '1. Kiểm tra, thêm và xóa phần tử',
          points: [
            'x in A: Trả về True nếu x có mặt trong danh sách A.',
            'A.append(x): Thêm x vào cuối danh sách A.',
            'A.insert(i, x): Chèn x vào vị trí chỉ số i.',
            'A.remove(x): Xóa phần tử đầu tiên có giá trị bằng x; del A[i] hoặc A.pop(i) xóa theo chỉ số.',
            'A.clear(): Xóa sạch mọi phần tử thành danh sách rỗng [].',
          ],
          codeExample: 'ds = ["An", "Bình"]\nds.append("Kỳ Anh")\nds.insert(1, "Chi")\nif "An" in ds:\n    ds.remove("An")\nprint(ds)',
        },
      ],
      keyConcepts: [
        { term: 'append(x)', definition: 'Phương thức bổ sung một phần tử mới vào cuối danh sách.' },
        { term: 'remove(x)', definition: 'Phương thức xóa phần tử đầu tiên khớp giá trị x trong danh sách.' },
        { term: 'Toán tử in', definition: 'Kiểm tra sự tồn tại của phần tử trong danh sách, trả về True hoặc False.' },
      ],
      mindMap: {
        center: 'Bài 23: Lệnh xử lí danh sách',
        branches: [
          { title: 'Thêm phần tử', items: ['append(x) vào cuối', 'insert(i, x) tại vị trí i'] },
          { title: 'Xóa phần tử', items: ['remove(x) theo giá trị', 'del / pop(i) theo chỉ số', 'clear() xóa toàn bộ'] },
          { title: 'Tìm kiếm & Sắp xếp', items: ['Toán tử in', 'sort() sắp xếp'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Thao tác thêm, chèn và loại bỏ phần tử động trên danh sách.',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Quản lí danh sách công việc cần làm (To-do list)',
          description: 'Dùng append() khi thêm việc mới, remove() khi hoàn thành công việc.',
        },
      ],
      takeaways: [
        'Danh sách là kiểu dữ liệu có thể thay đổi nội dung trực tiếp (mutable).',
      ],
      selfCheck: [
        {
          question: 'Để thêm phần tử "Tin học" vào cuối danh sách mon_hoc, ta dùng lệnh nào?',
          options: ['mon_hoc.add("Tin học")', 'mon_hoc.append("Tin học")', 'mon_hoc.push("Tin học")', 'mon_hoc.remove("Tin học")'],
          correctIndex: 1,
          explanation: 'Phương thức append() thêm phần tử vào cuối danh sách trong Python.',
        },
      ],
    },
  },
  {
    id: 'bai-24',
    number: 24,
    topicId: 'chu-de-5',
    title: 'Bài 24: Xâu kí tự',
    durationMinutes: 45,
    shortDesc: 'Khái niệm xâu kí tự (str), chỉ số kí tự, hàm len(), toán tử in và tính chất bất biến của xâu trong Python.',
    summary: {
      objectives: [
        'Hiểu được xâu kí tự (string) là dãy các kí tự đặt trong nháy đơn hoặc nháy kép.',
        'Truy cập từng kí tự bằng chỉ số, lấy độ dài bằng len() và duyệt từng kí tự trong xâu.',
        'Biết tính chất không thể thay đổi trực tiếp từng kí tự của xâu (immutable).',
      ],
      coreKnowledge: [
        {
          heading: '1. Đặc điểm của xâu kí tự',
          points: [
            'Truy cập kí tự tại vị trí i bằng s[i] (bắt đầu từ 0).',
            'Hàm len(s) cho biết số lượng kí tự của xâu s.',
            'Toán tử x in s kiểm tra xâu x có phải là xâu con của s hay không.',
            'Khác với list, xâu kí tự không cho phép gán trực tiếp s[0] = "A".',
          ],
          codeExample: 's = "THCS & THPT Ngôi Sao"\nprint(len(s))\nprint("Ngôi Sao" in s)   # True\nfor ch in s:\n    print(ch, end=" ")',
        },
      ],
      keyConcepts: [
        { term: 'Xâu kí tự (str)', definition: 'Dãy liên tiếp các kí tự chữ cái, chữ số, dấu cách hoặc kí hiệu đặc biệt.' },
        { term: 'Xâu con (Substring)', definition: 'Một chuỗi kí tự liên tiếp nằm bên trong xâu khác, kiểm tra bằng toán tử in.' },
      ],
      mindMap: {
        center: 'Bài 24: Xâu kí tự (String)',
        branches: [
          { title: 'Cấu trúc xâu', items: ['Đặt trong "..." hoặc \'...\'', 'Chỉ số từ 0 đến len(s)-1'] },
          { title: 'Thao tác cơ bản', items: ['Nối xâu (+)', 'Kiểm tra xâu con (in)', 'Duyệt kí tự bằng for'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Biểu diễn xâu kí tự theo dãy chỉ số liên tiếp trong bộ nhớ.',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Kiểm tra mật khẩu hợp lệ',
          description: 'Kiểm tra len(password) >= 8 và kiểm tra xem có chứa kí tự số hoặc chữ hoa hay không bằng vòng lặp duyệt từng kí tự.',
        },
      ],
      takeaways: [
        'Khoảng trắng (dấu cách) cũng được tính là một kí tự trong độ dài len(s).',
      ],
      selfCheck: [
        {
          question: 'Cho s = "Tin hoc 10". Giá trị của len(s) là bao nhiêu?',
          options: ['8', '9', '10', '11'],
          correctIndex: 2,
          explanation: 'Đếm đủ cả chữ và 2 dấu cách: T-i-n- -h-o-c- -1-0 gồm đúng 10 kí tự.',
        },
      ],
    },
  },
  {
    id: 'bai-25',
    number: 25,
    topicId: 'chu-de-5',
    title: 'Bài 25: Một số lệnh làm việc với xâu kí tự',
    durationMinutes: 45,
    shortDesc: 'Tìm kiếm vị trí xâu con find(), tách xâu split(), ghép xâu join() và xử lí chuẩn hóa văn bản.',
    summary: {
      objectives: [
        'Sử dụng được lệnh s.find(sub) để tìm vị trí xuất hiện đầu tiên của xâu con.',
        'Sử dụng được s.split() để tách xâu thành danh sách các từ và sep.join(list) để nối danh sách thành xâu.',
        'Giải quyết được các bài toán đếm từ, tách họ tên, chuẩn hóa chuỗi.',
      ],
      coreKnowledge: [
        {
          heading: '1. Các phương thức xâu quan trọng',
          points: [
            's.find(sub): Trả về chỉ số đầu tiên của sub trong s; nếu không thấy trả về -1.',
            's.split(kí_tự_tách): Tách xâu s thành danh sách các xâu con (mặc định tách theo khoảng trắng).',
            'kí_tự_nối.join(danh_sách): Ghép các phần tử trong danh sách xâu thành một xâu mới.',
          ],
          codeExample: 'ho_ten = "Nguyễn Kỳ Anh"\ncac_tu = ho_ten.split()       # ["Nguyễn", "Kỳ", "Anh"]\nprint("Số từ:", len(cac_tu))\nghep = "-".join(cac_tu)       # "Nguyễn-Kỳ-Anh"',
        },
      ],
      keyConcepts: [
        { term: 'find()', definition: 'Tìm vị trí xâu con đầu tiên; trả về -1 nếu không tồn tại.' },
        { term: 'split()', definition: 'Tách xâu thành một danh sách các xâu con theo dấu phân cách.' },
        { term: 'join()', definition: 'Ghép một danh sách các xâu thành một xâu duy nhất với dấu nối cho trước.' },
      ],
      mindMap: {
        center: 'Bài 25: Xử lí xâu nâng cao',
        branches: [
          { title: 'Tìm kiếm', items: ['s.find(sub)', 'Trả về vị trí hoặc -1'] },
          { title: 'Tách & Ghép', items: ['s.split() → list', 'sep.join(list) → str'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Chuyển đổi qua lại giữa xâu kí tự và danh sách từ bằng split() và join().',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Xử lí chuỗi dữ liệu CSV',
          description: 'Dòng dữ liệu "Kỳ Anh,10A1,9.5" khi gọi .split(",") sẽ tách thành danh sách ["Kỳ Anh", "10A1", "9.5"] để xử lí dễ dàng.',
        },
      ],
      takeaways: [
        'Kết hợp split() và join() là cách chuẩn để chuẩn hóa nhiều dấu cách thừa thành một dấu cách.',
      ],
      selfCheck: [
        {
          question: 'Kết quả của `"Học Tin học 10".find("Python")` là giá trị nào?',
          options: ['0', 'None', '-1', 'False'],
          correctIndex: 2,
          explanation: 'Khi không tìm thấy xâu con trong xâu gốc, phương thức find() trả về -1.',
        },
      ],
    },
  },
  {
    id: 'bai-26',
    number: 26,
    topicId: 'chu-de-5',
    title: 'Bài 26: Hàm trong Python',
    durationMinutes: 45,
    shortDesc: 'Khái niệm chương trình con/hàm, từ khóa def, câu lệnh return và lợi ích của việc phân rã bài toán thành các hàm.',
    summary: {
      objectives: [
        'Hiểu được khái niệm hàm (chương trình con) và lợi ích của việc chia nhỏ chương trình.',
        'Định nghĩa được hàm bằng từ khóa def và phân biệt hàm có giá trị trả về (return) với hàm không trả về.',
        'Biết cách gọi hàm trong chương trình chính.',
      ],
      coreKnowledge: [
        {
          heading: '1. Định nghĩa và gọi hàm',
          points: [
            'Hàm là một khối lệnh thực hiện một công việc cụ thể, được đặt tên để tái sử dụng nhiều lần.',
            'Cú pháp: def <tên_hàm>(<tham_số>): <thân_hàm> [return <giá_trị>]',
            'Lệnh return kết thúc hàm và gửi kết quả về nơi gọi hàm.',
          ],
          codeExample: 'def dien_tich_hcn(dai, rong):\n    return dai * rong\n\nkq = dien_tich_hcn(5, 3)\nprint("Diện tích =", kq)',
        },
      ],
      keyConcepts: [
        { term: 'def', definition: 'Từ khóa khai báo định nghĩa một hàm mới trong Python.' },
        { term: 'return', definition: 'Trả giá trị kết quả từ hàm về câu lệnh đã gọi nó và thoát khỏi hàm.' },
      ],
      mindMap: {
        center: 'Bài 26: Hàm trong Python',
        branches: [
          { title: 'Cấu trúc hàm', items: ['Từ khóa def', 'Tên hàm + tham số ()', 'Thân hàm thụt lề', 'return (nếu có trả về)'] },
          { title: 'Lợi ích', items: ['Tái sử dụng mã', 'Dễ đọc, dễ sửa lỗi', 'Chia nhỏ bài toán lớn'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.diagramBinary,
        caption: 'Hàm nhận đầu vào, xử lí bên trong và trả kết quả về chương trình chính.',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Hàm kiểm tra số nguyên tố',
          description: 'Viết hàm la_so_nguyen_to(n) một lần, sau đó tái sử dụng ở nhiều nơi trong chương trình.',
        },
      ],
      takeaways: [
        'Hàm chỉ thực sự chạy khi được gọi tên trong chương trình.',
      ],
      selfCheck: [
        {
          question: 'Từ khóa nào được dùng để bắt đầu định nghĩa một hàm trong Python?',
          options: ['func', 'function', 'def', 'define'],
          correctIndex: 2,
          explanation: 'Python sử dụng từ khóa `def` (define) để khai báo hàm.',
        },
      ],
    },
  },
  {
    id: 'bai-27',
    number: 27,
    topicId: 'chu-de-5',
    title: 'Bài 27: Tham số của hàm',
    durationMinutes: 45,
    shortDesc: 'Phân biệt tham số (parameter) và đối số (argument), truyền nhiều tham số và giá trị trả về của hàm.',
    summary: {
      objectives: [
        'Phân biệt được tham số hình thức (trong định nghĩa hàm) và đối số thực sự (khi gọi hàm).',
        'Truyền đúng số lượng và thứ tự đối số khi gọi hàm.',
        'Biết viết hàm nhận tham số là số, xâu hoặc danh sách.',
      ],
      coreKnowledge: [
        {
          heading: '1. Tham số và đối số',
          points: [
            'Tham số (Parameter): Biến liệt kê trong ngoặc đơn ở dòng def khi định nghĩa hàm.',
            'Đối số (Argument): Giá trị cụ thể truyền vào hàm khi gọi hàm.',
            'Số lượng và thứ tự đối số khi gọi phải tương ứng với tham số (trừ trường hợp có giá trị mặc định).',
          ],
          codeExample: 'def chao_hoc_sinh(ten, lop):\n    print("Xin chào", ten, "lớp", lop)\n\nchao_hoc_sinh("Kỳ Anh", "10A1")',
        },
      ],
      keyConcepts: [
        { term: 'Tham số (Parameter)', definition: 'Biến đại diện được khai báo trong phần đầu của định nghĩa hàm.' },
        { term: 'Đối số (Argument)', definition: 'Giá trị thực tế được truyền cho tham số tại thời điểm gọi hàm.' },
      ],
      mindMap: {
        center: 'Bài 27: Tham số của hàm',
        branches: [
          { title: 'Tham số vs Đối số', items: ['Tham số: khi định nghĩa def', 'Đối số: khi gọi hàm'] },
          { title: 'Cách truyền', items: ['Đúng số lượng & thứ tự', 'Có thể truyền biến, biểu thức hoặc hằng'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Đối số truyền từ lời gọi hàm khớp theo vị trí vào các tham số của hàm.',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Hàm tính điểm trung bình có trọng số',
          description: 'def tinh_diem(tx, gk, ck): return tx*0.2 + gk*0.3 + ck*0.5 giúp tính điểm chuẩn xác cho từng học sinh.',
        },
      ],
      takeaways: [
        'Truyền thiếu hoặc thừa đối số so với định nghĩa sẽ gây lỗi TypeError.',
      ],
      selfCheck: [
        {
          question: 'Cho `def tong(a, b): return a + b`. Khi gọi `tong(4, 7)`, các giá trị 4 và 7 được gọi là gì?',
          options: ['Biến toàn cục', 'Đối số (Argument)', 'Từ khóa', 'Kiểu trả về'],
          correctIndex: 1,
          explanation: 'Giá trị thực tế 4 và 7 truyền vào lúc gọi hàm là đối số; còn a, b trong def là tham số.',
        },
      ],
    },
  },
  {
    id: 'bai-28',
    number: 28,
    topicId: 'chu-de-5',
    title: 'Bài 28: Phạm vi của biến',
    durationMinutes: 45,
    shortDesc: 'Phân biệt biến cục bộ (local) bên trong hàm và biến toàn cục (global) ngoài hàm, từ khóa global.',
    summary: {
      objectives: [
        'Phân biệt được biến cục bộ (khai báo trong hàm) và biến toàn cục (khai báo ngoài hàm).',
        'Hiểu được phạm vi ảnh hưởng và thời gian tồn tại của hai loại biến.',
        'Biết cách sử dụng từ khóa global khi cần thay đổi biến toàn cục bên trong hàm.',
      ],
      coreKnowledge: [
        {
          heading: '1. Biến cục bộ vs Biến toàn cục',
          points: [
            'Biến cục bộ (Local): Tạo bên trong hàm (bao gồm tham số), chỉ dùng được trong hàm đó.',
            'Biến toàn cục (Global): Tạo bên ngoài mọi hàm, có thể đọc ở bất kì đâu trong chương trình.',
            'Nếu bên trong hàm gán giá trị cho một biến trùng tên biến toàn cục mà không khai báo global, Python sẽ tạo một biến cục bộ mới cùng tên.',
          ],
          codeExample: 'x = 10          # Biến toàn cục\ndef thu_nghiem():\n    y = 5       # Biến cục bộ\n    print(x + y)\nthu_nghiem()',
        },
      ],
      keyConcepts: [
        { term: 'Biến cục bộ (Local)', definition: 'Biến được khai báo bên trong hàm và chỉ có hiệu lực trong phạm vi hàm đó.' },
        { term: 'Biến toàn cục (Global)', definition: 'Biến khai báo ở phạm vi ngoài cùng chương trình, truy cập được từ nhiều nơi.' },
        { term: 'Từ khóa global', definition: 'Khai báo bên trong hàm để báo cho Python sửa trực tiếp biến toàn cục.' },
      ],
      mindMap: {
        center: 'Bài 28: Phạm vi của biến',
        branches: [
          { title: 'Biến cục bộ', items: ['Khai báo trong hàm', 'Không truy cập được từ ngoài hàm'] },
          { title: 'Biến toàn cục', items: ['Khai báo ngoài hàm', 'Đọc được trong hàm', 'Dùng global để sửa đổi'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.diagramBinary,
        caption: 'Vùng phạm vi (Scope) tách biệt giữa biến toàn cục và không gian riêng của từng hàm.',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Tránh xung đột tên biến trong dự án nhóm',
          description: 'Mỗi thành viên viết một hàm với biến cục bộ i, j, temp riêng sẽ không làm hỏng dữ liệu của hàm khác.',
        },
      ],
      takeaways: [
        'Hạn chế lạm dụng biến toàn cục; ưu tiên truyền tham số và nhận kết quả qua return để mã sạch và ít lỗi.',
      ],
      selfCheck: [
        {
          question: 'Điều gì xảy ra nếu ta truy cập một biến cục bộ (khai báo bên trong hàm) ở bên ngoài hàm đó?',
          options: ['In ra giá trị 0', 'Gây lỗi NameError vì biến không tồn tại ngoài hàm', 'Tự động trở thành biến toàn cục', 'In ra None'],
          correctIndex: 1,
          explanation: 'Biến cục bộ chỉ tồn tại trong thời gian hàm thực thi và bên trong phạm vi hàm đó.',
        },
      ],
    },
  },
  {
    id: 'bai-29',
    number: 29,
    topicId: 'chu-de-5',
    title: 'Bài 29: Nhận biết lỗi chương trình',
    durationMinutes: 45,
    shortDesc: 'Phân loại 3 nhóm lỗi thường gặp trong lập trình Python: lỗi cú pháp (SyntaxError), lỗi ngoại lệ khi chạy (Runtime) và lỗi lôgic.',
    summary: {
      objectives: [
        'Phân loại được 3 loại lỗi cơ bản: Lỗi cú pháp (Syntax), Lỗi thực thi/ngoại lệ (Runtime/Exception) và Lỗi lôgic (Logic).',
        'Đọc hiểu được các thông báo lỗi phổ biến của Python: SyntaxError, NameError, TypeError, IndexError, ZeroDivisionError.',
        'Phát hiện được lỗi trong đoạn chương trình mẫu.',
      ],
      coreKnowledge: [
        {
          heading: '1. Ba nhóm lỗi chương trình',
          points: [
            'Lỗi cú pháp (SyntaxError): Viết sai quy tắc ngữ pháp Python (thiếu dấu hai chấm, thiếu ngoặc, sai thụt lề IndentationError). Chương trình không thể bắt đầu chạy.',
            'Lỗi ngoại lệ khi chạy (Runtime Error): Chương trình đúng cú pháp nhưng gặp tình huống bất hợp lệ lúc chạy: chia cho 0 (ZeroDivisionError), truy cập sai chỉ số (IndexError), sai kiểu (TypeError), sai tên biến (NameError).',
            'Lỗi lôgic (Logic Error): Chương trình chạy hết không báo lỗi nhưng cho kết quả sai do thuật toán hoặc công thức sai.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'SyntaxError', definition: 'Lỗi sai quy tắc viết mã nguồn Python.' },
        { term: 'Runtime Error (Ngoại lệ)', definition: 'Lỗi phát sinh trong lúc chương trình đang chạy (VD: ZeroDivisionError, IndexError).' },
        { term: 'Logic Error', definition: 'Lỗi về tư duy thuật toán làm kết quả đầu ra sai dù chương trình chạy bình thường.' },
      ],
      mindMap: {
        center: 'Bài 29: Nhận biết lỗi chương trình',
        branches: [
          { title: 'Lỗi cú pháp', items: ['SyntaxError', 'IndentationError', 'Phát hiện trước khi chạy'] },
          { title: 'Lỗi khi chạy (Runtime)', items: ['ZeroDivisionError', 'IndexError / ValueError', 'NameError / TypeError'] },
          { title: 'Lỗi lôgic', items: ['Không báo lỗi đỏ', 'Kết quả sai yêu cầu', 'Khó phát hiện nhất'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.diagramBinary,
        caption: 'Phân tầng thời điểm phát hiện lỗi: Biên dịch cú pháp → Chạy chương trình → Kiểm tra kết quả.',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Lỗi tính trung bình cộng thiếu ngoặc',
          description: 'Viết `tb = a + b / 2` thay vì `(a + b) / 2` — Python chạy không báo lỗi nhưng ra đáp án sai. Đây là lỗi lôgic.',
        },
      ],
      takeaways: [
        'Lỗi lôgic là lỗi khó phát hiện nhất vì máy tính không báo dòng đỏ; cần bộ dữ liệu kiểm thử để phát hiện.',
      ],
      selfCheck: [
        {
          question: 'Khi chạy lệnh `print(10 / 0)`, Python sẽ báo loại lỗi nào?',
          options: ['SyntaxError', 'IndexError', 'ZeroDivisionError', 'IndentationError'],
          correctIndex: 2,
          explanation: 'Phép chia cho số 0 phát sinh lỗi ngoại lệ ZeroDivisionError trong lúc chạy.',
        },
      ],
    },
  },
  {
    id: 'bai-30',
    number: 30,
    topicId: 'chu-de-5',
    title: 'Bài 30: Kiểm thử và gỡ lỗi chương trình',
    durationMinutes: 45,
    shortDesc: 'Thiết kế bộ dữ liệu kiểm thử (test case), truy vết biến bằng lệnh print hoặc công cụ Debug để tìm và sửa lỗi.',
    summary: {
      objectives: [
        'Hiểu được mục đích của kiểm thử (testing) và gỡ lỗi (debugging).',
        'Biết cách thiết kế các bộ dữ liệu kiểm thử (bình thường, trường hợp biên, đặc biệt).',
        'Thực hành kĩ thuật truy vết giá trị biến bằng print() hoặc công cụ Debugger (breakpoint, step over).',
      ],
      coreKnowledge: [
        {
          heading: '1. Thiết kế ca kiểm thử (Test case)',
          points: [
            'Mỗi ca kiểm thử gồm: Dữ liệu đầu vào (Input) và Kết quả mong đợi (Expected Output).',
            'Cần thử cả trường hợp thông thường lẫn trường hợp biên (số 0, số âm, danh sách rỗng, 1 phần tử).',
          ],
        },
        {
          heading: '2. Kĩ thuật gỡ lỗi (Debug)',
          points: [
            'Đọc kĩ thông báo lỗi (Traceback) để xác định số dòng và nguyên nhân.',
            'Chèn lệnh print() tạm thời tại các bước trung gian để theo dõi giá trị biến.',
            'Sử dụng điểm dừng (Breakpoint) và chạy từng bước (Step) trong trình soạn thảo.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Kiểm thử (Testing)', definition: 'Chạy chương trình với các bộ dữ liệu mẫu để phát hiện sai sót.' },
        { term: 'Gỡ lỗi (Debugging)', definition: 'Quá trình tìm nguyên nhân gốc rễ gây sai lệch và sửa chữa mã nguồn.' },
        { term: 'Điểm dừng (Breakpoint)', definition: 'Vị trí đánh dấu tạm dừng chương trình khi gỡ lỗi để quan sát trạng thái biến.' },
      ],
      mindMap: {
        center: 'Bài 30: Kiểm thử & Gỡ lỗi',
        branches: [
          { title: 'Kiểm thử (Testing)', items: ['Dữ liệu thông thường', 'Dữ liệu biên (0, rỗng)', 'Đối chiếu kết quả mong đợi'] },
          { title: 'Gỡ lỗi (Debugging)', items: ['Đọc Traceback', 'Truy vết bằng print()', 'Chạy từng bước (Breakpoint)'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Quy trình viết mã → kiểm thử ca biên → gỡ lỗi từng bước.',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Kiểm thử hàm giải phương trình bậc nhất ax + b = 0',
          description: 'Cần kiểm thử đủ 3 bộ test: a != 0 (có 1 nghiệm), a = 0 và b = 0 (vô số nghiệm), a = 0 và b != 0 (vô nghiệm).',
        },
      ],
      takeaways: [
        'Một chương trình chỉ chạy đúng trên 1 ví dụ chưa chắc đã đúng với mọi dữ liệu đầu vào.',
      ],
      selfCheck: [
        {
          question: 'Khi kiểm thử chương trình tìm số lớn nhất trong một danh sách, bộ dữ liệu nào sau đây là trường hợp biên cần kiểm tra?',
          options: ['Danh sách có 5 số dương ngẫu nhiên', 'Danh sách chỉ có 1 phần tử hoặc toàn số âm', 'Danh sách gồm 3 số 1, 2, 3', 'Không cần kiểm tra trường hợp đặc biệt'],
          correctIndex: 1,
          explanation: 'Kiểm thử trường hợp biên (1 phần tử, toàn số âm) giúp phát hiện lỗi khởi tạo max = 0 sai lầm.',
        },
      ],
    },
  },
  {
    id: 'bai-31',
    number: 31,
    topicId: 'chu-de-5',
    title: 'Bài 31: Thực hành viết chương trình đơn giản',
    durationMinutes: 45,
    shortDesc: 'Vận dụng tổng hợp biến, rẽ nhánh, vòng lặp, danh sách, xâu và hàm để giải quyết các bài toán thực tế hoàn chỉnh.',
    summary: {
      objectives: [
        'Phân tích bài toán thực tế thành các bước thuật toán rõ ràng.',
        'Viết hoàn chỉnh chương trình Python có sử dụng hàm, vòng lặp, danh sách hoặc xâu kí tự.',
        'Tự kiểm thử và sửa lỗi để chương trình chạy chính xác.',
      ],
      coreKnowledge: [
        {
          heading: '1. Quy trình giải bài toán trên máy tính',
          points: [
            'Bước 1: Xác định bài toán (Input, Output).',
            'Bước 2: Thiết kế thuật toán và phân chia các hàm cần thiết.',
            'Bước 3: Viết chương trình Python sạch đẹp, có chú thích.',
            'Bước 4: Chạy thử với nhiều bộ dữ liệu và hoàn thiện.',
          ],
          codeExample: 'def thong_ke_diem(ds):\n    tb = sum(ds) / len(ds)\n    cao_nhat = max(ds)\n    return tb, cao_nhat\n\ndiem_lop = [8.0, 9.5, 7.0, 8.5, 9.0]\ntb, m = thong_ke_diem(diem_lop)\nprint(f"Điểm TB: {tb:.2f}, Cao nhất: {m}")',
        },
      ],
      keyConcepts: [
        { term: 'Phân rã bài toán', definition: 'Chia bài toán phức tạp thành các hàm nhỏ độc lập để dễ cài đặt và kiểm thử.' },
      ],
      mindMap: {
        center: 'Bài 31: Thực hành lập trình',
        branches: [
          { title: '4 bước thực hiện', items: ['Xác định Input/Output', 'Thiết kế thuật toán', 'Viết hàm & mã Python', 'Kiểm thử & Sửa lỗi'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Hoàn thiện bài toán thống kê và xử lí dữ liệu bằng ngôn ngữ Python.',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Chương trình quản lí điểm kiểm tra môn Tin học',
          description: 'Nhập danh sách điểm, lọc học sinh đạt điểm >= 8.0, tính trung bình cả nhóm và in bảng tổng hợp.',
        },
      ],
      takeaways: [
        'Luôn xác định rõ Input và Output trước khi bắt đầu gõ dòng code đầu tiên.',
      ],
      selfCheck: [
        {
          question: 'Trong quy trình giải bài toán bằng lập trình, bước đầu tiên cần làm là gì?',
          options: ['Mở phần mềm gõ code ngay', 'Xác định bài toán (Input và Output)', 'Tạo màu sắc cho giao diện', 'Đăng tải lên Internet'],
          correctIndex: 1,
          explanation: 'Xác định đúng dữ liệu đầu vào (Input) và kết quả cần đạt (Output) là bước nền tảng đầu tiên.',
        },
      ],
    },
  },
  {
    id: 'bai-32',
    number: 32,
    topicId: 'chu-de-5',
    title: 'Bài 32: Ôn tập lập trình Python',
    durationMinutes: 45,
    shortDesc: 'Hệ thống hóa toàn bộ kiến thức lập trình Python lớp 10: kiểu dữ liệu, cấu trúc điều khiển, list, string, hàm và gỡ lỗi.',
    summary: {
      objectives: [
        'Hệ thống hóa các cấu trúc lập trình cốt lõi của Python trong chương trình Tin học 10.',
        'Vận dụng linh hoạt rẽ nhánh, vòng lặp, danh sách, xâu và hàm trong các bài tập tổng hợp.',
        'Nhận diện nhanh các lỗi cú pháp và lỗi lôgic trong đoạn mã cho trước.',
      ],
      coreKnowledge: [
        {
          heading: '1. Bảng tổng hợp kiến thức Python cốt lõi',
          points: [
            'Vào/Ra & Kiểu dữ liệu: input(), print(), int, float, str, bool.',
            'Cấu trúc điều khiển: if-elif-else; vòng lặp for (biết trước số lần) và while (theo điều kiện).',
            'Kiểu dữ liệu có cấu trúc: list (thay đổi được, append/remove) và str (bất biến, split/join/find).',
            'Chương trình con: def, tham số, return, biến cục bộ & toàn cục.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Mutable vs Immutable', definition: 'List có thể thay đổi trực tiếp phần tử (mutable), còn String thì không (immutable).' },
      ],
      mindMap: {
        center: 'Bài 32: Ôn tập Python toàn diện',
        branches: [
          { title: 'Cơ bản', items: ['Biến, gán, //, %, **', 'input() & ép kiểu'] },
          { title: 'Điều khiển', items: ['if - elif - else', 'for range() & while'] },
          { title: 'Cấu trúc & Hàm', items: ['List & String', 'Hàm def & Phạm vi biến', 'Kiểm thử & Gỡ lỗi'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Bản đồ kiến thức lập trình Python Tin học 10 – Kết nối tri thức với cuộc sống.',
        diagramType: 'python',
      },
      realWorldExamples: [
        {
          title: 'Ứng dụng chuẩn hóa tên và tạo email học sinh',
          description: 'Từ "  nguyễn   Kỳ   Anh ", dùng split(), chuẩn hóa chữ hoa và nối tạo mã tài khoản học sinh.',
        },
      ],
      takeaways: [
        'Nắm chắc 4 trụ cột: Điều kiện – Vòng lặp – Danh sách/Xâu – Hàm.',
      ],
      selfCheck: [
        {
          question: 'Kiểu dữ liệu nào sau đây cho phép thêm, sửa, xóa phần tử trực tiếp?',
          options: ['int', 'str', 'list', 'float'],
          correctIndex: 2,
          explanation: 'Kiểu list là kiểu dữ liệu có thể thay đổi (mutable) hỗ trợ append, insert, remove.',
        },
      ],
    },
  },
  {
    id: 'bai-33',
    number: 33,
    topicId: 'chu-de-6',
    title: 'Bài 33: Nghề thiết kế đồ họa máy tính',
    durationMinutes: 45,
    shortDesc: 'Tìm hiểu công việc, yêu cầu năng lực, công cụ và cơ hội nghề nghiệp của ngành Thiết kế đồ họa máy tính (Graphic Design).',
    summary: {
      objectives: [
        'Nêu được đặc điểm công việc và các lĩnh vực của nghề thiết kế đồ họa máy tính.',
        'Biết được những kiến thức, kĩ năng và phẩm chất cần thiết để theo đuổi nghề này.',
        'Nhận biết được nhu cầu nhân lực và lộ trình học tập liên quan.',
      ],
      coreKnowledge: [
        {
          heading: '1. Đặc trưng nghề thiết kế đồ họa máy tính',
          points: [
            'Sử dụng phần mềm đồ họa (Inkscape, Photoshop, Illustrator, Figma, Blender...) để truyền tải thông điệp qua hình ảnh, màu sắc và chữ viết.',
            'Lĩnh vực ứng dụng: Thiết kế nhận diện thương hiệu (logo), truyền thông quảng cáo, giao diện web/ứng dụng (UI/UX), hoạt hình và trò chơi điện tử.',
          ],
        },
        {
          heading: '2. Yêu cầu đối với người làm nghề',
          points: [
            'Tư duy thẩm mĩ, óc sáng tạo, am hiểu bố cục và màu sắc.',
            'Thành thạo công cụ thiết kế số, kĩ năng giao tiếp nắm bắt yêu cầu khách hàng và tinh thần tôn trọng bản quyền.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Thiết kế đồ họa (Graphic Design)', definition: 'Nghệ thuật kết hợp hình ảnh, kiểu chữ và màu sắc bằng công cụ số để truyền đạt thông tin.' },
        { term: 'Thiết kế UI/UX', definition: 'Thiết kế giao diện (UI) và trải nghiệm người dùng (UX) cho website và ứng dụng di động.' },
      ],
      mindMap: {
        center: 'Bài 33: Nghề Thiết kế đồ họa',
        branches: [
          { title: 'Sản phẩm & Lĩnh vực', items: ['Logo & Thương hiệu', 'Poster, ấn phẩm', 'Giao diện Web/App (UI/UX)', 'Đồ họa 3D & Game'] },
          { title: 'Yêu cầu năng lực', items: ['Thẩm mĩ & Sáng tạo', 'Thành thạo phần mềm đồ họa', 'Kĩ năng làm việc nhóm'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.schoolLogo,
        caption: 'Ứng dụng công cụ đồ họa số vào thiết kế nhận diện thương hiệu và truyền thông hiện đại.',
        diagramType: 'career',
      },
      realWorldExamples: [
        {
          title: 'Nhà thiết kế giao diện ứng dụng học tập',
          description: 'Thiết kế hệ thống biểu tượng, bảng màu thân thiện mắt và bố cục bài học rõ ràng cho các nền tảng EdTech.',
        },
      ],
      takeaways: [
        'Thiết kế đồ họa kết hợp hài hòa giữa nghệ thuật thị giác và công nghệ phần mềm.',
      ],
      selfCheck: [
        {
          question: 'Kĩ năng nào sau đây KHÔNG phải là yêu cầu cốt lõi của nghề thiết kế đồ họa máy tính?',
          options: [
            'Cảm thụ màu sắc, bố cục và tư duy thẩm mĩ',
            'Sử dụng thành thạo phần mềm đồ họa 2D/3D',
            'Sửa chữa phần cứng mạch điện cao thế',
            'Giao tiếp, lắng nghe yêu cầu và sáng tạo',
          ],
          correctIndex: 2,
          explanation: 'Sửa chữa mạch điện cao thế thuộc ngành kĩ thuật điện, không phải thiết kế đồ họa máy tính.',
        },
      ],
    },
  },
  {
    id: 'bai-34',
    number: 34,
    topicId: 'chu-de-6',
    title: 'Bài 34: Nghề phát triển phần mềm',
    durationMinutes: 45,
    shortDesc: 'Quy trình phát triển phần mềm, các vị trí nghề nghiệp (lập trình viên, kiểm thử viên, quản lí dự án) và lộ trình học tập.',
    summary: {
      objectives: [
        'Trình bày được các bước chính trong quy trình phát triển một sản phẩm phần mềm.',
        'Phân biệt được vai trò của các vị trí nghề nghiệp trong đội ngũ phát triển phần mềm.',
        'Xác định được các phẩm chất và kiến thức cần chuẩn bị nếu muốn theo đuổi ngành Công nghệ thông tin.',
      ],
      coreKnowledge: [
        {
          heading: '1. Các bước phát triển phần mềm',
          points: [
            'Khảo sát & phân tích yêu cầu → Thiết kế hệ thống → Lập trình (viết mã) → Kiểm thử (Testing) → Triển khai & Bảo trì.',
          ],
        },
        {
          heading: '2. Các vị trí nghề nghiệp phổ biến',
          points: [
            'Phân tích nghiệp vụ (BA) & Thiết kế hệ thống.',
            'Lập trình viên (Developer/Software Engineer): Frontend, Backend, Mobile, AI.',
            'Kiểm thử phần mềm (Tester / QA): Tìm lỗi, đảm bảo chất lượng trước khi phát hành.',
            'Quản lí dự án (PM): Điều phối tiến độ và nguồn lực nhóm.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Lập trình viên (Developer)', definition: 'Người thiết kế, viết mã nguồn và tối ưu hóa phần mềm theo yêu cầu kĩ thuật.' },
        { term: 'Kiểm thử viên (Tester / QA)', definition: 'Người xây dựng kịch bản kiểm tra và phát hiện lỗi để đảm bảo chất lượng phần mềm.' },
        { term: 'Bảo trì phần mềm', definition: 'Hoạt động cập nhật, vá lỗi và nâng cấp tính năng sau khi phần mềm đi vào sử dụng.' },
      ],
      mindMap: {
        center: 'Bài 34: Nghề Phát triển phần mềm',
        branches: [
          { title: 'Quy trình sản xuất', items: ['Phân tích yêu cầu', 'Thiết kế', 'Lập trình', 'Kiểm thử & Bảo trì'] },
          { title: 'Các vị trí công việc', items: ['Developer (Web/App/AI)', 'Tester / QA', 'BA & Quản lí dự án (PM)'] },
          { title: 'Chuẩn bị từ THPT', items: ['Tư duy thuật toán', 'Toán & Tiếng Anh', 'Tinh thần tự học'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Hợp tác đội ngũ phát triển phần mềm từ phân tích, lập trình đến kiểm thử chất lượng.',
        diagramType: 'career',
      },
      realWorldExamples: [
        {
          title: 'Xây dựng website học tập SMART LEARNING',
          description: 'Cần phối hợp người phân tích yêu cầu giáo dục, lập trình viên giao diện & máy chủ AI, cùng kiểm thử viên kiểm tra mọi tính năng.',
        },
      ],
      takeaways: [
        'Phát triển phần mềm là làm việc nhóm; bên cạnh giỏi lập trình cần có ngoại ngữ, giao tiếp và kỉ luật.',
      ],
      selfCheck: [
        {
          question: 'Vị trí nào chịu trách nhiệm chạy thử, phát hiện sai sót và đảm bảo phần mềm đáp ứng đúng yêu cầu trước khi bàn giao?',
          options: ['Nhân viên kế toán', 'Kiểm thử viên (Tester / QA)', 'Thiết kế nội thất', 'Kĩ thuật viên phần cứng'],
          correctIndex: 1,
          explanation: 'Kiểm thử viên (Tester / QA) chuyên trách kiểm tra, phát hiện lỗi và đánh giá chất lượng phần mềm.',
        },
      ],
    },
  },
];
