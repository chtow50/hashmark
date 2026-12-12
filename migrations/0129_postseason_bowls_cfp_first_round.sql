-- 2026 FBS postseason: 36 bowls + 4 CFP first-round games with both teams set (HASHMARK Week 16 = bowls & CFP).
-- Pack: data/postseason_2026_schedule.json. Source: ESPN scoreboard (seasontype=3, groups=80). CFBD postseason games cross-check: kick, neutral flag,
-- home/away and bowl name match 40/40; venue 36/40 (the other 4 are the same stadium under another name). Kick = ESPN UTC in America/Chicago (CST, UTC-6).
-- Home/away follow ESPN. CFP first round is a campus game at the higher seed (neutral = false); Boca Raton Bowl is at FAU (neutral = false).
-- Vegas: all blank (two-book rule unchanged; nothing filled or invented). No scores. No HX writes. No locks.
-- Not rowed: the 4 CFP quarterfinals, 2 semifinals and the national title game (an opponent is still TBD).
-- 40 inserts. Idempotent (not exists on week + home + away).

-- kennesaw-state @ tulsa · IS4S Salute to Veterans Bowl · 2026-12-15 16:30 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-15', timestamptz '2026-12-15 16:30:00-06', h.id, a.id, true, 'Cramton Bowl', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'tulsa' and a.slug = 'kennesaw-state'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- buffalo @ north-texas · Frisco Football Classic · 2026-12-15 20:00 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-15', timestamptz '2026-12-15 20:00:00-06', h.id, a.id, true, 'Ford Center At The Star', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'north-texas' and a.slug = 'buffalo'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- south-alabama @ fresno-state · TransPerfect San Juan Bowl · 2026-12-16 18:30 CT · CBSSN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-16', timestamptz '2026-12-16 18:30:00-06', h.id, a.id, true, 'Hiram Bithorn Stadium', 'CBSSN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'fresno-state' and a.slug = 'south-alabama'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- uconn @ florida-atlantic · CURE Auto Insurance Boca Raton Bowl · 2026-12-18 10:00 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-18', timestamptz '2026-12-18 10:00:00-06', h.id, a.id, false, 'Flagler Credit Union Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'florida-atlantic' and a.slug = 'uconn'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- cincinnati @ alabama · Union Home Mortgage Gasparilla Bowl · 2026-12-18 13:30 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-18', timestamptz '2026-12-18 13:30:00-06', h.id, a.id, true, 'Raymond James Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'alabama' and a.slug = 'cincinnati'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- indiana @ byu · College Football Playoff First Round Game · 2026-12-18 19:00 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-18', timestamptz '2026-12-18 19:00:00-06', h.id, a.id, false, 'LaVell Edwards Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'byu' and a.slug = 'indiana'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- iowa @ tennessee · College Football Playoff First Round Game · 2026-12-19 11:00 CT · ABC/ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-19', timestamptz '2026-12-19 11:00:00-06', h.id, a.id, false, 'Neyland Stadium', 'ABC/ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'tennessee' and a.slug = 'iowa'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- boise-state @ texas · College Football Playoff First Round Game · 2026-12-19 14:30 CT · TNT · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-19', timestamptz '2026-12-19 14:30:00-06', h.id, a.id, false, 'DKR-Texas Memorial Stadium', 'TNT', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'texas' and a.slug = 'boise-state'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- texas-tech @ miami · College Football Playoff First Round Game · 2026-12-19 18:30 CT · TNT · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-19', timestamptz '2026-12-19 18:30:00-06', h.id, a.id, false, 'Hard Rock Stadium', 'TNT', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'miami' and a.slug = 'texas-tech'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- app-state @ middle-tennessee · Myrtle Beach Bowl · 2026-12-21 10:00 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-21', timestamptz '2026-12-21 10:00:00-06', h.id, a.id, true, 'Brooks Stadium (SC)', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'middle-tennessee' and a.slug = 'app-state'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- western-michigan @ texas-state · Famous Idaho Potato Bowl · 2026-12-21 13:30 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-21', timestamptz '2026-12-21 13:30:00-06', h.id, a.id, true, 'Albertsons Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'texas-state' and a.slug = 'western-michigan'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- delaware @ miami-oh · Sanders Grossman Law Puerto Rico Bowl · 2026-12-22 12:30 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-22', timestamptz '2026-12-22 12:30:00-06', h.id, a.id, true, 'Juan Ramón Loubriel Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'miami-oh' and a.slug = 'delaware'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- toledo @ georgia-southern · StaffDNA Cure Bowl · 2026-12-22 16:00 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-22', timestamptz '2026-12-22 16:00:00-06', h.id, a.id, true, 'Acrisure Bounce House', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'georgia-southern' and a.slug = 'toledo'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- arizona-state @ washington · Radiance Technologies Independence Bowl · 2026-12-22 19:30 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-22', timestamptz '2026-12-22 19:30:00-06', h.id, a.id, true, 'Independence Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'washington' and a.slug = 'arizona-state'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- louisiana @ jacksonville-state · AWM New Orleans Bowl · 2026-12-23 13:00 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-23', timestamptz '2026-12-23 13:00:00-06', h.id, a.id, true, 'Caesars Superdome', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'jacksonville-state' and a.slug = 'louisiana'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- utsa @ air-force · Lockheed Martin Armed Forces Bowl · 2026-12-23 16:30 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-23', timestamptz '2026-12-23 16:30:00-06', h.id, a.id, true, 'Amon G. Carter Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'air-force' and a.slug = 'utsa'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- stanford @ oregon-state · San Diego County Credit Union Poinsettia Bowl · 2026-12-23 18:30 CT · CW · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-23', timestamptz '2026-12-23 18:30:00-06', h.id, a.id, true, 'Snapdragon Stadium', 'CW', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'oregon-state' and a.slug = 'stanford'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- liberty @ new-mexico · Frisco Bowl · 2026-12-23 20:00 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-23', timestamptz '2026-12-23 20:00:00-06', h.id, a.id, true, 'Ford Center At The Star', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'new-mexico' and a.slug = 'liberty'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- wyoming @ tulane · Isleta New Mexico Bowl · 2026-12-24 13:30 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-24', timestamptz '2026-12-24 13:30:00-06', h.id, a.id, true, 'University Stadium (NM)', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'tulane' and a.slug = 'wyoming'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- san-diego-state @ unlv · Sheraton Hawaiʻi Bowl · 2026-12-24 18:00 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-24', timestamptz '2026-12-24 18:00:00-06', h.id, a.id, true, 'Clarence T.C. Ching Athletics Complex', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'unlv' and a.slug = 'san-diego-state'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- virginia @ northwestern · Bad Boy Mowers Pinstripe Bowl · 2026-12-26 11:00 CT · ABC · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-26', timestamptz '2026-12-26 11:00:00-06', h.id, a.id, true, 'Yankee Stadium', 'ABC', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'northwestern' and a.slug = 'virginia'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- james-madison @ pittsburgh · Wasabi Fenway Bowl · 2026-12-26 13:00 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-26', timestamptz '2026-12-26 13:00:00-06', h.id, a.id, true, 'Fenway Park', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'pittsburgh' and a.slug = 'james-madison'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- illinois @ north-carolina · Duke's Mayo Bowl · 2026-12-26 14:30 CT · ABC · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-26', timestamptz '2026-12-26 14:30:00-06', h.id, a.id, true, 'Bank of America Stadium', 'ABC', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'north-carolina' and a.slug = 'illinois'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- marshall @ central-michigan · 68 Ventures Bowl · 2026-12-26 16:30 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-26', timestamptz '2026-12-26 16:30:00-06', h.id, a.id, true, 'Hancock Whitney Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'central-michigan' and a.slug = 'marshall'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- minnesota @ ucf · Cactus Bowl · 2026-12-26 18:30 CT · ABC · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-26', timestamptz '2026-12-26 18:30:00-06', h.id, a.id, true, 'Mountain America Stadium', 'ABC', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'ucf' and a.slug = 'minnesota'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- army @ virginia-tech · Freedom Mortgage Military Bowl · 2026-12-28 13:00 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-28', timestamptz '2026-12-28 13:00:00-06', h.id, a.id, true, 'Navy-Marine Corps Memorial Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'virginia-tech' and a.slug = 'army'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- duke @ arizona · The Onion Holiday Bowl · 2026-12-28 16:00 CT · CW · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-28', timestamptz '2026-12-28 16:00:00-06', h.id, a.id, true, 'Snapdragon Stadium', 'CW', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'arizona' and a.slug = 'duke'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- east-carolina @ south-carolina · JLab Birmingham Bowl · 2026-12-29 13:00 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-29', timestamptz '2026-12-29 13:00:00-06', h.id, a.id, true, 'Protective Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'south-carolina' and a.slug = 'east-carolina'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- oklahoma-state @ clemson · Pop-Tarts Bowl · 2026-12-29 16:30 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-29', timestamptz '2026-12-29 16:30:00-06', h.id, a.id, true, 'Camping World Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'clemson' and a.slug = 'oklahoma-state'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- houston @ oregon · Valero Alamo Bowl · 2026-12-29 20:00 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-29', timestamptz '2026-12-29 20:00:00-06', h.id, a.id, true, 'Alamodome', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'oregon' and a.slug = 'houston'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- louisville @ auburn · TaxSlayer Gator Bowl · 2026-12-30 10:30 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-30', timestamptz '2026-12-30 10:30:00-06', h.id, a.id, true, 'EverBank Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'auburn' and a.slug = 'louisville'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- penn-state @ kentucky · Liberty Mutual Music City Bowl · 2026-12-30 14:00 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-30', timestamptz '2026-12-30 14:00:00-06', h.id, a.id, true, 'Nissan Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'kentucky' and a.slug = 'penn-state'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- florida @ nebraska · ReliaQuest Bowl · 2026-12-31 11:00 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-31', timestamptz '2026-12-31 11:00:00-06', h.id, a.id, true, 'Raymond James Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'nebraska' and a.slug = 'florida'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- smu @ ucla · Old El Paso Sun Bowl · 2026-12-31 13:00 CT · CBS · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-31', timestamptz '2026-12-31 13:00:00-06', h.id, a.id, true, 'Sun Bowl', 'CBS', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'ucla' and a.slug = 'smu'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- usc @ ole-miss · Las Vegas Bowl · 2026-12-31 14:45 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-31', timestamptz '2026-12-31 14:45:00-06', h.id, a.id, true, 'Allegiant Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'ole-miss' and a.slug = 'usc'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- baylor @ missouri · Kinder's Texas Bowl · 2026-12-31 18:30 CT · ESPN · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2026-12-31', timestamptz '2026-12-31 18:30:00-06', h.id, a.id, true, 'Reliant Stadium', 'ESPN', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'missouri' and a.slug = 'baylor'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- oklahoma @ wisconsin · Ethos Citrus Bowl · 2027-01-02 11:00 CT · ABC · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2027-01-02', timestamptz '2027-01-02 11:00:00-06', h.id, a.id, true, 'Camping World Stadium', 'ABC', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'wisconsin' and a.slug = 'oklahoma'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- memphis @ louisiana-tech · SERVPRO First Responder Bowl · 2027-01-02 14:30 CT · ABC · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2027-01-02', timestamptz '2027-01-02 14:30:00-06', h.id, a.id, true, 'Gerald J. Ford Stadium', 'ABC', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'louisiana-tech' and a.slug = 'memphis'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- ohio @ north-dakota-state · Snoop Dogg Arizona Bowl · 2027-01-02 15:30 CT · CW · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2027-01-02', timestamptz '2027-01-02 15:30:00-06', h.id, a.id, true, 'Casino Del Sol Stadium', 'CW', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'north-dakota-state' and a.slug = 'ohio'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);

-- iowa-state @ lsu · AutoZone Liberty Bowl · 2027-01-02 18:30 CT · ABC · Vegas —
insert into games (week, kickoff_date, kickoff_at, home_team_id, away_team_id, neutral, location, tv, vegas_spread, vegas_total, status, home_score, away_score)
select 16, date '2027-01-02', timestamptz '2027-01-02 18:30:00-06', h.id, a.id, true, 'Simmons Bank Liberty Stadium', 'ABC', null, null, 'scheduled', null, null
from teams h, teams a
where h.slug = 'lsu' and a.slug = 'iowa-state'
  and not exists (select 1 from games x where x.home_team_id = h.id and x.away_team_id = a.id and x.week = 16);
