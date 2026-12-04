// MEADOW -- the SHARED rules: items, crops, fish, the shop, and decide() = "what does E do here?". The SAME code runs on
// the server (which executes the action) and on every client (which shows the prompt): tools/levelart/make_meadow.py
// copies this file between the @shared markers of scripts/server/main.js and scripts/client/main.js.

const ITEMS = {
    hoe: { name: "Hoe", kind: "tool", key: "Till the soil" },
    can: { name: "Watering Can", kind: "tool", key: "Water the soil" },
    axe: { name: "Axe", kind: "tool", key: "Chop trees" },
    pick: { name: "Pickaxe", kind: "tool", key: "Break rocks and ore" },
    rod: { name: "Fishing Rod", kind: "tool", key: "Fish at the water" },
    seed_parsnip: { name: "Parsnip Seeds", kind: "seed", crop: "parsnip", price: 20 },
    seed_potato: { name: "Potato Seeds", kind: "seed", crop: "potato", price: 50 },
    seed_cauliflower: { name: "Cauliflower Seeds", kind: "seed", crop: "cauliflower", price: 80 },
    seed_strawberry: { name: "Strawberry Seeds", kind: "seed", crop: "strawberry", price: 100 },
    seed_pumpkin: { name: "Pumpkin Seeds", kind: "seed", crop: "pumpkin", price: 100 },
    parsnip: { name: "Parsnip", kind: "crop", sell: 35, energy: 25 },
    potato: { name: "Potato", kind: "crop", sell: 80, energy: 25 },
    cauliflower: { name: "Cauliflower", kind: "crop", sell: 175, energy: 45 },
    strawberry: { name: "Strawberry", kind: "crop", sell: 120, energy: 30 },
    pumpkin: { name: "Pumpkin", kind: "crop", sell: 320, energy: 50 },
    mushroom: { name: "Common Mushroom", kind: "forage", sell: 40, energy: 15 },
    purple: { name: "Purple Mushroom", kind: "forage", sell: 250, energy: 30 },
    berry: { name: "Salmonberry", kind: "forage", sell: 50, energy: 15 },
    leek: { name: "Wild Leek", kind: "forage", sell: 60, energy: 20 },
    wood: { name: "Wood", kind: "res", sell: 2 },
    stone: { name: "Stone", kind: "res", sell: 2 },
    copper: { name: "Copper Ore", kind: "res", sell: 5 },
    iron: { name: "Iron Ore", kind: "res", sell: 10 },
    crystal: { name: "Amethyst", kind: "res", sell: 100 },
    sunfish: { name: "Sunfish", kind: "fish", sell: 30 },
    carp: { name: "Carp", kind: "fish", sell: 30 },
    bream: { name: "Bream", kind: "fish", sell: 45 },
    bass: { name: "Largemouth Bass", kind: "fish", sell: 100 },
    catfish: { name: "Catfish", kind: "fish", sell: 200 },
    ghostfish: { name: "Ghostfish", kind: "fish", sell: 120 },
    goldcarp: { name: "Golden Carp", kind: "fish", sell: 500 },
};
const CROP_ORDER = ["parsnip", "potato", "cauliflower", "strawberry", "pumpkin"];
const CROPS = {
    parsnip: { days: 2 }, potato: { days: 3 }, cauliflower: { days: 4 }, strawberry: { days: 3, regrow: 2 }, pumpkin: { days: 5 },
};
const SHOP = ["seed_parsnip", "seed_potato", "seed_cauliflower", "seed_strawberry", "seed_pumpkin"];
const ENERGY = { till: 2, water: 1, chop: 3, rock: 2, ore: 3, fish: 4 };
const MAX_STACK = 99, SLOTS = 18, HOTBAR = 9;
const DAY_START = 6 * 60, DAY_END = 26 * 60;          // 6:00 am .. 2:00 am
const SHRINE_WANTS = { pumpkin: 1, crystal: 1, purple: 1, bass: 1 };

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const near = (pos, spot, r) => spot && dist(pos, spot) <= r;

