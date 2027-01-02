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
  // Treat timers, the shift clock with its separator and each short grip
  // motion as units. Wrap before "pull 20 cm", not before the "cm".
  const words = String(text).match(/\(\d+(?:\.\d+)? s\)|(?:· )?(?:\d{1,2}:\d{2} \/ \d{1,2} AM|Opens loudly|\d+ cm to exit)|(?:pull |push |slide (?:left|right) )?\d+ cm\b|\S+/g) ?? [];
  for (const word of words) {
    const tryLine = line ? line + ' ' + word : word;
    if (line && g.measureText(tryLine).width > max) {
      out.push(line);
      line = word.replace(/^· /, '');
    } else line = tryLine;
  }
  if (line) out.push(line);
  return out;
}

// A report such as "... 3 of 3 faults fixed." can end in a row of one
// word. Find a narrower wrap with the same row count. Never shorten the
// text or reduce its size to balance it. Only runs on a changed report.
function balance(g, text, width, rows) {
  if (rows.length < 2) return rows;
  let lo = 0, hi = width;
  while (hi - lo > 1) {
    const mid = (lo + hi) / 2, test = wrap(g, text, mid);
    if (test.length > rows.length) lo = mid;
    else { hi = mid; rows = test; }
  }
  return rows;
}

// The shift board uses the same world anchor as the old title. Only the
// ink changes on a button edge; neither the controls nor the report move.
function drawTitle(board, lines) {
  const { canvas, g } = board, W = canvas.width, H = canvas.height;
  const margin = 44, width = W - 2 * margin;
  const gold = '#ebc68b', ivory = '#faf3df', rule = '#96794c';
  const entry = role => lines.find(l => l.role === role);
  const controls = lines.filter(l => l.role === 'control');
  const result = entry('report'), tip = entry('tip');
  let scale = 1, fits = true;
  g.save();
  g.clearRect(0, 0, W, H);
  g.fillStyle = 'rgba(9, 15, 17, .96)';
  g.fillRect(0, 0, W, H);
  g.strokeStyle = rule; g.lineWidth = 3; g.strokeRect(9, 9, W - 18, H - 18);
  g.textBaseline = 'middle';
  const font = (px, weight = 400, face = 'Arial, sans-serif') => { g.font = `${weight} ${px}px ${face}`; };
  const text = (str, y, ink, x = W / 2, align = 'center') => {
    g.fillStyle = ink; g.textAlign = align; g.fillText(str, x, y);
  };
  function fit(str, px, room, weight, face) {
    let size = px;
    font(size, weight, face);
    while (size > 16 && g.measureText(str).width > room) font(--size, weight, face);
    fits &&= g.measureText(str).width <= room;
    scale = Math.min(scale, size / px);
    return size;
  }
  const action = entry('action');
  const name = entry('name').text, heading = action ? 48 : 58;
  fit(name, 52, width * .76, 700, 'Georgia, "Times New Roman", serif');
  text(name, heading, ivory);
  const side = Math.floor((width - g.measureText(name).width) / 2 - 28);
  g.fillStyle = rule;
  g.fillRect(margin, heading - 2, side, 3); g.fillRect(W - margin - side, heading - 2, side, 3);

  // A cue always states the action; the color isn't needed to play.
  function cue(line, y, x = margin, room = width) {
    if (!line) return;
    const ready = line.state === 'ready', wait = line.state === 'wait' || line.state === 'paused';
    const setting = line.role === 'turn';
    const ink = ready ? '#a6ffca' : wait ? ivory : setting ? gold : '#ffd18a';
    g.fillStyle = ready ? '#13372c' : wait ? '#222a2b' : setting ? '#302618' : '#422c18';
    g.fillRect(x, y - 31, room, 62);
    g.fillStyle = ink; g.fillRect(x, y - 31, 6, 62);
    fit(line.text, 41, room - 46, 700);
    text(line.text, y + 2, ink, x + room / 2);
  }
  if (result) {
    // Reserve both action slots even while a button is settling. Give
    // long reports (three outstanding repairs) the full space above.
    const [headline, ...repairs] = result.text.split('\n');
    const groups = [{ lines: [headline], size: 41, weight: 700, ink: gold }];
    if (repairs.length) groups.push({ lines: repairs, size: 36, weight: 700, ink: ivory });
    if (tip) groups.push({ lines: tip.text.split('\n'), size: 34, weight: 400, ink: ivory });
    const top = 92, bottom = H - 235;
    let height, k = 1;
    do {
      height = 16 * (groups.length - 1);
      for (const group of groups) {
        const px = Math.round(group.size * k);
        font(px, group.weight); group.font = g.font; group.lineHeight = Math.ceil(px * 1.18);
        // Keep the next attempt's controls on their own lines, above
        // the buttons that actually work on this screen.
        group.rows = group.lines.flatMap(row => balance(g, row, width, wrap(g, row, width)));
        height += group.lineHeight * group.rows.length;
      }
      if (height <= bottom - top || k < .55) break;
      k *= .95;
    } while (true);
    scale = Math.min(scale, k); fits &&= height <= bottom - top;
    let y = top + (bottom - top - height) / 2;
    for (const group of groups) {
      g.font = group.font;
      for (const row of group.rows) {
        fits &&= g.measureText(row).width <= width;
        text(row, y + group.lineHeight / 2, group.ink);
        y += group.lineHeight;
      }
      y += 16;
    }
    cue(entry('retry'), H - 188);
    cue(entry('start'), H - 115);
    const settings = entry('settings');
    if (settings) { fit(settings.text, 32, width, 700); text(settings.text, H - 46, gold); }
  } else {
    const goal = entry('goal');
    if (goal) { fit(goal.text, 35, width); text(goal.text, action ? 98 : 115, ivory); }
    // Escape and repair actions share the gold line. Leave the room and
    // all seven control rows in view.
    if (action) {
      fit(action.text, 36, width, 700);
      text(action.text, 141, gold);
    }
    const actionY = action ? 207 : 181;
    const turn = entry('turn');
    if (turn) {
      // Fixed slots: switching the mode changes the words, not the layout.
      const resume = Math.round(width * .43), gap = 16;
      cue(entry('start'), actionY, margin, resume);
      cue(turn, actionY, margin + resume + gap, width - resume - gap);
    } else cue(entry('start'), actionY);
    // Keep the pause-only buttons together above the in-play controls.
    // The volume readout has its own slot so it never moves the guide.
    const volume = entry('volume');
    if (volume) {
      g.fillStyle = '#20282b';
      g.fillRect(margin, actionY + 39, width, 46);
      fit(volume.text, 33, width - 32, 700);
      text(volume.text, actionY + 64, ivory);
    }
    // One column for the input and one for its action. Measure the
    // physical hand names again when the player swaps the flashlight.
    const rows = controls.map(l => {
      const i = l.text.indexOf(': ');
      return i < 0 ? ['', l.text] : [l.text.slice(0, i + 1), l.text.slice(i + 2)];
    });
    const top = actionY + (volume ? 94 : 41);
    const stride = (H - top - 28) / Math.max(1, rows.length);
    const px = Math.min(32, Math.floor(stride * .83));
    font(px, 700);
    const split = margin + Math.ceil(Math.max(0, ...rows.map(([key]) => g.measureText(key).width))) + 28;
    const valueSize = Math.min(px, ...rows.map(([, value]) => fit(value, px, W - margin - split)));
    for (const [i, [key, value]] of rows.entries()) {
      const y = top + stride * (i + .5);
      font(px, 700); text(key, y, gold, margin, 'left');
      font(valueSize); text(value, y, ivory, split, 'left');
    }
  }
  g.restore();
  board.fits = fits; board.small = scale;
  board.tex.needsUpdate = true;
  return lines.length;
}

