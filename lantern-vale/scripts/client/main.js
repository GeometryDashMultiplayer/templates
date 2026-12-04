// LANTERN VALE -- the CLIENT: everything you see, drawn natively with gdmp.sprites, your horse and your coin hand.
//   * the scene: the sky through the day and the year (snow in winter, red leaves in autumn), the sun and the moon,
//     parallax mountains and forests, the island's ground, still water with the world reflected in it, firelight,
//     fireflies; each island its own trees and hues
//   * the kingdom (gdmp.state "w"): the hearth, walls, towers (ballistas), cottages, racks, the farm, the stable, the
//     hermit's hut, the shrine, the chest, the merchant's stall, the war banner, the rifts, the boat; the cost slots of
//     the spot you stand at
//   * the living (the server's "e" rows): villagers, knights, the merchant, hermits, animals, the Murk, coins; arrows
//   * you: a crowned rider (your own icon as the head) on a horse that gallops when you hold a direction, tires, and
//     grazes to get its breath back; S / down drops a coin (hold it to keep paying)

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

const G = WORLD.groundY;
const TOWER_TOP = G + 147;
const now = () => gdmp.time.now();
// the sheets load over the first frames (a dozen per tick): a script run must stay far below its 250 ms budget
const S = {};
const toLoad = Object.entries(SHEETS);
function loadSome(n) {
    for (let i = 0; i < n && toLoad.length; i++) {
        const [name, m] = toLoad.shift();
        S[name] = gdmp.sprites.load(m.file, { frameWidth: m.frameWidth, frameHeight: m.frameHeight, pixel: PX, smooth: !!m.smooth });
    }
    return toLoad.length === 0;
}
const early = [];   // the server's rows that arrive before the scene exists
const anim = (name, a) => (SHEETS[name].anims || {})[a];
const mk = (o) => gdmp.sprites.create(o);
let w = null, X = null, wAt = 0, cam = null, built = false, island = -1;
const mulberry = seed => () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const hex = c => "#" + (c >>> 0).toString(16).padStart(6, "0");
const lerp = (a, b, t) => a + (b - a) * t;
const mix = (c1, c2, t) => { const h = c => [(c >> 16) & 255, (c >> 8) & 255, c & 255]; const a = h(c1), b = h(c2); return (Math.round(lerp(a[0], b[0], t)) << 16) | (Math.round(lerp(a[1], b[1], t)) << 8) | Math.round(lerp(a[2], b[2], t)); };
const mul = (a, b) => { let o = 0; for (let s = 0; s <= 16; s += 8) o |= ((((a >> s) & 255) * ((b >> s) & 255) / 255) | 0) << s; return o; };

// ---- the horse: walk, gallop when a direction is held, tire, graze to recover -------------------------------------------------
const SPEED = { walk: 6, gallop: 10.5, tired: 3.8 };   // blocks per second
let stamina = 100, held = 0, heldSince = 0, gait = "walk", lastSpeed = 0, idleSince = now(), grazing = false;
let dropHeld = false, dropNext = 0;
function setSpeed(s) { if (s !== lastSpeed) { lastSpeed = s; gdmp.player.setMovement("walk", { speed: s }); } }
setSpeed(SPEED.walk);
gdmp.input.onButton(e => {
    if (e.button === "left" || e.button === "right") {
        held += e.down ? 1 : -1; if (held < 0) held = 0;
        if (e.down && held === 1) heldSince = now();
    }
    if (e.button === "down") {
        dropHeld = e.down;
        if (e.down) { dropCoin(); showPurse(true); }
    }
});
function dropCoin() {   // the coin leaves your hand (the server says where it went: paid, recruited, or on the ground)
    gdmp.net.send("drop", {});
    dropNext = now() + 380;
    if (w && (w.purse || 0) > 0) gdmp.audio.play("sounds/coin_drop.ogg", { volume: 0.55, speed: 0.95 + Math.random() * 0.1 });
}
function horseTick(dt, moving) {
    const strong = X && X.stable;
    if (moving) idleSince = now();
    const wantGallop = held > 0 && now() - heldSince > 600;
    if (gait === "tired") { if (stamina > 35) gait = "walk"; }
    else if (wantGallop && stamina > 0) gait = "gallop";
    else gait = "walk";
    if (gait === "gallop" && moving) { stamina -= dt * (strong ? 6 : 12); if (stamina <= 0) { stamina = 0; gait = "tired"; } }
    grazing = !moving && now() - idleSince > 1200 && stamina < 100;
    if (grazing) stamina = Math.min(100, stamina + dt * 22);
    else if (!moving) stamina = Math.min(100, stamina + dt * 4);
    setSpeed(gait === "gallop" ? SPEED.gallop * (strong ? 1.1 : 1) : gait === "tired" ? SPEED.tired : SPEED.walk);
}

