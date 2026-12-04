// LANTERN VALE -- the SERVER: the kingdom's one truth (one ruler). Time, the islands, coins, villagers, the Murk, building,
// knights and rifts, hermits, the shrine, the merchant, the chest, the boat, the crown.
//   * shared world state (gdmp.state "w"): compact arrays the client expands (scripts/client/main.js expand())
//   * moving things (villagers, animals, the Murk, coins on the ground): "e" rows [id, kind, x, anim, dir, ms] sent when
//     something changes; the client glides sprites between them; "x" = gone; "a" = an arrow / a ballista bolt
//   * the ruler drops a coin with S / down ("drop"): it pays the nearest spot in reach, or recruits a wanderer, or falls

// @shared-begin (written by tools/levelart/make_lantern_vale.py from the level, art/sheets.json and scripts/shared/rules.js -- edit those)
const WORLD = {"width": 7800, "groundY": 840, "hearthX": 3915, "block": 30};
const SHEETS = {"ruler":{"file":"art/ruler.png","frameWidth":48,"frameHeight":40,"frames":20,"anims":{"idle":[0,1,2,3],"walk":[4,5,6,7,8,9,10,11],"gallop":[12,13,14,15,16,17,18,19]},"anchor":[0.5,0.0]},"ruler_body":{"file":"art/ruler_body.png","frameWidth":48,"frameHeight":40,"frames":24,"anims":{"idle":[0,1,2,3],"walk":[4,5,6,7,8,9,10,11],"gallop":[12,13,14,15,16,17,18,19],"graze":[20,21,22,23]},"anchor":[0.5,0.0]},"crown":{"file":"art/crown.png","frameWidth":12,"frameHeight":7,"frames":1,"anims":{},"anchor":[0.5,0.0]},"wanderer":{"file":"art/wanderer.png","frameWidth":16,"frameHeight":24,"frames":8,"anims":{"idle":[0,1],"walk":[2,3,4,5,6,7]},"anchor":[0.5,0.0]},"peasant":{"file":"art/peasant.png","frameWidth":16,"frameHeight":24,"frames":8,"anims":{"idle":[0,1],"walk":[2,3,4,5,6,7]},"anchor":[0.5,0.0]},"builder":{"file":"art/builder.png","frameWidth":16,"frameHeight":24,"frames":12,"anims":{"idle":[0,1],"walk":[2,3,4,5,6,7],"work":[8,9,10,11]},"anchor":[0.5,0.0]},"archer":{"file":"art/archer.png","frameWidth":16,"frameHeight":24,"frames":12,"anims":{"idle":[0,1],"walk":[2,3,4,5,6,7],"shoot":[8,9,10,11]},"anchor":[0.5,0.0]},"farmer":{"file":"art/farmer.png","frameWidth":16,"frameHeight":24,"frames":8,"anims":{"idle":[0,1],"walk":[2,3,4,5,6,7]},"anchor":[0.5,0.0]},"murk":{"file":"art/murk.png","frameWidth":20,"frameHeight":20,"frames":6,"anims":{"walk":[0,1,2,3],"grab":[4,5]},"anchor":[0.5,0.0]},"murk_big":{"file":"art/murk_big.png","frameWidth":32,"frameHeight":32,"frames":4,"anims":{"walk":[0,1,2,3]},"anchor":[0.5,0.0]},"coin":{"file":"art/coin.png","frameWidth":8,"frameHeight":8,"frames":6,"anims":{"spin":[0,1,2,3,4,5]},"anchor":[0.5,0.5]},"arrow":{"file":"art/arrow.png","frameWidth":12,"frameHeight":3,"frames":1,"anims":{},"anchor":[0.5,0.5]},"rabbit":{"file":"art/rabbit.png","frameWidth":14,"frameHeight":10,"frames":4,"anims":{"run":[0,1,2,3]},"anchor":[0.5,0.0]},"deer":{"file":"art/deer.png","frameWidth":32,"frameHeight":26,"frames":4,"anims":{"walk":[0,1,2,3]},"anchor":[0.5,0.0]},"hearth":{"file":"art/hearth.png","frameWidth":64,"frameHeight":48,"frames":24,"anims":{"l0":[0,1,2,3,4,5],"l1":[6,7,8,9,10,11],"l2":[12,13,14,15,16,17],"l3":[18,19,20,21,22,23]},"anchor":[0.5,0.0]},"house":{"file":"art/house.png","frameWidth":44,"frameHeight":40,"frames":2,"anims":{},"anchor":[0.5,0.0]},"knight":{"file":"art/knight.png","frameWidth":18,"frameHeight":26,"frames":12,"anims":{"idle":[0,1],"walk":[2,3,4,5,6,7],"attack":[8,9,10,11]},"anchor":[0.5,0.0]},"merchant":{"file":"art/merchant.png","frameWidth":16,"frameHeight":24,"frames":8,"anims":{"idle":[0,1],"walk":[2,3,4,5,6,7]},"anchor":[0.5,0.0]},"hermit":{"file":"art/hermit.png","frameWidth":16,"frameHeight":24,"frames":8,"anims":{"idle":[0,1],"walk":[2,3,4,5,6,7]},"anchor":[0.5,0.0]},"things":{"file":"art/things.png","frameWidth":48,"frameHeight":48,"frames":10,"anims":{},"anchor":[0.5,0.0]},"snow":{"file":"art/snow.png","frameWidth":3,"frameHeight":3,"frames":2,"anims":{},"anchor":[0.5,0.5]},"snowcap":{"file":"art/snowcap.png","frameWidth":128,"frameHeight":6,"frames":1,"anims":{},"anchor":[0,0]},"glow":{"file":"art/glow.png","frameWidth":64,"frameHeight":64,"frames":1,"anims":{},"anchor":[0.5,0.5],"smooth":true},"walls":{"file":"art/walls.png","frameWidth":24,"frameHeight":48,"frames":5,"anims":{},"anchor":[0.5,0.0]},"tower":{"file":"art/tower.png","frameWidth":32,"frameHeight":72,"frames":1,"anims":{},"anchor":[0.5,0.0]},"racks":{"file":"art/racks.png","frameWidth":24,"frameHeight":28,"frames":3,"anims":{},"anchor":[0.5,0.0]},"camp":{"file":"art/camp.png","frameWidth":48,"frameHeight":32,"frames":4,"anims":{"burn":[0,1,2,3]},"anchor":[0.5,0.0]},"boat":{"file":"art/boat.png","frameWidth":112,"frameHeight":64,"frames":2,"anims":{},"anchor":[0.5,0.0]},"rift":{"file":"art/rift.png","frameWidth":40,"frameHeight":64,"frames":6,"anims":{"swirl":[0,1,2,3,4,5]},"anchor":[0.5,0.0]},"lantern":{"file":"art/lantern.png","frameWidth":10,"frameHeight":36,"frames":1,"anims":{},"anchor":[0.5,0.0]},"farm":{"file":"art/farm.png","frameWidth":48,"frameHeight":12,"frames":3,"anims":{},"anchor":[0.5,0.0]},"pines":{"file":"art/pines.png","frameWidth":48,"frameHeight":96,"frames":4,"anims":{},"anchor":[0.5,0.0]},"oaks":{"file":"art/oaks.png","frameWidth":64,"frameHeight":80,"frames":3,"anims":{},"anchor":[0.5,0.0]},"bushes":{"file":"art/bushes.png","frameWidth":32,"frameHeight":16,"frames":4,"anims":{},"anchor":[0.5,0.0]},"tufts":{"file":"art/tufts.png","frameWidth":12,"frameHeight":8,"frames":4,"anims":{},"anchor":[0.5,0.0]},"rocks":{"file":"art/rocks.png","frameWidth":24,"frameHeight":14,"frames":3,"anims":{},"anchor":[0.5,0.0]},"far_mountains":{"file":"art/far_mountains.png","frameWidth":256,"frameHeight":80,"frames":1,"anims":{},"anchor":[0,0]},"mid_hills":{"file":"art/mid_hills.png","frameWidth":256,"frameHeight":64,"frames":1,"anims":{},"anchor":[0,0]},"far_forest":{"file":"art/far_forest.png","frameWidth":256,"frameHeight":64,"frames":1,"anims":{},"anchor":[0,0]},"near_forest":{"file":"art/near_forest.png","frameWidth":256,"frameHeight":72,"frames":1,"anims":{},"anchor":[0,0]},"ground":{"file":"art/ground.png","frameWidth":128,"frameHeight":20,"frames":1,"anims":{},"anchor":[0,1]},"water":{"file":"art/water.png","frameWidth":128,"frameHeight":32,"frames":4,"anims":{"ripple":[0,1,2,3]},"anchor":[0,1]},"sky":{"file":"art/sky.png","frameWidth":16,"frameHeight":64,"frames":1,"anims":{},"anchor":[0.5,0.5],"smooth":true},"stars":{"file":"art/stars.png","frameWidth":128,"frameHeight":64,"frames":1,"anims":{},"anchor":[0,0]},"celestial":{"file":"art/celestial.png","frameWidth":16,"frameHeight":16,"frames":3,"anims":{},"anchor":[0.5,0.5]},"firefly":{"file":"art/firefly.png","frameWidth":4,"frameHeight":4,"frames":4,"anims":{"blink":[0,1,2,3]},"anchor":[0.5,0.5]}};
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
// @shared-end

