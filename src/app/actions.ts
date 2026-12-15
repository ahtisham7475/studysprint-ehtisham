"use server";

import { revalidatePath } from "next/cache";
import { createDeck } from "@/lib/decks";
import { validateDeckName } from "@/lib/core/validate";

// `attempt` changes on every submission so the form can re-apply `name`
// even when the same text is submitted twice.
export type CreateDeckState = { error: string | null; name: string; attempt: number };

export async function createDeckAction(
  prev: CreateDeckState,
  formData: FormData,
): Promise<CreateDeckState> {
  const attempt = prev.attempt + 1;
  const value = formData.get("name");
  const typed = typeof value === "string" ? value : "";

  const result = validateDeckName(value);
  if (!result.ok) return { error: result.error, name: typed, attempt };

  try {
    await createDeck(result.value);
  } catch {
    return { error: "Could not create deck. Try again.", name: typed, attempt };
  }
  revalidatePath("/");
  return { error: null, name: "", attempt };
}