// ---- the scene ----------------------------------------------------------------------------------------------------------------
let SCN = [];                  // every sprite of the island's scenery (rebuilt on a new island)
const SCENE = {}, STRUCT = {};
const keep = s => { SCN.push(s); return s; };
function tiles(sheet, p, z, y, opts) {
    const tw = SHEETS[sheet].frameWidth * PX;
    const span = (WORLD.width - cam.width) * p + cam.width + tw * 2;
    for (let x = -tw; x < span; x += tw) keep(mk(Object.assign({ sheet: S[sheet], x, y, z, parallax: p, parallaxY: 1, anchor: [0, 0] }, opts || {})));
}
function reflect(sheet, frame, x, z, opts) {
    return keep(mk(Object.assign({ sheet: S[sheet], frame, x, y: G - 50, z, anchor: [0.5, 0], flipY: true, opacity: 0.45, color: "#8aaccc" }, opts || {})));
}
function buildScene() {
    for (const s of SCN) s.remove();
    SCN = [];
    const isl = ISLANDS[island], r = mulberry(isl.seed * 1000 + 7);
    const midX = cam.width / 2, midY = cam.height / 2;
    SCENE.sky = keep(mk({ sheet: S.sky, x: midX, y: midY, z: -2000, parallax: 0, scale: Math.max(cam.width / 16, cam.height / 64) / PX * 1.1, tint: false }));
    SCENE.stars = [];
    for (let i = 0; i < 4; i++) SCENE.stars.push(keep(mk({ sheet: S.stars, x: i * 128 * PX, y: cam.height * 0.42, z: -1990, parallax: 0, anchor: [0, 0], opacity: 0, tint: false })));
    SCENE.sun = keep(mk({ sheet: S.celestial, frame: 2, x: midX, y: cam.height * 0.8, z: -1980, parallax: 0, scale: 1.4, tint: false }));
    SCENE.moon = keep(mk({ sheet: S.celestial, frame: 0, x: midX, y: cam.height * 0.8, z: -1980, parallax: 0, scale: 1.4, tint: false, opacity: 0 }));
    const hue = hex(isl.tint);
    tiles("far_mountains", 0.08, -1900, G - 6, { color: hue });
    tiles("mid_hills", 0.2, -1800, G - 8, { color: hue });
    tiles("far_forest", 0.42, -1700, G - 10, { color: hue });
    tiles("near_forest", 0.68, -1600, G - 12, { color: hue });
    for (let x = -80; x < WORLD.width + 80; x += SHEETS.ground.frameWidth * PX) keep(mk({ sheet: S.ground, x, y: G, z: 40, anchor: [0, 1] }));
    SCENE.snowcap = [];
    for (let x = -80; x < WORLD.width + 80; x += SHEETS.snowcap.frameWidth * PX) SCENE.snowcap.push(keep(mk({ sheet: S.snowcap, x, y: G - 6, z: 41, anchor: [0, 0], visible: false })));
    const ww = SHEETS.water.frameWidth * PX, wh = SHEETS.water.frameHeight * PX;
    for (let row = 0; row < 3; row++)
        for (let x = -ww; x < WORLD.width + ww; x += ww)
            keep(mk({ sheet: S.water, x, y: G - 50 - row * wh, z: 20, anchor: [0, 1], play: { frames: anim("water", "ripple"), fps: 1.5 + (row % 3) * 0.5 } }));
    // trees, bushes, rocks, grass: each island its own (a fixed seed); the town and the special places kept clear
    const special = [LAYOUT.hermitHut, LAYOUT.shrine, LAYOUT.chest, LAYOUT.merchant, LAYOUT.boat, ...LAYOUT.camps];
    const clear = x => Math.abs(x - LAYOUT.hearth) < 380 || special.some(s => Math.abs(x - s) < 110);
    SCENE.oaks = [];
    for (let x = 40; x < WORLD.width - 40; x += 70 + r() * 120) {
        if (clear(x)) continue;
        const pine = r() < 0.6, frame = Math.floor(r() * (pine ? 4 : 3)), sheet = pine ? "pines" : "oaks";
        const back = r() < 0.7;
        const s = keep(mk({ sheet: S[sheet], frame, x, y: G, z: back ? -100 - Math.floor(r() * 20) : 60, anchor: [0.5, 0], scale: back ? 1 : 1.1, color: back ? "#b8c4c0" : "#ffffff" }));
        reflect(sheet, frame, x, 10);
        if (!pine) SCENE.oaks.push({ s, base: back ? 0xb8c4c0 : 0xffffff });
    }
    for (let x = 30; x < WORLD.width; x += 40 + r() * 90) {
        const k = r();
        if (k < 0.35) keep(mk({ sheet: S.bushes, frame: Math.floor(r() * 4), x, y: G - 2, z: 70, anchor: [0.5, 0] }));
        else if (k < 0.5) keep(mk({ sheet: S.rocks, frame: Math.floor(r() * 3), x, y: G - 3, z: 65, anchor: [0.5, 0] }));
        else keep(mk({ sheet: S.tufts, frame: Math.floor(r() * 4), x, y: G - 1, z: 66, anchor: [0.5, 0] }));
    }
    SCENE.glows = [];
    for (const c of LAYOUT.camps) { keep(mk({ sheet: S.camp, x: c, y: G, z: -20, anchor: [0.5, 0], play: { frames: anim("camp", "burn"), fps: 6 } })); SCENE.glows.push(keep(mk({ sheet: S.glow, x: c + 35, y: G + 20, z: -19, scale: 1.2, opacity: 0.35, tint: false }))); }
    SCENE.rifts = []; SCENE.riftGlows = [];
    LAYOUT.rifts.forEach((x, i) => {
        SCENE.rifts.push(keep(mk({ sheet: S.rift, x, y: G, z: -30, anchor: [0.5, 0], opacity: 0, scale: i === 0 ? 1.5 : 1, tint: false, play: { frames: anim("rift", "swirl"), fps: 8 } })));
        SCENE.riftGlows.push(keep(mk({ sheet: S.glow, x, y: G + 80, z: -31, scale: 3, opacity: 0, color: "#8050c0", tint: false })));
    });
    SCENE.fireflies = [];
    for (let i = 0; i < 18; i++) SCENE.fireflies.push(keep(mk({ sheet: S.firefly, x: LAYOUT.hearth + (r() - 0.5) * 3000, y: G + 20 + r() * 120, z: 90, opacity: 0, tint: false, play: { frames: anim("firefly", "blink"), fps: 3 + r() * 3 } })));
    SCENE.snow = [];
    for (let i = 0; i < 46; i++) SCENE.snow.push({ s: keep(mk({ sheet: S.snow, frame: i % 2, x: r() * cam.width, y: cam.height + 10, z: 300, parallax: 0, visible: false, tint: false, scale: 0.8 + r() * 0.8 })), t: 0 });
    // the kingdom's structures
    const T = (frame, x, z, opts) => keep(mk(Object.assign({ sheet: S.things, frame, x, y: G, z, anchor: [0.5, 0] }, opts || {})));
    STRUCT.boat = keep(mk({ sheet: S.boat, frame: 0, x: LAYOUT.boat, y: G - 28, z: 45, anchor: [0.5, 0] }));   // moored at the shore, in front of the bank
    STRUCT.boatR = reflect("boat", 0, LAYOUT.boat, 11, { y: G - 56 });
    STRUCT.fireGlow = keep(mk({ sheet: S.glow, x: LAYOUT.hearth, y: G + 40, z: -9, scale: 4, opacity: 0, tint: false }));
    STRUCT.hearth = keep(mk({ sheet: S.hearth, frame: 0, x: LAYOUT.hearth, y: G, z: -8, anchor: [0.5, 0] }));
    STRUCT.hearthR = reflect("hearth", 0, LAYOUT.hearth, 12);
    STRUCT.racks = {};
    ["hammer", "bow", "scythe"].forEach((t, i) => { STRUCT.racks[t] = keep(mk({ sheet: S.racks, frame: i, x: LAYOUT.racks[t], y: G, z: -6, anchor: [0.5, 0], visible: false })); });
    STRUCT.racks.shield = T(8, LAYOUT.racks.shield, -6, { visible: false });
    STRUCT.walls = initialWalls().map(wl => ({ s: keep(mk({ sheet: S.walls, frame: 0, x: wl.x, y: G, z: 0, anchor: [0.5, 0], flipX: wl.side < 0 })), r: reflect("walls", 0, wl.x, 12, { flipX: wl.side < 0, visible: false }) }));
    STRUCT.towers = initialTowers().map(t => ({ s: keep(mk({ sheet: S.tower, x: t.x, y: G, z: -4, anchor: [0.5, 0], visible: false })), r: reflect("tower", 0, t.x, 12, { visible: false }),
                                                b: keep(mk({ sheet: S.things, frame: 7, x: t.x, y: TOWER_TOP - 10, z: -3, anchor: [0.5, 0], scale: 0.7, visible: false, flipX: t.side < 0 })) }));
    STRUCT.houses = initialHouses().map(h => ({ s: keep(mk({ sheet: S.house, frame: 0, x: h.x, y: G, z: -12, anchor: [0.5, 0], visible: false })), r: reflect("house", 0, h.x, 12, { visible: false }),
                                                g: keep(mk({ sheet: S.glow, x: h.x, y: G + 55, z: -11, scale: 1.6, opacity: 0, tint: false, visible: false })) }));
    STRUCT.farms = LAYOUT.farms.map(x => keep(mk({ sheet: S.farm, frame: 0, x, y: G - 2, z: 35, anchor: [0.5, 0], visible: false })));
    STRUCT.hut = T(0, LAYOUT.hermitHut, -15); reflect("things", 0, LAYOUT.hermitHut, 12);
    STRUCT.stable = T(1, LAYOUT.stable, -14, { visible: false }); STRUCT.stableR = reflect("things", 1, LAYOUT.stable, 12, { visible: false });
    STRUCT.shrine = T(2, LAYOUT.shrine, -15); STRUCT.shrineR = reflect("things", 2, LAYOUT.shrine, 12);
    STRUCT.shrineGlow = keep(mk({ sheet: S.glow, x: LAYOUT.shrine, y: G + 60, z: -16, scale: 2, opacity: 0, color: "#80d0ff", tint: false }));
    STRUCT.chest = T(4, LAYOUT.chest, 34, { scale: 0.8 });
    STRUCT.stall = T(9, LAYOUT.merchant, -14, { visible: isl.merchant }); if (isl.merchant) reflect("things", 9, LAYOUT.merchant, 12);
    STRUCT.banner = T(6, LAYOUT.banner, -5, { visible: false });
    SCENE.lanterns = [];
    for (const off of [-240, 240]) {
        const x = LAYOUT.hearth + off;
        SCENE.lanterns.push(keep(mk({ sheet: S.lantern, x, y: G, z: -5, anchor: [0.5, 0], visible: false })));
        SCENE.glows.push(keep(mk({ sheet: S.glow, x, y: G + 75, z: -5, scale: 1.4, opacity: 0, tint: false, visible: false })));
    }
    STRUCT.boatGone = false;
    lastHearth = -1; lastSeason = "";
    gdmp.log("LV island drawn:", isl.name, "--", SCN.length, "scenery sprites");
}

