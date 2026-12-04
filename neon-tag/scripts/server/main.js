// NEON TAG -- the SERVER: it runs the game; every player's client shows it (scripts/client/main.js).
//
//   waiting   -> fewer than 2 players: everyone roams freely
//   countdown -> everyone placed on spawn points far apart and frozen, one player is IT; 5 s
//   playing   -> 90 s. IT passes on by TOUCHING someone (gdmp.players.onTouch). The new IT is stunned for a moment and
//                cannot tag the one who tagged them straight back. The least time spent as IT wins the round.
//   results   -> 8 s of standings, then the next round
//
// Everything a player sees comes from here: gdmp.state (phase, round, the deadline, who is IT, the board), "feed"
// messages (the kill-feed lines), sounds for exactly the players concerned (gdmp.audio), GD effects in their own
// level (gdmp.level.spawn: the red flash + shake, the IT tint) and the IT's red name (gdmp.nametags.setColor).
// A death (spikes, saws) respawns you at your last checkpoint, or at a spawn point far from IT.
//
// Self-healing like the race: ONE supervisor (250 ms) drives every transition from deadlines; each step may repeat.

// @layout-begin (written by tools/levelart/make_tag.py -- do not edit by hand)
const LAYOUT = {"cols":9,"rows":5,"cellW":12,"cellH":5,"block":30,"width":3240,"height":750,"x0":-30,"spawns":[{"x":45,"y":105,"cell":[0,0]},{"x":45,"y":255,"cell":[0,1]},{"x":45,"y":405,"cell":[0,2]},{"x":45,"y":555,"cell":[0,3]},{"x":45,"y":705,"cell":[0,4]},{"x":405,"y":105,"cell":[1,0]},{"x":405,"y":255,"cell":[1,1]},{"x":405,"y":405,"cell":[1,2]},{"x":405,"y":555,"cell":[1,3]},{"x":405,"y":705,"cell":[1,4]},{"x":765,"y":105,"cell":[2,0]},{"x":765,"y":255,"cell":[2,1]},{"x":765,"y":405,"cell":[2,2]},{"x":765,"y":555,"cell":[2,3]},{"x":765,"y":705,"cell":[2,4]},{"x":1125,"y":105,"cell":[3,0]},{"x":1125,"y":255,"cell":[3,1]},{"x":1125,"y":405,"cell":[3,2]},{"x":1125,"y":555,"cell":[3,3]},{"x":1125,"y":705,"cell":[3,4]},{"x":1485,"y":105,"cell":[4,0]},{"x":1485,"y":255,"cell":[4,1]},{"x":1485,"y":405,"cell":[4,2]},{"x":1485,"y":555,"cell":[4,3]},{"x":1485,"y":705,"cell":[4,4]},{"x":1845,"y":105,"cell":[5,0]},{"x":1845,"y":255,"cell":[5,1]},{"x":1845,"y":405,"cell":[5,2]},{"x":1845,"y":555,"cell":[5,3]},{"x":1845,"y":705,"cell":[5,4]},{"x":2205,"y":105,"cell":[6,0]},{"x":2205,"y":255,"cell":[6,1]},{"x":2205,"y":405,"cell":[6,2]},{"x":2205,"y":555,"cell":[6,3]},{"x":2205,"y":705,"cell":[6,4]},{"x":2565,"y":105,"cell":[7,0]},{"x":2565,"y":255,"cell":[7,1]},{"x":2565,"y":405,"cell":[7,2]},{"x":2565,"y":555,"cell":[7,3]},{"x":2565,"y":705,"cell":[7,4]},{"x":2925,"y":105,"cell":[8,0]},{"x":2925,"y":255,"cell":[8,1]},{"x":2925,"y":405,"cell":[8,2]},{"x":2925,"y":555,"cell":[8,3]},{"x":2925,"y":705,"cell":[8,4]}],"checkpoints":[{"id":"cp1","x":285,"y":105,"w":60,"h":90},{"id":"cp2","x":3165,"y":105,"w":60,"h":90},{"id":"cp3","x":285,"y":705,"w":60,"h":90},{"id":"cp4","x":3165,"y":705,"w":60,"h":90},{"id":"cp5","x":1725,"y":405,"w":60,"h":90}],"saws":[{"x":885,"y":645},{"x":885,"y":795},{"x":1605,"y":345},{"x":1965,"y":795},{"x":2325,"y":795}],"fx":{"tagged":100,"you_are_it":101,"it_tint_on":102,"it_tint_off":103},"seed":9020,"song":10006555};
// @layout-end

