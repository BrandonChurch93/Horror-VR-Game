import * as THREE from 'three';
import { Mesher } from './mesher.js';
import { floorLit, STAND_IN_DECAY, STAND_IN_WINDOW } from '../core/play.js';
import ROOMS from '../../data/rooms.json';
import SHOW from '../../config/showcase.json';

// The whole museum at true size from data/map.json, as plain shapes. Every finished room replaces its part of this.
// Map x runs across the building, map y runs back to front and becomes world z. Up is world y.

const FLOOR = { stone: '#6a625a', wood: '#6c543b', concrete: '#5b5856', lino: '#585d63', tile: '#55656b' };
const WALLC = '#c9c0ad';
const KIND = {
  oak: '#6b4c2f', stone: '#a39a8b', metal: '#7c8288', armour: '#8a8f96', glass: '#9cc4d4', wall: '#c9c0ad', crate: '#8a6a44',
  rack: '#5c6064', sheet: '#d8d2c4', fabric: '#7a2f2f', gold: '#b8923a', grate: '#3c3f42', bone: '#d9cdb4', rope: '#8c2b2b',
};
const T = 0.15; // half the thickness of a wall
const PANE = new THREE.PlaneGeometry(1, 1), _pane = new THREE.Matrix4(), _size = new THREE.Vector3();

// Where a fire door's leaf, held open, lies along the wall at z: FIRE_LEAF m east of the mark, or west of it when a
// door of that wall (its opening and FIRE_CLEAR m each side, the width of a door's surround) would stand behind it.
const FIRE_LEAF = 1.4, FIRE_CLEAR = 0.2;
export function fireLeaf(M, w, z) {
  const hit = (a, b) => M.doors.some((d) => d.wall === 'h' && d.y === z && a < d.x + d.w / 2 + FIRE_CLEAR && b > d.x - d.w / 2 - FIRE_CLEAR);
  return hit(w.x0, w.x0 + FIRE_LEAF) && !hit(w.x0 - FIRE_LEAF, w.x0) ? [w.x0 - FIRE_LEAF, w.x0] : [w.x0, w.x0 + FIRE_LEAF];
}

// every edge between two different rooms (or a room and outside)
export function wallSegments(M) {
  const xs = new Set([0, M.W]), ys = new Set([0, M.H]);
  M.rooms.forEach((r) => r.rects.forEach(([x0, y0, x1, y1]) => (xs.add(x0), xs.add(x1), ys.add(y0), ys.add(y1))));
  const X = [...xs].sort((a, b) => a - b), Y = [...ys].sort((a, b) => a - b);
  const at = (x, y) => {
    for (let i = 0; i < M.rooms.length; i++) for (const [x0, y0, x1, y1] of M.rooms[i].rects) if (x > x0 && x < x1 && y > y0 && y < y1) return i;
    return -1;
  };
  const segs = [];
  for (const y of Y) {
    let cur = null;
    for (let i = 0; i < X.length - 1; i++) {
      const xm = (X[i] + X[i + 1]) / 2, a = at(xm, y - 0.01), b = at(xm, y + 0.01);
      if (a === b) { cur = null; continue; }
      if (cur && cur.a === a && cur.b === b && cur.hi === X[i]) cur.hi = X[i + 1];
      else segs.push((cur = { o: 'h', at: y, lo: X[i], hi: X[i + 1], a, b }));
    }
  }
  for (const x of X) {
    let cur = null;
    for (let i = 0; i < Y.length - 1; i++) {
      const ym = (Y[i] + Y[i + 1]) / 2, a = at(x - 0.01, ym), b = at(x + 0.01, ym);
      if (a === b) { cur = null; continue; }
      if (cur && cur.a === a && cur.b === b && cur.hi === Y[i]) cur.hi = Y[i + 1];
      else segs.push((cur = { o: 'v', at: x, lo: Y[i], hi: Y[i + 1], a, b }));
    }
  }
  return segs;
}

