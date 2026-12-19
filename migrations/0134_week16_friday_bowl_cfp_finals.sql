-- Week 16 FINALs: Boca Raton Bowl, Gasparilla Bowl, and CFP first round (Nightly FINAL Stamp, 2026-12-19 ~1:20 AM CT).
-- Sources: ESPN game summaries (Final), FAU Athletics schedule ("L, 17-42"), UConn Athletics schedule ("W, 42-17"),
-- Cincinnati Athletics schedule ("L 27-37"), BYU Athletics schedule ("W 31-21"), and Indiana Athletics schedule ("L, 21-31").
-- UConn 42, Florida Atlantic 17; Alabama 37, Cincinnati 27; BYU 31, Indiana 21.
-- Scores and status only — kickoff, TV, Vegas, and HX unchanged.
-- Exact home/away orientation of the existing site rows (no reversed-order match).

-- UConn Huskies @ Florida Atlantic Owls — UConn Huskies 42, Florida Atlantic Owls 17 (Boca Raton Bowl, Flagler Credit Union Stadium)
update games g
set status = 'final',
    home_score = 17,
    away_score = 42
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 16
  and h.slug = 'florida-atlantic' and a.slug = 'uconn';

-- Cincinnati Bearcats vs Alabama Crimson Tide — Alabama Crimson Tide 37, Cincinnati Bearcats 27 (Gasparilla Bowl, Raymond James Stadium, neutral)
update games g
set status = 'final',
    home_score = 37,
    away_score = 27
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 16
  and h.slug = 'alabama' and a.slug = 'cincinnati';

-- Indiana Hoosiers @ BYU Cougars — BYU Cougars 31, Indiana Hoosiers 21 (CFP first round, LaVell Edwards Stadium)
update games g
set status = 'final',
    home_score = 31,
    away_score = 21
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 16
  and h.slug = 'byu' and a.slug = 'indiana';
