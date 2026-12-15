# StudySprint — setup runbook

Steps that happen outside the code. No secret values belong in this file.

## 1. Supabase

1. supabase.com/dashboard -> **New project**, name it `studysprint`.
2. Save the database password somewhere safe (not in this repo).
3. Wait ~2 minutes for provisioning.
4. **SQL Editor -> New query**, paste `docs/schema.sql`, click **Run**.
5. **Project Settings -> API Keys**, copy:
   - Project URL (looks like `https://<ref>.supabase.co`)
   - Secret key (starts with `sb_secret_`, or the `service_role` key on older projects)

Row level security is enabled with no policies, so the tables are
unreachable from the browser. Every read and write must go through
server code using the secret key.

## 2. Local environment

Create `.env.local` in the project root (git ignores it):

```
SUPABASE_URL=<your project url>
SUPABASE_SECRET_KEY=<your secret key>
```

Then confirm it is protected:

```
git status
```

`.env.local` must NOT appear. If it does, stop and fix `.gitignore`.

## 3. GitHub

1. New repository named `studysprint`, visibility **Public**.
2. Leave every box unticked — no README, no .gitignore, no license.
3. Connect and push:

```
git remote add origin https://github.com/<username>/studysprint.git
git branch -M main
git push -u origin main
```

## 4. Vercel

Do this as soon as ticket 1 works, not at the end.

1. vercel.com -> **Add New... -> Project**, import `studysprint`.
2. Framework preset should auto-detect **Next.js**. Leave build settings alone.
3. Before clicking Deploy, open **Environment Variables** and add both,
   with the same names as `.env.local`:
   - `SUPABASE_URL`
   - `SUPABASE_SECRET_KEY`
4. **Deploy**. Every later `git push` to `main` redeploys automatically.

Changing an environment variable later requires a redeploy
(Deployments -> latest -> Redeploy); it does not apply to an existing one.

## Environment variables

| Name | Where it lives | Notes |
|---|---|---|
| `SUPABASE_URL` | `.env.local` + Vercel | Project URL |
| `SUPABASE_SECRET_KEY` | `.env.local` + Vercel | Server-only. Never in a client component. |

## Node version

Next 16 needs Node >= 20.9 and Vitest 5 needs Node >= 22.12.
On Node 18 the project must pin `next@15` and `vitest@3`.
Vercel builds with its own Node, so local version affects local work only.

## Submission checklist

- [ ] Public GitHub repo link
- [ ] Live Vercel URL
- [ ] PRD file in the repo
- [ ] Tickets folder in the repo
- [ ] Screenshot of `npm test` passing (at least 6 tests)
- [ ] Screenshot of `git log --oneline` (at least 6 commits)
- [ ] Five reflection answers
