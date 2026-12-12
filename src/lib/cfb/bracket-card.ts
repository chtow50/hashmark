/**
 * Client-only bracket card: a 1200×675 PNG of the visitor's own CFP picks, drawn on a canvas from
 * numbers already on the page (seed, HX, and the HX win probability of each pick). No new rating.
 */
import { CFP_GAMES, ROUND_LABEL, type ResolvedGame, type RoundKey, type SimTeam } from "./sim-hub";
import { readableColor } from "./sim-display";

export type CardPick = { slug: string; seed: number; p: number | null };

const W = 1200;
const H = 675;

function cssVar(name: string, fallback: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

export async function renderBracketCard(
  games: ResolvedGame[],
  teams: Map<string, SimTeam>,
  probs: Record<string, number | null>,
  seedOf: (slug: string) => number | null,
): Promise<Blob> {
  await document.fonts?.ready;
  const bg = cssVar("--color-bg", "#09090b");
  const surface = cssVar("--color-surface", "#121214");
  const raised = cssVar("--color-raised", "#1a1a1e");
  const fg = cssVar("--color-fg", "#f2f1ec");
  const muted = cssVar("--color-muted", "#a3a29b");
  const faint = cssVar("--color-faint", "#8f8e88");
  const accent = cssVar("--color-accent", "#c5ccd4");
  const display = '600 30px "Barlow Condensed", "Arial Narrow", sans-serif';
  const sans = (px: number, w = 500) => w + " " + px + 'px "IBM Plex Sans", Arial, sans-serif';
  const mono = (px: number) => px + 'px "IBM Plex Mono", "Courier New", monospace';

  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d");
  if (!g) throw new Error("no canvas");
  g.fillStyle = bg;
  g.fillRect(0, 0, W, H);
  // Header
  g.fillStyle = accent;
  g.fillRect(48, 44, 4, 22);
  g.fillRect(57, 36, 4, 30);
  g.fillStyle = fg;
  g.font = display;
  g.fillText("MY CFP BRACKET", 76, 64);
  g.font = mono(14);
  g.fillStyle = faint;
  g.fillText("HASHMARK · 2026-27 COLLEGE FOOTBALL PLAYOFF", 76, 88);

  const rounds: RoundKey[] = ["r1", "qf", "sf", "nc"];
  const colX = [48, 330, 612, 894];
  const colW = 258;
  const top = 120;
  const bottom = H - 70;
  const order: Record<RoundKey, string[]> = {
    r1: ["r1-tb", "r1-bb", "r1-ti", "r1-mt"],
    qf: ["qf-rose", "qf-peach", "qf-cotton", "qf-fiesta"],
    sf: ["sf-orange", "sf-sugar"],
    nc: ["nc"],
  };
  const byId = new Map(games.map((x) => [x.id, x]));
  rounds.forEach((rk, ci) => {
    g.font = mono(12);
    g.fillStyle = faint;
    g.fillText(ROUND_LABEL[rk].toUpperCase(), colX[ci], top - 8);
    const ids = order[rk];
    const slotH = (bottom - top) / ids.length;
    ids.forEach((id, i) => {
      const gm = byId.get(id) ?? (CFP_GAMES.find((x) => x.id === id) as ResolvedGame);
      const y = top + i * slotH + slotH / 2 - 34;
      g.fillStyle = surface;
      g.beginPath();
      g.roundRect(colX[ci], y, colW, 68, 10);
      g.fill();
      g.font = mono(11);
      g.fillStyle = faint;
      g.fillText(gm.name.replace("CFP ", "").toUpperCase(), colX[ci] + 12, y + 18);
      const win = gm.winner ? teams.get(gm.winner) : undefined;
      if (win) {
        g.fillStyle = readableColor(win.color);
        g.fillRect(colX[ci] + 12, y + 30, 4, 26);
        g.fillStyle = fg;
        g.font = sans(20, 600);
        const sd = seedOf(win.slug);
        g.fillText((sd ? sd + "  " : "") + win.shortName, colX[ci] + 24, y + 50, colW - 100);
        const p = probs[id];
        if (p != null) {
          g.font = mono(13);
          g.fillStyle = muted;
          g.textAlign = "right";
          g.fillText(Math.round(p * 100) + "%", colX[ci] + colW - 12, y + 50);
          g.textAlign = "left";
        }
      } else {
        g.fillStyle = raised;
        g.fillRect(colX[ci] + 12, y + 32, colW - 24, 22);
        g.fillStyle = faint;
        g.font = sans(13);
        g.fillText("No pick", colX[ci] + 20, y + 48);
      }
    });
  });
  const champ = byId.get("nc")?.winner ? teams.get(byId.get("nc")!.winner!) : undefined;
  if (champ) {
    g.font = mono(12);
    g.fillStyle = faint;
    g.fillText("MY CHAMPION", 894, 140);
    g.fillStyle = readableColor(champ.color);
    g.font = '600 46px "Barlow Condensed", "Arial Narrow", sans-serif';
    g.fillText(champ.shortName.toUpperCase(), 894, 186, colW);
  }
  g.font = sans(14);
  g.fillStyle = muted;
  g.fillText("% = HX win probability for that pick. Picks are mine, not a forecast.", 48, H - 30);
  g.textAlign = "right";
  g.fillStyle = fg;
  g.font = mono(14);
  g.fillText("hashmarkcfb.com/sim", W - 48, H - 30);
  g.textAlign = "left";
  return await new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob"))), "image/png"));
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
