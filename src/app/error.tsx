"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto max-w-2xl p-8 text-center">
      <h1 className="mb-4 text-2xl font-bold">Something went wrong</h1>
      <p className="mb-6 text-gray-500">We couldn&apos;t load your decks.</p>
      <button
        onClick={reset}
        className="rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-700"
      >
        Try again
      </button>
    </main>
  );
}
