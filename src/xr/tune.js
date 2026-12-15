import * as THREE from 'three';
import { XR } from './numbers.js';

// The tuning panel in the headset.
// The panel is the game's own (src/game/tune.js): the presets, the "first night" switch, a number for every knob and the
// button that saves the night's log. On the page it is a page element, and a page element is not drawn in a headset, so
// this draws the same rows on a board in the world. What it shows and what it sets go through the game's own door for
// that, `game.tuning` (R46): rows() is what the panel holds, apply(path, value) sets one number as a hand at the page's
// panel does, preset(k), firstNight(on) and hideTurn(on) are its buttons. So every change goes the game's own way, is written in the
// night's log, and shows on the flat page as well. Nothing here knows what a knob means, and how the page's panel is put
// together does not matter to the board.
// Two things `game.tuning` does not hold yet are still taken from the page when the page has them, and the board stands
// without them when it has not: the sentence beside each switch (without it the rows say "First night" and "Turn to the
// way out on hiding", the page's own words for them), and
// the button that saves the night's log with the line under it (without it the board has no such row). The three presets
// are named by their own names with a capital letter, as the page names them.
//
//   A and B held together (XR.tune.hold seconds)   the panel comes up; held again, it goes
//   while it is up, the left hand is the panel's:
//     left stick up and down      to the row above or below (held: it goes on)
//     left stick left and right   a number down or up by one step (held: it goes on)
//     left trigger                presses a button row (a preset, a switch, the save)
//   Five rows are not the game's but the headset's own, under the game's switches: "Snap turn" (R102), "Snap step, degrees",
//   "Smooth turn, degrees a second", "Darkened edge while a stick moves the view" and "Buzz in the left hand when it reaches a thing".
//   A player in a headset cannot write `?xrturn=snap`, `?xrsnap=45`, `?xrturnspeed=120`, `?xredge=1` or `?xrbuzz=0` into the page's
//   address, so they are here. They set the
//   same numbers the address sets (numbers.js), and the same the settings board of the title sets (settings.js), which keeps
//   them in the browser from one visit to the next whichever board changed them. A browser that has kept nothing starts with
//   smooth turn, no darkened edge and the buzz on.
//   The player does not walk while it is up (the stick is busy); turning, the flashlight and the night go on.
//
// The board is put down in front of the head when it comes up and then stays where it is in the world.

const PX = 1024, LINE = 46, TOP = 78, FOOT = 112;
const GOLD = '#e6c79a', INK = '#e9e5d8', DIM = 'rgba(190, 186, 174, 0.8)';

