# Migrations

Add SQL migrations here.

Start with `0001_init.sql` (M1 in [`../docs/PLAN.md`](../docs/PLAN.md)):

- `profiles`, `cats`, `match_requests`
- Enums for sex, verification status, and request status
- RLS policies and the admin helper
- Storage buckets for cat photos and vaccination certificates

Apply with the Supabase CLI or paste into the Supabase SQL editor.
