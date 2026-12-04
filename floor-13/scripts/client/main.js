// FLOOR 13 -- the CLIENT: this player's screen, and this player's level kept in step with the server.
//   * the lobby: both players' REAL icons, GD's own check mark when their game is ready, the 5-4-3-2-1
//   * the floor HUD: floor + name, YOUR side, YOUR objective, what your partner is doing; the run's time
//   * the feed (fading lines), toasts ("your side is the left one"), the escape's countdown, the win screen
//   * after a death GD has reset this level: the car, the doors, the bridge's stones, the lifts and the music are put
//     back from the server's state (gdmp.level.spawn in THIS level only)

// @layout-begin (written by tools/levelart/make_elevator.py -- do not edit by hand)
const LAYOUT = {"floors":5,"floorH":600,"ride":6.0,"groups":{"car":1,"door_l":{"1":11,"2":12,"3":13,"4":14,"5":15},"door_r":{"1":21,"2":22,"3":23,"4":24,"5":25},"car_up":{"1":101,"2":102,"3":103,"4":104,"5":105},"car_snap":{"1":111,"2":112,"3":113,"4":114,"5":115},"doors_open":{"1":121,"2":122,"3":123,"4":124,"5":125},"doors_close":{"1":131,"2":132,"3":133,"4":134,"5":135},"doors_snap":{"1":141,"2":142,"3":143,"4":144,"5":145},"song":{"1":151,"2":152,"3":153,"4":154,"5":155,"6":156},"ride_shake":160,"arrive_shake":161,"plate1_l":200,"plate1_r":201,"plate1_l_lit":202,"plate1_r_lit":203,"power_on":204,"stones_l":[210,211,212],"stones_r":[213,214,215],"map_of_r":[216,217,218],"map_of_l":[219,220,221],"choose_l":[230,231,232],"choose_r":[233,234,235],"bridge_lit":236,"lamp_l":[240,241,242,243],"lamp_r":[244,245,246,247],"tile_l":[248,249,250,251],"tile_r":[252,253,254,255],"flash_l":[260,261,262,263],"flash_r":[264,265,266,267],"press_l":[268,269,270,271],"press_r":[272,273,274,275],"wrong":276,"lift_l":280,"lift_r":281,"lift_l_up":282,"lift_l_down":283,"lift_r_up":284,"lift_r_down":285,"lift_l_snap":286,"lift_r_snap":287,"lever_l":288,"lever_r":289,"lever_l_lit":290,"lever_r_lit":291,"spikes5":292,"band5":293,"rise5":294,"exit_lit":295,"win":296,"shaft_spikes":297},"zones":{"plate1_l":{"x":90,"y":720,"width":90,"height":90},"plate1_r":{"x":1560,"y":720,"width":90,"height":90},"goal2_l":{"x":90,"y":1320,"width":60,"height":120},"goal2_r":{"x":1590,"y":1320,"width":60,"height":120},"pit2_l":{"x":180,"y":1320,"width":450,"height":30},"pit2_r":{"x":1110,"y":1320,"width":450,"height":30},"tile3_l0":{"x":150,"y":1920,"width":60,"height":60},"tile3_r0":{"x":1560,"y":1920,"width":60,"height":60},"tile3_l1":{"x":270,"y":1920,"width":60,"height":60},"tile3_r1":{"x":1440,"y":1920,"width":60,"height":60},"tile3_l2":{"x":390,"y":1920,"width":60,"height":60},"tile3_r2":{"x":1320,"y":1920,"width":60,"height":60},"tile3_l3":{"x":510,"y":1920,"width":60,"height":60},"tile3_r3":{"x":1200,"y":1920,"width":60,"height":60},"plate4_l":{"x":630,"y":2520,"width":90,"height":90},"lever4_l":{"x":120,"y":2670,"width":90,"height":90},"plate4_r":{"x":1020,"y":2520,"width":90,"height":90},"lever4_r":{"x":1530,"y":2670,"width":90,"height":90},"exit":{"x":780,"y":3720,"width":180,"height":90},"car0":{"x":780,"y":120,"width":180,"height":150},"left0":{"x":60,"y":120,"width":690,"height":240},"right0":{"x":990,"y":120,"width":720,"height":240},"car1":{"x":780,"y":720,"width":180,"height":150},"left1":{"x":60,"y":720,"width":690,"height":240},"right1":{"x":990,"y":720,"width":720,"height":240},"car2":{"x":780,"y":1320,"width":180,"height":150},"left2":{"x":60,"y":1320,"width":690,"height":240},"right2":{"x":990,"y":1320,"width":720,"height":240},"car3":{"x":780,"y":1920,"width":180,"height":150},"left3":{"x":60,"y":1920,"width":690,"height":240},"right3":{"x":990,"y":1920,"width":720,"height":240},"car4":{"x":780,"y":2520,"width":180,"height":150},"left4":{"x":60,"y":2520,"width":690,"height":240},"right4":{"x":990,"y":2520,"width":720,"height":240},"car5":{"x":780,"y":3120,"width":180,"height":150},"left5":{"x":60,"y":3120,"width":690,"height":570},"right5":{"x":990,"y":3120,"width":720,"height":570}},"spawns":{"lobby_l":{"x":555,"y":135},"lobby_r":{"x":1185,"y":135},"car1_l":{"x":825,"y":735},"car1_r":{"x":915,"y":735},"room1_l":{"x":705,"y":735},"room1_r":{"x":1035,"y":735},"car2_l":{"x":825,"y":1335},"car2_r":{"x":915,"y":1335},"room2_l":{"x":705,"y":1335},"room2_r":{"x":1035,"y":1335},"car3_l":{"x":825,"y":1935},"car3_r":{"x":915,"y":1935},"room3_l":{"x":705,"y":1935},"room3_r":{"x":1035,"y":1935},"car4_l":{"x":825,"y":2535},"car4_r":{"x":915,"y":2535},"room4_l":{"x":705,"y":2535},"room4_r":{"x":1035,"y":2535},"car5_l":{"x":825,"y":3135},"car5_r":{"x":915,"y":3135},"room5_l":{"x":705,"y":3135},"room5_r":{"x":1035,"y":3135},"car0_l":{"x":825,"y":135},"car0_r":{"x":915,"y":135},"roof":{"x":870.0,"y":3735}},"variants":3,"seed":1313};
// @layout-end

