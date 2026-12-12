import type { BallSeg, KF, PlayDef, Src, Tracks } from "./engine.ts";

// ---- shared alignments and tracks ----
const S: Record<string, Src> = {
  tnRun: { title: "Explaining the 'run' of Norvell's run-pass options", site: "Tomahawk Nation", date: "Mar 25, 2020", href: "https://www.tomahawknation.com/florida-state-football-fsu-noles/2020/3/25/21189326/whiteboard-wednesday-mike-norvell-run-pass-option-fsu-rpo-football-florida-state" },
  tnScheme: { title: "Breaking down Norvell's offense", site: "Tomahawk Nation", date: "Mar 11, 2020", href: "https://www.tomahawknation.com/florida-state-football-fsu-noles/2020/3/11/21167330/florida-state-football-scheme-film-review-norvell-memphis" },
  fsh: { title: "Mike Norvell's TE-inclusive spread offense", site: "Football Study Hall", date: "Jul 13, 2018", href: "https://www.footballstudyhall.com/2018/7/13/17568406/mike-norvells-te-inclusive-spread-offense-memphis-tigers-rpo" },
  usaRun: { title: "Plays from the Memphis running game", site: "USA Football", date: "2018", href: "https://blogs.usafootball.com/blog/5717/consider-using-these-plays-from-the-university-of-memphis-running-game" },
  usaPass: { title: "Plays from the Memphis passing game", site: "USA Football", date: "Mar 2, 2018", href: "https://blogs.usafootball.com/blog/5691/consider-using-these-plays-from-the-university-of-memphis-passing-game" },
  athletic: { title: "A pro-style offense that plays fast", site: "The Athletic", date: "Dec 23, 2019", href: "https://www.nytimes.com/athletic/1481295/2019/12/23/florida-state-in-depth-look-at-mike-norvells-offense/" },
  tnTriple: { title: "FSU's offense and the evolution of the spread", site: "Tomahawk Nation", date: "Oct 7, 2020", href: "https://www.tomahawknation.com/florida-state-football-fsu-seminoles/2020/10/7/21503592/fsu-offense-evolve-mike-norvell-cfb-dillingham-cam-newton-oregon-travis-spread" },
  tnTravis: { title: "How Norvell created a scheme around Jordan Travis", site: "Tomahawk Nation", date: "Feb 24, 2021", href: "https://www.tomahawknation.com/florida-state-football-fsu-seminoles/2021/2/24/22298410/mike-norvell-scheme-jordan-travis-midline-spread-triple-option-analysis-film-veer-scheme-playbook" },
  bc: { title: "Opponent Q&A: Florida State", site: "BC Interruption", date: "Nov 18, 2021", href: "https://www.bcinterruption.com/2021/11/18/22788820/boston-college-eagles-football-opponent-q-a-florida-state-seminoles-preview" },
  tnCounter: { title: "How FSU sparked its running game vs. LSU", site: "Tomahawk Nation", date: "Sep 6, 2023", href: "https://www.tomahawknation.com/florida-state-football-fsu-seminoles-college-cfb-acc-norvell-team-roster-schedule-game/2023/9/6/23860687/whiteboard-video-film-review-analysis-rushing-attack-counter-lsu-tigers" },
  oz: { title: "Is Florida State's new offense sustainable?", site: "The Outside Zone", date: "2020", href: "https://theoutsidezone.substack.com/p/is-florida-states-new-offense-sustainable" },
  tnUnbal: { title: "How Norvell uses unbalanced formations", site: "Tomahawk Nation", date: "Apr 21, 2021", href: "https://www.tomahawknation.com/florida-state-football-fsu-seminoles/2021/4/21/22392863/whiteboard-wednesday-mike-norvell-unbalanced-formations-analysis-film-scout-offense-scheme-sets" },
};
const STALK: Tracks = {
  X: [[0, 7, -0.8], [1.0, 7.2, 4.2], [1.5, "CBb", 0.1, -1.15]],
  CBb: [[0, 7, 6.5], [0.9, 7.3, 7.4], [1.6, 7.6, 6.6], [3.6, 9.0, 6.4]],
  Z: [[0, 46, -0.8], [0.9, 46.1, 3.0], [1.4, "CBf", 0.1, -1.15]],
  CBf: [[0, 46, 6.5], [0.8, 46.2, 6.0], [1.4, 45.8, 5.2], [3.6, 45.2, 5.2]],
};
const BUBBLE_DECOY: Tracks = {
  NB: [[0, 31, 4], [0.5, 32.2, 3.4], [1.1, 35.0, 2.4], [1.7, 37.2, 1.9], [2.5, 35.0, 4.4], [3.6, 30.5, 7.4]],
  Y: [[0, 35, -1], [0.4, 36.2, -2.0], [0.9, 38.2, -1.9], [1.4, 39.6, -0.8], [2.0, 40.2, 0.6], [3.6, 40.4, 1.0]],
};
const BUBBLE_THROW: Tracks = {
  NB: [[0, 31, 4], [0.5, 29.8, 3.0], [1.0, 28.4, 2.2], [1.5, 28.6, 2.6], [2.2, 34.0, 4.4], [3.2, "Y", -1.2, 0.2]],
  Y: [[0, 35, -1], [0.4, 36.2, -2.0], [0.9, 37.8, -2.0], [1.15, 38.4, -1.7], [1.5, 39.5, -0.6], [2.0, 40.4, 2.4], [2.5, 41.0, 5.8], [3.0, 41.3, 8.0], [3.6, 41.4, 8.7]],
  QB: [[0, 20, -4], [0.25, 20, -4.3], [0.75, 20, -4.3], [0.95, 20.2, -4.4], [1.4, 20.2, -4.4]],
  RB: [[0, 20, -6.8], [0.55, 20.4, -4.6], [0.75, 20.6, -3.9], [1.2, 20.85, -1.4], [1.55, 20.8, 0.6], [2.2, 20.8, 2.0], [3.6, 20.8, 2.2]],
  FS: [[0, 25, 12.5], [0.8, 26.0, 12.2], [1.6, 31.0, 11.0], [2.5, 37.4, 9.8], [3.0, "Y", 0.3, 1.2]],
  CBf: [[0, 46, 6.5], [0.8, 46.2, 6.0], [1.4, 45.8, 5.2], [2.4, 45.0, 5.4], [3.6, 44.0, 7.0]],
};
const BALL_GIVE_PISTOL: BallSeg[] = [["a", "C", "QB", 0, 0.25], ["h", "QB", 0.25, 0.72], ["h", "RB", 0.72, 99]];
const BALL_BUBBLE_PISTOL: BallSeg[] = [["a", "C", "QB", 0, 0.25], ["h", "QB", 0.25, 0.95], ["a", "QB", "Y", 0.95, 1.2], ["h", "Y", 1.2, 99]];
// pass-rush block for 4 DL vs 5 OL (+H), offset in time by s
function rush(s: number): Tracks {
  return {
    DEb: [[s, 15.4, 1], [s + 0.5, 15.2, -0.6], [s + 1.2, 15.6, -2.8], [s + 2.0, 16.6, -4.4], [s + 2.8, 17.4, -5.2]],
    LT: [[s, 16.8, -1], [s + 0.4, "DEb", 0.85, -0.85]],
    DTl: [[s, 19, 0.9], [s + 0.5, 18.9, 0.0], [s + 1.4, 18.9, -1.2], [s + 2.4, 19.0, -2.0]],
    LG: [[s, 18.4, -0.9], [s + 0.35, "DTl", 0.0, -1.15]],
    C: [[s, 20, -0.7], [s + 0.5, 20.1, -1.6], [s + 2.0, 20.1, -2.2]],
    DTr: [[s, 22.4, 0.9], [s + 0.5, 22.3, 0.0], [s + 1.4, 22.0, -1.2], [s + 2.4, 21.8, -2.0]],
    RG: [[s, 21.6, -0.9], [s + 0.35, "DTr", -0.1, -1.15]],
    RT: [[s, 23.2, -1], [s + 0.5, 23.3, -2.0], [s + 2.0, 23.2, -2.8]],
  };
}

