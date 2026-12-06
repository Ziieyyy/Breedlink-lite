# BreedLink Lite — Build Plan for ILMUcode: Jom Bina

**Prepared:** 6 Dec 2026  
**Deadline:** 8 Dec 2026, 11:59am MYT (the site says 12:00pm — treat 11:59am as the real cutoff)  
**Team:** 3 owners of the original BreedLink diploma FYP, now at the same university and registered for the hackathon  
**Goal:** Submit a compliant, live, working web MVP by the night of 7 Dec 2026

---

## 0. The one rule that shapes everything

The idea can come from your FYP. The **submitted code** cannot be the old codebase.

> **T&C 8.3:** “Planning and ideas before Build Week are fine, but the substantial part of the code must be written between 1 December 2026 and the Submission Deadline. We may review commit history to check this.”

> **T&C 8.2:** “Builds must be made using ILMUcode.”

So this plan is a **new Next.js implementation** of the BreedLink idea, written during Build Week, in a new repo, using ILMUcode. The old React Native repo stays as reference only.

---

## 1. TL;DR

- Build **BreedLink Lite**: a web app where cat owners create a cat profile, upload a vaccination certificate, browse vaccination-verified compatible cats, and send/accept match requests.
- New public repo, new Supabase project, new code.
- Stack: **Next.js + TypeScript + Tailwind + Supabase + Vercel**.
- Cut: chat, maps, push notifications, payments, AI chat, adoption, agreements.
- Get one **real user** (vet clinic staff or a breeder) to use the live app on 7 Dec and capture proof.
- Submit on `hackathon.ilmu.ai` by **7 Dec, 22:00 MYT**. Keep 8 Dec morning as buffer.
- Do **not** link or submit `harrazwild/BreedLink`.

---

## 2. Compliance guardrails

| Must | Must not |
|---|---|
| New repo created 6 Dec 2026 | Submit the old repo or old commits |
| Meaningful commits on 6–7 Dec | One giant “dump” commit |
| Use ILMUcode for code generation and edits | Claim the old app is the submission |
| Write new code for the core flow | Copy old files wholesale |
| Keep the live URL working through 14 Dec | Let the demo depend on a local dev server |
| Use a test/judge account | Use real personal data without consent |
| Keep secrets out of Git | Commit `service_role` keys or `.env` |
| Disclose FYP inspiration in the README | Hide the project’s origin if asked |

**Suggested README line:**

> BreedLink Lite is a new web implementation built during ILMUcode: Jom Bina Build Week. The problem and domain research come from the team’s 2026 diploma FYP, BreedLink. This repository contains new code written during the hackathon.

**IP note:** the FYP report says IP was vested with the polytechnic. You are the authors, but the safest path is new code and new assets. If you reuse any old code or polytechnic-owned material, get written permission first.

---

## 3. 45-hour schedule

### Today — Sun 6 Dec

| Time (MYT) | Task |
|---|---|
| 15:00–15:30 | Confirm team and real user. Create new GitHub repo + Supabase project + Vercel project. |
| 15:30–16:00 | Copy the ILMUcode prompt into the agent; scaffold Next.js + Tailwind + Supabase. |
| 16:00–18:00 | Schema, RLS, storage buckets, auth, onboarding. |
| 18:00–20:00 | Cat CRUD + photo/certificate upload. |
| 20:00–22:00 | Discover page, filters, cat detail, compatibility score. Deploy v0.1. |
| 22:00–23:00 | Smoke test the live URL in incognito. Fix blockers. |

### Mon 7 Dec

| Time (MYT) | Task |
|---|---|
| 09:00–11:30 | Match requests: send, accept/decline, contact reveal. |
| 11:30–13:00 | Admin verification queue + signed certificate URLs. |
| 13:00–14:30 | Seed demo data, judge account, empty states, mobile polish. |
| 14:30–16:00 | Real user test. Capture screenshot + quote with consent. |
| 16:00–18:00 | Record 2-minute demo. Make the 16:9 banner. |
| 18:00–20:00 | Write submission description, fill the form, submit. |
| 20:00–22:00 | Verify submission, keep buffer. |

### Tue 8 Dec

