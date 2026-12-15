import { getSupabase } from "./supabase";
import { isUuid } from "./core/validate";

export type Deck = { id: string; name: string; created_at: string | null };

export async function listDecks(): Promise<Deck[]> {
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, created_at")
    .order("created_at", { ascending: false, nullsFirst: false });
  if (error) throw new Error(`Failed to load decks: ${error.message}`);
  return data ?? [];
}

export async function createDeck(name: string): Promise<void> {
  const { error } = await getSupabase().from("decks").insert({ name });
  if (error) throw new Error(`Failed to create deck: ${error.message}`);
}

export type Card = { id: string; front: string; back: string; box: number; created_at: string | null };

export async function getDeck(id: string): Promise<Deck | null> {
  // A malformed id can never match a row; answer "not found" instead of a database error.
  if (!isUuid(id)) return null;
  const { data, error } = await getSupabase()
    .from("decks")
    .select("id, name, created_at")
    .eq("id", id)
    .maybeSingle();
  if (error) throw new Error(`Failed to load deck: ${error.message}`);
  return data;
}

export async function listCards(deckId: string): Promise<Card[]> {
  const { data, error } = await getSupabase()
    .from("cards")
    .select("id, front, back, box, created_at")
    .eq("deck_id", deckId)
    .order("created_at", { ascending: true, nullsFirst: false });
  if (error) throw new Error(`Failed to load cards: ${error.message}`);
  return data ?? [];
}

// New cards start in box 1 (the column default); the box is never set from user input.
export async function createCard(deckId: string, front: string, back: string): Promise<void> {
  const { error } = await getSupabase().from("cards").insert({ deck_id: deckId, front, back });
  if (error) throw new Error(`Failed to create card: ${error.message}`);
}
