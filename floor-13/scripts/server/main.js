// FLOOR 13 -- the SERVER: a co-op escape for exactly two. It runs everything; each client shows it and keeps its own
// level in step (scripts/client/main.js).
//
//   lobby     -> both players' games report "ready" (the level is loaded and the script runs); then 5-4-3-2-1. A player
//                leaving cancels it.
//   ride      -> both are put in the car; GD's own Move trigger carries the car (and them) up one floor
//   floor     -> the doors open; each player takes THEIR side (left / right) and solves their half:
//                1 POWER (both plates at once) 2 BLIND BRIDGE (invisible stones; your map is on your partner's wall)
//                3 COLOUR CODE (your code flashes on your partner's wall) 4 COUNTERWEIGHT (your plate lifts your partner)
//                solved -> both back in the car -> the doors close -> the next floor
//   escape    -> floor 13: spikes rise from below (in the shaft too); climb to the roof; stand TOGETHER on the exit.
//                Any death restarts the climb for both (GD's restart for both: every level fresh, the same state).
//   won       -> the time, then back to the lobby
//
// The level's parts are moved ONLY by gdmp.level.spawn of groups the level generator wrote (LAYOUT.groups); a client
// that died re-applies the state from the published gdmp.state, from a fresh level. A death on floors 1-4 just puts
// you back at your room's door.

// @layout-begin (written by tools/levelart/make_elevator.py -- do not edit by hand)
const LAYOUT = {"floors":5,"floorH":600,"ride":6.0,"groups":{"car":1,"door_l":{"1":11,"2":12,"3":13,"4":14,"5":15},"door_r":{"1":21,"2":22,"3":23,"4":24,"5":25},"car_up":{"1":101,"2":102,"3":103,"4":104,"5":105},"car_snap":{"1":111,"2":112,"3":113,"4":114,"5":115},"doors_open":{"1":121,"2":122,"3":123,"4":124,"5":125},"doors_close":{"1":131,"2":132,"3":133,"4":134,"5":135},"doors_snap":{"1":141,"2":142,"3":143,"4":144,"5":145},"song":{"1":151,"2":152,"3":153,"4":154,"5":155,"6":156},"ride_shake":160,"arrive_shake":161,"plate1_l":200,"plate1_r":201,"plate1_l_lit":202,"plate1_r_lit":203,"power_on":204,"stones_l":[210,211,212],"stones_r":[213,214,215],"map_of_r":[216,217,218],"map_of_l":[219,220,221],"choose_l":[230,231,232],"choose_r":[233,234,235],"bridge_lit":236,"lamp_l":[240,241,242,243],"lamp_r":[244,245,246,247],"tile_l":[248,249,250,251],"tile_r":[252,253,254,255],"flash_l":[260,261,262,263],"flash_r":[264,265,266,267],"press_l":[268,269,270,271],"press_r":[272,273,274,275],"wrong":276,"lift_l":280,"lift_r":281,"lift_l_up":282,"lift_l_down":283,"lift_r_up":284,"lift_r_down":285,"lift_l_snap":286,"lift_r_snap":287,"lever_l":288,"lever_r":289,"lever_l_lit":290,"lever_r_lit":291,"spikes5":292,"band5":293,"rise5":294,"exit_lit":295,"win":296,"shaft_spikes":297},"zones":{"plate1_l":{"x":90,"y":720,"width":90,"height":90},"plate1_r":{"x":1560,"y":720,"width":90,"height":90},"goal2_l":{"x":90,"y":1320,"width":60,"height":120},"goal2_r":{"x":1590,"y":1320,"width":60,"height":120},"pit2_l":{"x":180,"y":1320,"width":450,"height":30},"pit2_r":{"x":1110,"y":1320,"width":450,"height":30},"tile3_l0":{"x":150,"y":1920,"width":60,"height":60},"tile3_r0":{"x":1560,"y":1920,"width":60,"height":60},"tile3_l1":{"x":270,"y":1920,"width":60,"height":60},"tile3_r1":{"x":1440,"y":1920,"width":60,"height":60},"tile3_l2":{"x":390,"y":1920,"width":60,"height":60},"tile3_r2":{"x":1320,"y":1920,"width":60,"height":60},"tile3_l3":{"x":510,"y":1920,"width":60,"height":60},"tile3_r3":{"x":1200,"y":1920,"width":60,"height":60},"plate4_l":{"x":630,"y":2520,"width":90,"height":90},"lever4_l":{"x":120,"y":2670,"width":90,"height":90},"plate4_r":{"x":1020,"y":2520,"width":90,"height":90},"lever4_r":{"x":1530,"y":2670,"width":90,"height":90},"exit":{"x":780,"y":3720,"width":180,"height":90},"car0":{"x":780,"y":120,"width":180,"height":150},"left0":{"x":60,"y":120,"width":690,"height":240},"right0":{"x":990,"y":120,"width":720,"height":240},"car1":{"x":780,"y":720,"width":180,"height":150},"left1":{"x":60,"y":720,"width":690,"height":240},"right1":{"x":990,"y":720,"width":720,"height":240},"car2":{"x":780,"y":1320,"width":180,"height":150},"left2":{"x":60,"y":1320,"width":690,"height":240},"right2":{"x":990,"y":1320,"width":720,"height":240},"car3":{"x":780,"y":1920,"width":180,"height":150},"left3":{"x":60,"y":1920,"width":690,"height":240},"right3":{"x":990,"y":1920,"width":720,"height":240},"car4":{"x":780,"y":2520,"width":180,"height":150},"left4":{"x":60,"y":2520,"width":690,"height":240},"right4":{"x":990,"y":2520,"width":720,"height":240},"car5":{"x":780,"y":3120,"width":180,"height":150},"left5":{"x":60,"y":3120,"width":690,"height":570},"right5":{"x":990,"y":3120,"width":720,"height":570}},"spawns":{"lobby_l":{"x":555,"y":135},"lobby_r":{"x":1185,"y":135},"car1_l":{"x":825,"y":735},"car1_r":{"x":915,"y":735},"room1_l":{"x":705,"y":735},"room1_r":{"x":1035,"y":735},"car2_l":{"x":825,"y":1335},"car2_r":{"x":915,"y":1335},"room2_l":{"x":705,"y":1335},"room2_r":{"x":1035,"y":1335},"car3_l":{"x":825,"y":1935},"car3_r":{"x":915,"y":1935},"room3_l":{"x":705,"y":1935},"room3_r":{"x":1035,"y":1935},"car4_l":{"x":825,"y":2535},"car4_r":{"x":915,"y":2535},"room4_l":{"x":705,"y":2535},"room4_r":{"x":1035,"y":2535},"car5_l":{"x":825,"y":3135},"car5_r":{"x":915,"y":3135},"room5_l":{"x":705,"y":3135},"room5_r":{"x":1035,"y":3135},"car0_l":{"x":825,"y":135},"car0_r":{"x":915,"y":135},"roof":{"x":870.0,"y":3735}},"variants":3,"seed":1313};
// @layout-end

