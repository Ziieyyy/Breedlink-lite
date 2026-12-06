# ILMUcode Kickoff Prompt — BreedLink Lite

Copy everything below the line into ILMUcode after opening the new empty repository.

---

You are my coding agent for the ILMUcode: Jom Bina Hackathon. Build "BreedLink Lite", a production-quality web MVP, in this repository.

## Context

- We are a team of 3 students from the same university, registered for the hackathon.
- We previously built a React Native diploma FYP called BreedLink. We are NOT copying that codebase. This is a new Next.js implementation written during Build Week.
- You may use the domain ideas: cat profiles, vaccination verification, breed/location matchmaking, match requests.
- Deadline: 8 Dec 2026, 11:59am MYT. The live URL and repo must be ready by the night of 7 Dec.
- We submit on hackathon.ilmu.ai. Judging weighs: working product 40%, real-world usefulness 30%, creativity 20%, demo 10%.

## Goal

A web app where cat owners create a cat profile, upload a vaccination certificate, browse vaccination-verified compatible cats, and send/accept match requests. An admin verifies certificates before a cat appears in Discover.

## Stack

- Next.js 16 App Router + TypeScript
- Tailwind CSS
- Supabase: Postgres, Auth, Storage
- @supabase/ssr for auth
- Vercel for deployment

## Must-have scope

1. Auth: email/password signup, login, logout, onboarding profile (full name, phone, university).
2. Cat profile: name, breed, sex, birth date, city, state, description, photo, vaccination certificate.
3. Verification: new cats start as `pending`; only `verified` cats appear in Discover.
4. Discover: verified cats only, filters by breed, sex, state; compatibility score; cat detail page.
5. Match request: send a message; recipient accepts or declines; contact details revealed only after acceptance.
6. Admin: queue of pending certificates, view certificate via signed URL, verify or reject.
7. Seed data: 12 cats, 3 owners, 1 admin, 1 judge account, a few requests in different states.
8. Live deployment: works logged-out and in incognito.

## Data model

- `profiles`: id (auth user), full_name, phone, university, role (`owner` | `admin`).
- `cats`: id, owner_id, name, breed, sex (`male` | `female`), birth_date, city, state, description, photo_url, vaccination_cert_url, vaccination_status (`pending` | `verified` | `rejected`), reviewed_by, reviewed_at, is_active.
- `match_requests`: id, from_cat_id, to_cat_id, from_owner_id, to_owner_id, message, status (`pending` | `accepted` | `declined` | `cancelled`), created_at, responded_at.

## Security rules

- Enable RLS on every table.
- Owners can read/update/delete only their own cats.
- Authenticated users can read only active, verified cats from others.
- Only admins can change `vaccination_status`, `reviewed_by`, or `reviewed_at`.
- Match requests are visible only to the two owners involved and admins.
- Contact details are revealed only when a request is `accepted`, through a security-definer RPC.
- Never expose the Supabase service role key to the client. Use it only in the local seed script.
- Do not commit `.env`, `.env.local`, `node_modules`, or build output.

## Out of scope

Chat, maps/geolocation, push notifications, payments, AI chat, adoption, agreements, social feed, multi-photo galleries, email notifications. Do not build these.

## Working rules

- Work in small milestones. Commit after each one with a conventional commit message.
- Keep SQL migrations in `supabase/migrations/`.
- After each milestone, run `npm run build` and fix errors before moving on.
- Keep the UI clean, responsive, and demo-ready. No placeholder "TODO" screens.
- Use local placeholder cat photos in `public/cats/` so the demo never depends on an external image host.
- Add a `README.md` with setup, env vars, migrations, seed, and demo credentials.
- Add a `docs/ILMUCODE_LOG.md` noting the dates and tasks completed with ILMUcode.

## Milestones

M0. Scaffold Next.js + Tailwind + Supabase clients. Commit: `chore: scaffold app and Supabase clients`
M1. Schema, RLS, storage buckets. Commit: `feat(db): add schema, RLS, and storage buckets`
M2. Auth, onboarding, route guards. Commit: `feat(auth): add signup, login, onboarding, and guards`
M3. Cat CRUD + photo/certificate upload. Commit: `feat(cats): add cat profiles with photo and certificate upload`
M4. Discover, filters, cat detail, compatibility score. Commit: `feat(discover): add verified cat browsing, filters, and score`
M5. Match requests + contact reveal. Commit: `feat(requests): add match requests and contact reveal`
M6. Admin verification queue. Commit: `feat(admin): add vaccination verification queue`
M7. Seed data + judge account. Commit: `chore: add demo seed and judge account`
M8. README + docs. Commit: `docs: add setup, demo credentials, and ILMUcode log`
M9. Deploy and smoke test. Commit: `chore: deploy to Vercel and smoke test`

## Start now

1. Inspect the repository.
2. Propose a brief file structure and confirm the data model.
3. Implement M0 and M1.
4. Then proceed milestone by milestone, committing after each.

## Definition of done

- `npm run build` passes.
- `npm run dev` works.
- A judge can log in with the seeded judge account and complete the full flow: create a cat, upload a certificate, admin verifies it, browse matches, send a request, accept it, and see contact details.
- The live Vercel URL works in incognito.
- README has exact setup steps and demo credentials.
- No secrets committed.