const TICK = 100, SEND = 200;
const now = () => gdmp.time.now();
const rnd = (a, b) => a + Math.random() * (b - a);
const E = new Map();
let nextId = 1, dirty = new Set(), removed = [], stateDirty = true, lastState = 0;
let W = null;
let clockBase = 0, clockAt = now();              // the year runs on across islands
const clockMs = () => clockBase + (now() - clockAt);

function freshIsland(island) {
    LAYOUT = layoutOf(island);
    return {
        island, hearth: 0, walls: initialWalls(), towers: initialTowers(), houses: initialHouses(), farms: [],
        boat: { built: false, building: 0 }, racks: { hammer: 0, bow: 0, scythe: 0, shield: 0 }, paid: {},
        rifts: [{ hp: RIFT_HP, dead: false, down: 0 }, { hp: RIFT_HP, dead: false }], assault: false,
        hermitHired: false, hermits: (W && W.hermits) || { tower: false, stable: false }, stable: (W && W.stable) || false,
        stableBuilding: 0, blessing: null, merchantHere: false, merchantPaid: false, merchantOwes: 0, chestOpen: false,
        sailing: 0, crown: true, over: "", won: false,
    };
}

function ent(kind, x, extra) {
    const e = Object.assign({ id: nextId++, kind, x, tx: x, speed: 60, anim: "idle", dir: 1 }, extra || {});
    E.set(e.id, e);
    dirty.add(e.id);
    return e;
}
function kill(e) { if (E.delete(e.id)) removed.push(e.id); }
function setAnim(e, a) { if (e.anim !== a) { e.anim = a; dirty.add(e.id); } }
function goTo(e, x, speed) { e.tx = Math.max(30, Math.min(WORLD.width - 30, x)); if (speed) e.speed = speed; }
function step(e, dt) {
    const d = e.tx - e.x;
    if (Math.abs(d) < 2) { e.x = e.tx; return true; }
    e.x += Math.sign(d) * Math.min(Math.abs(d), e.speed * dt);
    if (e.dir !== Math.sign(d)) e.dir = Math.sign(d);
    dirty.add(e.id);
    return false;
}
function walk(e, dt, idle) { setAnim(e, step(e, dt) ? (idle || "idle") : "walk"); }
function sound(name, opts) { gdmp.audio.play("sounds/" + name + ".ogg", opts || {}); }
function at(x) { return { at: { x, y: WORLD.groundY }, range: 1100 }; }
const NAMES = ["Ada", "Bram", "Cora", "Dael", "Edda", "Finn", "Gwen", "Hal", "Ines", "Jory", "Kit", "Lio", "Mara", "Ned", "Oona",
               "Pell", "Quin", "Rhea", "Sol", "Tam", "Ulla", "Vos", "Wren", "Yara"];