const G = LAYOUT.groups, Z = LAYOUT.zones, SP = LAYOUT.spawns;
const COUNTDOWN_S = 5, ESCAPE_COUNT_S = 5, WON_S = 25, SUPERVISOR_MS = 200;
const NAMES = ["", "POWER", "BLIND BRIDGE", "COLOUR CODE", "COUNTERWEIGHT", "FLOOR 13"];
const SND = {
    beep: "sounds/beep.ogg", go: "sounds/ding.ogg", hum: "sounds/lift_hum.ogg", ding: "sounds/ding.ogg",
    buzz: "sounds/buzz.ogg", ok: "sounds/success.ogg", click: "sounds/click.ogg", heart: "sounds/heartbeat.ogg",
    doorOpen: { gd: "door01" }, doorClose: { gd: "door02" }, win: { gd: "achievement_01" }, danger: { gd: "dangerLoop" },
    join: { gd: "playSound_01" },
};

const now = () => gdmp.time.now();
let phase = "lobby", floor = 0, count = 0, deadline = 0, startedAt = 0, floorStartedAt = 0;
const ready = new Set();
let sides = { l: 0, r: 0 };
let st = {};              // the current floor's puzzle state (published as "puzzle")
let doorsOpen = false, solved = false, splits = [];
const inZone = new Map();  // zone id -> Set of player ids (kept from gdmp.zones)

for (const [id, z] of Object.entries(Z)) {
    gdmp.zones.add({ id, x: z.x, y: z.y, width: z.width, height: z.height });
    inZone.set(id, new Set());
}

