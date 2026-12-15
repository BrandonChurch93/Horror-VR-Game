import * as THREE from 'three';
import { XR, asked } from './numbers.js';

// The settings board of the title (the lead's mail 249 of Dec 14).
// What a player sets for himself in the headset, on a board in the world like the tuning board (tune.js), reached from
// the title and kept in the browser from one visit to the next:
//
//   The right stick turns the view     smoothly, or in steps
//   One step of the turn, degrees      15 to 90
//   Smooth turn, degrees a second      30 to 180
//   Darkened edge while a stick moves the view      off or on
//   Buzz in the hand when it reaches a thing        on or off
//   The flashlight is in               the right hand or the left hand (the other hand uses, takes, fixes and has the tablet)
//   You play                           standing or seated
//   Done
//
// The first values are the numbers of today (numbers.js): smooth turn at 90 degrees a second, steps of 30 degrees, no
// darkened edge, the buzz on, the flashlight in the right hand, standing. No row moves the player by itself: there is no
// teleport, and no row changes a rule of the night (the rules do not know about VR; nothing here is in the night's log).
//
//   Y at the title (B with the hands changed over)   the board comes up; pressed again, or the row "Done", it goes
//   while it is up:   left stick up and down      to the row above or below (held: it goes on)
//                     left stick left and right   the row's other value; a number down or up by one step (held: it goes on)
//                     either trigger              the row's other value; presses "Done". It starts no night while the board is up
//
// KEPT under one key in the browser (localStorage, `settings.key` in numbers.js), as one small line of JSON holding only the
// rows the player has changed. It is read when a headset comes on and at no other time: a recording (capture mode never
// runs src/xr/) and a flat page, whatever its Play setting, never read it. A row the page's address names (?xrturn=snap and
// the others, numbers.js) holds for that visit whatever is kept. The five rows the tuning board shares with this one
// (snap turn, the step, the speed, the edge, the buzz) are kept from there as well: whatever changes one of these numbers
// while a headset is on, it is written down.
// A browser that keeps nothing (private browsing, storage switched off) is asked and says no: the board works for the visit.

const PX = 1024, LINE = 52, TOP = 86;
const GOLD = '#e6c79a', INK = '#e9e5d8', DIM = 'rgba(190, 186, 174, 0.8)';

// every row that is kept: where its value lives, and what it may be
const FIELDS = {
  turn: { get: () => XR.turn.mode, set: (v) => { XR.turn.mode = v; }, ok: (v) => v === 'smooth' || v === 'snap' },
  snap: { get: () => XR.turn.snap, set: (v) => { XR.turn.snap = v; }, ok: (v) => Number.isFinite(v) && v >= XR.settings.snap.min && v <= XR.settings.snap.max },
  smooth: { get: () => XR.turn.smooth, set: (v) => { XR.turn.smooth = v; }, ok: (v) => Number.isFinite(v) && v >= XR.settings.smooth.min && v <= XR.settings.smooth.max },
  edge: { get: () => XR.edge.on, set: (v) => { XR.edge.on = v; }, ok: (v) => typeof v === 'boolean' },
  buzz: { get: () => XR.buzz.on, set: (v) => { XR.buzz.on = v; }, ok: (v) => typeof v === 'boolean' },
  light: { get: () => XR.hands.light, set: (v) => { XR.hands.light = v; }, ok: (v) => v === 'right' || v === 'left' },
  seat: { get: () => XR.seat.mode, set: (v) => { XR.seat.mode = v; }, ok: (v) => v === 'standing' || v === 'seated' },
};
const ROWS = [
  { key: 'turn', kind: 'pick', label: 'The right stick turns the view', pair: ['smooth', 'snap'], say: (v) => (v === 'snap' ? 'in steps' : 'smoothly') },
  { key: 'snap', kind: 'number', label: 'One step of the turn, degrees', lim: () => XR.settings.snap },
  { key: 'smooth', kind: 'number', label: 'Smooth turn, degrees a second', lim: () => XR.settings.smooth },
  { key: 'edge', kind: 'pick', label: 'Darkened edge while a stick moves the view', pair: [false, true], say: (v) => (v ? 'on' : 'off') },
  { key: 'buzz', kind: 'pick', label: 'Buzz in the hand when it reaches a thing', pair: [true, false], say: (v) => (v ? 'on' : 'off') },
  { key: 'light', kind: 'pick', label: 'The flashlight is in', pair: ['right', 'left'], say: (v) => `the ${v} hand` },
  { key: 'seat', kind: 'pick', label: 'You play', pair: ['standing', 'seated'], say: (v) => v },
  { kind: 'button', label: 'Done' },
];

