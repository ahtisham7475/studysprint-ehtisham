# 01: Scaffold, deck list and first deploy

**What to build:** A running StudySprint app that proves the whole stack. A visitor opens the home page and sees the list of decks read from Supabase through server code, or an empty state when there are none. The app is deployed to Vercel with its environment variables set, so every later ticket can be checked on the live URL.

Per the project rules, ask before adding any npm package. This ticket adds the Next.js, Tailwind and Vitest setup and the Supabase client library, so get approval for that list first. Show a plan and wait for approval before coding.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] The app runs locally and `npm run dev`, `npm test`, `npm run lint` and `npm run build` all work
- [ ] Vitest is set up and runs (a first trivial passing test is enough until real logic lands)
- [ ] The Supabase client is used only in server code and reads the URL and secret key from the environment; the secret key is never imported into a client component
- [ ] The home page lists decks from the database
- [ ] With no decks, the home page shows an empty state
- [ ] No secret value appears in any committed file, and the local environment file is ignored by git
- [ ] The app is deployed to Vercel with both environment variables set, and the live URL shows the home page
