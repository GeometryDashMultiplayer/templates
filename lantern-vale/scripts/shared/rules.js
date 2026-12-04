// LANTERN VALE -- the SHARED rules (server and clients agree on these): the islands, the layout, prices, the year.
// tools/levelart/make_lantern_vale.py copies this file into both scripts (between the @shared markers).

const PX = 2.5;                              // level units per art pixel
const CYCLE_MS = 300000;                     // one day and its night: 5 minutes
const DAWN = 0.0, DAY = 0.06, DUSK = 0.62, NIGHT = 0.72, LATE = 0.94;   // fractions of the cycle
const PURSE_MAX = 40, START_COINS = 12;
const RED_MOON_EVERY = 5;                    // every fifth night the moon is red (a bigger wave)
const SEASON_DAYS = 3;                       // spring, summer, autumn, winter -- three days each, then the year turns

// The four islands, each harder than the last. The boat of the fourth carries the kingdom home: the run is won.
const ISLANDS = [
    { name: "Firstlight",   waves: 1.0,  big: 0.00, boat: 20, merchant: true,  hermit: "tower",  shrine: "archer",  tint: 0xffffff, seed: 11 },
    { name: "Mossreach",    waves: 1.35, big: 0.08, boat: 26, merchant: true,  hermit: "stable", shrine: "builder", tint: 0xe4f0dc, seed: 23 },
    { name: "Greywater",    waves: 1.7,  big: 0.16, boat: 32, merchant: false, hermit: "tower",  shrine: "farmer",  tint: 0xd8dce8, seed: 37 },
    { name: "Last Lantern", waves: 2.1,  big: 0.24, boat: 40, merchant: false, hermit: "stable", shrine: "archer",  tint: 0xf0dccc, seed: 51 },
];

// what the kingdom can build, by distance from the hearth (spots at least 80 apart: a coin pays the nearest within 70)
const WALL_OFFSETS = [420, 900, 1450, 2050];
const TOWER_OFFSETS = [640];
const HOUSE_OFFSETS = [-300, 300, -540, 540, -760, 760];   // homes: two per hearth level
const POP_BASE = 3, POP_PER_HOUSE = 2;
const COSTS = {
    recruit: 1, hearth: [3, 6, 10], wall: [2, 4, 7], tower: 5, ballista: 6, hammer: 2, bow: 2, scythe: 3, shield: 4,
    farm: 3, house: 3, hermit: 4, shrine: 5, merchant: 3, stable: 5, banner: 2, sail: 1,
};
const BUILD_MS = { wall: 6000, tower: 8000, farm: 5000, boat: 30000, house: 7000, ballista: 6000, stable: 7000 };
const WALL_HP = [0, 8, 16, 30];
const RIFT_HP = 40;
const KNIGHT_HP = 3;

function layoutOf(island) {
    const h = WORLD.hearthX, w = WORLD.width, i = island || 0;
    return {
        hearth: h,
        racks: { hammer: h - 120, bow: h + 120, scythe: h - 200, shield: h + 200 },
        camps: [260 + i * 120, w - 1100 + i * 80],
        rifts: [60, w - 60],                     // [the cliff rift (it always grows back), the wild rift (it can be destroyed)]
        boat: w - 520,
        farms: [h + 1030],
        banner: h + 1180, stable: h - 1180,
        hermitHut: h - 2600 + i * 260, shrine: h + 2550 - i * 200, chest: h - 3100 + ((i * 1777) % 900),
        merchant: w - 1100 + i * 80 + 210,
    };
}
let LAYOUT = layoutOf(0);

// the time of day: 0..1 through the cycle, the day number (1..), the phase and the season
function clockOf(ms) {
    const day = Math.floor(ms / CYCLE_MS) + 1;
    const f = (ms % CYCLE_MS) / CYCLE_MS;
    const phase = f < DAY ? "dawn" : f < DUSK ? "day" : f < NIGHT ? "dusk" : f < LATE ? "night" : "late";
    return { day, f, phase, night: phase === "night" || phase === "late", redMoon: day % RED_MOON_EVERY === 0, season: seasonOf(day) };
}
function seasonOf(day) { return ["spring", "summer", "autumn", "winter"][Math.floor((day - 1) / SEASON_DAYS) % 4]; }

