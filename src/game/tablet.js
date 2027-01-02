import * as THREE from 'three';
import { DAWN_GOAL, faultLabel, arrowAngle, turnText, shiftLog } from './directions.js';
import { repairGuide } from './repair-guide.js';

// The failed camera is not a map of the room on that camera. Give the
// guard a bearing to the first outstanding job, even if a later job
// caused the outage. Don't disclose anything about a hunter's position.
export function outageGuide(route, job, room, key, work = job, stageEnd) {
  if (!job || route.code !== job.code || !route.next || !Number.isFinite(route.bearing)) return null;
  const turn = turnText(route.turn);
  const repair = repairGuide(job, work, stageEnd);
  return {
    angle: arrowAngle(route.bearing),
    caption: route.bend?.first ?? (route.door ? 'Next door  ·  ' + turn : turn),
    next: route.bend?.after ?? route.next, goal: faultLabel(job, work, stageEnd) + ' in ' + room,
    action: key === 'Tab' ? repair.desktop : repair.tablet,
    lower: key + ': Close',
  };
}

// The tablet: held up in front of the eyes, it shows one of the nine cameras, the clock and tonight's job sheet.
// Stand-in: a dark slab with a picture. The camera's picture is drawn into a small target a few times a second.
// With the cameras out (J11) or the building full of haze (J3) there is no picture, as the rules have it.
export function buildTablet({ map, rules, renderer, camera }) {
  const feed = rules.stage.feed, AWAY = 0.26, W = 0.24, H = W * feed.height / feed.width;   // nearer than the grid lets a wall come to the eyes
  const group = new THREE.Group(); group.name = 'tablet'; group.visible = false;
  // Keep the slab centred on the hand. The VR holder fits its actual
  // corners in both eyes. Neither the feed nor the camera keys shrink.
  const TL = feed.tiles ?? null, above = TL ? TL.tall + TL.gap : 0;
  const stripW = 1024, stripH = 288, band = W * stripH / stripW;
  const below = band + 0.002, pictureY = (below - above) / 2;
  const slab = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, H + above + below + 0.01, 0.008), new THREE.MeshBasicMaterial({ color: '#050506' }));
  slab.position.z = -0.005; group.add(slab);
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
  screen.position.y = pictureY; group.add(screen);
  // words: a strip under the picture, and a card in place of the picture when there is none
  const canvasFor = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return { c, g: c.getContext('2d'), t, text: null }; };
  const strip = canvasFor(stripW, stripH), card = canvasFor(feed.width, feed.height);
  const bar = new THREE.Mesh(new THREE.PlaneGeometry(W, band), new THREE.MeshBasicMaterial({ map: strip.t, color: new THREE.Color(0.35, 0.35, 0.35) }));
  bar.position.y = pictureY - H / 2 - below + band / 2; group.add(bar);
  const blank = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: card.t, color: new THREE.Color(0.3, 0.3, 0.3) }));
  blank.position.set(0, pictureY, 0.0005); blank.visible = false; group.add(blank);
  // The tablet is in the hand, in front of everything: it is drawn after the building and over it, so a wall the player stands
  // against does not cut through it (R51). Its own parts keep their order: slab, picture and words, the card.
  // the row of tiles: one plane and one small picture of nine numbers, written again only when another camera is shown
  const N = map.cams.length, PX = 128, tilesCanvas = TL ? canvasFor(N * PX, Math.round(PX * TL.tall / (W / N))) : null;
  const row = TL ? new THREE.Mesh(new THREE.PlaneGeometry(W, TL.tall), new THREE.MeshBasicMaterial({ map: tilesCanvas.t, color: new THREE.Color(0.35, 0.35, 0.35) })) : null;
  if (row) { row.name = 'camera tiles'; row.position.set(0, pictureY + H / 2 + TL.gap + TL.tall / 2, 0); group.add(row); }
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
  // When the picture is out, the selection can still change. The last
  // camera we rendered isn't necessarily the key that's lit now.
  const tiles = () => (row ? map.cams.map((c, i) => ({ cam: i, number: i + 1, name: c.name, at: [(i + 0.5) * W / N - W / 2, row.position.y], size: [W / N, TL.tall], shown: i === tilesShow })) : []);
  const tileAt = (x, y) => (row && Math.abs(y - row.position.y) <= TL.tall / 2 && Math.abs(x) < W / 2 ? Math.min(N - 1, Math.floor((x + W / 2) / (W / N))) : -1);
  // face(): the parts of the tablet's face in the same space, each { at: [x, y] (its middle), size: [w, h] }: the slab, the picture, the strip of words, the row of tiles (null without one)
  const part = (m) => ({ at: [m.position.x, m.position.y], size: [m.geometry.parameters.width, m.geometry.parameters.height] });
  const face = () => ({ slab: part(slab), picture: part(screen), strip: part(bar), tiles: row ? part(row) : null });
  [slab, screen, bar, blank, ...(row ? [row] : [])].forEach((m, k) => { m.material.depthFunc = THREE.AlwaysDepth; m.renderOrder = 1000 + (m === slab ? 0 : m === blank ? 2 : 1); });
  camera.add(group);
  // Fit the raised tablet as one piece. Recompute at composition time so a
  // resize or a change of headset doesn't need to wait for a body step.
  // The row and its touch targets always stay in the same local space.
  const LOW = 0.02, slabAt = (() => { const q = slab.geometry.parameters, out = [];
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) out.push([sx * q.width / 2, slab.position.y + sy * q.height / 2, slab.position.z + sz * q.depth / 2]);
    return out; })();
  let up = 0, aside = 0;
  function pose(x = 0, y = -LOW) { group.position.set(x, y - (1 - up) * 0.3, -AWAY); }
  function fit() {
    let s = 1, cx = 0, cy = -LOW;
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
      if (aside && !e[8] && !e[9] && e[0] > 0 && e[5] > 0) {
        // On foot keep the path and beam clear throughout a chase,
        // even if the beam slips off the Statue. Take whichever
        // leaves a bigger feed: the left 34% or the bottom 37% of the view.
        const halfX = AWAY / e[0], halfY = AWAY / e[5];
        const { width, height } = slab.geometry.parameters;
        const left = 0.68 * halfX / width, low = 0.74 * halfY / height;
        const size = Math.min(s, 1.88 * halfX / width, Math.max(left, low));
        if (left >= low) cx = -aside * (width * size / 2 + Math.min(0.26 * halfX, 0.46 * halfY));
        cy += aside * (height * size / 2 - 0.92 * halfY + LOW);
        s += aside * (size - s);
      }
    }
    if (group.visible) pose(cx, cy);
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
  function writeOutage(dead, guide, many, warning) {
    const title = guide?.alert ?? dead[1];
    const text = guide ? [title, guide.lower, guide.angle, guide.caption, guide.next, many, guide.action].join('\n')
      : [warning, ...dead].join('\n');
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
    if (warning) {
      // One instruction in place of the compass. Keep the camera fault
      // separate from the guard's warning, and the controls on the strip.
      g.fillStyle = '#132d24'; g.fillRect(0, 0, 480, 50);
      line(dead[1], 18, 26, 24, pale, 444);
      g.fillStyle = amber; g.fillRect(0, 50, 480, 3);
      g.textAlign = 'center';
      const parts = warning.split(' · ');
      parts.forEach((part, i) => line(part, 240, 161 + (i - (parts.length - 1) / 2) * 56, 38, amber, 444));
    } else if (guide) {
      g.fillStyle = '#372716'; g.fillRect(0, 0, 480, 46);
      g.fillStyle = amber; g.fillRect(0, 0, 6, 46);
      line(title, 18, 24, 22, amber, 315);
      g.textAlign = 'right'; line(guide.lower, 465, 24, 23, pale, 115);
      g.textAlign = 'left';
      // A single alarm leaves room for the repair action on the strip.
      // With two or more, keep the action here above the full alarm list.
      const cy = many ? 130 : 158, radius = many ? 62 : 74;
      g.save(); g.translate(91, cy);
      g.lineWidth = 3; g.strokeStyle = '#ac8751';
      g.beginPath(); g.arc(0, 0, radius, 0, Math.PI * 2); g.stroke();
      for (let i = 0; i < 4; i++) {
        g.fillStyle = pale; g.fillRect(-2, -radius - 5, 4, 10); g.rotate(Math.PI / 2);
      }
      g.rotate(guide.angle); g.scale(radius / 55, radius / 55);
      g.fillStyle = amber;
      g.beginPath(); g.moveTo(0, -44); g.lineTo(32, 32); g.lineTo(0, 18); g.lineTo(-32, 32); g.closePath(); g.fill();
      g.restore();
      line(guide.caption.toUpperCase(), 183, cy - 32, 24, pale, 285);
      line(guide.next, 181, cy + 24, 52, amber, 287);
      if (many) {
        g.fillStyle = '#486058'; g.fillRect(17, 213, 446, 2);
        line(guide.action, 17, 243, 25, pale, 446);
      }
    } else {
      dead.forEach((l, i) => line(l, 18, 109 + i * 52, 26, amber, 444));
    }
    g.restore(); card.t.needsUpdate = true;
  }

  // A warning replaces the location only when it isn't on the card.
  // Keep the camera, clock, repair count and every alarm in either case.
  const ROWS = 4;
  function writeStrip({ clock, cam, list, route, fixed, total, guide, controls, warning, statueHold, active, hold }) {
    const camera = 'CAM ' + (cam + 1), name = map.cams[cam].name;
    const room = route.here || 'Security office', progress = fixed + ' of ' + total + ' fixed';
    const lines = [clock + '  ' + camera + '  ' + name, ...list];
    const turn = route.bend?.first ?? route.turn, next = route.bend?.after ?? route.next;
    const directions = [warning ?? 'You: ' + room, ...(hold ? [progress] : route.next
      ? [turn.toUpperCase(), next, progress]
      : [progress, fixed === total ? DAWN_GOAL : 'Fix all by 6 AM'])];
    // The large compass already shows the bearing when cameras are out.
    const heading = !guide && Number.isFinite(route.bearing) ? arrowAngle(route.bearing) : null;
    const key = [...lines, ...directions, ...controls, heading, guide?.action, active, statueHold].join('\n');
    if (strip.text === key) return;
    strip.text = key; strip.lines = lines; strip.directions = directions;
    const g = strip.g, amber = '#ffca76', pale = '#edf8ee', mint = '#a3dfbc';
    const text = (words, x, y, size, ink, width, align = 'left') => {
      g.textAlign = align; g.font = 'bold ' + size + 'px system-ui, sans-serif';
      g.fillStyle = ink; g.fillText(words, x, y, width);
    };
    g.textBaseline = 'middle';
    g.fillStyle = '#07110f'; g.fillRect(0, 0, stripW, stripH);
    g.fillStyle = '#132d24'; g.fillRect(0, 0, stripW, 66);
    text(camera, 18, 35, 51, mint, 176);
    text(name, 212, 35, 58, pale, 499);
    text(clock, 1005, 35, 58, pale, 273, 'right');
    if (warning) {
      g.fillStyle = statueHold ? mint : '#ffb379'; g.fillRect(0, 66, 720, 66);
      text(warning, 18, 101, 54, statueHold ? '#07110f' : '#271108', 684);
    } else {
      text('YOU', 18, 101, 49, mint, 176);
      text(room, 212, 101, 55, pale, 499);
    }
    text(progress, 1005, 101, 50, mint, 273, 'right');

    g.fillStyle = active ? '#24190c' : '#0a1b15'; g.fillRect(0, 136, stripW, 152);
    g.fillStyle = active ? amber : '#537662'; g.fillRect(0, 136, stripW, 4);
    if (!active || (hold && list.length === 1)) {
      if (heading !== null) {
        pointer(53, 177, 33);
        text(turnText(route.turn) + '  ·  ' + route.next, 104, 178, 52, amber, 636);
        text(list[0], 1005, 178, 44, mint, 245, 'right');
      } else text(list[0], 18, 178, 53, active ? amber : pale, 988);
      text(controls[0], 18, 248, 50, mint, 694);
      if (controls[1]) text(controls[1], 1005, 248, 50, mint, 267, 'right');
    } else if (list.length === 1) {
      text(list[0], 18, 178, 57, amber, 988);
      if (guide) text(guide.action, 18, 248, 49, pale, 988);
      else if (heading !== null) {
        pointer(53, 247, 33);
        text(turnText(turn) + '  ·  ' + next, 104, 248, 55, pale, 902);
      } else text('Fix all by 6 AM', 18, 248, 50, pale, 988);
    } else {
      // With several alarms the amber one owns the bearing. Keep all
      // three room names visible. The outage card has its own pointer.
      const height = 144 / list.length, side = heading !== null || hold;
      list.forEach((line, i) => text(line, 16, 142 + (i + 0.5) * height,
        list.length === 3 ? 41 : 48, i === 0 ? amber : pale, side ? 606 : 990));
      if (side) { g.fillStyle = '#85643c'; g.fillRect(639, 152, 3, 124); }
      if (hold) {
        controls.forEach((control, i) => text(control, 661, 181 + i * 65, 46, mint, 345));
      } else if (heading !== null) {
        pointer(688, 181, 32);
        text(turn, 734, 181, 46, pale, 272);
        text(next, 661, 246, 51, amber, 345);
      }
    }
    function pointer(x, y, radius) {
      g.save(); g.translate(x, y); g.rotate(heading);
      g.lineWidth = 3; g.strokeStyle = '#b98b4d';
      g.beginPath(); g.arc(0, 0, radius, 0, 2 * Math.PI); g.stroke();
      g.fillStyle = amber;
      g.beginPath(); g.moveTo(0, -26); g.lineTo(20, 19); g.lineTo(0, 10); g.lineTo(-20, 19);
      g.closePath(); g.fill(); g.restore();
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

  let since = 1e9, due = false, shown = -1, pictures = 0, last = -1, lastAt = -1e9;
  let said = null;                                         // the words on the tablet now, for tests and for a board in a headset (R52); null with the tablet down
  // what the camera's picture cost the last time it was drawn, how many have been drawn, and (for tests) how wide the lens it was
  // drawn through is, in degrees across the picture, read back from the lens itself (the map's cam_fov)
  const cost = { drawn: 0, calls: 0, triangles: 0, across: 0 };
  // One body step. on: the tablet is held up; cam: which camera; session: the night
  function step({ on, cam, session, route = {}, key = 'Tab', warning = null, statueHold, escape, stageEnd, clearAim = false }) {
    // Raise and lower on the same side. Slide only if a charge begins
    // or ends while reading, never in response to the hunter's position.
    if (on) {
      const goal = clearAim ? 1 : 0;
      aside = !up || Math.abs(goal - aside) < 0.01 ? goal : aside + (goal - aside) * 0.35;
    }
    up += ((on ? 1 : 0) - up) * 0.25; if (up < 0.01 && !on) up = 0;
    group.visible = up > 0;
    pose(); group.rotation.x = -(1 - up) * 0.9;
    if (!on) { since = 1e9; due = false; shown = -1; said = null; return; }
    drawTiles(cam);
    const night = session.night, c = map.cams[cam];
    const { clock, left, fixed, total, outage } = shiftLog(session, rules);
    const mine = (j) => session.body.jobs.find((q) => q.code === j.code);
    const names = left.map(j => {
      const job = mine(j);
      return `${faultLabel(job, j, stageEnd)} (${session.roomName(job)})`;
    });
    const sheet = left.length ? 'Broken: ' + left.map((j, i) => j.code === 'J7' ? names[i]
      : `${mine(j).what} (${session.roomName(mine(j))})`).join('; ') : night.jobs.length ? 'Nothing broken right now.' : 'Nothing broken yet.';
    const fit = names.length > ROWS - 1 ? ROWS - 2 : names.length;
    const list = names.slice(0, fit);
    if (names.length > fit) list.push(`and ${names.length - fit} more`);
    if (!escape && left.length > 1 && route.code === left[0].code) list[0] = 'Route: ' + list[0];
    const dead = outage === 'offline' ? ['No picture.', 'The camera server is down.'] : outage === 'haze' ? ['No picture.', 'The cameras see only haze.'] : null;
    const first = dead && left.length ? mine(left[0]) : null;
    // During an escape the normal bearing can point back across the
    // pursuit. Borrow the compass, not the repair log or the video feed.
    // Waiting through the search has no bearing. Neither a default
    // straight-ahead arrow nor the next repair is a safe direction.
    const hold = escape && !Number.isFinite(escape.bearing);
    const guide = hold ? null : dead && escape ? {
      alert: escape.heading, caption: 'Escape  ·  ' + escape.turn, next: escape.next,
      angle: arrowAngle(escape.bearing), lower: key + ': Close', action: dead[1],
    } : first && outageGuide(route, first, session.roomName(first), key, left[0], stageEnd);
    // The requested hiding place borrows the strip's pointer, never
    // the alarm list. A hunter's warning or escape owns the strip first.
    const cover = !escape && !warning && !left.length ? route.cover : null;
    const course = cover
      ? { here: route.here, next: cover.name, turn: cover.turn, bearing: cover.bearing }
      : hold ? { here: route.here } : escape ?? route;
    const controls = [];
    if (!left.length) {
      // Teach the cost of an open screen between alarms, not as a
      // proximity warning. The advice is the same on every camera.
      const busy = warning || escape || cover;
      if (fixed === total) list.push(busy ? 'All fixed' : 'All fixed. ' + DAWN_GOAL + '.');
      else list.push(busy ? 'No alarms' : 'This glow can reveal your hiding spot.');
    }
    if (!left.length || hold) {
      const short = left.length > 1, next = map.cams[(cam + 1) % N].name;
      controls.push(escape?.control ?? (key === 'Tab' ? '1–' + N + (short ? ': Cameras' : ': Switch cameras')
        : (key === 'X' ? 'Y' : 'B') + ': Next' + (short ? '' : ' · ' + next)));
      // The light and entry warnings already name the close button.
      if (escape?.coverAction !== 'light' && escape?.coverAction !== 'enter') controls.push(key + ': Close');
    }
    const onCard = hold && dead;
    writeStrip({ clock, cam, list, route: course, fixed, total, guide, controls, warning: onCard ? null : warning, statueHold, active: !!left.length, hold });
    said = { clock, camera: cam + 1, cameras: N, name: c.name, sheet, lines: strip.lines, directions: strip.directions, controls, fixed, total, here: route.here, noPicture: null,
      jobs: left.map((j, i) => ({ code: j.code, words: names[i], row: i < fit ? i + 2 : null })) };
    if (warning) said.warning = warning;
    if (statueHold) said.statueHold = statueHold;
    if (escape?.heading) said.escapeHeading = escape.heading;
    if (cover) said.coverCue = cover.code;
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
      writeOutage(dead, guide, list.length > 1, onCard ? warning : null); said.noPicture = dead;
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
  function reset() { up = aside = 0; since = 1e9; due = false; shown = -1; last = -1; said = null; group.visible = false; }
  // For tests only: the camera's picture is drawn again with the next picture of the view, though no step has gone by. A held
  // night (holdAt, R199) takes no step, so nothing else would draw it again after a test leaves a creature out or sets a gain
  // (tools/feed.mjs). false with the tablet down. A player has no key for it.
  function again() { if (shown < 0) return false; due = true; lastAt = -1e9; return true; }
  // words(): null when down. When up, lines gives the feed header and
  // watch/alarm list; jobs.row indexes that list after the header (1-based).
  // here, fixed, total and directions describe the guard, not the lens.
  // controls are the quiet hints. guide is the outage compass, if any.
  return { group, sight, step, draw, reset, again, lens, aim, sees, cost, tiles, tileAt, face, top,
    words: () => (said ? { ...said } : null), get shown() { return shown; }, get lowered() { return 1 - up; } };
}