| Time (MYT) | Task |
|---|---|
| 09:00–11:00 | Final check. Resubmit only if something is broken. |
| 11:59 | **Hard deadline.** |

---

## 4. Product scope

### Must have

1. **Auth** — email/password signup, login, logout, onboarding profile.
2. **Cat profile** — name, breed, sex, birth date, city, state, description, photo, vaccination certificate.
3. **Verification** — new cats start `pending`; only `verified` cats appear in Discover.
4. **Discover** — verified cats only, filter by breed, sex, state; compatibility score; cat detail page.
5. **Match request** — send a message, recipient accepts/declines, contact details revealed only after acceptance.
6. **Admin** — queue of pending certificates, view certificate, verify/reject.
7. **Demo data** — 12 cats, 3 owners, 1 admin, 1 judge account.
8. **Live deployment** — Vercel URL that works logged-out and in incognito.

### Cut for now

Chat, maps/geolocation, push notifications, payments, AI chat, adoption, agreements, social feed, multi-photo galleries, email notifications.

### Real user

Best: a staff member at **Klinik Haiwan Surgeri Ipoh Ville** who owns a cat.  
Fallback: a cat breeder the team knows.  
Last resort: a cat-owning friend outside the team who genuinely uses the app.

They must be outside the team. Capture proof with consent.

---

## 5. Stack and architecture

- **Next.js 16 App Router** + TypeScript
- **Tailwind CSS** for UI
- **Supabase**: Postgres, Auth, Storage
- **Vercel** for hosting
- **@supabase/ssr** for cookie-based auth
- No separate backend. Use Server Components, Server Actions, and Route Handlers where needed.

### Suggested file structure

```text
app/
  layout.tsx
  page.tsx                     # landing
  login/page.tsx
  onboarding/page.tsx
  dashboard/page.tsx
  cats/new/page.tsx
  cats/[id]/page.tsx
  cats/[id]/edit/page.tsx
  discover/page.tsx
  requests/page.tsx
  admin/verifications/page.tsx
  auth/callback/route.ts
components/
  navbar.tsx
  cat-card.tsx
  cat-form.tsx
  file-upload.tsx
  request-card.tsx
  status-badge.tsx
  empty-state.tsx
lib/
  supabase/client.ts
  supabase/server.ts
  match-score.ts
  types.ts
supabase/
  migrations/0001_init.sql
scripts/
  seed.ts
docs/
  PLAN.md
  ILMUCODE_LOG.md
  proof/                       # consented screenshots
public/
  cats/                        # local placeholder images
```

---

## 6. Data model

Run once as `supabase/migrations/0001_init.sql`.

```sql
create extension if not exists pgcrypto;

-- Profiles ------------------------------------------------------------
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  phone text,
  university text,
  role text not null default 'owner' check (role in ('owner', 'admin')),
  created_at timestamptz not null default now()
);

-- Enums ---------------------------------------------------------------
create type public.cat_sex as enum ('male', 'female');
create type public.verification_status as enum ('pending', 'verified', 'rejected');
create type public.request_status as enum ('pending', 'accepted', 'declined', 'cancelled');

-- Cats ----------------------------------------------------------------
create table public.cats (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.profiles(id) on delete cascade,
  name text not null,
  breed text not null,
  sex public.cat_sex not null,
  birth_date date,
  city text not null,
  state text not null,
  description text,
  photo_url text,
  vaccination_cert_url text,
  vaccination_status public.verification_status not null default 'pending',
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Match requests ------------------------------------------------------
create table public.match_requests (
  id uuid primary key default gen_random_uuid(),
  from_cat_id uuid not null references public.cats(id) on delete cascade,
  to_cat_id uuid not null references public.cats(id) on delete cascade,
  from_owner_id uuid not null references public.profiles(id) on delete cascade,
  to_owner_id uuid not null references public.profiles(id) on delete cascade,
  message text,
  status public.request_status not null default 'pending',
  created_at timestamptz not null default now(),
  responded_at timestamptz,
  constraint no_self_match check (from_cat_id <> to_cat_id),
  constraint unique_pair unique (from_cat_id, to_cat_id)
);

create index cats_owner_idx on public.cats(owner_id);
create index cats_breed_idx on public.cats(breed);
create index cats_state_idx on public.cats(state);
create index requests_to_owner_idx on public.match_requests(to_owner_id);
create index requests_from_owner_idx on public.match_requests(from_owner_id);
```