// on(key): a row has just changed its value (index.js acts on 'light' and 'seat'); seat(): { by, head } the rise in force
// for a seated player and the head's height it was taken at, m (for the line under the rows)
export function makeSettings({ scene, on, seat }) {
  const S = XR.settings, T = XR.tune;
  const canvas = document.createElement('canvas');
  canvas.width = PX; canvas.height = Math.round(PX * S.height / S.width);
  const g = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(S.width, S.height), new THREE.MeshBasicMaterial({ map: tex, transparent: true, fog: false, toneMapped: false, depthTest: false, depthWrite: false }));
  mesh.name = 'xr settings'; mesh.visible = false; mesh.renderOrder = 1001; mesh.frustumCulled = false;
  scene.add(mesh);

  const state = { open: false, sel: 0, changes: 0, reads: 0, writes: 0, refused: 0, kept: {}, took: [] };
  let key = '', at = [0, 0], atY = 0, yawAt = 0, known = null;
  const rep = { y: { dir: 0, t: 0 }, x: { dir: 0, t: 0 } };
  const snapshot = () => Object.fromEntries(Object.keys(FIELDS).map((k) => [k, FIELDS[k].get()]));

  // A headset has come on: what the browser has kept is read (once a visit to the headset) and put in force, but for the
  // rows the page's address names. Answers the rows it changed.
  function begin() {
    state.took = [];
    let kept = null;
    try { state.reads++; kept = JSON.parse(window.localStorage.getItem(S.key) ?? 'null'); } catch { kept = null; }
    state.kept = {};
    if (kept && typeof kept === 'object') for (const k of Object.keys(FIELDS)) {
      if (!(k in kept) || !FIELDS[k].ok(kept[k])) continue;
      state.kept[k] = kept[k];
      if (asked.has(k) || FIELDS[k].get() === kept[k]) continue;
      FIELDS[k].set(kept[k]); state.took.push(k);
    }
    known = snapshot();
    return state.took;
  }
  // whatever has changed one of the kept numbers since it was last looked at (this board or the tuning board): written down
  function keep() {
    if (!known) return;
    const now = snapshot(); let any = false;
    for (const k of Object.keys(FIELDS)) if (now[k] !== known[k]) { state.kept[k] = now[k]; any = true; }
    known = now;
    if (!any) return;
    try { window.localStorage.setItem(S.key, JSON.stringify(state.kept)); state.writes++; } catch { state.refused++; }
  }

  const font = (px, bold) => { g.font = `${bold ? '700' : '400'} ${px}px system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`; };
  function fit(text, x, y, max, px, bold, align = 'left') {
    let p = px; font(p, bold);
    while (g.measureText(text).width > max && p > 12) { p -= 1; font(p, bold); }
    g.textAlign = align; g.fillText(text, x, y);
  }
  const valueOf = (r) => (r.kind === 'button' ? '' : r.kind === 'number' ? String(FIELDS[r.key].get()) : r.say(FIELDS[r.key].get()));
  // the lines under the rows: what the sticks and triggers do here, and for a seated player what was taken
  function notes() {
    const st = seat?.() ?? null, lines = [`Left stick: up and down to a row, left and right to change it. A trigger changes it too. ${XR.hands.light === 'left' ? 'B' : 'Y'}: put the board away.`];
    if (XR.seat.mode === 'seated' && st && Number.isFinite(st.head)) lines.push(`Seated: your head was ${st.head.toFixed(2)} m over the floor, and the view is raised by ${st.by.toFixed(2)} m. Sit as you will play, then set this row again.`);
    else lines.push('Kept in this browser for the next visit.');
    return lines;
  }
  function draw() {
    const W = canvas.width, H = canvas.height, pad = 34;
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(8, 9, 11, 0.92)'; g.fillRect(0, 0, W, H);
    g.strokeStyle = 'rgba(200, 196, 184, 0.35)'; g.lineWidth = 3; g.strokeRect(6, 6, W - 12, H - 12);
    g.textBaseline = 'middle';
    g.fillStyle = INK; fit('Settings', pad, 46, W - 2 * pad, 38, true);
    ROWS.forEach((r, k) => {
      const y = TOP + k * LINE + LINE / 2, sel = k === state.sel;
      if (sel) { g.fillStyle = 'rgba(230, 199, 154, 0.2)'; g.fillRect(pad - 12, y - LINE / 2 + 2, W - 2 * pad + 24, LINE - 4); }
      if (r.kind === 'button') {
        g.strokeStyle = sel ? GOLD : 'rgba(200, 196, 184, 0.5)'; g.lineWidth = sel ? 4 : 2; g.strokeRect(pad + 8, y - LINE / 2 + 7, W - 2 * pad - 16, LINE - 14);
        g.fillStyle = sel ? '#ffffff' : INK; fit(r.label, W / 2, y, W - 2 * pad - 60, 28, sel, 'center');
        return;
      }
      g.fillStyle = sel ? '#ffffff' : INK; fit(r.label, pad + 14, y, W - 2 * pad - 330, 28, false);
      g.fillStyle = sel ? GOLD : INK; fit(valueOf(r), W - pad - 38, y, 250, 28, sel, 'right');
      if (sel) { g.fillStyle = GOLD; tri(W - pad - 304, y, -1); tri(W - pad - 14, y, 1); }
    });
    g.fillStyle = DIM; g.textAlign = 'left';
    let y = TOP + ROWS.length * LINE + 30;
    for (const line of notes()) { fit(line, pad, y, W - 2 * pad, 22, false); y += 30; }
    tex.needsUpdate = true;
  }
  function tri(x, y, dx) { g.beginPath(); g.moveTo(x + dx * 9, y); g.lineTo(x - dx * 6, y - 9); g.lineTo(x - dx * 6, y + 9); g.closePath(); g.fill(); }
  const look = () => `${state.sel}|${ROWS.map(valueOf).join(',')}|${notes().join('|')}`;

  const move = (dir) => { state.sel = Math.max(0, Math.min(ROWS.length - 1, state.sel + dir)); };
  function setTo(r, v) {
    const f = FIELDS[r.key]; if (f.get() === v) return;
    f.set(v); state.changes++; keep(); on?.(r.key);
  }
  // the stick to one side: a row of two values takes the other at the push and no more; a number goes on while it is held
  function change(dir, first) {
    const r = ROWS[state.sel];
    if (r.kind === 'pick') { if (first) setTo(r, r.pair[dir > 0 ? 1 : 0]); }
    else if (r.kind === 'number') { const l = r.lim(), v = FIELDS[r.key].get(); setTo(r, Math.max(l.min, Math.min(l.max, Math.round((v + dir * l.step) / l.step) * l.step))); }
  }
  function press() {
    const r = ROWS[state.sel];
    if (r.kind === 'button') close();
    else if (r.kind === 'pick') { const v = FIELDS[r.key].get(); setTo(r, v === r.pair[0] ? r.pair[1] : r.pair[0]); }
  }
  function held1(r, dir, dt, act) {
    if (dir !== r.dir) { r.dir = dir; r.t = -T.again; if (dir) act(dir, true); return; }
    if (!dir) return;
    r.t += dt;
    if (r.t >= T.every) { r.t -= T.every; act(dir, false); }
  }
  function put(head, yaw) {
    mesh.position.set(head[0] - Math.sin(yaw) * S.far, Math.max(0.4, head[1] + S.up), head[2] - Math.cos(yaw) * S.far);
    mesh.rotation.set(0, yaw, 0); yawAt = yaw; at = [head[0], head[2]]; atY = head[1];
  }

  // once a picture. wish: the controllers (input.js); head [x, y, z] in the world, yaw of the head; title: is the game's
  // title up and the board free to come (not while the tuning board is up). Answers whether the board is up.
  function frame({ wish, dt, head, yaw, title }) {
    const d = Math.min(dt, 1 / 30);
    keep();                                           // (the tuning board's five rows of the headset's own are kept as well)
    if (!title) { if (state.open) close(); return false; }
    if (wish.settings) { if (state.open) close(); else { state.open = true; key = ''; state.sel = 0; put(head, yaw); } }
    if (!state.open) return false;
    const p = wish.panel, a = T.tilt;
    if (p.on) {                                       // (the picture after it came up: the stick and the triggers are the board's from then)
      held1(rep.y, p.y > a ? -1 : p.y < -a ? 1 : 0, d, move);
      held1(rep.x, Math.abs(p.y) > a ? 0 : p.x > a ? 1 : p.x < -a ? -1 : 0, d, change);
      if (p.any) press();
      if (!state.open) return false;
    }
    const k = look(); if (k !== key) { key = k; draw(); }
    let turn = yaw - yawAt; turn = Math.atan2(Math.sin(turn), Math.cos(turn));
    // put down again when the head has turned or gone away from it, or its height has changed at one go (seated, standing)
    if (Math.abs(turn) > S.turnAway * Math.PI / 180 || Math.hypot(head[0] - at[0], head[2] - at[1]) > S.walkAway || Math.abs(head[1] - atY) > 0.1) put(head, yaw);
    mesh.visible = true;
    return true;
  }
  function close() { state.open = false; mesh.visible = false; rep.x.dir = rep.y.dir = 0; }
  // the headset is off: nothing more is written down until the next one comes on
  function end() { close(); known = null; }
  // for the check: what is on the board
  function report() {
    const r = ROWS[state.sel];
    return { open: state.open, shown: mesh.visible, sel: state.sel, changes: state.changes, reads: state.reads, writes: state.writes, refused: state.refused,
      kept: { ...state.kept }, took: [...state.took], asked: [...asked],
      row: state.open ? { key: r.key ?? null, kind: r.kind, label: r.label, value: valueOf(r) } : null,
      rows: ROWS.map((x) => ({ key: x.key ?? null, kind: x.kind, label: x.label, value: valueOf(x) })), notes: notes(),
      now: snapshot(), at: mesh.visible ? { x: mesh.position.x, y: mesh.position.y, z: mesh.position.z } : null };
  }
  return { begin, frame, close, end, state, report, mesh };
}
