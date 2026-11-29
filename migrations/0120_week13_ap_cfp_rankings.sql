-- Week 13 AP Top 25 restamp (AP poll released 2026-11-22 via ESPN rankings API, NCAA.com cross-check; ESPN week label 13; 25/25 ranks, no ties).
-- And the CFP committee rankings restamp (2026-11-24, ESPN rankings API, NCAA.com cross-check, 25/25).
-- Sources: data/week13_ap_top25_2026.json, data/cfp_rankings_2026_11_24.json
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
  ('alabama', 6),
  ('tennessee', 7),
  ('wake-forest', 8),
  ('texas-tech', 9),
  ('ucla', 10),
  ('byu', 11),
  ('indiana', 12),
  ('iowa', 13),
  ('oregon', 14),
  ('usc', 15),
  ('arizona', 16),
  ('houston', 17),
  ('louisville', 18),
  ('oklahoma', 19),
  ('florida', 20),
  ('liberty', 21),
  ('boise-state', 22),
  ('ole-miss', 23),
  ('missouri', 24),
  ('ohio-state', 25)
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
  ('alabama', 6),
  ('miami', 7),
  ('wake-forest', 8),
  ('ucla', 9),
  ('byu', 10),
  ('texas-tech', 11),
  ('oregon', 12),
  ('iowa', 13),
  ('indiana', 14),
  ('usc', 15),
  ('arizona', 16),
  ('oklahoma', 17),
  ('houston', 18),
  ('louisville', 19),
  ('florida', 20),
  ('ohio-state', 21),
  ('ole-miss', 22),
  ('missouri', 23),
  ('washington', 24),
  ('nebraska', 25)
) as v(slug, rk) on v.slug = t.slug
where r.team_id = t.id and r.season = 2026 and r.week = 0;
