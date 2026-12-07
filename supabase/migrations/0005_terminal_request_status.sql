-- Requests are terminal once decided: only a pending request may transition.
-- Without this, a crafted update could re-accept a declined request or accept
-- a cancelled one, exposing contact details of someone who withdrew.

drop policy if exists "requests update recipient or admin" on public.match_requests;
drop policy if exists "requests cancel sender" on public.match_requests;

create policy "requests update recipient or admin"
on public.match_requests for update
using (
  status = 'pending'
  and (to_owner_id = auth.uid() or public.is_admin())
)
with check (
  status in ('accepted', 'declined', 'cancelled')
  and (to_owner_id = auth.uid() or public.is_admin())
);

create policy "requests cancel sender"
on public.match_requests for update
using (from_owner_id = auth.uid() and status = 'pending')
with check (from_owner_id = auth.uid() and status = 'cancelled');
