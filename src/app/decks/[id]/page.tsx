import Link from "next/link";
import { notFound } from "next/navigation";
import { getDeck, listCards } from "@/lib/decks";
import AddCardForm from "./AddCardForm";

export const dynamic = "force-dynamic";

export default async function DeckPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const deck = await getDeck(id);
  if (!deck) notFound();
  const cards = await listCards(id);

  return (
    <main className="mx-auto w-full max-w-xl px-5 py-10 sm:py-16">
      <Link href="/" className="back-link">
        &larr; All decks
      </Link>
      <div className="mt-5 mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="min-w-0 break-words font-serif text-3xl font-semibold tracking-tight">
          {deck.name}
        </h1>
        {cards.length === 0 ? (
          <button type="button" disabled className="btn-primary">
            Study
          </button>
        ) : (
          <Link href={`/decks/${deck.id}/study`} className="btn-primary">
            Study
          </Link>
        )}
      </div>
      <AddCardForm deckId={deck.id} />
      {cards.length === 0 ? (
        <p className="empty">No cards yet. Add your first card above.</p>
      ) : (
        <ul className="space-y-2.5">
          {cards.map((card) => (
            <li key={card.id} className="row">
              <span className="min-w-0 break-words font-serif text-lg">{card.front}</span>
              <span className="shrink-0 rounded-full border border-line px-2.5 py-0.5 text-sm text-muted">
                Box {card.box}
              </span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
