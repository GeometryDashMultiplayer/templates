// NEON TAG -- the CLIENT: this player's HUD. The server decides everything (scripts/server/main.js); this shows it:
//   * the leaderboard (top left): each player's REAL GD icon, wins, seconds as IT this round
//   * the round / timer (top centre) and a hint line
//   * the kill feed (top right, League-style): [tagger] >> [tagged] IS IT!  -- each line fades out after 5 s
//   * the minimap (bottom right, v3): every player's icon where they are in the maze
//   * YOU ARE IT! -- a pulsing banner, GD's own red tint in this player's level (gdmp.level.spawn), put back after a death
// Sounds come from the server (only the players concerned hear them); the beeps too.

// @layout-begin (written by tools/levelart/make_tag.py -- do not edit by hand)
const LAYOUT = {"fx":{"tagged":100,"you_are_it":101,"it_tint_on":102,"it_tint_off":103},"checkpoints":[{"id":"cp1","x":285,"y":105,"w":60,"h":90},{"id":"cp2","x":3165,"y":105,"w":60,"h":90},{"id":"cp3","x":285,"y":705,"w":60,"h":90},{"id":"cp4","x":3165,"y":705,"w":60,"h":90},{"id":"cp5","x":1725,"y":405,"w":60,"h":90}],"map":{"width":3240,"height":750,"x0":-30}};
// @layout-end

const ui = typeof gdmp.ui !== "undefined" ? gdmp.ui : null;
const me = () => { const p = gdmp.players.list().find(q => q.isLocal); return p ? p.id : 0; };
const short = (s, n) => (s || "?").length > n ? (s || "?").slice(0, n - 1) + "." : (s || "?");
const fmtS = s => (s >= 60 ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : String(Math.max(0, Math.ceil(s))));
gdmp.log("TAG client ready, api " + gdmp.version);

// ---------------------------------------------------------------- the HUD
const W = 569;
let hud = null;
function buildHud() {
    if (!ui || hud) return;
    const s = ui.screen();
    if (!s) return;                                   // no level drawn yet: the next tick tries again
    hud = {};
    hud.top = ui.createWindow({ x: W / 2 - 110, y: 2, width: 220, height: 70, transparent: true });
    hud.phase = hud.top.addLabel({ x: 110, y: 2, text: "NEON TAG", font: 1, size: 0.55, align: "center", color: "#7fe9ff" });
    hud.timer = hud.top.addLabel({ x: 110, y: 16, text: "", font: 1, size: 1.25, align: "center" });
    hud.hint = hud.top.addLabel({ x: 110, y: 50, text: "", font: 1, size: 0.42, align: "center", color: "#c8d6e4" });

    hud.banner = ui.createWindow({ x: W / 2 - 160, y: 92, width: 320, height: 60, transparent: true, visible: false });
    hud.bannerText = hud.banner.addLabel({ x: 160, y: 6, text: "YOU ARE IT!", font: 1, size: 1.6, align: "center", color: IT_RGB });
    hud.bannerSub = hud.banner.addLabel({ x: 160, y: 40, text: "TOUCH SOMEONE TO PASS IT", font: 1, size: 0.45, align: "center", color: "#fff3b0" });

    hud.board = ui.createWindow({ x: 4, y: 4, width: 156, height: 30, title: "LEADERBOARD" });
    hud.rows = [];
    hud.feed = ui.createWindow({ x: W - 222, y: 4, width: 218, height: 120, transparent: true });
    hud.lines = [];
    buildMap();
    render();
}

