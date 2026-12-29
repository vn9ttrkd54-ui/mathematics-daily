-- Deploy the client that understands submissions_changed first. The refresh
-- window is for peer displays only. Continue invalidating every snapshot.
set local lock_timeout = '1s';
set local statement_timeout = '10s';

alter table public.multiplayer_rooms
  add column submission_version bigint,
  add column submission_signal_at timestamptz;

-- Only the submission trigger changes submission_version. All other changes
-- (including a round closing inside the same transaction) still signal at once.
create or replace trigger multiplayer_rooms_broadcast_state
after update on public.multiplayer_rooms
for each row when (old.state_version is distinct from new.state_version
  and old.submission_version is not distinct from new.submission_version)
execute function public.broadcast_multiplayer_room_state();

create function public.signal_multiplayer_submission()
returns trigger language plpgsql security invoker set search_path = '' as $$
declare
  observed_at timestamptz := clock_timestamp();
  batch_start timestamptz;
  version bigint;
begin
  if current_setting('app.multiplayer_skip_state_bump', true) = 'on' then
    return new;
  end if;

  -- accept_multiplayer_answer already holds the room lock. Use the existing
  -- version write, without a second query, timer, background job or sleep.
  -- An intervening non-answer update also starts a fresh window.
  update public.multiplayer_rooms
  set state_version = state_version + 1,
      submission_version = state_version + 1,
      submission_signal_at = case
        when submission_version = state_version
          and submission_signal_at > observed_at - interval '200 milliseconds'
          and submission_signal_at <= observed_at
        then submission_signal_at else observed_at end
  where id = new.room_id
  returning state_version, submission_signal_at into version, batch_start;

  if batch_start = observed_at then
    perform realtime.send(jsonb_build_object(
      'roomId', new.room_id, 'stateVersion', version, 'kind', 'submissions_changed',
      'questionNumber', new.question_number, 'intermissionEndsAt', null),
      'room_changed', 'multiplayer-room:' || new.room_id::text, false);
  end if;
  return new;
end;
$$;
revoke all on function public.signal_multiplayer_submission() from public, anon, authenticated;

create or replace trigger multiplayer_submissions_bump_room_state
after insert on public.multiplayer_submissions
for each row execute function public.signal_multiplayer_submission();