### Auto-create profile on signup

```sql
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();
```

---

## 7. Security and RLS

```sql
-- Helper --------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

alter table public.profiles enable row level security;
alter table public.cats enable row level security;
alter table public.match_requests enable row level security;

-- Profiles ------------------------------------------------------------
create policy "profiles read own or admin"
on public.profiles for select
using (id = auth.uid() or public.is_admin());

create policy "profiles update own"
on public.profiles for update
using (id = auth.uid())
with check (id = auth.uid());

-- Prevent self-promotion to admin.
create or replace function public.prevent_role_change()
returns trigger
language plpgsql
as $$
begin
  if new.role is distinct from old.role and not public.is_admin() then
    raise exception 'role change not allowed';
  end if;
  return new;
end;
$$;

drop trigger if exists profiles_role_guard on public.profiles;
create trigger profiles_role_guard
before update on public.profiles
for each row execute function public.prevent_role_change();

-- Cats ----------------------------------------------------------------
create policy "cats read verified or own or admin"
on public.cats for select
using (
  (is_active and vaccination_status = 'verified')
  or owner_id = auth.uid()
  or public.is_admin()
);

create policy "cats insert own"
on public.cats for insert
with check (owner_id = auth.uid());

create policy "cats update own or admin"
on public.cats for update
using (owner_id = auth.uid() or public.is_admin())
with check (owner_id = auth.uid() or public.is_admin());

create policy "cats delete own or admin"
on public.cats for delete
using (owner_id = auth.uid() or public.is_admin());

-- Only admins may change verification fields.
create or replace function public.guard_cat_verification()
returns trigger
language plpgsql
as $$
begin
  if not public.is_admin() then
    if new.vaccination_status is distinct from old.vaccination_status
       or new.reviewed_by is distinct from old.reviewed_by
       or new.reviewed_at is distinct from old.reviewed_at then
      raise exception 'only admins can change verification fields';
    end if;
  end if;
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists cats_guard on public.cats;
create trigger cats_guard
before update on public.cats
for each row execute function public.guard_cat_verification();

-- Match requests ------------------------------------------------------
create policy "requests read participants or admin"
on public.match_requests for select
using (
  from_owner_id = auth.uid()
  or to_owner_id = auth.uid()
  or public.is_admin()
);

create policy "requests insert from owner"
on public.match_requests for insert
with check (
  from_owner_id = auth.uid()
  and exists (
    select 1 from public.cats c
    where c.id = from_cat_id and c.owner_id = auth.uid()
  )
  and exists (
    select 1 from public.cats c
    where c.id = to_cat_id and c.vaccination_status = 'verified' and c.is_active
  )
);

create policy "requests update recipient or admin"
on public.match_requests for update
using (to_owner_id = auth.uid() or public.is_admin())
with check (to_owner_id = auth.uid() or public.is_admin());

create policy "requests cancel sender"
on public.match_requests for update
using (from_owner_id = auth.uid())
with check (from_owner_id = auth.uid() and status = 'cancelled');

-- Contact details only after acceptance.
create or replace function public.get_match_contact(p_request_id uuid)
returns table (full_name text, phone text, email text)
language sql
security definer
set search_path = public
as $$
  select p.full_name, p.phone, u.email
  from public.match_requests r
  join public.profiles p
    on p.id = case when r.from_owner_id = auth.uid() then r.to_owner_id else r.from_owner_id end
  join auth.users u on u.id = p.id
  where r.id = p_request_id
    and r.status = 'accepted'
    and (r.from_owner_id = auth.uid() or r.to_owner_id = auth.uid());
$$;

grant execute on function public.get_match_contact(uuid) to authenticated;
```

### Storage