// ================= PLAY 1: INDY =================
const indyBase: Tracks = {
  C: [[0, 20, -0.7], [0.45, "DTl", 0.9, -1.0]],
  LG: [[0, 18.4, -0.9], [0.45, "DTl", -0.95, -0.95], [0.9, "DTl", -1.25, 0.2], [1.4, "W", -0.4, -1.15]],
  LT: [[0, 16.8, -1], [0.45, "DEb", 1.0, -0.8]],
  RG: [[0, 21.6, -0.9], [0.4, "DTr", -0.5, -1.05]],
  RT: [[0, 23.2, -1], [0.5, 24.0, 0.6], [1.2, "M", 1.0, -0.8]],
  H: [[0, 24.7, -1.9], [0.45, "DEf", -0.7, -0.95]],
  DEb: [[0, 15.4, 1], [0.5, 15.4, 0.4], [1.5, 15.6, -0.3], [3.6, 16.4, 0.4]],
  DTl: [[0, 19, 0.9], [0.5, 18.8, 1.3], [1.6, 18.4, 1.9], [3.6, 18.3, 2.1]],
  DTr: [[0, 22.6, 0.9], [0.5, 22.4, 1.3], [1.5, 22.6, 1.8], [3.6, 22.7, 1.9]],
  DEf: [[0, 26, 1], [0.5, 25.6, 0.6], [1.5, 25.4, 0.4], [3.6, 25.0, 1.2]],
  W: [[0, 17.6, 4.6], [0.6, 18.0, 4.2], [1.4, 18.2, 4.0], [2.4, 18.6, 4.4], [3.6, 19.8, 7.2]],
  M: [[0, 22.6, 4.8], [0.6, 22.5, 4.0], [1.2, 22.4, 3.6], [2.4, 22.6, 3.8], [3.6, 23.2, 5.4]],
  ...STALK,
  SS: [[0, 12, 8], [0.9, 13, 7.2], [2.0, 16.4, 7.6], [3.6, 19.0, 9.6]],
  QB: [[0, 20, -4], [0.25, 20, -4.3], [0.75, 20, -4.3], [1.3, 19.4, -4.9]],
  RB: [[0, 20, -6.8], [0.55, 20.4, -4.6], [0.75, 20.6, -3.9], [1.2, 20.85, -1.4], [1.55, 20.8, 0.9], [1.95, 21.0, 4.0], [2.45, 21.5, 7.6], [2.85, 21.9, 9.3], [3.2, 22.0, 9.8]],
  FS: [[0, 25, 12.5], [0.8, 24.6, 12.0], [1.8, 23.6, 11.0], [2.85, "RB", 0.7, 1.0]],
  ...BUBBLE_DECOY,
};
const INDY: PlayDef = {
  key: "indy", name: "Indy: inside zone RPO with a bubble", short: "Indy RPO", family: "RPO", los: 35, dur: 3.6,
  formation: "Pistol, H-back on the wing, two receivers to the field (11 personnel)",
  defense: "4-2-5, single-high Cover 3, nickel apexed over the two-receiver side",
  readKey: "The nickel (NB), the apex defender between the H-back and the slot. He is the 7th box defender if he plays the run.",
  attribution: "Norvell-specific. \"Indy\" is Norvell's name for inside zone, and Tomahawk Nation broke down this exact Pistol-wing RPO from his film. Inside zone RPOs are common across football; the H-wing version is his.",
  assign: [
    { title: "QB", detail: "Open perpendicular to the line, ride the RB, eyes on the nickel. Give unless the nickel steps into the box." },
    { title: "RB", detail: "Aim at the playside A gap and read the 3-technique's block: bang it, bend it or bounce it." },
    { title: "Offensive line", detail: "Zone right. C and LG double the 1-technique, LG climbs to the W. RG takes the 3-technique, RT climbs to the M, LT cuts off the backside end." },
    { title: "H-back", detail: "From the wing, seal the field end. He is the 6th blocker that makes it six on six." },
    { title: "Y (slot)", detail: "Bubble: gain depth, then catch the ball going downhill." },
    { title: "X and Z", detail: "Stalk-block the corners so the bubble has room." },
  ],
  points: [
    "The line blocks run on every snap. Linemen climbing is legal on the bubble because the pass is caught behind the line.",
    "The decision is made at the mesh, not after. A late pull gets the QB hit.",
    "If the nickel walks into the box before the snap, it is seven on six and the bubble is the call.",
    "The H-back gives the run a lead blocker and adds an extra gap the defense has to fit.",
  ],
  why: "This is the engine of his run game. The bubble handles the nickel without anyone blocking him, so the QB doesn't have to be a runner for the run game to work. Tomahawk Nation's film notes say Norvell tags a bubble even on straight runs to keep that defender honest.",
  whyStats: [
    "Memphis 2018 ran for 279.9 yards a game (4th in FBS) while QB Brady White had −43 rushing yards (The Athletic).",
    "His offenses ranked #11 in rush EPA in 2018 (Memphis) and #7 in 2022 (FSU), our CFBD data.",
    "A&M's line already grades #36 in adj line yards, so a six-on-six inside zone suits what A&M has.",
  ],
  srcs: [S.tnRun, S.tnScheme, S.athletic],
  base: indyBase,
  scns: [
    {
      key: "give", label: "NB stays wide: give", read: ["NB"], result: "Handoff. An inside zone gain of about 9 yards (illustrative).", over: {}, ball: BALL_GIVE_PISTOL,
      notes: [[0, "Snap. Six blockers for six box defenders; the nickel is left unblocked on purpose."], [0.3, "The QB rides the mesh with his eyes on the nickel."], [0.65, "The nickel widens with the bubble, so the box is six on six: hand it off."], [1.4, "The RB presses the A gap while RT and LG climb to the linebackers."], [2.3, "Only the free safety is left. He tackles about 9 yards downfield."]],
    },
    {
      key: "bubble", label: "NB crashes: throw bubble", read: ["NB"], result: "Bubble. About 8 yards after the catch (illustrative).", over: BUBBLE_THROW, ball: BALL_BUBBLE_PISTOL,
      notes: [[0, "Snap. Same look, same blocking."], [0.3, "The QB rides the mesh with his eyes on the nickel."], [0.6, "The nickel triggers on the run fake, so he can't also cover the bubble."], [0.95, "The QB pulls and throws the bubble while Z stalks the corner."], [1.6, "Y has two blockers' worth of grass; the safety comes from 25 yards inside."]],
    },
  ],
};

