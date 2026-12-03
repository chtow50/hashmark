#!/usr/bin/env node
/**
 * Builds data/player_games_2026.json: game-by-game rushing and receiving box lines for every player on the
 * /stats Rushers and Receivers boards (used by the game-log sparklines on /stats/rushing-leaders and
 * /stats/receiving-leaders).
 *
 *   node scripts/build-player-games.mjs --cfbd <cfbd-data dir>
 *
 * Inputs are files that were already pulled (no API calls, no key read here):
 *   - data/stats_2026.json: season lines (official box via cfbstats) and its as_of date.
 *   - <cfbd>/cache/games_players__seasonType-regular_*year-2026.json: CFBD /games/players box lines (ESPN box),
 *     week files plus any single-team re-pulls (deduped on game id + team).
 *   - <cfbd>/out/2026/{games,teams}.json: completed games and team names.
 * Deterministic. Every number is copied from a source file; nothing is estimated.
 */
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export const PLAYER_GAMES_PATH = "data/player_games_2026.json";
const ROOT = join(import.meta.dirname, "..");
const norm = (s) =>
  String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
const SUFFIX = /^(jr|sr|ii|iii|iv|v)\.?$/i;
const words = (name) =>
  String(name)
    .replace(/["“”][^"“”]*["“”]/g, " ") // drop quoted nicknames: Jayden "Duke" Scott -> Jayden Scott
    .replace(/,/g, " ")
    .trim()
    .split(/\s+/)
    .filter((w) => w && !SUFFIX.test(w));
export const playerKey = (name) => norm(words(name).join(" "));
const lastName = (name) => norm(words(name).at(-1) ?? "");
/** Last segment of a hyphenated surname: Lee-Knicely -> knicely (box names sometimes drop the first part). */
const lastSeg = (name) => norm(String(words(name).at(-1) ?? "").split("-").at(-1) ?? "");
/** Quoted nickname as the first name: Jayden "Duke" Scott -> "dukescott". */
const nickKey = (name) => {
  const m = /["“”]([^"“”]+)["“”]/.exec(String(name));
  return m ? norm(`${m[1]} ${words(name).at(-1) ?? ""}`) : null;
};
const num = (s) => {
  const x = Number(s);
  return Number.isFinite(x) ? x : null;
};
/** Calendar date in America/Chicago for an ISO instant. */
const chicagoDate = (iso) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));

const CAT = { rush: { name: "rushing", vol: "CAR" }, rec: { name: "receiving", vol: "REC" } };
const VOL = { rush: "att", rec: "rec" };