// plots by grid cell (player coordinates -> the cell under the player's centre)
const PLOT_AT = {};
LAYOUT.plots.forEach((p, i) => { PLOT_AT[p.col + "," + p.row] = i; });
function cellOf(pos) {
    return { col: Math.floor(pos.x / LAYOUT.block), row: Math.floor((pos.y - LAYOUT.playerDy - LAYOUT.y0) / LAYOUT.block) };
}
function plotUnder(pos) {
    const c = cellOf(pos);
    const i = PLOT_AT[c.col + "," + c.row];
    return i === undefined ? -1 : i;
}
// the plot IN FRONT of the player (face = {dx, dy}, one of the four directions; you can't see the tile you stand on)
function plotAhead(pos, face) {
    const c = cellOf(pos), f = face || { dx: 0, dy: -1 };
    const i = PLOT_AT[(c.col + f.dx) + "," + (c.row + f.dy)];
    return i === undefined ? -1 : i;
}
function cleanFace(f) {
    const dx = f && f.dx > 0 ? 1 : f && f.dx < 0 ? -1 : 0, dy = dx ? 0 : (f && f.dy > 0 ? 1 : -1);
    return { dx, dy };
}
function nearestUp(list, up, pos, r) {
    let best = -1, bd = r;
    for (let i = 0; i < list.length; i++) {
        if (!up(i)) continue;
        const d = dist(pos, list[i]);
        if (d <= bd) { bd = d; best = i; }
    }
    return best;
}
function nearWater(pos) {      // LAYOUT.water = [x, y, x, y, ...]: the pond's and river's water cells
    const w = LAYOUT.water;
    for (let k = 0; k < w.length; k += 2) if (Math.hypot(pos.x - w[k], pos.y - w[k + 1]) <= 50) return true;
    return false;
}
// crop char: '-' = none, else 'a' + crop*4 + stage (stage 0 seed, 1 sprout, 2 young, 3 ready)
function cropOf(ch) {
    if (!ch || ch === "-") return null;
    const v = ch.charCodeAt(0) - 97;
    return { crop: CROP_ORDER[Math.floor(v / 4)], stage: v % 4 };
}
function cropChar(crop, stage) { return String.fromCharCode(97 + CROP_ORDER.indexOf(crop) * 4 + stage); }

// The world as both sides see it: {plots: "soil+crop" x N, trees, rocks, ores, forage: "1"/"0" strings, bridge, shrine}
// decide(pos, item, w) -> {do, ...target, prompt} or {hint} or null
function decide(pos, item, w, face) {
    const it = item ? ITEMS[item.id] : null;
    if (near(pos, LAYOUT.door, 42)) return { do: "sleep", prompt: "Go to bed" };
    if (near(pos, LAYOUT.bin, 40)) return { do: "ship", prompt: "Open the shipping bin" };
    if (near(pos, LAYOUT.shop, 54)) return { do: "shop", prompt: "Shop at Pip's" };
    if (!(w.bridge && w.bridge.done) && near(pos, LAYOUT.bridge, 62)) return { do: "bridge", prompt: "Repair the old bridge" };
    if (!(w.shrine && w.shrine.done) && near(pos, LAYOUT.shrine, 64)) return { do: "shrine", prompt: "Make an offering" };
    const pi = plotAhead(pos, face);
    if (pi >= 0 && w.plots) {
        const soil = w.plots[pi * 2], c = cropOf(w.plots[pi * 2 + 1]);
        if (c && c.stage === 3) return { do: "harvest", plot: pi, prompt: "Harvest " + ITEMS[c.crop].name };
        if (it && item.id === "hoe" && soil === "0") return { do: "till", plot: pi, prompt: "Till the soil" };
        if (it && item.id === "can" && soil === "1") return { do: "water", plot: pi, prompt: "Water" + (c ? " the " + ITEMS[c.crop].name.toLowerCase() : " the soil") };
        if (it && it.kind === "seed" && soil !== "0" && !c) return { do: "plant", plot: pi, prompt: "Plant " + it.name.replace(" Seeds", "") };
        if (soil === "0") return { hint: "Till this soil with the HOE (1)" };
        if (!c) return { hint: soil === "2" ? "Plant SEEDS here" : "Plant SEEDS here, then WATER it (2)" };
        if (soil === "1") return { hint: "WATER it with the can (2) to make it grow" };
        return { hint: ITEMS[c.crop].name + " -- watered today" };
    }
    const fi = nearestUp(LAYOUT.forage, i => w.forage && w.forage[i] === "1", pos, 36);
    if (fi >= 0) return { do: "forage", i: fi, prompt: "Pick up the " + ITEMS[LAYOUT.forage[fi].kind].name };
    const ti = nearestUp(LAYOUT.trees, i => w.trees && w.trees[i] === "1", pos, 50);
    if (ti >= 0) return it && item.id === "axe" ? { do: "chop", i: ti, prompt: "Chop the tree" } : { hint: "Select the AXE (3) to chop" };
    const oi = nearestUp(LAYOUT.ores, i => w.ores && w.ores[i] === "1", pos, 40);
    if (oi >= 0) return it && item.id === "pick" ? { do: "ore", i: oi, prompt: "Mine the " + (LAYOUT.ores[oi].kind === "stone" ? "rock" : ITEMS[LAYOUT.ores[oi].kind].name) }
        : { hint: "Select the PICKAXE (4) to mine" };
    const ri = nearestUp(LAYOUT.rocks, i => w.rocks && w.rocks[i] === "1", pos, 38);
    if (ri >= 0) return it && item.id === "pick" ? { do: "rock", i: ri, prompt: "Break the rock" } : { hint: "Select the PICKAXE (4) to break it" };
    if (nearWater(pos)) return it && item.id === "rod" ? { do: "fish", prompt: "Cast the line" } : { hint: "Select the FISHING ROD (5) to fish" };
    return null;
}
