-- Week 14 AP Top 25 restamp (AP poll released 2026-11-29 via ESPN rankings API, NCAA.com cross-check; ESPN week label 14; 25/25 ranks, no ties).
-- And the CFP committee rankings restamp (2026-12-01, ESPN rankings API, NCAA.com cross-check, 25/25).
-- Sources: data/week14_ap_top25_2026.json, data/cfp_rankings_2026_12_01.json
-- Live board rows: rankings.season = 2026 AND rankings.week = 0. Does not touch hx_*, games, or anything else.

update rankings set ap_rank = null where season = 2026 and week = 0;

update rankings r
set ap_rank = v.rk
from teams t
join (values
  ('georgia', 1),
  ('utah', 2),
  ('notre-dame', 3),
  ('miami', 4),
  ('texas', 5),
  ('tennessee', 6),
  ('wake-forest', 7),
  ('texas-tech', 8),
  ('byu', 9),
  ('indiana', 10),
  ('iowa', 11),
  ('usc', 12),
  ('alabama', 13),
  ('arizona', 14),
  ('ucla', 15),
  ('houston', 16),
  ('oklahoma', 17),
  ('florida', 18),
  ('washington', 19),
  ('ohio-state', 20),
  ('oregon', 21),
  ('liberty', 22),
  ('boise-state', 23),
  ('ole-miss', 24),
  ('auburn', 25)
) as v(slug, rk) on v.slug = t.slug
where r.team_id = t.id and r.season = 2026 and r.week = 0;

update rankings set cfp_rank = null where season = 2026 and week = 0;

update rankings r
set cfp_rank = v.rk
from teams t
join (values
  ('georgia', 1),
  ('utah', 2),
  ('texas', 3),
  ('notre-dame', 4),
  ('tennessee', 5),
  ('miami', 6),
  ('wake-forest', 7),
  ('byu', 8),
  ('texas-tech', 9),
  ('iowa', 10),
  ('indiana', 11),
  ('usc', 12),
  ('alabama', 13),
  ('ucla', 14),
  ('oklahoma', 15),
  ('arizona', 16),
  ('oregon', 17),
  ('houston', 18),
  ('florida', 19),
  ('ohio-state', 20),
  ('ole-miss', 21),
  ('washington', 22),
  ('auburn', 23),
  ('kentucky', 24),
  ('wisconsin', 25)
) as v(slug, rk) on v.slug = t.slug
where r.team_id = t.id and r.season = 2026 and r.week = 0;