const G = LAYOUT.groups;
const ui = typeof gdmp.ui !== "undefined" ? gdmp.ui : null;
const W = 569;
const NAMES = ["LOBBY", "POWER", "BLIND BRIDGE", "COLOUR CODE", "COUNTERWEIGHT", "FLOOR 13"];
const meId = () => { const p = gdmp.players.list().find(q => q.isLocal); return p ? p.id : 0; };
const S = k => gdmp.state.get(k);
const short = (s, n) => (s || "?").length > n ? (s || "?").slice(0, n - 1) + "." : (s || "?");
const mmss = s => Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0");
gdmp.log("ELEVATOR client ready, api " + gdmp.version);

// ---------------------------------------------------------------- "ready": this game has the level and runs the script
let readySent = 0;
gdmp.time.every(700, () => {
    const id = meId();
    const p = id ? gdmp.players.get(id) : null;
    const mine = (S("ready") || []).includes(id);
    if (!id || !p || !p.position || !ui || !ui.screen() || mine) return;
    if (gdmp.time.now() - readySent > 1500) { gdmp.net.send("ready", { at: gdmp.time.now() }); readySent = gdmp.time.now(); gdmp.log("ELEVATOR sent ready"); }
});

// ---------------------------------------------------------------- the level's state, put back after a reset
let fresh = true;
function applyLevelState(why) {
    if (typeof gdmp.level === "undefined" || !gdmp.level.spawn) return;
    const phase = S("phase"), k = S("floor") || 0, st = S("puzzle") || {};
    if (!phase || phase === "lobby" || phase === "countdown" || k < 1) { fresh = false; return; }
    const sp = g => { if (g) gdmp.level.spawn(g); };
    sp(G.car_snap[k]);
    if (S("doors")) sp(G.doors_snap[k]);
    if (k === 2 && st.v) { sp(G.choose_l[st.v.l]); sp(G.choose_r[st.v.r]); }
    if (k === 4 && st.lift) {
        if (st.lift.l) sp(G.lift_l_snap);
        if (st.lift.r) sp(G.lift_r_snap);
        if (st.lever && st.lever.l) sp(G.lever_l_lit);
        if (st.lever && st.lever.r) sp(G.lever_r_lit);
    }
    if (k === 5) sp(G.song[5]);
    if (phase === "won") sp(G.song[6]);
    fresh = false;
    gdmp.log(`ELEVATOR level state re-applied (${why}): floor ${k}, doors ${!!S("doors")}`);
}
gdmp.players.onRespawn(p => { if (p.isLocal) { fresh = true; gdmp.time.after(120, () => applyLevelState("a respawn")); } });
gdmp.players.onSpawn(p => { if (p.isLocal) { fresh = true; gdmp.time.after(400, () => { if (fresh) applyLevelState("joining"); }); } });