// ================= PLAY 2: ZONE-READ TRIPLE =================
const triBase: Tracks = {
  X: STALK.X, CBb: STALK.CBb, Z: STALK.Z, CBf: STALK.CBf,
  H: [[0, 15.2, -1], [0.45, "DEb", 0.5, -1.05]],
  DEb: [[0, 13.8, 1], [0.5, 14.2, 0.8], [1.5, 14.6, 1.0], [3.6, 14.6, 1.4]],
  LT: [[0, 16.8, -1], [0.4, 16.0, 0.4], [1.0, "W", -0.1, -1.15]],
  W: [[0, 17.0, 4.6], [0.6, 16.4, 4.0], [1.2, 16.2, 3.4], [2.4, 16.6, 3.8], [3.6, 17.6, 6.4]],
  DTl: [[0, 17.6, 0.9], [0.5, 17.4, 1.3], [1.6, 17.0, 1.8], [3.6, 16.9, 1.9]],
  LG: [[0, 18.4, -0.9], [0.4, "DTl", -0.35, -1.1]],
  DTr: [[0, 20.9, 0.9], [0.5, 20.7, 1.3], [1.6, 20.4, 1.8], [3.6, 20.4, 2.0]],
  C: [[0, 20, -0.7], [0.4, "DTr", -0.45, -1.05]],
  RG: [[0, 21.6, -0.9], [0.45, 22.0, 0.8], [1.0, "M", 0.4, -1.15]],
  M: [[0, 21.6, 4.8], [0.6, 21.4, 4.0], [1.2, 21.2, 3.6], [2.4, 21.0, 3.8], [3.6, 20.4, 6.0]],
  RT: [[0, 23.2, -1], [0.5, 22.5, -1.6], [2.0, 22.3, -1.8]],
  DEf: [[0, 24.6, 1], [0.5, 24.2, -0.4], [1.0, 23.6, -2.0], [1.6, 23.2, -2.8], [2.4, 23.0, -3.2], [3.6, 23.3, -2.9]],
  QB: [[0, 20, -5], [0.25, 20, -5.3], [0.7, 20, -5.3], [1.3, 20.6, -5.6]],
  RB: [[0, 21.4, -5], [0.3, 21.0, -4.7], [0.7, 19.8, -4.3], [1.15, 18.9, -2.0], [1.55, 18.6, 0.3], [2.0, 18.7, 3.6], [2.5, 18.4, 7.2], [2.9, 18.1, 9.0], [3.3, 18.0, 9.5]],
  FS: [[0, 25, 12.5], [0.8, 24, 12], [1.8, 21.0, 10.8], [2.9, "RB", 0.8, 1.0]],
  SS: [[0, 11.5, 7.5], [1.0, 13.0, 7.0], [2.0, 15.4, 7.4], [2.9, "RB", -1.1, 0.3]],
  ...BUBBLE_DECOY,
};
const DE_CRASH: KF[] = [[0, 24.6, 1], [0.4, 24.4, -0.2], [0.8, 23.4, -2.6], [1.2, 21.9, -3.8], [1.6, 22.0, -3.6], [2.4, 24.4, -2.4], [3.6, 25.8, 0.5]];
const RB_FAKE_TRI: KF[] = [[0, 21.4, -5], [0.3, 21.0, -4.7], [0.7, 19.8, -4.3], [1.15, 18.9, -2.0], [1.55, 18.6, 0.3], [2.0, 18.6, 1.4], [3.6, 18.6, 1.6]];
const TRIPLE: PlayDef = {
  key: "triple", name: "Zone-read triple: zone read with a bubble", short: "Read triple", family: "Option", los: 35, dur: 3.6,
  formation: "Shotgun 2x2, tight end attached to the boundary, RB offset to the field",
  defense: "4-2-5, single-high Cover 3",
  readKey: "Two reads. First the unblocked field DE (give or keep), then the nickel (keep or throw the bubble).",
  attribution: "A generic spread-option concept that Norvell's FSU staff built the 2020 offense around once Jordan Travis took over. Tomahawk Nation called it the zone-read triple and listed it among his most-called plays that year.",
  assign: [
    { title: "QB", detail: "Read the field DE at the mesh. If he crashes, pull and read the nickel: keep if he widens, throw the bubble if he comes." },
    { title: "RB", detail: "Inside zone path to the left; on a give, find the cutback behind the reach blocks." },
    { title: "Offensive line", detail: "Zone left. Leave the field DE unblocked; RT hinges to protect the B gap; C and LG reach the tackles; LT and RG climb to the linebackers." },
    { title: "Tight end", detail: "Reach the boundary end." },
    { title: "Y (slot)", detail: "Bubble to the field: the third option." },
    { title: "X and Z", detail: "Stalk the corners." },
  ],
  points: [
    "Two defenders are left unblocked and both are read, so the line gets extra hats on the inside.",
    "The QB must ride the mesh long enough to make the DE commit.",
    "On a keep, the QB attacks the outside shoulder of the nickel to make him choose.",
    "FSU often dressed straight runs like this, so the defense has to defend all three options every time.",
  ],
  why: "Option football takes defenders out of the play without blocking them. That mattered at FSU in 2020, when the line was the weak spot, and Travis was a run threat. Tomahawk Nation's film notes say Norvell kept the same plays for Travis and changed the reads and checks.",
  whyStats: [
    "FSU 2020 ranked #2 in rush EPA but #122 in pass EPA (our CFBD data): the option run game carried that offense.",
    "Norvell's offenses ranked top 25 in adj explosiveness in 7 of the 12 seasons he called plays; the triple is built to hit big plays on the perimeter.",
  ],
  srcs: [S.tnTriple, S.tnTravis, S.oz],
  base: triBase,
  scns: [
    {
      key: "give", label: "DE sits: give", read: ["DEf"], result: "Handoff. A cutback gain of about 9 yards (illustrative).", over: {}, ball: [["a", "C", "QB", 0, 0.25], ["h", "QB", 0.25, 0.68], ["h", "RB", 0.68, 99]],
      notes: [[0, "Snap. The line zones left and leaves the field DE unblocked as the first read."], [0.35, "The QB reads the DE at the mesh."], [0.6, "The DE sits and plays the QB: hand it off."], [1.4, "The RB cuts into the A gap behind the reach blocks."], [2.5, "The safeties fill about 9 yards downfield."]],
    },
    {
      key: "keep", label: "DE crashes, NB widens: keep", read: ["DEf", "NB"], result: "QB keep in the alley. About 10 yards (illustrative).",
      over: {
        DEf: DE_CRASH, RB: RB_FAKE_TRI,
        QB: [[0, 20, -5], [0.25, 20, -5.3], [0.7, 20, -5.3], [1.1, 21.2, -5.5], [1.5, 23.6, -4.8], [1.9, 25.8, -2.6], [2.4, 27.4, 1.2], [2.9, 28.2, 5.0], [3.3, 28.5, 7.0]],
        NB: [[0, 31, 4], [0.5, 32.2, 3.4], [1.1, 34.8, 2.6], [1.6, 35.8, 2.2], [2.2, 32.6, 3.4], [2.9, "QB", 1.2, 0.5]],
        FS: [[0, 25, 12.5], [0.8, 25.4, 11.6], [1.8, 27, 9], [2.9, "QB", -0.2, 1.3]],
        M: [[0, 21.6, 4.8], [0.6, 21.4, 4.0], [1.2, 21.2, 3.6], [2.0, 22.4, 3.6], [3.0, 25.0, 4.6]],
        SS: [[0, 11.5, 7.5], [1.0, 13.0, 7.0], [2.0, 15.4, 7.4], [3.6, 17.0, 8.0]],
      },
      ball: [["a", "C", "QB", 0, 0.25], ["h", "QB", 0.25, 99]],
      notes: [[0, "Snap. Same zone-left look."], [0.5, "The DE crashes down the line after the RB: the QB pulls."], [1.1, "Second read is the nickel. He widens with the bubble, so the QB keeps."], [1.9, "The QB turns up in the alley between the DE and the nickel."], [2.7, "The nickel and free safety rally about 10 yards downfield."]],
    },
    {
      key: "throw", label: "DE crashes, NB attacks: bubble", read: ["DEf", "NB"], result: "Bubble. About 9 yards after the catch (illustrative).",
      over: {
        DEf: DE_CRASH, RB: RB_FAKE_TRI,
        QB: [[0, 20, -5], [0.25, 20, -5.3], [0.7, 20, -5.3], [1.05, 21.0, -5.5], [1.25, 21.3, -5.5], [1.8, 21.4, -5.3]],
        NB: [[0, 31, 4], [0.5, 30.0, 2.8], [1.0, 28.0, 0.8], [1.4, 26.6, -1.2], [2.0, 30.0, 1.0], [3.6, 36.5, 6.5]],
        Y: [[0, 35, -1], [0.4, 36.2, -2.0], [0.9, 37.8, -2.0], [1.35, 38.6, -1.6], [1.7, 39.6, -0.4], [2.2, 40.4, 2.6], [2.7, 41.0, 5.8], [3.1, 41.3, 8.2], [3.6, 41.4, 8.9]],
        FS: [[0, 25, 12.5], [0.8, 26, 12.2], [1.6, 31, 11], [2.5, 37.4, 10], [3.1, "Y", 0.3, 1.2]],
        CBf: BUBBLE_THROW.CBf,
        SS: [[0, 11.5, 7.5], [1.0, 13.0, 7.0], [2.0, 15.4, 7.4], [3.6, 17.0, 8.0]],
      },
      ball: [["a", "C", "QB", 0, 0.25], ["h", "QB", 0.25, 1.1], ["a", "QB", "Y", 1.1, 1.4], ["h", "Y", 1.4, 99]],
      notes: [[0, "Snap. Same zone-left look."], [0.5, "The DE crashes: the QB pulls."], [0.9, "Second read: the nickel attacks the QB, which leaves the bubble uncovered."], [1.1, "The QB throws the bubble before the nickel arrives."], [1.8, "Y runs behind Z's stalk block while the free safety chases from depth."]],
    },
  ],
};

