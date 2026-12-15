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
    <main className="mx-auto w-full max-w-xl px-5 py-8 sm:py-14">
      <Link href={`/decks/${deck.id}`} className="back-link">
        &larr; Back to {deck.name}
      </Link>
      <h1 className="mt-5 mb-6 break-words font-serif text-2xl font-semibold tracking-tight">
        Study: {deck.name}
      </h1>
      {cards.length === 0 ? (
        <p className="empty">This deck has no cards to study. Add some cards first.</p>
      ) : (
        <StudySession deckId={deck.id} cards={cards} />
      )}
    </main>
  );
}