const ROUND_S = 90, COUNTDOWN_S = 5, RESULTS_S = 8, MIN_PLAYERS = 2, SUPERVISOR_MS = 250;
const STUN_MS = 1200, NO_TAG_BACK_MS = 2000, TOUCH = 34;
const IT_COLOR = "#ffd400";
const SND = {
    tag: "sounds/tag_hit.ogg", tagged: "sounds/tagged.ogg", go: "sounds/go.ogg", beep: "sounds/beep.ogg",
    end: "sounds/round_end.ogg", win: { gd: "achievement_01" }, checkpoint: { gd: "crystal01" }, join: { gd: "playSound_01" },
};

let phase = "waiting", round = 0, it = 0, lastIt = 0;
let deadline = 0, itSince = 0, graceUntil = 0;
let stunnedUntil = new Map();        // id -> ms
let noTagBack = new Map();           // "a>b" -> until ms (b may not tag a until then)
const board = new Map();             // id -> { name, itMs, tags, wins, rounds }
const respawnAt = new Map();         // id -> {x, y} (the last checkpoint)
let shownCountdown = -1;

const now = () => gdmp.time.now();
const inLevel = () => gdmp.players.list().filter(p => p.inLevel && p.connected !== false);
const nameOf = id => { const p = gdmp.players.get(id); return p ? p.name : (board.get(id) || {}).name || "?"; };

gdmp.players.setTouchDistance(TOUCH);
for (const cp of LAYOUT.checkpoints) gdmp.zones.add({ id: cp.id, x: cp.x - cp.w / 2, y: cp.y - cp.h / 2, width: cp.w, height: cp.h });

function setPhase(p) {
    phase = p;
    gdmp.state.set("phase", p);
    gdmp.log(`TAG phase ${p} (round ${round})`);
}
function feed(entry) { gdmp.net.broadcast("feed", entry); }
function entry(id) {
    if (!board.has(id)) board.set(id, { name: nameOf(id), itMs: 0, tags: 0, wins: 0, rounds: 0 });
    return board.get(id);
}
function itMsLive(id) { const e = entry(id); return e.itMs + (id === it && phase === "playing" ? now() - itSince : 0); }
function publishBoard() {
    const rows = [...board.entries()].filter(([id]) => gdmp.players.get(id))
        .map(([id, e]) => ({ id, name: e.name, it: Math.round(itMsLive(id) / 100) / 10, tags: e.tags, wins: e.wins }))
        .sort((a, b) => b.wins - a.wins || a.it - b.it || b.tags - a.tags);
    gdmp.state.set("board", rows.slice(0, 10));
}

// ---- spawn points far apart
function dist2(a, b) { const dx = a.x - b.x, dy = a.y - b.y; return dx * dx + dy * dy; }
function pickSpread(n) {
    const pts = LAYOUT.spawns.slice();
    if (!pts.length) return [];
    const out = [pts[Math.floor(Math.random() * pts.length)]];
    while (out.length < n && out.length < pts.length) {
        let best = null, bestD = -1;
        for (const p of pts) {
            if (out.includes(p)) continue;
            const d = Math.min(...out.map(o => dist2(o, p)));
            if (d > bestD) { bestD = d; best = p; }
        }
        out.push(best);
    }
    return out;
}
function farFromIt() {
    const itp = it ? gdmp.players.get(it) : null;
    if (!itp || !itp.position || !LAYOUT.spawns.length) return LAYOUT.spawns[Math.floor(Math.random() * LAYOUT.spawns.length)];
    const sorted = LAYOUT.spawns.slice().sort((a, b) => dist2(b, itp.position) - dist2(a, itp.position));
    return sorted[Math.floor(Math.random() * Math.min(6, sorted.length))];
}

// ---- IT
function makeIt(id, why) {
    const prev = it;
    if (prev && phase === "playing") entry(prev).itMs += now() - itSince;
    it = id;
    itSince = now();
    gdmp.state.set("it", id);
    if (prev && prev !== id) gdmp.nametags.setColor(prev, null);
    if (id) gdmp.nametags.setColor(id, IT_COLOR);
    if (gdmp.players.setOutline) {                       // v4 (API 91): a yellow ring around the tagger
        if (prev && prev !== id) gdmp.players.setOutline(prev, null);
        if (id) gdmp.players.setOutline(id, IT_COLOR);
    }
    gdmp.log(`TAG ${id ? nameOf(id) : "nobody"} is IT (${why})`);
}

