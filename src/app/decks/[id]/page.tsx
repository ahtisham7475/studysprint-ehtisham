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
    <main className="mx-auto max-w-2xl p-8">
      <Link href="/" className="text-sm text-gray-600 underline">
        &larr; All decks
      </Link>
      <div className="mt-4 mb-6 flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">{deck.name}</h1>
        {cards.length === 0 ? (
          <button
            type="button"
            disabled
            className="rounded bg-gray-900 px-4 py-2 text-white opacity-50"
          >
            Study
          </button>
        ) : (
          <Link
            href={`/decks/${deck.id}/study`}
            className="rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-700"
          >
            Study
          </Link>
        )}
      </div>
      <AddCardForm deckId={deck.id} />
      {cards.length === 0 ? (
        <p className="rounded border border-dashed border-gray-300 p-6 text-center text-gray-500">
          No cards yet. Add your first card above.
        </p>
      ) : (
        <ul className="space-y-2">
          {cards.map((card) => (
            <li
              key={card.id}
              className="flex items-center justify-between gap-4 rounded border border-gray-200 bg-white p-4"
            >
              <span>{card.front}</span>
              <span className="shrink-0 rounded bg-gray-100 px-2 py-1 text-sm text-gray-600">
                Box {card.box}
              </span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