const others = id => (id === sides.l ? sides.r : sides.l);
const sideOf = id => (id === sides.l ? "l" : id === sides.r ? "r" : "");
const nameOf = id => { const p = gdmp.players.get(id); return p ? p.name : "?"; };
const players = () => gdmp.players.list().filter(p => p.connected !== false && p.inLevel);
function feed(e) { gdmp.net.broadcast("feed", e); }
function spawnAll(g) { if (g) gdmp.level.spawn(g); }
function setPhase(p) { phase = p; gdmp.state.set("phase", p); gdmp.log(`ELEVATOR phase ${p} (floor ${floor})`); }
function publish() {
    gdmp.state.set("floor", floor);
    gdmp.state.set("sides", sides);
    gdmp.state.set("doors", doorsOpen);
    gdmp.state.set("puzzle", st);
    gdmp.state.set("solved", solved);
    gdmp.state.set("ready", [...ready]);
}
function put(id, spot) { if (id && spot) gdmp.players.teleport(id, spot.x, spot.y); }

// ---------------------------------------------------------------- the lobby
gdmp.net.onMessage(m => {
    if (m.channel === "ready") {
        if (!ready.has(m.from)) {
            ready.add(m.from);
            gdmp.log(`ELEVATOR ${nameOf(m.from)} is ready`);
            feed({ k: "ready", a: m.from, an: nameOf(m.from) });
            publish();
        }
    }
});
gdmp.players.onSpawn(p => {
    gdmp.log(`ELEVATOR ${p.name} is in the level (phase ${phase})`);
    gdmp.audio.play(SND.join, { volume: 0.4 });
    if (phase === "lobby" || phase === "countdown") {
        const lobby = players().length <= 1 ? SP.lobby_l : SP.lobby_r;
        gdmp.time.after(80, () => put(p.id, lobby));
    }
    publish();
});
gdmp.players.onLeave(p => {
    ready.delete(p.id);
    feed({ k: "left", an: p.name });
    gdmp.log(`ELEVATOR ${p.name} left (phase ${phase})`);
    if (phase !== "lobby") toLobby(`${p.name} left`);
    publish();
});

let lobbyPauseUntil = 0;
function toLobby(why) {
    lobbyPauseUntil = now() + 8000;          // a breath before the next run
    gdmp.audio.stop();
    floor = 0; doorsOpen = false; solved = false; st = {}; sides = { l: 0, r: 0 }; splits = [];
    setPhase("lobby");
    gdmp.state.set("count", 0);
    for (const p of players()) {
        gdmp.players.freeze(p.id, false);
        gdmp.players.respawn(p.id);                       // GD's restart: a fresh level (the car back at the bottom)
    }
    gdmp.time.after(300, () => players().forEach((p, i) => put(p.id, i ? SP.lobby_r : SP.lobby_l)));
    gdmp.log(`ELEVATOR back to the lobby (${why})`);
    publish();
}