const nameOf = e => NAMES[e.id % NAMES.length];
const isFolk = e => ["peasant", "builder", "archer", "farmer", "knight"].includes(e.kind);
function townsfolk() { let n = 0; for (const e of E.values()) if (isFolk(e)) n++; return n; }
function count(kind) { let n = 0; for (const e of E.values()) if (e.kind === kind) n++; return n; }
function nearest(x, range, pred) {
    let best = null;
    for (const f of E.values()) if (pred(f) && Math.abs(f.x - x) <= range && (!best || Math.abs(f.x - x) < Math.abs(best.x - x))) best = f;
    return best;
}
const blessed = kind => W.blessing && W.blessing.kind === kind && W.blessing.until >= clockOf(clockMs()).day;

// ---- the ruler (one) ---------------------------------------------------------------------------------------------------------
let purse = START_COINS, rulerId = 0;
function ruler() { const p = rulerId ? gdmp.players.get(rulerId) : null; return p && p.inLevel && p.position ? p : null; }
function setPurse(n) { purse = Math.max(0, Math.min(PURSE_MAX, n)); stateDirty = true; }
gdmp.players.onJoin(p => { rulerId = p.id; sendAll(p.id); stateDirty = true; gdmp.log("LV the ruler arrives:", p.name, "purse", purse); });

// ---- coins --------------------------------------------------------------------------------------------------------------------
function dropCoin(x, opts) { return ent("coin", x + rnd(-8, 8), Object.assign({ anim: "spin" }, opts || {})); }
function pay(spot) {
    W.paid[spot.id] = (W.paid[spot.id] || 0) + 1;
    stateDirty = true;
    sound("coin_pay", { volume: 0.5 });
    if (W.paid[spot.id] < spot.cost) return;
    delete W.paid[spot.id];
    const L = LAYOUT;
    switch (spot.kind) {
    case "hearth": W.hearth++; sound("build_done", { volume: 0.8 }); gdmp.log("LV the hearth grows to", W.hearth); break;
    case "rack": W.racks[spot.tool]++; sound("build_done"); break;
    case "wall": { const wl = W.walls[spot.index]; wl.building = BUILD_MS.wall; wl.target = wl.tier + 1; break; }
    case "tower": W.towers[spot.index].building = BUILD_MS.tower; break;
    case "ballista": W.towers[spot.index].building = BUILD_MS.ballista; W.towers[spot.index].toBallista = true; break;
    case "house": W.houses[spot.index].building = BUILD_MS.house; break;
    case "farm": W.farms[spot.index] = { x: spot.x, done: false, building: BUILD_MS.farm }; break;
    case "stable": W.stableBuilding = BUILD_MS.stable; break;
    case "boat": W.boat.building = BUILD_MS.boat; gdmp.log("LV the boat's repair begins"); break;
    case "hermit": {
        W.hermitHired = true;
        const kind = ISLANDS[W.island].hermit;
        const h = ent("hermit", L.hermitHut, { speed: 45, role: kind });
        goTo(h, kind === "stable" ? L.stable + 40 : L.hearth - 60);
        sound("hermit", { volume: 0.5 });
        gdmp.log("LV a hermit follows you:", kind);
        break;
    }
    case "shrine": {
        const kind = ISLANDS[W.island].shrine;
        W.blessing = { kind, until: clockOf(clockMs()).day + 2 };
        sound("shrine", { volume: 0.7 });
        gdmp.log("LV the shrine blesses the", kind + "s");
        break;
    }
    case "merchant": W.merchantPaid = true; W.merchantOwes = COSTS.merchant * 2; sound("merchant"); break;
    case "banner": W.assault = true; sound("sail", { volume: 0.6 }); gdmp.log("LV the knights march on the wild rift"); break;
    case "sail": sail(); break;
    }
}
gdmp.net.onMessage(m => {
    if (m.channel !== "drop" || !W.crown || W.sailing) return;
    const p = ruler();
    if (!p || purse <= 0) return;
    const x = p.position.x;
    setPurse(purse - 1);
    const spot = spotAt(expandedForSpots(), x, 70);
    if (spot) { pay(spot); return; }
    for (const e of E.values()) {
        if (e.kind === "wanderer" && Math.abs(e.x - x) < 55) { recruit(e); return; }
    }
    const c = dropCoin(x, { from: true, fresh: now() });
    sound("coin_land", { volume: 0.5 });
    return c;
});
function recruit(e) {
    e.kind = "peasant"; e.speed = 70; dirty.add(e.id);
    sound("recruit", Object.assign({ volume: 0.6 }, at(e.x)));
    gdmp.log("LV joins the kingdom:", nameOf(e));
}
function expandedForSpots() {
    const c = clockOf(clockMs());
    return Object.assign({}, W, { day: c.day, phase: c.phase, knights: count("knight") });
}