// ================= PLAY 3: SPLIT ZONE =================
const splitBase: Tracks = {
  ...indyBase,
  H: [[0, 24.7, -1.9], [0.35, 22.8, -2.6], [0.75, 19.4, -2.8], [1.1, 17.0, -1.8], [1.3, "DEb", 0.9, -0.75]],
  DEb: [[0, 15.4, 1], [0.5, 15.6, 0.3], [1.1, 16.0, -0.5], [1.6, 15.6, -0.4], [3.6, 15.2, 0.2]],
  LT: [[0, 16.8, -1], [0.45, 16.9, 0.8], [1.1, "W", 0.1, -1.15]],
  W: [[0, 17.6, 4.6], [0.6, 17.4, 4.0], [1.3, 17.2, 3.5], [2.4, 17.4, 3.8], [3.6, 18.6, 6.4]],
  LG: [[0, 18.4, -0.9], [0.4, "DTl", 0.55, -1.0]],
  DTl: [[0, 19, 0.9], [0.5, 18.7, 1.2], [1.5, 18.0, 1.6], [3.6, 17.8, 1.8]],
  C: [[0, 20, -0.7], [0.45, 20.7, 0.9], [1.1, "M", -0.55, -1.1]],
  M: [[0, 22.6, 4.8], [0.6, 22.6, 4.0], [1.3, 22.4, 3.6], [2.4, 22.2, 3.9], [3.6, 21.4, 6.4]],
  DTr: [[0, 22.6, 0.9], [0.5, 22.5, 1.3], [1.5, 22.8, 1.6], [3.6, 22.9, 1.8]],
  RG: [[0, 21.6, -0.9], [0.4, "DTr", -0.5, -1.05]],
  RT: [[0, 23.2, -1], [0.4, "DEf", -0.6, -1.0]],
  DEf: [[0, 26, 1], [0.5, 25.7, 0.6], [1.5, 25.4, 0.5], [3.6, 24.8, 1.4]],
  RB: [[0, 20, -6.8], [0.55, 20.4, -4.6], [0.75, 20.6, -3.9], [1.15, 21.1, -1.8], [1.5, 20.6, 0.5], [1.9, 20.0, 3.6], [2.4, 19.6, 7.4], [2.8, 19.4, 9.4], [3.2, 19.3, 9.9]],
  FS: [[0, 25, 12.5], [0.8, 24.4, 12], [1.8, 22, 11], [2.8, "RB", 0.8, 0.9]],
  SS: [[0, 12, 8], [0.9, 13.2, 7.2], [2.0, 16.0, 7.8], [2.8, "RB", -1.1, 0.4]],
};
const SPLIT: PlayDef = {
  key: "split", name: "Split zone with a bubble tag", short: "Split zone", family: "Run / RPO", los: 35, dur: 3.6,
  formation: "Pistol, H-back on the wing, two receivers to the field",
  defense: "4-2-5, single-high Cover 3",
  readKey: "The nickel, the playside contain player. On the line or in the box, throw the bubble; outside the box, hand off.",
  attribution: "Norvell-specific usage of a common concept. USA Football's breakdown of Memphis film shows split zone paired with a playside bubble and the QB reading the contain player; BC Interruption's 2021 FSU scout lists split zone as a staple and describes the fake-split-zone throw to the tight end.",
  assign: [
    { title: "QB", detail: "Read the nickel at the mesh: out of the box, give; in the box, throw the bubble." },
    { title: "RB", detail: "Press the playside A gap, then cut back off the H-back's kick-out." },
    { title: "Offensive line", detail: "Zone right. RT on the field end, RG on the 3-technique, LG reaches the 1-technique, C and LT climb to the linebackers. The backside end is left for the H." },
    { title: "H-back", detail: "Sift across the formation behind the line and kick out the backside end." },
    { title: "Y (slot)", detail: "Bubble to the field." },
    { title: "X and Z", detail: "Stalk the corners. On the play-action version X runs off the boundary corner." },
  ],
  points: [
    "The H's sift creates a cutback lane on the backside, which is where most split-zone yards come from.",
    "The H must stay tight to the line so he doesn't cross the RB's path at the mesh.",
    "Run it until the backside safety starts firing at the H, then call the play-action leak off the same look.",
  ],
  why: "Split zone gives the run a lead blocker without a fullback and attacks a defense in two directions at once. BC Interruption's scouting of the 2021 offense noted that FSU would run split zone three times and then fake it and throw to the tight end. The same report said the offense needed explosive plays to score rather than long drives.",
  whyStats: [
    "FSU 2021 ranked #16 in adj explosiveness but #67 in adj success rate (our ridge model), which matches that scouting report.",
    "His success rate has been top 20 only 3 times in 12 called seasons. Constraint plays like the H leak are how he manufactures chunk gains instead.",
  ],
  srcs: [S.usaRun, S.bc, S.tnScheme],
  base: splitBase,
  scns: [
    {
      key: "give", label: "NB outside the box: give", read: ["NB"], result: "Handoff. A cutback gain of about 9 yards (illustrative).", over: {}, ball: BALL_GIVE_PISTOL,
      notes: [[0, "Snap. The line zones right while the H comes back across the formation."], [0.4, "The QB reads the nickel while the H sifts behind the line."], [0.7, "The nickel stays outside the box: hand it off."], [1.3, "The H kicks out the backside end, which opens the cutback lane."], [1.9, "The RB cuts back off the center's climb; LT walls off the W."], [2.6, "The safeties rally about 9 yards downfield."]],
    },
    {
      key: "bubble", label: "NB in the box: bubble", read: ["NB"], result: "Bubble. About 8 yards after the catch (illustrative).",
      over: { ...BUBBLE_THROW }, ball: BALL_BUBBLE_PISTOL,
      notes: [[0, "Snap. Same split-zone look."], [0.35, "The QB reads the nickel."], [0.6, "The nickel fits the run, which leaves Y alone outside."], [0.95, "The QB pulls and throws the bubble."], [1.6, "Y runs behind Z's block; the free safety chases from the middle."]],
    },
    {
      key: "leak", label: "Called: PA H leak", read: ["SS"], result: "Play-action to the H in the boundary flat. About 11 yards (illustrative).",
      over: {
        H: [[0, 24.7, -1.9], [0.35, 22.8, -2.6], [0.75, 19.4, -2.8], [1.05, 17.2, -2.4], [1.4, 15.0, -1.2], [1.8, 13.2, 1.4], [2.2, 12.4, 4.4], [2.7, 12.0, 8.0], [3.2, 11.8, 11.0]],
        DEb: [[0, 15.4, 1], [0.5, 15.6, 0.3], [1.0, 16.2, -0.6], [1.4, 17.0, -1.8], [1.9, 18.0, -3.0], [2.5, 18.6, -3.6]],
        SS: [[0, 12, 8], [0.6, 13.4, 6.6], [1.1, 15.0, 5.2], [1.6, 15.6, 4.6], [2.2, 15.0, 5.2], [2.95, "H", 1.2, -0.6]],
        X: [[0, 7, -0.8], [1.0, 7.3, 5.0], [2.0, 7.8, 12.0], [3.2, 8.2, 20.0]],
        CBb: [[0, 7, 6.5], [0.8, 7.2, 8.0], [2.0, 7.6, 14.0], [3.2, 9.2, 21.2]],
        QB: [[0, 20, -4], [0.25, 20, -4.3], [0.8, 20, -4.3], [1.3, 19.6, -5.0], [1.75, 19.4, -5.2], [2.4, 19.4, -5.2]],
        RB: [[0, 20, -6.8], [0.55, 20.4, -4.6], [0.75, 20.6, -3.9], [1.15, 20.4, -2.6], [1.6, "DEb", 1.0, -0.2]],
        W: [[0, 17.6, 4.6], [0.6, 17.4, 3.8], [1.3, 16.8, 3.0], [2.4, 16.4, 3.4]],
        M: [[0, 22.6, 4.8], [0.6, 22.5, 3.8], [1.3, 21.8, 3.0], [2.4, 21.8, 3.2]],
        FS: [[0, 25, 12.5], [0.8, 24.4, 12.0], [1.8, 20, 11], [2.6, 15, 9.5], [3.3, "H", 0.6, 1.2]],
      },
      ball: [["a", "C", "QB", 0, 0.25], ["h", "QB", 0.25, 1.75], ["a", "QB", "H", 1.75, 2.15], ["h", "H", 2.15, 99]],
      notes: [[0, "A called play-action off the same split-zone look, not an in-play read."], [0.35, "The H starts his sift exactly like the run."], [0.8, "The boundary safety has seen the kick-out all game and triggers downhill."], [1.1, "The H slips the end instead of kicking him and leaks to the flat."], [1.75, "The QB throws behind the safety; X has run the corner off deep."], [2.4, "The H turns upfield and the free safety tackles from depth."]],
    },
  ],
};

