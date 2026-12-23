import * as THREE from 'three';
import { XR } from './numbers.js';

// Words in the world. The game's screens and prompts are page elements, and a page element is not drawn in a
// headset. This draws the same words on a flat board that stands in the world in front of the player.
// It writes nothing of its own: every line comes from the game (index.js reads game.screen() and game.screens).
//
// Comfort: a board is put down in front of the head and then stays where it is in the world. It is put down
// again only when the player has turned or walked far enough away from it (numbers in XR.words). It never rides
// on the head. (Inside a hiding spot the prompt lies on the spot's dark shell and slides along it: see putInSpot.)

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
  return { canvas, g, tex, mesh, key: null, placed: false, yaw: 0, at: [0, 0], fits: true, small: 1, wall: -1, spot: -1, size: [width, height] };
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
  // (R628) the prompt's own numbers with the height of words.over, one set for each fault named there
  const OVER = Object.fromEntries(Object.entries(W.over ?? {}).map(([k, up]) => [k, { ...W.prompt, up }]));
  // a larger board for a long text (the probe's result, probe.js): made the first time it is asked for, so that a game
  // that never shows one has nothing of it in the scene
  let wide = null;
  const wideBoard = () => (wide ??= makeBoard(scene, { width: W.long.width, height: W.long.height, name: 'xr words long', px: 2048 }));
  const state = { screen: null, prompt: null, screenLines: [], promptLines: [] };   // what is up now, for the check
  let asideM = 0;       // (R584) m along the front wall's own right that index.js asks the prompt to keep from the opening's middle inside a spot (0: none)
  const aside = (m) => { asideM = +m || 0; };

  function put(board, n, head, yaw) {
    // in front of the head, level, facing it
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
    board.mesh.position.set(head[0] + fx * n.far, Math.max(0.3, head[1] + n.up), head[2] + fz * n.far);
    board.mesh.rotation.set(0, yaw, 0); board.mesh.scale.set(1, 1, 1);
    board.yaw = yaw; board.at = [head[0], head[2]]; board.placed = true; board.wall = -1; board.spot = -1; board.size = [n.width, n.height]; board.rest = board.mesh.position.y;
  }
  // Inside a hiding spot (hide.js) the prompt lies flat on the inside of the dark shell: no part of it lies in
  // the opening, so it is never in front of a creature seen through it (the lead, Dec 13, 7:03 AM MT; Brandon: "I do not like
  // the idea of your eyes, not being able to see an enemy"). On the wall with the opening it lies in the black next to the
  // opening, past its soft edge, and always under it (the lead, Dec 13, 11:18 AM MT): the page keeps its prompt under the
  // opening on the lower black, and a hidden player looks level or down, not up. Until xr-27 it took the place nearest the
  // middle of the view, under or over, and a lower band (82, 88) would have sent it over the opening. It
  // is in the opening's own plane, so no lean of the head brings it in front of the opening. With the head turned to another
  // wall of the shell it lies on that wall, low in the view; a line from inside the shell through a side or the back never
  // reaches the opening. It is drawn smaller by as much as it is nearer, so the words take the same share of the view.
  // (xr-32; the lead, Dec 13, 8:12 PM MT) On its wall the board slides with the turn of the head, so that it stays under the
  // middle of the view: Brandon walks the night in the headset, and the one line that tells him how to get out is to be whole
  // wherever he looks. Until xr-32 it lay under the middle of the opening and stayed, and a head turned 45 degrees had one end
  // of it outside the eye's picture. It still lies flat on the shell, in the wall's own plane (on the wall with the opening:
  // in the black under it, past its soft edge, so no part of it is ever in the opening), and it stops at the wall's ends.
  // Only along the wall: its height does not follow the head. The wall is the one the middle of the view falls on; it
  // changes at the shell's corners (from the wall with the opening: 55.7 degrees of turn with the band's opening; the old
  // rule went to the next wall at 55 degrees and came back at 35, and a board that stayed on a side wall would be cut in a
  // head turned back to 40), and a board at a corner stays on its wall until the view's middle is `edge` metres past the
  // corner, so that it does not jump to and fro there. On the sides and the back it slides the same way, low in the view.
  // It moves along with the middle of the view, so to the eye it stands still under it until the wall ends. It moves
  // nothing but itself: the view is the head's own, and the opening and the shell stay where they are in the world.
  // sh: hide.js's state (place, look, room, over, under, left, right, soft); head: [x, y, z] on the map; yaw: the head's turn.
  const WALLS = ['front', 'left', 'back', 'right'], turnOf = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  function putInSpot(board, n, sh, head, yaw) {
    const I = W.inSpot, far = XR.hide.far, R = sh.room, hx = head[0] - sh.place[0], hz = head[2] - sh.place[2];
    // wall k (0 the one with the opening, then round to the left): how far it is from the spot's place, from where to where it
    // reaches along itself (to its own right), and where the middle of the view meets it (null: the head looks away from it)
    const wall = (k) => {
      const a = sh.look + k * Math.PI / 2, fx = -Math.sin(a), fz = -Math.cos(a), rx = Math.cos(a), rz = -Math.sin(a), d = turnOf(yaw - a);
      const dist = k === 0 ? far : R, ends = k === 1 ? [-R, far] : k === 3 ? [-far, R] : [-R, R], gone = dist - (hx * fx + hz * fz);
      const u = Math.cos(d) > 1e-3 && gone > 0 ? hx * rx + hz * rz - gone * Math.tan(d) : null;
      return { k, a, fx, fz, rx, rz, dist, ends, u };
    };
    const on = (w, more) => w.u !== null && w.u >= w.ends[0] - more && w.u <= w.ends[1] + more;
    let w = board.spot === sh.i && board.wall >= 0 ? wall(board.wall) : null;
    if (!w || !on(w, I.edge)) w = [0, 1, 2, 3].map(wall).find((q) => on(q, 0)) ?? w ?? wall(((Math.round(turnOf(yaw - sh.look) / (Math.PI / 2)) % 4) + 4) % 4);
    const s = w.dist / n.far, wide = n.width * s, high = n.height * s;
    const v = w.k === 0 ? -(sh.under + sh.soft.under + I.gap + high / 2) : n.up * s;   // under the opening, its top edge `gap` under the end of the soft edge; on another wall: low in the view
    const c0 = Math.min(w.ends[1] - wide / 2, Math.max(w.ends[0] + wide / 2, w.u ?? 0));  // under the middle of the view, as far as the wall goes
    // (R584) on the wall with the opening, while a side is asked: the middle is held at least `asideM` to that side of the opening's middle with the head turned less than
    // clearTurn[0] degrees from the opening; from there to clearTurn[1] the hold lets go smoothly, and past it the board slides as before (xr-32)
    const T = I.clearTurn, t = w.k === 0 && asideM && T ? Math.min(1, Math.max(0, (T[1] - Math.abs(turnOf(yaw - w.a)) * 180 / Math.PI) / (T[1] - T[0]))) : 0;
    const c = c0 + t * t * (3 - 2 * t) * ((asideM > 0 ? Math.max(c0, asideM) : Math.min(c0, asideM)) - c0);
    board.mesh.position.set(sh.place[0] + w.fx * w.dist + w.rx * c, sh.place[1] + v, sh.place[2] + w.fz * w.dist + w.rz * c);
    board.mesh.rotation.set(0, w.a, 0); board.mesh.scale.set(s, s, 1);
    board.yaw = w.a; board.at = [sh.place[0], sh.place[2]]; board.placed = true; board.wall = w.k; board.spot = sh.i; board.size = [wide, high]; board.along = c;
  }
  function keep(board, n, head, yaw, turn = n.turnAway, level = 0, lens = null) {
    if (!board.mesh.visible) return;
    let d = yaw - board.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
    const moved = Math.hypot(head[0] - board.at[0], head[2] - board.at[1]);
    if (!board.placed || Math.abs(d) > turn * Math.PI / 180 || moved > n.walkAway) put(board, n, head, yaw);
    // (R627) with a level asked: the board is no more than 'level' m over or under its own height under the eye; past that it comes along with the eye: no step, no easing
    if (level > 0) { const y = Math.max(0.3, head[1] + n.up); board.mesh.position.y = Math.min(y + level, Math.max(y - level, board.mesh.position.y)); }
    // (R628) with a lens given (the tan of the highest angle over level the eye still sees): the board's top edge stays inside it, and never over the height it was put down at (board.rest). `ahead` is how far in front of the head the board's middle lies; with the head turned from the board, the end of the edge that would leave first is sin(turn) times half the width nearer (or, under level, further)
    if (lens !== null) { const p = board.mesh.position, ahead = (p.x - head[0]) * -Math.sin(yaw) + (p.z - head[2]) * -Math.cos(yaw); p.y = Math.min(board.rest, head[1] + ahead * lens - Math.abs(Math.sin(d) * lens) * n.width / 2 - n.height / 2); }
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
  // head [x, y, z] in the world, yaw of the head; shell: hide.js's state while the dark shell of a hiding spot is up, else null
  function frame({ screen, prompt, head, yaw, shell = null, about = null, at = null, lens = null }) {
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
    keep(on, screen?.long ? W.long : W.screen, head, yaw);
    if (shell && small.mesh.visible) putInSpot(small, W.prompt, shell, head, yaw);
    else { if (small.spot >= 0) small.placed = false; const pn = OVER[about] ?? W.prompt; if ((small.up ?? W.prompt.up) !== pn.up) { small.up = pn.up; small.placed = false; } keep(small, pn, head, yaw, W.sooner?.[about] ?? W.prompt.turnAway, W.level?.[at] ?? 0, pn === W.prompt ? null : lens); }      // out of the spot: in front of the head again
  }
  // R507: the tablet's camera picture is drawn inside the game's frame() (src/game/tablet.js), of the whole scene, and the prompt
  // of the picture before is still up then: the camera photographed it. `run` is asked with the prompt's board left out of
  // any drawing, and the board is put back as it was whatever `run` does (also when it throws): before words.frame() reads
  // it and before the eyes are drawn. Only the one switch is touched: not the board's place, words, key or state. With no
  // prompt up nothing is touched at all.
  function offCamera(run) {
    const was = small.mesh.visible;
    if (!was) return run();
    small.mesh.visible = false;
    try { return run(); } finally { small.mesh.visible = was; }
  }
  function hide() { big.mesh.visible = small.mesh.visible = false; big.key = small.key = null; if (wide) { wide.mesh.visible = false; wide.key = null; } state.screen = state.prompt = null; state.screenLines = []; state.promptLines = []; }
  // for the check: where a board is and how much of it is in front of the head
  function where() {
    // fits: every line is inside the board; small: how much smaller than its set size the writing had to be (1 = not at all)
    // wall: the wall of a hiding spot's dark shell it lies on (null outside one); wide, high: its size as it stands, m
    const one = (b) => (b.mesh.visible ? { x: b.mesh.position.x, y: b.mesh.position.y, z: b.mesh.position.z, yaw: b.yaw, fits: b.fits, small: b.small, wall: b.wall < 0 ? null : WALLS[b.wall], wide: b.size[0], high: b.size[1] } : null);
    return { screen: one(wide?.mesh.visible ? wide : big), prompt: one(small) };
  }
  return { frame, hide, offCamera, state, where, aside, boards: { big, small } };
}