// ---- the minimap (bottom right, v3): every player's REAL icon where they are in the maze, ~5 times a second.
// Native UI elements cannot be moved (API level 90), so an icon that moved is made again at its new spot -- only
// when it moved (3-point steps), so a player standing still costs nothing.
const MW = 176, MH = 44, MX = 6, MY = 20;            // the map area inside its window (UI points)
const mapDots = new Map();                            // player id -> { key, els }
function buildMap() {
    const s = ui.screen();
    const sh = s && s.height ? s.height : 320;
    hud.map = ui.createWindow({ x: W - MW - 2 * MX - 4, y: sh - MH - MY - 12, width: MW + 2 * MX, height: MH + MY + 6, title: "MAP" });
}
function updateMap() {
    if (!hud || !hud.map) return;
    const M = LAYOUT.map || { width: 3240, height: 750, x0: -30 };
    const itId = gdmp.state.get("it") || 0, mine = me();
    const seen = new Set();
    for (const p of gdmp.players.list()) {
        if (!p.connected || !p.position) continue;
        seen.add(p.id);
        const fx = Math.min(1, Math.max(0, (p.position.x - M.x0) / M.width));
        const fy = Math.min(1, Math.max(0, (p.position.y - 90) / M.height));
        const isIt = p.id === itId, isMe = p.id === mine;
        const size = isIt ? 15 : 11;
        const exact = !!(hud.map.setPosition);            // v4 (API 91): icons MOVE -- smooth, no rebuild
        const step = exact ? 1 : 3;
        const x = Math.max(0, Math.round((MX + fx * MW - size / 2) / step) * step);
        const y = Math.max(MY - 4, Math.round((MY + (1 - fy) * MH - size / 2) / step) * step);
        const kind = `${isIt ? 1 : 0},${isMe ? 1 : 0}`;
        const lx = x + size + 1 > MW ? x - 20 : x + size + 1;
        const d = mapDots.get(p.id);
        if (d && d.kind === kind) {
            if (d.x === x && d.y === y) continue;
            if (exact && d.els[0] && d.els[0].setPosition) {
                d.els[0].setPosition(x, y);
                if (d.els[1]) d.els[1].setPosition(lx, y - 1);
                d.x = x; d.y = y;
                continue;
            }
        }
        if (d) for (const e of d.els) ui.destroy(e);
        const els = [];
        const icon = hud.map.addIcon({ x, y, width: size, height: size, player: p.id }) ||
                     hud.map.addIcon({ x, y, width: size, height: size, icon: 1 });
        if (icon) els.push(icon);
        const tag = isIt ? { t: "IT", c: IT_RGB, s: 0.34 } : isMe ? { t: "YOU", c: "#7fe9ff", s: 0.28 } : null;
        if (tag) {
            const l = hud.map.addLabel({ x: lx, y: y - 1, text: tag.t, font: 1, size: tag.s, color: tag.c });
            if (l) els.push(l);
        }
        mapDots.set(p.id, { kind, x, y, els });
    }
    for (const [id, d] of mapDots) {
        if (seen.has(id)) continue;
        for (const e of d.els) ui.destroy(e);
        mapDots.delete(id);
    }
}
// v4: 10 times a second when icons can move (API 91), 5 when they are re-made
gdmp.time.every(100, () => { if (hud && (hud.map && hud.map.setPosition || (mapTick = (mapTick + 1) % 2) === 0)) updateMap(); });
let mapTick = 0;

const IT_RGB = "#ffd400";

// ---- leaderboard
let boardKey = "";
function renderBoard() {
    if (!hud) return;
    const rows = gdmp.state.get("board") || [];
    const itId = gdmp.state.get("it") || 0;
    const key = JSON.stringify(rows.map(r => [r.id, r.name, r.wins, r.it, r.tags, r.id === itId]));
    if (key === boardKey) return;
    const shape = rows.map(r => r.id).join(",");
    if (shape !== (hud.rowsShape || "")) {           // the players changed: rebuild the rows (icons are per player)
        for (const r of hud.rows) { ui.destroy(r.icon); ui.destroy(r.text); }
        hud.rows = [];
        ui.destroy(hud.board);
        hud.board = ui.createWindow({ x: 4, y: 4, width: 176, height: 26 + rows.length * 16, title: "LEADERBOARD" });
        rows.forEach((r, i) => {
            const y = 23 + i * 16;
            hud.rows.push({
                icon: hud.board.addIcon({ x: 6, y: y - 1, width: 13, height: 13, player: r.id }) ||
                      hud.board.addIcon({ x: 6, y: y - 1, width: 13, height: 13, icon: 1 }),
                text: hud.board.addLabel({ x: 23, y, text: "", font: 1, size: 0.48 }),
            });
        });
        hud.rowsShape = shape;
    }
    rows.forEach((r, i) => {
        const row = hud.rows[i];
        if (!row || !row.text) return;
        const tag = r.id === itId ? " IT" : "";
        row.text.setText(`${i + 1}. ${short(r.name, 9)}  ${r.it.toFixed(1)}s  ${r.wins}W${tag}`);
        row.text.setStyle({ color: r.id === itId ? IT_RGB : r.id === me() ? "#7fe9ff" : "#ffffff" });
    });
    boardKey = key;
}