// ---------------------------------------------------------------- rides and floors
function startGame() {
    const ps = players().sort((a, b) => a.id - b.id);
    sides = { l: ps[0].id, r: ps[1].id };
    gdmp.log(`ELEVATOR sides: left ${nameOf(sides.l)} (${sides.l}), right ${nameOf(sides.r)} (${sides.r})`);
    startedAt = now();
    feed({ k: "start", l: sides.l, r: sides.r, ln: nameOf(sides.l), rn: nameOf(sides.r) });
    put(sides.l, SP.car0_l);
    put(sides.r, SP.car0_r);
    ride(1);
}
function ride(k) {
    floor = k;
    doorsOpen = false; solved = false; st = {};
    setPhase("ride");
    publish();
    gdmp.time.after(300, () => {
        spawnAll(G.ride_shake);
        spawnAll(G.car_up[k]);
        gdmp.audio.play(SND.hum, { volume: 0.7, loop: true, id: "hum" });
    });
    deadline = now() + LAYOUT.ride * 1000 + 600;
}
function arrive() {
    gdmp.audio.stop("hum");
    gdmp.audio.play(SND.ding, { volume: 0.9 });
    spawnAll(G.arrive_shake);
    floorStartedAt = now();
    if (floor === 5) { startEscape(true); return; }
    setupFloor(floor);                       // the puzzle exists from the moment the car stops
    setPhase("floor");
    publish();
    gdmp.time.after(700, () => {
        spawnAll(G.doors_open[floor]);
        gdmp.audio.play(SND.doorOpen, { volume: 0.8 });
        doorsOpen = true;
        publish();
    });
    feed({ k: "floor", n: floor, name: NAMES[floor] });
}
function setupFloor(k) {
    st = { k };
    if (k === 1) st.on = { l: false, r: false }, st.both = 0;
    if (k === 2) {
        st.v = { l: Math.floor(Math.random() * LAYOUT.variants), r: Math.floor(Math.random() * LAYOUT.variants) };
        st.done = { l: false, r: false };
        spawnAll(G.choose_l[st.v.l]);
        spawnAll(G.choose_r[st.v.r]);
    }
    if (k === 3) {
        const code = () => [0, 1, 2, 3].map(() => Math.floor(Math.random() * 4));
        st.code = { l: code(), r: code() };              // the code each side must STEP
        st.at = { l: 0, r: 0 };
        st.done = { l: false, r: false };
        st.nextShow = now() + 1500;
        // for the autotest (and the curious): where each code's tiles are, in stepping order
        for (const sd of ["l", "r"]) {
            const xs = st.code[sd].map(i => { const z = Z[`tile3_${sd}${i}`]; return Math.round(z.x + z.width / 2); });
            gdmp.log(`ELEVATOR code ${sd}: ${xs.join(" ")} y ${Math.round(Z[`tile3_${sd}0`].y + 15)}`);
        }
    }
    if (k === 4) {
        st.lift = { l: false, r: false };                 // is that side's lift up
        st.lever = { l: false, r: false };
    }
}
function solve() {
    if (solved) return;
    solved = true;
    splits.push({ floor, s: Math.round((now() - floorStartedAt) / 100) / 10 });
    gdmp.audio.play(SND.ok, { volume: 0.9 });
    feed({ k: "solved", n: floor, name: NAMES[floor] });
    gdmp.log(`ELEVATOR floor ${floor} solved in ${((now() - floorStartedAt) / 1000).toFixed(1)} s`);
    publish();
}

// ---------------------------------------------------------------- floor 13: the escape
function startEscape(first) {
    setPhase("escape");
    st = { k: 5, rising: false };
    if (first) {
        gdmp.time.after(700, () => { spawnAll(G.doors_open[5]); doorsOpen = true; publish(); });
        feed({ k: "floor", n: 13, name: NAMES[5] });
        spawnAll(G.song[5]);
    }
    count = ESCAPE_COUNT_S;
    deadline = now() + 1000;
    gdmp.state.set("count", count);
    publish();
}
function restartEscape(why) {
    if (st.restarting) return;
    st.restarting = true;
    gdmp.log(`ELEVATOR the climb restarts (${why})`);
    feed({ k: "restart", why });
    gdmp.audio.stop("heart");
    for (const p of players()) gdmp.players.respawn(p.id);   // GD's restart for both: the spikes back down everywhere
    gdmp.time.after(400, () => {
        put(sides.l, SP.room5_l);
        put(sides.r, SP.room5_r);
        startEscape(false);
        st.restarting = false;
    });
}