function draw(board, lines, { back }) {
  const { canvas, g } = board, W = canvas.width, H = canvas.height, pad = W * 0.06;
  g.clearRect(0, 0, W, H);
  // first measure, then draw centred top to bottom. Words that do not fit are written smaller until they do:
  // a line is never cut off at the board's edge.
  const room = H - pad * 0.8;
  let rows = [], total = 0, k = 1;
  for (;;) {
    rows = []; total = 0;
    let splitControl = false;
    for (const l of lines) {
      if (!l || !l.text) continue;
      const px = Math.max(8, Math.round(H * (l.size ?? 0.08) * k));
      g.font = `${l.bold ? '700' : '400'} ${px}px system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
      const width = W - 2 * pad, wrapped = wrap(g, l.text, width);
      // Don't strand "off" or the hand name on its own row at a switch.
      // Try two smaller sizes before wrapping a genuinely long instruction.
      if (l.oneRow && wrapped.length > 1 && k > 0.85) splitControl = true;
      const group = l.balance ? balance(g, l.text, width, wrapped) : wrapped;
      for (const t of group) rows.push({ t, px, font: g.font, dim: !!l.dim, ink: l.ink, left: l.left, gap: l.gap ?? 0.45 });
      if (group.length && l.after != null) rows.at(-1).gap = l.after;
    }
    for (const r of rows) total += r.px * (1 + r.gap);
    if (rows.length) total -= rows.at(-1).px * rows.at(-1).gap;      // no gap under the last line
    if ((!splitControl && total <= room) || k < 0.4) break;
    k *= 0.92;
  }
  let y = Math.max(pad * 0.4, (H - total) / 2);
  if (back) {
    // Trim empty space, not type. Other screens keep their full backing.
    const x = back === true ? 0 : back.side;
    const t = back === true ? 0 : Math.max(0, Math.min(back.top, Math.floor(y - back.pad)));
    g.fillStyle = 'rgba(8, 9, 11, 0.86)'; g.fillRect(x, t, W - 2 * x, H - 2 * t);
    g.strokeStyle = 'rgba(200, 196, 184, 0.35)'; g.lineWidth = 3;
    g.strokeRect(x + 6, t + 6, W - 2 * x - 12, H - 2 * t - 12);
  }
  g.textAlign = 'center'; g.textBaseline = 'top';
  for (const r of rows) {
    g.font = r.font;
    if (!back) { g.lineWidth = Math.max(4, r.px * 0.18); g.strokeStyle = 'rgba(0, 0, 0, 0.85)'; g.lineJoin = 'round'; g.strokeText(r.t, W / 2, y); }
    g.textAlign = r.left ? 'left' : 'center';
    g.fillStyle = r.ink ?? (r.dim ? 'rgba(190, 186, 174, 0.8)' : '#e9e5d8');
    g.fillText(r.t, r.left ? pad : W / 2, y);
    y += r.px * (1 + r.gap);
  }
  board.tex.needsUpdate = true;
  board.fits = total <= room; board.small = k;
  return rows.length;
}

// R687. Keep the same prompt texture and the full instruction. Compensate
// for the flatter plane in the canvas, not by stretching the letters.
function drawSill(board, lines, aspect) {
  const { canvas, g } = board, width = canvas.width, height = width / aspect;
  const rowHeight = height / lines.length, start = Math.round(rowHeight * 0.75);
  g.clearRect(0, 0, width, canvas.height);
  g.save();
  g.scale(1, canvas.height / height);
  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  g.lineJoin = 'round'; g.strokeStyle = 'rgba(0, 0, 0, 0.85)';
  board.fits = true; board.small = 1;
  for (const [i, { text, ink, bold, dim }] of lines.entries()) {
    let px = start, m, fits;
    for (; px >= 8; px--) {
      g.font = `${bold ? 700 : 400} ${px}px system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`;
      m = g.measureText(text);
      g.lineWidth = px * 0.18;
      fits = Math.max(m.actualBoundingBoxLeft, m.actualBoundingBoxRight) * 2 + g.lineWidth <= width - 16 &&
        m.actualBoundingBoxAscent + m.actualBoundingBoxDescent + g.lineWidth <= rowHeight - 8;
      if (fits || px === 8) break;
    }
    const y = i * rowHeight + (rowHeight + m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
    g.fillStyle = ink ?? (dim ? 'rgba(190, 186, 174, 0.8)' : '#e9e5d8');
    g.strokeText(text, width / 2, y); g.fillText(text, width / 2, y);
    board.fits &&= fits; board.small = Math.min(board.small, px / start);
  }
  g.restore();
  board.tex.needsUpdate = true;
  return lines.length;
}

// The upper and lower rims can be different in each eye. Use the
// tighter projection at each end, even when looking up at a beacon.
export function promptLens(cameras, pitch, raised, cover) {
  if (!cameras[0]) return null;
  const a = cameras[0].projectionMatrix.elements, b = cameras[1]?.projectionMatrix.elements ?? a;
  const inset = THREE.MathUtils.degToRad(raised ? XR.words.raised.inset : cover ? XR.words.coverInset : XR.words.prompt.inset);
  const top = pitch + Math.atan(Math.min((1 + a[9]) / a[5], (1 + b[9]) / b[5])) - inset;
  const bottom = pitch - Math.atan(Math.min((1 - a[9]) / a[5], (1 - b[9]) / b[5])) + inset;
  // A rim beyond vertical can't clip an upright board in front of us.
  return { top: top < 1.5 ? Math.tan(top) : null, bottom: bottom > -1.5 ? Math.tan(bottom) : null };
}

// Focus ends at green, but a later alarm can arrive while the guard
// still faces the same panel. Reuse its two anchors until turning away.
export function facingFixedPanel(head, jobs, faults, reach) {
  for (const fault of faults) {
    if (!(fault.fixedAt >= 0) || !XR.words.panelLine.jobs.includes(fault.code)) continue;
    const panel = jobs.find(j => j.code === fault.code);
    if (!panel) continue;
    const dx = head.hx - panel.wx, dz = head.hz - panel.wz;
    const d = Math.hypot(dx, dz);
    if (d <= reach && dx * Math.sin(head.look) + dz * Math.cos(head.look) >= d * Math.SQRT1_2)
      return panel.code;
  }
  return null;
}

// A brief pickup offer shares the low turn, not the space occupied
// by the door sign. Looking down to take it or gripping it lifts the
// words above the hand. A hunter warning always has the high slot.
export function raisedPrompt(w, loadLine, holding, pitch) {
  return w.hunterCue || (loadLine && (!w.routeCue || holding >= 0 || pitch <= -Math.PI / 6));
}

export function makeWords({ scene, hides = [] }) {
  const W = XR.words;
  // Height of the prompt between the hand and the entrance sign.
  // A closed spot has no open grip (at), only a refusal (about).
  const limits = { H1: 1.66, H3: 1.66, H4: 1.57, H6: 1.66, H7: 1.57, H8: 1.66, H10: 1.66,
    H12: 1.57, H13: 1.57, H14: 1.66, H15: 1.57, H16: 1.66,
    H18: 1.66, H19: 1.57, H20: 1.66, H21: 1.57, H22: 1.66 };
  const plates = new Map();
  for (const h of hides) {
    const limit = limits[h.code];
    if (limit == null) continue;
    const plate = { x: h.x, z: h.z, limit };
    plates.set(h.code, plate);
    plates.set(h.code + ' shut', plate);
  }
  const van = hides.find(h => h.code === 'H2');
  const trolley = hides.find(h => h.code === 'H9');
  const lid = hides.find(h => h.code === 'H17');
  const toVan = van && Math.atan2(van.ex - van.x, van.ez - van.z);
  const title = { ...W.screen, scale: W.titleScale };
  const guide = { ...title, turnAway: 12, walkAway: 0.22 };
  const closing = { ...W.screen, up: W.closing.up };
  const big = makeBoard(scene, { width: W.screen.width, height: W.screen.height, name: 'xr words screen' });
  const small = makeBoard(scene, { width: W.prompt.width, height: W.prompt.height, name: 'xr words prompt' });
  // (R628) the prompt's own numbers with the height of words.over, one set for each fault named there
  const OVER = Object.fromEntries(Object.entries(W.over ?? {}).map(([k, up]) => [k, { ...W.prompt, up }]));
  // Slot identity keeps the board steady between frames, even when the
  // live text changes. Build each layout once, not on each head sample.
  const repairLines = Object.fromEntries(W.panelLine.jobs.map(code =>
    [code, { ...W.panelLine, ...W.panelLine.stations[code] }]));
  repairLines.J7 = W.caseLine;
  // (R647) the prompt's own numbers with the height of words.lifted
  const LIFT = { ...W.prompt, up: W.lifted ?? W.prompt.up };
  const COVER = { ...W.prompt, up: 0.285, turnAway: 22, walkAway: 0.25 };
  // The HIDE crown rises through the high slot on the sprint past
  // the armour. Keep the turn below both arrows, then give the grip
  // its own position as soon as the guard reaches the door.
  const SENTRY_ROUTE = { ...COVER, up: -.42, walkAway: .2 };
  // Leaving the Workshop, read between the Service lintel and the
  // green trolley arrow. The usual high slot covers the doorway name.
  const TROLLEY_ROUTE = { ...COVER, far: 1.32, up: .12, walkAway: .2 };
  // On the diagonal from the pots the entrance sign is in view before
  // the grip is offered. Leave room for both the sign and the brass pull.
  const LID_ROUTE = { ...COVER };
  function facingLid(head, yaw, near = small.layout === LID_ROUTE) {
    const dx = head[0] - lid.x, dz = head[2] - lid.z, d = Math.hypot(dx, dz);
    return d < (near ? 3.2 : 3) &&
      dx * Math.sin(yaw) + dz * Math.cos(yaw) > d * (near ? .5 : Math.SQRT1_2);
  }
  // From a crouch the upper slot crosses the HIDE plate. Use the
  // clear strip of canvas between the 0.80 m grip and 1.30 m sign.
  const LOW_TROLLEY = { ...COVER, fixedY: 1.03 };
  // A switch takes over from the compass on the turn through a door.
  // Start it square to the player; keep it still until the next step
  // or turn would take the controller name out of view.
  const SWITCH = { ...W.prompt, turnAway: 18, walkAway: 0.25 };
  // The destination changes from a doorway to the repair as the guard
  // turns into a room. Keep normal walking stability on straight runs.
  const ROUTE = { ...W.prompt, turnAway: SWITCH.turnAway };
  const RAISED = { ...W.prompt, ...W.raised };
  // a larger board for a long text (the probe's result, probe.js): made the first time it is asked for, so that a game
  // that never shows one has nothing of it in the scene
  let wide = null;
  const wideBoard = () => (wide ??= makeBoard(scene, { width: W.long.width, height: W.long.height, name: 'xr words long', px: 2048 }));
  const state = { screen: null, prompt: null, screenLines: [], promptLines: [] };   // what is up now, for the check
  let asideM = 0, asideTurn = null, peekSlope = 0;
  let dockIs = null;    // (R639) the game's tablet for the prompt, as index.js finds it in this picture: { slab: its eight corners, head: the middle of the eyes (both in the world), whole(points, lim) }, or null
  const dockAt = (d) => { dockIs = W.dock && d ? d : null; };
  // (R647) lift: the timed line the prompt's board is lifted for, or null. index.js gives that line's own end (the body's saidUntil) while it stands alone, else null, and whether the game's tablet is drawn. It is taken only in the picture the line comes up in, with the tablet drawn, and kept while the same line stands alone: a line that begins anew (another end) and one that had company in between are not lifted
  let lift = null, lone = false;
  const liftAt = (key, tablet) => { if (key === null || W.lifted == null) { lift = null; lone = false; } else { if (!lone) lift = tablet ? key : null; else if (lift !== key) lift = null; lone = true; } };
  const aside = (m, turn = null, slope = 0) => { asideM = m; asideTurn = turn; peekSlope = slope; };

  function put(board, n, head, yaw) {
    // in front of the head, level, facing it
    const fx = -Math.sin(yaw), fz = -Math.cos(yaw);
    // Aim halfway from eye level to the middle of the clear strip.
    // Only set it when placing the anchor, before the two-lens clamp.
    let y = n === LID_ROUTE ? (head[1] + 1.55) / 2 : head[1] + n.up;
    if (n === TROLLEY_ROUTE) {
      // Raise the next anchor as the lintel clears. By the threshold
      // the arrow fills the view and the ordinary high slot fits again.
      const approach = THREE.MathUtils.smoothstep(trolley.z - head[2], 1, 4);
      y = head[1] + THREE.MathUtils.lerp(COVER.up, n.up + (1.62 - head[1]) * .28, approach);
    }
    board.mesh.position.set(head[0] + fx * n.far, Math.max(0.3, y), head[2] + fz * n.far);
    const scale = n.scale ?? 1;
    board.mesh.rotation.set(0, yaw, 0); board.mesh.scale.set(scale, scale, 1);
    board.yaw = yaw; board.at = [head[0], head[2]]; board.placed = true; board.wall = -1; board.spot = -1; board.size = [n.width * scale, n.height * scale]; board.rest = board.mesh.position.y;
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
  // Only along the wall, except to clear a visible tablet. The wall is the one the middle of the view falls on; it
  // changes at the shell's corners (from the wall with the opening: 55.7 degrees of turn with the band's opening; the old
  // rule went to the next wall at 55 degrees and came back at 35, and a board that stayed on a side wall would be cut in a
  // head turned back to 40), and a board at a corner stays on its wall until the view's middle is `edge` metres past the
  // corner, so that it does not jump to and fro there. On the sides and the back it slides the same way, low in the view.
  // It moves along with the middle of the view, so to the eye it stands still under it until the wall ends. It moves
  // nothing but itself: the view is the head's own, and the opening and the shell stay where they are in the world.
  // sh: hide.js's state (place, look, room, over, under, left, right, soft); head: [x, y, z] on the map; yaw: the head's turn.
  const WALLS = ['front', 'left', 'back', 'right'], turnOf = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  function putInSpot(board, n, sh, head, yaw, sill) {
    const I = W.inSpot, far = XR.hide.far, R = sh.room, hx = head[0] - sh.place[0], hz = head[2] - sh.place[2];
    // wall k (0 the one with the opening, then round to the left): how far it is from the spot's place, from where to where it
    // reaches along itself (to its own right), and where the middle of the view meets it (null: the head looks away from it)
    const wall = (k, a = sh.look + k * Math.PI / 2, dist = k === 0 ? far : R) => {
      const fx = -Math.sin(a), fz = -Math.cos(a), rx = Math.cos(a), rz = -Math.sin(a), d = turnOf(yaw - a);
      const ends = k === 1 ? [-R, far] : k === 3 ? [-far, R] : [-R, R], gone = dist - (hx * fx + hz * fz);
      const u = Math.cos(d) > 1e-3 && gone > 0 ? hx * rx + hz * rz - gone * Math.tan(d) : null;
      return { k, a, fx, fz, rx, rz, dist, ends, u, gone };
    };
    const on = (w, more) => w.u !== null && w.u >= w.ends[0] - more && w.u <= w.ends[1] + more;
    let w = board.spot === sh.i && board.wall >= 0 ? wall(board.wall) : null;
    if (!w || !on(w, I.edge)) w = [0, 1, 2, 3].map(k => wall(k)).find((q) => on(q, 0)) ?? w ?? wall(((Math.round(turnOf(yaw - sh.look) / (Math.PI / 2)) % 4) + 4) % 4);
    // Keep the alert and the push distance on separate rows when the
    // player turns toward a side vent. Only the front has a moving grip.
    const strip = (w.k === 0 || sill?.shape.twoRows) ? sill?.shape : null;
    const rail = w.k === 0 && asideM && strip?.rail;
    // Use the other end of the rail when looking past an exit bar;
    // never sweep the lettering across the working hand.
    let railEnd = 0;
    if (rail) {
      const side = Math.sign(asideM), turn = side * turnOf(yaw - sh.look);
      // Leaning in changes the angles to the two ends of the stroke.
      // The largest angle is at rest for a push, at full travel for
      // a slide. Anchor to the stroke, not to the moving grip.
      const lean = THREE.MathUtils.clamp(far - w.gone, 0, XR.hide.leanFrom);
      const rod = XR.way.inside, radius = XR.way.bar.thick * .62;
      const change = (x, d) => Math.atan2(x, d - lean) - Math.atan2(x, d);
      const near = change(rod.aside + radius + (rail.slide ? rod.push : 0), rod.far - radius);
      const deep = change(rod.aside - radius, rod.far + radius + (rail.slide ? 0 : rod.push));
      const swap = board.wing && board.spot === sh.i ? rail.back : rail.turn;
      board.wing = turn >= THREE.MathUtils.degToRad(swap) + (near + deep) / 2;
      const angle = board.wing ? side * (THREE.MathUtils.degToRad(rail.wing) + near) : 0;
      w = wall(0, sh.look + angle, rail.far + lean * Math.cos(angle));
      const half = rail.far * strip.height * strip.aspect / 2;
      railEnd = board.wing ? lean * Math.sin(angle) + side * half : asideM - side * (half + rail.far * deep);
    } else board.wing = false;
    const s = w.dist / n.far;
    let wide = n.width * s, high = n.height * s;
    let lip = sh.under + sh.soft.under + (strip ? strip.gap : I.gap);
    const T = asideTurn, t = w.k === 0 && asideM && T ? Math.min(1, Math.max(0, (T[1] - Math.abs(turnOf(yaw - w.a)) * 180 / Math.PI) / (T[1] - T[0]))) : 0;
    const front = rail ? 1 : t * t * (3 - 2 * t);
    let slope = peekSlope;
    // Test the same centre we draw, including the offset away from the
    // working hand and the extra drop on a diagonal look out of cover.
    const centre = (r, h) => {
      const c0 = Math.min(w.ends[1] - r, Math.max(w.ends[0] + r, w.u ?? 0));
      // Fit the far end to the lens without moving the near end onto the grip.
      const target = rail ? railEnd + Math.sign(asideM) * (board.wing ? -r : r) : asideM;
      const c = board.wing ? target : c0 + front * ((asideM > 0 ? Math.max(c0, target) : Math.min(c0, target)) - c0);
      let v = w.k === 0 ? -(lip + h / 2) : n.up * s;
      if (slope && w.k !== 2) v -= (1 - front) * Math.max(0, slope * Math.hypot(w.dist, c) + v);
      return { c, v };
    };
    const point = (u, y) => [sh.place[0] + w.fx * w.dist + w.rx * u,
      sh.place[1] + y, sh.place[2] + w.fz * w.dist + w.rz * u];
    if (strip) {
      // Keep a constant angular size on approach. If the bottom of either
      // lens gets too close, fit both ends together. Never lift the line
      // into the opening or collapse it to zero beyond the safe lean.
      const range = Math.min(w.dist, Math.max(0.01, w.gone));
      const fits = (h) => {
        const r = h * strip.aspect / 2;
        const { c, v } = centre(r, h);
        return sill.eyes.whole([point(c - r, v + h/2), point(c + r, v + h/2),
          point(c - r, v - h/2), point(c + r, v - h/2)], strip.inside);
      };
      high = range * strip.height;
      const fitHeight = () => {
        let lo = range * strip.least, hi = high;
        if (fits(lo)) for (let i = 0; i < 8; i++) {
          const mid = (lo + hi) / 2;
          if (fits(mid)) lo = mid; else hi = mid;
        }
        return lo;
      };
      // Fit rail lettering before lowering it. A glance past the
      // grip shouldn't jump to the smallest type.
      if (rail && sill.eyes && !fits(high)) high = fitHeight();
      // The side vents need the deepest drop that both eyes can read.
      // At eye level, narrowing the text alone can still lose a whole row.
      if ((w.k === 1 || w.k === 3) && slope && sill.eyes && !fits(high)) {
        let lo = 0, hi = slope;
        for (let i = 0; i < 7; i++) {
          slope = (lo + hi) / 2;
          if (fits(high)) lo = slope; else hi = slope;
        }
        slope = lo;
      }
      // The coats have no solid lower panel. Keep the words down by
      // the hem, letting them rise only as far as needed for both eyes.
      // On a sideways glance the far end can still need the width fit.
      if (w.k === 0 && sill.eyes && strip.belowGrip > lip) {
        const edge = lip;
        lip = strip.belowGrip;
        if (!fits(high)) {
          // Keep normal lettering at eye level. Only trade width for
          // clearance if even the original position needs a narrower line.
          lip = edge;
          const h = fits(high) ? high : range * strip.least;
          let lo = edge, hi = strip.belowGrip;
          for (let i = 0; i < 7; i++) {
            lip = (lo + hi) / 2;
            if (fits(h)) lo = lip; else hi = lip;
          }
          lip = lo;
        }
      }
      if (!rail && sill.eyes && !fits(high)) high = fitHeight();
      wide = high * strip.aspect;
    }
    const { c, v } = centre(wide / 2, high);
    board.mesh.position.set(sh.place[0] + w.fx * w.dist + w.rx * c, sh.place[1] + v, sh.place[2] + w.fz * w.dist + w.rz * c);
    if (dockIs && !strip) {
      const corners = [];
      for (const u of [c - wide/2, c + wide/2]) for (const y of [v - high/2, v + high/2]) corners.push(point(u, y));
      const drop = exitDrop(corners, dockIs);
      // Stay on solid wall, above the sentry box's low corner window.
      if (drop > 0 && (!sh.corner || v - high/2 - drop >= sh.corner.y[1] + sh.corner.soft + I.gap)) {
        for (const p of corners) p[1] -= drop;
        if (dockIs.whole(corners, 1)) board.mesh.position.y -= drop;
      }
    }
    board.mesh.rotation.set(0, w.a, 0);
    board.mesh.scale.set(strip ? wide / n.width : s, strip ? high / n.height : s, 1);
    board.yaw = w.a; board.at = [sh.place[0], sh.place[2]]; board.placed = true; board.wall = w.k; board.spot = sh.i; board.size = [wide, high]; board.along = c;
    return strip;
  }
  // Lower the whole line only as far as the more restrictive eye needs.
  // Keeping the same wall, width and height also keeps the opening clear.
  const slabBox = new THREE.Box2(), lineBox = new THREE.Box2(), clip = new THREE.Vector4();
  function exitDrop(corners, d) {
    let drop = 0;
    for (const { m } of d.see) {
      slabBox.makeEmpty(); lineBox.makeEmpty();
      for (const row of [d.moving, corners]) for (const [x, y, z] of row) {
        clip.set(x, y, z, 1).applyMatrix4(m);
        if (!(clip.w > 0)) return 0;
        (row === corners ? lineBox : slabBox).expandByPoint(clip.divideScalar(clip.w));
      }
      if (!lineBox.intersectsBox(slabBox)) continue;
      const limit = slabBox.min.y - W.caseLine.slabGap;
      // With head pitch, moving down changes both clip Y and W.
      // Solve (Y - dy*m[5]) / (W - dy*m[7]) <= limit for each corner.
      const slope = m.elements[5] - limit * m.elements[7];
      if (!(slope > 0)) return 0;
      for (const [x, y, z] of corners) {
        clip.set(x, y, z, 1).applyMatrix4(m);
        drop = Math.max(drop, (clip.y - limit * clip.w) / slope);
      }
    }
    return drop;
  }
  // (R639) The prompt by the tablet: the board stands with its foot W.dock.gap over the highest point of the slab as the head sees it (the higher of the raised slab's, d.slab, and this picture's, d.moving),
  // at the raised one's range, square to the line from the head, over the slab's middle; where it is not whole in both eyes there (d.whole: within W.dock.inside to take a place, W.dock.out to keep it), at the
  // head's own heading instead, as high, and there it stays in the world until it is not whole. High and low are told about the head's upright line, so at no heading is the board's foot under the slab's top.
  // (R640) Only the mesh is moved, for this picture: what the usual rules keep of the board (its place, yaw, at, placed, size) is not touched, and frame() gives the mesh its own place back before they run again.
  // Its size: smaller by as much as it is nearer than `far`, then larger until nowhere on it is a short stretch across or up shorter in either eye's picture than the same stretch of the board in its own place
  // (sights, shorter), W.dock.spare times over; never smaller than it was in the picture before (held); false where that wants more than W.dock.most. Answers false, and moves nothing, where no place is whole
  const _r = new THREE.Vector3(), _u = new THREE.Vector3(), _g = new THREE.Vector3(), _c = new THREE.Vector3(), _p = new THREE.Vector3(), _n = new THREE.Vector3(), _s = new THREE.Vector3(), _q = new THREE.Quaternion(), _b = new THREE.Matrix4(), _m = new THREE.Matrix4();
  const ALONG = [0, 0.25, 0.5, 0.75], NX = 8, NY = 4, EPS = 0.001, _was = new Float64Array(6 * (NX + 1) * (NY + 1)), _now = new Float64Array(_was.length);
  // (R640) How long each eye sees a short stretch (EPS m of the board's own, across and then up) at each point of a grid over the board whose matrix is M: into `to`, three numbers a point: the two lengths in
  // that eye's picture (as tans: d.see gives the world to the picture, and the picture's half width and height), and 1 where the point is in front of the eye and inside its picture
  function sights(to, M, n, d) {
    let o = 0;
    for (const eye of d.see) {
      const e = eye.m.elements;
      const see = (x, y) => { _p.set(x, y, 0).applyMatrix4(M); const w = e[3] * _p.x + e[7] * _p.y + e[11] * _p.z + e[15]; _p.set((e[0] * _p.x + e[4] * _p.y + e[8] * _p.z + e[12]) / w, (e[1] * _p.x + e[5] * _p.y + e[9] * _p.z + e[13]) / w, w); };
      for (let i = 0; i <= NX; i++) for (let j = 0; j <= NY; j++) {
        const x = (i / NX - 0.5) * n.width, y = (j / NY - 0.5) * n.height;
        see(x, y); const X = _p.x, Y = _p.y, ok = _p.z > 0 && Math.abs(X) <= 1 && Math.abs(Y) <= 1;
        see(x + (i < NX / 2 ? EPS : -EPS), y); to[o++] = Math.hypot((_p.x - X) * eye.x, (_p.y - Y) * eye.y);
        see(x, y + (j < NY / 2 ? EPS : -EPS)); to[o++] = Math.hypot((_p.x - X) * eye.x, (_p.y - Y) * eye.y);
        to[o++] = ok ? 1 : 0;
      }
    }
  }
  // (R640) By how much is the board in _now shorter than the one in _was, at the worst of the points an eye sees of the one in _was (1 or under: nowhere shorter)
  function shorter() {
    let worst = 0;
    for (let a = 0; a < _was.length; a += 3) if (_was[a + 2]) worst = Math.max(worst, _was[a] / _now[a], _was[a + 1] / _now[a + 1]);
    return worst;
  }
  function putAtDock(board, n, d, yaw, held) {
    const D = W.dock, h = d.head, N = n.far, rise = (x, y, z) => Math.atan2(y - h[1], Math.hypot(x - h[0], z - h[2]));
    let top = -Infinity, range = 0;
    for (const p of d.slab) { const e = rise(p[0], p[1], p[2]); if (e > top) { top = e; range = Math.hypot(p[0] - h[0], p[1] - h[1], p[2] - h[2]); } }
    // a level edge over the eyes is highest to the head in its middle, not at its ends: so along every line between two corners as well
    for (const P of [d.slab, d.moving]) for (const a of P) for (const b of P) for (const t of ALONG) top = Math.max(top, rise(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t));
    if (!(range > 0)) return false;
    if (!held) { board.dockK = 1; board.dockOver = false; }
    sights(_was, _m.compose(board.mesh.position, board.mesh.quaternion, board.mesh.scale), n, d);          // the board in its own place, as the usual rules have just left it
    const low = top + D.gap / range;
    let k = 1, s = 1;
    const stand = (to) => {                                                                  // the board at this heading from the head, k times its size, into _c, _q, _m: false where it would lean past upright
      s = (k * range) / N; const wide = n.width * s, half = Math.atan((n.height * s) / (2 * range));
      const tilt = half + (low <= 0 ? low : Math.asin(Math.min(1, Math.sin(low) * Math.hypot(1, (wide * Math.cos(half)) / (2 * range)))));   // above the eyes the ends of the foot are its lowest
      if (!(tilt < 1.5)) return false;
      _g.set(Math.sin(to) * Math.cos(tilt), Math.sin(tilt), Math.cos(to) * Math.cos(tilt)); _r.set(-Math.cos(to), 0, Math.sin(to)); _u.crossVectors(_r, _g); _c.set(h[0], h[1], h[2]).addScaledVector(_g, range);
      _m.compose(_c, _q.setFromRotationMatrix(_b.makeBasis(_r, _u, _n.copy(_g).negate())), _s.set(s, s, 1));
      return true;
    };
    const corner = (sx, sy) => _p.set((sx * n.width) / 2, (sy * n.height) / 2, 0).applyMatrix4(_m).toArray();
    const at = (to, lim) => {                                                                // large enough at this heading, and whole there?
      k = board.dockK;
      for (let pass = 0; pass < 4; pass++) {
        if (!stand(to)) return false;
        sights(_now, _m, n, d); const less = shorter();
        if (!(less > 1)) return d.whole([corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)], lim);
        k *= less * D.spare; if (!(k <= D.most)) return false;
      }
      return false;
    };
    const mid = [0, 2].map((k) => d.slab.reduce((t, p) => t + p[k], 0) / d.slab.length - h[k]);
    const over = at(Math.atan2(mid[0], mid[1]), held && board.dockOver ? D.out : D.inside);
    if (!over && !(held && !board.dockOver && at(board.dockYaw, D.out)) && !at(yaw + Math.PI, D.inside)) return false;
    board.dockOver = over; board.dockYaw = Math.atan2(_g.x, _g.z); board.dockK = k;
    board.mesh.position.copy(_c); board.mesh.quaternion.copy(_q); board.mesh.scale.set(s, s, 1);
    return true;
  }
  function keep(board, n, head, yaw, turn = n.turnAway, level = 0, lens = null, ends = false) {
    if (!board.mesh.visible) return;
    let d = yaw - board.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
    const moved = Math.hypot(head[0] - board.at[0], head[2] - board.at[1]);
    // (R650) with ends asked (words.ends) and the head gone from where the board was put down: how far off the middle of the view, to the side, the further end of the board stands (radians; the board's own place and heading, the head's place and turn now). Past the turn allowed and half the board's width as seen from n.far, the most a turn alone may bring it to, the board is put down again as well
    const off = ends && board.placed && moved > 0 ? Math.max(...[-1, 1].map((s) => { const x = board.at[0] - Math.sin(board.yaw) * n.far + s * Math.cos(board.yaw) * n.width / 2 - head[0], z = board.at[1] - Math.cos(board.yaw) * n.far - s * Math.sin(board.yaw) * n.width / 2 - head[2]; return Math.abs(Math.atan2(x * Math.cos(yaw) - z * Math.sin(yaw), -x * Math.sin(yaw) - z * Math.cos(yaw))); })) : 0;
    if (!board.placed || Math.abs(d) > turn * Math.PI / 180 || moved > n.walkAway || off > turn * Math.PI / 180 + Math.atan2(n.width / 2, n.far)) {
      put(board, n, head, yaw);
      d = 0; // the lens calculation must use the new heading in this frame
    }
    // A change of height can move the rest, a glance up or down never does.
    if (level > 0) {
      const y = Math.max(0.3, head[1] + n.up);
      board.rest = THREE.MathUtils.clamp(board.rest, y - level, y + level);
    }
    const p = board.mesh.position;
    p.y = n.fixedY ?? board.rest;
    if (lens !== null) {
      // On a turn the ends are at different depths. Respect the first
      // end to leave the view, including when the slope changes sign.
      const ahead = (p.x - head[0]) * -Math.sin(yaw) + (p.z - head[2]) * -Math.cos(yaw);
      const spread = Math.abs(Math.sin(d)) * n.width / 2;
      if (lens.bottom !== null)
        p.y = Math.max(p.y, head[1] + ahead * lens.bottom + spread * Math.abs(lens.bottom) + n.height / 2);
      if (lens.top !== null)
        p.y = Math.min(p.y, head[1] + ahead * lens.top - spread * Math.abs(lens.top) - n.height / 2);
    }
  }
  function boardCorners(board) {
    const m = board.mesh, points = board.corners ??= [[], [], [], []];
    let i = 0;
    for (const x of [-.5, .5]) for (const y of [-.5, .5])
      _p.set(x * board.size[0], y * board.size[1], 0).applyQuaternion(m.quaternion).add(m.position).toArray(points[i++]);
    return points;
  }
  // A player can pause while looking down at a dial or up at a latch.
  // Set the guide square to that gaze once. Leave it fixed in the museum
  // while reading, unless a turn or lean would crop it in either eye.
  function keepGuide(board, head, yaw, pitch, view) {
    const turn = THREE.MathUtils.degToRad(guide.turnAway);
    if (board.placed && Math.abs(turnOf(yaw - board.yaw)) <= turn && Math.abs(pitch - board.pitch) <= turn &&
        Math.hypot(head[0] - board.at[0], head[1] - board.atY, head[2] - board.at[1]) <= guide.walkAway &&
        (!view || view.whole(board.corners, .96))) return;
    put(board, guide, head, yaw);
    board.pitch = pitch; board.atY = head[1];
    const m = board.mesh;
    m.rotation.set(pitch, yaw, 0, 'YXZ');
    m.position.set(0, guide.up, -guide.far).applyQuaternion(m.quaternion).add(_p.fromArray(head));
    // Leave extra space on a fresh placement so a small nod won't move it.
    for (let scale = guide.scale; ; scale *= .9) {
      m.scale.set(scale, scale, 1);
      board.size = [guide.width * scale, guide.height * scale];
      const points = boardCorners(board);
      if (!view || view.whole(points, .9) || scale <= 1) break;
    }
  }
  function show(board, key, lines, back, strip = null) {
    const text = (strip ? 'sill:' + strip.aspect + ':' : '') + JSON.stringify(lines);
    if (board.key === text) return false;
    board.key = text;
    const n = (key === 'title' || key === 'pause') && lines[0]?.role === 'name' ? drawTitle(board, lines)
      : strip ? drawSill(board, lines, strip.aspect) : draw(board, lines, { back });
    board.mesh.visible = n > 0;
    return true;
  }

  // R678: two world anchors, not a head-locked overlay. Keep the same one
  // through the changing digits and the release between the handle and key.
  // The old placement continues underneath, exactly as for a tablet dock.
  let shelf = null;
  // R678B: a positive gap between complete projected bounds, not
  // just the two centres. Refuse any corner behind either eye.
  function belowTablet(slot, d) {
    if (d.see.length !== 2) return false;
    for (const eye of d.see) {
      const m = eye.m.elements;
      let bottom = Infinity, top = -Infinity;
      for (const row of [d.slab, d.moving, slot.corners]) for (const [x, y, z] of row) {
        const depth = m[3] * x + m[7] * y + m[11] * z + m[15];
        if (!(depth > 0)) return false;
        const yView = (m[1] * x + m[5] * y + m[9] * z + m[13]) / depth;
        if (row === slot.corners) top = Math.max(top, yView);
        else bottom = Math.min(bottom, yView);
      }
      if (!(bottom - top >= W.caseLine.slabGap)) return false;
    }
    return true;
  }
  function panelShelf(view, pitch, yaw, c) {
    const down = -THREE.MathUtils.radToDeg(pitch);
    const slot = down >= (shelf?.slot === c.working ? c.back : c.down) ? c.working : c.approach;
    if (slot === c.approach && view.head[1] < (c.minApproachEye ?? 0)) return null;
    const fit = fixedShelf(view, yaw, c, slot);
    if (!fit && slot === c.approach && c.fallback) return fixedShelf(view, yaw, c, c.fallback);
    return fit;
  }
  function fixedShelf(view, yaw, c, slot, up = slot.up) {
    const n = W.prompt, h = view.head;
    if (shelf && shelf.slot === slot && Math.hypot(h[0] - shelf.at[0], h[1] - shelf.at[1], h[2] - shelf.at[2]) <= (c.walkAway ?? n.walkAway) &&
        Math.abs(turnOf(yaw - shelf.yaw)) <= THREE.MathUtils.degToRad(c.turnAway ?? n.turnAway) && view.whole(shelf.corners, 1)) return shelf;
    const sin = Math.sin(yaw), cos = Math.cos(yaw);
    const p = new THREE.Vector3(h[0] - slot.far * sin - slot.left * cos,
      Math.max(c.floor, h[1] + up), h[2] - slot.far * cos + slot.left * sin);
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(THREE.MathUtils.degToRad(slot.tilt), yaw, 0, 'YXZ'));
    const corners = [];
    for (const x of [-0.5, 0.5]) for (const y of [-0.5, 0.5])
      corners.push(new THREE.Vector3(n.width * x, n.height * y, 0).applyQuaternion(q).add(p).toArray());
    // An unusual headset lens or gaze may have no room. Use the ordinary
    // prompt rather than cutting off a letter or making the writing smaller.
    return view.whole(corners, c.inside) ? { p, q, yaw, slot, at: h, corners } : null;
  }

  // If the first offer comes on a retreat, stay low through the turn.
  // Never lift a line across the hunter to follow a glance at the lid.
  let aisleSide = null;
  function aisleShelf(board, { view, spot }, pitch, yaw) {
    const n = W.prompt, c = W.aisle, s = Math.sin(board.yaw), t = Math.cos(board.yaw);
    const x = spot.x - spot.ex, z = spot.z - spot.ez;
    aisleSide ??= n.far * (x * s + z * t) > n.width / 2 * Math.abs(x * t - z * s) ? 'retreat' : 'lid';
    if (aisleSide === 'ordinary') return null;
    if (aisleSide === 'lid') {
      if (!lid || !facingLid(view.head, yaw, shelf?.slot === c.lid)) return null;
      // Sight the lining at the player's height, but keep the words at
      // normal reading distance. Neither a nod nor a moving lid should
      // drag the text. Use the ordinary anchor if either eye crops it.
      const [hx, eye, hz] = view.head;
      const range = Math.max(.35, Math.hypot(hx - spot.x, hz - (spot.z - c.lid.face)));
      return fixedShelf(view, yaw, c, c.lid, (c.lid.height - eye) * c.lid.far / range);
    }
    const p = board.mesh.position.clone(), q = board.mesh.quaternion, corners = [];
    // Only when keep() sets a new world anchor, compensate the vertical
    // drop for looking down. Limit the extra travel to half a board even
    // at a steep pitch. Tilting in place never moves the placed words.
    const drop = shelf?.base === board.at ? shelf.drop :
      Math.min(c.drop + n.height / 2, c.drop / Math.max(0, Math.cos(Math.min(0, pitch))));
    p.y = Math.max(c.floor, p.y - drop);
    for (const u of [-0.5, 0.5]) for (const v of [-0.5, 0.5])
      corners.push(new THREE.Vector3(n.width * u, n.height * v, 0).applyQuaternion(q).add(p).toArray());
    if (!view.whole(corners, c.inside)) { aisleSide = 'ordinary'; return null; }
    return { p, q, yaw: board.yaw, base: board.at, drop, corners };
  }

  // once a frame. screen: { key, lines, long } or null (long: on the larger board); prompt: { lines, raised? } or null;
  // head [x, y, z] in the world, yaw of the head; shell: hide.js's state while the dark shell of a hiding spot is up, else null
  function frame({ screen, prompt, head, yaw, shell = null, about = null, at = null, lens = null, aisle = null, repairView = null, deskView = null, dawnView = null, vanView = null, guideView = null, pitch = 0, sill = null, coverLine = false, switchLine = false }) {
    const on = screen?.long ? wideBoard() : big, off = screen?.long ? big : wide;
    const hadScreen = on.mesh.visible, hadPrompt = small.mesh.visible;
    if (off) { off.mesh.visible = false; off.key = null; }
    if (screen && screen.lines.length) {
      const fresh = state.screen !== screen.key;
      show(on, screen.key, screen.lines, screen.key === 'words' ? W.closing : true);
      if (fresh || !hadScreen) on.placed = false;
      state.screen = screen.key; state.screenLines = screen.lines.map((l) => l.text);
    } else { on.mesh.visible = false; on.key = null; state.screen = null; state.screenLines = []; }
    const onSill = shell && sill && !on.mesh.visible && (prompt?.lines.length === 1 ||
      ((sill.shape.rail?.slide || sill.shape.twoRows) && prompt?.lines.length === 2));
    if (onSill && prompt.lines.length === 2) {
      // Fit the two rows as one rectangle. Keep the width of the exit
      // instruction and grow down from the lip, never into the opening.
      const { shape } = sill;
      sill = { ...sill, shape: { ...shape, aspect: shape.aspect / 2, height: shape.height * 2, least: shape.least * 2 } };
    }
    if (prompt && prompt.lines.length && !on.mesh.visible) {
      if (onSill) small.mesh.visible = true; // select the front or side layout after finding the wall
      else show(small, null, prompt.lines, false);
      if (!hadPrompt) small.placed = false;
      state.prompt = prompt.lines.map((l) => l.text).join(' | '); state.promptLines = prompt.lines.map((l) => l.text);
    } else { small.mesh.visible = false; small.key = null; state.prompt = null; state.promptLines = []; }
    const layout = screen?.long ? W.long : screen?.key === 'title' ? title : screen?.key === 'pause' ? guide : screen?.key === 'words' ? closing : W.screen;
    if (layout === guide && on.mesh.visible) keepGuide(on, head, yaw, pitch, guideView);
    else keep(on, layout, head, yaw);
    // (R640) under the dock the board's own place goes on as ever: what was kept of it (small.was) is given back before the usual rules run, so they go on from the very place they left, and the dock is laid over it afterwards, for this picture only. Undocked, the board is where it would have been with no dock at all. small.docked says which, for the check
    const held = !!small.docked; if (held || shelf) { small.mesh.position.copy(small.was.p); small.mesh.quaternion.copy(small.was.q); small.mesh.scale.copy(small.was.s); small.docked = false; }
    if (shell && small.mesh.visible) {
      const strip = putInSpot(small, W.prompt, shell, head, yaw, onSill ? sill : null);
      if (onSill) show(small, null, prompt.lines, false, strip);
    }
    else {
      if (small.spot >= 0) small.placed = false;
      // Switching back to ordinary directions restores the low anchor
      // even if the player hasn't taken a step.
      // At the van a low instruction is close to the sill, but it cuts
      // across an approaching face on a look down the lane. Lift past
      // 60 degrees and return within 45, without tracking the hunter.
      const alongVan = van && (about === 'H2' || about === 'H2 shut') &&
        Math.cos(yaw - toVan) < (small.layout === COVER ? Math.SQRT1_2 : .5);
      // Free-standing two-line hints, including the clock-in controls,
      // need the same clearance as directions. The ordinary 35° anchor
      // can lose the first button on a single 30° snap.
      const freeHint = !about && !at && prompt?.lines.length > 1;
      // Once below the sign, stand clear of its top before switching
      // back. Small head movements shouldn't bounce the instruction.
      const lowTrolley = coverLine && at === 'H9' &&
        head[1] < (hadPrompt && small.layout === LOW_TROLLEY ? 1.39 : 1.30);
      const pastWorkshop = trolley && prompt?.cover === trolley.code && !at && head[2] < trolley.z;
      // Focus can reach the lid before the glove can. Keep the same
      // anchor until the actual grip instruction replaces the turn.
      const lidRoute = lid && prompt?.cover === lid.code && !about && (!at || at === lid.code) && facingLid(head, yaw);
      const pn = prompt?.raised ? RAISED : lowTrolley ? LOW_TROLLEY : pastWorkshop ? TROLLEY_ROUTE :
        lidRoute ? LID_ROUTE : prompt?.cover === 'H11' ? SENTRY_ROUTE :
        coverLine || alongVan ? COVER : switchLine ? SWITCH :
        prompt?.route || freeHint ? ROUTE : OVER[about] ?? (lift !== null ? LIFT : W.prompt);
      if (small.layout !== pn) { small.layout = pn; small.placed = false; }
      if (pn === RAISED) keep(small, pn, head, yaw, pn.turnAway, pn.level, lens, true);
      else keep(small, pn, head, yaw, W.sooner?.[about] ?? pn.turnAway, W.level?.[at] ?? 0,
        lens, coverLine || switchLine || pn === ROUTE || !!W.ends?.[about]);
      // A turn can crop the clock or the first grip word before the
      // usual turn limit. Check the case's ordinary anchor too: lifting
      // the tablet can leave no room to dock above it. Re-centre that
      // fallback only when an eye runs out of room.
      const edgeView = dawnView ?? (about === 'J7' ? dockIs : null);
      if (edgeView && small.mesh.visible && !edgeView.whole(boardCorners(small), .92)) {
        small.placed = false;
        keep(small, pn, head, yaw, pn.turnAway, 0, lens);
      }
      // Keep the instruction below the HIDE or CLOSED plate. Use the
      // board's heading, not each head movement. On a look back down
      // the aisle keep the words above the approaching face.
      const plate = pn === COVER && plates.get(at ?? about);
      if (plate) {
        const ahead = (head[0] - plate.x) * Math.sin(small.yaw) + (head[2] - plate.z) * Math.cos(small.yaw);
        if (ahead > 0) small.mesh.position.y = Math.min(small.mesh.position.y, plate.limit);
      }
    }
    if (!hadPrompt) shelf = null;
    if (!hadPrompt || shell || !small.mesh.visible || !aisle || dockIs || about !== 'H17') aisleSide = null;
    if (!shell && small.mesh.visible && deskView) shelf = panelShelf(deskView, pitch, yaw, W.deskLine);
    else if (!shell && small.mesh.visible && repairView) shelf = panelShelf(repairView, pitch, yaw, repairLines[about] ?? W.panelLine);
    // Only when facing the sill. COVER (a look down the lane) and
    // RAISED (a hunter warning) must leave an approaching face clear.
    else if (!shell && small.mesh.visible && vanView && !dockIs && small.layout === W.prompt)
      shelf = panelShelf(vanView, pitch, yaw, W.vanLine);
    else if (!shell && small.mesh.visible && aisle && !dockIs && about === 'H17' && small.layout === W.prompt)
      shelf = aisleShelf(small, aisle, pitch, yaw);
    else shelf = null;
    if (!shell && small.mesh.visible && (dockIs || shelf)) {
      const was = (small.was ??= { p: new THREE.Vector3(), q: new THREE.Quaternion(), s: new THREE.Vector3() });
      was.p.copy(small.mesh.position); was.q.copy(small.mesh.quaternion); was.s.copy(small.mesh.scale);
      if (dockIs) small.docked = putAtDock(small, W.prompt, dockIs, yaw, held);
      if (shelf && !small.docked && (!dockIs || belowTablet(shelf, dockIs))) {
        small.mesh.position.copy(shelf.p); small.mesh.quaternion.copy(shelf.q);
      } else shelf = null;
    }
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
    const one = (b) => (b.mesh.visible ? { x: b.mesh.position.x, y: b.mesh.position.y, z: b.mesh.position.z, yaw: b === small && shelf ? shelf.yaw : b.yaw, fits: b.fits, small: b.small, wall: b.wall < 0 ? null : WALLS[b.wall], wide: b.size[0], high: b.size[1] } : null);
    return { screen: one(wide?.mesh.visible ? wide : big), prompt: one(small) };
  }
  return { frame, hide, offCamera, state, where, aside, dockAt, liftAt, boards: { big, small } };
}