// ---- people -------------------------------------------------------------------------------------------------------------------
function campOf(x) { return LAYOUT.camps.reduce((a, c) => Math.abs(c - x) < Math.abs(a - x) ? c : a, LAYOUT.camps[0]); }
function outerWall(side) {
    let best = null;
    for (const wl of W.walls) if (wl.side === side && wl.tier >= 1 && (!best || wl.ring > best.ring)) best = wl;
    return best;
}
function homeOf(x) {
    let best = null;
    for (const h of W.houses) if (h.built && (best === null || Math.abs(h.x - x) < Math.abs(best - x))) best = h.x;
    return best !== null ? best : LAYOUT.hearth;
}
let sideFlip = 1;
function towerFor(e) {   // a free tower on the archer's side (one archer each)
    for (const t of W.towers) if (t.built && t.side === e.side && (!t.manned || t.manned === e.id)) return t;
    return null;
}
function shoot(from, target, bolt) {
    from.dir = Math.sign(target.x - from.x) || from.dir;
    dirty.add(from.id);
    const ms = Math.max(250, Math.abs(target.x - from.x) * 2.0);
    gdmp.net.broadcast("a", [Math.round(from.x), Math.round(target.x), Math.round(ms), from.anim === "tower" ? 1 : 0, bolt ? 1 : 0]);
    gdmp.time.after(ms, () => {
        if (target.rift !== undefined && target.isRift) { hitRift(target.rift, bolt ? 2 : 0.6); return; }
        if (!E.has(target.id)) return;
        target.hp = (target.hp || 1) - (bolt ? 3 : 1);
        if (target.hp > 0) return;
        if (target.kind === "rabbit") { dropCoin(target.x); if (Math.random() < 0.5) dropCoin(target.x); }
        if (target.kind === "deer") { dropCoin(target.x); dropCoin(target.x); dropCoin(target.x); }
        kill(target);
        sound("arrow_hit", Object.assign({ volume: 0.4 }, at(target.x)));
    });
    sound("bow", Object.assign({ volume: 0.25 }, at(from.x)));
}
function hitRift(i, dmg) {
    const r = W.rifts[i];
    if (r.dead) return;
    r.hp -= dmg;
    stateDirty = true;
    if (r.hp <= 0) {
        if (i === 1) { r.dead = true; gdmp.log("LV the wild rift is destroyed"); sound("shrine", { volume: 1.0 }); }
        else { r.hp = 0; r.down = 2; gdmp.log("LV the cliff rift is broken for two nights"); sound("wall_break", { volume: 1.0 }); }
        W.assault = false;
    }
}

