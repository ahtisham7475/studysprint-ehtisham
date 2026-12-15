import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck, listCards } from "@/lib/decks";
import { orderCards } from "@/lib/core/leitner";
import StudySession from "./StudySession";

export const dynamic = "force-dynamic";

export default async function StudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();

  // The order is computed once, here, when the session starts.
  const cards = orderCards(await listCards(id));

  return (
    <main className="mx-auto max-w-2xl p-8">
      <Link href={`/decks/${deck.id}`} className="text-sm text-gray-600 underline">
        &larr; Back to {deck.name}
      </Link>
      <h1 className="mt-4 mb-6 text-3xl font-bold">Study: {deck.name}</h1>
      {cards.length === 0 ? (
        <p className="rounded border border-dashed border-gray-300 p-6 text-center text-gray-500">
          This deck has no cards to study. Add some cards first.
        </p>
      ) : (
        <StudySession deckId={deck.id} cards={cards} />
      )}
    </main>
  );
}