// ---------------------------------------------------------------- the screen
let hud = null;
function build() {
    if (!ui || hud || !ui.screen()) return;
    hud = {};
    // lobby
    hud.lobby = ui.createWindow({ x: W / 2 - 150, y: 54, width: 300, height: 176, title: "FLOOR 13" });
    hud.lobbySub = hud.lobby.addLabel({ x: 150, y: 26, text: "A CO-OP ESCAPE FOR TWO", font: 1, size: 0.42, align: "center", color: "#b8c4b0" });
    hud.slots = [0, 1].map(i => ({
        y: 52 + i * 40,
        name: hud.lobby.addLabel({ x: 62, y: 60 + i * 40, text: "WAITING...", font: 1, size: 0.55, color: "#8a948a" }),
        icon: null, mark: null, id: 0, ready: null,
    }));
    hud.lobbyStatus = hud.lobby.addLabel({ x: 150, y: 140, text: "", font: 1, size: 0.6, align: "center", color: "#e8d8a0" });
    // in game
    hud.top = ui.createWindow({ x: 6, y: 4, width: 300, height: 70, transparent: true, visible: false });
    hud.floor = hud.top.addLabel({ x: 0, y: 0, text: "", font: 1, size: 0.62, color: "#d04040" });
    hud.side = hud.top.addLabel({ x: 0, y: 19, text: "", font: 1, size: 0.46, color: "#b8c4b0" });
    hud.obj = hud.top.addLabel({ x: 0, y: 35, text: "", font: 1, size: 0.52 });
    hud.partner = hud.top.addLabel({ x: 0, y: 53, text: "", font: 1, size: 0.44, color: "#9aa59a" });
    hud.timeWin = ui.createWindow({ x: W / 2 - 60, y: 4, width: 120, height: 22, transparent: true, visible: false });
    hud.time = hud.timeWin.addLabel({ x: 60, y: 0, text: "", font: 1, size: 0.55, align: "center", color: "#c8c8c8" });
    hud.center = ui.createWindow({ x: W / 2 - 170, y: 100, width: 340, height: 90, transparent: true });
    hud.big = hud.center.addLabel({ x: 170, y: 6, text: "", font: 1, size: 1.6, align: "center", color: "#e03030" });
    hud.small = hud.center.addLabel({ x: 170, y: 46, text: "", font: 1, size: 0.5, align: "center", color: "#e8d8c8" });
    hud.feed = ui.createWindow({ x: W - 226, y: 4, width: 222, height: 110, transparent: true });
    hud.lines = [];
    render();
}

function slotFor(i, p, isReady) {
    const s = hud.slots[i];
    const id = p ? p.id : 0;
    if (s.id !== id) {
        if (s.icon) ui.destroy(s.icon);
        s.icon = id ? hud.lobby.addIcon({ x: 22, y: s.y + 2, width: 28, height: 28, player: id }) : null;
        s.id = id;
        s.ready = null;
    }
    s.name.setText(p ? short(p.name, 16) + (p.isLocal ? " (YOU)" : "") : "WAITING FOR A PARTNER...");
    s.name.setStyle({ color: p ? "#ffffff" : "#6f786f" });
    if (s.ready !== isReady) {
        if (s.mark) ui.destroy(s.mark);
        s.mark = p ? (isReady ? hud.lobby.addSprite({ x: 252, y: s.y + 4, width: 26, height: 26, frame: "GJ_completesIcon_001.png" })
                              : hud.lobby.addLabel({ x: 265, y: s.y + 10, text: "...", font: 1, size: 0.6, align: "center", color: "#8a948a" })) : null;
        s.ready = isReady;
    }
}

