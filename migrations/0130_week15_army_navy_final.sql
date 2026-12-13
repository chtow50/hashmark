-- Week 15 Saturday FINAL: Army–Navy (Nightly FINAL Stamp, 2026-12-13 ~1:15 AM CT).
-- Source: ESPN game page (Final) and Navy Athletics recap; both show Army 27, Navy 24.
-- Scores and status only — kickoff, TV, Vegas, and HX unchanged.
-- Exact home/away orientation of the existing site row (no reversed-order match).

-- Navy Midshipmen @ Army Black Knights — Army Black Knights 27, Navy Midshipmen 24 (Army–Navy, MetLife Stadium)
update games g
set status = 'final',
    home_score = 27,
    away_score = 24
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 15
  and h.slug = 'army' and a.slug = 'navy';
