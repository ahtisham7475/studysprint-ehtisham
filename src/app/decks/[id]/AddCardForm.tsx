"use client";

import { useActionState } from "react";
import { addCardAction, type AddCardState } from "./actions";

const initialState: AddCardState = { errors: {}, formError: null, front: "", back: "", attempt: 0 };

export default function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(addCardAction.bind(null, deckId), initialState);
  const field = "w-full rounded border border-gray-300 bg-white px-3 py-2";

  return (
    <form action={formAction} className="mb-6 space-y-3">
      <div>
        <input
          key={`front-${state.attempt}`}
          name="front"
          defaultValue={state.front}
          placeholder="Front (question)"
          aria-label="Front"
          aria-invalid={state.errors.front ? true : undefined}
          className={field}
        />
        {state.errors.front && (
          <p role="alert" className="mt-1 text-sm text-red-600">{state.errors.front}</p>
        )}
      </div>
      <div>
        <input
          key={`back-${state.attempt}`}
          name="back"
          defaultValue={state.back}
          placeholder="Back (answer)"
          aria-label="Back"
          aria-invalid={state.errors.back ? true : undefined}
          className={field}
        />
        {state.errors.back && (
          <p role="alert" className="mt-1 text-sm text-red-600">{state.errors.back}</p>
        )}
      </div>
      {state.formError && <p role="alert" className="text-sm text-red-600">{state.formError}</p>}
      <button
        type="submit"
        disabled={pending}
        className="rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-700 disabled:opacity-50"
      >
        Add card
      </button>
    </form>
  );
}