function objective(k, s, st, solved) {
    const p = s === "l" ? "r" : "l";
    if (solved) return ["SOLVED! BACK TO THE ELEVATOR", "BOTH OF YOU IN THE CAR TO GO UP"];
    if (k === 1) return ["STAND ON THE PLATE AT THE FAR END", st.on && st.on[p] ? "PARTNER: ON THEIR PLATE - YOU TOO!" : "BOTH PLATES AT ONCE TURN THE POWER ON"];
    if (k === 2) return [st.done && st.done[s] ? "YOU CROSSED - NOW GUIDE YOUR PARTNER" : "CROSS THE DARK: THE STONES ARE INVISIBLE",
                         "THE MAP ON YOUR WALL IS YOUR PARTNER'S PATH"];
    if (k === 3) return [st.done && st.done[s] ? "YOUR CODE IS IN - READ THEIRS OUT LOUD" : `STEP YOUR CODE: ${st.at ? st.at[s] : 0}/4 TILES`,
                         "YOUR CODE FLASHES ON YOUR PARTNER'S WALL"];
    if (k === 4) return [st.lever && st.lever[s] ? "LEVER PULLED - NOW LIFT YOUR PARTNER" : st.lift && st.lift[s] ? "YOUR LIFT IS UP - REACH THE LEVER!" : "ASK YOUR PARTNER TO STAND ON THEIR PLATE",
                         "YOUR PLATE (BY THE DOOR) LIFTS YOUR PARTNER"];
    return ["", ""];
}

// ---- the feed
function pushFeed(spec) {
    if (!hud) return;
    const l = { spec, parts: [] };
    hud.lines.unshift(l);
    while (hud.lines.length > 5) { const last = hud.lines.pop(); for (const p of last.parts) ui.destroy(p); }
    for (const x of hud.lines) { for (const p of x.parts) ui.destroy(p); x.parts = []; }
    hud.lines.forEach((x, i) => {
        const y = 4 + i * 19;
        let xx = 0;
        if (x.spec.a) { x.parts.push(hud.feed.addIcon({ x: xx, y, width: 14, height: 14, player: x.spec.a })); xx += 17; }
        x.parts.push(hud.feed.addLabel({ x: xx, y: y + 2, text: short(x.spec.text, 40), font: 1, size: 0.4, color: x.spec.color || "#d8d8d8" }));
        x.parts = x.parts.filter(Boolean);
    });
    gdmp.time.after(6000, () => {
        let o = 1;
        const t = gdmp.time.every(100, () => {
            o -= 0.2;
            if (o <= 0.01 || !hud.lines.includes(l)) {
                gdmp.time.cancel(t);
                const i = hud.lines.indexOf(l);
                if (i >= 0) { for (const p of l.parts) ui.destroy(p); hud.lines.splice(i, 1); }
                return;
            }
            for (const p of l.parts) if (p.setStyle) p.setStyle({ opacity: Math.max(0, o) });
        });
    });
}
let toastUntil = 0, toastText = "";
gdmp.net.onMessage(m => {
    const d = m.data || {};
    if (m.channel === "toast") { toastText = d.text; toastUntil = gdmp.time.now() + 2200; render(); return; }
    if (m.channel !== "feed") return;
    const k = d.k;
    if (k === "ready") pushFeed({ a: d.a, text: `${short(d.an, 12)} IS READY`, color: "#8fd18f" });
    else if (k === "left") pushFeed({ text: `${short(d.an, 12)} LEFT THE BUILDING`, color: "#d06060" });
    else if (k === "start") pushFeed({ text: `${short(d.ln, 10)} LEFT SIDE - ${short(d.rn, 10)} RIGHT`, color: "#e8d8a0" });
    else if (k === "floor") pushFeed({ text: `FLOOR ${d.n}: ${d.name}`, color: "#d04040" });
    else if (k === "solved") pushFeed({ text: `${d.name}: SOLVED`, color: "#8fd18f" });
    else if (k === "crossed") pushFeed({ a: d.a, text: `${short(d.an, 12)} CROSSED`, color: "#8fd18f" });
    else if (k === "code") pushFeed({ a: d.a, text: `${short(d.an, 12)} ENTERED THE CODE`, color: "#8fd18f" });
    else if (k === "wrong") pushFeed({ a: d.a, text: `${short(d.an, 12)}: WRONG TILE`, color: "#d06060" });
    else if (k === "lever") pushFeed({ a: d.a, text: `${short(d.an, 12)} PULLED THE LEVER`, color: "#8fd18f" });
    else if (k === "died") pushFeed({ a: d.a, text: `${short(d.an, 12)} DIED`, color: "#d06060" });
    else if (k === "restart") pushFeed({ text: "CAUGHT! THE CLIMB STARTS AGAIN", color: "#d06060" });
    else if (k === "climb") pushFeed({ text: "THE SPIKES ARE RISING - CLIMB!", color: "#d04040" });
    else if (k === "won") pushFeed({ text: `ESCAPED IN ${mmss(Number(d.t))}`, color: "#ffe08a" });
});

