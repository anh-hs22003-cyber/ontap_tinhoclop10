import type { Lesson } from '../types/learning';
import { MEDIA_ASSETS } from './mediaAssets';

export const LESSONS_PART_1: Lesson[] = [
  {
    id: 'bai-1',
    number: 1,
    topicId: 'chu-de-1',
    title: 'Bài 1: Thông tin và xử lí thông tin',
    durationMinutes: 45,
    shortDesc: 'Phân biệt thông tin và dữ liệu, đơn vị đo lượng dữ liệu (Bit, Byte, KB, MB, GB, TB) và quy trình xử lí thông tin.',
    summary: {
      objectives: [
        'Phân biệt được thông tin và dữ liệu trong các tình huống thực tế.',
        'Trình bày được các bước của quá trình xử lí thông tin trong máy tính.',
        'Nhận biết và quy đổi được các đơn vị lưu trữ dữ liệu: bit, byte, KB, MB, GB, TB, PB.',
      ],
      coreKnowledge: [
        {
          heading: '1. Thông tin và dữ liệu',
          points: [
            'Thông tin là những hiểu biết có được về một sự vật, hiện tượng sau khi tiếp nhận, xử lí dữ liệu.',
            'Dữ liệu là thông tin đã được đưa vào máy tính hoặc vật mang tin dưới dạng các con số, văn bản, hình ảnh, âm thanh.',
            'Một thông tin có thể được thể hiện bằng nhiều loại dữ liệu khác nhau; ngược lại cùng một dữ liệu có thể mang lại thông tin khác nhau tùy người tiếp nhận.',
          ],
        },
        {
          heading: '2. Xử lí thông tin',
          points: [
            'Quá trình xử lí thông tin gồm 4 hoạt động chính: Tiếp nhận dữ liệu → Xử lí dữ liệu → Lưu trữ dữ liệu → Truyền/Xuất thông tin.',
            'Máy tính xử lí thông tin theo chương trình và làm việc với dữ liệu số hóa (dãy bit).',
          ],
        },
        {
          heading: '3. Đơn vị đo lượng dữ liệu',
          points: [
            'Bit (b) là đơn vị nhỏ nhất, biểu diễn một trong hai trạng thái 0 hoặc 1.',
            '1 Byte (B) = 8 bit; 1 KB = 1024 B (2^10 B); 1 MB = 1024 KB; 1 GB = 1024 MB; 1 TB = 1024 GB.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Thông tin (Information)', definition: 'Ý nghĩa rút ra được từ dữ liệu giúp con người ra quyết định.' },
        { term: 'Dữ liệu (Data)', definition: 'Các kí hiệu, con số, văn bản, âm thanh, hình ảnh biểu diễn thông tin trên vật mang tin.' },
        { term: 'Bit', definition: 'Đơn vị nhỏ nhất để đo lượng dữ liệu, nhận giá trị 0 hoặc 1.' },
        { term: 'Byte', definition: 'Đơn vị dữ liệu gồm 8 bit, thường dùng để biểu diễn một kí tự cơ bản.' },
      ],
      mindMap: {
        center: 'Bài 1: Thông tin & Xử lí thông tin',
        branches: [
          { title: 'Thông tin vs Dữ liệu', items: ['Thông tin: hiểu biết, ý nghĩa', 'Dữ liệu: dạng lưu trữ, xử lí'] },
          { title: 'Quy trình xử lí', items: ['Tiếp nhận (Input)', 'Xử lí (CPU)', 'Lưu trữ (RAM/Ổ cứng)', 'Truyền/Xuất (Output)'] },
          { title: 'Đơn vị dữ liệu', items: ['Bit (nhỏ nhất)', '1 Byte = 8 bit', 'KB → MB → GB → TB (×1024)'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.diagramBinary,
        caption: 'Minh họa luồng tiếp nhận dữ liệu, xử lí nhị phân và lưu trữ trong hệ thống máy tính.',
        diagramType: 'binary',
      },
      realWorldExamples: [
        {
          title: 'Bảng điểm điện tử của học sinh',
          description: 'Các con số 8.5, 9.0, 9.5 trên hệ thống là dữ liệu; nhận xét "Kỳ Anh đạt danh hiệu Học sinh Giỏi môn Tin học" là thông tin rút ra sau xử lí.',
        },
        {
          title: 'Đo dung lượng tệp ảnh và thẻ nhớ',
          description: 'Một ảnh chụp có dung lượng 4 MB tương đương khoảng 4 × 1024 = 4096 KB. Thẻ nhớ 32 GB có thể lưu khoảng 8000 ảnh 4 MB.',
        },
      ],
      takeaways: [
        'Dữ liệu là đầu vào của quá trình xử lí; thông tin là kết quả có ý nghĩa phục vụ ra quyết định.',
        'Các đơn vị đo dữ liệu liền kề hơn kém nhau 1024 lần (từ Byte đến KB, MB, GB, TB).',
      ],
      selfCheck: [
        {
          question: '1 MB bằng bao nhiêu KB theo chuẩn nhị phân trong SGK Tin học 10?',
          options: ['1000 KB', '1024 KB', '512 KB', '2048 KB'],
          correctIndex: 1,
          explanation: 'Theo bội số nhị phân (2^10), 1 MB = 1024 KB.',
        },
        {
          question: 'Đơn vị nhỏ nhất dùng để đo lượng dữ liệu trong máy tính là gì?',
          options: ['Byte', 'Kilobyte', 'Bit', 'Megabyte'],
          correctIndex: 2,
          explanation: 'Bit là đơn vị đo dữ liệu nhỏ nhất, chỉ nhận một trong hai trạng thái 0 hoặc 1.',
        },
      ],
    },
  },
  {
    id: 'bai-2',
    number: 2,
    topicId: 'chu-de-1',
    title: 'Bài 2: Vai trò của thiết bị thông minh và tin học đối với xã hội',
    durationMinutes: 45,
    shortDesc: 'Nhận biết thiết bị thông minh, tác động của tin học và cuộc cách mạng công nghiệp 4.0 tới xã hội tri thức.',
    summary: {
      objectives: [
        'Nhận biết được thế nào là thiết bị thông minh và các thành phần đặc trưng của nó.',
        'Đánh giá được vai trò của thiết bị thông minh và tin học trong đời sống, giáo dục, y tế, sản xuất.',
        'Nêu được những thành tựu nổi bật của tin học và Internet vạn vật (IoT), Trí tuệ nhân tạo (AI).',
      ],
      coreKnowledge: [
        {
          heading: '1. Thiết bị thông minh',
          points: [
            'Thiết bị thông minh là thiết bị điện tử có thể hoạt động tự chủ ở mức độ nhất định nhờ phần mềm điều khiển và cảm biến.',
            'Có khả năng kết nối mạng, tương tác với người dùng và thu thập dữ liệu môi trường (ví dụ: điện thoại thông minh, đồng hồ thông minh, robot hút bụi).',
          ],
        },
        {
          heading: '2. Vai trò của tin học đối với xã hội',
          points: [
            'Thúc đẩy xã hội tri thức, kinh tế số và chính phủ điện tử.',
            'Hỗ trợ tự động hóa sản xuất, chẩn đoán y tế, học tập trực tuyến (E-learning) mọi lúc mọi nơi.',
            'Thúc đẩy các công nghệ mũi nhọn: IoT (Internet vạn vật), Điện toán đám mây, Dữ liệu lớn (Big Data) và Trí tuệ nhân tạo (AI).',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Thiết bị thông minh', definition: 'Thiết bị có bộ xử lí, cảm biến, kết nối mạng và khả năng xử lí tự chủ theo phần mềm.' },
        { term: 'IoT (Internet vạn vật)', definition: 'Mạng lưới các thiết bị vật lí gắn cảm biến kết nối và trao đổi dữ liệu qua Internet.' },
        { term: 'Xã hội tri thức', definition: 'Xã hội trong đó tri thức và công nghệ thông tin đóng vai trò quyết định sự phát triển.' },
      ],
      mindMap: {
        center: 'Bài 2: Thiết bị thông minh & Tin học',
        branches: [
          { title: 'Đặc trưng thiết bị thông minh', items: ['Xử lí tự chủ', 'Có cảm biến', 'Kết nối mạng', 'Tương tác người dùng'] },
          { title: 'Đóng góp xã hội', items: ['Giáo dục số', 'Y tế thông minh', 'Kinh tế số & Tự động hóa'] },
          { title: 'Công nghệ 4.0', items: ['Trí tuệ nhân tạo (AI)', 'IoT & Dữ liệu lớn', 'Điện toán đám mây'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Hệ sinh thái học tập thông minh và kết nối thiết bị số trong trường học hiện đại.',
        diagramType: 'general',
      },
      realWorldExamples: [
        {
          title: 'Đồng hồ thông minh theo dõi sức khỏe',
          description: 'Cảm biến đo nhịp tim, đếm bước chân, tự động gửi cảnh báo khi phát hiện bất thường và đồng bộ dữ liệu lên điện thoại.',
        },
        {
          title: 'Nhà thông minh (Smart Home)',
          description: 'Hệ thống đèn và điều hòa tự điều chỉnh dựa vào cảm biến nhiệt độ, ánh sáng và thói quen sinh hoạt.',
        },
      ],
      takeaways: [
        'Không phải mọi thiết bị điện tử đều là thiết bị thông minh; thiết bị thông minh phải có khả năng tự xử lí, kết nối và thích ứng linh hoạt.',
        'Tin học là động lực then chốt hình thành nền kinh tế tri thức và chuyển đổi số.',
      ],
      selfCheck: [
        {
          question: 'Thiết bị nào sau đây là thiết bị thông minh?',
          options: ['Bóng đèn sợi đốt công tắc cơ', 'Máy tính bỏ túi đơn giản', 'Điện thoại thông minh (Smartphone)', 'Quạt điện cơ truyền thống'],
          correctIndex: 2,
          explanation: 'Smartphone có bộ xử lí, hệ điều hành, cảm biến, kết nối Internet và khả năng cài đặt ứng dụng tự chủ.',
        },
        {
          question: 'Công nghệ kết nối hàng tỉ thiết bị cảm biến để thu thập và trao đổi dữ liệu qua mạng được gọi là gì?',
          options: ['HTML', 'IoT (Internet of Things)', 'BIOS', 'USB'],
          correctIndex: 1,
          explanation: 'IoT (Internet vạn vật) kết nối các thiết bị vật lí có cảm biến để trao đổi dữ liệu qua mạng.',
        },
      ],
    },
  },
  {
    id: 'bai-3',
    number: 3,
    topicId: 'chu-de-1',
    title: 'Bài 3: Một số kiểu dữ liệu và dữ liệu văn bản',
    durationMinutes: 45,
    shortDesc: 'Các kiểu dữ liệu cơ bản trong máy tính và cách mã hóa văn bản theo bảng mã ASCII, Unicode.',
    summary: {
      objectives: [
        'Biết được các kiểu dữ liệu thường gặp trong tin học: số, văn bản, lôgic, hình ảnh, âm thanh.',
        'Hiểu cách máy tính mã hóa dữ liệu văn bản thành dãy bit.',
        'Phân biệt được bảng mã ASCII và bảng mã Unicode (UTF-8).',
      ],
      coreKnowledge: [
        {
          heading: '1. Một số kiểu dữ liệu cơ bản',
          points: [
            'Dữ liệu số (số nguyên, số thực) dùng để tính toán.',
            'Dữ liệu văn bản (kí tự, xâu kí tự) dùng để biểu diễn chữ viết, kí hiệu.',
            'Dữ liệu lôgic (Đúng/Sai), dữ liệu đa phương tiện (hình ảnh, âm thanh, video).',
          ],
        },
        {
          heading: '2. Mã hóa dữ liệu văn bản',
          points: [
            'Mỗi kí tự được gán một mã số nhị phân duy nhất theo quy ước chung gọi là bảng mã.',
            'Bảng mã ASCII dùng 7 bit (hoặc 8 bit mở rộng), mã hóa 128 kí tự tiếng Anh, chữ số và kí hiệu cơ bản (ví dụ: chữ A có mã 65 = 01000001).',
            'Bảng mã Unicode hỗ trợ hầu hết chữ viết các quốc gia trên thế giới, bao gồm tiếng Việt có dấu. Chuẩn UTF-8 dùng từ 1 đến 4 byte để biểu diễn mỗi kí tự.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Bảng mã ASCII', definition: 'Bảng mã chuẩn dùng 7 bit (128 kí tự) cho chữ cái Latinh không dấu, chữ số và kí tự điều khiển.' },
        { term: 'Bảng mã Unicode', definition: 'Bộ mã chuẩn quốc tế cho phép biểu diễn đa ngôn ngữ, trong đó có tiếng Việt.' },
        { term: 'Số hóa văn bản', definition: 'Quá trình chuyển đổi các kí tự văn bản thành chuỗi mã nhị phân để máy tính lưu trữ.' },
      ],
      mindMap: {
        center: 'Bài 3: Kiểu dữ liệu & Văn bản',
        branches: [
          { title: 'Kiểu dữ liệu', items: ['Số (Nguyên, Thực)', 'Văn bản', 'Lôgic (True/False)', 'Âm thanh & Hình ảnh'] },
          { title: 'Bảng mã ASCII', items: ['7 bit → 128 kí tự', 'Không hỗ trợ tiếng Việt có dấu', 'VD: A = 65, a = 97'] },
          { title: 'Bảng mã Unicode', items: ['Hỗ trợ đa ngôn ngữ', 'Phổ biến nhất: UTF-8', 'Hiển thị chuẩn tiếng Việt'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.diagramBinary,
        caption: 'Kí tự văn bản được ánh xạ qua bảng mã ASCII/Unicode thành chuỗi bit 0 và 1.',
        diagramType: 'binary',
      },
      realWorldExamples: [
        {
          title: 'Lỗi phông chữ khi mở tài liệu cũ',
          description: 'Văn bản soạn bằng bảng mã cũ (TCVN3 hoặc VNI) khi mở bằng hệ thống Unicode sẽ bị lỗi hiển thị; chuyển sang Unicode (UTF-8) giúp hiển thị đồng nhất trên mọi thiết bị.',
        },
      ],
      takeaways: [
        'Mọi dữ liệu trong máy tính đều được số hóa thành dãy bit.',
        'ASCII chỉ đủ cho tiếng Anh; Unicode (UTF-8) là chuẩn toàn cầu cho tiếng Việt và các ngôn ngữ khác.',
      ],
      selfCheck: [
        {
          question: 'Bảng mã ASCII chuẩn sử dụng bao nhiêu bit để mã hóa một kí tự?',
          options: ['4 bit', '7 bit', '16 bit', '32 bit'],
          correctIndex: 1,
          explanation: 'Bảng mã ASCII gốc dùng 7 bit để biểu diễn 2^7 = 128 kí tự.',
        },
        {
          question: 'Bảng mã nào hiện nay được dùng phổ biến để gõ và lưu trữ văn bản tiếng Việt trên Internet?',
          options: ['ASCII 7-bit', 'Unicode (UTF-8)', 'BCD', 'EBCDIC'],
          correctIndex: 1,
          explanation: 'Unicode (đặc biệt mã hóa UTF-8) hỗ trợ đầy đủ tiếng Việt có dấu và tương thích toàn cầu.',
        },
      ],
    },
  },
  {
    id: 'bai-4',
    number: 4,
    topicId: 'chu-de-1',
    title: 'Bài 4: Hệ nhị phân và dữ liệu số nguyên',
    durationMinutes: 45,
    shortDesc: 'Biểu diễn số trong hệ nhị phân, chuyển đổi giữa hệ thập phân và nhị phân, phép cộng nhị phân và biểu diễn số nguyên.',
    summary: {
      objectives: [
        'Hiểu được cấu tạo của hệ đếm nhị phân (cơ số 2) sử dụng hai chữ số 0 và 1.',
        'Thực hiện được phép chuyển đổi từ hệ thập phân sang hệ nhị phân và ngược lại.',
        'Thực hiện được phép cộng hai số nhị phân và hiểu cách biểu diễn số nguyên có dấu (bit dấu, mã bù 2).',
      ],
      coreKnowledge: [
        {
          heading: '1. Hệ nhị phân',
          points: [
            'Chỉ dùng hai chữ số 0 và 1. Giá trị của mỗi chữ số phụ thuộc vào vị trí theo lũy thừa của 2.',
            'Ví dụ: 1101₂ = 1×2³ + 1×2² + 0×2¹ + 1×2⁰ = 8 + 4 + 0 + 1 = 13₁₀.',
          ],
        },
        {
          heading: '2. Chuyển đổi thập phân ↔ nhị phân',
          points: [
            'Thập phân → Nhị phân: Chia liên tiếp số nguyên dương cho 2, lấy phần dư viết theo thứ tự ngược lại.',
            'Nhị phân → Thập phân: Tính tổng các chữ số nhân với 2^i tương ứng vị trí i từ phải sang trái (bắt đầu từ 0).',
          ],
        },
        {
          heading: '3. Cộng nhị phân và biểu diễn số nguyên có dấu',
          points: [
            'Quy tắc cộng: 0+0=0; 0+1=1; 1+0=1; 1+1=10 (viết 0 nhớ 1).',
            'Biểu diễn số nguyên có dấu trong bộ nhớ: Dùng bit cao nhất làm bit dấu (0 là dương, 1 là âm) hoặc phương pháp mã bù 2 để thực hiện phép trừ bằng phép cộng.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Hệ nhị phân (Binary)', definition: 'Hệ đếm cơ số 2 chỉ gồm hai chữ số 0 và 1, phù hợp với hai trạng thái đóng/mở của mạch điện tử.' },
        { term: 'Bit dấu', definition: 'Bit ngoài cùng bên trái biểu diễn dấu của số nguyên (0: không âm, 1: âm).' },
        { term: 'Mã bù 2', definition: 'Cách biểu diễn số nguyên âm phổ biến trong máy tính bằng cách đảo bit của số dương tương ứng rồi cộng thêm 1.' },
      ],
      mindMap: {
        center: 'Bài 4: Hệ nhị phân & Số nguyên',
        branches: [
          { title: 'Hệ đếm cơ số 2', items: ['Chỉ gồm 0 và 1', 'Trọng số là lũy thừa của 2'] },
          { title: 'Chuyển đổi hệ đếm', items: ['Thập phân → Nhị phân: Chia 2 lấy dư', 'Nhị phân → Thập phân: Tổng a_i × 2^i'] },
          { title: 'Số học & Lưu trữ', items: ['Cộng nhị phân: 1+1 = 10', 'Số nguyên có dấu & Mã bù 2'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.diagramBinary,
        caption: 'Biểu diễn số nguyên dưới dạng dãy 8 bit và xử lí trong bộ số học ALU.',
        diagramType: 'binary',
      },
      realWorldExamples: [
        {
          title: 'Quy đổi số 25 sang nhị phân',
          description: '25 : 2 = 12 dư 1; 12 : 2 = 6 dư 0; 6 : 2 = 3 dư 0; 3 : 2 = 1 dư 1; 1 : 2 = 0 dư 1. Đọc ngược ta được 25₁₀ = 11001₂.',
        },
      ],
      takeaways: [
        'Hệ nhị phân là nền tảng biểu diễn mọi số nguyên trong bộ vi xử lí.',
        'Thành thạo quy tắc chia 2 lấy dư và phép cộng 1+1 = 0 nhớ 1.',
      ],
      selfCheck: [
        {
          question: 'Số thập phân 19 biểu diễn trong hệ nhị phân là:',
          options: ['10011', '10101', '11001', '10010'],
          correctIndex: 0,
          explanation: '19 = 16 + 2 + 1 = 1×2⁴ + 0×2³ + 0×2² + 1×2¹ + 1×2⁰ = 10011₂.',
        },
        {
          question: 'Kết quả của phép cộng hai số nhị phân 1011 + 0101 là:',
          options: ['1111', '10000', '10010', '1100'],
          correctIndex: 1,
          explanation: '1011₂ (11) + 0101₂ (5) = 16₁₀ = 10000₂.',
        },
      ],
    },
  },
  {
    id: 'bai-5',
    number: 5,
    topicId: 'chu-de-1',
    title: 'Bài 5: Dữ liệu lôgic',
    durationMinutes: 45,
    shortDesc: 'Giá trị lôgic Đúng/Sai, các phép toán lôgic AND, OR, NOT và ứng dụng trong mạch lôgic máy tính.',
    summary: {
      objectives: [
        'Biết được kiểu dữ liệu lôgic chỉ có hai giá trị Đúng (True / 1) và Sai (False / 0).',
        'Hiểu và lập được bảng chân trị của các phép toán lôgic cơ bản: AND (và), OR (hoặc), NOT (phủ định).',
        'Vận dụng được biểu thức lôgic để giải quyết bài toán điều kiện và hiểu nguyên lí cổng lôgic.',
      ],
      coreKnowledge: [
        {
          heading: '1. Khái niệm dữ liệu lôgic',
          points: [
            'Dữ liệu lôgic biểu diễn giá trị đúng/sai của một mệnh đề hoặc điều kiện.',
            'Trong máy tính, giá trị Đúng (True) thường ứng với bit 1, giá trị Sai (False) ứng với bit 0.',
          ],
        },
        {
          heading: '2. Các phép toán lôgic cơ bản',
          points: [
            'Phép AND (và): Chỉ đúng khi cả hai toán hạng đều đúng (1 AND 1 = 1, các trường hợp khác = 0).',
            'Phép OR (hoặc): Chỉ sai khi cả hai toán hạng đều sai (0 OR 0 = 0, các trường hợp khác = 1).',
            'Phép NOT (phủ định): Đảo ngược giá trị (NOT 1 = 0, NOT 0 = 1).',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Phép toán AND', definition: 'Phép hội lôgic, trả về True khi tất cả các điều kiện thành phần đều True.' },
        { term: 'Phép toán OR', definition: 'Phép tuyển lôgic, trả về True khi có ít nhất một điều kiện thành phần là True.' },
        { term: 'Phép toán NOT', definition: 'Phép phủ định lôgic, đảo ngược giá trị True thành False và ngược lại.' },
      ],
      mindMap: {
        center: 'Bài 5: Dữ liệu lôgic',
        branches: [
          { title: 'Giá trị lôgic', items: ['True (Đúng / 1)', 'False (Sai / 0)'] },
          { title: '3 phép toán cơ bản', items: ['AND: đúng khi cả hai đúng', 'OR: đúng khi ít nhất 1 đúng', 'NOT: đảo ngược giá trị'] },
          { title: 'Ứng dụng', items: ['Câu lệnh điều kiện lập trình', 'Cổng lôgic & Mạch cộng nhị phân'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.diagramBinary,
        caption: 'Các cổng lôgic AND, OR, NOT tạo nên mạch xử lí trung tâm bên trong CPU.',
        diagramType: 'binary',
      },
      realWorldExamples: [
        {
          title: 'Điều kiện xét học sinh Giỏi',
          description: 'Học sinh đạt danh hiệu khi (Điểm TB >= 8.0) AND (Không có môn dưới 6.5). Phép AND bảo đảm cả hai điều kiện phải cùng đúng.',
        },
      ],
      takeaways: [
        'Mọi phép tính số học phức tạp trong máy tính đều được xây dựng từ các cổng lôgic AND, OR, NOT.',
        'Thứ tự ưu tiên thường xét NOT trước, rồi đến AND, cuối cùng là OR (nếu không có ngoặc).',
      ],
      selfCheck: [
        {
          question: 'Với p = True, q = False, giá trị của biểu thức (p AND q) OR (NOT q) là:',
          options: ['True', 'False', 'Không xác định', '0'],
          correctIndex: 0,
          explanation: 'p AND q = False; NOT q = True; False OR True = True.',
        },
        {
          question: 'Phép toán lôgic nào trả về kết quả Đúng khi và chỉ khi cả hai toán hạng đều Đúng?',
          options: ['OR', 'NOT', 'AND', 'XOR'],
          correctIndex: 2,
          explanation: 'Phép toán AND chỉ trả về 1 (Đúng) khi tất cả toán hạng đầu vào đều là 1.',
        },
      ],
    },
  },
  {
    id: 'bai-6',
    number: 6,
    topicId: 'chu-de-1',
    title: 'Bài 6: Dữ liệu âm thanh và hình ảnh',
    durationMinutes: 45,
    shortDesc: 'Nguyên lí số hóa âm thanh (lấy mẫu, lượng tử hóa) và số hóa hình ảnh (điểm ảnh, hệ màu RGB, độ phân giải).',
    summary: {
      objectives: [
        'Trình bày được nguyên tắc cơ bản của việc số hóa âm thanh và hình ảnh.',
        'Hiểu được ý nghĩa của tần số lấy mẫu, độ sâu bit âm thanh, điểm ảnh (pixel) và hệ màu RGB.',
        'Tính được kích thước cơ bản của tệp ảnh bitmap không nén.',
      ],
      coreKnowledge: [
        {
          heading: '1. Số hóa âm thanh',
          points: [
            'Âm thanh tự nhiên là tín hiệu liên tục (sóng âm). Số hóa bằng phương pháp điều chế xung mã (PCM): Lấy mẫu theo chu kì → Lượng tử hóa thành số nguyên → Mã hóa nhị phân.',
            'Chất lượng âm thanh số phụ thuộc vào tốc độ lấy mẫu (Hz) và độ sâu bit.',
          ],
        },
        {
          heading: '2. Số hóa hình ảnh',
          points: [
            'Ảnh bitmap được chia thành lưới các điểm ảnh (pixel). Mỗi pixel lưu mã màu của nó.',
            'Hệ màu RGB pha trộn 3 màu cơ bản Đỏ (Red), Lục (Green), Lam (Blue). Ảnh màu 24-bit dùng 3 byte (8 bit/kênh) cho mỗi pixel, tạo ra 16,7 triệu màu.',
            'Độ phân giải (width × height pixel) càng cao thì ảnh càng sắc nét và dung lượng càng lớn.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Điểm ảnh (Pixel)', definition: 'Phần tử nhỏ nhất tạo nên hình ảnh số dạng lưới.' },
        { term: 'Hệ màu RGB', definition: 'Hệ màu cộng gồm 3 kênh Red - Green - Blue dùng cho màn hình hiển thị.' },
        { term: 'Tần số lấy mẫu', definition: 'Số lần đo biên độ sóng âm trong 1 giây (đo bằng Hz).' },
      ],
      mindMap: {
        center: 'Bài 6: Âm thanh & Hình ảnh số',
        branches: [
          { title: 'Số hóa âm thanh', items: ['Lấy mẫu theo thời gian', 'Đo biên độ & Mã hóa bit', 'Định dạng: WAV, MP3'] },
          { title: 'Số hóa hình ảnh', items: ['Chia lưới Pixel', 'Hệ màu RGB (24-bit)', 'Định dạng: BMP, PNG, JPEG'] },
          { title: 'Dung lượng ảnh thô', items: ['Số pixel × Độ sâu màu (bit)', 'Độ phân giải càng cao → tệp càng nặng'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Số hóa âm thanh và lưới điểm ảnh RGB thành các chuỗi bit trong máy tính.',
        diagramType: 'graphics',
      },
      realWorldExamples: [
        {
          title: 'Tính dung lượng ảnh không nén',
          description: 'Một bức ảnh 1000 × 800 pixel, dùng hệ màu 24-bit (3 byte/pixel) có dung lượng thô = 800.000 × 3 = 2.400.000 Byte ≈ 2,29 MB.',
        },
      ],
      takeaways: [
        'Tăng tần số lấy mẫu (âm thanh) hoặc tăng số pixel và bit màu (hình ảnh) giúp tăng độ trung thực nhưng cũng tăng dung lượng lưu trữ.',
        'Định dạng nén (MP3, JPEG) giúp giảm kích thước tệp đáng kể để thuận tiện truyền tải.',
      ],
      selfCheck: [
        {
          question: 'Trong hệ màu RGB 24-bit, mỗi điểm ảnh cần bao nhiêu byte để lưu trữ màu sắc?',
          options: ['1 byte', '2 byte', '3 byte', '4 byte'],
          correctIndex: 2,
          explanation: '24 bit = 3 byte (8 bit cho R, 8 bit cho G và 8 bit cho B).',
        },
        {
          question: 'Đơn vị nhỏ nhất cấu thành hình ảnh kĩ thuật số dạng bitmap là gì?',
          options: ['Bit', 'Pixel (điểm ảnh)', 'Hertz', 'Vector'],
          correctIndex: 1,
          explanation: 'Ảnh bitmap được tạo từ lưới các điểm ảnh (pixel).',
        },
      ],
    },
  },
  {
    id: 'bai-7',
    number: 7,
    topicId: 'chu-de-1',
    title: 'Bài 7: Thực hành sử dụng thiết bị số thông dụng',
    durationMinutes: 45,
    shortDesc: 'Kết nối máy tính với thiết bị số thông minh, truyền tệp, chụp ảnh màn hình và thao tác thiết bị ngoại vi an toàn.',
    summary: {
      objectives: [
        'Thực hiện được kết nối máy tính với một số thiết bị số thông dụng (smartphone, máy ảnh, loa Bluetooth, máy chiếu).',
        'Truyền dữ liệu hai chiều giữa máy tính và điện thoại qua cáp USB, Bluetooth hoặc dịch vụ đám mây.',
        'Biết sử dụng thiết bị số đúng cách, tiết kiệm điện và đảm bảo an toàn thiết bị.',
      ],
      coreKnowledge: [
        {
          heading: '1. Phương thức kết nối thiết bị số',
          points: [
            'Kết nối có dây: Cáp USB/USB-C, HDMI (truyền hình ảnh và âm thanh), cổng mạng LAN.',
            'Kết nối không dây: Bluetooth (khoảng cách ngắn, kết nối tai nghe, loa, chuột), Wi-Fi (truyền tệp tốc độ cao, chia sẻ màn hình).',
          ],
        },
        {
          heading: '2. Quy tắc an toàn khi kết nối thiết bị',
          points: [
            'Sử dụng cáp chuẩn, cắm đúng chiều cổng USB-C hoặc USB-A.',
            'Chọn chế độ "Truyền tệp (File Transfer / MTP)" trên điện thoại khi kết nối với máy tính.',
            'Tháo thiết bị lưu trữ ngoài an toàn (Safely Remove Hardware) trước khi rút cáp.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Bluetooth', definition: 'Chuẩn kết nối không dây tầm ngắn dùng sóng vô tuyến truyền dữ liệu giữa các thiết bị số.' },
        { term: 'USB / USB-C', definition: 'Chuẩn cổng kết nối đa năng vừa truyền dữ liệu vừa cấp nguồn điện.' },
        { term: 'HDMI', definition: 'Giao diện truyền tải hình ảnh và âm thanh độ phân giải cao từ máy tính ra màn hình/máy chiếu.' },
      ],
      mindMap: {
        center: 'Bài 7: Thực hành thiết bị số',
        branches: [
          { title: 'Kết nối có dây', items: ['USB-A / USB-C', 'HDMI / VGA', 'Truyền dữ liệu ổn định'] },
          { title: 'Kết nối không dây', items: ['Bluetooth (loa, chuột)', 'Wi-Fi / AirDrop / Đám mây'] },
          { title: 'Kĩ năng an toàn', items: ['Chọn đúng chế độ truyền tệp', 'Ngắt kết nối an toàn', 'Bảo vệ dữ liệu cá nhân'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Kết nối đồng bộ máy tính, điện thoại thông minh và các thiết bị ngoại vi phục vụ học tập.',
        diagramType: 'general',
      },
      realWorldExamples: [
        {
          title: 'Chuyển ảnh bài thực hành từ điện thoại sang máy tính',
          description: 'Cắm cáp USB-C, mở khóa điện thoại, chọn "Truyền tệp (MTP)", sao chép ảnh từ thư mục DCIM vào thư mục học tập trên máy tính.',
        },
      ],
      takeaways: [
        'Luôn chọn đúng chế độ kết nối (Sạc hay Truyền tệp) khi gắn smartphone vào máy tính.',
        'Sử dụng Bluetooth ở khoảng cách gần (thường dưới 10m) và tắt khi không dùng để tiết kiệm pin và bảo mật.',
      ],
      selfCheck: [
        {
          question: 'Khi cắm điện thoại vào máy tính bằng cáp USB để chép ảnh nhưng máy tính không hiện thư mục tệp, bạn cần kiểm tra gì trên điện thoại?',
          options: ['Tắt Wi-Fi', 'Mở khóa màn hình và chọn chế độ Truyền tệp (File Transfer)', 'Tháo SIM ra', 'Khởi động lại máy chiếu'],
          correctIndex: 1,
          explanation: 'Điện thoại mặc định chỉ sạc pin khi cắm USB để bảo mật; cần mở khóa và chọn chế độ Truyền tệp.',
        },
      ],
    },
  },
  {
    id: 'bai-8',
    number: 8,
    topicId: 'chu-de-2',
    title: 'Bài 8: Mạng máy tính trong cuộc sống hiện đại',
    durationMinutes: 45,
    shortDesc: 'Phân biệt mạng LAN và Internet, khái niệm điện toán đám mây (Cloud Computing) và Internet vạn vật (IoT).',
    summary: {
      objectives: [
        'Phân biệt được mạng cục bộ (LAN) và mạng diện rộng / Internet.',
        'Nêu được khái niệm, lợi ích và một số dịch vụ của điện toán đám mây.',
        'Hiểu được vai trò của IoT và các thay đổi mà mạng máy tính mang lại cho đời sống.',
      ],
      coreKnowledge: [
        {
          heading: '1. Mạng LAN và Internet',
          points: [
            'Mạng LAN (Local Area Network): Kết nối các máy tính trong phạm vi địa lí hẹp (phòng học, gia đình, tòa nhà) do một tổ chức sở hữu và quản lí.',
            'Internet: Mạng toàn cầu kết nối hàng tỉ máy tính và mạng LAN lại với nhau bằng giao thức chung (TCP/IP), không thuộc sở hữu của riêng cá nhân hay tổ chức nào.',
          ],
        },
        {
          heading: '2. Điện toán đám mây (Cloud Computing)',
          points: [
            'Cung cấp tài nguyên tin học (lưu trữ, phần mềm, máy chủ xử lí) qua Internet theo nhu cầu.',
            'Lợi ích: Truy cập mọi lúc mọi nơi, tiết kiệm chi phí đầu tư phần cứng, dễ dàng chia sẻ và cộng tác trực tuyến (Google Drive, OneDrive, Google Docs).',
          ],
        },
        {
          heading: '3. Internet vạn vật (IoT)',
          points: [
            'Kết nối các đồ vật thông minh (đèn, camera, cảm biến nông nghiệp, xe tự hành) qua mạng để tự động thu thập và điều khiển từ xa.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Mạng LAN', definition: 'Mạng cục bộ kết nối các thiết bị trong phạm vi nhỏ như lớp học, gia đình, cơ quan.' },
        { term: 'Internet', definition: 'Hệ thống mạng máy tính liên kết toàn cầu, sử dụng bộ giao thức TCP/IP.' },
        { term: 'Điện toán đám mây', definition: 'Mô hình cung cấp dịch vụ lưu trữ, tính toán và phần mềm trực tuyến qua Internet.' },
      ],
      mindMap: {
        center: 'Bài 8: Mạng máy tính & Internet',
        branches: [
          { title: 'So sánh LAN vs Internet', items: ['LAN: Phạm vi hẹp, có chủ sở hữu', 'Internet: Toàn cầu, không chủ sở hữu riêng'] },
          { title: 'Điện toán đám mây', items: ['Lưu trữ trực tuyến (Drive)', 'Phần mềm online (Docs/Canva)', 'Linh hoạt, cộng tác tốt'] },
          { title: 'IoT (Internet vạn vật)', items: ['Nông nghiệp thông minh', 'Giao thông thông minh', 'Y tế từ xa'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.diagramBinary,
        caption: 'Kiến trúc kết nối các nút mạng cục bộ (LAN) qua bộ định tuyến (Router) tới Internet toàn cầu.',
        diagramType: 'network',
      },
      realWorldExamples: [
        {
          title: 'Làm bài tập nhóm trên đám mây',
          description: 'Nhóm học sinh lớp 10A cùng chỉnh sửa một tệp trình chiếu trên Google Slides theo thời gian thực mà không cần gửi qua lại nhiều bản sao qua USB.',
        },
      ],
      takeaways: [
        'Mạng LAN khác Internet ở quy mô địa lí, quyền sở hữu và phạm vi kết nối.',
        'Điện toán đám mây và IoT là hai trụ cột dịch vụ mạng quan trọng của thời đại số.',
      ],
      selfCheck: [
        {
          question: 'Điểm khác biệt cơ bản giữa mạng LAN và Internet là gì?',
          options: [
            'Mạng LAN có phạm vi hẹp và thuộc quyền sở hữu một tổ chức; Internet kết nối toàn cầu và không thuộc sở hữu riêng ai.',
            'Mạng LAN không dùng cáp mạng còn Internet bắt buộc dùng cáp quang.',
            'Mạng LAN chỉ dùng cho điện thoại còn Internet chỉ dùng cho máy tính.',
            'Không có sự khác biệt nào.',
          ],
          correctIndex: 0,
          explanation: 'Mạng LAN hoạt động trong phạm vi cục bộ có đơn vị quản lí riêng; Internet là liên mạng toàn cầu.',
        },
      ],
    },
  },
  {
    id: 'bai-9',
    number: 9,
    topicId: 'chu-de-2',
    title: 'Bài 9: An toàn trên không gian mạng',
    durationMinutes: 45,
    shortDesc: 'Nhận diện các nguy cơ trên mạng (phần mềm độc hại, lừa đảo Phishing, lộ dữ liệu) và biện pháp phòng tránh.',
    summary: {
      objectives: [
        'Nhận diện được một số tác hại và nguy cơ phổ biến trên Internet: lừa đảo trực tuyến, bắt nạt qua mạng, nghiện mạng, phần mềm độc hại.',
        'Phân biệt được Virus, Worm (Sâu máy tính) và Trojan.',
        'Thực hiện được các biện pháp bảo vệ an toàn thông tin cá nhân và tài khoản số.',
      ],
      coreKnowledge: [
        {
          heading: '1. Các phần mềm độc hại (Malware)',
          points: [
            'Virus: Lây lan bằng cách gắn vào tệp chương trình khác, cần tác động của người dùng để kích hoạt.',
            'Worm (Sâu máy tính): Tự nhân bản và phát tán qua lỗ hổng mạng mà không cần gắn vào tệp khác.',
            'Trojan: Ngụy trang dưới dạng phần mềm hợp pháp để đánh cắp thông tin hoặc mở cửa hậu cho kẻ tấn công.',
          ],
        },
        {
          heading: '2. Các nguy cơ xã hội trên mạng',
          points: [
            'Lừa đảo (Phishing): Giả mạo ngân hàng, nhà trường hoặc người thân qua link lạ để chiếm đoạt mật khẩu, OTP.',
            'Lộ lọt thông tin cá nhân, bắt nạt qua mạng (Cyberbullying), tiếp cận thông tin sai lệch.',
          ],
        },
        {
          heading: '3. Biện pháp phòng tránh',
          points: [
            'Đặt mật khẩu mạnh, bật xác thực hai yếu tố (2FA), không chia sẻ mã OTP.',
            'Không nhấp vào liên kết lạ, cập nhật phần mềm thường xuyên, sử dụng phần mềm diệt virus.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Phishing', definition: 'Hình thức giả mạo tổ chức/cá nhân uy tín nhằm lừa người dùng cung cấp mật khẩu hoặc thông tin tài chính.' },
        { term: 'Trojan', definition: 'Phần mềm độc hại giả dạng ứng dụng hữu ích để đánh cắp dữ liệu hoặc chiếm quyền điều khiển.' },
        { term: 'Xác thực 2 lớp (2FA)', definition: 'Cơ chế bảo vệ tài khoản bằng mật khẩu kết hợp thêm một yếu tố thứ hai (OTP, ứng dụng xác thực).' },
      ],
      mindMap: {
        center: 'Bài 9: An toàn không gian mạng',
        branches: [
          { title: 'Phần mềm độc hại', items: ['Virus (gắn vào tệp)', 'Worm (tự lây qua mạng)', 'Trojan (ngụy trang)'] },
          { title: 'Nguy cơ con người', items: ['Lừa đảo Phishing', 'Tin giả & Bắt nạt mạng', 'Lộ dữ liệu cá nhân'] },
          { title: 'Phòng tránh', items: ['Mật khẩu mạnh + 2FA', 'Cẩn trọng link lạ', 'Cài đặt diệt virus & cập nhật OS'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.diagramBinary,
        caption: 'Lớp bảo vệ mạng, tường lửa và xác thực hai yếu tố giúp ngăn chặn phần mềm độc hại.',
        diagramType: 'network',
      },
      realWorldExamples: [
        {
          title: 'Tin nhắn trúng thưởng giả mạo',
          description: 'Nhận được tin nhắn thông báo trúng điện thoại kèm đường link yêu cầu đăng nhập tài khoản mạng xã hội và nhập mã OTP — đây là dấu hiệu điển hình của tấn công Phishing.',
        },
      ],
      takeaways: [
        'Luôn kiểm tra kĩ tên miền trang web trước khi đăng nhập và tuyệt đối giữ bí mật mã OTP.',
        'Sao lưu dữ liệu định kì để tránh mất mát khi gặp mã độc tống tiền (Ransomware).',
      ],
      selfCheck: [
        {
          question: 'Loại phần mềm độc hại nào thường ngụy trang dưới dạng phần mềm miễn phí hoặc trò chơi hấp dẫn để lừa người dùng cài đặt?',
          options: ['Firewall', 'Trojan', 'HTTPS', 'Backup'],
          correctIndex: 1,
          explanation: 'Trojan (Ngựa thành Troia) giả dạng phần mềm hợp pháp để lừa người dùng cài đặt rồi thực hiện hành vi phá hoại/đánh cắp.',
        },
      ],
    },
  },
  {
    id: 'bai-10',
    number: 10,
    topicId: 'chu-de-2',
    title: 'Bài 10: Thực hành khai thác tài nguyên trên Internet',
    durationMinutes: 45,
    shortDesc: 'Tìm kiếm thông tin nâng cao bằng từ khóa, toán tử tìm kiếm, dịch thuật trực tuyến và đánh giá độ tin cậy nguồn tin.',
    summary: {
      objectives: [
        'Sử dụng hiệu quả máy tìm kiếm bằng từ khóa chính xác và toán tử tìm kiếm (ngoặc kép, filetype, site).',
        'Biết khai thác học liệu mở, từ điển và công cụ dịch thuật trực tuyến phục vụ học tập.',
        'Biết đánh giá độ tin cậy của nguồn thông tin trên Internet.',
      ],
      coreKnowledge: [
        {
          heading: '1. Kĩ năng tìm kiếm thông tin nâng cao',
          points: [
            'Dùng dấu ngoặc kép "..." để tìm cụm từ chính xác (ví dụ: "Kết nối tri thức với cuộc sống").',
            'Dùng site:tenmien (ví dụ: site:moet.gov.vn) để tìm trong một trang web cụ thể.',
            'Dùng filetype:pdf để lọc định dạng tài liệu cần tìm.',
          ],
        },
        {
          heading: '2. Đánh giá nguồn thông tin',
          points: [
            'Kiểm tra nguồn gốc trang web (.gov.vn, .edu.vn, trang báo chính thống).',
            'Kiểm tra thời gian đăng tải, tác giả và đối chiếu nhiều nguồn độc lập trước khi tin dùng.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Toán tử tìm kiếm', definition: 'Các kí hiệu hoặc từ khóa đặc biệt giúp thu hẹp và tăng độ chính xác của kết quả tìm kiếm.' },
        { term: 'Học liệu mở (OER)', definition: 'Tài nguyên học tập, giảng dạy được chia sẻ công khai, miễn phí cho mục đích giáo dục.' },
      ],
      mindMap: {
        center: 'Bài 10: Khai thác Internet',
        branches: [
          { title: 'Tìm kiếm thông minh', items: ['Dấu ngoặc kép "..."', 'Toán tử site:', 'Toán tử filetype:'] },
          { title: 'Công cụ học tập', items: ['Thư viện học liệu số', 'Từ điển & Dịch thuật', 'Khóa học trực tuyến'] },
          { title: 'Kiểm chứng nguồn tin', items: ['Tên miền uy tín', 'Tác giả & Ngày đăng', 'Đối chiếu chéo'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Khai thác kho tri thức trực tuyến an toàn và có chọn lọc.',
        diagramType: 'network',
      },
      realWorldExamples: [
        {
          title: 'Tìm tài liệu PDF chính thức của Bộ Giáo dục',
          description: 'Gõ truy vấn: "Tin học 10" filetype:pdf site:gov.vn để lọc nhanh văn bản chính thống dạng PDF.',
        },
      ],
      takeaways: [
        'Sử dụng từ khóa ngắn gọn kết hợp toán tử giúp tiết kiệm rất nhiều thời gian tra cứu.',
        'Không sao chép mù quáng thông tin trên mạng mà chưa kiểm chứng nguồn gốc.',
      ],
      selfCheck: [
        {
          question: 'Để tìm kiếm chính xác cụm từ "Hệ nhị phân" trên máy tìm kiếm, ta nên nhập như thế nào?',
          options: ['(Hệ nhị phân)', '"Hệ nhị phân"', '#Hệ nhị phân', '*Hệ nhị phân*'],
          correctIndex: 1,
          explanation: 'Đặt cụm từ trong dấu ngoặc kép "..." buộc máy tìm kiếm trả về kết quả chứa nguyên vẹn cụm từ đó.',
        },
      ],
    },
  },
  {
    id: 'bai-11',
    number: 11,
    topicId: 'chu-de-3',
    title: 'Bài 11: Ứng xử trên môi trường số. Nghĩa vụ tôn trọng bản quyền',
    durationMinutes: 45,
    shortDesc: 'Quy tắc ứng xử văn minh trên mạng, đạo đức số, bản quyền phần mềm/nội dung và Luật An ninh mạng, Luật Sở hữu trí tuệ.',
    summary: {
      objectives: [
        'Trình bày được các quy tắc ứng xử lịch sự, nhân văn và tuân thủ pháp luật trên môi trường số.',
        'Giải thích được khái niệm bản quyền, quyền tác giả và các hành vi vi phạm bản quyền số.',
        'Thực hành trích dẫn nguồn hợp lệ khi sử dụng tài liệu trên mạng.',
      ],
      coreKnowledge: [
        {
          heading: '1. Ứng xử văn hóa trên môi trường số',
          points: [
            'Tôn trọng danh dự, nhân phẩm và quyền riêng tư của người khác.',
            'Không lan truyền tin giả, lời nói thù ghét, bôi nhọ hoặc bắt nạt qua mạng.',
            'Tuân thủ quy định của Luật An ninh mạng và Bộ quy tắc ứng xử trên mạng xã hội.',
          ],
        },
        {
          heading: '2. Nghĩa vụ tôn trọng bản quyền',
          points: [
            'Bản quyền bảo vệ quyền nhân thân và quyền tài sản của tác giả đối với tác phẩm viết, ảnh, âm nhạc, phần mềm.',
            'Không tự ý sao chép, chỉnh sửa, phân phối phần mềm bẻ khóa (crack) hay tác phẩm của người khác khi chưa được phép.',
            'Nhận biết giấy phép mở như Creative Commons (CC) và phần mềm nguồn mở (GPL, MIT).',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Bản quyền (Copyright)', definition: 'Quyền hợp pháp của tác giả/chủ sở hữu đối với việc sao chép, phân phối và khai thác tác phẩm.' },
        { term: 'Creative Commons (CC)', definition: 'Hệ thống giấy phép bản quyền công cộng cho phép tác giả chia sẻ tác phẩm với các điều kiện rõ ràng (ghi công, phi thương mại...).' },
        { term: 'Đạo văn (Plagiarism)', definition: 'Hành vi sao chép nội dung, ý tưởng của người khác và nhận là của mình mà không trích dẫn.' },
      ],
      mindMap: {
        center: 'Bài 11: Ứng xử số & Bản quyền',
        branches: [
          { title: 'Ứng xử văn minh', items: ['Tôn trọng quyền riêng tư', 'Không tin giả, không bắt nạt', 'Tuân thủ Luật An ninh mạng'] },
          { title: 'Tôn trọng bản quyền', items: ['Không dùng phần mềm lậu', 'Trích dẫn nguồn rõ ràng', 'Hiểu giấy phép CC & Nguồn mở'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Văn hóa ứng xử văn minh và tôn trọng sở hữu trí tuệ trên không gian mạng.',
        diagramType: 'ethics',
      },
      realWorldExamples: [
        {
          title: 'Sử dụng hình ảnh minh họa cho bài thuyết trình',
          description: 'Tìm ảnh có giấy phép Creative Commons (CC BY) hoặc nguồn miễn phí hợp pháp và ghi rõ tên tác giả, đường dẫn nguồn ở cuối trang chiếu.',
        },
      ],
      takeaways: [
        'Tài liệu đăng công khai miễn phí trên Internet vẫn có bản quyền; sử dụng cần kiểm tra giấy phép và ghi rõ nguồn.',
        'Ứng xử trên mạng phản ánh văn hóa và trách nhiệm công dân số.',
      ],
      selfCheck: [
        {
          question: 'Hành vi nào sau đây là vi phạm bản quyền trên môi trường số?',
          options: [
            'Trích dẫn một đoạn văn bản có ghi rõ tên tác giả và nguồn gốc.',
            'Tải và sử dụng phần mềm có bản quyền thông qua công cụ bẻ khóa (crack).',
            'Sử dụng phần mềm mã nguồn mở theo đúng điều khoản giấy phép.',
            'Xin phép tác giả trước khi đăng lại bài viết.',
          ],
          correctIndex: 1,
          explanation: 'Sử dụng công cụ bẻ khóa phần mềm thương mại là hành vi xâm phạm quyền sở hữu trí tuệ.',
        },
      ],
    },
  },
  {
    id: 'bai-12',
    number: 12,
    topicId: 'chu-de-4',
    title: 'Bài 12: Phần mềm thiết kế đồ họa',
    durationMinutes: 45,
    shortDesc: 'Phân biệt đồ họa điểm ảnh (Bitmap) và đồ họa vectơ (Vector), làm quen giao diện phần mềm Inkscape.',
    summary: {
      objectives: [
        'Phân biệt được hai loại đồ họa phổ biến: đồ họa điểm ảnh (Bitmap/Raster) và đồ họa vectơ (Vector).',
        'Biết các thành phần cơ bản trên giao diện phần mềm thiết kế đồ họa vectơ Inkscape.',
        'Tạo được một số hình khối cơ bản (hình chữ nhật, hình tròn, ngôi sao) và tô màu trong Inkscape.',
      ],
      coreKnowledge: [
        {
          heading: '1. Đồ họa điểm ảnh vs Đồ họa vectơ',
          points: [
            'Đồ họa điểm ảnh (Bitmap): Lưu bằng lưới các pixel; ảnh chân thực, nhiều chi tiết màu nhưng bị vỡ hình (răng cưa) khi phóng to quá mức (VD: JPEG, PNG).',
            'Đồ họa vectơ (Vector): Lưu bằng các đối tượng hình học và công thức toán học (điểm, đường, đa giác); phóng to thu nhỏ không bị vỡ nét, phù hợp thiết kế logo, biểu trưng (VD: SVG, AI).',
          ],
        },
        {
          heading: '2. Phần mềm Inkscape',
          points: [
            'Inkscape là phần mềm đồ họa vectơ mã nguồn mở miễn phí, định dạng tệp mặc định là SVG.',
            'Các vùng chính: Thanh bảng chọn, Hộp công cụ bên trái (chọn, vẽ chữ nhật, elip, đa giác, bút vẽ), Vùng làm việc (Canvas), Bảng màu (Palette) và Thanh thuộc tính.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Đồ họa Vectơ', definition: 'Hình ảnh được xác định theo đường nét và phương trình toán học, sắc nét ở mọi kích thước.' },
        { term: 'Đồ họa Điểm ảnh (Bitmap)', definition: 'Hình ảnh cấu thành từ ma trận điểm ảnh có độ phân giải cố định.' },
        { term: 'Inkscape / SVG', definition: 'Phần mềm đồ họa vectơ miễn phí sử dụng định dạng Scalable Vector Graphics (.svg).' },
      ],
      mindMap: {
        center: 'Bài 12: Phần mềm thiết kế đồ họa',
        branches: [
          { title: 'Bitmap (Điểm ảnh)', items: ['Lưới pixel', 'Ảnh chụp chân thực', 'Phóng to bị vỡ nét'] },
          { title: 'Vector (Vectơ)', items: ['Phương trình hình học', 'Logo, banner, icon', 'Phóng to vẫn sắc nét'] },
          { title: 'Công cụ Inkscape', items: ['Select (F1)', 'Rectangle / Ellipse / Star', 'Tô màu Fill & Stroke'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.schoolLogo,
        caption: 'Thiết kế biểu trưng (logo) trường học bằng đồ họa vectơ giúp in ấn sắc nét ở mọi kích thước.',
        diagramType: 'graphics',
      },
      realWorldExamples: [
        {
          title: 'Thiết kế logo câu lạc bộ Tin học',
          description: 'Logo cần in trên áo đồng phục lẫn biểu tượng nhỏ trên website nên cần thiết kế bằng phần mềm vectơ như Inkscape (xuất SVG/PNG).',
        },
      ],
      takeaways: [
        'Chọn Bitmap cho chỉnh sửa ảnh chụp; chọn Vectơ cho thiết kế logo, sơ đồ, áp phích.',
        'Trong Inkscape: Fill là màu nền bên trong đối tượng, Stroke là màu đường viền.',
      ],
      selfCheck: [
        {
          question: 'Ưu điểm nổi bật của đồ họa vectơ so với đồ họa điểm ảnh là gì?',
          options: [
            'Chụp ảnh phong cảnh tự nhiên chân thực hơn.',
            'Có thể phóng to hoặc thu nhỏ tùy ý mà không bị vỡ nét hay giảm chất lượng.',
            'Chỉ có 2 màu đen và trắng.',
            'Không cần phần mềm để mở.',
          ],
          correctIndex: 1,
          explanation: 'Vì lưu bằng công thức toán học nên đồ họa vectơ giữ nguyên độ sắc nét khi thay đổi tỉ lệ.',
        },
      ],
    },
  },
  {
    id: 'bai-13',
    number: 13,
    topicId: 'chu-de-4',
    title: 'Bài 13: Bổ sung các đối tượng đồ họa',
    durationMinutes: 45,
    shortDesc: 'Thao tác chọn, nhóm, sắp xếp thứ tự lớp (Z-order), biến đổi và phép ghép hình (Union, Difference, Intersection) trong Inkscape.',
    summary: {
      objectives: [
        'Biết điều chỉnh thuộc tính màu tô (Fill), nét vẽ (Stroke) và độ trong suốt (Opacity) cho đối tượng.',
        'Thực hiện được các thao tác sắp xếp lớp, nhóm (Group) và căn gióng đối tượng.',
        'Sử dụng được các phép ghép hình (Path → Union, Difference, Intersection) để tạo hình dáng mới.',
      ],
      coreKnowledge: [
        {
          heading: '1. Tinh chỉnh đối tượng',
          points: [
            'Nháy đúp hoặc mở hộp thoại Fill and Stroke (Ctrl+Shift+F) để chỉnh màu tô, kiểu chuyển sắc (Gradient) và độ dày/nét đứt đường viền.',
            'Sắp xếp thứ tự lớp (Raise/Lower) quyết định đối tượng nào nằm đè lên trên.',
          ],
        },
        {
          heading: '2. Các phép toán ghép đối tượng (Boolean)',
          points: [
            'Union (Hợp): Gộp các đối tượng thành một đối tượng thống nhất.',
            'Difference (Hiệu): Cắt phần hình phía trên khỏi hình phía dưới.',
            'Intersection (Giao): Giữ lại phần chồng lấn giữa hai đối tượng.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Fill & Stroke', definition: 'Hai thuộc tính cơ bản của đối tượng vectơ: màu tô bên trong (Fill) và đường viền ngoài (Stroke).' },
        { term: 'Union / Difference', definition: 'Các phép hợp và hiệu hình học trong menu Path dùng để tạo hình phức tạp từ các hình cơ bản.' },
        { term: 'Group (Ctrl+G)', definition: 'Nhóm nhiều đối tượng rời rạc lại để di chuyển hoặc thay đổi kích thước cùng lúc.' },
      ],
      mindMap: {
        center: 'Bài 13: Bổ sung đối tượng đồ họa',
        branches: [
          { title: 'Thuộc tính màu', items: ['Fill (Màu nền/Gradient)', 'Stroke (Màu & Độ dày viền)', 'Opacity (Độ mờ)'] },
          { title: 'Tổ chức bố cục', items: ['Group / Ungroup', 'Sắp xếp lớp trên/dưới', 'Align & Distribute'] },
          { title: 'Phép ghép Path', items: ['Union (Hợp)', 'Difference (Hiệu)', 'Intersection (Giao)'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.schoolLogo,
        caption: 'Kết hợp các hình học cơ bản qua phép Union và Difference để tạo hình ngôi sao, trăng khuyết, biểu tượng.',
        diagramType: 'graphics',
      },
      realWorldExamples: [
        {
          title: 'Vẽ hình trăng khuyết bằng Difference',
          description: 'Vẽ hai hình tròn chồng lên nhau lệch tâm, chọn cả hai và thực hiện Path → Difference để cắt phần giao, tạo thành hình trăng khuyết sắc nét.',
        },
      ],
      takeaways: [
        'Tận dụng phép ghép Union, Difference, Intersection giúp tạo ra mọi hình dáng phức tạp từ hình tròn, chữ nhật đơn giản.',
      ],
      selfCheck: [
        {
          question: 'Trong Inkscape, để cắt bỏ phần giao của hình nằm trên khỏi hình nằm dưới, ta sử dụng lệnh nào trong menu Path?',
          options: ['Union', 'Difference', 'Intersection', 'Group'],
          correctIndex: 1,
          explanation: 'Lệnh Difference (Hiệu) dùng hình phía trên để cắt khoét phần chồng lên của hình phía dưới.',
        },
      ],
    },
  },
  {
    id: 'bai-14',
    number: 14,
    topicId: 'chu-de-4',
    title: 'Bài 14: Làm việc với đối tượng đường và văn bản',
    durationMinutes: 45,
    shortDesc: 'Vẽ và chỉnh sửa đường cong Bézier bằng công cụ Pen/Node, thêm văn bản nghệ thuật và uốn chữ theo đường cong.',
    summary: {
      objectives: [
        'Sử dụng được công cụ vẽ đường tự do / đường cong Bézier và công cụ chỉnh nút (Edit paths by nodes).',
        'Thêm và định dạng được đối tượng văn bản (Text) trong bản thiết kế.',
        'Thực hiện được thao tác đặt chữ chạy theo đường cong (Put on Path).',
      ],
      coreKnowledge: [
        {
          heading: '1. Đối tượng đường (Path) và điểm neo (Node)',
          points: [
            'Mỗi đường cong vectơ được cấu tạo từ các điểm neo (Node) và các tay nắm điều chỉnh độ cong (Handle).',
            'Công cụ Bézier (Pen) cho phép vẽ đoạn thẳng và đường cong mượt mà chính xác.',
            'Công cụ Node (F2) cho phép kéo điểm neo, chuyển góc nhọn thành góc trơn (Smooth) để chỉnh dáng đường.',
          ],
        },
        {
          heading: '2. Văn bản và uốn chữ theo đường',
          points: [
            'Chọn công cụ Text (F8) để gõ tiêu đề hoặc đoạn văn bản; có thể chuyển văn bản thành Path để biến dạng chữ nghệ thuật.',
            'Lệnh Text → Put on Path giúp dòng chữ uốn lượn dọc theo một đường cong hoặc hình tròn (rất hữu ích khi làm huy hiệu, con dấu, logo trường).',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Đường cong Bézier', definition: 'Đường cong tham số hóa được điều khiển bởi các điểm neo và tiếp tuyến hướng.' },
        { term: 'Điểm neo (Node)', definition: 'Điểm mốc nối các đoạn thẳng hoặc đoạn cong trên một Path.' },
        { term: 'Put on Path', definition: 'Lệnh gắn chuỗi văn bản chạy bám theo hình dạng của một đường Path.' },
      ],
      mindMap: {
        center: 'Bài 14: Đường & Văn bản',
        branches: [
          { title: 'Công cụ Đường (Path)', items: ['Bút Bézier (vẽ đường)', 'Node Tool F2 (chỉnh điểm neo)', 'Object to Path'] },
          { title: 'Văn bản (Text)', items: ['Phông, cỡ, khoảng cách chữ', 'Chuyển chữ thành Path', 'Put on Path (uốn chữ theo vòng)'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.schoolLogo,
        caption: 'Ứng dụng công cụ Put on Path để uốn dòng chữ theo vòng tròn huy hiệu nhà trường.',
        diagramType: 'graphics',
      },
      realWorldExamples: [
        {
          title: 'Tạo huy hiệu trường THCS & THPT Ngôi Sao',
          description: 'Vẽ đường tròn làm khung, gõ chữ "THCS & THPT NGÔI SAO", chọn cả hai đối tượng rồi dùng Text → Put on Path để chữ uốn cong theo viền tròn.',
        },
      ],
      takeaways: [
        'Điểm neo và tay nắm tiếp tuyến là chìa khóa điều khiển mọi đường cong trong thiết kế đồ họa vectơ.',
      ],
      selfCheck: [
        {
          question: 'Để dòng chữ uốn cong theo một đường tròn trong Inkscape, ta chọn cả chữ và đường tròn rồi dùng lệnh nào?',
          options: ['Path → Union', 'Text → Put on Path', 'Object → Group', 'File → Export'],
          correctIndex: 1,
          explanation: 'Text → Put on Path đặt dòng văn bản chạy dọc theo đường biên của Path đã chọn.',
        },
      ],
    },
  },
  {
    id: 'bai-15',
    number: 15,
    topicId: 'chu-de-4',
    title: 'Bài 15: Hoàn thiện hình ảnh đồ họa',
    durationMinutes: 45,
    shortDesc: 'Quy trình thiết kế sản phẩm đồ họa hoàn chỉnh (poster, logo, thiệp), chèn ảnh bitmap, căn chỉnh và xuất bản sản phẩm.',
    summary: {
      objectives: [
        'Biết phối hợp các lớp đối tượng, hình ảnh nhập ngoài, hình vectơ và văn bản để hoàn thiện ấn phẩm truyền thông.',
        'Thực hành căn chỉnh bố cục cân đối, tương phản màu sắc rõ ràng.',
        'Xuất sản phẩm đồ họa sang định dạng ảnh PNG/PDF đúng độ phân giải phục vụ in ấn và chia sẻ số.',
      ],
      coreKnowledge: [
        {
          heading: '1. Phối hợp hoàn thiện bố cục',
          points: [
            'Sử dụng bảng Align and Distribute (Ctrl+Shift+A) để căn thẳng hàng và phân bố đều khoảng cách.',
            'Có thể nhập (Import) ảnh bitmap vào làm nền hoặc minh họa, kết hợp mặt nạ cắt (Clip) để lồng ảnh vào khung hình học.',
          ],
        },
        {
          heading: '2. Xuất bản sản phẩm (Export)',
          points: [
            'Lưu tệp gốc định dạng .SVG để có thể chỉnh sửa lại bất cứ lúc nào.',
            'Xuất (Export PNG Image) với độ phân giải phù hợp: 96 DPI cho màn hình web, 300 DPI cho in ấn.',
          ],
        },
      ],
      keyConcepts: [
        { term: 'Align & Distribute', definition: 'Công cụ căn lề và dàn đều khoảng cách giữa các đối tượng đồ họa.' },
        { term: 'Clipping (Mặt nạ cắt)', definition: 'Kĩ thuật dùng một hình vectơ làm khung để cắt hiển thị phần ảnh bên trong.' },
        { term: 'Export PNG / DPI', definition: 'Xuất sản phẩm vectơ thành ảnh điểm ảnh với mật độ điểm ảnh (DPI) mong muốn.' },
      ],
      mindMap: {
        center: 'Bài 15: Hoàn thiện sản phẩm đồ họa',
        branches: [
          { title: 'Bố cục & Màu sắc', items: ['Căn chỉnh Align & Distribute', 'Độ tương phản chữ và nền', 'Dùng Clip lồng ảnh'] },
          { title: 'Lưu & Xuất tệp', items: ['Lưu gốc .SVG để sửa sau', 'Export .PNG (96–300 DPI)', 'Xuất .PDF cho in ấn'] },
        ],
      },
      illustration: {
        imageUrl: MEDIA_ASSETS.heroTechBook,
        caption: 'Hoàn thiện áp phích truyền thông câu lạc bộ Tin học với bố cục cân đối và xuất bản chuẩn.',
        diagramType: 'graphics',
      },
      realWorldExamples: [
        {
          title: 'Thiết kế Poster Ngày hội STEM',
          description: 'Kết hợp nền vectơ chuyển sắc xanh dương, ảnh học sinh lồng trong khung tròn (Set Clip), tiêu đề nổi bật và xuất tệp PNG 300 DPI để in khổ A3.',
        },
      ],
      takeaways: [
        'Luôn giữ lại tệp nguồn .SVG bên cạnh tệp ảnh .PNG/.PDF đã xuất.',
      ],
      selfCheck: [
        {
          question: 'Khi muốn vừa giữ được bản thiết kế để chỉnh sửa sau này, vừa có tệp ảnh đưa lên website, bạn cần làm gì?',
          options: [
            'Chỉ lưu tệp .JPG và xóa bản thiết kế.',
            'Lưu tệp gốc .SVG và dùng chức năng Export để xuất thêm tệp .PNG.',
            'Chụp ảnh màn hình bằng điện thoại.',
            'Đổi đuôi tệp .SVG thành .DOCX.',
          ],
          correctIndex: 1,
          explanation: 'Tệp .SVG bảo toàn cấu trúc vectơ các lớp để chỉnh sửa lại; tệp .PNG dùng để hiển thị/chia sẻ trực tiếp.',
        },
      ],
    },
  },
];