// ---------------------------------------------------------------- the puzzles: zones
gdmp.zones.onEnter(e => {
    const id = e.playerId, s = sideOf(id);
    if (inZone.has(e.zone)) inZone.get(e.zone).add(id);
    if (!s || phase !== "floor" || solved) return;
    const z = e.zone;
    if (floor === 1 && z === `plate1_${s}`) { st.on[s] = true; spawnAll(G[`plate1_${s}_lit`]); gdmp.audio.play(SND.click, { volume: 0.8 }, id); publish(); }
    if (floor === 2 && z === `goal2_${s}` && !st.done[s]) {
        st.done[s] = true;
        gdmp.audio.play(SND.ok, { volume: 0.6 }, id);
        feed({ k: "crossed", a: id, an: nameOf(id) });
        if (st.done.l && st.done.r) solve(); else publish();
    }
    if (floor === 3 && z.startsWith(`tile3_${s}`) && !st.done[s]) {
        const i = Number(z.slice(-1));
        spawnAll(G[`press_${s}`][i]);
        if (st.code[s][st.at[s]] === i) {
            st.at[s] += 1;
            gdmp.audio.play(SND.click, { volume: 0.9, speed: 1 + 0.15 * st.at[s] }, id);
            if (st.at[s] >= 4) {
                st.done[s] = true;
                gdmp.audio.play(SND.ok, { volume: 0.7 }, id);
                feed({ k: "code", a: id, an: nameOf(id) });
                if (st.done.l && st.done.r) solve();
            }
        } else {
            st.at[s] = 0;
            gdmp.audio.play(SND.buzz, { volume: 0.8 }, id);
            gdmp.level.spawn(G.wrong, id);
            feed({ k: "wrong", a: id, an: nameOf(id) });
            st.nextShow = now() + 800;
        }
        publish();
    }
    if (floor === 4) {
        const partner = s === "l" ? "r" : "l";
        if (z === `plate4_${s}` && !st.lift[partner]) {         // my plate lifts my PARTNER's lift
            st.lift[partner] = true;
            spawnAll(G[`lift_${partner}_up`]);
            gdmp.log(`ELEVATOR lift ${partner} up`);
            gdmp.audio.play(SND.click, { volume: 0.8 });
            publish();
        }
        if (z === `lever4_${s}` && !st.lever[s]) {
            st.lever[s] = true;
            spawnAll(G[`lever_${s}_lit`]);
            gdmp.audio.play(SND.ok, { volume: 0.7 }, id);
            feed({ k: "lever", a: id, an: nameOf(id) });
            if (st.lever.l && st.lever.r) solve(); else publish();
        }
    }
});
gdmp.zones.onLeave(e => {
    const id = e.playerId, s = sideOf(id);
    if (inZone.has(e.zone)) inZone.get(e.zone).delete(id);
    if (!s || phase !== "floor" || solved) return;
    if (floor === 1 && e.zone === `plate1_${s}`) { st.on[s] = false; st.both = 0; publish(); }
    if (floor === 4 && e.zone === `plate4_${s}`) {
        const partner = s === "l" ? "r" : "l";
        if (st.lift[partner]) { st.lift[partner] = false; spawnAll(G[`lift_${partner}_down`]); gdmp.log(`ELEVATOR lift ${partner} down`); publish(); }
    }
});
const isIn = (zone, id) => inZone.has(zone) && inZone.get(zone).has(id);

// ---------------------------------------------------------------- deaths
gdmp.players.onDeath(p => {
    gdmp.log(`ELEVATOR ${p.name} died (phase ${phase}, floor ${floor})`);
    if (phase === "escape" && st.rising) restartEscape(`${p.name} was caught`);
    else if (phase === "floor") feed({ k: "died", a: p.id, an: p.name });
});
gdmp.players.onRespawn(p => {
    const s = sideOf(p.id);
    let spot = SP.lobby_l;
    if (phase === "lobby" || phase === "countdown") spot = p.id === sides.r ? SP.lobby_r : SP.lobby_l;
    else if (phase === "ride") spot = s === "r" ? SP[`car${floor - 1}_r`] || SP.car0_r : SP[`car${floor - 1}_l`] || SP.car0_l;
    else if (phase === "floor" || phase === "closing" || phase === "escape") spot = SP[`room${floor}_${s || "l"}`];
    else if (phase === "won") spot = SP.roof;
    gdmp.time.after(150, () => put(p.id, spot));
});

// ---------------------------------------------------------------- touch: the exit needs you TOGETHER
gdmp.players.setTouchDistance(40);
gdmp.players.onTouch(e => { if (phase === "escape") checkExit(); });

function checkExit() {
    if (phase !== "escape" || !sides.l || !sides.r) return;
    if (!isIn("exit", sides.l) || !isIn("exit", sides.r)) return;
    if (!gdmp.players.touching(sides.l).includes(sides.r)) return;
    win();
}
function win() {
    setPhase("won");
    gdmp.audio.stop();
    spawnAll(G.win);
    spawnAll(G.song[6]);
    gdmp.audio.play(SND.win, { volume: 1.0 });
    const total = (now() - startedAt) / 1000;
    splits.push({ floor: 13, s: Math.round((now() - floorStartedAt) / 100) / 10 });
    gdmp.state.set("result", { total: Math.round(total * 10) / 10, splits });
    feed({ k: "won", t: total.toFixed(1) });
    gdmp.log(`ELEVATOR ESCAPED in ${total.toFixed(1)} s`);
    deadline = now() + WON_S * 1000;
    for (const p of players()) gdmp.players.freeze(p.id, true);
}

