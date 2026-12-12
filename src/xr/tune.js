import * as THREE from 'three';
import { XR } from './numbers.js';

// The tuning panel in the headset.
// The panel is the game's own (src/game/tune.js): a page element with the presets, the "first night" switch, a number
// for every knob and the button that saves the night's log. A page element is not drawn in a headset, so this draws
// the same rows on a board in the world and works the page's own controls for the player: it sets the page's number
// field and tells it that it changed, or clicks the page's button. So every change goes the game's own way, is written
// in the night's log, and shows on the flat page as well. Nothing here knows what a knob means, and no word is VR's own.
//
//   A and B held together (XR.tune.hold seconds)   the panel comes up; held again, it goes
//   while it is up, the left hand is the panel's:
//     left stick up and down      to the row above or below (held: it goes on)
//     left stick left and right   a number down or up by one step (held: it goes on)
//     left trigger                presses a button row (a preset, the first-night switch, the save)
//   The player does not walk while it is up (the stick is busy); turning, the flashlight and the night go on.
//
// The board is put down in front of the head when it comes up and then stays where it is in the world.

const PX = 1024, LINE = 46, TOP = 78, FOOT = 112;
const GOLD = '#e6c79a', INK = '#e9e5d8', DIM = 'rgba(190, 186, 174, 0.8)';

// what the page's panel holds, in its own order
function readPanel(panel) {
  const rows = []; let title = '', note = null;
  const kids = [...panel.children];
  kids.forEach((el, k) => {
    if (el.tagName === 'BUTTON') rows.push({ kind: 'button', el, label: () => el.textContent });
    else if (el.tagName === 'LABEL') {
      const inp = el.querySelector('input');
      if (!inp) return;
      if (inp.type === 'checkbox') rows.push({ kind: 'check', el: inp, label: () => el.textContent.trim() });
      else rows.push({ kind: 'number', el: inp, label: () => el.querySelector('span')?.textContent ?? '' });
    } else if (el.tagName === 'DIV') {
      const bs = el.querySelectorAll('button');
      if (bs.length) for (const b of bs) rows.push({ kind: 'choice', el: b, label: () => b.textContent });
      else if (k === 0) title = el.textContent.replace(/\s*\(.*$/, '');      // the page adds which key hides it; a headset has no keys
      else if (k === kids.length - 1) note = el;                              // the line under the save button: it changes when a log is saved
      else rows.push({ kind: 'head', label: () => el.textContent });
    }
  });
  return { rows, title, note };
}
const chosen = (b) => /230,\s*199,\s*154|e6c79a/i.test(b.style.borderColor);   // the page marks the preset in force with this colour
// one step of a number: small numbers in small steps (the page's field takes any number)
const stepOf = (v) => { const a = Math.abs(v); return a <= 1 ? 0.05 : a < 10 ? 0.25 : a < 30 ? 1 : a < 100 ? 5 : 10; };
const tidy = (v) => Math.round(v * 100) / 100;

export function makeTune({ scene }) {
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

  const panel = () => document.getElementById('tuning');
  function load() { const p = panel(); state.has = !!p; if (p && (!model || model.panel !== p)) { model = { panel: p, ...readPanel(p) }; state.rows = model.rows.length; state.sel = model.rows.findIndex((r) => r.kind !== 'head'); } return !!p; }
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
    g.fillStyle = INK; fit(model.title, pad, 44, W - 2 * pad, 36, true);
    for (let k = first; k < Math.min(rows.length, first + n); k++) {
      const r = rows[k], y = TOP + (k - first) * LINE + LINE / 2, on = k === state.sel;
      if (on) { g.fillStyle = 'rgba(230, 199, 154, 0.2)'; g.fillRect(pad - 12, y - LINE / 2 + 2, W - 2 * pad + 24, LINE - 4); }
      if (r.kind === 'head') { g.fillStyle = GOLD; fit(r.label(), pad, y + 4, W - 2 * pad, 27, true); continue; }
      g.fillStyle = on ? '#ffffff' : INK;
      if (r.kind === 'number') {
        fit(r.label(), pad + 14, y, W - 2 * pad - 190, 27, false);
        g.fillStyle = on ? GOLD : INK; fit(r.el.value, W - pad - 34, y, 120, 28, on, 'right');
        if (on) { g.fillStyle = GOLD; tri(W - pad - 168, y, -1); tri(W - pad - 12, y, 1); }
      } else if (r.kind === 'check') {
        fit(r.label(), pad + 14, y, W - 2 * pad - 90, 27, false);
        g.strokeStyle = on ? GOLD : INK; g.lineWidth = 3; g.strokeRect(W - pad - 46, y - 13, 26, 26);
        if (r.el.checked) { g.fillStyle = GOLD; g.fillRect(W - pad - 40, y - 7, 14, 14); }
      } else {
        const mark = r.kind === 'choice' && chosen(r.el);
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
  const look = () => `${state.sel}|${model.note?.textContent ?? ''}|` + model.rows.map((r) => (r.kind === 'number' ? r.el.value : r.kind === 'check' ? (r.el.checked ? 1 : 0) : r.kind === 'choice' ? (chosen(r.el) ? 1 : 0) : '')).join(',');

  function move(dir) {
    const rows = model.rows; let k = state.sel;
    do { k += dir; } while (k >= 0 && k < rows.length && rows[k].kind === 'head');
    if (k >= 0 && k < rows.length) state.sel = k;
  }
  function change(dir) {
    const r = model.rows[state.sel]; if (!r || r.kind !== 'number') return;
    const v = Number(r.el.value); if (!Number.isFinite(v)) return;
    r.el.value = String(Math.max(0, tidy(v + dir * stepOf(dir > 0 ? v : v - 1e-9))));
    r.el.dispatchEvent(new Event('change'));            // the page's own way: into the numbers in force, the running night and its log
    state.changes++;
  }
  function press() {
    const r = model.rows[state.sel]; if (!r) return;
    if (r.kind === 'check') { r.el.checked = !r.el.checked; r.el.dispatchEvent(new Event('change')); state.presses++; }
    else if (r.kind === 'button' || r.kind === 'choice') { r.el.click(); state.presses++; }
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
    return { ...state, has: !!panel(), shown: mesh.visible, row: r ? { kind: r.kind, label: r.label(), value: r.kind === 'number' ? Number(r.el.value) : r.kind === 'check' ? r.el.checked : r.kind === 'choice' ? chosen(r.el) : null } : null,
      title: model?.title ?? '', note: model?.note?.textContent ?? '', first,
      at: mesh.visible ? { x: mesh.position.x, y: mesh.position.y, z: mesh.position.z } : null,
      labels: model ? model.rows.map((x) => x.label()) : [] };
  }
  return { frame, close, state, report, mesh };
}
