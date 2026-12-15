Status: ready-for-agent

# StudySprint MVP

## Problem Statement

I want to memorise material using flashcards, but I have no quick way to keep my questions and answers in one place and drill the ones I know least. Paper cards and generic note apps don't track which cards I keep getting wrong, so I waste time re-reading cards I already know. I don't want to create an account just to try it.

## Solution

A small web app with no login. I create a **deck**, add **cards** to it (front = question, back = answer), and study the deck. Study uses **Leitner boxes**: every card sits in a box from 1 to 5. A correct answer moves the card up one box (max 5), and a wrong answer sends it back to box 1. Cards in lower boxes are shown first, so the cards I know least come up before the ones I know best.

All data is global and shared: there are no accounts and no per-user separation.

## User Stories

1. As a learner, I want to see a list of all decks on the home page, so that I can pick one to work on.
2. As a learner, I want to see an empty state when no decks exist yet, so that I know what to do first.
3. As a learner, I want to create a deck by giving it a name, so that I can group related cards.
4. As a learner, I want the deck name to be required, so that I don't end up with unnamed decks.
5. As a learner, I want a deck name over 80 characters to be rejected with a clear message, so that I know why it failed.
6. As a learner, I want to open a deck, so that I can see and manage its cards.
7. As a learner, I want to add a card with a front and a back, so that I can build up my study material.
8. As a learner, I want the front to be required, so that I never create a card with no question.
9. As a learner, I want the back to be required, so that I never create a card with no answer.
10. As a learner, I want a front or back over 200 characters to be rejected with a clear message, so that I can shorten it.
11. As a learner, I want the text I typed to stay in the form when validation fails, so that I don't have to retype it.
12. As a learner, I want input that is only spaces to count as empty, so that I can't save blank cards.
13. As a learner, I want a new card to start in box 1, so that it is studied first.
14. As a learner, I want to see the list of cards in a deck with the front text and current box number, so that I can see my progress.
15. As a learner, I want a deck with no cards to show an empty state, so that I know to add some.
16. As a learner, I want the Study button disabled when a deck has no cards, so that I can't start a session with nothing to study.
17. As a learner, I want to start a study session from a deck, so that I can practise.
18. As a learner, I want to see one card at a time with only the front showing, so that I can try to recall the answer first.
19. As a learner, I want a "Show answer" button that reveals the back, so that I can check myself.
20. As a learner, I want "Got it" and "Missed it" buttons only after the answer is revealed, so that I judge myself honestly.
21. As a learner, I want "Got it" to move the card up one box, so that I see it less often as I learn it.
22. As a learner, I want a card in box 5 to stay in box 5 when I get it right, so that the box never goes above 5.
23. As a learner, I want "Missed it" to send the card back to box 1, so that I practise it again soon.
24. As a learner, I want cards in lower boxes shown first, so that I spend time on what I know least.
25. As a learner, I want cards in the same box shown in the order they were created, so that the order is predictable.
26. As a learner, I want each card shown once per session, so that a session has a clear end.
27. As a learner, I want the session order fixed when the session starts, so that cards don't shuffle or repeat mid-session.
28. As a learner, I want my answers saved as I go, so that closing the tab mid-session doesn't lose progress.
29. As a learner, I want to see "Session complete" after the last card, so that I know I'm done.
30. As a learner, I want a link back to the deck from the completion screen, so that I can continue or add cards.
31. As a learner, I want a link back to the deck list from a deck page, so that I can move around easily.
32. As a learner, I want the app to work in a phone browser, so that I can study away from my desk.
33. As a developer, I want the database secret key kept on the server only, so that nobody can read or write data directly from the browser.
34. As a developer, I want all input validated on the server, so that bad data can't get in even if the client is bypassed.

## Implementation Decisions

