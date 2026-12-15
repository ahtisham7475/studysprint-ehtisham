# 03: Deck page: add cards and list them

**What to build:** A visitor opens a deck from the list and lands on its page. There they can add a card with a front and a back, and see every card in the deck with its front text and current box number. New cards start in box 1. A deck with no cards shows an empty state and has its Study button disabled. The page links back to the deck list. Card validation is pure logic, written test-first, with the exact messages from the spec.

Show a plan and wait for approval before coding.

**Blocked by:** 02 (Create a deck)

**Status:** ready-for-agent

- [ ] Tests are written first for card validation, covering empty, whitespace-only, exactly 200 characters (accepted), 201 characters (rejected) and trimming, for both front and back
- [ ] Given the add-card form, when I save an empty front, then the page shows "Front is required" and no card is created
- [ ] Given the add-card form, when I save an empty back, then the page shows "Back is required" and no card is created
- [ ] Given the add-card form, when I save a front of 201 characters, then the page shows "Front must be 200 characters or fewer" and no card is created
- [ ] Given the add-card form, when I save a back of 201 characters, then the page shows "Back must be 200 characters or fewer" and no card is created
- [ ] A valid card is saved in box 1 and appears in the card list with its front and box number
- [ ] The text I typed stays in the form when validation fails
- [ ] Given a deck with no cards, when I open the deck page, then an empty state is shown and the Study button is disabled
- [ ] Given a deck with at least one card, the Study button is enabled
- [ ] A link on the deck page returns to the deck list
- [ ] Validation runs on the server, not only in the browser
- [ ] Verified on the deployed Vercel URL