// what the game's panel holds (`game.tuning`), in the order the page shows it
function readPanel(t) {
  const R = t.rows(), rows = [], bits = pageBits();
  for (const k of R.presets) rows.push({ kind: 'choice', key: k, label: () => k.charAt(0).toUpperCase() + k.slice(1) });
  rows.push({ kind: 'check', label: () => bits.checks[0] || 'First night', get: (now) => now.firstNight, set: (v) => t.firstNight(v) });
  // the switch that turns the view to the way out on getting into a hiding spot (R66, R73): `stage.hide.turn`, which the page and the headset both read
  if (typeof t.hideTurn === 'function' && R.hideTurn !== undefined) rows.push({ kind: 'check', label: () => bits.checks[1] || 'Turn to the way out on hiding', get: (now) => now.hideTurn, set: (v) => t.hideTurn(v) });
  // the switch that puts the flashlight out once the player is in a hiding spot (R86, night-09): `stage.hide.lightOff`
  if (typeof t.hideLightOff === 'function' && R.hideLightOff !== undefined) rows.push({ kind: 'check', label: () => bits.checks[2] || 'Flashlight off once hidden', get: (now) => now.hideLightOff, set: (v) => t.hideLightOff(v) });
  // the one switch that is the headset's own (R102): how the right stick turns. It is no rule of the game (the rules do not know
  // about VR), so it is not in `game.tuning`, not on the page's panel and not in the night's log: it sets XR.turn.mode
  // (numbers.js), which input.js reads at every picture. (Kept from one visit to the next by settings.js, as the other four of the headset's own are)
  rows.push({ kind: 'check', label: () => `Snap turn (the right stick turns in steps of ${XR.turn.snap} degrees)`, get: () => XR.turn.mode === 'snap', set: (v) => { XR.turn.mode = v ? 'snap' : 'smooth'; } });
  // three more of the headset's own (the rough comfort options): the size of one snap, the speed of the smooth turn and the
  // darkened edge. Like "Snap turn" they are no rule of the game, are not in `game.tuning`, not on the page's panel and not in
  // the night's log. A number of the headset's own carries its own get, set, step and
  // bounds (`own`), since `game.tuning` knows nothing of it. Whether any value of them is comfortable is UNKNOWN
  rows.push({ kind: 'number', own: OWN.snap, label: () => 'Snap step, degrees' });
  rows.push({ kind: 'number', own: OWN.smooth, label: () => 'Smooth turn, degrees a second' });
  rows.push({ kind: 'check', label: () => 'Darkened edge while a stick moves the view', get: () => XR.edge.on, set: (v) => { XR.edge.on = !!v; } });
  // and one more of the headset's own: the short buzz in the left controller when the left hand comes within reach of a thing
  // (hands.js). On at the start of a visit; this row switches it off and on
  rows.push({ kind: 'check', label: () => 'Buzz in the left hand when it reaches a thing', get: () => XR.buzz.on, set: (v) => { XR.buzz.on = !!v; } });
  for (const grp of R.groups) {
    rows.push({ kind: 'head', label: () => grp.head });
    for (const r of grp.rows) rows.push({ kind: 'number', path: r.path, label: () => r.label });
  }
  if (bits.save) rows.push({ kind: 'button', el: bits.save, label: () => bits.save.textContent });
  return { rows, note: bits.note ?? null, shape: shapeOf(R) };
}
// which rows there are: the board is made again when this changes
const shapeOf = (R) => R.presets.join(',') + '|' + (R.hideTurn !== undefined ? 'h|' : '') + (R.hideLightOff !== undefined ? 'l|' : '') + R.groups.map((grp) => grp.head + ':' + grp.rows.map((r) => r.path).join(',')).join('|');
// the two things the page still has alone (see the note at the top); every one of them may be missing
function pageBits() {
  const p = document.getElementById('tuning'); if (!p) return { checks: [] };
  const checks = [...p.querySelectorAll('input[type=checkbox]')].map((box) => box.closest('label')?.textContent.trim() ?? '');
  const save = [...p.children].filter((e) => e.tagName === 'BUTTON').at(-1) ?? null, under = save ? save.nextElementSibling : null;
  return { checks, save, note: under && under.tagName === 'DIV' ? under : null };
}
// the headset's own numbers on the board: where each is kept, one step of the stick, and the least and the most the board sets
// (the address may set any number above 0)
const OWN = {
  snap: { get: () => XR.turn.snap, set: (v) => { XR.turn.snap = v; }, step: 15, min: 15, max: 90 },
  smooth: { get: () => XR.turn.smooth, set: (v) => { XR.turn.smooth = v; }, step: 15, min: 30, max: 180 },
};
// one step of a number: small numbers in small steps (the page's field takes any number)
const stepOf = (v) => { const a = Math.abs(v); return a <= 1 ? 0.05 : a < 10 ? 0.25 : a < 30 ? 1 : a < 100 ? 5 : 10; };
const tidy = (v) => Math.round(v * 100) / 100;

