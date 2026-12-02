import type { Lesson, Topic } from '../types/learning';
import { LESSONS_PART_1 } from './curriculum_part1';
import { LESSONS_PART_2 } from './curriculum_part2';

export const TOPICS: Topic[] = [
  {
    id: 'chu-de-1',
    number: 1,
    title: 'Chủ đề 1: Máy tính và xã hội tri thức',
    description: 'Thông tin, dữ liệu, hệ nhị phân, dữ liệu lôgic, số hóa âm thanh/hình ảnh và sử dụng thiết bị số thông dụng.',
    lessonIds: ['bai-1', 'bai-2', 'bai-3', 'bai-4', 'bai-5', 'bai-6', 'bai-7'],
  },
  {
    id: 'chu-de-2',
    number: 2,
    title: 'Chủ đề 2: Mạng máy tính và Internet',
    description: 'Mạng LAN, Internet, điện toán đám mây, IoT, an toàn không gian mạng và khai thác tài nguyên Internet.',
    lessonIds: ['bai-8', 'bai-9', 'bai-10'],
  },
  {
    id: 'chu-de-3',
    number: 3,
    title: 'Chủ đề 3: Đạo đức, pháp luật và văn hóa trong môi trường số',
    description: 'Quy tắc ứng xử văn minh trên môi trường số, pháp luật mạng và nghĩa vụ tôn trọng bản quyền.',
    lessonIds: ['bai-11'],
  },
  {
    id: 'chu-de-4',
    number: 4,
    title: 'Chủ đề 4: Ứng dụng tin học',
    description: 'Thiết kế đồ họa vectơ với phần mềm Inkscape: đối tượng hình khối, phép ghép, đường cong Bézier, văn bản và xuất bản.',
    lessonIds: ['bai-12', 'bai-13', 'bai-14', 'bai-15'],
  },
  {
    id: 'chu-de-5',
    number: 5,
    title: 'Chủ đề 5: Giải quyết vấn đề với sự trợ giúp của máy tính',
    description: 'Lập trình Python: biến, vào ra, rẽ nhánh if, vòng lặp for/while, danh sách, xâu kí tự, hàm, phạm vi biến và kiểm thử gỡ lỗi.',
    lessonIds: [
      'bai-16', 'bai-17', 'bai-18', 'bai-19', 'bai-20', 'bai-21',
      'bai-22', 'bai-23', 'bai-24', 'bai-25', 'bai-26', 'bai-27',
      'bai-28', 'bai-29', 'bai-30', 'bai-31', 'bai-32',
    ],
  },
  {
    id: 'chu-de-6',
    number: 6,
    title: 'Chủ đề 6: Hướng nghiệp với tin học',
    description: 'Tìm hiểu nghề thiết kế đồ họa máy tính và nghề phát triển phần mềm trong kỉ nguyên số.',
    lessonIds: ['bai-33', 'bai-34'],
  },
];

export const LESSONS: Lesson[] = [...LESSONS_PART_1, ...LESSONS_PART_2];

export function getLessonById(lessonId: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === lessonId);
}

export function getTopicById(topicId: string): Topic | undefined {
  return TOPICS.find((t) => t.id === topicId);
}

export function getLessonsByTopic(topicId: string): Lesson[] {
  return LESSONS.filter((l) => l.topicId === topicId);
}
