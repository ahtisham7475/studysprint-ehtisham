// Pure Leitner-box rules. No database, React or Next.js knowledge.

export const MIN_BOX = 1;
export const MAX_BOX = 5;

export type StudyCard = {
  id: string;
  front: string;
  back: string;
  box: number;
  created_at: string | null;
};

/** Correct answer: up one box, capped at 5. Wrong answer: back to box 1. */
export function nextBox(box: number, correct: boolean): number {
  if (!correct) return MIN_BOX;
  return Math.min(box + 1, MAX_BOX);
}

/**
 * Study order: box ascending, then created_at ascending (oldest first).
 * Cards with no created_at come last within their box. Does not mutate the input;
 * ties keep their original order (Array.prototype.sort is stable).
 */
export function orderCards<T extends Pick<StudyCard, "box" | "created_at">>(cards: readonly T[]): T[] {
  return [...cards].sort((a, b) => {
    if (a.box !== b.box) return a.box - b.box;
    if (a.created_at === b.created_at) return 0;
    if (a.created_at === null) return 1;
    if (b.created_at === null) return -1;
    return a.created_at < b.created_at ? -1 : 1;
  });
}