```sql
insert into storage.buckets (id, name, public)
values ('cat-photos', 'cat-photos', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('vaccination-certs', 'vaccination-certs', false)
on conflict (id) do nothing;

create policy "cat photos public read"
on storage.objects for select
using (bucket_id = 'cat-photos');

create policy "cat photos upload own folder"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'cat-photos'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "certs owner or admin read"
on storage.objects for select to authenticated
using (
  bucket_id = 'vaccination-certs'
  and (
    (storage.foldername(name))[1] = auth.uid()::text
    or public.is_admin()
  )
);

create policy "certs owner upload"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'vaccination-certs'
  and (storage.foldername(name))[1] = auth.uid()::text
);
```

---

## 8. Routes and screens

| Route | Purpose | Access |
|---|---|---|
| `/` | Landing page, value proposition, CTA | Public |
| `/login` | Login and signup tabs | Public |
| `/onboarding` | Full name, phone, university | Auth |
| `/dashboard` | My cats + recent requests | Auth |
| `/cats/new` | Create cat + upload photo/cert | Auth |
| `/cats/[id]` | Cat detail + request button | Auth |
| `/cats/[id]/edit` | Edit own cat | Owner |
| `/discover` | Verified cats, filters, score | Auth |
| `/requests` | Incoming/outgoing tabs, accept/decline | Auth |
| `/admin/verifications` | Pending certificate queue | Admin |

### UI notes

- Mobile-first; judges may open the link on a phone.
- Show clear status badges: `Pending`, `Verified`, `Rejected`.
- Empty states with a CTA, not blank pages.
- Show the compatibility score as a percentage with a short explanation.
- Never show a certificate or contact detail to the wrong user.

---

## 9. Core flows

### Flow A — Owner creates a cat

1. Sign up → onboarding.
2. Create cat → upload photo → upload certificate.
3. Cat appears in Dashboard as **Pending**.
4. Cat is hidden from Discover until an admin verifies it.

### Flow B — Admin verifies

1. Admin logs in → `/admin/verifications`.
2. Sees pending cats, opens the certificate via a signed URL.
3. Clicks **Verify** or **Reject**.
4. Status updates; owner sees the result.

### Flow C — Match request

1. Owner browses Discover (verified cats only).
2. Filters by breed, sex, state.
3. Opens a cat, sees compatibility score, clicks **Request match**.
4. Writes a short message → sends.
5. Recipient sees the request in `/requests` → accepts or declines.
6. On acceptance, both sides see contact details via `get_match_contact`.

### Compatibility score (TypeScript, not SQL)

Start at 0:

| Factor | Points |
|---|---|
| Same breed | 45 |
| Same city | 25 |
| Same state (if different city) | 15 |
| Age difference ≤ 2 years | 10 |
| Vaccination verified | 5 |

Cap at 100. Show “Same breed, same city, verified” as the explanation. Keep the formula in `lib/match-score.ts` so it is easy to adjust.

---

## 10. Milestones and commits

Commit after every milestone. All commits must land on **6–7 Dec 2026**.

| # | Milestone | Commit message | Acceptance |
|---|---|---|---|
| M0 | Scaffold Next.js + Tailwind + Supabase clients | `chore: scaffold app and Supabase clients` | `npm run dev` and `npm run build` pass |
| M1 | Schema, RLS, storage | `feat(db): add schema, RLS, and storage buckets` | Migration applies; tables and policies exist |
| M2 | Auth + onboarding + guards | `feat(auth): add signup, login, onboarding, and guards` | Signup → onboarding → dashboard; logout works |
| M3 | Cat CRUD + uploads | `feat(cats): add cat profiles with photo and certificate upload` | Create/edit cat; uploads succeed; pending status |
| M4 | Discover + detail + score | `feat(discover): add verified cat browsing, filters, and score` | Only verified cats; filters and detail work |
| M5 | Requests | `feat(requests): add match requests and contact reveal` | Send, accept, decline; contact only after accept |
| M6 | Admin verification | `feat(admin): add vaccination verification queue` | Admin verifies/rejects; owner sees status |
| M7 | Seed + judge account | `chore: add demo seed and judge account` | Judge can complete the full flow |
| M8 | README + docs | `docs: add setup, demo credentials, and ILMUcode log` | A new developer can run it |
| M9 | Deploy | `chore: deploy to Vercel and smoke test` | Live URL works in incognito |

### ILMUcode evidence

Keep `docs/ILMUCODE_LOG.md`:

