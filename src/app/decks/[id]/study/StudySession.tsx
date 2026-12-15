"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import type { StudyCard } from "@/lib/core/leitner";
import { answerCardAction } from "./actions";

export default function StudySession({ deckId, cards }: { deckId: string; cards: StudyCard[] }) {
  // The queue is captured once and never re-read from props, so the order is fixed
  // for the whole session and each card is shown exactly once.
  const [queue] = useState(cards);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  if (index >= queue.length) {
    return (
      <div className="rounded border border-gray-200 bg-white p-8 text-center">
        <p className="mb-4 text-2xl font-semibold">Session complete</p>
        <Link
          href={`/decks/${deckId}`}
          className="inline-block rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-700"
        >
          Back to deck
        </Link>
      </div>
    );
  }

  const card = queue[index];

  function answer(correct: boolean) {
    setError(null);
    startTransition(async () => {
      const result = await answerCardAction(card.id, correct);
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setRevealed(false);
      setIndex((i) => i + 1);
    });
  }

  return (
    <div>
      <p className="mb-2 text-sm text-gray-500">
        Card {index + 1} of {queue.length}
      </p>
      <div className="mb-4 rounded border border-gray-200 bg-white p-8 text-center">
        <p className="text-xl">{card.front}</p>
        {revealed && <p className="mt-6 border-t border-gray-200 pt-6 text-xl text-gray-700">{card.back}</p>}
      </div>
      {error && (
        <p role="alert" className="mb-3 text-sm text-red-600">
          {error}
        </p>
      )}
      {!revealed ? (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="w-full rounded bg-gray-900 px-4 py-3 text-white hover:bg-gray-700"
        >
          Show answer
        </button>
      ) : (
        <div className="flex gap-3">
          <button
            type="button"
            disabled={pending}
            onClick={() => answer(true)}
            className="flex-1 rounded bg-green-700 px-4 py-3 text-white hover:bg-green-600 disabled:opacity-50"
          >
            Got it
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => answer(false)}
            className="flex-1 rounded bg-red-700 px-4 py-3 text-white hover:bg-red-600 disabled:opacity-50"
          >
            Missed it
          </button>
        </div>
      )}
    </div>
  );
}
