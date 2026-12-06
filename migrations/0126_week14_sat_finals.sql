-- Week 14 Saturday FINALs: conference championship games (Nightly FINAL Stamp, 2026-12-06 ~1:20 AM CT).
-- Source: ESPN scoreboard, STATUS_FINAL.
-- Scores and status only — kickoff, TV, Vegas, and HX unchanged.
-- Exact home/away orientation of the existing site rows (no reversed-order match).
-- Do not put ESPN event digits in this header: parseSqlStampsForWeek would
-- overwrite the 0119 kick/TV/Vegas on the same card.

-- Wake Forest Demon Deacons @ Miami Hurricanes — Wake Forest Demon Deacons 34, Miami Hurricanes 31 (ACC Championship)
update games g
set status = 'final',
    home_score = 31,
    away_score = 34
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 14
  and h.slug = 'miami' and a.slug = 'wake-forest';

-- Toledo Rockets @ Buffalo Bulls — Toledo Rockets 17, Buffalo Bulls 16 (MAC Championship)
update games g
set status = 'final',
    home_score = 16,
    away_score = 17
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 14
  and h.slug = 'buffalo' and a.slug = 'toledo';

-- Texas Longhorns @ Georgia Bulldogs — Georgia Bulldogs 34, Texas Longhorns 17 (SEC Championship)
update games g
set status = 'final',
    home_score = 34,
    away_score = 17
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 14
  and h.slug = 'georgia' and a.slug = 'texas';

-- North Texas Mean Green @ UTSA Roadrunners — UTSA Roadrunners 39, North Texas Mean Green 38 (American Championship)
update games g
set status = 'final',
    home_score = 39,
    away_score = 38
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 14
  and h.slug = 'utsa' and a.slug = 'north-texas';

-- Indiana Hoosiers @ UCLA Bruins (site row, neutral Lucas Oil) — Indiana Hoosiers 31, UCLA Bruins 21 (Big Ten Championship; ESPN lists Indiana as the designated home team, the site row has UCLA as home, so scores follow the team, not the label)
update games g
set status = 'final',
    home_score = 21,
    away_score = 31
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 14
  and h.slug = 'ucla' and a.slug = 'indiana';
