import * as THREE from 'three';
import { XR } from './numbers.js';

// Words in the world. The game's screens and prompts are page elements, and a page element is not drawn in a
// headset. This draws the same words on a flat board that stands in the world in front of the player.
// It writes nothing of its own: every line comes from the game (index.js reads game.screen() and game.screens).
//
// Comfort: a board is put down in front of the head and then stays where it is in the world. It is put down
// again only when the player has turned or walked far enough away from it (numbers in XR.words). It never rides
// on the head.

const PX = 1024;                                    // the board's drawing is PX wide; its height follows its shape

function makeBoard(scene, { width, height, name, px = PX }) {
  const canvas = document.createElement('canvas');
  canvas.width = px; canvas.height = Math.round(px * height / width);
  const g = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; tex.generateMipmaps = true;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, fog: false, toneMapped: false, depthTest: false, depthWrite: false });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
  mesh.name = name; mesh.visible = false; mesh.renderOrder = 1000; mesh.frustumCulled = false;
  scene.add(mesh);
  return { canvas, g, tex, mesh, key: null, placed: false, yaw: 0, at: [0, 0], fits: true, small: 1 };
}

// lines: [{ text, size (a share of the board's height), bold, dim }]
function wrap(g, text, max) {
  const out = []; let line = '';
  for (const word of String(text).split(/\s+/)) {
    const tryLine = line ? line + ' ' + word : word;
    if (line && g.measureText(tryLine).width > max) { out.push(line); line = word; } else line = tryLine;
  }
  if (line) out.push(line);
  return out;
}

function draw(board, lines, { back }) {
  const { canvas, g } = board, W = canvas.width, H = canvas.height, pad = W * 0.06;
  g.clearRect(0, 0, W, H);
  if (back) { g.fillStyle = 'rgba(8, 9, 11, 0.86)'; g.fillRect(0, 0, W, H); g.strokeStyle = 'rgba(200, 196, 184, 0.35)'; g.lineWidth = 3; g.strokeRect(6, 6, W - 12, H - 12); }
  // first measure, then draw centred top to bottom. Words that do not fit are written smaller until they do:
  // a line is never cut off at the board's edge.
  const room = H - pad * 0.8;
  let rows = [], total = 0, k = 1;
  for (;;) {
    rows = []; total = 0;
    for (const l of lines) {
      if (!l || !l.text) continue;
      const px = Math.max(8, Math.round(H * (l.size ?? 0.08) * k));
      g.font = `${l.bold ? '700' : '400'} ${px}px system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
      for (const t of wrap(g, l.text, W - 2 * pad)) rows.push({ t, px, font: g.font, dim: !!l.dim, gap: l.gap ?? 0.45 });
    }
    for (const r of rows) total += r.px * (1 + r.gap);
    if (rows.length) total -= rows.at(-1).px * rows.at(-1).gap;      // no gap under the last line
    if (total <= room || k < 0.4) break;
    k *= 0.92;
  }
  let y = Math.max(pad * 0.4, (H - total) / 2);
  g.textAlign = 'center'; g.textBaseline = 'top';
  for (const r of rows) {
    g.font = r.font;
    if (!back) { g.lineWidth = Math.max(4, r.px * 0.18); g.strokeStyle = 'rgba(0, 0, 0, 0.85)'; g.lineJoin = 'round'; g.strokeText(r.t, W / 2, y); }
    g.fillStyle = r.dim ? 'rgba(190, 186, 174, 0.8)' : '#e9e5d8';
    g.fillText(r.t, W / 2, y);
    y += r.px * (1 + r.gap);
  }
  board.tex.needsUpdate = true;
  board.fits = total <= room; board.small = k;
  return rows.length;
}

export function makeWords({ scene }) {
  const W = XR.words;
  const big = makeBoard(scene, { width: W.screen.width, height: W.screen.height, name: 'xr words screen' });
  const small = makeBoard(scene, { width: W.prompt.width, height: W.prompt.height, name: 'xr words prompt' });
  // a larger board for a long text (the probe's result, probe.js): made the first time it is asked for, so that a game
  // that never shows one has nothing of it in the scene
  let wide = null;
  const wideBoard = () => (wide ??= makeBoard(scene, { width: W.long.width, height: W.long.height, name: 'xr words long', px: 2048 }));
  const state = { screen: null, prompt: null, screenLines: [], promptLines: [] };   // what is up now, for the check

  function put(board, n, head, yaw) {
    // in front of the head, level, facing it
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
    board.mesh.position.set(head[0] + fx * n.far, Math.max(0.3, head[1] + n.up), head[2] + fz * n.far);
    board.mesh.rotation.set(0, yaw, 0);
    board.yaw = yaw; board.at = [head[0], head[2]]; board.placed = true;
  }
  function keep(board, n, head, yaw) {
    if (!board.mesh.visible) return;
    let d = yaw - board.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
    const moved = Math.hypot(head[0] - board.at[0], head[2] - board.at[1]);
    if (!board.placed || Math.abs(d) > n.turnAway * Math.PI / 180 || moved > n.walkAway) put(board, n, head, yaw);
  }
  function show(board, key, lines, back) {
    const text = JSON.stringify(lines);
    if (board.key === text) return false;
    board.key = text;
    const n = draw(board, lines, { back });
    board.mesh.visible = n > 0;
    return true;
  }

  // once a frame. screen: { key, lines, long } or null (long: on the larger board); prompt: { lines } or null;
  // head [x, y, z] in the world, yaw of the head
  function frame({ screen, prompt, head, yaw }) {
    const on = screen?.long ? wideBoard() : big, off = screen?.long ? big : wide;
    const hadScreen = on.mesh.visible, hadPrompt = small.mesh.visible;
    if (off) { off.mesh.visible = false; off.key = null; }
    if (screen && screen.lines.length) {
      const fresh = state.screen !== screen.key;
      show(on, null, screen.lines, true);
      if (fresh || !hadScreen) on.placed = false;
      state.screen = screen.key; state.screenLines = screen.lines.map((l) => l.text);
    } else { on.mesh.visible = false; on.key = null; state.screen = null; state.screenLines = []; }
    if (prompt && prompt.lines.length && !on.mesh.visible) {
      show(small, null, prompt.lines, false);
      if (!hadPrompt) small.placed = false;
      state.prompt = prompt.lines.map((l) => l.text).join(' | '); state.promptLines = prompt.lines.map((l) => l.text);
    } else { small.mesh.visible = false; small.key = null; state.prompt = null; state.promptLines = []; }
    keep(on, screen?.long ? W.long : W.screen, head, yaw); keep(small, W.prompt, head, yaw);
  }
  function hide() { big.mesh.visible = small.mesh.visible = false; big.key = small.key = null; if (wide) { wide.mesh.visible = false; wide.key = null; } state.screen = state.prompt = null; state.screenLines = []; state.promptLines = []; }
  // for the check: where a board is and how much of it is in front of the head
  function where() {
    // fits: every line is inside the board; small: how much smaller than its set size the writing had to be (1 = not at all)
    const one = (b) => (b.mesh.visible ? { x: b.mesh.position.x, y: b.mesh.position.y, z: b.mesh.position.z, yaw: b.yaw, fits: b.fits, small: b.small } : null);
    return { screen: one(wide?.mesh.visible ? wide : big), prompt: one(small) };
  }
  return { frame, hide, state, where, boards: { big, small } };
}