```markdown
# ILMUcode usage log

- 6 Dec 2026, 15:30 — Scaffolded Next.js app with ILMUcode (ILMU-GLM-5.3).
- 6 Dec 2026, 16:10 — Generated schema and RLS policies with ILMUcode.
- 6 Dec 2026, 18:00 — Implemented auth and onboarding with ILMUcode.
- 7 Dec 2026, 09:30 — Implemented match requests with ILMUcode.
```

Add a screenshot of an ILMUcode session if possible. This supports T&C 8.2.

---

## 11. Seed data and demo accounts

Create `scripts/seed.ts` using the Supabase **service role key** (local only, never on the client).

Accounts:

| Role | Email | Password |
|---|---|---|
| Judge | `judge@breedlink.example.com` | `Judge1234!` |
| Admin | `admin@breedlink.example.com` | `Admin1234!` |
| Owner 1 | `aisyah@breedlink.example.com` | `Demo1234!` |
| Owner 2 | `mei@breedlink.example.com` | `Demo1234!` |
| Owner 3 | `farid@breedlink.example.com` | `Demo1234!` |

Seed:

- 12 cats across Kuala Lumpur, Selangor, Perak (Ipoh), and Penang.
- Breeds: Persian, Maine Coon, British Shorthair, Ragdoll, Siamese, Domestic Shorthair.
- 10 verified, 2 pending (so the admin queue has content).
- 2–3 match requests in different states: pending, accepted, declined.
- Local placeholder photos in `public/cats/` so the demo never depends on an external image host.

Run:

```bash
npm run seed
```

Document the command and credentials in the README.

---

## 12. Deployment

1. Push the repo to GitHub (public).
2. Import the repo into Vercel.
3. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. In Supabase Auth settings:
   - Set **Site URL** to the Vercel URL.
   - Add the Vercel URL to **Redirect URLs**.
   - For the demo, either disable **Confirm email** or use the seeded judge account.
5. Deploy.
6. Smoke test in incognito:
   - Landing page loads.
   - Judge login works.
   - Discover shows verified cats.
   - Request → accept → contact reveal works.
   - Admin queue works.
   - Mobile layout is usable.

**Do not** put `SUPABASE_SERVICE_ROLE_KEY` in Vercel or any client bundle. Use it only for local seeding.

---

## 13. Real user proof

### Who

A staff member at **Klinik Haiwan Surgeri Ipoh Ville** who owns a cat, or a breeder the team knows.

### Script

> “We’re in a one-week hackathon. We built a small tool that helps cat owners find a vaccination-verified breeding match. Would you be willing to spend 10 minutes trying it on your phone? We’d like to quote you and take a screenshot for our submission. You can say no to either.”

### Evidence to capture

- A screenshot of their account with a cat profile, or an accepted match request.
- A 2-sentence quote with their name/role (with permission).
- Optional: a 15-second screen recording of them using it.

### Store it

- `docs/proof/` in the repo (only with consent), or
- a public Google Drive folder link.

### If the clinic cannot

Use a breeder. If neither, a cat-owning friend outside the team who actually uses it. Do not invent usage — T&C 15.2 treats faked usage as cheating.

---

## 14. Two-minute demo video

| Time | Content |
|---|---|
| 0:00–0:15 | Problem: cat owners still rely on Facebook groups and WhatsApp; no vaccination checks, no structure. |
| 0:15–0:30 | Who it’s for: name the real user and the clinic/breeder. |
| 0:30–0:45 | Sign in as an owner; show the dashboard. |
| 0:45–1:10 | Create a cat profile; upload a vaccination certificate. |
| 1:10–1:25 | Admin verifies the certificate. |
| 1:25–1:45 | Discover matches; show filters and compatibility score; send a request. |
| 1:45–1:55 | Recipient accepts; contact revealed; show the real-user quote/screenshot. |
| 1:55–2:00 | “Built with ILMUcode during Build Week. Try it at [URL].” |

Record at 1080p with clear audio. Do not show personal data without consent. Upload to YouTube (unlisted or public) or Google Drive with a public link. Test the link in incognito.

---

## 15. Submission form copy

Use this as the **Description** (under 5,000 characters):