// ---- the ruler ---------------------------------------------------------------------------------------------------------------
let ME = null;
function buildRuler() {
    const s = mk({ sheet: S.ruler_body, x: 0, y: -15, z: 50, anchor: [0.5, 0], follow: "local", faceWithPlayer: true, hidePlayerIcon: true, play: { frames: anim("ruler_body", "idle"), fps: 4 } });
    const head = mk({ icon: "local", x: -5, y: 80, z: 52, scale: 0.6, follow: "local", faceWithPlayer: true });
    const crown = mk({ sheet: S.crown, x: -5, y: 88, z: 53, anchor: [0.5, 0], scale: 0.62, follow: "local", faceWithPlayer: true });
    const refl = mk({ sheet: S.ruler_body, x: 0, y: -65, z: 13, anchor: [0.5, 0], flipY: true, opacity: 0.45, color: "#8aaccc", follow: "local", faceWithPlayer: true, play: { frames: anim("ruler_body", "idle"), fps: 4 } });
    // the rider in the water too: the mirror line is 40 below the hooves (the body at -15 reflects to -65), so the icon at
    // +80 reflects to -160 and the crown at +88 to -168 -- upside down, faded and blued like the horse's reflection
    const headR = mk({ icon: "local", x: -5, y: -160, z: 14, scale: 0.6, flipY: true, opacity: 0.45, color: "#8aaccc", follow: "local", faceWithPlayer: true });
    const crownR = mk({ sheet: S.crown, x: -5, y: -168, z: 15, anchor: [0.5, 0], scale: 0.62, flipY: true, opacity: 0.45, color: "#8aaccc", follow: "local", faceWithPlayer: true });
    ME = { s, head, crown, refl, headR, crownR, lastX: null, anim: "", headY: 80 };
}
function rulerTick(x, dt) {
    if (!ME) buildRuler();
    const moving = ME.lastX !== null && Math.abs(x - ME.lastX) > 0.6;
    const v = ME.lastX === null ? 0 : Math.abs(x - ME.lastX) / Math.max(dt, 0.01);
    ME.lastX = x;
    horseTick(dt, moving);
    hooves(dt, moving);
    const a = grazing ? "graze" : !moving ? "idle" : v > 250 ? "gallop" : "walk";
    if (a !== ME.anim) {
        ME.anim = a;
        const p = { frames: anim("ruler_body", a), fps: a === "gallop" ? 14 : a === "walk" ? (gait === "tired" ? 6 : 10) : a === "graze" ? 3 : 4 };
        ME.s.play(p); ME.refl.play(p);
    }
}

