-- Week 16 bowl FINALs: IS4S Salute to Veterans Bowl and Frisco Football Classic (Nightly FINAL Stamp, 2026-12-16 ~1:20 AM CT).
-- Sources: ESPN game pages (Final), Tulsa Athletics schedule ("Win, 29 to 23"), Kennesaw State Athletics schedule ("L, 23-29"),
-- and North Texas Athletics schedule ("W, 44-35"). Tulsa 29, Kennesaw State 23; North Texas 44, Buffalo 35.
-- Scores and status only — kickoff, TV, Vegas, and HX unchanged.
-- Exact home/away orientation of the existing site rows (no reversed-order match).

-- Kennesaw State Owls @ Tulsa Golden Hurricane — Tulsa Golden Hurricane 29, Kennesaw State Owls 23 (IS4S Salute to Veterans Bowl, Cramton Bowl)
update games g
set status = 'final',
    home_score = 29,
    away_score = 23
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 16
  and h.slug = 'tulsa' and a.slug = 'kennesaw-state';

-- Buffalo Bulls @ North Texas Mean Green — North Texas Mean Green 44, Buffalo Bulls 35 (Frisco Football Classic, Ford Center at The Star)
update games g
set status = 'final',
    home_score = 44,
    away_score = 35
from teams h, teams a
where g.home_team_id = h.id and g.away_team_id = a.id
  and g.week = 16
  and h.slug = 'north-texas' and a.slug = 'buffalo';
