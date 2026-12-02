import type { CognitiveLevel, Question } from '../types/learning';
import { QUESTIONS_PART_1 } from './questionBank_part1';
import { QUESTIONS_PART_2 } from './questionBank_part2';

export const OFFICIAL_QUESTIONS: Question[] = [
  ...QUESTIONS_PART_1.map((q) => ({ ...q, source: 'official' as const })),
  ...QUESTIONS_PART_2.map((q) => ({ ...q, source: 'official' as const })),
];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export interface ExamGenerationResult {
  questions: Question[];
  supplementedFromAllTopics: boolean;
  distribution: Record<CognitiveLevel, number>;
}

/**
 * Generates an exam strictly matching the required 40% / 30% / 30% cognitive-level distribution:
 * - 10 questions: 4 Nhận biết, 3 Thông hiểu, 3 Vận dụng
 * - 20 questions: 8 Nhận biết, 6 Thông hiểu, 6 Vận dụng
 * - 30 questions: 12 Nhận biết, 9 Thông hiểu, 9 Vận dụng
 */
export function generateStratifiedExam(
  allQuestions: Question[],
  totalCount: 10 | 20 | 30,
  topicId?: string
): ExamGenerationResult {
  const targets: Record<CognitiveLevel, number> =
    totalCount === 10
      ? { 'Nhận biết': 4, 'Thông hiểu': 3, 'Vận dụng': 3 }
      : totalCount === 20
      ? { 'Nhận biết': 8, 'Thông hiểu': 6, 'Vận dụng': 6 }
      : { 'Nhận biết': 12, 'Thông hiểu': 9, 'Vận dụng': 9 };

  const primaryPool =
    topicId && topicId !== 'all'
      ? allQuestions.filter((q) => q.topicId === topicId)
      : allQuestions;

  const selected: Question[] = [];
  const usedIds = new Set<string>();
  let supplementedFromAllTopics = false;

  const levels: CognitiveLevel[] = ['Nhận biết', 'Thông hiểu', 'Vận dụng'];

  for (const level of levels) {
    const needed = targets[level];
    const primaryCandidates = shuffleArray(
      primaryPool.filter((q) => q.level === level && !usedIds.has(q.id))
    );

    const pickedPrimary = primaryCandidates.slice(0, needed);
    for (const q of pickedPrimary) {
      selected.push(q);
      usedIds.add(q.id);
    }

    const remaining = needed - pickedPrimary.length;
    if (remaining > 0) {
      supplementedFromAllTopics = true;
      const fallbackCandidates = shuffleArray(
        allQuestions.filter((q) => q.level === level && !usedIds.has(q.id))
      ).slice(0, remaining);
      for (const q of fallbackCandidates) {
        selected.push(q);
        usedIds.add(q.id);
      }
    }
  }

  // Keep slight grouping or natural shuffle while preserving exact distribution
  return {
    questions: shuffleArray(selected),
    supplementedFromAllTopics,
    distribution: targets,
  };
}
