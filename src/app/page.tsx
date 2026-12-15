import Link from "next/link";
import { listDecks } from "@/lib/decks";
import CreateDeckForm from "./CreateDeckForm";

export const dynamic = "force-dynamic";

export default async function Home() {
  const decks = await listDecks();

  return (
    <main className="mx-auto w-full max-w-xl px-5 py-10 sm:py-16">
      <h1 className="font-serif text-4xl font-semibold tracking-tight">StudySprint</h1>
      <p className="mt-2 mb-8 text-muted">Cards you miss come back sooner.</p>
      <CreateDeckForm />
      {decks.length === 0 ? (
        <p className="empty">No decks yet. Name your first deck above.</p>
      ) : (
        <ul className="space-y-2.5">
          {decks.map((deck) => (
            <li key={deck.id}>
              <Link
                href={`/decks/${deck.id}`}
                className="row font-medium transition-colors hover:border-accent"
              >
                {deck.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
