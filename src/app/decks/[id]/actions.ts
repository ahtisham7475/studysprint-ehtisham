"use server";

import { revalidatePath } from "next/cache";
import { createCard } from "@/lib/decks";
import { validateCard, type CardErrors } from "@/lib/core/validate";

// `attempt` changes on every submission so the inputs re-apply the typed text
// even when the same invalid text is submitted twice.
export type AddCardState = {
  errors: CardErrors;
  formError: string | null;
  front: string;
  back: string;
  attempt: number;
};

export async function addCardAction(
  deckId: string,
  prev: AddCardState,
  formData: FormData,
): Promise<AddCardState> {
  const attempt = prev.attempt + 1;
  const rawFront = formData.get("front");
  const rawBack = formData.get("back");
  const front = typeof rawFront === "string" ? rawFront : "";
  const back = typeof rawBack === "string" ? rawBack : "";

  const result = validateCard({ front: rawFront, back: rawBack });
  if (!result.ok) return { errors: result.errors, formError: null, front, back, attempt };

  try {
    await createCard(deckId, result.value.front, result.value.back);
  } catch {
    return { errors: {}, formError: "Could not save card. Try again.", front, back, attempt };
  }
  revalidatePath(`/decks/${deckId}`);
  return { errors: {}, formError: null, front: "", back: "", attempt };
}
