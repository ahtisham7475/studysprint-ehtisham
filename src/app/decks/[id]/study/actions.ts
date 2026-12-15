"use server";

import { revalidatePath } from "next/cache";
import { applyAnswer } from "@/lib/decks";
import { isUuid } from "@/lib/core/validate";

export type AnswerResult = { ok: true } | { ok: false; error: string };

export async function answerCardAction(cardId: unknown, correct: unknown): Promise<AnswerResult> {
  if (!isUuid(cardId) || typeof correct !== "boolean") {
    return { ok: false, error: "Invalid answer" };
  }
  try {
    const { deckId } = await applyAnswer(cardId, correct);
    // Refresh the deck page's box numbers. The study page is deliberately not revalidated,
    // so the session order stays fixed once it has started.
    revalidatePath(`/decks/${deckId}`);
    return { ok: true };
  } catch {
    return { ok: false, error: "Could not save your answer. Try again." };
  }
}