function personTick(e, dt, clk) {
    const H = LAYOUT.hearth;
    const evening = clk.phase === "dusk" || clk.night;
    // the evening: everyone but the archers and knights (and the wanderers and hermits) walks home and stays in until dawn
    if (evening && !["archer", "knight", "wanderer", "hermit"].includes(e.kind)) {
        if (e.anim === "sleep") return;
        goTo(e, homeOf(e.x), 80);
        if (step(e, dt)) setAnim(e, "sleep"); else setAnim(e, "walk");
        return;
    }
    if (e.anim === "sleep") { setAnim(e, "idle"); e.wander = 0; }
    switch (e.kind) {
    case "wanderer": {
        const coin = !clk.night && !e.fleeing ? nearest(e.x, 170, f => f.kind === "coin" && (!f.claimed || f.claimed === e.id)) : null;
        if (coin) {
            coin.claimed = e.id;
            goTo(e, coin.x, 65);
            if (step(e, dt)) { kill(coin); recruit(e); } else setAnim(e, "walk");
            break;
        }
        if (step(e, dt)) { setAnim(e, "idle"); e.fleeing = false; if (Math.random() < 0.01) goTo(e, campOf(e.x) + rnd(-90, 90), 28); }
        else setAnim(e, "walk");
        break;
    }
    case "peasant": {
        const tool = ["hammer", "bow", "shield", "scythe"].find(t => W.racks[t] > 0);
        if (!tool && (e.wander = (e.wander || 0) - dt) <= 0) {
            e.wander = rnd(6, 14);
            const spots = [H, ...W.houses.filter(h => h.built).map(h => h.x)];
            e.idleAt = spots[Math.floor(Math.random() * spots.length)] + rnd(-40, 40);
        }
        goTo(e, tool ? LAYOUT.racks[tool] : (e.idleAt || H), tool ? 70 : 40);
        if (step(e, dt)) {
            setAnim(e, "idle");
            if (tool && W.racks[tool] > 0) {
                W.racks[tool]--; stateDirty = true;
                e.kind = { hammer: "builder", bow: "archer", scythe: "farmer", shield: "knight" }[tool];
                if (e.kind === "archer" || e.kind === "knight") { e.side = sideFlip; sideFlip = -sideFlip; }
                if (e.kind === "knight") e.hp = KNIGHT_HP;
                dirty.add(e.id);
            }
        } else setAnim(e, "walk");
        break;
    }
    case "builder": {
        const job = buildJob(e, clk);
        if (job) {
            goTo(e, job.x + (e.id % 3 - 1) * 14, 75);
            if (step(e, dt)) { setAnim(e, "work"); job.work(dt * 1000 * (blessed("builder") ? 1.8 : 1)); if (Math.random() < dt * 1.2) sound("hammer", Object.assign({ volume: 0.3 }, at(e.x))); }
            else setAnim(e, "walk");
        } else {
            goTo(e, H + ((e.id % 5) - 2) * 22 + Math.sin(now() / 4000 + e.id) * 60, 50);
            walk(e, dt);
        }
        break;
    }
    case "archer": {
        e.cool = Math.max(0, (e.cool || 0) - dt);
        const rate = blessed("archer") ? 0.6 : 1;
        if (W.assault && !clk.night && !evening) {   // with the knights, at the wild rift
            const rx = LAYOUT.rifts[1];
            goTo(e, rx - 230 - (e.id % 3) * 20, 85);
            if (step(e, dt)) { if (e.cool <= 0) { setAnim(e, "shoot"); shoot(e, { x: rx, isRift: true, rift: 1 }); e.cool = 1.6 * rate; } }
            else setAnim(e, "walk");
            break;
        }
        if (clk.night) {
            const t = towerFor(e);
            if (t) {   // up the tower: higher, further, a ballista hits harder
                t.manned = e.id;
                goTo(e, t.x, 85);
                if (step(e, dt)) {
                    setAnim(e, "tower");
                    const foe = nearest(e.x, t.ballista ? 440 : 340, f => f.kind === "murk" || f.kind === "murkbig");
                    if (foe && e.cool <= 0) { shoot(e, foe, t.ballista); e.cool = (t.ballista ? 2.2 : 1.2) * rate; }
                } else setAnim(e, "walk");
                break;
            }
            const wl = outerWall(e.side);
            const post = wl ? wl.x - e.side * (26 + (e.id % 3) * 10) : H + e.side * 120;
            goTo(e, post, 85);
            const arrived = step(e, dt);
            const foe = nearest(e.x, 300, f => f.kind === "murk" || f.kind === "murkbig");
            if (foe && e.cool <= 0) { setAnim(e, "shoot"); shoot(e, foe); e.cool = 1.3 * rate; }
            else if (!foe) setAnim(e, arrived ? "idle" : "walk");
        } else {
            for (const t of W.towers) if (t.manned === e.id) t.manned = 0;
            const prey = clk.season !== "winter" ? nearest(e.x, 360, f => f.kind === "rabbit" || f.kind === "deer") : null;
            if (prey) {
                if (Math.abs(prey.x - e.x) > 230) { goTo(e, prey.x - Math.sign(prey.x - e.x) * 190, 75); walk(e, dt); }
                else if (e.cool <= 0) { setAnim(e, "shoot"); shoot(e, prey); e.cool = 1.6 * rate; }
            } else {
                goTo(e, H + e.side * (320 + (e.id % 4) * 60) + Math.sin(now() / 5000 + e.id) * 80, 45);
                walk(e, dt);
            }
        }
        break;
    }
    case "knight": {
        e.cool = Math.max(0, (e.cool || 0) - dt);
        if (W.assault && !evening) {
            const rx = LAYOUT.rifts[1];
            goTo(e, rx - 30 - (e.id % 4) * 12, 90);
            if (step(e, dt)) { setAnim(e, "attack"); hitRift(1, dt * 1.2); if (Math.random() < dt) sound("sword", Object.assign({ volume: 0.3 }, at(e.x))); }
            else setAnim(e, "walk");
            break;
        }
        if (W.assault && evening) W.assault = false;   // dusk: back behind the walls
        const wl = outerWall(e.side);
        const post = wl ? wl.x + e.side * 18 : H + e.side * 160;
        const foe = clk.night ? nearest(e.x, 60, f => f.kind === "murk" || f.kind === "murkbig") : null;
        if (foe) {
            goTo(e, foe.x - Math.sign(foe.x - e.x) * 12, 95);
            if (step(e, dt) && e.cool <= 0) { setAnim(e, "attack"); foe.hp = (foe.hp || 1) - 1; e.cool = 1.1; if (foe.hp <= 0) kill(foe); sound("sword", Object.assign({ volume: 0.35 }, at(e.x))); }
            else if (e.cool > 0.6) setAnim(e, "walk");
        } else { goTo(e, clk.night ? post : H + e.side * 200 + Math.sin(now() / 6000 + e.id) * 50, 60); walk(e, dt); }
        break;
    }
    case "farmer": {
        const farm = W.farms.find(f => f && f.done);
        if (farm && clk.season !== "winter") {
            goTo(e, farm.x + Math.sin(now() / 3000 + e.id) * 70, 30);
            walk(e, dt);
            e.harvest = (e.harvest || 0) + dt * (blessed("farmer") ? 2 : 1) * (clk.season === "autumn" ? 1.5 : 1);
            if (e.harvest > 25) { e.harvest = 0; dropCoin(farm.x + rnd(-40, 40)); sound("harvest", Object.assign({ volume: 0.4 }, at(farm.x))); }
        } else { goTo(e, H + ((e.id % 5) - 2) * 16, 50); walk(e, dt); }
        break;
    }
    case "hermit": walk(e, dt); break;
    case "merchant": {
        if (clk.phase === "day") { goTo(e, LAYOUT.merchant - 20, 40); walk(e, dt); }
        else { goTo(e, WORLD.width - 20, 60); if (step(e, dt)) kill(e); else setAnim(e, "walk"); }
        break;
    }
    }
}