// ================= PLAY 4: GT COUNTER READ =================
const counterBase: Tracks = {
  X: STALK.X, CBb: STALK.CBb, Z: STALK.Z, CBf: STALK.CBf,
  DEb: [[0, 14.0, 1.0], [0.5, 14.3, 0.4], [1.2, 14.8, -0.4], [1.6, 14.2, -0.4], [3.6, 13.4, 0.2]],
  RG: [[0, 21.6, -0.9], [0.3, 21.3, -1.8], [0.7, 19.0, -2.0], [1.05, 16.6, -1.4], [1.3, "DEb", 0.8, -0.7]],
  RT: [[0, 23.2, -1], [0.35, 22.9, -2.0], [0.8, 20.4, -2.6], [1.25, 17.0, -1.6], [1.6, 16.3, 0.3], [1.9, "W", 0.3, -1.15]],
  W: [[0, 16.6, 4.6], [0.6, 16.9, 4.0], [1.3, 17.2, 3.2], [1.9, 17.0, 2.8], [3.6, 17.8, 4.4]],
  DTl: [[0, 17.7, 0.9], [0.5, 18.0, 1.0], [1.5, 18.5, 1.4], [3.6, 18.7, 1.6]],
  LT: [[0, 16.8, -1], [0.4, "DTl", -0.6, -0.95]],
  LG: [[0, 18.4, -0.9], [0.3, 18.8, 0.0], [0.7, 19.3, 1.6], [1.2, "M", -0.4, -1.15]],
  DTr: [[0, 20.9, 0.9], [0.5, 21.1, 1.2], [1.5, 21.6, 1.4], [3.6, 21.7, 1.5]],
  C: [[0, 20, -0.7], [0.4, "DTr", -0.9, -0.7]],
  M: [[0, 21.4, 4.8], [0.6, 21.0, 4.2], [1.2, 20.2, 3.6], [2.0, 19.0, 3.6], [3.6, 19.4, 6.6]],
  H: [[0, 15.2, -1], [0.5, 15.4, 0.9], [1.1, 14.8, 3.6], [1.5, "SS", 0.6, -1.1]],
  SS: [[0, 11.5, 7.5], [0.8, 12.6, 6.4], [1.5, 13.6, 5.4], [2.5, 13.6, 5.6], [3.6, 14.0, 7.0]],
  DEf: [[0, 24.6, 1], [0.5, 24.3, -0.6], [1.0, 23.6, -2.6], [1.6, 23.0, -3.4], [2.4, 22.0, -3.0], [3.6, 20.5, -1.5]],
  QB: [[0, 20, -5], [0.25, 20, -5.3], [0.75, 20.1, -5.3], [1.2, 20.8, -5.6]],
  RB: [[0, 21.4, -5], [0.3, 21.9, -5.1], [0.55, 20.8, -4.7], [0.75, 19.9, -4.4], [1.15, 18.6, -3.0], [1.6, 17.0, -1.0], [1.9, 16.4, 0.6], [2.3, 16.0, 3.4], [2.8, 15.6, 7.4], [3.2, 15.4, 9.4], [3.5, 15.3, 9.9]],
  FS: [[0, 25, 12.5], [0.8, 23.5, 12], [1.8, 19.0, 10.5], [3.2, "RB", 0.9, 0.9]],
  NB: [[0, 31, 4], [0.6, 31.4, 4.4], [1.4, 32.6, 4.4], [3.6, 30, 6]],
  Y: [[0, 35, -1], [1.0, 34.2, 2.6], [1.5, "NB", 0.2, -1.15]],
};
const COUNTER: PlayDef = {
  key: "counter", name: "GT counter read", short: "Counter read", family: "Gap run / option", los: 35, dur: 3.6,
  formation: "Shotgun 2x2, tight end attached to the boundary, RB offset to the field",
  defense: "4-2-5, single-high Cover 3",
  readKey: "The field DE. Both backside linemen pull away from him, so he is unblocked and read.",
  attribution: "Counter is Norvell's signature run family: Tomahawk Nation called it FSU's bread-and-butter run concept in 2023, with GT, GH and QB counter variations. The Outside Zone's 2020 film review describes FSU pulling the right guard and tackle while isolating and reading the defensive end. This read version is the 2020 Travis-era form.",
  assign: [
    { title: "QB", detail: "Mesh going left and read the field DE: if he sits, give; if he chases the pullers, pull it and run where he left." },
    { title: "RB", detail: "Counter step right, take the mesh going left, follow the pullers and cut off the RT's block." },
    { title: "Offensive line", detail: "Playside blocks down: LT on the 3-technique, C back on the 1-technique. LG climbs to the M. RG pulls and kicks out the end man; RT pulls and wraps through the hole for the W." },
    { title: "Tight end", detail: "Release inside the end and block the boundary safety." },
    { title: "Y and Z", detail: "Block the nickel and the field corner, which springs a QB keep." },
    { title: "X", detail: "Stalk the boundary corner." },
  ],
  points: [
    "The pullers are the key. Linebackers and the read end are taught to follow pulling linemen, which is what makes the keep work.",
    "The kick-out guard aims at the end man's inside hip; the wrapping tackle gets his eyes inside first.",
    "Run counter after zone, then counter off counter. Tomahawk Nation's film breakdown says Norvell calls plays this way, in sequences built off what he just showed.",
  ],
  why: "Counter gives him numbers and misdirection at the point of attack, and pulling two linemen pulls the linebackers with them. Adding the read means the defense can't sell out on the pullers without leaving the QB open. FSU kept running it even when defenses expected it, adjusting by formation and who pulled.",
  whyStats: [
    "FSU 2022 ranked #7 in rush EPA (our CFBD data), the peak of the counter-based run game.",
    "Against LSU in 2023, FSU ran for 39 yards on 11 first-half carries, then 83 on 12 in the fourth quarter once Norvell ran counter away from LSU's best tackle (Tomahawk Nation).",
    "The warning sign: FSU fell to #89 in rush EPA in 2023 (our data), and Tomahawk Nation noted every opponent knew counter was coming.",
  ],
  srcs: [S.tnCounter, S.oz, S.tnScheme, S.usaRun],
  base: counterBase,
  scns: [
    {
      key: "give", label: "DE sits: give", read: ["DEf"], result: "Counter handoff. About 9 yards (illustrative).", over: {}, ball: [["a", "C", "QB", 0, 0.25], ["h", "QB", 0.25, 0.72], ["h", "RB", 0.72, 99]],
      notes: [[0, "Snap. RG and RT pull left; the field DE is left unblocked as the read."], [0.3, "The RB counter-steps right, then takes the mesh going left."], [0.6, "The DE sits wide to play the QB: hand it off."], [1.3, "RG kicks out the end man and RT wraps through the hole for the W."], [2.0, "The tight end climbs to the boundary safety while the RB follows the pullers."], [2.8, "The free safety tackles about 9 yards downfield."]],
    },
    {
      key: "keep", label: "DE chases: QB keeps", read: ["DEf"], result: "QB keep to the vacated side. About 8 yards (illustrative).",
      over: {
        DEf: [[0, 24.6, 1], [0.4, 23.8, 0.2], [0.8, 22.6, -1.0], [1.2, 21.4, -2.2], [1.6, 21.0, -2.4], [2.4, 22.4, -1.4], [3.6, 24.4, 1.2]],
        QB: [[0, 20, -5], [0.25, 20, -5.3], [0.75, 20.1, -5.3], [1.1, 21.0, -5.4], [1.5, 23.0, -4.6], [1.9, 24.6, -2.6], [2.4, 25.6, 1.0], [2.9, 26.2, 5.2], [3.3, 26.5, 7.6]],
        RB: [[0, 21.4, -5], [0.3, 21.9, -5.1], [0.55, 20.8, -4.7], [0.75, 19.9, -4.4], [1.15, 18.6, -3.0], [1.6, 17.0, -1.0], [1.9, 16.4, 0.6], [2.4, 16.2, 1.6], [3.6, 16.2, 1.8]],
        FS: [[0, 25, 12.5], [0.8, 24.6, 12], [1.8, 25.2, 9.5], [2.9, "QB", 0.4, 1.3]],
        NB: [[0, 31, 4], [0.6, 31, 4.4], [1.4, 30, 4.6], [2.2, 28.6, 5.2], [3.0, "QB", 1.3, 0.3]],
      },
      ball: [["a", "C", "QB", 0, 0.25], ["h", "QB", 0.25, 99]],
      notes: [[0, "Snap. Same counter look with two pullers."], [0.55, "The DE chases the pullers and squeezes toward the RB: the QB pulls."], [1.1, "With both backside linemen gone, the QB has the space the DE left."], [1.9, "Y walls off the nickel and the QB turns up the field side."], [2.8, "The free safety and nickel rally about 8 yards downfield."]],
    },
  ],
};

