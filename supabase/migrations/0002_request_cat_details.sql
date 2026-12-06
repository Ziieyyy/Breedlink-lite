-- Request cards must show both cats even when one is pending/rejected:
-- the "cats read verified or own or admin" RLS policy hides the other
-- owner's unverified cat, so fetch limited fields via a security definer
-- function scoped to requests the caller participates in.

create or replace function public.get_request_cats(p_request_ids uuid[])
returns table (
  id uuid,
  name text,
  breed text,
  sex public.cat_sex,
  photo_url text
)
language sql
security definer
set search_path = public
as $$
  select c.id, c.name, c.breed, c.sex, c.photo_url
  from public.cats c
  where c.id in (
    select r.from_cat_id from public.match_requests r
    where r.id = any(p_request_ids)
      and (r.from_owner_id = auth.uid() or r.to_owner_id = auth.uid() or public.is_admin())
    union
    select r.to_cat_id from public.match_requests r
    where r.id = any(p_request_ids)
      and (r.from_owner_id = auth.uid() or r.to_owner_id = auth.uid() or public.is_admin())
  );
$$;

grant execute on function public.get_request_cats(uuid[]) to authenticated;