export function buildPlayerGames({ stats, cfbdDir }) {
  const read = (...p) => JSON.parse(readFileSync(join(cfbdDir, ...p), "utf8"));
  const asOf = stats.meta.as_of;
  const teams = read("out", "2026", "teams.json");
  const slugBySchool = new Map(teams.map((t) => [norm(t.school), t.slug]));
  const games = new Map(
    read("out", "2026", "games.json")
      .filter((g) => g.completed && g.season_type === "regular" && chicagoDate(g.start) <= asOf)
      .map((g) => [Number(g.id), g]),
  );

  // Each team's completed games through the stats date, in kickoff order.
  const schedule = {};
  for (const g of [...games.values()].sort((a, b) => a.start.localeCompare(b.start) || a.id - b.id)) {
    for (const home of [true, false]) {
      const slug = home ? g.home : g.away;
      if (!slug) continue;
      (schedule[slug] ??= []).push({
        gid: Number(g.id),
        w: g.week,
        date: chicagoDate(g.start),
        opp: (home ? g.away : g.home) ?? null,
        opp_name: home ? g.away_name : g.home_name,
        ha: g.neutral ? "N" : home ? "H" : "A",
        pf: home ? g.home_pts : g.away_pts,
        pa: home ? g.away_pts : g.home_pts,
      });
    }
  }

  // Box lines by team: slug -> athlete id -> { name, rush: {gid: [car, yds, td]}, rec: {...} }.
  const files = readdirSync(join(cfbdDir, "cache"))
    .filter((f) => f.startsWith("games_players__seasonType-regular_") && f.endsWith("_year-2026.json"))
    .sort();
  const box = new Map();
  const seen = new Set();
  const boxed = new Set();
  for (const f of files) {
    for (const g of read("cache", f)) {
      const gid = Number(g.id);
      if (!games.has(gid)) continue;
      for (const t of g.teams) {
        const slug = slugBySchool.get(norm(t.team));
        if (!slug || seen.has(`${gid}|${slug}`)) continue;
        seen.add(`${gid}|${slug}`);
        boxed.add(`${gid}|${slug}`);
        const byId = box.get(slug) ?? box.set(slug, new Map()).get(slug);
        for (const [pos, cat] of Object.entries(CAT)) {
          const c = t.categories.find((x) => x.name === cat.name);
          if (!c) continue;
          for (const ty of c.types) {
            const idx = { [cat.vol]: 0, YDS: 1, TD: 2 }[ty.name];
            if (idx == null) continue;
            for (const a of ty.athletes) {
              if (String(a.id).startsWith("-")) continue; // team rows
              const p = byId.get(String(a.id)) ?? byId.set(String(a.id), { name: a.name, rush: {}, rec: {} }).get(String(a.id));
              const line = (p[pos][gid] ??= [0, 0, 0]);
              line[idx] = num(a.stat) ?? 0;
            }
          }
        }
      }
    }
  }
  const total = (lines, i) => Object.values(lines).reduce((s, l) => s + l[i], 0);

  // Same rule as the QB Desk: exact team + name, else nickname + last name, else a unique same-team
  // last name (then last hyphen segment) whose game-box volume is within 15% of the official season volume.
  const out = { rush: {}, rec: {} };
  const report = { unmatched: [], off: [] };
  const matched = {};
  for (const pos of ["rush", "rec"]) {
    let m = 0;
    for (const r of stats[pos]) {
      const cands = [...(box.get(r.slug)?.entries() ?? [])].filter(([, p]) => Object.keys(p[pos]).length);
      const vol = r[VOL[pos]];
      let hit = cands.filter(([, p]) => playerKey(p.name) === playerKey(r.name));
      const nk = nickKey(r.name);
      if (!hit.length && nk) hit = cands.filter(([, p]) => playerKey(p.name) === nk);
      if (!hit.length)
        hit = cands.filter(([, p]) => lastName(p.name) === lastName(r.name) && vol > 0 && Math.abs(total(p[pos], 0) - vol) / vol <= 0.15);
      if (!hit.length)
        hit = cands.filter(([, p]) => lastSeg(p.name) === lastSeg(r.name) && vol > 0 && Math.abs(total(p[pos], 0) - vol) / vol <= 0.15);
      if (hit.length !== 1) {
        report.unmatched.push(`${r.name} (${r.slug}) ${hit.length ? "ambiguous" : "no match"}`);
        continue;
      }
      const [id, p] = hit[0];
      m++;
      const lines = Object.fromEntries(Object.entries(p[pos]).sort((a, b) => Number(a[0]) - Number(b[0])));
      out[pos][`${r.name}|${r.slug}`] = { id, box_name: p.name, lines };
      const [v, y, td] = [0, 1, 2].map((i) => total(lines, i));
      if (v !== vol || y !== r.yds || td !== r.td) report.off.push(`${pos} ${r.name} (${r.slug}) official ${vol}/${r.yds}/${r.td} vs game boxes ${v}/${y}/${td}`);
    }
    matched[pos] = `${m}/${stats[pos].length}`;
  }
  // Team games with no CFBD box posted for that team (shown as "box not posted", never as zero).
  const noBox = [];
  for (const [slug, list] of Object.entries(schedule)) for (const g of list) if (!boxed.has(`${g.gid}|${slug}`)) noBox.push(`${g.gid}|${slug}`);
  return {
    meta: {
      as_of: asOf,
      source: "CollegeFootballData (CFBD) /games/players box lines (ESPN box), regular season",
      season_source: "data/stats_2026.json (official box via cfbstats)",
      matched,
      no_box: noBox.sort(),
    },
    schedule,
    rush: out.rush,
    rec: out.rec,
    _report: report,
  };
}

function arg(name) {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : null;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const cfbdDir = arg("--cfbd");
  if (!cfbdDir) throw new Error("usage: --cfbd <cfbd-data dir>");
  const stats = JSON.parse(readFileSync(join(ROOT, "data/stats_2026.json"), "utf8"));
  const { _report, ...out } = buildPlayerGames({ stats, cfbdDir });
  writeFileSync(join(ROOT, PLAYER_GAMES_PATH), `${JSON.stringify(out)}\n`);
  console.log(`[player-games] wrote ${PLAYER_GAMES_PATH} · as_of ${out.meta.as_of} · matched rush ${out.meta.matched.rush}, rec ${out.meta.matched.rec} · no box ${out.meta.no_box.length}`);
  if (_report.unmatched.length) console.log(`[player-games] no game log:\n  ${_report.unmatched.join("\n  ")}`);
  console.log(`[player-games] season totals differ from game boxes: ${_report.off.length}`);
  if (process.argv.includes("--verbose")) console.log(`  ${_report.off.join("\n  ")}`);
}