// ================= PLAY 5: SLOT FADE + RB SEAM =================
const fadeBase: Tracks = {
  ...rush(0),
  H: [[0, 24.8, -1.0], [0.4, "DEf", -0.8, -0.85]],
  DEf: [[0, 26, 1], [0.5, 26.0, -0.6], [1.2, 25.2, -2.8], [2.0, 24.0, -4.4], [2.8, 23.0, -5.2]],
  QB: [[0, 20, -5], [0.25, 20, -5.3], [0.7, 20, -6.6], [1.0, 20, -7.0], [3.5, 20.1, -7.0]],
  RB: [[0, 21.4, -5], [0.4, 23.4, -5.0], [0.8, 26.6, -3.6], [1.2, 28.0, -0.6], [1.7, 28.6, 4.0], [2.3, 28.8, 10.0], [2.9, 28.9, 15.0], [3.5, 29.0, 19.0]],
  M: [[0, 22.6, 4.6], [0.5, 23.4, 4.2], [1.0, 25.6, 3.6], [1.5, 27.2, 4.6], [2.1, 27.6, 7.4], [2.7, 27.8, 11.2], [3.5, 28.0, 15.6]],
  Y: [[0, 35, -1], [0.4, 35.8, 1.6], [1.0, 37.4, 6.6], [1.6, 39.0, 12.0], [2.2, 40.6, 17.4], [2.8, 41.8, 22.4], [3.2, 42.4, 25.2], [3.5, 42.6, 26.4]],
  NB: [[0, 35.2, 3.5], [0.4, 35.4, 3.8], [1.0, 36.4, 5.6], [1.6, 37.8, 10.6], [2.2, 39.2, 15.8], [2.8, 40.2, 20.6], [3.5, 41.4, 25.0]],
  FS: [[0, 26, 14], [0.8, 26.4, 14.4], [1.6, 27.4, 15.4], [2.2, 29.0, 17.0], [2.8, 33.0, 20.0], [3.5, 38.5, 23.5]],
  SS: [[0, 26.6, 5.5], [0.6, 26.0, 5.0], [1.0, 25.4, 5.4], [1.5, 24.6, 5.8], [3.5, 24.0, 6.0]],
  W: [[0, 18.4, 4.8], [0.8, 19.6, 5.6], [1.6, 20.6, 6.0], [3.5, 21.0, 6.2]],
  X: [[0, 7, -0.8], [0.8, 7.4, 4.0], [1.4, 7.6, 8.0], [1.8, 8.8, 9.0], [2.5, 13.0, 9.4], [3.5, 16.0, 9.6]],
  CBb: [[0, 7, 6.0], [0.6, 7.2, 6.6], [1.4, 7.8, 9.6], [1.8, 8.6, 10.4], [2.5, 12.2, 10.8], [3.5, 15.0, 11.0]],
  Z: [[0, 46, -0.8], [0.8, 46.2, 4.0], [1.4, 46.4, 8.0], [1.7, 46.0, 6.6], [3.5, 45.8, 6.6]],
  CBf: [[0, 46, 5.5], [0.6, 46.1, 6.4], [1.4, 46.4, 9.4], [1.8, 46.2, 8.4], [3.5, 46.0, 8.2]],
};
const FADE: PlayDef = {
  key: "fade", name: "Slot fade with an RB seam", short: "Slot fade", family: "Shot pass", los: 35, dur: 3.5,
  formation: "Shotgun 2x2, tight end attached to the field side, RB offset to the field",
  defense: "4-2-5, Cover 1 (man across, free safety in the middle, W as the rat)",
  readKey: "The free safety (FS). He can't help on both vertical routes in the middle of the field.",
  attribution: "Norvell-specific. USA Football's breakdown of Memphis 2017 film shows this exact pairing: a slot fade with a running back seam, Riley Ferguson finding Anthony Miller against Cover 1. The X dig and Z hitch here are our fill-in for the backside, which the source doesn't describe.",
  assign: [
    { title: "QB", detail: "Three-step drop from the gun. Find the free safety: if he stays home, throw the fade; if he jumps the fade, throw the seam." },
    { title: "Y (slot)", detail: "Fade: win the release, then stack outside and away from the nickel." },
    { title: "RB", detail: "Free release outside the tight end, then run the seam on the M linebacker." },
    { title: "Protection", detail: "Five linemen plus the tight end against a four-man rush; the tight end takes the field end." },
    { title: "Z", detail: "Hitch at about 7 yards to hold the field corner (our fill-in)." },
    { title: "X", detail: "Backside dig as the outlet (our fill-in)." },
  ],
  points: [
    "The slot fade has more grass to work with than an outside fade, and it can isolate a great receiver on a safety or nickel.",
    "The seam puts two verticals on one safety, which makes the play work against Cover 2 and quarters too.",
    "The ball has to be out by about 1.7 seconds. That makes protection the swing factor.",
  ],
  why: "Norvell's passing game hunts matchups rather than spacing. Tomahawk Nation notes he recruits tall outside receivers and shifty slots and moves them to where he can isolate a defender. This play puts his best slot on a nickel with only one deep safety to help.",
  whyStats: [
    "Memphis 2017 ranked #4 in pass EPA and #1 in adj explosiveness (our data); Ferguson threw for 4,257 yards and 38 TDs.",
    "Memphis was 4th in FBS in total yards in 2017 at 532.1 a game (USA Football).",
    "The risk is protection. His offenses allowed 35 sacks (#106) in 2016, 36 (#108) in 2021 and 46 (#131) in 2024.",
    "A&M ranked #114 in adj pass EPA and #124 in adj explosiveness in 2026: shot plays like this are the gap he was hired to close.",
  ],
  srcs: [S.usaPass, S.tnUnbal, S.tnScheme],
  base: fadeBase,
  scns: [
    {
      key: "fade", label: "FS stays home: fade", read: ["FS"], result: "Slot fade completed about 22 yards downfield (illustrative).", over: {},
      ball: [["a", "C", "QB", 0, 0.25], ["h", "QB", 0.25, 1.7], ["a", "QB", "Y", 1.7, 2.75], ["h", "Y", 2.75, 99]],
      notes: [[0, "Cover 1: man across, the free safety in the middle, W as the rat."], [0.5, "The QB reads the free safety off the snap."], [1.2, "The free safety drifts toward the RB's seam, so Y is one-on-one with the nickel."], [1.7, "Throw the fade outside and away from the trailing nickel."], [2.75, "Caught about 22 yards downfield."]],
    },
    {
      key: "seam", label: "FS jumps fade: seam", read: ["FS"], result: "Seam to the RB about 10 yards down, with room to run (illustrative).",
      over: {
        FS: [[0, 26, 14], [0.6, 27.4, 14.6], [1.2, 31.4, 16.4], [1.8, 35.8, 18.6], [2.4, 37.6, 19.6], [3.5, 33.0, 19.0]],
      },
      ball: [["a", "C", "QB", 0, 0.25], ["h", "QB", 0.25, 1.6], ["a", "QB", "RB", 1.6, 2.3], ["h", "RB", 2.3, 99]],
      notes: [[0, "Same Cover 1 look."], [0.5, "The QB reads the free safety."], [1.1, "The free safety cheats over the top of the slot fade."], [1.6, "That leaves the RB on the M linebacker in the seam: throw it."], [2.3, "Caught about 10 yards down with the free safety out of position."]],
    },
  ],
};