function buildJob(e, clk) {
    const jobs = [];
    W.walls.forEach(wl => {
        if (wl.building > 0) jobs.push({ x: wl.x, work: ms => { wl.building -= ms; if (wl.building <= 0) { wl.building = 0; wl.tier = wl.target; wl.hp = WALL_HP[wl.tier]; stateDirty = true; sound("build_done", { volume: 0.4 }); } } });
        else if (wl.tier >= 1 && wl.hp < WALL_HP[wl.tier]) jobs.push({ x: wl.x, work: ms => { wl.hp = Math.min(WALL_HP[wl.tier], wl.hp + ms / 1000); stateDirty = true; } });
    });
    W.towers.forEach(t => { if (t.building > 0) jobs.push({ x: t.x, work: ms => { t.building -= ms; if (t.building <= 0) { t.building = 0; if (t.toBallista) t.ballista = true; else t.built = true; stateDirty = true; } } }); });
    W.houses.forEach(h => { if (h.building > 0) jobs.push({ x: h.x, work: ms => { h.building -= ms; if (h.building <= 0) { h.building = 0; h.built = true; stateDirty = true; sound("build_done", { volume: 0.5 }); gdmp.log("LV a cottage is built"); } } }); });
    W.farms.forEach(f => { if (f && f.building > 0) jobs.push({ x: f.x, work: ms => { f.building -= ms; if (f.building <= 0) { f.building = 0; f.done = true; stateDirty = true; } } }); });
    if (W.stableBuilding > 0) jobs.push({ x: LAYOUT.stable, work: ms => { W.stableBuilding -= ms; if (W.stableBuilding <= 0) { W.stableBuilding = 0; W.stable = true; stateDirty = true; gdmp.log("LV the stable stands: a stronger horse"); } } });
    if (W.boat.building > 0) jobs.push({ x: LAYOUT.boat, work: ms => { W.boat.building -= ms; if (W.boat.building <= 0) { W.boat.building = 0; W.boat.built = true; stateDirty = true; sound("build_done", { volume: 0.9 }); gdmp.log("LV the boat is ready to sail"); } } });
    const reach = clk.night ? outerWallDist() : Infinity;
    let best = null;
    for (const j of jobs) {
        if (Math.abs(j.x - LAYOUT.hearth) > reach) continue;
        if (!best || Math.abs(j.x - e.x) < Math.abs(best.x - e.x)) best = j;
    }
    return best;
}
function outerWallDist() {
    let d = 0;
    for (const wl of W.walls) if (wl.tier >= 1) d = Math.max(d, Math.abs(wl.x - LAYOUT.hearth));
    return d;
}

// ---- animals ------------------------------------------------------------------------------------------------------------------
function animalTick(e, dt) {
    const s = step(e, dt);
    setAnim(e, s ? "idle" : e.kind === "rabbit" ? "run" : "walk");
    if (s && Math.random() < dt * 0.4) goTo(e, e.home + rnd(-160, 160), e.kind === "rabbit" ? 90 : 45);
    if (e.kind === "deer" && Math.random() < dt * 0.01) kill(e);
}

// ---- the Murk ---------------------------------------------------------------------------------------------------------------
let waveLeft = 0, spawnCool = 0;
function murkTick(e, dt, clk) {
    if (Math.random() < dt * 0.06) sound("murk_screech", Object.assign({ volume: 0.45, speed: e.kind === "murkbig" ? 0.7 : 1.1 }, at(e.x)));
    if (!clk.night) { goTo(e, e.rift, 120); setAnim(e, "walk"); if (step(e, dt) || Math.random() < dt * 0.5) kill(e); return; }
    if (e.loot) { goTo(e, e.rift, 75); setAnim(e, "walk"); if (step(e, dt)) kill(e); return; }
    const H = LAYOUT.hearth, side = Math.sign(e.x - H) || 1;
    let wall = null;
    for (const wl of W.walls) if (wl.side === side && wl.tier >= 1 && wl.hp > 0 && Math.abs(wl.x - H) < Math.abs(e.x - H) + 2 && (!wall || Math.abs(wl.x - H) > Math.abs(wall.x - H))) wall = wl;
    goTo(e, wall ? wall.x + side * 14 : H, e.kind === "murkbig" ? 40 : 58);
    if (!step(e, dt)) setAnim(e, "walk");
    else if (wall) {
        setAnim(e, "grab");
        wall.hp -= dt * (e.kind === "murkbig" ? 2.5 : 1);
        if (wall.hp <= 0) { wall.tier = Math.max(0, wall.tier - 1); wall.hp = WALL_HP[wall.tier]; stateDirty = true; sound("wall_break", Object.assign({ volume: 0.6 }, at(wall.x))); }
        stateDirty = stateDirty || Math.random() < dt;
    }
    for (const v of E.values()) {
        if (!isFolk(v) || v.anim === "sleep" || v.anim === "tower" || Math.abs(v.x - e.x) > 14) continue;
        if (v.kind === "knight") { v.hp = (v.hp || KNIGHT_HP) - dt * 2; if (v.hp > 0) break; }
        if (v.kind !== "peasant") { v.kind = "wanderer"; v.fleeing = true; goTo(v, campOf(v.x), 95); dirty.add(v.id); sound("murk_grab", Object.assign({ volume: 0.5 }, at(v.x))); e.loot = true; }
        break;
    }
    const p = ruler();
    if (p && !e.loot && Math.abs(p.position.x - e.x) < 18) {
        if (purse > 0) { setPurse(purse - 1); e.loot = true; sound("murk_grab", { volume: 0.6 }); }
        else crownLost(p);
    }
}
function crownLost(p) {
    if (!W.crown) return;
    W.crown = false; W.over = "The crown is lost -- the kingdom falls"; stateDirty = true;
    gdmp.log("LV the crown is lost on", ISLANDS[W.island].name);
    sound("crown_lost", { volume: 1.0 });
    gdmp.time.after(10000, () => newRun());
}

