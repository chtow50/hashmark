-- Final regular-season AP Top 25 (Week 15, released 2026-12-06) + final CFP committee rankings (Selection Sunday, 2026-12-06).
-- Sources: ESPN rankings API (AP Poll Week 15; Playoff Committee Rankings; CFP Seedings), NCAA.com cross-check 25/25 for both.
-- Packs: data/week15_ap_top25_2026.json, data/cfp_rankings_2026_12_06.json (also lists the 12-team field and seeds).
-- Live board rows: rankings.season = 2026 AND rankings.week = 0. Does not touch hx_*, games, or anything else.

update rankings set ap_rank = null where season = 2026 and week = 0;

update rankings r
set ap_rank = v.rk
from teams t
join (values
  ('georgia', 1),
  ('utah', 2),
  ('notre-dame', 3),
  ('wake-forest', 4),
  ('texas', 5),
  ('miami', 6),
  ('tennessee', 7),
  ('indiana', 8),
  ('texas-tech', 9),
  ('byu', 10),
  ('iowa', 11),
  ('usc', 12),
  ('alabama', 13),
  ('arizona', 14),
  ('ucla', 15),
  ('houston', 16),
  ('oklahoma', 17),
  ('florida', 18),
  ('washington', 19),
  ('oregon', 20),
  ('boise-state', 21),
  ('ohio-state', 22),
  ('auburn', 23),
  ('ole-miss', 24),
  ('new-mexico', 25)
) as v(slug, rk) on v.slug = t.slug
where r.team_id = t.id and r.season = 2026 and r.week = 0;

update rankings set cfp_rank = null where season = 2026 and week = 0;

update rankings r
set cfp_rank = v.rk
from teams t
join (values
  ('georgia', 1),
  ('utah', 2),
  ('notre-dame', 3),
  ('wake-forest', 4),
  ('texas', 5),
  ('tennessee', 6),
  ('miami', 7),
  ('byu', 8),
  ('indiana', 9),
  ('texas-tech', 10),
  ('iowa', 11),
  ('usc', 12),
  ('alabama', 13),
  ('oklahoma', 14),
  ('ucla', 15),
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
