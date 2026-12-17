-- Week 16 bowl FINAL: TransPerfect San Juan Bowl (Nightly FINAL Stamp, 2026-12-17 ~1:25 AM CT).
-- Sources: ESPN game summary (Final), Fresno State Athletics game center (Fresno State 38, South Alabama 7, Final), and AP (Final).
-- Fresno State 38, South Alabama 7.
-- Scores and status only — kickoff, TV, Vegas, and HX unchanged.
-- Exact home/away orientation of the existing site row (no reversed-order match).

-- South Alabama Jaguars @ Fresno State Bulldogs — Fresno State Bulldogs 38, South Alabama Jaguars 7 (TransPerfect San Juan Bowl, Hiram Bithorn Stadium)
update games g
set status = 'final',
    home_score = 38,
    away_score = 7
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 16
  and h.slug = 'fresno-state' and a.slug = 'south-alabama';
