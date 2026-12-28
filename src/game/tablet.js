import * as THREE from 'three';
import { FAULT, arrowAngle } from './directions.js';

// Even if the recorder or climate alarm came second, the guide can
// describe any of the twelve repairs. These are the playable gestures,
// not the early map descriptions (for example, the valve takes one hand).
const HAND_ACTION = {
  J1: 'Grip the lever and lift it all the way',
  J2: 'Lift the handset and hold it out',
  J3: 'Hold Reset, turn dial counterclockwise',
  J4: 'Grip the rim and turn clockwise',
  J5: 'Hold the lower hoist button',
  J6: 'Hold each key: 1, 5, 9, Enter',
  J7: 'Shut case, turn key counterclockwise',
  J8: 'Shut pane, turn latch counterclockwise',
  J9: 'Open hatch, pull plug straight out',
  J10: 'Hold Silence, then hold Reset',
  J11: 'Hold Restart until green',
  J12: 'Crouch, turn tap clockwise and hold',
};
const TURN = { 'Behind you': 'Turn around', Left: 'Turn left', Right: 'Turn right', Ahead: 'Straight ahead' };

// The failed camera is not a map of the room on that camera. Give the
// guard a bearing to the first outstanding job, even if a later job
// caused the outage. Don't disclose anything about a hunter's position.
export function outageGuide(route, job, room, key) {
  if (!job || route.code !== job.code || !route.next || !Number.isFinite(route.bearing)) return null;
  const turn = TURN[route.turn] ?? route.turn;
  return {
    angle: arrowAngle(route.bearing),
    caption: route.door ? 'Next door  ·  ' + turn : turn,
    next: route.next, goal: (FAULT[job.code] ?? job.what) + ' in ' + room,
    action: key === 'Tab' ? 'Stand still and hold E to repair' : HAND_ACTION[job.code] ?? job.fix,
    lower: key + ': Lower',
  };
}