// ---- the living ---------------------------------------------------------------------------------------------------------------
const KIND = ["coin", "wanderer", "peasant", "builder", "archer", "farmer", "murk", "murkbig", "rabbit", "deer", "knight", "merchant", "hermit"];
const SHEET_OF = { coin: "coin", wanderer: "wanderer", peasant: "peasant", builder: "builder", archer: "archer", farmer: "farmer", murk: "murk",
                   murkbig: "murk_big", rabbit: "rabbit", deer: "deer", knight: "knight", merchant: "merchant", hermit: "hermit" };
const ENT = new Map();
function animFor(kind, a) {
    const an = SHEETS[SHEET_OF[kind]].anims;
    if (a === "tower") return an.idle;
    return an[a] || an.idle || an.walk || an.spin || an.run || [0];
}
const yOf = (kind, a) => kind === "coin" ? G + 9 : a === "tower" ? TOWER_TOP : G;
function entRow(row) {
    const [id, k, x, a, dir, ms] = row;
    const kind = KIND[k];
    if (!kind) return;
    const y = yOf(kind, a);
    let e = ENT.get(id);
    if (e && e.kind !== kind) { e.s.remove(); if (e.r) e.r.remove(); ENT.delete(id); e = null; }
    if (!e) {
        const s = mk({ sheet: S[SHEET_OF[kind]], x, y, z: kind === "coin" ? 80 : kind.startsWith("murk") ? 45 : a === "tower" ? -2 : 30, anchor: [0.5, kind === "coin" ? 0.5 : 0],
                       flipX: dir < 0, tint: !kind.startsWith("murk"), play: { frames: animFor(kind, a), fps: 8 } });
        const r = kind === "coin" ? null : mk({ sheet: S[SHEET_OF[kind]], x, y: G - 50, z: 12, anchor: [0.5, 0], flipX: dir < 0, flipY: true, opacity: 0.4, color: "#8aaccc", play: { frames: animFor(kind, a), fps: 8 } });
        e = { s, r, kind, a, dir };
        ENT.set(id, e);
        if (a === "sleep") { s.set({ visible: false }); if (r) r.set({ visible: false }); }
        return;
    }
    if (ms > 0) { e.s.moveTo(x, y, ms); if (e.r) e.r.moveTo(x, G - 50, ms); } else { e.s.set({ x, y }); if (e.r) e.r.set({ x, y: G - 50 }); }
    if (dir !== e.dir) { e.dir = dir; e.s.set({ flipX: dir < 0 }); if (e.r) e.r.set({ flipX: dir < 0 }); }
    if (a !== e.a) {
        const was = e.a;
        e.a = a;
        if (a === "sleep" || was === "sleep") { e.s.set({ visible: a !== "sleep" }); if (e.r) e.r.set({ visible: a !== "sleep" }); }
        if (a === "tower" || was === "tower") { e.s.set({ x, y, z: a === "tower" ? -2 : 30 }); if (e.r) e.r.set({ visible: a !== "tower" && a !== "sleep" }); }
        const p = { frames: animFor(kind, a), fps: a === "work" || a === "shoot" || a === "attack" ? 8 : kind === "rabbit" ? 12 : 8, loop: a !== "shoot" };
        e.s.play(p); if (e.r) e.r.play(p);
    }
}
gdmp.net.onMessage(m => {
    if (!built && (m.channel === "e" || m.channel === "x")) { early.push(m); return; }
    if (m.channel === "e") for (const row of m.data) entRow(row);
    else if (m.channel === "x") for (const id of m.data) { const e = ENT.get(id); if (e) { e.s.remove(); if (e.r) e.r.remove(); ENT.delete(id); } }
    else if (m.channel === "a" && built) {
        const [x0, x1, ms, high, bolt] = m.data;
        const s = mk({ sheet: S.arrow, x: x0, y: high ? TOWER_TOP + 30 : G + 38, z: 85, flipX: x1 < x0, scale: bolt ? 1.8 : 1 });
        s.moveTo(x1, G + 16, ms);
        gdmp.time.after(ms + 30, () => s.remove());
    }
});

