"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import type { StudyCard } from "@/lib/core/leitner";
import { answerCardAction } from "./actions";

const face =
  "flip-face flex min-h-64 items-center justify-center rounded-3xl border border-line px-6 py-10 text-center font-serif text-2xl leading-relaxed break-words shadow-[0_1px_0_rgba(35,32,28,0.04),0_18px_40px_-20px_rgba(35,32,28,0.28)] sm:min-h-80 sm:px-10 sm:text-3xl";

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
      <div className="rounded-3xl border border-line bg-surface px-6 py-12 text-center">
        <p className="mb-6 font-serif text-3xl font-semibold">Session complete</p>
        <Link href={`/decks/${deckId}`} className="btn-primary">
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
      <div className="mb-3 flex items-center gap-3">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line" aria-hidden="true">
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-500"
            style={{ width: `${(index / queue.length) * 100}%` }}
          />
        </div>
        <p className="shrink-0 text-sm text-muted">
          Card {index + 1} of {queue.length}
        </p>
      </div>

      <div className="flip mb-5">
        <div className="flip-inner" data-flipped={revealed}>
          <div className={`${face} bg-surface`} aria-hidden={revealed}>
            {card.front}
          </div>
          <div className={`${face} flip-back bg-accent/10`} aria-hidden={!revealed}>
            {card.back}
          </div>
        </div>
      </div>

      {error && (
        <p role="alert" className="error-text mb-3">
          {error}
        </p>
      )}

      {!revealed ? (
        <button type="button" onClick={() => setRevealed(true)} className="btn-primary min-h-14 w-full text-lg">
          Show answer
        </button>
      ) : (
        <div className="flex gap-3">
          <button
            type="button"
            disabled={pending}
            onClick={() => answer(false)}
            className="btn-quiet min-h-14 flex-1 text-lg"
          >
            Missed it
          </button>
          <button
            type="button"
            disabled={pending}
            onClick={() => answer(true)}
            className="btn-primary min-h-14 flex-1 text-lg"
          >
            Got it
          </button>
        </div>
      )}
    </div>
  );
}
