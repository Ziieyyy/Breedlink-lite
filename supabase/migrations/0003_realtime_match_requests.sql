-- Realtime for match requests and cat verification reviews.
-- supabase-js postgres_changes only delivers events for tables that are
-- members of the supabase_realtime publication.
alter publication supabase_realtime add table public.match_requests;
alter publication supabase_realtime add table public.cats;
