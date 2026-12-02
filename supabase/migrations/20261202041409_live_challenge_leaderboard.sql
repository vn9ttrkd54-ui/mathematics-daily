-- Only the public top 20 are streamed. Attempts and player statistics stay private.
create table public.challenge_board_snapshot (
  id boolean primary key check (id),
  entries jsonb not null
);
alter table public.challenge_board_snapshot enable row level security;
revoke all on public.challenge_board_snapshot from public, anon, authenticated;
grant select on public.challenge_board_snapshot to anon, authenticated;
create policy "Read public challenge rankings" on public.challenge_board_snapshot
  for select to anon, authenticated using (true);

create function public.refresh_challenge_board_snapshot() returns void
language plpgsql security definer set search_path = '' as $$
declare board jsonb;
begin
  -- Serialize concurrent finishes before reading the latest committed rankings.
  perform pg_advisory_xact_lock(162463, 1);
  select coalesce(jsonb_agg(jsonb_build_object(
    'userId', user_id, 'username', username, 'rank', rank,
    'currentStreak', current_streak, 'longestStreak', longest_streak
  ) order by rank), '[]'::jsonb) into board from public.get_challenge_leaderboard();
  insert into public.challenge_board_snapshot as s values (true, board)
    on conflict (id) do update set entries = excluded.entries
    where s.entries is distinct from excluded.entries;
end
$$;
revoke all on function public.refresh_challenge_board_snapshot() from public, anon, authenticated;

create function public.challenge_board_stats_changed() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  perform public.refresh_challenge_board_snapshot();
  return null;
end
$$;
revoke all on function public.challenge_board_stats_changed() from public, anon, authenticated;
create constraint trigger challenge_board_stats_changed
after insert or update or delete on public.challenge_user_statistics
deferrable initially deferred for each row execute function public.challenge_board_stats_changed();

select public.refresh_challenge_board_snapshot();
alter publication supabase_realtime add table public.challenge_board_snapshot;
-- The date-based ranking also changes at New York midnight without a submission.
select cron.schedule('challenge-board-new-york-midnight','0 4,5 * * *',
  $$select public.refresh_challenge_board_snapshot() where extract(hour from now() at time zone 'America/New_York') = 0$$);