// The night sky behind a window that is cut through its wall: how far outside the wall line the pale pane stands
// (a lantern hangs between), and how far it runs past the window's sides, above it and below.
const SKY_OUT = 1.6, SKY_WIDE = 9;
const openToSky = (m) => m.name === 'Skylight' || m.name.includes('roof');

// built: ids of the furniture those files hold (data/rooms.json, `built`).
// finished: ids of rooms that have a built file. For those the grey-box draws no floor, ceiling or sky, and only the
// far half of each wall they share, so the built room's own wall faces and half reveals fit exactly.
export function buildGreybox(M, { finished = [], built = [], scanned = [] } = {}) {
  const builtIds = new Set(built); // furniture a finished room's file holds, so it is not drawn here as a block
  const scannedIds = new Set(scanned); // pedestals whose scanned statue is loaded (data/statues.json)
  const RID = Object.fromEntries(M.rooms.map((r) => [r.id, r]));
  const done = new Set(finished);
  const inDone = (x, z) => M.rooms.some((r) => done.has(r.id) && r.rects.some(([x0, z0, x1, z1]) => x > x0 && x < x1 && z > z0 && z < z1));
  // the rooms of the rough pass among the finished ones (the Play settings only: the Film setting loads none)
  const roughRoom = (r) => !!r && done.has(r.id) && !!ROOMS[r.id]?.rough;
  const inRough = (x, z) => M.rooms.some((r) => roughRoom(r) && r.rects.some(([x0, z0, x1, z1]) => x > x0 && x < x1 && z > z0 && z < z1));
  // a rough room whose file was built with its outside windows cut (data/rooms.json, `outside_windows`)
  const inCut = (x, z) => M.rooms.some((r) => roughRoom(r) && ROOMS[r.id].outside_windows > 0 && r.rects.some(([x0, z0, x1, z1]) => x > x0 && x < x1 && z > z0 && z < z1));
  // and one whose file cuts them through the whole wall (`windows_through`, ruled Dec 12, request R92): what stands
  // outside is seen through the glass, so the night sky stands out from the wall, behind the lantern
  const inThrough = (x, z) => M.rooms.some((r) => roughRoom(r) && ROOMS[r.id].windows_through && r.rects.some(([x0, z0, x1, z1]) => x > x0 && x < x1 && z > z0 && z < z1));
  // a window of a rough room that has a lantern hung outside it (the room's record, `lamps`): the lantern is in the
  // room's baked light, so the stand-in light of that window is left out (the same ruling)
  const lantern = (m) => roughRoom(RID[m.room]) && (ROOMS[m.room].lamps ?? []).some((l) => l.outside &&
    Math.hypot(Math.max(m.x0 - l.at[0], 0, l.at[0] - m.x1), Math.max(m.y0 - l.at[2], 0, l.at[2] - m.y1)) < SKY_OUT);
  const solid = new Mesher(), walls = new Mesher(), floors = new Mesher(), ceils = new Mesher();
  const glass = new Mesher(), sky = new Mesher(), moon = new Mesher(), glow = new Mesher();

  // Skylights and the glass roof are real openings: the moon is one light that comes through them,
  // so the patches on the floor and the shafts in the air are drawn, not painted on.
  const SLAB = 0.5;
  for (const r of M.rooms) for (const [x0, y0, x1, y1] of r.rects) {
    if (done.has(r.id)) continue;
    floors.flat(x0, y0, x1, y1, 0, FLOOR[r.floor], true);
    const holes = M.moon.filter((m) => m.room === r.id && openToSky(m));
    if (!holes.length) { ceils.box(x0, r.ceil, y0, x1, r.ceil + SLAB, y1, '#8d857a'); continue; }
    const xs = [...new Set([x0, x1, ...holes.flatMap((h) => [h.x0, h.x1])])].sort((a, b) => a - b);
    const ys = [...new Set([y0, y1, ...holes.flatMap((h) => [h.y0, h.y1])])].sort((a, b) => a - b);
    for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) {
      const cx = (xs[i] + xs[i + 1]) / 2, cy = (ys[j] + ys[j + 1]) / 2;
      if (holes.some((h) => cx > h.x0 && cx < h.x1 && cy > h.y0 && cy < h.y1)) continue;
      ceils.box(xs[i], r.ceil, ys[j], xs[i + 1], r.ceil + SLAB, ys[j + 1], '#8d857a');
    }
    for (const h of holes) {
      // glazing bars across the top of the well
      const nx = Math.max(2, Math.round((h.x1 - h.x0) / 0.85)), ny = Math.max(2, Math.round((h.y1 - h.y0) / 1.6));
      for (let k = 1; k < nx; k++) { const x = h.x0 + (h.x1 - h.x0) * k / nx; ceils.box(x - 0.025, r.ceil + SLAB - 0.1, h.y0, x + 0.025, r.ceil + SLAB, h.y1, '#3b3a38'); }
      for (let k = 1; k < ny; k++) { const y = h.y0 + (h.y1 - h.y0) * k / ny; ceils.box(h.x0, r.ceil + SLAB - 0.12, y - 0.04, h.x1, r.ceil + SLAB, y + 0.04, '#3b3a38'); }
    }
  }
  for (const m of M.moon) {
    if (done.has(m.room)) continue;
    if (openToSky(m)) sky.flat(m.x0, m.y0, m.x1, m.y1, RID[m.room].ceil + SLAB - 0.02, '#b9ceff', false);
    else moon.flat(m.x0, m.y0, m.x1, m.y1, 0.012, '#9db8ff', true);
  }

  // `bare`: a plain piece of wall. Where it is the far half of a rough room's wall, its face in the middle of the
  // wall, looking into that room, is not drawn: the room's own wall face stands 15 cm in front of the whole of it,
  // so nothing may see it, and lit by this side's stand-in light it showed as a bright column one pixel wide in the
  // room's corner wherever the room's wall was seen nearly edge-on (request R85). The sculpture court's walls keep
  // the face: with it gone the Film setting's five pictures change, and they may not.
  const wallBox = (s, u0, u1, y0, y1, hex, grow = 0, bare = false) => {
    if (u1 - u0 < 1e-6 || y1 - y0 < 1e-6) return;
    const n0 = s.at + s.n0 - (s.n0 ? grow : 0), n1 = s.at + s.n1 + (s.n1 ? grow : 0);
    const hid = !bare ? '' : !s.n0 && roughRoom(M.rooms[s.a]) ? '-' : !s.n1 && roughRoom(M.rooms[s.b]) ? '+' : '';
    if (s.o === 'h') walls.box(u0, y0, n0, u1, y1, n1, hex, hid && 'z' + hid);
    else walls.box(n0, y0, u0, n1, y1, u1, hex, hid && 'x' + hid);
  };
  for (const s of wallSegments(M)) {
    // the half of the wall on a finished room's side belongs to that room's file
    s.n0 = s.a >= 0 && done.has(M.rooms[s.a].id) ? 0 : -T;
    s.n1 = s.b >= 0 && done.has(M.rooms[s.b].id) ? 0 : T;
    if (s.n0 === s.n1) continue;
    // a wall that ends at a finished room stops at that room's edge instead of running on into its wall. An outside
    // wall lies on the map's own edge, which is in no room: beside a rough room it is asked a little inside the
    // building, or its end would stand on the very line of the rough room's corner (R85)
    const in1 = s.at + (s.a < 0 ? 0.01 : s.b < 0 ? -0.01 : 0);
    const mid = (u) => (s.o === 'h' ? inDone(u, s.at) || inRough(u, in1) : inDone(s.at, u) || inRough(in1, u));
    s.e0 = mid(s.lo - T / 2) ? 0 : T;
    s.e1 = mid(s.hi + T / 2) ? 0 : T;
    const top = Math.max(s.a >= 0 ? M.rooms[s.a].ceil : 0, s.b >= 0 ? M.rooms[s.b].ceil : 0);
    const ops = [];
    for (const d of M.doors) {
      if (d.wall !== s.o || Math.abs((s.o === 'h' ? d.y : d.x) - s.at) > 1e-6) continue;
      const c = s.o === 'h' ? d.x : d.y;
      if (c > s.lo && c < s.hi) ops.push({ a: c - d.w / 2, b: c + d.w / 2, sill: 0, head: d.kind === 'arch' ? M.arch_h : M.door_h, d });
    }
    for (const w of M.wallmarks) {
      if (w.name !== 'Office window onto the lobby' || s.o !== 'h' || Math.abs(w.y0 - s.at) > 1e-6 || !(w.x0 > s.lo && w.x1 < s.hi)) continue;
      ops.push({ a: w.x0, b: w.x1, sill: 1.0, head: 2.2, win: true });
    }
    ops.sort((p, q) => p.a - q.a);
    let cur = s.lo - s.e0;
    for (const o of ops) {
      wallBox(s, cur, o.a, 0, top, WALLC, 0, true);
      wallBox(s, o.a, o.b, 0, o.sill, WALLC, 0, true);
      wallBox(s, o.a, o.b, o.head, top, WALLC, 0, true);
      if (o.win) {
        // the glass: a sheet 4 cm thick. Where the room on one side is finished, that room's file holds the face on
        // its side (pipeline/blender/room.py, window_fitting) and only the face on the other side is drawn here.
        if (s.o === 'h' && s.n0 && s.n1) glass.box(o.a, o.sill, s.at - 0.02, o.b, o.head, s.at + 0.02, '#a9d3e6');
        else if (s.o === 'h') {
          const far = !!s.n1;   // the unfinished room lies on the larger side of the wall
          _pane.makeRotationY(far ? 0 : Math.PI).scale(_size.set(o.b - o.a, o.head - o.sill, 1)).setPosition((o.a + o.b) / 2, (o.sill + o.head) / 2, s.at + (far ? 0.02 : -0.02));
          glass.add(PANE, _pane, '#a9d3e6');
        }
        wallBox(s, o.a - 0.06, o.b + 0.06, o.sill - 0.06, o.sill + 0.02, '#4a3a2b', 0.03);
        wallBox(s, o.a - 0.06, o.b + 0.06, o.head - 0.02, o.head + 0.06, '#4a3a2b', 0.03);
      } else {
        const fc = o.d.kind === 'arch' ? '#efe8d8' : '#4a3a2b';
        const fw = o.d.kind === 'arch' ? 0.2 : 0.1;
        wallBox(s, o.a - fw, o.a + 0.02, 0, o.head, fc, 0.035);
        wallBox(s, o.b - 0.02, o.b + fw, 0, o.head, fc, 0.035);
        wallBox(s, o.a - fw, o.b + fw, o.head - 0.02, o.head + fw, fc, 0.035);
      }
      cur = o.b;
    }
    wallBox(s, cur, s.hi + s.e1, 0, top, WALLC, 0, true);
  }

  for (const w of M.wallmarks) {
    if (w.kind === 'roller') solid.box(0.15, 0, w.y0, 0.21, 3.6, w.y1, '#aeb6bd');
    else if (w.kind === 'exit') {
      solid.box(w.x0, 0, M.H - 0.21, w.x1, 3.3, M.H - 0.15, '#3a2c20');
      sky.box(w.x0 + 0.2, 0.9, M.H - 0.23, (w.x0 + w.x1) / 2 - 0.1, 2.9, M.H - 0.2, '#b9ceff');
      sky.box((w.x0 + w.x1) / 2 + 0.1, 0.9, M.H - 0.23, w.x1 - 0.2, 2.9, M.H - 0.2, '#b9ceff');
    } else if (w.kind === 'window' && w.name !== 'Office window onto the lobby') {
      // the night sky in a window of an outside wall: a pale pane on the wall's inside face. A rough room cuts the
      // window into its own wall as far as the wall's middle and glazes it (pipeline/blender/room.py, windows), so
      // there the pane stands in the middle of the wall, behind the room's glass (request R92).
      // A rough room's file built before that has no cut: its pane stays on the wall's inside face until it is built again.
      // A rough room whose window is cut through the whole wall (inThrough): the pane stands SKY_OUT outside the wall
      // line and is wide and tall enough to fill the window from any place in the room.
      if (w.x0 === w.x1) {
        const west = w.x0 === 0, zc = (w.y0 + w.y1) / 2;
        if (inThrough(west ? 0.5 : M.W - 0.5, zc)) sky.box(west ? -SKY_OUT - 0.03 : M.W + SKY_OUT, -SKY_WIDE, w.y0 - SKY_WIDE, west ? -SKY_OUT : M.W + SKY_OUT + 0.03, SKY_WIDE, w.y1 + SKY_WIDE, '#b9ceff');
        else if (inCut(west ? 0.5 : M.W - 0.5, zc)) sky.box(west ? -0.03 : M.W, 1.0, w.y0, west ? 0 : M.W + 0.03, 2.4, w.y1, '#b9ceff');
        else sky.box(west ? 0.15 : M.W - 0.18, 1.0, w.y0, west ? 0.18 : M.W - 0.15, 2.4, w.y1, '#b9ceff');
      } else if (inThrough((w.x0 + w.x1) / 2, M.H - 0.5)) sky.box(w.x0 - SKY_WIDE, -SKY_WIDE, M.H + SKY_OUT, w.x1 + SKY_WIDE, SKY_WIDE, M.H + SKY_OUT + 0.03, '#b9ceff');
      else if (inCut((w.x0 + w.x1) / 2, M.H - 0.5)) sky.box(w.x0, 1.2, M.H, w.x1, 2.6, M.H + 0.03, '#b9ceff');
      else sky.box(w.x0, 1.2, M.H - 0.18, w.x1, 2.6, M.H - 0.15, '#b9ceff');
    } else if (w.kind === 'firedoor') {
      // A leaf held open lies flat on the wall, east of the map's mark, unless a door in that wall stands there: the
      // leaf at x 20 on the north wall covered 1.1 m of D2's 1.4 m opening (request R120). It then lies west of the
      // mark. The same rule in pipeline/blender/room.py (slabs), where a rough room's skirting stops at the leaf.
      const [n0, n1] = fireLeaf(M, w, w.y0), [s0, s1] = fireLeaf(M, w, w.y1);
      solid.box(n0, 0, w.y0 + 0.15, n1, 2.1, w.y0 + 0.21, '#6b3b33');
      solid.box(s0, 0, w.y1 - 0.21, s1, 2.1, w.y1 - 0.15, '#6b3b33');
    }
  }

  // furniture and exhibits: plain shapes at true size
  const loose = solid;
  // (the things of a finished room are a mesh of their own, so they can take that room's baked light)
  const roomThings = {};
  for (const f of M.furn) {
    const hex = KIND[f.kind] || '#888888';
    const isStatue = !!f.id && f.id.startsWith('plinth');
    if (builtIds.has(f.id) && (!isStatue || scannedIds.has(f.id))) continue; // (a statue's stand-in figure stands on its built pedestal until its scan has come)
    const solid = done.has(f.room) ? (roomThings[f.room] ??= new Mesher()) : loose;
    if (f.shape === 'circle') {
      if (f.kind === 'sheet') {
        solid.cyl(f.cx, f.cy, f.r * 0.5, f.r, 0, f.h * 0.86, hex, 14);
        solid.ball(f.cx, f.h * 0.88, f.cy, f.r * 0.52, f.h * 0.12, f.r * 0.52, hex);
      } else solid.cyl(f.cx, f.cy, f.r, f.r, 0, f.h, hex, 22);
      continue;
    }
    const { x0, y0: z0, x1, y1: z1, h } = f;
    if (f.roof) solid.box(x0, h, z0, x1, h + 0.28, z1, '#857e74');
    else if (f.kind === 'grate') solid.box(x0, 0, z0, x1, 0.025, z1, hex);
    else if (f.kind === 'glass') {
      solid.box(x0, 0, z0, x1, Math.min(0.9, h * 0.4), z1, '#4a3a2b');
      glass.box(x0 + 0.02, Math.min(0.9, h * 0.4), z0 + 0.02, x1 - 0.02, h, z1 - 0.02, hex);
    } else if (f.kind === 'rope') {
      for (const [px, pz] of [[x0, z0], [x1, z0], [x0, z1], [x1, z1]]) solid.cyl(px, pz, 0.03, 0.05, 0, h, '#b8923a', 8);
    } else if (isStatue) {
      // a statue on a plinth: the plinth, then a still figure
      const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      if (!builtIds.has(f.id)) solid.box(x0, 0, z0, x1, 0.9, z1, hex);
      if (scannedIds.has(f.id)) continue;
      solid.box(cx - 0.2, 0.9, cz - 0.12, cx + 0.2, 1.75, cz + 0.12, '#b5ad9f');
      solid.box(cx - 0.27, 1.75, cz - 0.15, cx + 0.27, 2.2, cz + 0.15, '#b5ad9f');
      solid.ball(cx, 2.31, cz, 0.11, 0.13, 0.11, '#b5ad9f');
    } else {
      solid.box(x0, 0, z0, x1, h, z1, hex);
      if (f.glow) {
        // the lit panel: on each of the two long faces that looks into the room; a face that stands against a wall
        // has none (the Staff room's vending machine: its 1.4 m front, not its two narrow ends; request R91).
        // pipeline/blender/room.py places it by the same rule.
        const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
        const open = (x, z) => RID[f.room].rects.some(([a, b, c, d]) => x > a && x < c && z > b && z < d);
        if (z1 - z0 > x1 - x0) {
          const lo = open(x0 - 0.3, cz), hi = open(x1 + 0.3, cz);
          if (lo || hi) glow.box(lo ? x0 - 0.01 : cx, h * 0.55, z0 + 0.1, hi ? x1 + 0.01 : cx, h * 0.95, z1 - 0.1, '#bfe3ff');
        } else {
          const lo = open(cx, z0 - 0.3), hi = open(cx, z1 + 0.3);
          if (lo || hi) glow.box(x0 + 0.1, h * 0.55, lo ? z0 - 0.01 : cz, x1 - 0.1, h * 0.95, hi ? z1 + 0.01 : cz, '#bfe3ff');
        }
      }
    }
  }

  const lit = (m, extra = {}) => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0, ...extra });
  const group = new THREE.Group();
  group.name = 'greybox';
  const put = (m, mat, name, cast = true, receive = true) => {
    if (m.empty) return null;
    const o = new THREE.Mesh(m.build(), mat);
    o.name = name; o.castShadow = cast; o.receiveShadow = receive; o.matrixAutoUpdate = false;
    group.add(o);
    return o;
  };
  // the grey-box rooms' own surfaces take the Play settings' floor light (core/play.js): they have no baked light
  put(floors, floorLit(lit({ roughness: 0.55 })), 'floors', false, true);
  put(ceils, floorLit(lit({ shadowSide: THREE.DoubleSide })), 'ceilings', true, true);
  put(walls, floorLit(lit()), 'walls');
  put(solid, floorLit(lit({ roughness: 0.8 })), 'things');
  for (const id of Object.keys(roomThings).sort()) {
    const o = put(roomThings[id], lit({ roughness: 0.8 }), 'things');   // furniture of a finished room: lit by that room's air
    if (o) o.userData.room = id;
  }
  put(glass, new THREE.MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.22, roughness: 0.08, metalness: 0, depthWrite: false }), 'glass', false, false);
  put(sky, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: true, color: new THREE.Color(0.10, 0.12, 0.16) }), 'sky', false, false);
  put(moon, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.05, depthWrite: false, blending: THREE.AdditiveBlending }), 'moonlight', false, false);
  put(glow, new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(0.5, 0.5, 0.5) }), 'glow', false, false);

  // Where a glowing thing's light stands. The map gives the thing's middle (M.glows). In a piece of furniture that is
  // taller than the light stands, that is inside the piece: the light casts no shadow, so it lit the built front's
  // ledges from behind (the Staff room's vending machine, request R215). Such a light stands GLOW.out metres in front
  // of the piece's lit panel instead, by the panel's own rule above (the long face that looks into the room), and has
  // GLOW.strength: out in the room it lights more of the room than it did from inside the piece, and the room must not
  // read brighter for it (the lead, Dec 13). A low piece (the Office's desk, 0.75 m) keeps the map's place and the
  // strength it had: its light is over it already. glowOut gives the new place, or nothing where the map's place stays.
  const GLOW_UP = 1.3, GLOW = SHOW.look.standInGlow;
  const glowOut = (g) => {
    const f = M.furn.find((q) => q.glow && q.shape === 'rect' && q.h > GLOW_UP && g.x > q.x0 && g.x < q.x1 && g.y > q.y0 && g.y < q.y1);
    if (!f) return null;
    const cx = (f.x0 + f.x1) / 2, cz = (f.y0 + f.y1) / 2;
    const open = (x, z) => RID[f.room].rects.some(([a, b, c, d]) => x > a && x < c && z > b && z < d);
    if (f.y1 - f.y0 > f.x1 - f.x0) {
      const lo = open(f.x0 - 0.3, cz), hi = open(f.x1 + 0.3, cz);
      return lo === hi ? null : [hi ? f.x1 + GLOW.out : f.x0 - GLOW.out, cz];
    }
    const lo = open(cx, f.y0 - 0.3), hi = open(cx, f.y1 + 0.3);
    return lo === hi ? null : [cx, hi ? f.y1 + GLOW.out : f.y0 - GLOW.out];
  };
  // one cool, shadowless light under each window and at each glowing thing. These stand-ins shine through walls,
  // so one that would reach into a finished room is left out: a finished room holds its small lights in its bake.
  // A room of the rough pass does not count here: each of these lights reaches a long way (the west corridor window's
  // reaches the court, 18.5 m off), and leaving one out changes the Film setting's pictures of the court (MEASURED
  // Dec 11: all five of them, with that one light gone). So a rough room keeps the stand-in lights it had as a
  // grey-box in the scene, until the room that holds the window is finished. Its own surfaces take them only when the
  // light stands inside the room (core/play.js, ownStandIns): through a real wall they are a fault.
  const lights = new THREE.Group();
  lights.name = 'moon lights';
  const fine = new Set(finished.filter((id) => !ROOMS[id]?.rough));
  const reaches = (x, z, R) => M.rooms.some((r) => fine.has(r.id) && r.rects.some(([x0, z0, x1, z1]) =>
    Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(z0 - z, 0, z - z1)) < R * 0.6));
  for (const m of M.moon) {
    if (openToSky(m) || lantern(m)) continue;
    const big = (m.x1 - m.x0) * (m.y1 - m.y0);
    const x = (m.x0 + m.x1) / 2, z = (m.y0 + m.y1) / 2;
    if (reaches(x, z, 22)) continue;
    const p = new THREE.PointLight(0x9db8ff, Math.min(14, 1.2 + big * 0.12), 22, 1.6);
    p.position.set(x, Math.min(RID[m.room].ceil - 0.6, 5.2), z);
    p.userData.window = true;
    lights.add(p);
  }
  for (const g of M.glows) {
    if (reaches(g.x, g.y, 7)) continue;
    const at = glowOut(g);
    const p = new THREE.PointLight(0xbfe3ff, at ? GLOW.strength : 1.6, 7, 1.8);
    p.position.set(at ? at[0] : g.x, GLOW_UP, at ? at[1] : g.y);
    lights.add(p);
  }
  // a rough room's surfaces know these lights by their fall-off and take them only from inside their own walls;
  // one under a window falls off by less than a glowing thing's, so that a rough room whose baked light holds the
  // sky through its own windows can leave the windows' stand-in lights out (core/play.js, ownStandIns)
  for (const p of lights.children) {
    if (!(p.decay < STAND_IN_DECAY)) throw new Error('a stand-in light must fall off by less than ' + STAND_IN_DECAY + ' (core/play.js)');
    if (!!p.userData.window !== p.decay < STAND_IN_WINDOW) throw new Error('a window\'s stand-in light, and no other, must fall off by less than ' + STAND_IN_WINDOW + ' (core/play.js)');
  }
  group.add(lights);
  return { group, rooms: RID };
}

