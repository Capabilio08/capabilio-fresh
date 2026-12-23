-- flow.live.test.ts ("the client roles cannot call the ELO functions") finds this callable by the anon role on the live database, even
-- though 082 and 085 each already end with the same revoke. Re-running an idempotent revoke costs nothing and closes whatever let it back
-- open (the two most likely causes: this statement was never actually applied when 082/085 were run, or an intervening manual change
-- re-granted it). apply_elo_event writes ELO directly with no ownership check of its own, so only the server (the service role, which
-- bypasses grants) may ever call it; a client calling it directly could move any student's rating on any career.
revoke all on function public.apply_elo_event(uuid, uuid, text, uuid, boolean, text, numeric) from public, anon, authenticated;