// ---- kill feed: [a] >> [b] text, newest on top, 5 lines, each fades out after 5 s
function drawLine(l, slot) {
    const y = 4 + slot * 20;
    let x = 0;
    const s = l.spec;
    const parts = [];
    if (s.a) { parts.push(hud.feed.addIcon({ x, y, width: 14, height: 14, player: s.a })); x += 17; }
    if (s.mid) { parts.push(hud.feed.addLabel({ x, y: y + 2, text: s.mid, font: 1, size: 0.4, color: "#ffd166" })); x += 18; }
    if (s.b) { parts.push(hud.feed.addIcon({ x, y, width: 14, height: 14, player: s.b })); x += 17; }
    parts.push(hud.feed.addLabel({ x, y: y + 2, text: short(s.text, 40), font: 1, size: 0.4, color: s.color || "#ffffff" }));
    l.parts = parts.filter(Boolean);
}
function pushFeed(spec) {
    if (!hud) return;
    const l = { spec, parts: [] };
    hud.lines.unshift(l);
    while (hud.lines.length > 5) { const last = hud.lines.pop(); for (const p of last.parts) ui.destroy(p); }
    for (const x of hud.lines) { for (const p of x.parts) ui.destroy(p); x.parts = []; }
    hud.lines.forEach((x, i) => drawLine(x, i));
    gdmp.time.after(5000, () => {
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

gdmp.net.onMessage(m => {
    const d = m.data || {};
    const mine = me();
    if (m.channel === "feed") {
        if (d.k === "tag") {
            pushFeed({ a: d.a, mid: ">>", b: d.b, text: `${short(d.bn, 10)} IS IT!`, color: d.b === mine ? IT_RGB : "#ffffff" });
            gdmp.log(`TAG feed: ${d.an} tagged ${d.bn}`);
        } else if (d.k === "round") pushFeed({ text: `ROUND ${d.n} - ${short(d.itn, 10)} IS IT`, color: "#7fe9ff" });
        else if (d.k === "win") pushFeed({ a: d.a, text: `${short(d.an, 10)} WINS (${d.s}s IT)`, color: "#ffd166" });
        else if (d.k === "join") pushFeed({ a: d.a, text: `${short(d.an, 12)} JOINED`, color: "#9db4c8" });
        else if (d.k === "leave") pushFeed({ text: `${short(d.an, 12)} LEFT`, color: "#9db4c8" });
        else if (d.k === "died") pushFeed({ a: d.a, text: `${short(d.an, 12)} GOT SPIKED`, color: "#ff8fa3" });
        else if (d.k === "newit") pushFeed({ a: d.a, text: `${short(d.an, 10)} IS IT NOW`, color: IT_RGB });
    } else if (m.channel === "checkpoint") {
        pushFeed({ text: "CHECKPOINT SAVED", color: "#6ee7a0" });
    }
});

// ---- the top bar, the banner, the IT tint
let wasIt = false, pulse = 0;
function render() {
    if (!hud) return;
    const phase = gdmp.state.get("phase") || "waiting";
    const round = gdmp.state.get("round") || 0;
    const left = gdmp.state.get("left");
    const itId = gdmp.state.get("it") || 0;
    const mine = me();
    const itP = itId ? gdmp.players.get(itId) : null;
    if (phase === "waiting") {
        const need = gdmp.state.get("need") || 0;
        hud.phase.setText("WAITING FOR PLAYERS");
        hud.timer.setText(need > 0 ? `${need} MORE` : "...");
        hud.hint.setText("TAG NEEDS 2 TO 10 PLAYERS");
    } else if (phase === "countdown") {
        hud.phase.setText(`ROUND ${round}`);
        hud.timer.setText(left != null ? String(left) : "");
        hud.hint.setText(itId === mine ? "YOU START AS IT!" : `${short(itP ? itP.name : "?", 12)} STARTS AS IT - GET READY`);
    } else if (phase === "playing") {
        hud.phase.setText(`ROUND ${round}`);
        hud.timer.setText(left != null ? fmtS(left) : "");
        hud.hint.setText(itId === mine ? "" : `RUN! ${short(itP ? itP.name : "?", 12)} IS IT`);
    } else if (phase === "results") {
        const res = gdmp.state.get("results") || [];
        hud.phase.setText(`ROUND ${round} OVER`);
        hud.timer.setText(res[0] ? `${short(res[0].name, 10)} WINS` : "");
        hud.hint.setText("NEXT ROUND SOON");
    }
    const amIt = itId !== 0 && itId === mine && (phase === "playing" || phase === "countdown");
    hud.banner && ui.setVisible(hud.banner, amIt);
    if (amIt !== wasIt) {
        if (typeof gdmp.level !== "undefined" && gdmp.level.spawn) {
            if (amIt) { gdmp.level.spawn(LAYOUT.fx.you_are_it); gdmp.level.spawn(LAYOUT.fx.it_tint_on); }
            else gdmp.level.spawn(LAYOUT.fx.it_tint_off);
        }
        gdmp.log(`TAG I am ${amIt ? "" : "no longer "}IT`);
        wasIt = amIt;
    }
    renderBoard();
}
gdmp.state.onChanged(() => render());
gdmp.time.every(120, () => {
    if (!hud) { buildHud(); return; }
    if (wasIt) {   // the banner breathes
        pulse += 1;
        const o = 0.65 + 0.35 * Math.abs(Math.sin(pulse / 4));
        hud.bannerText.setStyle({ opacity: o });
    }
});
// GD resets this player's level on a death: the IT tint goes with it -- put it back
gdmp.players.onRespawn(p => {
    if (!p.isLocal || !wasIt) return;
    gdmp.time.after(100, () => { if (wasIt && gdmp.level && gdmp.level.spawn) gdmp.level.spawn(LAYOUT.fx.it_tint_on); });
});
