# BreedLink Lite

Find a vaccination-verified, breed-compatible mate for your cat.

BreedLink Lite is a web app built for **ILMUcode: Jom Bina Build Week**. Cat owners create a profile, upload a vaccination certificate, browse verified matches, and send a match request. An admin verifies every certificate before a cat appears in Discover.

> **Status:** M0 scaffold. The app structure, Supabase clients, and project docs are in place. Auth, cat profiles, matchmaking, and admin verification are built milestone by milestone in [`docs/PLAN.md`](docs/PLAN.md).

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS 4
- Supabase (Postgres, Auth, Storage)
- Vercel

## Getting started

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open <http://localhost:3000>.

### Environment variables

Create `.env.local` from `.env.example`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

`SUPABASE_SERVICE_ROLE_KEY` is only for the local seed script. Never put it in a client bundle or in Vercel.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the local dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | Lint the project |

## Project structure

```text
app/                    Next.js routes and pages
components/             Shared UI components (added in M2+)
lib/supabase/           Browser and server Supabase clients
lib/types.ts            Shared database types
supabase/migrations/    SQL schema and RLS policies (M1)
scripts/                Local seed scripts (M7)
docs/PLAN.md            Full build plan and submission checklist
docs/ILMUCODE_LOG.md    ILMUcode usage log
```

## Build milestones

| # | Milestone | Status |
|---|---|---|
| M0 | Scaffold Next.js + Supabase clients + docs | ✅ |
| M1 | Schema, RLS, storage buckets | Next |
| M2 | Auth, onboarding, route guards | — |
| M3 | Cat CRUD + uploads | — |
| M4 | Discover, filters, compatibility score | — |
| M5 | Match requests + contact reveal | — |
| M6 | Admin verification queue | — |
| M7 | Seed data + judge account | — |
| M8 | README + docs polish | — |
| M9 | Deploy + smoke test | — |

## Demo accounts

Added by the seed script in M7:

| Role | Email | Password |
|---|---|---|
| Judge | `judge@breedlink.example.com` | `Judge1234!` |
| Admin | `admin@breedlink.example.com` | `Admin1234!` |
| Owner | `aisyah@breedlink.example.com` | `Demo1234!` |

## Compliance note

This repository is a new web implementation written during Build Week. The problem and domain research come from the team's 2026 diploma final-year project, BreedLink. The submitted build is not a copy of the old React Native codebase.

The substantive build is done with ILMUcode as required by the hackathon terms. The M0 repository scaffold was prepared before opening the project in ILMUcode; see [`docs/ILMUCODE_LOG.md`](docs/ILMUCODE_LOG.md).

## Submission

See [`docs/PLAN.md`](docs/PLAN.md) for the full 45-hour schedule, submission form copy, demo video script, and final checklist.
