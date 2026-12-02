-- Week 13 Pac-12 crossover FINALs that never had a games row (CFP odds fix, 2026-12-01).
-- 0111 noted these four ESPN Week 13 cards (Sat 2026-11-28) were missing; they are rematches of earlier 2026 games.
-- Scores: ESPN scoreboard STATUS_FINAL, cross-checked against CFBD /games (completed = true, same scores, same home/away).
-- ESPN conferenceCompetition = false and CFBD conferenceGame = false: they do not count in the Pac-12 standings (conference_game = false).
-- Kick = ESPN date in America/Chicago (CST, UTC-6). TV = ESPN broadcast. Vegas blank (no two-book match was ever stamped).
-- hx_unrated = true: no pregame HX line was shown for them, so they are not graded. They count in records and in the HX refit.
-- Idempotent (not exists on week + home + away).

-- Boise State Broncos @ Colorado State Rams · 2026-11-28 17:00 CT · USA Net · ESPN 401860926 · FINAL home 28, away 49
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score, hx_unrated, conference_game)
select 13, date '2026-11-28', timestamptz '2026-11-28 17:00:00-06', h.id, a.id, false, 'Canvas Stadium', 'USA Net', null, null, 'final', 28, 49, true, false
from teams h, teams a
where h.slug = 'colorado-state' and a.slug = 'boise-state'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 13);

-- San Diego State Aztecs @ Washington State Cougars · 2026-11-28 17:30 CT · CW · ESPN 401860929 · FINAL home 20, away 14
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score, hx_unrated, conference_game)
select 13, date '2026-11-28', timestamptz '2026-11-28 17:30:00-06', h.id, a.id, false, 'Martin Stadium', 'CW', null, null, 'final', 20, 14, true, false
from teams h, teams a
where h.slug = 'washington-state' and a.slug = 'san-diego-state'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 13);

-- Texas State Bobcats @ Utah State Aggies · 2026-11-28 20:30 CT · USA Net · ESPN 401860928 · FINAL home 37, away 31
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score, hx_unrated, conference_game)
select 13, date '2026-11-28', timestamptz '2026-11-28 20:30:00-06', h.id, a.id, false, 'Maverik Stadium', 'USA Net', null, null, 'final', 37, 31, true, false
from teams h, teams a
where h.slug = 'utah-state' and a.slug = 'texas-state'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 13);

-- Oregon State Beavers @ Fresno State Bulldogs · 2026-11-28 21:00 CT · CW · ESPN 401860927 · FINAL home 10, away 38
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score, hx_unrated, conference_game)
select 13, date '2026-11-28', timestamptz '2026-11-28 21:00:00-06', h.id, a.id, false, 'Valley Children''s Stadium', 'CW', null, null, 'final', 10, 38, true, false
from teams h, teams a
where h.slug = 'fresno-state' and a.slug = 'oregon-state'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 13);
