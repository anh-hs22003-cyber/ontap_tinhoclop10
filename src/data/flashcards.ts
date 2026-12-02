import type { FlashcardItem } from '../types/learning';
import { LESSONS } from './curriculum';

/**
 * Generates comprehensive terminology and concept flashcards directly from
 * every lesson's verified keyConcepts and core knowledge (68+ flashcards across all 34 lessons).
 */
export const FLASHCARDS: FlashcardItem[] = LESSONS.flatMap((lesson) => {
  const fromConcepts: FlashcardItem[] = lesson.summary.keyConcepts.map((kc, idx) => ({
    id: `fc-${lesson.id}-${idx + 1}`,
    topicId: lesson.topicId,
    lessonId: lesson.id,
    front: kc.term,
    back: kc.definition,
    example: lesson.summary.realWorldExamples[0]?.title
      ? `Ví dụ (${lesson.title}): ${lesson.summary.realWorldExamples[0].title}`
      : undefined,
  }));

  // Ensure every lesson has at least 2 flashcards by adding a core takeaway card if needed
  if (fromConcepts.length < 2) {
    fromConcepts.push({
      id: `fc-${lesson.id}-takeaway`,
      topicId: lesson.topicId,
      lessonId: lesson.id,
      front: `Điểm trọng tâm cần nhớ của ${lesson.title}?`,
      back: lesson.summary.takeaways[0] || lesson.shortDesc,
      example: lesson.summary.realWorldExamples[0]?.description,
    });
  }

  return fromConcepts;
});
