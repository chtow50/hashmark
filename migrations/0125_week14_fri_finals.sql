-- Week 14 Friday FINALs: conference championship games (Nightly FINAL Stamp, 2026-12-05 ~1:20 AM CT).
-- Source: ESPN scoreboard, STATUS_FINAL.
-- Scores and status only — kickoff, TV, Vegas, and HX unchanged.
-- Exact home/away orientation only (no reversed-order match).
-- Do not put ESPN event digits in this header: parseSqlStampsForWeek would
-- overwrite the 0119 kick/TV/Vegas on the same card.

-- Jacksonville State @ Liberty — Jacksonville State 20, Liberty 17 (home is liberty).
update games g
set status = 'final',
    home_score = 17,
    away_score = 20
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 14
  and h.slug = 'liberty' and a.slug = 'jacksonville-state';

-- Louisiana Tech @ Georgia Southern — Georgia Southern 41, Louisiana Tech 17 (home is georgia-southern).
update games g
set status = 'final',
    home_score = 41,
    away_score = 17
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 14
  and h.slug = 'georgia-southern' and a.slug = 'louisiana-tech';

-- Texas Tech @ Utah (neutral, AT&T Stadium) — Utah 34, Texas Tech 33 (home is utah).
update games g
set status = 'final',
    home_score = 34,
    away_score = 33
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 14
  and h.slug = 'utah' and a.slug = 'texas-tech';

-- San Diego State @ Boise State — Boise State 28, San Diego State 17 (home is boise-state).
update games g
set status = 'final',
    home_score = 28,
    away_score = 17
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 14
  and h.slug = 'boise-state' and a.slug = 'san-diego-state';

-- North Dakota State @ New Mexico — New Mexico 30, North Dakota State 27 (home is new-mexico).
update games g
set status = 'final',
    home_score = 30,
    away_score = 27
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 14
  and h.slug = 'new-mexico' and a.slug = 'north-dakota-state';
