# 04: Study session with Leitner boxes

**What to build:** From a deck with cards, a visitor starts a study session. The cards are ordered once at the start: box ascending, then `created_at` ascending. They see one card at a time, front first. "Show answer" reveals the back, and only then do "Got it" and "Missed it" appear. "Got it" moves the card up one box (capped at 5) and "Missed it" sends it back to box 1. Each answer is saved immediately. Each card is shown once, and a missed card does not come back in the same session. After the last card the page shows "Session complete" with a link back to the deck.

The Leitner rules (the next-box transition and the study ordering) are pure logic, written test-first, with no database, React or Next.js knowledge. Use the Leitner Rules table in the spec.

Show a plan and wait for approval before coding.

**Blocked by:** 03 (Deck page: add cards and list them)

**Status:** ready-for-agent

- [ ] Tests are written first for the box transition: correct from boxes 1 to 4 moves up one, correct from 5 stays at 5, and wrong from every box returns to 1
- [ ] Tests are written first for the study order: lower boxes first, then earlier `created_at` within a box, the input is not mutated, and an empty list gives an empty list
- [ ] Given a card in box 2, when I click "Got it", then the card is in box 3
- [ ] Given a card in box 5, when I click "Got it", then the card is still in box 5
- [ ] Given a card in box 4, when I click "Missed it", then the card is in box 1
- [ ] Given a deck with cards in boxes 3, 1 and 2, when I start a study session, then the box 1 card is shown first
- [ ] Only the front is visible until I click "Show answer"; "Got it" and "Missed it" appear only after the answer is revealed
- [ ] The order is fixed when the session starts, and each card is shown once per session
- [ ] Each answer is saved immediately, and the box change is applied on the server
- [ ] Given a study session on the last card, when I answer it, then the page shows "Session complete" and a link back to the deck
- [ ] There is no right/wrong summary and no statistics anywhere
- [ ] `npm test`, `npm run lint` and `npm run build` pass
- [ ] The study flow works on the deployed Vercel URL