- **Stack:** Next.js (App Router, TypeScript), Tailwind, Supabase Postgres, deployed on Vercel. No login, no AI, no paid APIs.
- **Data model** (already defined in the project's schema script, which is the source of truth):
  - **Deck:** id, name (required, 1–80 characters), created_at.
  - **Card:** id, deck (cascade on deck delete), front (required, 1–200 characters), back (required, 1–200 characters), box (integer 1–5, default 1), created_at.
  - There is no review-history table. The box number is the only study state.
- **Access model:** The browser never talks to Supabase. All reads and writes go through Next.js server code (server actions), using the server-only secret key. Row Level Security stays enabled with no policies. The secret key is never imported into a client component.
- **Validation:** Done on the server. Names and card text are trimmed first, then checked for non-empty and maximum length (80 for deck names, 200 for card front and back). Validation returns field-level error messages that the UI shows next to the form. The database constraints are a second line of defence, not the primary one.
- **Core module (pure, no I/O):**
  - Next box after an answer: correct moves up one box, capped at 5; wrong returns to 1.
  - Study order: sort by box ascending, then created_at ascending. Ties on both keep a stable, deterministic order.
  - Input validation for deck names and cards.
  - This module has no knowledge of Supabase, React or Next.js.
- **Study session behaviour:**
  - The order is computed once when the session starts, from a snapshot of the deck's cards.
  - Each card is shown once. A missed card does not reappear in the same session.
  - Each answer is persisted immediately through a server action that applies the box rule.
  - When no cards remain, show "Session complete" with a link back to the deck.
  - The session position lives in the UI; there is no server-side session record.
- **Pages:** deck list with a create-deck form; deck page with the card list, add-card form and Study button; study page.
- **Scheduling:** There is no time-based scheduling. No due dates, no review intervals and no "due only" filter.
- **Ordering of build work:** Core module with tests first, then the database access layer, then pages. Deploy to Vercel as soon as the first page works, not at the end.

## Testing Decisions

- **Good tests** assert external behaviour through the module's public functions (inputs in, outputs out). They don't assert on internals or call order, and they need no mocks.
- **One seam:** the pure core module (box transition, study ordering, validation). This is the highest seam that holds real logic, and it needs no database.
- **Cases to cover:**
  - Box transition: correct from every box 1–4 moves up one; correct from 5 stays at 5; wrong from every box returns to 1.
  - Ordering: lower boxes come first; within a box, earlier created_at comes first; the input array is not mutated; an empty list returns an empty list.
  - Validation: empty and whitespace-only values are rejected; values at exactly the limit (80 / 200) are accepted; values one over are rejected; surrounding whitespace is trimmed.
- Tests are written before the implementation. A test is never deleted or weakened to make it pass.
- **Not covered by automated tests:** the database access layer, server actions and UI. These get a manual smoke test: create a deck, add cards, study, and see "Session complete", on the deployed Vercel URL.
- **Prior art:** none. The repository has no code yet. This is the first test setup (Vitest).

## Out of Scope

- Login, accounts, and per-user or per-browser ownership of decks.
- Editing or renaming decks; deleting decks.
- Editing cards; deleting cards. A typo is a known limitation.
- Right/wrong summary screen, statistics, streaks and review history.
- Time-based scheduling, due dates and review intervals.
- Random ordering within a box.
- Images, markdown, rich text, import/export, tags and search.
- AI features of any kind.
- End-to-end browser tests.

## Further Notes

- The shared global data means anyone with the URL can add cards to any deck. This is accepted for the MVP.
- Stretch goals, only if time remains: card delete, then anonymous per-browser ownership.
- No glossary or ADRs exist yet. This spec uses: **Deck**, **Card**, **Box** (Leitner box, 1–5) and **Study session**.
- Setup steps outside the code (Supabase, environment variables, Vercel) are in the setup runbook in the docs folder.

## Acceptance Criteria

Messages are exact, including capitalisation and no trailing full stop.

1. Given the add-card form, when I save a card with an empty front, then the page shows "Front is required" and no card is created.
2. Given the add-card form, when I save a card with an empty back, then the page shows "Back is required" and no card is created.
3. Given the create-deck form, when I save a deck with an empty name, then the page shows "Name is required" and no deck is created.
4. Given the add-card form, when I save a card whose back is 201 characters, then the page shows "Back must be 200 characters or fewer" and no card is created.
5. Given the add-card form, when I save a card whose front is 201 characters, then the page shows "Front must be 200 characters or fewer" and no card is created.
6. Given the create-deck form, when I save a deck whose name is 81 characters, then the page shows "Name must be 80 characters or fewer" and no deck is created.
7. Given a card in box 2 during a study session, when I click "Got it", then the card is in box 3.
8. Given a card in box 5 during a study session, when I click "Got it", then the card is still in box 5.
9. Given a card in box 4 during a study session, when I click "Missed it", then the card is in box 1.
10. Given a deck with cards in boxes 3, 1 and 2, when I start a study session, then the box 1 card is shown first.
11. Given a deck with no cards, when I open the deck page, then the Study button is disabled.
12. Given a study session on the last card, when I answer it, then the page shows "Session complete" and a link back to the deck.

## Leitner Rules

| Box | Got it | Missed it |
|---|---|---|
| 1 | Moves to box 2 | Stays in box 1 |
| 2 | Moves to box 3 | Moves to box 1 |
| 3 | Moves to box 4 | Moves to box 1 |
| 4 | Moves to box 5 | Moves to box 1 |
| 5 | Stays in box 5 | Moves to box 1 |

New cards start in box 1.

**Study order:**
1. Sort cards by box, ascending: box 1 first, then 2, 3, 4, 5.
2. Within the same box, sort by `created_at`, ascending (oldest first).
3. The order is fixed when the session starts, and each card is shown once.