// ---- the islands ---------------------------------------------------------------------------------------------------------------
function sail() {
    W.sailing = now(); stateDirty = true;
    // up to six villagers near the boat come along (the knights and archers first)
    const near = [...E.values()].filter(e => isFolk(e) && Math.abs(e.x - LAYOUT.boat) < 420)
                                .sort((a, b) => (b.kind === "knight" || b.kind === "archer") - (a.kind === "knight" || a.kind === "archer"));
    const crew = near.slice(0, 6).map(e => e.kind);
    gdmp.log("LV setting sail from", ISLANDS[W.island].name, "with", crew.length, "villager(s):", crew.join(", "));
    sound("sail", { volume: 1.0 });
    const p = ruler();
    if (p) gdmp.players.freeze(p.id, true);
    gdmp.time.after(9000, () => {
        if (W.island + 1 >= ISLANDS.length) {
            W.won = true; W.over = "The last lantern is lit -- the kingdom crossed every sea"; W.sailing = 0; stateDirty = true;
            sound("win", { volume: 1.0 });
            gdmp.log("LV the run is won");
            if (p) gdmp.players.freeze(p.id, false);
            gdmp.time.after(20000, () => newRun());
            return;
        }
        landOn(W.island + 1, crew);
    });
}
function landOn(island, crew) {
    for (const e of [...E.values()]) kill(e);
    W = freshIsland(island);
    seed();
    for (const k of crew) { const e = ent(k, LAYOUT.boat - 200 + rnd(-60, 60), { speed: 70 }); if (k === "knight") e.hp = KNIGHT_HP; if (k === "archer" || k === "knight") { e.side = sideFlip; sideFlip = -sideFlip; } }
    const p = ruler();
    if (p) { gdmp.players.teleport(p.id, LAYOUT.boat - 120, WORLD.groundY + 15); gdmp.players.freeze(p.id, false); }
    stateDirty = true;
    gdmp.log("LV landed on", ISLANDS[island].name, "(island", island + 1, "of", ISLANDS.length + ")");
}
function newRun() {
    for (const e of [...E.values()]) kill(e);
    W = null;
    W = freshIsland(0);
    W.hermits = { tower: false, stable: false }; W.stable = false;
    purse = START_COINS;
    clockBase = 0; clockAt = now();
    seed();
    const p = ruler();
    if (p) { gdmp.players.teleport(p.id, LAYOUT.hearth, WORLD.groundY + 15); gdmp.players.freeze(p.id, false); }
    stateDirty = true;
    gdmp.log("LV a new reign begins on", ISLANDS[0].name);
}
function seed() {
    for (const c of LAYOUT.camps) for (let i = 0; i < 3; i++) ent("wanderer", c + rnd(-70, 70), { speed: 28 });
    for (let i = 0; i < 4; i++) { const x = rnd(400, WORLD.width - 400); if (Math.abs(x - LAYOUT.hearth) > 500) ent("rabbit", x, { home: x, speed: 90 }); }
}
W = freshIsland(0);
seed();

// ---- the clock --------------------------------------------------------------------------------------------------------------
let last = now(), sinceSend = 0, lastPhase = "", lastPop = -1, lastDay = 1;
gdmp.time.every(TICK, () => {
    const t = now(), dt = Math.min(0.25, (t - last) / 1000);
    last = t;
    const clk = clockOf(clockMs());
    const isl = ISLANDS[W.island];
    if (clk.day !== lastDay) { lastDay = clk.day; stateDirty = true; }
    if (clk.phase !== lastPhase) {
        lastPhase = clk.phase;
        stateDirty = true;
        if (clk.phase === "night") {
            const winter = clk.season === "winter" ? 1.4 : 1;
            waveLeft = Math.round((2 + clk.day * 1.4) * isl.waves * winter * (clk.redMoon ? 2 : 1));
            if (W.rifts[0].down > 0) W.rifts[0].down--;
            sound("nightfall", { volume: 0.7 });
            gdmp.log("LV night", clk.day, "on", isl.name, "(" + clk.season + "): a wave of", waveLeft, clk.redMoon ? "under a red moon" : "");
        }
        if (clk.phase === "dawn") {
            sound("dawn", { volume: 0.7 });
            if (W.merchantOwes) { for (let i = 0; i < W.merchantOwes; i++) dropCoin(LAYOUT.hearth + rnd(-60, 60)); gdmp.log("LV the merchant pays back", W.merchantOwes); W.merchantOwes = 0; }
            if (W.rifts[0].down === 0 && W.rifts[0].hp < RIFT_HP) W.rifts[0].hp = RIFT_HP;   // the cliff rift grows back
        }
        if (clk.phase === "day" && isl.merchant && clk.day % 2 === 1 && !W.over) {   // the merchant comes every other day
            W.merchantHere = true; W.merchantPaid = false;
            ent("merchant", WORLD.width - 30, { speed: 40 });
        }
        if (clk.phase === "dusk") W.merchantHere = false;
    }
    if (!W.over && !W.sailing) {
        if (clk.night && waveLeft > 0) {
            spawnCool -= dt;
            if (spawnCool <= 0) {
                const open = [0, 1].filter(i => !W.rifts[i].dead && !(i === 0 && W.rifts[0].down > 0));
                if (open.length) {
                    const i = open[waveLeft % open.length], rift = LAYOUT.rifts[i];
                    const big = clk.day >= 3 && Math.random() < 0.12 + isl.big + (clk.redMoon ? 0.15 : 0);
                    ent(big ? "murkbig" : "murk", rift, { rift, hp: big ? 4 : 1, speed: big ? 40 : 58 });
                    sound("murk_spawn", Object.assign({ volume: big ? 0.9 : 0.6 }, at(rift)));
                }
                waveLeft--; spawnCool = rnd(1.4, 3.6) / isl.waves;
            }
        }
        const day = clk.phase === "day";
        if (day && Math.random() < dt * 0.05 && count("wanderer") < 6) { const c = LAYOUT.camps[Math.random() < 0.5 ? 0 : 1]; ent("wanderer", c + rnd(-60, 60), { speed: 28 }); }
        if (day && clk.season !== "winter" && Math.random() < dt * 0.08 && count("rabbit") < 7) { const x = rnd(300, WORLD.width - 300); if (Math.abs(x - LAYOUT.hearth) > 500) ent("rabbit", x, { home: x, speed: 90 }); }
        if (day && clk.season !== "winter" && Math.random() < dt * 0.01 && count("deer") < 2) { const x = Math.random() < 0.5 ? 300 : WORLD.width - 300; const d = ent("deer", x, { home: x, speed: 45, hp: 2 }); goTo(d, x + (x < 1000 ? 600 : -600)); }
        const built = W.houses.filter(h => h.built);
        if (day && built.length && townsfolk() < capOf(W) && Math.random() < dt / 35) {
            const h = built[Math.floor(Math.random() * built.length)];
            const p = ent("peasant", h.x, { speed: 60 });
            gdmp.log("LV a settler moves in:", nameOf(p));
            sound("door", Object.assign({ volume: 0.4 }, at(h.x)));
        }
    }
    for (const e of [...E.values()]) {
        if (e.kind === "murk" || e.kind === "murkbig") murkTick(e, dt, clk);
        else if (e.kind === "rabbit" || e.kind === "deer") animalTick(e, dt);
        else if (e.kind !== "coin") personTick(e, dt, clk);
    }
    // the ruler: coins on the ground, and the chest
    const p = ruler();
    if (p) {
        for (const c of E.values()) {
            if (c.kind !== "coin" || c.claimed || Math.abs(c.x - p.position.x) > 20 || purse >= PURSE_MAX) continue;
            if (c.from && t - c.fresh < 6000) continue;   // a coin you dropped is for someone else for a while
            kill(c); setPurse(purse + 1);
            sound("pickup", { volume: 0.4 });
        }
        if (!W.chestOpen && Math.abs(p.position.x - LAYOUT.chest) < 30) {
            W.chestOpen = true; stateDirty = true;
            const n = 8 + W.island * 2;
            for (let i = 0; i < n; i++) dropCoin(LAYOUT.chest + rnd(-30, 30));
            sound("chest", { volume: 0.7 });
            gdmp.log("LV a chest in the forest:", n, "coins");
        }
    }
    for (const c of E.values()) if (c.kind === "coin" && c.claimed && (E.get(c.claimed) || {}).kind !== "wanderer") c.claimed = 0;
    const pop = townsfolk();
    if (pop !== lastPop) { lastPop = pop; stateDirty = true; }
    sinceSend += TICK;
    if (sinceSend >= SEND) { sinceSend = 0; flush(); }
    if (stateDirty && t - lastState > 300) { lastState = t; stateDirty = false; publish(clk); }
});

