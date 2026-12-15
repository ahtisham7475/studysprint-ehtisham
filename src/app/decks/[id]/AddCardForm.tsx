"use client";

import { useActionState } from "react";
import { addCardAction, type AddCardState } from "./actions";

const initialState: AddCardState = { errors: {}, formError: null, front: "", back: "", attempt: 0 };

export default function AddCardForm({ deckId }: { deckId: string }) {
  const [state, formAction, pending] = useActionState(addCardAction.bind(null, deckId), initialState);

  return (
    <form action={formAction} className="mb-8 space-y-3">
      <div>
        <input
          key={`front-${state.attempt}`}
          name="front"
          defaultValue={state.front}
          placeholder="Front (question)"
          aria-label="Front"
          aria-invalid={state.errors.front ? true : undefined}
          className="field"
        />
        {state.errors.front && (
          <p role="alert" className="error-text">
            {state.errors.front}
          </p>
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
          className="field"
        />
        {state.errors.back && (
          <p role="alert" className="error-text">
            {state.errors.back}
          </p>
        )}
      </div>
      {state.formError && (
        <p role="alert" className="error-text">
          {state.formError}
        </p>
      )}
      <button type="submit" disabled={pending} className="btn-primary w-full sm:w-auto">
        Add card
      </button>
    </form>
  );
}