// ---- round flow
function startCountdown() {
    round += 1;
    const ps = inLevel();
    const spots = pickSpread(ps.length);
    ps.forEach((p, i) => {
        const s = spots[i % spots.length];
        if (s) gdmp.players.teleport(p.id, s.x, s.y);
        gdmp.players.freeze(p.id, true);
        entry(p.id).itMs = 0;
        entry(p.id).rounds += 1;
    });
    stunnedUntil.clear();
    noTagBack.clear();
    const choices = ps.filter(p => p.id !== lastIt);
    const pick = (choices.length ? choices : ps)[Math.floor(Math.random() * (choices.length || ps.length))];
    makeIt(pick ? pick.id : 0, "picked for round " + round);
    deadline = now() + COUNTDOWN_S * 1000;
    gdmp.state.set("round", round);
    shownCountdown = -1;
    setPhase("countdown");
    feed({ k: "round", n: round, it, itn: nameOf(it) });
    publishBoard();
}
function startPlaying() {
    for (const p of inLevel()) gdmp.players.freeze(p.id, false);
    itSince = now();
    deadline = now() + ROUND_S * 1000;
    setPhase("playing");
    gdmp.audio.play(SND.go, { volume: 0.9 });
}
function endRound(why) {
    if (it) entry(it).itMs += now() - itSince;
    itSince = now();
    const ps = inLevel().map(p => ({ id: p.id, name: p.name, itMs: entry(p.id).itMs, tags: entry(p.id).tags }));
    ps.sort((a, b) => a.itMs - b.itMs || b.tags - a.tags);
    const winner = ps[0];
    if (winner) entry(winner.id).wins += 1;
    lastIt = it;
    makeIt(0, "round over");
    gdmp.state.set("results", ps.slice(0, 10).map(p => ({ id: p.id, name: p.name, it: Math.round(p.itMs / 100) / 10, tags: p.tags })));
    deadline = now() + RESULTS_S * 1000;
    setPhase("results");
    gdmp.log(`TAG round ${round} over (${why}): ${ps.map(p => `${p.name} ${(p.itMs / 1000).toFixed(1)}s`).join(", ")}`);
    if (winner) {
        feed({ k: "win", a: winner.id, an: winner.name, s: (winner.itMs / 1000).toFixed(1) });
        gdmp.audio.play(SND.win, { volume: 0.9 }, winner.id);
    }
    gdmp.audio.play(SND.end, { volume: 0.8 });
    publishBoard();
}
function backToWaiting(why) {
    if (it) makeIt(0, why);
    for (const p of inLevel()) gdmp.players.freeze(p.id, false);
    setPhase("waiting");
}

// ---- the tag itself
gdmp.players.onTouch(e => {
    if (phase !== "playing" || !it || (e.a !== it && e.b !== it)) return;
    const tagger = it, victim = e.a === it ? e.b : e.a;
    const t = now();
    if ((stunnedUntil.get(tagger) || 0) > t) return;                       // a stunned IT cannot tag yet
    if ((noTagBack.get(`${victim}>${tagger}`) || 0) > t) return;           // no tag-backs
    entry(tagger).tags += 1;
    makeIt(victim, `tagged by ${nameOf(tagger)}`);
    stunnedUntil.set(victim, t + STUN_MS);
    noTagBack.set(`${tagger}>${victim}`, t + NO_TAG_BACK_MS);
    gdmp.players.freeze(victim, true);
    gdmp.time.after(STUN_MS, () => { if (phase === "playing") gdmp.players.freeze(victim, false); });
    // both hear it; the tagged one also gets GD's own red flash + shake in their level
    gdmp.audio.play(SND.tag, { volume: 1.0 }, tagger);
    gdmp.audio.play(SND.tagged, { volume: 1.0 }, victim);
    if (LAYOUT.fx.tagged) gdmp.level.spawn(LAYOUT.fx.tagged, victim);
    // everyone near hears a thud where it happened
    const vp = gdmp.players.get(victim);
    if (vp && vp.position) gdmp.audio.play(SND.tag, { volume: 0.6, at: { x: vp.position.x, y: vp.position.y }, range: 700 });
    feed({ k: "tag", a: tagger, an: nameOf(tagger), b: victim, bn: nameOf(victim) });
    publishBoard();
});

