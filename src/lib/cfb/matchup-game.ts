/**
 * Which meeting the matchup engine shows when two teams play more than once (title-game and bowl rematches):
 * the next game that is not FINAL yet, otherwise the most recent FINAL. It used to take the earliest meeting,
 * so /matchup?home=miami&away=wake-forest showed the Sept. 18 game instead of the Dec. 5 ACC title game.
 * Pure SQL fragment (alias `g` = games) so a PGlite test can run it.
 */
export const MATCHUP_GAME_ORDER =
  "order by case when g.status = 'final' then 1 else 0 end, case when g.status <> 'final' then g.kickoff_date end asc, g.kickoff_date desc";