// ================= PLAY 6: PLAY-ACTION FLOOD =================
const SN = 1.2;
const floodBase: Tracks = {
  ...rush(SN),
  DEb: [[0, 14.0, 1.0], [SN, 14.0, 1.0], [SN + 0.5, 14.2, -0.6], [SN + 1.2, 15.0, -2.6], [SN + 2.0, 16.0, -4.0], [SN + 3.0, 16.6, -4.6]],
  LT: [[0, 16.8, -1], [SN, 16.8, -1], [SN + 0.4, "DEb", 0.85, -0.85]],
  RT: [[0, 23.2, -1], [SN, 23.2, -1], [SN + 0.4, 23.0, -1.9], [SN + 1.4, 23.0, -2.5]],
  DEf: [[0, 24.8, 1], [SN, 24.8, 1], [SN + 0.5, 24.7, -0.8], [SN + 1.0, 24.2, -2.4], [SN + 1.4, 24.0, -2.6], [SN + 3.4, 23.8, -2.8]],
  RB: [[0, 20, -6.8], [SN, 20, -6.8], [SN + 0.4, 20.6, -4.8], [SN + 0.8, 23.0, -3.6], [SN + 1.1, "DEf", -0.3, -1.0]],
  QB: [[0, 20, -4], [SN, 20, -4], [SN + 0.25, 20, -4.3], [SN + 0.6, 20.2, -4.6], [SN + 1.0, 20.0, -5.6], [SN + 1.4, 20.0, -6.0]],
  H: [[0, 15.0, -1.0], [SN, 15.0, -1.0], [SN + 0.4, 15.3, 1.0], [SN + 0.8, 17.2, 3.6], [SN + 1.3, 20.4, 4.6], [SN + 1.8, 24.4, 5.0], [SN + 2.3, 28.4, 5.0], [SN + 2.8, 32, 4.8], [SN + 3.4, 34.5, 4.6]],
  X: [[0, 11, -0.8], [0.3, 11.8, -1.6], [SN, 19.4, -2.8], [SN + 0.3, 22.4, -3.3], [SN + 0.7, 26.4, -2.0], [SN + 1.2, 30.8, 0.0], [SN + 1.7, 35.2, 1.6], [SN + 2.2, 39.4, 2.4], [SN + 2.8, 43.4, 2.8], [SN + 3.4, 45.4, 3.0]],
  Y: [[0, 37, -1.0], [SN, 37, -1.0], [SN + 0.5, 37.4, 3.0], [SN + 1.0, 37.8, 7.0], [SN + 1.5, 40.4, 10.4], [SN + 2.0, 44.0, 14.0], [SN + 2.5, 47.0, 17.4], [SN + 3.1, 49.0, 20.6]],
  Z: [[0, 45, -0.8], [SN, 45, -0.8], [SN + 0.6, 45.4, 4.6], [SN + 1.4, 45.8, 11.0], [SN + 2.2, 46.0, 17.0], [SN + 3.0, 46.0, 22.0]],
  CBf: [[0, 45, 5.0], [SN, 45, 5.0], [SN + 0.6, 45.0, 7.2], [SN + 1.4, 45.4, 12.6], [SN + 2.2, 45.0, 18.6], [SN + 3.0, 44.8, 21.6]],
  FS: [[0, 26, 10.5], [SN, 26, 10.5], [SN + 0.6, 26.4, 10.4], [SN + 1.4, 28.0, 11.6], [SN + 2.2, 31, 13.4], [SN + 3.0, 34, 15.4]],
  SS: [[0, 14.5, 6.5], [SN, 17.0, 6.6], [SN + 0.6, 16.8, 6.0], [SN + 1.4, 18.0, 7.0], [SN + 3.4, 20, 7.6]],
  CBb: [[0, 11, 5.5], [SN, 12.4, 7.0], [SN + 1.0, 13.0, 10.0], [SN + 3.4, 14, 12]],
  W: [[0, 17.4, 4.4], [SN, 19.2, 4.6], [SN + 0.4, 19.6, 3.4], [SN + 1.0, 20.4, 5.6], [SN + 1.8, 21.4, 7.0], [SN + 3.4, 22.0, 7.4]],
  M: [[0, 22.4, 4.6], [SN, 23.8, 4.8], [SN + 0.4, 23.6, 3.6], [SN + 1.0, 24.6, 5.4], [SN + 1.8, 26.4, 7.6], [SN + 3.4, 27.0, 8.0]],
  NB: [[0, 33.6, 3.6], [SN, 35.0, 3.6]],
};
const FLOOD: PlayDef = {
  key: "flood", name: "Play-action flood with fly-to-arc motion", short: "PA flood", family: "Play-action pass", los: 86, dur: 4.6,
  formation: "Pistol with an H-back on the boundary wing, twins to the field; X in fly motion from the boundary",
  defense: "4-2-5, Cover 3 in the red zone, with the safety bumping on motion",
  readKey: "The nickel (NB), the field flat defender: high-low him between the flat and the corner. If he splits them, the read moves to the M linebacker for the shallow.",
  attribution: "Norvell-specific. Tomahawk Nation's breakdown of his Memphis film describes this play: Pistol with an H-back, the No. 1 receiver's fly motion turning into an arc, the RB cut-blocking the unblocked edge rusher, and the Flood concept, \"a Norvell favorite,\" with routes to the flat, the back of the end zone and a shallow cross from the backside.",
  assign: [
    { title: "QB", detail: "Snap on the fly, fake the run, set and read the nickel: sink, throw the flat; jump, throw the corner. If he splits them, check the M and hit the shallow." },
    { title: "X", detail: "Fly motion across the formation, then arc to the field flat." },
    { title: "Y (slot)", detail: "Corner route to the back pylon of the end zone." },
    { title: "Z", detail: "Go route that carries the field corner out of the corner route's window." },
    { title: "H-back", detail: "Shallow cross from the backside under the hook defenders." },
    { title: "RB", detail: "Sell the run fake, then cut-block the unblocked field end." },
    { title: "Offensive line", detail: "Play-action protection that shows run; they stay within a yard of the line." },
  ],
  points: [
    "The fly motion makes the defense bump and puts a fourth threat on the edge before the snap.",
    "Three levels to the same side (flat, corner, end line) overload a single flat defender.",
    "The shallow from the backside punishes linebackers who bite on the run fake.",
    "The RB's cut block is the protection. If the end isn't blocked, the QB can't set his feet.",
  ],
  why: "Play-action is how his tight ends and H-backs get open. Football Study Hall noted that almost every Memphis snap was a straight run, an RPO or play-action, so blocking tight ends didn't have to win as route runners. The run action creates the openings. Flood turns that run respect into easy reads for the QB.",
  whyStats: [
    "Memphis 2019 ranked #7 in pass EPA and #2 in adj explosiveness (our data); Brady White threw for 4,014 yards and 33 TDs.",
    "FSU 2022 ranked #2 in adj explosiveness with a top-10 run game (#7 rush EPA). Play-action works best when the run game has to be respected.",
  ],
  srcs: [S.tnScheme, S.fsh, S.usaPass],
  base: floodBase,
  scns: [
    {
      key: "flat", label: "NB sinks: throw flat", read: ["NB"], result: "Flat to X, turned up the sideline for about 8 yards (illustrative).",
      over: {
        NB: [[0, 33.6, 3.6], [SN, 35.0, 3.6], [SN + 0.6, 35.6, 4.6], [SN + 1.2, 37.2, 7.0], [SN + 1.8, 38.8, 9.0], [SN + 2.4, 40.2, 9.6], [SN + 3.0, "X", -0.2, 1.3]],
        X: [[0, 11, -0.8], [0.3, 11.8, -1.6], [SN, 19.4, -2.8], [SN + 0.3, 22.4, -3.3], [SN + 0.7, 26.4, -2.0], [SN + 1.2, 30.8, 0.0], [SN + 1.7, 35.2, 1.6], [SN + 2.2, 39.4, 2.4], [SN + 2.6, 42.4, 5.0], [SN + 3.2, 44.2, 8.6], [SN + 3.4, 44.4, 9.0]],
      },
      ball: [["h", "C", 0, SN], ["a", "C", "QB", SN, SN + 0.25], ["h", "QB", SN + 0.25, SN + 1.7], ["a", "QB", "X", SN + 1.7, SN + 2.1], ["h", "X", SN + 2.1, 99]],
      notes: [[0, "Before the snap, X goes in fly motion across the formation and the boundary safety bumps toward the middle."], [SN, "Snap on the fly. The QB fakes the run while the motion man arcs toward the flat."], [SN + 0.7, "The RB cut-blocks the unblocked field end. Three levels: X in the flat, Y to the back pylon, H on the shallow."], [SN + 1.3, "The QB reads the nickel, the field flat defender."], [SN + 1.7, "The nickel sinks under the corner route, so throw the flat."], [SN + 2.3, "X turns up the sideline and the nickel recovers to tackle."]],
    },
    {
      key: "corner", label: "NB jumps flat: corner", read: ["NB"], result: "Corner route caught at the back pylon for a touchdown (illustrative).",
      over: {
        NB: [[0, 33.6, 3.6], [SN, 35.0, 3.6], [SN + 0.6, 35.8, 3.0], [SN + 1.2, 37.4, 1.8], [SN + 1.8, 38.6, 2.0], [SN + 2.6, 41.6, 3.8], [SN + 3.4, 44.0, 4.4]],
      },
      ball: [["h", "C", 0, SN], ["a", "C", "QB", SN, SN + 0.25], ["h", "QB", SN + 0.25, SN + 1.55], ["a", "QB", "Y", SN + 1.55, SN + 2.25], ["h", "Y", SN + 2.25, 99]],
      notes: [[0, "Before the snap, X goes in fly motion and the defense bumps."], [SN, "Snap on the fly and the run fake."], [SN + 0.7, "The RB cuts the field end while all three routes flood the field side."], [SN + 1.2, "The QB reads the nickel."], [SN + 1.55, "The nickel jumps the flat, so throw the corner behind him."], [SN + 2.25, "Caught at the back pylon while the corner is still carrying Z on the go."]],
    },
    {
      key: "shallow", label: "NB splits it, M bites: shallow", read: ["NB", "M"], result: "Shallow to the H, who turns up for about 7 yards (illustrative).",
      over: {
        NB: [[0, 33.6, 3.6], [SN, 35.0, 3.6], [SN + 0.6, 35.6, 4.0], [SN + 1.2, 36.4, 4.6], [SN + 1.8, 37.0, 5.0], [SN + 2.4, 37.4, 5.2], [SN + 3.4, 33.0, 9.4]],
        M: [[0, 22.4, 4.6], [SN, 23.8, 4.8], [SN + 0.4, 23.2, 3.0], [SN + 0.8, 22.6, 2.2], [SN + 1.8, 22.9, 2.5], [SN + 2.6, 25.6, 4.8], [SN + 3.4, 28.0, 8.4]],
        W: [[0, 17.4, 4.4], [SN, 19.2, 4.6], [SN + 0.4, 19.4, 3.0], [SN + 1.0, 19.8, 3.2], [SN + 1.4, 20.6, 3.6], [SN + 2.2, 23.0, 4.4], [SN + 3.4, 26.6, 6.6]],
        H: [[0, 15.0, -1.0], [SN, 15.0, -1.0], [SN + 0.4, 15.3, 1.0], [SN + 0.8, 17.2, 3.6], [SN + 1.3, 20.4, 4.6], [SN + 1.8, 24.4, 5.0], [SN + 2.1, 26.8, 5.4], [SN + 2.5, 29.0, 7.4], [SN + 3.0, 30.6, 10.0], [SN + 3.4, 31.4, 11.6]],
        FS: [[0, 26, 10.5], [SN, 26, 10.5], [SN + 0.6, 26.4, 10.4], [SN + 1.4, 27.4, 11.2], [SN + 2.2, 29.0, 11.4], [SN + 3.0, "H", 0.4, 1.3]],
      },
      ball: [["h", "C", 0, SN], ["a", "C", "QB", SN, SN + 0.25], ["h", "QB", SN + 0.25, SN + 1.7], ["a", "QB", "H", SN + 1.7, SN + 2.05], ["h", "H", SN + 2.05, 99]],
      notes: [[0, "Before the snap, X goes in fly motion and the defense bumps."], [SN, "Snap on the fly and the run fake."], [SN + 0.5, "Both linebackers bite hard on the run fake."], [SN + 1.3, "The nickel hangs between the flat and the corner, so neither is clean."], [SN + 1.7, "The read moves to the M, who is still recovering: throw the shallow to H in the empty hook zone."], [SN + 2.1, "H catches on the run and turns up; the free safety tackles."]],
    },
  ],
};
export const PLAYS: PlayDef[] = [INDY, TRIPLE, SPLIT, COUNTER, FADE, FLOOD];

/** Library filter tabs on /playbook. Every play belongs to exactly one category. */
export type PlayCategory = "zone" | "option" | "pass";
export const PLAY_CATEGORIES: { key: PlayCategory; label: string; blurb: string }[] = [
  { key: "zone", label: "Zone & RPO", blurb: "Inside and split zone with a throw built in for the defender the line leaves alone." },
  { key: "option", label: "Option", blurb: "The QB reads an unblocked defender and hands off or keeps." },
  { key: "pass", label: "Shots & play-action", blurb: "Vertical shots and run-action throws off the same looks." },
];
export const PLAY_CATEGORY: Record<string, PlayCategory> = {
  indy: "zone",
  split: "zone",
  triple: "option",
  counter: "option",
  fade: "pass",
  flood: "pass",
};
export const DEFAULT_PLAY = PLAYS[0]!.key;
export function findPlay(key: string | undefined): PlayDef {
  return PLAYS.find((p) => p.key === key) ?? PLAYS[0]!;
}
/** Scenario (QB read branch) index for a key, 0 when missing or unknown. */
export function scenarioIndex(play: PlayDef, key: string | undefined): number {
  const i = key ? play.scns.findIndex((s) => s.key === key) : -1;
  return i < 0 ? 0 : i;
}