// ---- checkpoints, deaths, joins, leaves
gdmp.zones.onEnter(e => {
    const cp = LAYOUT.checkpoints.find(c => c.id === e.zone);
    if (!cp || !e.player) return;
    const prev = respawnAt.get(e.playerId);
    if (prev && prev.id === cp.id) return;
    respawnAt.set(e.playerId, { id: cp.id, x: cp.x, y: cp.y });
    gdmp.audio.play(SND.checkpoint, { volume: 0.7 }, e.playerId);
    gdmp.net.send(e.playerId, "checkpoint", { id: cp.id });
});
gdmp.players.onDeath(p => {
    gdmp.log(`TAG ${p.name} died`);
    if (phase === "playing") feed({ k: "died", a: p.id, an: p.name });
});
gdmp.players.onRespawn(p => {
    // GD put them back at the level start: send them to their checkpoint, or somewhere far from IT
    const spot = respawnAt.get(p.id) || farFromIt();
    if (spot) gdmp.time.after(60, () => gdmp.players.teleport(p.id, spot.x, spot.y));
    if (phase === "countdown") gdmp.time.after(120, () => gdmp.players.freeze(p.id, true));
});
gdmp.players.onSpawn(p => {
    entry(p.id).name = p.name;
    gdmp.log(`TAG ${p.name} is in the level (phase ${phase})`);
    const spot = farFromIt();
    if (spot) gdmp.time.after(80, () => gdmp.players.teleport(p.id, spot.x, spot.y));
    if (phase === "countdown") gdmp.time.after(150, () => gdmp.players.freeze(p.id, true));
    feed({ k: "join", a: p.id, an: p.name });
    gdmp.audio.play(SND.join, { volume: 0.5 });
    if (it) gdmp.nametags.setColor(it, IT_COLOR);            // the newcomer is told who is IT
    publishBoard();
});
gdmp.players.onLeave(p => {
    feed({ k: "leave", a: p.id, an: p.name });
    board.delete(p.id);
    respawnAt.delete(p.id);
    if (p.id === it && phase === "playing") {
        const rest = inLevel().filter(q => q.id !== p.id);
        const next = rest[Math.floor(Math.random() * rest.length)];
        makeIt(next ? next.id : 0, `${p.name} left`);
        if (next) feed({ k: "newit", a: next.id, an: next.name });
    }
    publishBoard();
});

// ---- the supervisor
gdmp.time.every(SUPERVISOR_MS, () => {
    const n = inLevel().length;
    const t = now();
    if (phase === "waiting") {
        gdmp.state.set("need", Math.max(0, MIN_PLAYERS - n));
        if (n >= MIN_PLAYERS) {
            if (!graceUntil) graceUntil = t + 2500;
            if (t >= graceUntil) { graceUntil = 0; startCountdown(); }
        } else graceUntil = 0;
        return;
    }
    if (n < MIN_PLAYERS) { backToWaiting("not enough players"); return; }
    if (phase === "countdown") {
        const left = Math.ceil((deadline - t) / 1000);
        if (left !== shownCountdown && left > 0) { shownCountdown = left; gdmp.audio.play(SND.beep, { volume: 0.7 }); }
        if (t >= deadline) startPlaying();
        return;
    }
    if (phase === "playing") {
        if (!it || !gdmp.players.get(it)) {
            const ps = inLevel();
            const next = ps[Math.floor(Math.random() * ps.length)];
            if (next) makeIt(next.id, "nobody was IT");
        }
        if (t >= deadline) endRound("time");
        return;
    }
    if (phase === "results" && t >= deadline) startCountdown();
});
let shownLeft = null;
gdmp.time.every(1000, () => { if (phase === "playing") publishBoard(); });
gdmp.time.every(200, () => {   // seconds left, for the clients' timers (each host has its own clock: never a deadline)
    const left = phase === "waiting" ? null : Math.max(0, Math.ceil((deadline - now()) / 1000));
    if (left !== shownLeft) { shownLeft = left; gdmp.state.set("left", left); }
});

gdmp.state.set("phase", phase);
gdmp.state.set("round", 0);
gdmp.state.set("it", 0);
gdmp.state.set("board", []);
gdmp.log("TAG server ready: " + LAYOUT.spawns.length + " spawn points, " + LAYOUT.checkpoints.length + " checkpoints");
