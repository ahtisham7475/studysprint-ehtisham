# 02: Create a deck

**What to build:** A visitor can create a deck by typing a name on the home page, and the new deck appears in the list. The name is validated on the server: trimmed, required, and at most 80 characters. Validation is pure logic, written test-first, and returns the exact messages from the spec. On failure the form shows the message and keeps what the visitor typed.

Show a plan and wait for approval before coding.

**Blocked by:** 01 (Scaffold, deck list and first deploy)

**Status:** ready-for-agent

- [ ] Tests are written first for deck name validation, covering empty, whitespace-only, exactly 80 characters (accepted), 81 characters (rejected) and trimming
- [ ] Given the create-deck form, when I save an empty name, then the page shows "Name is required" and no deck is created
- [ ] Given the create-deck form, when I save a name of 81 characters, then the page shows "Name must be 80 characters or fewer" and no deck is created
- [ ] A valid name creates the deck and it appears in the deck list
- [ ] Validation runs on the server, not only in the browser
- [ ] The text I typed stays in the form when validation fails
- [ ] Verified on the deployed Vercel URL