// ---- the kingdom's state ---------------------------------------------------------------------------------------------------
gdmp.state.onChanged(c => { if (c.key === "w" && !c.deleted) { w = c.value; wAt = now(); X = expand(w); applyState(); } });
function expand(v) {
    const isl = v.island || 0;
    LAYOUT = layoutOf(isl);
    const walls = initialWalls();
    (v.walls || []).forEach((t, i) => { if (walls[i]) { walls[i].tier = t[0]; walls[i].hp = t[1]; walls[i].building = t[2]; } });
    const towers = initialTowers();
    (v.towers || []).forEach((t, i) => { if (towers[i]) { towers[i].built = !!t[0]; towers[i].building = t[1]; towers[i].ballista = !!t[2]; } });
    const houses = initialHouses();
    (v.houses || []).forEach((h, i) => { if (houses[i]) { houses[i].built = !!h[0]; houses[i].building = h[1]; } });
    const clk = clockOf(v.clock || 0);
    return {
        island: isl, hearth: v.hearth, walls, towers, houses, farms: (v.farms || []).map(f => f ? { done: !!f[0], building: f[1] } : null),
        boat: { built: !!(v.boat || [])[0], building: (v.boat || [])[1] }, paid: v.paid || {}, racks: v.racks || {},
        rifts: (v.rifts || []).map(r => ({ hp: r[0], dead: !!r[1], down: r[2] })), assault: !!v.assault,
        hermitHired: !!v.hermitHired, hermits: { tower: !!(v.hermits || [])[0], stable: !!(v.hermits || [])[1] }, stable: !!v.stable,
        stableBuilding: v.stableBuilding, blessing: v.blessing, merchantHere: !!v.merchantHere, merchantPaid: !!v.merchantPaid,
        chestOpen: !!v.chestOpen, sailing: !!v.sailing, day: clk.day, phase: clk.phase, knights: v.knights || 0,
    };
}
let lastHearth = -1, overUi = null, lastOver = null, houseNight = false, lastSailing = false;
function applyState() {
    if (!built || !w || !X) return;
    if (X.island !== island) {   // a new island: its own scenery
        island = X.island;
        buildScene();
        banner(ISLANDS[island].name, "island " + (island + 1) + " of " + ISLANDS.length);
    }
    const x = X;
    if (x.hearth !== lastHearth) {
        lastHearth = x.hearth;
        const frames = anim("hearth", "l" + Math.min(3, x.hearth));
        STRUCT.hearth.play({ frames, fps: 7 }); STRUCT.hearthR.play({ frames, fps: 7 });
        SCENE.lanterns.forEach(l => l.set({ visible: x.hearth >= 2 }));
    }
    for (const t of ["hammer", "bow"]) STRUCT.racks[t].set({ visible: x.hearth >= 1 });
    STRUCT.racks.scythe.set({ visible: x.farms.some(f => f && f.done) });
    STRUCT.racks.shield.set({ visible: x.hearth >= 2 });
    x.walls.forEach((wl, i) => {
        const frame = wl.building ? 4 : wl.tier;
        const marker = wl.tier === 0 && !wl.building && x.hearth >= 1;
        STRUCT.walls[i].s.set({ frame, visible: wl.tier > 0 || wl.building > 0 || marker, color: wl.tier > 0 && wl.hp < WALL_HP[wl.tier] * 0.5 ? "#c09080" : "#ffffff" });
        STRUCT.walls[i].r.set({ frame, visible: wl.tier > 0 || wl.building > 0 });
    });
    x.towers.forEach((t, i) => {
        STRUCT.towers[i].s.set({ visible: t.built || t.building > 0, opacity: t.built ? 1 : 0.5 });
        STRUCT.towers[i].r.set({ visible: t.built });
        STRUCT.towers[i].b.set({ visible: t.ballista });
    });
    x.houses.forEach((h, i) => {
        const marker = !h.built && !h.building && x.hearth >= 1 + Math.floor(i / 2);
        STRUCT.houses[i].s.set({ visible: h.built || h.building > 0 || marker, sheet: h.built ? S.house : S.walls, frame: h.built ? (houseNight ? 1 : 0) : h.building ? 4 : 0 });
        STRUCT.houses[i].r.set({ visible: h.built, frame: houseNight ? 1 : 0 });
        STRUCT.houses[i].built = h.built;
    });
    x.farms.forEach((f, i) => { if (STRUCT.farms[i]) STRUCT.farms[i].set({ visible: !!f, frame: f && f.done ? 2 : 0 }); });
    STRUCT.stable.set({ visible: x.stable || x.stableBuilding > 0 || x.hermits.stable, sheet: x.stable ? S.things : S.walls, frame: x.stable ? 1 : x.stableBuilding ? 4 : 0 });
    STRUCT.stableR.set({ visible: x.stable });
    const blessedNow = x.blessing && x.blessing.until >= x.day;
    STRUCT.shrine.set({ frame: blessedNow ? 3 : 2 }); STRUCT.shrineR.set({ frame: blessedNow ? 3 : 2 });
    STRUCT.chest.set({ frame: x.chestOpen ? 5 : 4 });
    STRUCT.banner.set({ visible: x.knights >= 2 && !(x.rifts[1] || {}).dead });
    STRUCT.boat.set({ frame: x.boat.built ? 1 : 0 }); STRUCT.boatR.set({ frame: x.boat.built ? 1 : 0 });
    if (x.sailing && !lastSailing) {   // off she goes: the boat glides out to sea
        STRUCT.boat.moveTo(LAYOUT.boat + 900, G - 28, 8500); STRUCT.boatR.moveTo(LAYOUT.boat + 900, G - 56, 8500);
        banner("The boat sets sail", island + 1 < ISLANDS.length ? "to " + ISLANDS[island + 1].name : "for home");
    }
    lastSailing = x.sailing;
    showPurse(false);
    if ((w.over || "") !== (lastOver || "")) {
        lastOver = w.over || "";
        if (overUi) { gdmp.ui.destroy(overUi); overUi = null; }
        if (lastOver) {
            const scr = gdmp.ui.screen() || { width: 1280, height: 720 };
            overUi = gdmp.ui.createWindow({ x: 0, y: scr.height * 0.3, width: scr.width, height: 40, transparent: true });
            overUi.addLabel({ x: scr.width / 2, y: 0, width: scr.width, height: 36, text: lastOver, font: 1, size: 0.6, align: "center", color: w.crown ? "#ffe8a0" : "#ff9080" });
        }
    }
}