// ---------------------------------------------------------------- the supervisor
gdmp.time.every(SUPERVISOR_MS, () => {
    const t = now();
    const ps = players();
    if (phase === "lobby") {
        const allReady = ps.length === 2 && ps.every(p => ready.has(p.id)) && t >= lobbyPauseUntil;
        if (allReady) { setPhase("countdown"); count = COUNTDOWN_S; deadline = t + 1000; gdmp.state.set("count", count); gdmp.audio.play(SND.beep, { volume: 0.8 }); }
        return;
    }
    if (ps.length < 2) { toLobby("a player is missing"); return; }
    if (phase === "countdown") {
        if (!ps.every(p => ready.has(p.id))) { setPhase("lobby"); gdmp.state.set("count", 0); return; }
        if (t >= deadline) {
            count -= 1;
            gdmp.state.set("count", count);
            deadline = t + 1000;
            if (count <= 0) { gdmp.audio.play(SND.go, { volume: 0.9 }); startGame(); }
            else gdmp.audio.play(SND.beep, { volume: 0.8 });
        }
        return;
    }
    if (phase === "ride") { if (t >= deadline) arrive(); return; }
    if (phase === "floor") {
        // the wrong side: back to the car
        for (const p of ps) {
            const s = sideOf(p.id), wrong = s === "l" ? `right${floor}` : `left${floor}`;
            if (s && isIn(wrong, p.id)) {
                put(p.id, SP[`car${floor}_${s}`]);
                gdmp.net.send(p.id, "toast", { text: s === "l" ? "YOUR SIDE IS THE LEFT ONE" : "YOUR SIDE IS THE RIGHT ONE" });
            }
        }
        if (!solved && st.k === floor) {
            if (floor === 1) {
                if (st.on.l && st.on.r && isIn("plate1_l", sides.l) && isIn("plate1_r", sides.r)) {
                    st.both += SUPERVISOR_MS;
                    if (st.both >= 1500) { spawnAll(G.power_on); solve(); }
                } else st.both = 0;
            }
            if (floor === 3 && t >= st.nextShow) {   // the codes flash on the PARTNER's wall, again and again
                for (const s of ["l", "r"]) {
                    if (st.done[s]) continue;
                    const wall = s === "l" ? "r" : "l";
                    st.code[s].forEach((c, i) => gdmp.time.after(650 * i, () => spawnAll(G[`flash_${wall}`][c])));
                }
                st.nextShow = t + 650 * 4 + 2600;
            }
        } else if (isIn(`car${floor}`, sides.l) && isIn(`car${floor}`, sides.r)) {
            // both back in the car: the doors close, up we go
            solved = false;
            spawnAll(G.doors_close[floor]);
            gdmp.audio.play(SND.doorClose, { volume: 0.8 });
            doorsOpen = false;
            phase = "closing";
            const next = floor + 1;
            deadline = t + 1e9;
            gdmp.time.after(1000, () => ride(next));
        }
        return;
    }
    if (phase === "escape") {
        if (!st.rising && !st.restarting && t >= deadline) {
            count -= 1;
            gdmp.state.set("count", count);
            deadline = t + 1000;
            if (count <= 0) {
                st.rising = true;
                spawnAll(G.rise5);
                gdmp.audio.play(SND.heart, { volume: 0.9, loop: true, id: "heart" });
                gdmp.audio.play(SND.danger, { volume: 0.45, loop: true, id: "heart" });
                feed({ k: "climb" });
                publish();
            } else gdmp.audio.play(SND.beep, { volume: 0.8 });
        }
        // fell back down the shaft (below floor 13): the climb restarts
        if (st.rising) for (const p of ps) if (p.position && p.position.y < SP.room5_l.y - 400) restartEscape(`${p.name} fell`);
        checkExit();
        return;
    }
    if (phase === "won" && t >= deadline) toLobby("the escape is over");
});

setPhase("lobby");
gdmp.state.set("count", 0);
gdmp.state.set("result", null);
publish();
gdmp.log("ELEVATOR server ready: " + Object.keys(Z).length + " zones");
