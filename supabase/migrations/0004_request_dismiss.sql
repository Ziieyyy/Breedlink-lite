-- Per-participant dismissal so each side can clean up their request list
-- without touching the other's view. The row is deleted once both sides
-- have dismissed it so the table does not grow unboundedly.
alter table public.match_requests
  add column dismissed_from boolean not null default false,
  add column dismissed_to boolean not null default false;

create index match_requests_from_owner_created_idx
  on public.match_requests (from_owner_id, created_at desc);
create index match_requests_to_owner_created_idx
  on public.match_requests (to_owner_id, created_at desc);

-- Participants can dismiss any request they are part of.
create policy "requests dismiss participant"
  on public.match_requests for update to authenticated
  using (auth.uid() = from_owner_id or auth.uid() = to_owner_id)
  with check (auth.uid() = from_owner_id or auth.uid() = to_owner_id);

-- A fully dismissed request can be deleted by either participant.
create policy "requests delete fully dismissed"
  on public.match_requests for delete to authenticated
  using (
    dismissed_from = true
    and dismissed_to = true
    and (auth.uid() = from_owner_id or auth.uid() = to_owner_id)
  );
