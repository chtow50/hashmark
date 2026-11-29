-- Week 13 Saturday-night straggler FINAL (Sunday Board + Tape ship, 2026-11-29).
-- Source: ESPN scoreboard (event 401864547), STATUS_FINAL.
-- Scores and status only — kickoff, TV, Vegas, and HX unchanged.
-- Exact home/away orientation only (no reversed-order match).

-- Sacramento State Hornets @ Hawai'i Rainbow Warriors — Hawai'i 16, Sacramento State 13 (home is hawaii).
update games g
set status = 'final',
    home_score = 16,
    away_score = 13
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13
  and h.slug = 'hawaii' and a.slug = 'sacramento-state';