// tuning: () => the game's `game.tuning`, or null when the game made no panel (tune=0)
export function makeTune({ scene, tuning }) {
  const T = XR.tune;
  const canvas = document.createElement('canvas');
  canvas.width = PX; canvas.height = Math.round(PX * T.height / T.width);
  const g = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(T.width, T.height), new THREE.MeshBasicMaterial({ map: tex, transparent: true, fog: false, toneMapped: false, depthTest: false, depthWrite: false }));
  mesh.name = 'xr tuning'; mesh.visible = false; mesh.renderOrder = 1001; mesh.frustumCulled = false;
  scene.add(mesh);

  const state = { has: false, open: false, sel: -1, rows: 0, changes: 0, presses: 0 };
  let model = null, key = '', held = 0, toggled = false, first = 0, at = [0, 0], yawAt = 0;
  const rep = { y: { dir: 0, t: 0 }, x: { dir: 0, t: 0 } };

  // now: what the game's panel says at this picture (its title, the preset in force, the first-night switch, every number)
  let now = null; const vals = {};
  const valueOf = (r) => (r.kind === 'number' ? (r.own ? r.own.get() : vals[r.path]) : r.kind === 'check' ? r.get(now) : r.kind === 'choice' ? now.preset === r.key : null);
  function load() {
    const t = tuning(); state.has = !!t;
    if (!t) { model = null; now = null; return false; }
    now = t.rows();
    for (const grp of now.groups) for (const r of grp.rows) vals[r.path] = r.value;
    if (!model || model.shape !== shapeOf(now)) { model = { t, ...readPanel(t) }; state.rows = model.rows.length; state.sel = model.rows.findIndex((r) => r.kind !== 'head'); }
    model.t = t;
    return true;
  }
  const font = (px, bold) => { g.font = `${bold ? '700' : '400'} ${px}px system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`; };
  // text that must fit `max` pixels: written smaller until it does
  function fit(text, x, y, max, px, bold, align = 'left') {
    let p = px; font(p, bold);
    while (g.measureText(text).width > max && p > 12) { p -= 1; font(p, bold); }
    g.textAlign = align; g.fillText(text, x, y);
  }
  function draw() {
    const W = canvas.width, H = canvas.height, pad = 34, rows = model.rows, n = Math.floor((H - TOP - FOOT) / LINE);
    first = Math.max(0, Math.min(rows.length - n, Math.max(Math.min(first, state.sel - 1), state.sel - n + 2)));
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(8, 9, 11, 0.92)'; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(200, 196, 184, 0.35)'; g.lineWidth = 3; g.strokeRect(6, 6, W - 12, H - 12);
    g.textBaseline = 'middle';
    g.fillStyle = INK; fit(now.title, pad, 44, W - 2 * pad, 36, true);
    for (let k = first; k < Math.min(rows.length, first + n); k++) {
      const r = rows[k], y = TOP + (k - first) * LINE + LINE / 2, on = k === state.sel;
      if (on) { g.fillStyle = 'rgba(230, 199, 154, 0.2)'; g.fillRect(pad - 12, y - LINE / 2 + 2, W - 2 * pad + 24, LINE - 4); }
      if (r.kind === 'head') { g.fillStyle = GOLD; fit(r.label(), pad, y + 4, W - 2 * pad, 27, true); continue; }
      g.fillStyle = on ? '#ffffff' : INK;
      if (r.kind === 'number') {
        fit(r.label(), pad + 14, y, W - 2 * pad - 190, 27, false);
        g.fillStyle = on ? GOLD : INK; fit(String(valueOf(r)), W - pad - 34, y, 120, 28, on, 'right');
        if (on) { g.fillStyle = GOLD; tri(W - pad - 168, y, -1); tri(W - pad - 12, y, 1); }
      } else if (r.kind === 'check') {
        fit(r.label(), pad + 14, y, W - 2 * pad - 90, 27, false);
        g.strokeStyle = on ? GOLD : INK; g.lineWidth = 3; g.strokeRect(W - pad - 46, y - 13, 26, 26);
        if (valueOf(r)) { g.fillStyle = GOLD; g.fillRect(W - pad - 40, y - 7, 14, 14); }
      } else {
        const mark = r.kind === 'choice' && valueOf(r);
        g.strokeStyle = mark ? GOLD : 'rgba(200, 196, 184, 0.5)'; g.lineWidth = mark ? 4 : 2; g.strokeRect(pad + 8, y - LINE / 2 + 6, W - 2 * pad - 16, LINE - 12);
        g.fillStyle = mark ? GOLD : on ? '#ffffff' : INK; fit(r.label(), W / 2, y, W - 2 * pad - 60, 27, mark, 'center');
      }
    }
    // more rows above or below: a small arrow at the edge
    g.fillStyle = DIM;
    if (first > 0) tri(W - 20, TOP + 8, 0, -1);
    if (first + n < rows.length) tri(W - 20, H - FOOT - 8, 0, 1);
    // the page's own line under the save button, wrapped
    if (model.note) {
      g.fillStyle = DIM; font(22, false); g.textAlign = 'left';
      const words = model.note.textContent.split(/\s+/); let line = '', y = H - FOOT + 30;
      for (const w of words) { const t = line ? line + ' ' + w : w; if (line && g.measureText(t).width > W - 2 * pad) { g.fillText(line, pad, y); y += 28; line = w; } else line = t; }
      if (line && y < H - 8) g.fillText(line, pad, y);
    }
    tex.needsUpdate = true;
  }
  function tri(x, y, dx, dy = 0) {
    g.beginPath();
    if (dx) { g.moveTo(x + dx * 9, y); g.lineTo(x - dx * 6, y - 9); g.lineTo(x - dx * 6, y + 9); }
    else { g.moveTo(x, y + dy * 9); g.lineTo(x - 9, y - dy * 6); g.lineTo(x + 9, y - dy * 6); }
    g.closePath(); g.fill();
  }
  // everything the board shows, as one string: it is drawn again only when this changes
  const look = () => `${state.sel}|${now.title}|${model.note?.textContent ?? ''}|` + model.rows.map((r) => (r.kind === 'number' ? valueOf(r) : r.kind === 'check' || r.kind === 'choice' ? (valueOf(r) ? 1 : 0) : '')).join(',');

  function move(dir) {
    const rows = model.rows; let k = state.sel;
    do { k += dir; } while (k >= 0 && k < rows.length && rows[k].kind === 'head');
    if (k >= 0 && k < rows.length) state.sel = k;
  }
  function change(dir) {
    const r = model.rows[state.sel]; if (!r || r.kind !== 'number') return;
    const v = Number(valueOf(r)); if (!Number.isFinite(v)) return;
    if (r.own) { const o = r.own, to = Math.max(o.min, Math.min(o.max, tidy(v + dir * o.step))); if (to !== v) { o.set(to); state.changes++; } return; }   // the headset's own: not the game's, not in its log
    model.t.apply(r.path, Math.max(0, tidy(v + dir * stepOf(dir > 0 ? v : v - 1e-9))));   // the game's own way: into the numbers in force, the running night and its log
    state.changes++;
  }
  function press() {
    const r = model.rows[state.sel]; if (!r) return;
    if (r.kind === 'check') { r.set(!r.get(now)); state.presses++; }
    else if (r.kind === 'choice') { model.t.preset(r.key); state.presses++; }
    else if (r.kind === 'button') { r.el.click(); state.presses++; }                     // the page's own button that saves the log
  }
  // a stick pushed one way: once at the push, then again and again while it is held
  function held1(r, dir, dt, act) {
    if (dir !== r.dir) { r.dir = dir; r.t = -T.again; if (dir) act(dir); return; }
    if (!dir) return;
    r.t += dt;
    if (r.t >= T.every) { r.t -= T.every; act(dir); }
  }
  function put(head, yaw) {
    mesh.position.set(head[0] - Math.sin(yaw) * T.far, Math.max(0.4, head[1] + T.up), head[2] - Math.cos(yaw) * T.far);
    mesh.rotation.set(0, yaw, 0); yawAt = yaw; at = [head[0], head[2]];
  }

  // once a picture. wish: the controllers (input.js); dt: seconds since the last picture; head [x, y, z] in the world, yaw of the head
  function frame({ wish, dt, head, yaw }) {
    // One slow picture must not count as a long hold: no picture counts for more than 1/30 s.
    const d = Math.min(dt, 1 / 30);
    if (wish.tune) { held += d; if (held >= T.hold && !toggled) { toggled = true; if (state.open) close(); else if (load()) { state.open = true; key = ''; put(head, yaw); } } }
    else { held = 0; toggled = false; }
    if (!state.open) return false;
    if (!load()) { close(); return false; }
    const p = wish.panel, a = T.tilt;
    held1(rep.y, p.y > a ? -1 : p.y < -a ? 1 : 0, d, move);                // stick up is the row above
    held1(rep.x, Math.abs(p.y) > a ? 0 : p.x > a ? 1 : p.x < -a ? -1 : 0, d, change);
    if (p.press) press();
    if (!load()) { close(); return false; }                                // what the stick or the trigger just changed is read back from the game
    const k = look(); if (k !== key) { key = k; draw(); }
    let turn = yaw - yawAt; turn = Math.atan2(Math.sin(turn), Math.cos(turn));
    if (Math.abs(turn) > T.turnAway * Math.PI / 180 || Math.hypot(head[0] - at[0], head[2] - at[1]) > T.walkAway) put(head, yaw);
    mesh.visible = true;
    return true;
  }
  function close() { state.open = false; mesh.visible = false; rep.x.dir = rep.y.dir = 0; }
  // for the check: what is on the board
  function report() {
    const r = model && state.open ? model.rows[state.sel] : null;
    return { ...state, has: !!tuning(), shown: mesh.visible, row: r ? { kind: r.kind, label: r.label(), value: r.kind === 'number' ? Number(valueOf(r)) : valueOf(r) } : null,
      title: now?.title ?? '', note: model?.note?.textContent ?? '', first,
      at: mesh.visible ? { x: mesh.position.x, y: mesh.position.y, z: mesh.position.z } : null,
      labels: model ? model.rows.map((x) => x.label()) : [] };
  }
  return { frame, close, state, report, mesh };
}