// ---- render
let lastPhase = "";
function render() {
    if (!hud) return;
    const phase = S("phase") || "lobby", k = S("floor") || 0, st = S("puzzle") || {}, solved = !!S("solved");
    const sides = S("sides") || { l: 0, r: 0 };
    const me = meId(), s = me === sides.l ? "l" : me === sides.r ? "r" : "";
    const lobby = phase === "lobby" || phase === "countdown";
    ui.setVisible(hud.lobby, lobby);
    ui.setVisible(hud.top, !lobby);
    ui.setVisible(hud.timeWin, !lobby && phase !== "won");
    if (lobby) {
        const ps = gdmp.players.list().filter(p => p.connected !== false).sort((a, b) => a.id - b.id).slice(0, 2);
        const ready = S("ready") || [];
        slotFor(0, ps[0], ps[0] ? ready.includes(ps[0].id) : false);
        slotFor(1, ps[1], ps[1] ? ready.includes(ps[1].id) : false);
        const count = S("count") || 0;
        hud.lobbyStatus.setText(phase === "countdown" ? `STARTING IN ${count}` : ps.length < 2 ? "WAITING FOR A PARTNER" : "LOADING...");
        hud.lobbyStatus.setStyle({ color: phase === "countdown" ? "#ff5040" : "#e8d8a0", size: phase === "countdown" ? 0.9 : 0.6 });
        hud.big.setText(phase === "countdown" ? String(count) : "");
        hud.small.setText("");
    } else {
        hud.floor.setText(k === 5 ? "FLOOR 13" : `FLOOR ${k} / 5  -  ${NAMES[k]}`);
        hud.side.setText(s ? `YOU: ${s === "l" ? "LEFT" : "RIGHT"} SIDE` : "");
        const [a, b] = phase === "ride" ? ["GOING UP...", "STAY IN THE CAR"] : phase === "escape" ? ["CLIMB TO THE ROOF", "THEN STAND TOGETHER ON THE EXIT"] :
                       phase === "won" ? ["YOU ESCAPED", ""] : objective(k, s, st, solved);
        hud.obj.setText(a);
        hud.partner.setText(b);
        let big = "", small = "";
        if (phase === "escape" && !st.rising) { big = String(Math.max(1, S("count") || 1)); small = "THE CABLE IS FAILING"; }
        if (phase === "won") {
            const r = S("result") || {};
            big = "YOU ESCAPED"; small = r.total ? `FLOOR 13 IN ${mmss(r.total)}` : "";
        }
        if (gdmp.time.now() < toastUntil) small = toastText;
        hud.big.setText(big);
        hud.big.setStyle({ color: phase === "won" ? "#ffe08a" : "#e03030" });
        hud.small.setText(small);
    }
    if (phase !== lastPhase) { gdmp.log(`ELEVATOR screen: ${phase} (floor ${k})`); lastPhase = phase; }
}
let runStart = 0;
gdmp.state.onChanged(c => {
    if (c.key === "phase" && c.value === "ride" && !runStart) runStart = gdmp.time.now();
    if (c.key === "phase" && c.value === "lobby") runStart = 0;
    render();
});
gdmp.time.every(250, () => {
    if (!hud) { build(); return; }
    if (runStart && hud.time) hud.time.setText(mmss((gdmp.time.now() - runStart) / 1000));
    if (toastUntil && gdmp.time.now() > toastUntil) { toastUntil = 0; render(); }
});
gdmp.time.every(1000, () => render());   // names / readiness of the lobby slots
