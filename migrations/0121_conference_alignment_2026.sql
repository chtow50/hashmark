-- 2026 FBS conference alignment (CFP odds fix, 2026-12-01).
-- The seed (0003) carried the 2025 alignment. 2026 membership per ESPN standings (group 80, season 2026) and
-- CFBD /teams/fbs?year=2026; both list the same 138 teams in the same 11 groups.
--   Pac-12 (8):        Boise State, Colorado State, Fresno State, San Diego State, Utah State (from Mountain West),
--                      Texas State (from Sun Belt), Oregon State, Washington State.
--   Mountain West (10): + UTEP (from CUSA), + Northern Illinois (from MAC).
--   Sun Belt (14):     + Louisiana Tech (from CUSA), − Texas State.
--   MAC (13): − Northern Illinois.  CUSA (10): − UTEP, − Louisiana Tech.
-- Exact slug match only. Idempotent.
update teams set conference = 'Pac-12'
where slug in ('boise-state', 'colorado-state', 'fresno-state', 'san-diego-state', 'utah-state', 'texas-state')
  and conference <> 'Pac-12';
update teams set conference = 'Mountain West'
where slug in ('utep', 'northern-illinois') and conference <> 'Mountain West';
update teams set conference = 'Sun Belt'
where slug = 'louisiana-tech' and conference <> 'Sun Belt';

-- Conference-game flag. null = derive from membership (both teams in the same conference, not Independent).
-- false = a game between two members of the same conference that the league does not count in its standings.
alter table games add column if not exists conference_game boolean;

-- North Dakota State @ San José State · Week 13 (Fri 2026-11-27) · ESPN/CFBD 401864549 · CFBD conferenceGame = false
-- and ESPN conferenceCompetition = false: both Mountain West members, but the game does not count in the MW standings.
update games g
set conference_game = false
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 13 and h.slug = 'san-jose-state' and a.slug = 'north-dakota-state';
