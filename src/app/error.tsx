"use client";

export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="mx-auto w-full max-w-xl px-5 py-16 text-center">
      <h1 className="font-serif text-3xl font-semibold">Something went wrong</h1>
      <p className="mt-3 mb-8 text-muted">We couldn&apos;t load this page. Check your connection and try again.</p>
      <button onClick={reset} className="btn-primary">
        Try again
      </button>
    </main>
  );
}
