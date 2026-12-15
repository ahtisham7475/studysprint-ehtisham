"use client";

import { useActionState } from "react";
import { createDeckAction, type CreateDeckState } from "./actions";

const initialState: CreateDeckState = { error: null, name: "", attempt: 0 };

export default function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, initialState);

  return (
    <form action={formAction} className="mb-6">
      <div className="flex gap-2">
        <input
          key={state.attempt}
          name="name"
          defaultValue={state.name}
          placeholder="New deck name"
          aria-label="Deck name"
          aria-invalid={state.error ? true : undefined}
          className="flex-1 rounded border border-gray-300 bg-white px-3 py-2"
        />
        <button
          type="submit"
          disabled={pending}
          className="rounded bg-gray-900 px-4 py-2 text-white hover:bg-gray-700 disabled:opacity-50"
        >
          Create
        </button>
      </div>
      {state.error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {state.error}
        </p>
      )}
    </form>
  );
}
