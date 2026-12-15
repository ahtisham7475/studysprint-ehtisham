import Link from "next/link";
import { listDecks } from "@/lib/decks";
import CreateDeckForm from "./CreateDeckForm";

export const dynamic = "force-dynamic";

export default async function Home() {
  const decks = await listDecks();

  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="mb-6 text-3xl font-bold">StudySprint</h1>
      <CreateDeckForm />
      {decks.length === 0 ? (
        <p className="rounded border border-dashed border-gray-300 p-6 text-center text-gray-500">
          No decks yet.
        </p>
      ) : (
        <ul className="space-y-2">
          {decks.map((deck) => (
            <li key={deck.id}>
              <Link
                href={`/decks/${deck.id}`}
                className="block rounded border border-gray-200 bg-white p-4 hover:border-gray-400"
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