// The tablet: held up in front of the eyes, it shows one of the nine cameras, the clock and tonight's job sheet.
// Stand-in: a dark slab with a picture. The camera's picture is drawn into a small target a few times a second.
// With the cameras out (J11) or the building full of haze (J3) there is no picture, as the rules have it.
export function buildTablet({ map, rules, renderer, camera }) {
  const feed = rules.stage.feed, AWAY = 0.26, W = 0.24, H = W * feed.height / feed.width;   // nearer than the grid lets a wall come to the eyes
  const group = new THREE.Group(); group.name = 'tablet'; group.visible = false;
  // R306 (mail 250 of Dec 14, ruled in mail 303): a row of nine numbered tiles above the picture, one a camera, so that a finger
  // can pick a camera. The slab is grown upwards by as much as the row needs and is still the first thing of the group.
  // config/rules.json, stage.feed.tiles: tall (how high a tile is) and gap (between the picture and the row, and the row and the
  // slab's edge), metres. A row needs tall + gap more than the 16 mm the slab had above the picture.
  const TL = feed.tiles ?? null, more = TL ? Math.max(0, TL.tall + 2 * TL.gap - 0.016) : 0;
  const slab = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, H + 0.05 + more, 0.008), new THREE.MeshBasicMaterial({ color: '#050506' }));
  slab.position.set(0, more / 2, -0.005); group.add(slab);
  // The picture keeps its own small copies down to one dot, which is its mean: the camera's gain reads it (below).
  const target = new THREE.WebGLRenderTarget(feed.width, feed.height, { type: THREE.HalfFloatType, depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
  // The camera's own gain, as a security camera has in low light (R50): a picture whose mean is under `feed.level` is shown
  // brighter by as much as brings its mean up to it; a picture over it is left as it is. It is the tablet's picture only:
  // no room's light and no Film setting is touched, and no rule reads it.
  const level = { value: feed.level };
  const picture = new THREE.MeshBasicMaterial({ map: target.texture, color: new THREE.Color(0.5, 0.5, 0.5) });
  picture.onBeforeCompile = (sh) => {
    sh.uniforms.feedLevel = level;
    sh.fragmentShader = sh.fragmentShader.replace('void main() {', 'uniform float feedLevel;\nvoid main() {').replace('#include <map_fragment>',
      '#include <map_fragment>\n\t{ float mean = dot( textureLod( map, vec2( 0.5 ), 16.0 ).rgb, vec3( 0.2126, 0.7152, 0.0722 ) ); diffuseColor.rgb *= max( 1.0, feedLevel / max( mean, 1e-4 ) ); }');
  };
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(W, H), picture);
  screen.position.y = 0.009; group.add(screen);
  // words: a strip under the picture, and a card in place of the picture when there is none
  const canvasFor = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return { c, g: c.getContext('2d'), t, text: null }; };
  const strip = canvasFor(1024, 128), card = canvasFor(feed.width, feed.height);
  const bar = new THREE.Mesh(new THREE.PlaneGeometry(W, W * 128 / 1024), new THREE.MeshBasicMaterial({ map: strip.t, color: new THREE.Color(0.35, 0.35, 0.35) }));
  bar.position.y = 0.009 - H / 2 - W * 64 / 1024 - 0.002; group.add(bar);
  const blank = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: card.t, color: new THREE.Color(0.3, 0.3, 0.3) }));
  blank.position.set(0, 0.009, 0.0005); blank.visible = false; group.add(blank);
  // The tablet is in the hand, in front of everything: it is drawn after the building and over it, so a wall the player stands
  // against does not cut through it (R51). Its own parts keep their order: slab, picture and words, the card.
  // the row of tiles: one plane and one small picture of nine numbers, written again only when another camera is shown
  const N = map.cams.length, PX = 128, tilesCanvas = TL ? canvasFor(N * PX, Math.round(PX * TL.tall / (W / N))) : null;
  const row = TL ? new THREE.Mesh(new THREE.PlaneGeometry(W, TL.tall), new THREE.MeshBasicMaterial({ map: tilesCanvas.t, color: new THREE.Color(0.35, 0.35, 0.35) })) : null;
  if (row) { row.name = 'camera tiles'; row.position.set(0, 0.009 + H / 2 + TL.gap + TL.tall / 2, 0); group.add(row); }
  let tilesShow = -2;
  function drawTiles(now) {
    if (!row || now === tilesShow) return; tilesShow = now;
    const g = tilesCanvas.g, w = PX, h = tilesCanvas.c.height;
    g.fillStyle = '#020403'; g.fillRect(0, 0, N * w, h);
    const face = `${Math.round(h * 0.6)}px ui-monospace, Menlo, Consolas, monospace`; g.textBaseline = 'middle'; g.textAlign = 'center';
    for (let i = 0; i < N; i++) {
      const on = i === now;
      if (on) { g.fillStyle = '#bfe8c8'; g.fillRect(i * w + 6, 6, w - 12, h - 12); }
      g.lineWidth = 4; g.strokeStyle = '#5f8068'; g.strokeRect(i * w + 6, 6, w - 12, h - 12);
      // the number of the tile that is shown is dark on the pale tile: written heavy and with an edge of its own, since a thin dark
      // line on a pale ground is eaten by the ground when the picture is drawn small
      g.font = (on ? 'bold ' : '') + face; g.fillStyle = on ? '#000000' : '#bfe8c8'; g.fillText(String(i + 1), i * w + w / 2, h / 2 + 2);
      if (on) { g.lineWidth = 5; g.strokeStyle = '#000000'; g.lineJoin = 'round'; g.strokeText(String(i + 1), i * w + w / 2, h / 2 + 2); }
    }
    tilesCanvas.t.needsUpdate = true;
  }
  drawTiles(-1);
  // tiles(): where each camera's tile lies on the face of the tablet: [{ cam (0 to 8, as the hand's `cam` takes it), number (1 to 9),
  // name, at: [x, y] (its middle), size: [w, h], shown }], metres in the space of tablet.group (x to the right, y up, the face at z 0,
  // towards the eyes). tileAt(x, y): the camera whose tile holds that point of the face, or -1. A finger's place in the world is
  // brought into that space with tablet.group.worldToLocal(point). [] and -1 where the rules give the row no numbers.
  const tiles = () => (row ? map.cams.map((c, i) => ({ cam: i, number: i + 1, name: c.name, at: [(i + 0.5) * W / N - W / 2, row.position.y], size: [W / N, TL.tall], shown: i === shown })) : []);
  const tileAt = (x, y) => (row && Math.abs(y - row.position.y) <= TL.tall / 2 && Math.abs(x) < W / 2 ? Math.min(N - 1, Math.floor((x + W / 2) / (W / N))) : -1);
  // face(): the parts of the tablet's face in the same space, each { at: [x, y] (its middle), size: [w, h] }: the slab, the picture, the strip of words, the row of tiles (null without one)
  const part = (m) => ({ at: [m.position.x, m.position.y], size: [m.geometry.parameters.width, m.geometry.parameters.height] });
  const face = () => ({ slab: part(slab), picture: part(screen), strip: part(bar), tiles: row ? part(row) : null });
  [slab, screen, bar, blank, ...(row ? [row] : [])].forEach((m, k) => { m.material.depthFunc = THREE.AlwaysDepth; m.renderOrder = 1000 + (m === slab ? 0 : m === blank ? 2 : 1); });
  camera.add(group);
  // R435 (lead mails 884 and 895 of Dec 17, 2026): on a flat page too narrow for it the whole tablet is drawn smaller, by one
  // scale for all its parts, so that when it is held up no part of the slab is past an edge of the page. The scale is the
  // largest, and never over 1, at which each of the slab's eight corners (its front face is the nearer) is inside the view
  // with the tablet at rest in front of the eyes (LOW under their line, AWAY in front, not tilted), worked out from the view
  // camera's projection as it stands (its two scales and its two offsets), with no margin. It is 1, and so every matrix is
  // what it was, wherever the slab fits (a page of 1280 by 720, a capture frame), on anything but the view's camera (a
  // headset holds the tablet on a hand: src/xr/hands.js) and while a headset presents. It is one number for the whole of
  // the raise and the lowering: the tilt of the way up does not change it. Nothing is kept: it is worked out again wherever
  // three.js composes the group's matrix (every picture, and every reader of the tablet's place), so a page that changes its
  // size, a picture drawn before any body step, and the first picture after a headset is taken off all have it. No rule,
  // lens, distance or part of the face is changed; tiles(), tileAt() and face() are in the group's own space as before.
  const LOW = 0.02, slabAt = (() => { const q = slab.geometry.parameters, out = [];
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) out.push([sx * q.width / 2, slab.position.y + sy * q.height / 2, slab.position.z + sz * q.depth / 2]);
    return out; })();
  function fit() {
    let s = 1;
    const e = camera.projectionMatrix.elements;
    // a plain perspective lens only (three.js: x' = e0 x + e8 z, y' = e5 y + e9 z, w' = -z); any other is left as it is
    if (group.parent === camera && !renderer.xr?.isPresenting && e[11] === -1 && !e[1] && !e[3] && !e[4] && !e[7] && !e[12] && !e[13] && !e[15]) {
      for (const [x, y, z] of slabAt) for (const side of [-1, 1]) {
        // a corner at scale s stands at (s x, -LOW + s y, -AWAY + s z) before the eyes; inside the view's side `side` where
        // side * x' <= w', which is s * a <= b in each of the two directions
        const ax = side * (e[0] * x + e[8] * z) + z, bx = AWAY * (1 + side * e[8]);
        const ay = side * (e[5] * y + e[9] * z) + z, by = AWAY * (1 + side * e[9]) + side * e[5] * LOW;
        if (ax > 0 && bx > 0 && bx / ax < s) s = bx / ax;
        if (ay > 0 && by > 0 && by / ay < s) s = by / ay;
      }
    }
    if (group.scale.x !== s || group.scale.y !== s || group.scale.z !== s) group.scale.setScalar(s);
  }
  const compose = group.updateMatrix; group.updateMatrix = function () { fit(); compose.call(this); };
  // made now, not at the first picture in the middle of a night
  renderer.initRenderTarget?.(target); renderer.initTexture?.(strip.t); renderer.initTexture?.(card.t); if (row) renderer.initTexture?.(tilesCanvas.t);

  // the nine cameras: where each stands and looks (map.cams: x, y, h, dir in degrees on the map; all aim at a point `cam_target` m up)
  const lens = new THREE.PerspectiveCamera(2 * Math.atan(Math.tan(map.cam_fov * Math.PI / 360) * feed.height / feed.width) * 180 / Math.PI, feed.width / feed.height, 0.1, 80);
  const sight = new THREE.AmbientLight('#b8ffd0', 0);   // what the cameras see by; dark except while a camera's picture is drawn
  function aim(i) {
    const c = map.cams[i], a = c.dir * Math.PI / 180;
    lens.position.set(c.x + Math.cos(a) * 0.2, c.h - 0.1, c.y + Math.sin(a) * 0.2);
    lens.lookAt(c.x + Math.cos(a) * 7, map.cam_target, c.y + Math.sin(a) * 7);
    lens.updateMatrixWorld(true);
  }
  // Only repaint after a new instruction or a five-degree turn. This
  // texture replaces a lost feed, never a working camera picture.
  function writeOutage(dead, guide) {
    const text = guide ? [dead[1], guide.lower, guide.angle, guide.caption, guide.next, guide.goal, guide.action].join('\n') : dead.join('\n');
    if (card.text === text) return;
    card.text = text;
    const g = card.g, amber = '#ffca76', pale = '#e2f6e9';
    g.save();
    g.scale(card.c.width / 480, card.c.height / 270);
    g.fillStyle = '#06100f'; g.fillRect(0, 0, 480, 270);
    g.textBaseline = 'middle';
    const line = (words, x, y, size, ink, width) => {
      g.font = 'bold ' + size + 'px system-ui, sans-serif';
      g.fillStyle = ink; g.fillText(words, x, y, width);
    };
    if (guide) {
      g.fillStyle = '#372716'; g.fillRect(0, 0, 480, 46);
      g.fillStyle = amber; g.fillRect(0, 0, 6, 46);
      line(dead[1], 18, 24, 22, amber, 315);
      g.textAlign = 'right'; line(guide.lower, 465, 24, 23, pale, 115);
      g.textAlign = 'left';
      g.save(); g.translate(77, 115);
      g.lineWidth = 3; g.strokeStyle = '#ac8751';
      g.beginPath(); g.arc(0, 0, 55, 0, Math.PI * 2); g.stroke();
      for (let i = 0; i < 4; i++) {
        g.fillStyle = pale; g.fillRect(-2, -60, 4, 10); g.rotate(Math.PI / 2);
      }
      g.rotate(guide.angle);
      g.fillStyle = amber;
      g.beginPath(); g.moveTo(0, -44); g.lineTo(32, 32); g.lineTo(0, 18); g.lineTo(-32, 32); g.closePath(); g.fill();
      g.restore();
      line(guide.caption.toUpperCase(), 155, 90, 23, pale, 308);
      line(guide.next, 153, 135, 45, amber, 312);
      g.fillStyle = '#486058'; g.fillRect(17, 182, 446, 2);
      line(guide.goal, 17, 208, 27, pale, 446);
      line(guide.action, 17, 244, 25, amber, 446);
    } else {
      dead.forEach((l, i) => line(l, 18, 109 + i * 52, 26, amber, 444));
    }
    g.restore(); card.t.needsUpdate = true;
  }

  // Left: the feed and three independent alarm rows. Right: the guard's
  // own location and next turn, never the direction the camera is facing.
  const ROWS = 4;
  function writeStrip(lines, route, fixed, total) {
    const right = [route.here ? 'You: ' + route.here : 'Security', ...(route.next
      ? [route.turn.toUpperCase(), route.next]
      : [fixed + ' of ' + total + ' fixed', route.code ? 'Fix all by 6 AM' : 'Survive until 6 AM'])];
    // Five-degree steps keep a resting headset from repainting the
    // texture for every tiny motion. The pointer never covers the feed.
    const heading = Number.isFinite(route.bearing) ? arrowAngle(route.bearing) : null;
    const key = [...lines, ...right, heading].join('\n');
    if (strip.text === key) return;
    strip.text = key; strip.lines = lines; strip.directions = right;
    const g = strip.g, amber = '#ffca76', pale = '#ddf6e1';
    g.fillStyle = '#020805'; g.fillRect(0, 0, 1024, 128);
    g.fillStyle = route.next ? '#24190c' : '#0a1813'; g.fillRect(577, 0, 447, 128);
    g.fillStyle = route.next ? amber : '#63816b'; g.fillRect(574, 4, 3, 120);
    g.textBaseline = 'middle';
    g.font = 'bold 30px ui-monospace, Menlo, Consolas, monospace';
    lines.forEach((line, i) => {
      g.fillStyle = i === 1 && route.next ? amber : pale;
      g.fillText(line, 12, 17 + i * 32, 548);
    });
    for (const [i, line] of right.entries()) {
      g.font = 'bold ' + [30, 30, 40][i] + 'px system-ui, sans-serif';
      g.fillStyle = i && route.next ? amber : pale;
      g.fillText(line, 596, [18, 58, 100][i], i && heading !== null ? 330 : 412);
    }
    if (heading !== null) {
      g.save();
      g.translate(968, 79);
      g.rotate(heading);
      g.lineWidth = 3;
      g.strokeStyle = '#a97a40';
      g.beginPath(); g.arc(0, 0, 37, 0, 2 * Math.PI); g.stroke();
      g.fillStyle = amber;
      g.beginPath();
      g.moveTo(0, -30); g.lineTo(22, 20); g.lineTo(0, 10); g.lineTo(-22, 20);
      g.closePath(); g.fill();
      g.restore();
    }
    strip.t.needsUpdate = true;
  }

  // What a camera can see into (kit/REQUESTS.md R15): on the plan, a straight line from the camera passes from one room to the next
  // only through a door or an arch. Furniture is not counted (the cameras hang above it) and neither is a door's height, so the
  // answer errs toward drawing. sees(i) answers { rooms, reach }: the rooms with a place the camera's picture holds and a line reaches,
  // and reach(x0, z0, x1, z1): whether a line reaches the middle, a corner or the middle of a side of that box on the floor.
  const roomAt = (x, z) => { for (const r of map.rooms) for (const q of r.rects) if (x >= q[0] && x < q[2] && z >= q[1] && z < q[3]) return r.id; return null; };
  const through = (a, b, x, z) => map.doors.some((d) => ((d.a === a && d.b === b) || (d.a === b && d.b === a))
    && Math.abs((d.wall === 'h' ? x : z) - (d.wall === 'h' ? d.x : d.y)) <= d.w / 2 && Math.abs((d.wall === 'h' ? z : x) - (d.wall === 'h' ? d.y : d.x)) <= 2 * map.wall);
  const seen = new Map(), frustum = new THREE.Frustum(), point = new THREE.Vector3(), GAP = 0.5, STEP = 0.05;
  function sees(i) {
    if (seen.has(i)) return seen.get(i);
    aim(i); frustum.setFromProjectionMatrix(new THREE.Matrix4().multiplyMatrices(lens.projectionMatrix, lens.matrixWorldInverse));
    const cx = lens.position.x, cz = lens.position.z, home = map.cams[i].room;
    const line = (x, z) => {
      const dx = x - cx, dz = z - cz, n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / STEP));
      for (let k = 1, at = home; k <= n; k++) {
        const px = cx + dx * k / n, pz = cz + dz * k / n, r = roomAt(px, pz);
        if (r && r !== at) { if (!through(at, r, px, pz)) return false; at = r; }
      }
      return true;
    };
    const reach = (x0, z0, x1, z1) => { for (const fx of [0.5, 0, 1]) for (const fz of [0.5, 0, 1]) if (line(x0 + (x1 - x0) * fx, z0 + (z1 - z0) * fz)) return true; return false; };
    const rooms = new Set([home]);
    for (const r of map.rooms) {
      if (rooms.has(r.id)) continue;
      look: for (const q of r.rects) for (let z = q[1] + GAP / 2; z < q[3]; z += GAP) for (let x = q[0] + GAP / 2; x < q[2]; x += GAP) {
        if ([0, r.ceil / 2, r.ceil].some((h) => frustum.containsPoint(point.set(x, h, z))) && line(x, z)) { rooms.add(r.id); break look; }
      }
    }
    const answer = { cam: i, rooms, reach };
    seen.set(i, answer); return answer;
  }

  let up = 0, since = 1e9, due = false, shown = -1, pictures = 0, last = -1, lastAt = -1e9;
  let said = null;                                         // the words on the tablet now, for tests and for a board in a headset (R52); null with the tablet down
  // what the camera's picture cost the last time it was drawn, how many have been drawn, and (for tests) how wide the lens it was
  // drawn through is, in degrees across the picture, read back from the lens itself (the map's cam_fov)
  const cost = { drawn: 0, calls: 0, triangles: 0, across: 0 };
  // One body step. on: the tablet is held up; cam: which camera; session: the night
  function step({ on, cam, session, route = {}, key = 'Tab' }) {
    up += ((on ? 1 : 0) - up) * 0.25; if (up < 0.01 && !on) up = 0;
    group.visible = up > 0;
    group.position.set(0, -LOW - (1 - up) * 0.3, -AWAY); group.rotation.x = -(1 - up) * 0.9;
    if (!on) { since = 1e9; due = false; shown = -1; said = null; return; }
    drawTiles(cam);
    const night = session.night, F = night.F, c = map.cams[cam];
    const left = night.jobs.filter((j) => j.fixedAt < 0), mine = (j) => session.body.jobs.find((q) => q.code === j.code);
    const sheet = left.length ? 'Broken: ' + left.map((j) => `${mine(j).what} (${session.roomName(mine(j))})`).join('; ') : night.jobs.length ? 'Nothing broken right now.' : 'Nothing broken yet.';
    const names = left.map((j) => `${FAULT[j.code] ?? mine(j).what} (${session.roomName(mine(j))})`), fit = names.length > ROWS - 1 ? ROWS - 2 : names.length;
    const list = !names.length ? [sheet] : names.slice(0, fit);
    if (names.length > fit) list.push(`and ${names.length - fit} more`);
    const dead = F.nocam ? ['No picture.', 'The camera server is down.'] : F.haze ? ['No picture.', 'The cameras see only haze.'] : null;
    const first = dead && left.length ? mine(left[0]) : null;
    const guide = first && outageGuide(route, first, session.roomName(first), key);
    // Once the large compass is up, use the strip for the guard's room
    // and shift progress instead of drawing a second, smaller compass.
    writeStrip([`${session.clock}  CAM ${cam + 1}  ${c.name}`, ...list], guide ? { here: route.here, code: route.code } : route,
      night.jobs.length - left.length, session.cfg?.jobs.count ?? rules.jobs.count);
    said = { clock: session.clock, camera: cam + 1, cameras: map.cams.length, name: c.name, sheet, lines: strip.lines, directions: strip.directions, noPicture: null,
      jobs: left.map((j, i) => ({ code: j.code, words: names[i], row: i < fit ? i + 2 : null })) };
    blank.visible = !!dead; screen.visible = !dead;
    // R527: no picture is drawn while the card is up, and the last one drawn is from before it. So the count to the next picture
    // does not stand still under the card but is put where it is with the tablet down: the first step the card is gone asks for
    // a picture at once, and the picture plane never comes back with the old one on it. The pace from then on is as before.
    // R527, second candidate: draw() draws a camera's picture of the same camera at most once in `feed.pictures` pictures of the
    // view, counted from this camera's last picture. That picture is from before the card as well, so under the card the count is
    // put back to where it is before any picture: the first picture after the card is drawn however few pictures of the view were
    // made under it (a bot or a check that runs many steps to a picture). From that picture on the rule counts as before, and a
    // change of camera is drawn at once as before.
    if (dead) {
      writeOutage(dead, guide); said.noPicture = dead;
      if (guide) said.guide = guide;
      due = false; since = 1e9; lastAt = -1e9; return;
    }
    if (++since >= feed.every || cam !== shown) { since = 0; due = true; shown = cam; }
  }
  // Once a picture, before the view is drawn: draws the camera's picture if one is due, and at most once in `feed.pictures`
  // pictures of the view (a change of camera is drawn at once), so a slow machine does not draw it with every picture.
  // scene: what the cameras look at; hiding(sees(camera)): the things this camera's picture leaves out (the tablet itself always is)
  // around(true) is called just before the camera's picture is drawn and around(false) just after (R21: the light copies of the casts)
  function draw({ scene, hiding = () => [], around = null }) {
    pictures++;
    if (!due || shown < 0 || (shown === last && pictures - lastAt < feed.pictures)) return false;
    due = false; last = shown; lastAt = pictures;
    const hide = hiding(sees(shown));
    aim(shown);
    const was = hide.map((o) => o?.visible), keep = renderer.getRenderTarget(), auto = renderer.shadowMap.autoUpdate, back = scene.background;
    hide.forEach((o) => { if (o) o.visible = false; }); group.visible = false;
    level.value = rules.stage.feed.level;
    sight.intensity = rules.stage.nightSight; renderer.shadowMap.autoUpdate = false;     // the shadows of the last picture serve: no second shadow pass
    const info = renderer.info, c0 = info.autoReset ? 0 : info.render.calls, t0 = info.autoReset ? 0 : info.render.triangles;
    const eyes = renderer.xr.enabled; renderer.xr.enabled = false;                          // a camera's picture is one flat picture, never the headset's two eyes (R29)
    around?.(true);
    renderer.setRenderTarget(target); renderer.setClearColor(0x000000, 1); renderer.clear(); renderer.render(scene, lens);
    around?.(false);
    renderer.xr.enabled = eyes;
    cost.drawn++; cost.calls = info.render.calls - c0; cost.triangles = info.render.triangles - t0;
    cost.across = +(2 * Math.atan(1 / lens.projectionMatrix.elements[0]) * 180 / Math.PI).toFixed(2);
    renderer.setRenderTarget(keep); renderer.shadowMap.autoUpdate = auto; sight.intensity = 0; scene.background = back;
    hide.forEach((o, i) => { if (o) o.visible = was[i]; }); group.visible = true;
    return true;
  }
  // top() (R416): where the top of the tablet's slab stands in the picture now, in hundredths of the view's height from the top of
  // the view (0 its top edge, 100 its bottom edge; it can be under 0), or null while the tablet is not drawn. From the group's own
  // place and tilt as the last body step left them (step, above) and the lens of the view's camera: the highest of the slab's eight
  // corners. For the words of a flat page, which stand clear of the tablet (screens.js, clearOf). It reads and keeps nothing; it is
  // not for a headset, whose two eyes have lenses of their own.
  const corner = new THREE.Vector3(), held = new THREE.Matrix4();
  function top() {
    if (!group.visible) return null;
    fit();                                                 // R435: the scale this picture will be drawn with
    held.compose(group.position, group.quaternion, group.scale);
    const p = slab.geometry.parameters; let hi = -Infinity;
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
      corner.set(sx * p.width / 2, slab.position.y + sy * p.height / 2, slab.position.z + sz * p.depth / 2).applyMatrix4(held).applyMatrix4(camera.projectionMatrix);
      if (corner.y > hi) hi = corner.y;
    }
    return (1 - hi) * 50;
  }
  function reset() { up = 0; since = 1e9; due = false; shown = -1; last = -1; said = null; group.visible = false; }
  // For tests only: the camera's picture is drawn again with the next picture of the view, though no step has gone by. A held
  // night (holdAt, R199) takes no step, so nothing else would draw it again after a test leaves a creature out or sets a gain
  // (tools/feed.mjs). false with the tablet down. A player has no key for it.
  function again() { if (shown < 0) return false; due = true; lastAt = -1e9; return true; }
  // words(): null with the tablet down; else { clock, camera (1 to 9), cameras, name, sheet (the whole job sheet, each thing's full sentence), lines (the lines as drawn: the
  // clock and camera, then one a broken thing, two to four in all), jobs (each thing broken now, in the order they broke: { code, words (as drawn, without what
  // stands before it on its row), row (2 to 4, or null where it has none) }), noPicture (null or the outage),
  // guide (the large compass and repair instructions, only on a lost feed) }
  return { group, sight, step, draw, reset, again, lens, aim, sees, cost, tiles, tileAt, face, top, words: () => (said ? { ...said } : null), get shown() { return shown; } };
}
