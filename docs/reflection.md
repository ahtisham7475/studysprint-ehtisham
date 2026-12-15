# Reflection

**1. Where did you disagree with the AI, and why?**
The grill-me step recommended card deletion, a random order inside each box, and a right/wrong summary screen at the end. I said no to all three. The brief says adding cards is enough, so deletion only costs tests and time. Random order makes tests unreliable, so I chose a fixed order (box, then oldest first). A summary screen means stats, which are out of scope. I also corrected its deck-name limit from 200 to 80 to match the database.

**2. What did you cut, and why?**
Card delete, card editing, random ordering, the results summary and any statistics. Each adds screens, validation and tests without helping the core loop: make a deck, add cards, study them with Leitner boxes. Cutting them let me finish all five tickets with tests first.

**3. What bugs did the process catch?**
Review and tests caught four: typed text was lost after a second invalid submit; a file sent in place of text became "[object File]"; a malformed deck URL returned a 500 instead of a 404 (fixed test-first); and the database refused access with "permission denied" until the service role was granted rights on the tables.

**4. What is the difference between CLAUDE.md and a skill?**
CLAUDE.md holds always-on rules for this project (tests first, secrets only from the environment, validate on the server, ask before adding packages). The AI reads it every session. A skill, like tdd or frontend-design, is a recipe loaded for one job and then set aside.

**5. Why does .env.local stay out of GitHub, and where do the keys live in production?**
It holds the Supabase secret key, which gives full database access. Anyone who sees it in a public repo can read or wipe the data. It is git-ignored, and in production the keys live in Vercel's Environment Variables. The secret key is only used in server code and never reaches the browser.