// Stand-ins for the three creatures, at true height, where they wake. Replaced in Phase 4.
export function buildStandIns(M) {
  const group = new THREE.Group();
  group.name = 'creature stand-ins';
  for (const c of M.creatures) {
    const m = new Mesher();
    if (c.id === 'statue') {
      m.box(-0.13, 0, -0.09, 0.13, 1.45, 0.09, '#1b1a1c');        // legs, dark suit
      m.box(-0.2, 1.45, -0.11, 0.2, 2.5, 0.11, '#1b1a1c');         // body
      m.box(-0.29, 1.05, -0.05, -0.21, 2.45, 0.05, '#1b1a1c');     // arms to the knees
      m.box(0.21, 1.05, -0.05, 0.29, 2.45, 0.05, '#1b1a1c');
      m.ball(0, 2.78, 0, 0.13, 0.2, 0.15, '#6e5a3c');              // bronze egg head
    } else if (c.id === 'lamp') {
      m.box(-0.2, 0, -0.14, 0.2, 0.95, 0.14, '#c9c6c0');
      m.rod(0, 0.9, 0, 0, 1.45, -0.42, 0.07, '#c9c6c0');           // long neck, forward
      m.ball(0, 1.5, -0.5, 0.1, 0.11, 0.12, '#c9c6c0');
      m.ball(0, 1.72, -0.68, 0.05, 0.07, 0.05, '#ffb54a');         // the bulb
    } else {
      m.box(-0.28, 0.38, -0.5, 0.28, 0.72, 0.45, '#c9c6c0');       // low body on four limbs
      for (const [x, z] of [[-0.3, -0.45], [0.3, -0.45], [-0.3, 0.4], [0.3, 0.4]]) m.rod(x * 0.8, 0.5, z, x * 1.25, 0, z * 1.1, 0.04, '#c9c6c0');
      m.ball(0, 0.78, -0.62, 0.17, 0.15, 0.19, '#c9c6c0');
      m.ball(-0.2, 0.98, -0.6, 0.05, 0.16, 0.1, '#d9a7a7');        // ears
      m.ball(0.2, 0.98, -0.6, 0.05, 0.16, 0.1, '#d9a7a7');
    }
    // a material each: a creature takes its soft light from the room it stands in
    const o = new THREE.Mesh(m.build(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7 }));
    o.name = c.id; o.castShadow = true; o.receiveShadow = true;
    o.userData.room = c.wake.room;
    o.position.set(c.wake.x, c.id === 'statue' ? 0.5 : 0, c.wake.y);
    group.add(o);
  }
  return group;
}
