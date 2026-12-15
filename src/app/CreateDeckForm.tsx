"use client";

import { useActionState } from "react";
import { createDeckAction, type CreateDeckState } from "./actions";

const initialState: CreateDeckState = { error: null, name: "", attempt: 0 };

export default function CreateDeckForm() {
  const [state, formAction, pending] = useActionState(createDeckAction, initialState);

  return (
    <form action={formAction} className="mb-8">
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <input
          key={state.attempt}
          name="name"
          defaultValue={state.name}
          placeholder="New deck name"
          aria-label="Deck name"
          aria-invalid={state.error ? true : undefined}
          className="field flex-1"
        />
        <button type="submit" disabled={pending} className="btn-primary">
          Create
        </button>
      </div>
      {state.error && (
        <p role="alert" className="error-text">
          {state.error}
        </p>
      )}
    </form>
  );
}
