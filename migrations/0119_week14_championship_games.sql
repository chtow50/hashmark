-- Week 14 (conference championship weekend) + Week 15 Army–Navy FBS–FBS games (Sunday Board + Tape ship, 2026-11-29).
-- Pack: data/week14_fbs_fbs_kick_tv_vegas_2026.json.
-- Matchups are the set title-game pairings (ESPN scoreboard + summary, cross-checked against conference / NCAA.com / themw.com announcements).
-- Kick = ESPN scoreboard America/Chicago civil time. Kicks are CST (UTC-6; DST ended Nov 1). TV = ESPN broadcast (single network).
-- Home/away follow ESPN; neutral = true at neutral sites (ACC Charlotte, Big 12 Arlington, Big Ten Indianapolis, MAC Detroit, SEC Atlanta, Army–Navy MetLife).
-- Vegas: all blank. CFBD lists DraftKings only for these cards (Bovada not posted) and ESPN's only book is DraftKings,
-- so no two independent books match exactly. Nothing is filled or invented. No scores. No HX writes. No locks.
-- 11 inserts · 0 Vegas · 0 blank TV · 0 TBD kick. Idempotent (not exists on week + home + away).
-- Not rowed: SWAC Championship (FCS) and the Cricket Celebration Bowl (TBD at TBD).

-- Jacksonville State Gamecocks @ Liberty Flames · Conference USA Championship · 2026-12-04 17:00 CT · CBSSN · Vegas — · ESPN 401869535
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 14, date '2026-12-04', timestamptz '2026-12-04 17:00:00-06', h.id, a.id, false, 'Williams Stadium', 'CBSSN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'liberty' and a.slug = 'jacksonville-state'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 14);

-- Louisiana Tech Bulldogs @ Georgia Southern Eagles · Sun Belt Championship · 2026-12-04 18:00 CT · ESPN · Vegas — · ESPN 401869546
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 14, date '2026-12-04', timestamptz '2026-12-04 18:00:00-06', h.id, a.id, false, 'Allen E. Paulson Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'georgia-southern' and a.slug = 'louisiana-tech'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 14);

-- Texas Tech Red Raiders @ Utah Utes · Edward Jones Big 12 Championship · 2026-12-04 19:00 CT · ABC · Vegas — · ESPN 401869533
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 14, date '2026-12-04', timestamptz '2026-12-04 19:00:00-06', h.id, a.id, true, 'AT&T Stadium', 'ABC', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'utah' and a.slug = 'texas-tech'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 14);

-- San Diego State Aztecs @ Boise State Broncos · Pac-12 Championship · 2026-12-04 19:00 CT · CBS · Vegas — · ESPN 401869542
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 14, date '2026-12-04', timestamptz '2026-12-04 19:00:00-06', h.id, a.id, false, 'Albertsons Stadium', 'CBS', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'boise-state' and a.slug = 'san-diego-state'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 14);

-- North Dakota State Bison @ New Mexico Lobos · Mountain West Championship · 2026-12-04 20:00 CT · FOX · Vegas — · ESPN 401874049
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 14, date '2026-12-04', timestamptz '2026-12-04 20:00:00-06', h.id, a.id, false, 'University Stadium', 'FOX', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'new-mexico' and a.slug = 'north-dakota-state'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 14);

-- Wake Forest Demon Deacons @ Miami Hurricanes · ACC Championship · 2026-12-05 11:00 CT · ABC · Vegas — · ESPN 401858318
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 14, date '2026-12-05', timestamptz '2026-12-05 11:00:00-06', h.id, a.id, true, 'Bank of America Stadium', 'ABC', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'miami' and a.slug = 'wake-forest'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 14);

-- Toledo Rockets @ Buffalo Bulls · MAC Championship · 2026-12-05 11:00 CT · ESPN · Vegas — · ESPN 401869536
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 14, date '2026-12-05', timestamptz '2026-12-05 11:00:00-06', h.id, a.id, true, 'Ford Field', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'buffalo' and a.slug = 'toledo'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 14);

-- Texas Longhorns @ Georgia Bulldogs · SEC Championship · 2026-12-05 15:00 CT · ABC · Vegas — · ESPN 401869545
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 14, date '2026-12-05', timestamptz '2026-12-05 15:00:00-06', h.id, a.id, true, 'Mercedes-Benz Stadium', 'ABC', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'georgia' and a.slug = 'texas'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 14);

-- North Texas Mean Green @ UTSA Roadrunners · American Championship · 2026-12-05 19:00 CT · ABC · Vegas — · ESPN 401869532
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 14, date '2026-12-05', timestamptz '2026-12-05 19:00:00-06', h.id, a.id, false, 'Alamodome', 'ABC', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'utsa' and a.slug = 'north-texas'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 14);

-- Indiana Hoosiers @ UCLA Bruins · Big Ten Championship · 2026-12-05 19:00 CT · FOX · Vegas — · ESPN 401869534
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 14, date '2026-12-05', timestamptz '2026-12-05 19:00:00-06', h.id, a.id, true, 'Lucas Oil Stadium', 'FOX', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'ucla' and a.slug = 'indiana'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 14);

-- Navy Midshipmen @ Army Black Knights · Army–Navy · 2026-12-12 14:00 CT · CBS · Vegas — · ESPN 401862844
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 15, date '2026-12-12', timestamptz '2026-12-12 14:00:00-06', h.id, a.id, true, 'MetLife Stadium', 'CBS', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'army' and a.slug = 'navy'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 15);