```markdown
## What it is
BreedLink Lite helps cat owners find a compatible, vaccination-verified breeding match without relying on Facebook groups and WhatsApp. Owners create a cat profile, upload a vaccination certificate, browse verified matches, and send a match request. An admin verifies every certificate before a cat appears in Discover.

## Who it's for
[Real user name], [role] at [clinic/breeder]. [One sentence on the problem they have.]

## Live demo
[Vercel URL]

## Test account
Email: judge@breedlink.example.com
Password: Judge1234!

## Repository
[GitHub URL]

## Proof of real use
"[2-sentence quote]" — [Name], [role]
[Link to screenshot/photo]

## How it was built
Built during ILMUcode: Jom Bina Build Week with ILMUcode (ILMU-GLM-5.3), Next.js, Supabase, and Vercel. The problem and domain research come from our 2026 diploma FYP, BreedLink; this is a new web implementation written during the hackathon.
```

Other fields:

- **Project Title:** BreedLink — Verified Cat Breeding Matchmaking
- **One-line Summary (≤80 chars):** Find a vaccination-verified, breed-compatible mate for your cat.
- **Tags:** ILMUcode, Supabase, Next.js, Pet Tech, Marketplace
- **Work Link:** the Vercel URL
- **Demo Video:** the public video URL
- **Contact Email:** the team lead’s university email

**Do not** put the old repo link in the submission.

---

## 16. Banner

- 1920 × 1080 (16:9)
- PNG, JPG, or WEBP
- Under 1 MB
- Text: “BreedLink” + “Verified cat breeding matchmaking”
- Use a cat photo you have rights to, or a local placeholder.

---

## 17. Final checklist

### Account and team

- [ ] `registered = true` on My Competitions
- [ ] Team members are all from the same university and registered
- [ ] Team lead confirmed
- [ ] Contact email is correct

### Repo

- [ ] New public repo, created 6 Dec
- [ ] Commits on 6–7 Dec, meaningful messages
- [ ] `node_modules`, `.expo`, `.env` not committed
- [ ] `.env.example` present
- [ ] `README.md` has setup, migrations, seed, demo credentials
- [ ] `supabase/migrations/0001_init.sql` present
- [ ] `docs/ILMUCODE_LOG.md` present
- [ ] No `service_role` key anywhere
- [ ] Old BreedLink repo not linked

### Live app

- [ ] Vercel URL works in incognito
- [ ] Judge login works
- [ ] Signup → onboarding → dashboard works
- [ ] Create cat + uploads work
- [ ] Admin verify works
- [ ] Discover filters + score work
- [ ] Request → accept → contact reveal works
- [ ] Mobile layout is usable
- [ ] No console errors

### Submission

- [ ] Video is ≤2 minutes and public
- [ ] Banner is 16:9 and under 1 MB
- [ ] Description includes live URL, repo URL, test login, real-user proof
- [ ] Tags added
- [ ] Submitted before 7 Dec, 22:00 MYT
- [ ] Screenshot of “Project submitted successfully!” saved
- [ ] Work ID noted

---

## 18. Risks and cut list

| Risk | Mitigation |
|---|---|
| Time runs out | Cut admin verification last? No — it is core. Cut polish, chat, maps, notifications. |
| Supabase email confirmation blocks signups | Disable confirmation for the demo, or use the seeded judge account. |
| RLS blocks a query | Test as owner, recipient, admin, and logged-out user. |
| Vercel env missing | Set both public Supabase variables before deploying. |
| Uploads fail | Check bucket names, folder paths, and storage policies. |
| Live URL breaks | Keep the deployment stable from 7 Dec through 14 Dec. Do not redeploy during judging unless necessary. |
| Real user unavailable | Use a breeder; last resort a cat-owning friend outside the team. |
| Privacy issue | Use demo data; no IC numbers, no real health data; get consent for screenshots. |
| Judges see old commits | Use a new repo; do not link the old one. |

---

## 19. What to do right now

1. Confirm the three of you are on the same hackathon team and registered.
2. Create the new repo, Supabase project, and Vercel project.
3. Paste `breedlink-lite-ilmucode-prompt.md` into ILMUcode.
4. Start with M0 and M1 today.
5. Message the clinic/breeder now so the real-user test is booked for 7 Dec.