// ---- your coins ---------------------------------------------------------------------------------------------------------------
const PURSE = [], SLOTS = [];
let purseHide = 0, lastPurse = -1;
function showPurse(force) {
    const n = w ? w.purse || 0 : 0;
    if (!PURSE.length || (!force && n === lastPurse)) return;
    if (lastPurse >= 0 && n > lastPurse) gdmp.audio.play("sounds/purse.ogg", { volume: 0.35 });
    lastPurse = n;
    const shown = Math.min(n, PURSE.length);
    for (let i = 0; i < PURSE.length; i++) {
        const row = Math.floor(i / 10), col = i % 10, cnt = Math.min(10, shown - row * 10);
        PURSE[i].set({ x: (col - (cnt - 1) / 2) * 15, y: 112 + row * 15, visible: i < shown });
    }
    purseHide = now() + 2600;
}
function slots() {
    const me = gdmp.players.list().find(p => p.isLocal);
    let spot = null;
    if (X && me && me.position && w.crown && !X.sailing) spot = spotAt(X, me.position.x, 70);
    const paid = spot ? (X.paid || {})[spot.id] || 0 : 0;
    for (let i = 0; i < SLOTS.length; i++) {
        if (!spot || i >= spot.cost) { SLOTS[i].set({ visible: false }); continue; }
        const row = Math.floor(i / 10), col = i % 10, cnt = Math.min(10, spot.cost - row * 10);
        SLOTS[i].set({ visible: true, x: spot.x + (col - (cnt - 1) / 2) * 18, y: G + 150 + row * 18, opacity: i < paid ? 1 : 0.3, color: i < paid ? "#ffffff" : "#8090a0" });
    }
}

// ---- every 100 ms: the time of day, the year, the horse, the slots -----------------------------------------------------------
const SKY = [[0.0, 0x2a3050, 0x6a6a8a], [0.03, 0xe0a080, 0xd0a8a0], [0.08, 0x9cc4e8, 0xffffff], [0.55, 0x9cc4e8, 0xffffff],
             [0.62, 0xf0a070, 0xf0c0a0], [0.68, 0x6a4a78, 0x9a7a98], [0.74, 0x141a34, 0x4a5a8a], [0.94, 0x141a34, 0x4a5a8a], [1.0, 0x2a3050, 0x6a6a8a]];
