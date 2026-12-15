import { getSupabase } from "./supabase";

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
