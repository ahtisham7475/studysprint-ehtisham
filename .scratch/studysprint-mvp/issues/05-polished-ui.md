# 05: Polished UI

**What to build:** A visual pass over the whole app so it feels like a calm study tool. Build it with the frontend-design skill. This ticket makes visual changes only: no new features, no behaviour changes, no new routes, and no changes to the data, validation or Leitner logic.

Design direction:
- A calm study app with a warm off-white background and one strong accent colour used consistently for primary actions and highlights.
- In study mode, a big, readable card in the centre of the screen. It flips to show the answer when I click "Show answer".
- Clear, large "Got it" and "Missed it" buttons that are easy to tell apart and easy to tap.
- Everything must work on a phone screen.

Per the project rules, ask before adding any npm package. Prefer Tailwind and CSS for the flip, and show a plan and wait for approval before coding.

**Blocked by:** 04 (Study session with Leitner boxes)

**Status:** ready-for-agent

- [ ] The background is a warm off-white and the app uses one strong accent colour consistently
- [ ] The deck list, deck page and study page share one consistent look
- [ ] In study mode the card is large, centred and easy to read, with the front shown first
- [ ] Clicking "Show answer" flips the card to show the back
- [ ] "Got it" and "Missed it" are clearly labelled, visually distinct and large enough to tap
- [ ] Form errors, empty states, the disabled Study button and "Session complete" are all styled and legible
- [ ] Text has enough contrast to read, and interactive elements show a visible focus state
- [ ] All pages are usable at a phone width of about 375px, with no horizontal scrolling and tap targets that are big enough
- [ ] No behaviour changed: all existing tests still pass, and `npm run lint` and `npm run build` pass
- [ ] Manual smoke test on the live Vercel URL, on desktop and at phone width: create a deck, add cards, study through them, and see "Session complete"
