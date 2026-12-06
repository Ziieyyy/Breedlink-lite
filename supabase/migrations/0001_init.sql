-- BreedLink Lite — initial schema, RLS, and storage
-- Run in the Supabase SQL Editor (or via supabase db push).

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

-- Auto-create profile on signup ---------------------------------------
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

-- RLS -----------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.cats enable row level security;
alter table public.match_requests enable row level security;

-- Helper: current user is an admin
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

-- Profiles policies ----------------------------------------------------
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

-- Cats policies ---------------------------------------------------------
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

-- Match request policies -------------------------------------------------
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

-- Storage -----------------------------------------------------------------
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