function skyAt(f, red, season) {
    let sky = SKY[0][1], tint = SKY[0][2];
    for (let i = 1; i < SKY.length; i++) if (f <= SKY[i][0]) {
        const t = (f - SKY[i - 1][0]) / (SKY[i][0] - SKY[i - 1][0]);
        sky = mix(SKY[i - 1][1], SKY[i][1], t); tint = mix(SKY[i - 1][2], SKY[i][2], t);
        break;
    }
    if (red && f > 0.68) { sky = mix(sky, 0x3a1018, 0.6); tint = mix(tint, 0x8a4a5a, 0.5); }
    if (season === "winter") { sky = mix(sky, 0xc8d4e4, 0.35); tint = mix(tint, 0xdde6f4, 0.4); }
    if (season === "autumn") tint = mix(tint, 0xffe0c0, 0.25);
    return [sky, mul(tint, ISLANDS[Math.max(0, island)].tint)];
}
let lastPhase = "", ambient = "", lastSeason = "", lastT = now();
gdmp.time.every(100, () => {
    const t = now(), dt = (t - lastT) / 1000;
    lastT = t;
    if (!built) {
        if (!loadSome(12)) return;
        cam = gdmp.sprites.camera();
        if (!cam || !X) return;
        island = X.island;
        LAYOUT = layoutOf(island);
        buildScene();
        for (let i = 0; i < 40; i++) SLOTS.push(mk({ sheet: S.coin, frame: 0, x: 0, y: G + 120, z: 200, visible: false, tint: false, scale: 0.8 }));
        for (let i = 0; i < PURSE_MAX; i++) PURSE.push(mk({ sheet: S.coin, frame: 0, x: 0, y: 0, z: 210, visible: false, tint: false, scale: 0.7, follow: "local", faceWithPlayer: false }));
        built = true;
        applyState();
        for (const m of early.splice(0)) { if (m.channel === "e") for (const row of m.data) entRow(row); else for (const id of m.data) { const e = ENT.get(id); if (e) { e.s.remove(); if (e.r) e.r.remove(); ENT.delete(id); } } }
        banner(ISLANDS[island].name, "island " + (island + 1) + " of " + ISLANDS.length);
        return;
    }
    cam = gdmp.sprites.camera() || cam;
    const clk = clockOf((w ? w.clock : 0) + (w ? t - wAt : 0));
    const [sky, tint] = skyAt(clk.f, clk.redMoon, clk.season);
    SCENE.sky.set({ color: hex(sky) });
    gdmp.sprites.setTint(hex(tint));
    const dayT = (clk.f - DAY) / (DUSK - DAY), nightT = clk.f >= NIGHT ? (clk.f - NIGHT) / (1 - NIGHT + DAY) : (clk.f + 1 - NIGHT) / (1 - NIGHT + DAY);
    const arc = tt => ({ x: cam.width * (0.1 + 0.8 * tt), y: cam.height * (0.55 + 0.35 * Math.sin(Math.PI * Math.max(0, Math.min(1, tt)))) });
    const sp = arc(dayT), mp = arc(nightT);
    SCENE.sun.set({ x: sp.x, y: sp.y, opacity: clk.f > DAWN && clk.f < NIGHT ? 1 : 0 });
    SCENE.moon.set({ x: mp.x, y: mp.y, frame: clk.redMoon ? 1 : 0, opacity: clk.f >= DUSK + 0.04 || clk.f < DAY ? 1 : 0 });
    const dark = clk.f > DUSK ? Math.min(1, (clk.f - DUSK) / (NIGHT - DUSK)) * (clk.f > LATE ? 1 - (clk.f - LATE) / (1 - LATE) : 1) : clk.f < DAY ? 1 - clk.f / DAY : 0;
    SCENE.stars.forEach(s => s.set({ opacity: dark * 0.9 }));
    SCENE.fireflies.forEach((s, i) => s.set({ opacity: clk.season === "winter" ? 0 : dark * (0.5 + 0.5 * Math.sin(t / 700 + i)) }));
    SCENE.rifts.forEach((s, i) => s.set({ opacity: X && X.rifts[i] && (X.rifts[i].dead || X.rifts[i].down) ? 0 : clk.night ? 0.95 : dark * 0.4 + (i === 0 ? 0.25 : 0) }));
    SCENE.riftGlows.forEach((s, i) => s.set({ opacity: clk.night && X && X.rifts[i] && !X.rifts[i].dead && !X.rifts[i].down ? 0.5 : 0 }));
    STRUCT.fireGlow.set({ opacity: w && w.hearth >= 1 ? 0.18 + dark * 0.45 + 0.05 * Math.sin(t / 180) : 0 });
    SCENE.glows.forEach((g, i) => g.set({ opacity: (i < 2 ? 0.25 : (w && w.hearth >= 2 ? 0.2 : 0)) + dark * 0.4, visible: i < 2 || (w && w.hearth >= 2) }));
    STRUCT.shrineGlow.set({ opacity: X && X.blessing && X.blessing.until >= clk.day ? 0.35 + 0.1 * Math.sin(t / 400) : 0 });
    const nightNow = clk.f > DUSK + 0.03 || clk.f < DAY;
    if (nightNow !== houseNight) { houseNight = nightNow; applyState(); }
    STRUCT.houses.forEach(h => h.g.set({ visible: !!h.built, opacity: h.built ? dark * 0.55 : 0 }));
    // the year: snow on the ground and in the air in winter, red leaves in autumn
    if (clk.season !== lastSeason) {
        const first = !lastSeason;
        lastSeason = clk.season;
        SCENE.snowcap.forEach(s => s.set({ visible: clk.season === "winter" }));
        SCENE.oaks.forEach(o => { const c = clk.season === "autumn" ? mul(o.base, 0xf0a060) : clk.season === "winter" ? mul(o.base, 0xc8d0d8) : o.base; o.s.set({ color: hex(c) }); });
        SCENE.snow.forEach(f => f.s.set({ visible: clk.season === "winter" }));
        if (!first) gdmp.audio.play("sounds/season.ogg", { volume: 0.6 });
        if (!first) banner(clk.season[0].toUpperCase() + clk.season.slice(1), clk.season === "winter" ? "the fields sleep -- sail before the long nights" : "");
    }
    if (clk.season === "winter") SCENE.snow.forEach((f, i) => {
        if (t >= f.t) { const ms = 5000 + (i % 7) * 900, x0 = (i * 97 + t / 13) % (cam.width + 100) - 50; f.s.set({ x: x0, y: cam.height + 10 }); f.s.moveTo(x0 - 60, -10, ms); f.t = t + ms; }
    });
    // the music of the moment, the ambience under it, the places that sound where they are
    soundscape(clk);
    if (clk.phase !== lastPhase) {
        if (clk.phase === "dawn" && lastPhase) banner("Day " + clk.day, clk.season);
        if (clk.phase === "night") banner(clk.redMoon ? "A red moon rises" : "Night falls", "");
        lastPhase = clk.phase;
    }
    const me = gdmp.players.list().find(p => p.isLocal);
    if (me && me.position) rulerTick(me.position.x, dt);
    if (dropHeld && t >= dropNext) dropCoin();
    if (purseHide && t > purseHide) { purseHide = 0; PURSE.forEach(c => c.set({ visible: false })); }
    slots();
    hud(clk);
});