// every place a coin can be paid into, with what it is now; `w` = the world as the server shares it (expanded)
function spotsOf(w) {
    const out = [];
    const L = LAYOUT, hl = w.hearth || 0;
    const isl = ISLANDS[w.island || 0];
    if (hl < COSTS.hearth.length) out.push({ id: "hearth", kind: "hearth", x: L.hearth, cost: COSTS.hearth[hl] });
    if (hl >= 1) {
        for (const tool of ["hammer", "bow"]) out.push({ id: "rack_" + tool, kind: "rack", tool, x: L.racks[tool], cost: COSTS[tool] });
        if ((w.farms || []).some(f => f && f.done)) out.push({ id: "rack_scythe", kind: "rack", tool: "scythe", x: L.racks.scythe, cost: COSTS.scythe });
        if (hl >= 2) out.push({ id: "rack_shield", kind: "rack", tool: "shield", x: L.racks.shield, cost: COSTS.shield });
        L.farms.forEach((x, i) => { if (!(w.farms || [])[i]) out.push({ id: "farm" + i, kind: "farm", index: i, x, cost: COSTS.farm }); });
    }
    (w.walls || []).forEach((wl, i) => {
        if (wl.building) return;
        const prev = (w.walls || []).find(o => o.side === wl.side && o.ring === wl.ring - 1);
        const prevOk = wl.ring === 0 || (prev && prev.tier >= 1);
        if (hl >= 1 && prevOk && wl.tier < Math.min(3, hl)) out.push({ id: "wall" + i, kind: "wall", index: i, x: wl.x, cost: COSTS.wall[wl.tier] });
    });
    (w.towers || []).forEach((t, i) => {
        if (!t.built && !t.building && hl >= 2) out.push({ id: "tower" + i, kind: "tower", index: i, x: t.x, cost: COSTS.tower });
        else if (t.built && !t.ballista && !t.building && w.hermits && w.hermits.tower) out.push({ id: "ballista" + i, kind: "ballista", index: i, x: t.x, cost: COSTS.ballista });
    });
    (w.houses || []).forEach((h, i) => {
        if (!h.built && !h.building && hl >= 1 + Math.floor(i / 2)) out.push({ id: "house" + i, kind: "house", index: i, x: h.x, cost: COSTS.house });
    });
    if (w.hermits && w.hermits.stable && !w.stable && !w.stableBuilding) out.push({ id: "stable", kind: "stable", x: L.stable, cost: COSTS.stable });
    if (!w.hermitHired) out.push({ id: "hermit", kind: "hermit", x: L.hermitHut, cost: COSTS.hermit });
    if (!w.blessing || w.blessing.until < (w.day || 1)) out.push({ id: "shrine", kind: "shrine", x: L.shrine, cost: COSTS.shrine });
    if (isl.merchant && w.merchantHere && !w.merchantPaid) out.push({ id: "merchant", kind: "merchant", x: L.merchant, cost: COSTS.merchant });
    if ((w.knights || 0) >= 2 && w.rifts && !w.rifts[1].dead && !w.assault && w.phase === "day") out.push({ id: "banner", kind: "banner", x: L.banner, cost: COSTS.banner });
    const boat = w.boat || {};
    if (hl >= 2 && !boat.built && !boat.building) out.push({ id: "boat", kind: "boat", x: L.boat, cost: isl.boat });
    if (boat.built && !w.sailing) out.push({ id: "sail", kind: "sail", x: L.boat, cost: COSTS.sail });
    return out;
}

// the spot a coin dropped at x pays into (the nearest within reach), or null
function spotAt(w, x, reach) {
    let best = null;
    for (const s of spotsOf(w)) {
        const d = Math.abs(s.x - x);
        if (d <= (reach || 70) && (!best || d < Math.abs(best.x - x))) best = s;
    }
    return best;
}

function initialWalls() {
    const walls = [];
    WALL_OFFSETS.forEach((off, ring) => { for (const side of [-1, 1]) walls.push({ x: LAYOUT.hearth + side * off, side, ring, tier: 0, hp: 0, building: 0 }); });
    return walls;
}
function initialTowers() {
    const t = [];
    TOWER_OFFSETS.forEach(off => { for (const side of [-1, 1]) t.push({ x: LAYOUT.hearth + side * off, side, built: false, building: 0, ballista: false }); });
    return t;
}
function initialHouses() { return HOUSE_OFFSETS.map(off => ({ x: LAYOUT.hearth + off, built: false, building: 0 })); }
function capOf(w) { return POP_BASE + POP_PER_HOUSE * (w.houses || []).filter(h => h.built).length; }
