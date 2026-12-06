# ILMUcode usage log

This log records the work completed with ILMUcode during Build Week. Append a
line after each session so the submission can show how the build was made.

| Date (MYT) | Milestone | What was done |
|---|---|---|
| 6 Dec 2026 | M0 | Repository scaffold (Next.js 16, Tailwind, Supabase clients, docs, landing page) prepared with OpenCode before the ILMUcode sessions. |
| 6 Dec 2026 | M1 | Generated `supabase/migrations/0001_init.sql` (schema, RLS policies, triggers, `get_match_contact` RPC, storage buckets) with ILMUcode and applied it to the hosted Supabase project via the dashboard SQL Editor. Disabled "Confirm email" for the demo. |
| 6 Dec 2026 | M2 | Implemented auth with ILMUcode: login/signup pages with server actions, onboarding, `proxy.ts` session refresh (Next.js 16 proxy), route guards, navbar/badges/empty states. Verified signup → onboarding → dashboard end-to-end against Supabase. |
| 6 Dec 2026 | M3 | Implemented cat CRUD with ILMUcode: cat form (breed/sex/state selects), create/edit/deactivate server actions, photo + certificate upload to per-user storage folders, cat detail page. |
| 6 Dec 2026 | M4 | Implemented Discover with ILMUcode: verified-cats-only query, breed/sex/state filters, `lib/match-score.ts` compatibility score (breed 45 / city 25 / state 15 / age 10 / verified 5), score + reasons on cards and detail pages. |
| 6 Dec 2026 | M5 | Implemented match requests with ILMUcode: send request with message, accept/decline/cancel, requests page with received/sent tabs, contact reveal only after acceptance via the `get_match_contact` RPC. RLS flow tested as a seeded owner. |
| 6 Dec 2026 | M6 | Implemented the admin verification queue with ILMUcode: pending cats list, 5-minute signed certificate URLs, verify/reject actions guarded by role. |
| 6 Dec 2026 | M7 | Wrote the seed script and 12 local placeholder cat photos with ILMUcode: 5 accounts (judge/admin/3 owners), 12 cats (10 verified, 2 pending), 3 requests in pending/accepted/declined states. Verified counts in the hosted project. |
| 6 Dec 2026 | M8 | Rewrote the README with ILMUcode: setup, env vars, migration steps, seed command, demo credentials, judge demo flow, security model, and deployment guide. |

## Notes

- Model: ILMU-GLM-5.3 (ILMUcode) for M1 onward.
- The substantive build from M1 onward is done in ILMUcode.
- Keep screenshots of representative ILMUcode sessions in `docs/proof/` if useful.