// ---- the soundscape ------------------------------------------------------------------------------------------------------
// one piece of music per moment (the sea, a red moon, night, dusk, dawn, winter, autumn, day), an ambience under it
// (day / night / winter wind), and loops that sit where they are heard: the hearth's fire, the rifts at night, the sea
let musicNow = "", ambNow = "", loopsKey = "";
function soundscape(clk) {
    const m = X && X.sailing ? "sail" : clk.night ? (clk.redMoon ? "redmoon" : clk.season === "winter" ? "winter" : "night")
            : clk.phase === "dusk" ? "dusk" : clk.phase === "dawn" ? "dawn"
            : clk.season === "winter" ? "winter" : clk.season === "autumn" ? "autumn" : "day";
    if (m !== musicNow) {
        musicNow = m;
        gdmp.audio.stop("music");
        gdmp.audio.play("sounds/music_" + m + ".ogg", { loop: true, id: "music", volume: 0.42 });
    }
    const a = clk.season === "winter" ? "winter" : clk.night ? "night" : "day";
    if (a !== ambNow) {
        ambNow = a;
        gdmp.audio.stop("amb");
        gdmp.audio.play("sounds/amb_" + a + ".ogg", { loop: true, id: "amb", volume: 0.55 });
    }
    const lit = w && w.hearth >= 1;
    const key = island + ":" + (lit ? 1 : 0) + ":" + (clk.night ? 1 : 0) + ":" + (X ? X.rifts.map(r => r.dead || r.down ? 0 : 1).join("") : "");
    if (key !== loopsKey) {
        loopsKey = key;
        for (const id of ["fire", "rift0", "rift1", "sea"]) gdmp.audio.stop(id);
        if (lit) gdmp.audio.play("sounds/fire.ogg", { loop: true, id: "fire", volume: 0.8, at: { x: LAYOUT.hearth, y: G + 20 }, range: 900 });
        if (clk.night && X) LAYOUT.rifts.forEach((x, i) => { if (!X.rifts[i].dead && !X.rifts[i].down) gdmp.audio.play("sounds/rift_hum.ogg", { loop: true, id: "rift" + i, volume: 0.9, at: { x, y: G + 60 }, range: 1500 }); });
        gdmp.audio.play("sounds/waves.ogg", { loop: true, id: "sea", volume: 0.8, at: { x: LAYOUT.boat, y: G }, range: 1100 });
    }
}
// the horse's hooves (walk / gallop), its munching while it grazes, a snort when it tires
let strideT = 0, strideFoot = 0, grazeT = 0, wasTired = false, snortT = 0;
function hooves(dt, moving) {
    const t = now();
    if (moving) {
        const every = gait === "gallop" ? 0.19 : gait === "tired" ? 0.5 : 0.34;
        if ((strideT += dt) >= every) {
            strideT = 0; strideFoot = 1 - strideFoot;
            const kind = gait === "gallop" ? "gallop" : "walk";
            gdmp.audio.play("sounds/hoof_" + kind + (strideFoot + 1) + ".ogg", { volume: gait === "gallop" ? 0.55 : 0.38, speed: 0.92 + Math.random() * 0.16 });
        }
    }
    if (grazing && (grazeT += dt) > 1.15) { grazeT = 0; gdmp.audio.play("sounds/graze.ogg", { volume: 0.45 }); }
    if (gait === "tired" && !wasTired) gdmp.audio.play("sounds/tired.ogg", { volume: 0.6 });
    wasTired = gait === "tired";
    if (!moving && !grazing && t > snortT) { snortT = t + 9000 + Math.random() * 12000; if (snortT && Math.random() < 0.5) gdmp.audio.play("sounds/snort.ogg", { volume: 0.35 }); }
}

// the kingdom at a glance (top left)
let hudUi = null, hudLabel = null, hudText = "";
function hud(clk) {
    if (!w || !X) return;
    const homes = (w.houses || []).filter(h => h[0]).length;
    const bless = X.blessing && X.blessing.until >= clk.day ? "   Blessed: " + X.blessing.kind + "s" : "";
    const text = ISLANDS[X.island].name + "   Day " + clk.day + " (" + clk.season + ")   Population " + (w.pop || 0) + " / " + (w.cap || 0) +
                 "   Homes " + homes + "   Knights " + (w.knights || 0) + bless;
    if (text === hudText) return;
    hudText = text;
    if (!hudUi) {
        const scr = gdmp.ui.screen();
        if (!scr) return;
        hudUi = gdmp.ui.createWindow({ x: 8, y: 6, width: scr.width - 16, height: 22, transparent: true });
        hudLabel = hudUi.addLabel({ x: 0, y: 0, width: scr.width - 16, height: 20, text, font: 1, size: 0.42, align: "left", color: "#f0e6c8", opacity: 0.85 });
    } else hudLabel.setText(text);
}

let bannerUi = null;
function banner(title, sub) {
    if (bannerUi) { gdmp.ui.destroy(bannerUi); bannerUi = null; }
    const scr = gdmp.ui.screen();
    if (!scr) return;
    bannerUi = gdmp.ui.createWindow({ x: 0, y: scr.height * 0.14, width: scr.width, height: 60, transparent: true });
    // (a centred label's x is its centre)
    const a = bannerUi.addLabel({ x: scr.width / 2, y: 0, width: scr.width, height: 34, text: title, font: 1, size: 0.75, align: "center", color: "#f0e6c8" });
    const b = sub ? bannerUi.addLabel({ x: scr.width / 2, y: 32, width: scr.width, height: 22, text: sub, font: 1, size: 0.4, align: "center", color: "#d8ccb0" }) : null;
    let o = 1;
    const mine = bannerUi;
    const tm = gdmp.time.every(60, () => { if (bannerUi !== mine) { gdmp.time.cancel(tm); return; } o -= 0.016; if (o <= 0) { gdmp.time.cancel(tm); gdmp.ui.destroy(bannerUi); bannerUi = null; } else { a.setStyle({ opacity: Math.min(1, o * 1.6) }); if (b) b.setStyle({ opacity: Math.min(1, o * 1.6) }); } });
}

gdmp.log("LV client ready:", toLoad.length, "sheets to load");