// ---- to the client ------------------------------------------------------------------------------------------------------------
const KIND = ["coin", "wanderer", "peasant", "builder", "archer", "farmer", "murk", "murkbig", "rabbit", "deer", "knight", "merchant", "hermit"];
function row(e) { return [e.id, KIND.indexOf(e.kind), Math.round(e.x), e.anim, e.dir, SEND + 20]; }
function flush() {
    if (removed.length) { for (let i = 0; i < removed.length; i += 150) gdmp.net.broadcast("x", removed.slice(i, i + 150)); removed = []; }
    if (!dirty.size) return;
    const rows = [];
    for (const id of dirty) { const e = E.get(id); if (e) rows.push(row(e)); }
    dirty.clear();
    for (let i = 0; i < rows.length; i += 40) gdmp.net.broadcast("e", rows.slice(i, i + 40));
}
function sendAll(to) {
    const rows = [...E.values()].map(e => { const r = row(e); r[5] = 0; return r; });
    for (let i = 0; i < rows.length; i += 40) gdmp.net.send(to, "e", rows.slice(i, i + 40));
}
function publish(clk) {
    clk = clk || clockOf(clockMs());
    gdmp.state.set("w", {
        clock: clockMs(), island: W.island, hearth: W.hearth,
        walls: W.walls.map(w => [w.tier, Math.round(w.hp), w.building > 0 ? 1 : 0]),
        towers: W.towers.map(t => [t.built ? 1 : 0, t.building > 0 ? 1 : 0, t.ballista ? 1 : 0]),
        houses: W.houses.map(h => [h.built ? 1 : 0, h.building > 0 ? 1 : 0]),
        farms: W.farms.map(f => f ? [f.done ? 1 : 0, f.building > 0 ? 1 : 0] : null),
        boat: [W.boat.built ? 1 : 0, W.boat.building > 0 ? 1 : 0], racks: W.racks, paid: W.paid, purse,
        rifts: W.rifts.map(r => [Math.round(r.hp), r.dead ? 1 : 0, r.down || 0]), assault: W.assault ? 1 : 0,
        hermitHired: W.hermitHired ? 1 : 0, hermits: [W.hermits.tower ? 1 : 0, W.hermits.stable ? 1 : 0], stable: W.stable ? 1 : 0,
        stableBuilding: W.stableBuilding > 0 ? 1 : 0, blessing: W.blessing, merchantHere: W.merchantHere ? 1 : 0, merchantPaid: W.merchantPaid ? 1 : 0,
        chestOpen: W.chestOpen ? 1 : 0, sailing: W.sailing ? 1 : 0, crown: W.crown, over: W.over, won: W.won,
        pop: townsfolk(), cap: capOf(W), wanderers: count("wanderer"), knights: count("knight"),
    });
}
// a hired hermit reaching the town unlocks what he knows
gdmp.time.every(1000, () => {
    for (const e of E.values()) if (e.kind === "hermit" && Math.abs(e.x - e.tx) < 4 && !W.hermits[e.role]) { W.hermits[e.role] = true; stateDirty = true; sound("hermit", { volume: 0.7 }); gdmp.log("LV the hermit settles:", e.role === "tower" ? "towers can carry ballistas" : "a stable can be built"); }
});
publish();
gdmp.log("LV server ready (one ruler): island", ISLANDS[0].name, "-- width", WORLD.width);
