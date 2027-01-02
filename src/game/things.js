import * as THREE from 'three';
import LAMPS from '../../data/lampspots.json';
import PROPS from '../../data/props.json';
import STATUES from '../../data/statues.json';
import { showCopy, placeCopy, turnCopy, swingCopy, copyAt } from '../world/copies.js';
import { showProp, propBody } from '../world/props.js';
import { showShape, shapes } from '../world/rooms.js';
import { RULES_DT, BODY_DT, BODY_PER_RULE } from '../core/time.js';
import { BOX_TALL } from './body.js';
import { buildValve } from './valve.js';
import { buildClimate } from './climate.js';
import { buildTap } from './tap.js';
import { buildKeypad } from './keypad.js';
import { buildButtonPanel } from './button-panels.js';
import { buildGripStation } from './grip-stations.js';
import { buildAmp } from './amp.js';
import { buildFrontDoors } from './front-doors.js';
import { buildCoverSigns } from './cover-signs.js';
import { buildRunner } from './runner.js';
import { buildDrinks, buildGlasses } from './drinks.js';
import { buildCoinTray } from './coin-tray.js';
import { buildOfficeChair } from './office-chair.js';
import { buildOfficeShell } from './office-shell.js';
import { buildLobbyShell } from './lobby-shell.js';
import { buildHallShell } from './hall-shell.js';
import { buildServiceTurn, buildStorageAisle, buildCourtAisle } from './service-turn.js';
import { buildGuideRack } from './guide-rack.js';
import { buildRestrooms } from './restrooms.js';
import { buildSinkWall } from './sink-wall.js';
import { buildRestroomShell } from './restroom-shell.js';
import { buildToolTrolley } from './tool-trolley.js';
import { buildAltarpiece } from './altarpiece.js';
import { buildArmourAisle } from './armour-aisle.js';
import { buildPaintTins } from './paint-tins.js';
import { buildCleaningCart } from './cleaning-cart.js';
import { buildStackedChairs } from './stacked-chairs.js';
import { buildStaffChair } from './staff-chair.js';
import { buildPottery } from './antiquities.js';
import { buildGallery } from './gallery.js';
import { buildStorage } from './storage.js';
import { buildDock } from './dock.js';
import { buildDeliveryVan } from './delivery-van.js';
import { buildDripBucket } from './drip-bucket.js';
import { buildLooseGrate } from './loose-grate.js';
import { buildSheetedTrolley } from './sheeted-trolley.js';
import { buildHollowTree } from './hollow-tree.js';
import { buildCoverDoor } from './cover-doors.js';
import { buildLightSwitches } from './light-switches.js';

// Things the night draws rather than the rooms: the 16 light switches and the room
// lights, the 12 faults, the 23 hiding spots (the shut ones boarded), the 33 noise makers, the 9 cameras, and the chain on the
// front doors. Drawn in a night only; never in capture frames.
//
// A finished room may draw some of these itself and say so in its record (`own_things`, see own.js). The night then leaves its
// box out and keeps the tell-tale as a small flat mark where the record says. Until a room lists a thing, the box stays.
//
// A noise maker is drawn as the shape the build has for it, and as a box only where it has none (mails 207, 212, 217, 225 and 230
// of Dec 14; in each case the shape is shown in the same change that leaves the box out, so that no picture holds both):
//   'copy'  a copy of its kind (world/copies.js: clatter, shatter, clang), stood, laid on its side, carried and thrown by its code;
//   'carrier' a removable load with its own trolley and broken glass, not the generic jar or its fragments;
//   'tray' the reusable coin tray and the stand it leaves behind;
//   'tins' the Workshop's reusable tins on one wooden grip;
//   'sprays' the Service corridor cleaning cart and its removable wash and wax bottles;
//   'stack' the bound stack of lecture chairs and its swinging warning plate;
//   'bucket' the steel pail under the leaking pipe;
//   'staffChair' the pulled-out chair at the staff table;
//   'gallery' the portrait easel and the brass rope posts;
//   'storage' the breakaway tea chest and stack of leaning frames;
//   'dock' the hydraulic pallet jack and oil drum; 'bottles' the removable crate;
//   'tools' the Workshop trolley, tipped from its castors onto its buffers;
//   'chair' a rolling chair that swivels instead of toppling like the generic clatter tray;
//   'guides' a literature rack with a yielding map shelf that tips onto its east side;
//   'bin' a pedal bin and a spring plate, not another copy of the pail;
//   'body'  a body by name (world/props.js): the two lures, which the night shows and which do not move, and the shapes a room
//           builds as loose bodies under the thing's code (data/props.json, data/statues.json): the night lays those on their
//           side when the thing is knocked, and of a thing that breaks it leaves out the body that stands highest;
//   'room'  an automatic fixture built into the room, including the dryer with its moving face;
//   'shape' a room piece swapped for a fallen prop when struck (stacked chairs or a fallback cart).
//   'box'   the stand-in, on a page that holds no copies and no bodies (?props=0), for a thing the room shapes itself (own.js) and
//           for those two on a page whose corridor has no such piece (never the copy, mail 225).
// What a page holds is asked of the two files each time (a false is no error), so every setting gets what it can show.
//
// The switches share two meshes for their faces and moving keys. All the boxes, including their backings and lamps, are drawn
// together (R22): one mesh of many copies of one box for the things that
// cast no shadow, and one for the noise makers, which do. Each copy has its own place, size, colour and glow (how much of its
// own colour it gives off: 0 for a dull thing, 1 for a tell-tale that shows in the dark). That is 2 draws where there were over 300
// (and one more while a thing is in the hand).
function boxes(count, name, shadows) {
  const geo = new THREE.BoxGeometry(1, 1, 1), glow = new THREE.InstancedBufferAttribute(new Float32Array(count), 1);
  geo.setAttribute('glow', glow);
  const mat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.8, emissive: '#ffffff' });
  // what a copy gives off is its own colour times its own glow
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float glow;\nvarying float vGlow;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = glow;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vGlow;').replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance *= vColor.rgb * vGlow;');
  };
  mat.customProgramCacheKey = () => 'night things';
  const mesh = new THREE.InstancedMesh(geo, mat, count); mesh.name = name; mesh.castShadow = !!shadows; mesh.frustumCulled = false;
  const M = new THREE.Matrix4(), L = new THREE.Matrix4(), P = new THREE.Vector3(), Q = new THREE.Quaternion(), S = new THREE.Vector3(), E = new THREE.Euler(), C = new THREE.Color();
  const NONE = new THREE.Matrix4().makeScale(0, 0, 0);
  let n = 0;
  const api = {
    mesh,
    // a new copy: its size, colour and glow; where it is comes with place()
    add(size, color, g = 0) { const k = n++; if (k >= count) throw new Error('too many boxes in ' + name); api.size[k] = size; api.tint(k, color); api.glow(k, g); mesh.setMatrixAt(k, NONE); return k; },
    size: [],
    // where copy k is: at (x, y, z), turned by (rx, ry, rz), inside `frame` (a Matrix4: the group it belongs to), or nowhere (shown false)
    place(k, x, y, z, { frame = null, rx = 0, ry = 0, rz = 0, shown = true } = {}) {
      if (!shown) { mesh.setMatrixAt(k, NONE); mesh.instanceMatrix.needsUpdate = true; return; }
      const s = api.size[k]; L.compose(P.set(x, y, z), Q.setFromEuler(E.set(rx, ry, rz)), S.set(s[0], s[1], s[2]));
      mesh.setMatrixAt(k, frame ? M.multiplyMatrices(frame, L) : L); mesh.instanceMatrix.needsUpdate = true;
    },
    tint(k, color) { mesh.setColorAt(k, C.set(color)); mesh.instanceColor.needsUpdate = true; },
    // for tests: the colour copy k has in the drawing now, read back from the mesh itself
    colourOf(k) { mesh.getColorAt(k, C); return '#' + C.getHexString(); },
    // copy k as the mesh has it now (for tests, R453): drawn or not, its middle, its size, its turn about the upright, its glow
    boxOf(k) { mesh.getMatrixAt(k, M); M.decompose(P, Q, S); E.setFromQuaternion(Q, 'YXZ'); const r = (v) => +v.toFixed(5); return { shown: S.x * S.y * S.z !== 0, at: [r(P.x), r(P.y), r(P.z)], size: [r(S.x), r(S.y), r(S.z)], turn: r(E.y * 180 / Math.PI), glow: glow.array[k] }; },
    glow(k, g) { if (glow.array[k] !== g) { glow.array[k] = g; glow.needsUpdate = true; } },
    get used() { return n; },
    // R396, for tests: where copy k is drawn now, read back from the mesh: [x, y, z] of its middle, or null where it is not drawn
    drawnAt(k) { mesh.getMatrixAt(k, M); const e = M.elements; return e[0] || e[1] || e[2] || e[4] || e[5] || e[6] || e[8] || e[9] || e[10] ? [e[12], e[13], e[14]].map((v) => +v.toFixed(4)) : null; },
  };
  return api;
}
const frameAt = (x, y, z, ry = 0, rx = 0) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, 0)), new THREE.Vector3(1, 1, 1));

export function buildThings({ map, nav, rules, body, oak = null, wood = null, coverMeshes = {}, rigs = null, lightHand = () => 'right', firstLight = null, portrait = null, own = null, finished: drawn = [] }) {
  const finished = new Set(drawn);
  const group = new THREE.Group(); group.name = 'night things';
  const st = rules.stage, roomOf = Object.fromEntries(map.rooms.map((r) => [r.id, r]));
  const topAt = (x, z) => map.furn.reduce((h, f) => (f.shape === 'rect' ? x >= f.x0 && x <= f.x1 && z >= f.y0 && z <= f.y1 : Math.hypot(x - f.cx, z - f.cy) <= f.r) ? Math.max(h, f.h) : h, 0);

  // ---- room lights: a pool of plain lamps, moved to the rooms that are lit (a fixed number, so the picture's shaders never change)
  // Where the lamps hang is a table (data/lampspots.json, made by tools/ownthings.mjs from the map and stage.lamp.span and checked
  // against them), so that a room builder who builds a fitting reads the same spots the night lights.
  const lampSpots = Object.fromEntries(map.rooms.map((r) => [r.id, []]));
  for (const s of LAMPS.spots) lampSpots[s.room].push([s.x, s.lamp, s.z, s.fitting, s.code]);
  const pool = [];
  for (let i = 0; i < st.lamp.pool; i++) { const p = new THREE.PointLight(st.lamp.color, 0, st.lamp.reach, 2); p.position.set(0, -50, 0); group.add(p); pool.push(p); }

  // ---- R161: what hangs at a hiding spot only on the nights it is open. The map says what is gone on a night it is shut
  // (data/map.json, hides, `blocked`: "rail empty", "curtain taken down"), so the coats on the cloakroom rail (H21) and the
  // curtain of the drawings alcove (H19) are the night's and not the room's. The room draws what never changes: the rail with
  // its posts and the alcove's sides and top (R191; where they stand: kit/mail/room-builder-b-51.md). Each spot is found by the
  // piece of the map's furniture it is in (`obj`) and its dress is placed from that piece, in the spot's own frame: x along the
  // piece, y up, z into it from the way in. The eyes inside look out along -z, and the dress leaves a gap about that line (the
  // map's `view`: "between the coats", "the gap in the curtain"): `gap` metres wide.
  const WOOL = ['#30363a', '#4a3a2c'];
  const dressOf = (h) => {
    const f = h.cover ? h.piece : null;          // R396: which spots have a covering of the night's own is said once, by the body (body.js)
    if (!f) return null;
    const dx = h.x - h.ex, dz = h.z - h.ez, d = Math.hypot(dx, dz) || 1, ry = Math.atan2(dx, dz), ax = [Math.cos(ry), -Math.sin(ry)], az = [dx / d, dz / d];
    const corners = [[f.x0, f.y0], [f.x1, f.y0], [f.x0, f.y1], [f.x1, f.y1]].map(([x, z]) => [(x - h.x) * ax[0] + (z - h.z) * ax[1], (x - h.x) * az[0] + (z - h.z) * az[1]]);
    const x0 = Math.min(...corners.map((c) => c[0])), x1 = Math.max(...corners.map((c) => c[0])), z0 = Math.min(...corners.map((c) => c[1]));
    const list = [];
    if (h.cover === 'coats') {
      // the room's rail runs 0.2 m in from the piece's face, 0.03 m under its top, between posts 0.05 m in from its ends: coats
      // hang from it to one side of the gap, each 0.15 m along the rail and 1.15 m long. None hangs on the other side (x under
      // 0 here), which is the side of the Lobby's front window: seen from inside, a coat there stands in front of the window,
      // and the window is the light in that view when the room is dark (the lead's ruling of Dec 12, after night-16).
      const gap = 0.5, long = 1.15, top = f.h - 0.08;
      for (const [k, x] of [gap / 2 + 0.08, gap / 2 + 0.24].entries()) if (x - 0.075 >= x0 + 0.08 && x + 0.075 <= x1 - 0.08) list.push({ size: [0.15, long, 0.12], color: WOOL[k], at: [x, top - long / 2, z0 + 0.2] });
    } else {
      // the alcove's sides and top are 0.1 m thick: the curtain hangs just inside the opening, from under the top to the floor,
      // in two halves drawn back from the middle
      const gap = 0.72, in0 = x0 + 0.1, in1 = x1 - 0.1, tall = f.h - 0.14, wide = (in1 - in0 - gap) / 2;
      if (wide > 0) for (const x of [in0 + wide / 2, in1 - wide / 2]) list.push({ size: [wide, tall, 0.06], color: '#4a1c20', at: [x, tall / 2 + 0.02, z0 + 0.04] });
    }
    return { frame: frameAt(h.x, 0, h.z, ry), list };
  };
  const coverDoors = new Map();
  for (const [room, code, shell = room] of [['dock', 'H1'], ['workshop', 'H5'], ['plant', 'H7'], ['corridor', 'H8'], ['corridor', 'H10', 'riser'],
    ['armour', 'H11'], ['armour', 'H12', 'tent'], ['lobby', 'H21'], ['office', 'H22'], ['staff', 'H6'], ['rest', 'H23'],
    ['antiq', 'H17'], ['antiq', 'H18'], ['paintings', 'H19'],
    ['paintings', 'H20', 'confessional'], ['storage', 'H3'], ['storage', 'H4', 'sheets'], ['sculpture', 'H13'],
    ['sculpture', 'H14', 'courtCrate'], ['hall', 'H16']]) {
    if (!finished.has(room)) continue;
    const door = buildCoverDoor(group, coverMeshes[shell], body.hides.find(h => h.code === code), oak, rigs?.[1]?.crateSweep);
    if (door) coverDoors.set(door.i, door);
  }
  const dress = body.hides.map(h => coverDoors.has(h.i) ? null : dressOf(h));

  // C2 looks down both aisles from above the Lobby arch. Its south-wall
  // rail ends on the existing bracket in the Great Hall's baked mesh.
  const rails = [];
  for (const c of map.cams) {
    if (c.railEndX == null || c.railEndX === c.x) continue;
    const span = c.railEndX - c.x, z = c.y + 0.1, y = c.h + 0.03;
    const wall = Math.max(...roomOf[c.room].rects.map(r => r[3])) - map.wall;
    rails.push({ at: [c.x + span / 2, y, z], size: [Math.abs(span) + 0.12, 0.07, 0.05] });
    const supports = Math.ceil(Math.abs(span) / 3.5);
    for (let i = 0; i < supports; i++) {
      const x = c.x + span * i / supports;
      rails.push({ at: [x, y, (z + wall) / 2], size: [0.05, 0.05, wall - z] });
    }
  }

  // ---- the boxes: how many there are is known before any is made
  const spots = Object.values(lampSpots).reduce((n, l) => n + l.length, 0);
  const B = boxes(nav.switches.length * 2 + spots + nav.jobs.length * 2 + body.hides.length * 5 + dress.reduce((n, q) => n + (q ? q.list.length : 0), 0) + body.makers.length + map.cams.length * 2 + rails.length, 'night things: boxes', false);
  const K = boxes(body.makers.length, 'night things: noise makers', true);
  group.add(B.mesh, K.mesh);

  const switches = buildLightSwitches(group, B, nav.switches, roomOf, st.switchAt);
  const BAND = { fault: [0.36, 0.1, 0.36] }, MARK = { fault: [0.12, 0.05, 0.012], lens: [0.03, 0.05, 0.012], camera: [0.05, 0.05, 0.012] }, FIT = [0.9, 0.06, 0.25], STRIP = [0.8, 0.012, 0.18];

  // ---- a fitting under every lamp spot: it glows while its room is lit, so a lit room shows as lit from far off
  const fittings = [];
  for (const id of Object.keys(lampSpots)) for (const [x, , z, y] of lampSpots[id]) fittings.push({ k: B.add(FIT, '#3a3835', 0), room: id, x, y, z, on: false });

  // ---- faults: a box where the hand works; red and blinking while broken. Two faults are lights of their own.
  // The tell-tale is a band round all four sides of the box, so it shows whichever way the fault's wall runs (R186).
  // R453 (lead mail 957e of Dec 19): a fault whose room's line names a `lens` has a second, smaller mark there (MARK.lens), drawn
  // with the fault's own body box, which is left out for a fault the room draws: no box more in the batch. It has the
  // tell-tale's colour and glow in every state and throws no light (f.lens: whether the body box is the lens now).
  const BODY = { size: [0.34, 0.44, 0.34], colour: '#4a4640', glow: 0.03 };
  const faults = nav.jobs.map((j) => {
    const q = map.jobs.find((m) => m.code === j.code), x = q.wx ?? j.x, z = q.wy ?? j.y;
    const b = B.add(BODY.size, BODY.colour, BODY.glow), tell = B.add(BAND.fault, '#200000', 1);
    return { code: j.code, b, tell, x, z, was: '#200000', lens: false };
  });
  const beacon = new THREE.PointLight('#ff9a1f', 0, 16, 2), strobe = new THREE.PointLight('#e8f0ff', 0, 24, 2);
  { const d = nav.jobs.find((j) => j.code === 'J5'); beacon.position.set(d.x, 2.6, d.y); const a = roomOf.armour.rects[0]; strobe.position.set((a[0] + a[2]) / 2, roomOf.armour.ceil - 0.6, (a[1] + a[3]) / 2); }
  group.add(beacon, strobe);
  // R356 (mail 385 of Dec 15, way A; found by room builder C under R348): the breaker lever of the Plant room could not be found
  // in the dark, the tell-tale being a mark that lights nothing. A fault named in stage.tellLight.codes has a small light of its
  // own at its tell-tale while it is broken, in step with the mark's blink (full while the mark is bright, the share `low` while
  // it is dark). At the tap, phone, climate dial and keypad it fades as the hand comes away. One lamp, always in the scene and
  // dark when not used, so the picture's shaders never change; with several such faults broken it is at the one nearest the
  // player. It stands `out` metres before the mark, out into the room along the way the room's line says the wall faces; where
  // the night's own box stands, as far above its band; where the room's line names a place for it (`light`), there. A fault whose
  // room shows its state itself (no `tell`) and names no place has none.
  const TL = st.tellLight, tellLamp = new THREE.PointLight(TL.color, 0, TL.reach, 2); tellLamp.position.set(0, -50, 0); group.add(tellLamp);
  // R368 (mail 432 of Dec 15, the first way): while a hand is at the fix of a fault whose parts move (R300), the same lamp is at
  // the part whose turn it is (grips(): inTurn): `hand.out` metres from its grip towards the player's eyes, steady at
  // `hand.candela`, for the faults named in `hand.codes` (mail 446 of Dec 15: a fault whose parts are made out without it stays
  // dark). It goes before the tell-tale's use; with no part in turn, or at a fault not named, the lamp is as R356 has it.
  // R392 (lead mail 497 of Dec 16): a part named in `hand.outFor` has its own distance from its grip instead of `hand.out` (the
  // handset of the wall phone, J2: at 0.3 m the light fell on the handset and the body of the phone alike); every other part
  // and every other number of the light is as it was.
  const HL = TL.hand;
  const lampFor = { J2: TL.phone, J3: TL.panel, J4: TL.valve, J6: TL.panel, J7: TL.panel,
    J8: TL.window, J9: TL.amp, J10: TL.panel, J11: TL.panel, J12: TL.tap };
  const fadeAfterFix = new Set(['J2', 'J3', 'J6', 'J12']);
  let tellCode = null, tellHand = null;
  const tellPlace = (f, out) => {
    const l = left.by.get(f.code);
    // Keep the work light centred on the hatch. The pilot on the
    // right stile blinks independently of this pool of light.
    if (l && f.code === 'J9') return [f.x + l.face[0] * out, 1.55, f.z + l.face[1] * out];
    return !l ? [f.x, 1.37 + out, f.z] : l.light ? l.light
      : l.tell ? [l.tell[0] + l.face[0] * out, l.tell[1], l.tell[2] + l.face[1] * out] : null;
  };
  function tellGlows(night, broken, blink, b, fading, fade) {
    const j = night.P.fixing >= 0 ? night.jobs.find((q) => q.idx === night.P.fixing && q.fixedAt < 0) : null;
    const m = j && HL.codes.includes(j.code) ? moved.find((q) => q.code === j.code && q.body && q.out.inTurn) : null;
    if (m) {
      const g = m.out.at, dx = b.x - g[0], dy = b.eye - g[1], dz = b.z - g[2], d = Math.hypot(dx, dy, dz), k = d > 0 ? Math.min(HL.outFor?.[m.name] ?? HL.out, d) / d : 0;
      tellLamp.color.set(TL.color);
      tellCode = m.code; tellHand = m.name; tellLamp.position.set(g[0] + dx * k, g[1] + dy * k, g[2] + dz * k); tellLamp.intensity = HL.candela; tellLamp.distance = HL.reach;
      return;
    }
    tellHand = null;
    let best = null;
    // The last repair shares the existing lamp. No extra shader light
    // and no change to what sees the player.
    for (const f of faults) if (TL.codes.includes(f.code) && (broken.has(f.code) || (f.code === fading && fade > 0))) {
      const lamp = lampFor[f.code] ?? TL;
      const p = tellPlace(f, lamp.out);
      if (!p) continue;
      const d = Math.hypot(p[0] - b.x, p[2] - b.z);
      if (!best || d < best.d) best = { code: f.code, lamp, p, d };
    }
    if (best) {
      const { code, lamp, p } = best;
      tellCode = code;
      // The climate dial and motion keypad turn green under the player's hand.
      tellLamp.color.set(code === fading ? lamp.restored ?? lamp.color : lamp.color);
      tellLamp.position.fromArray(p);
      tellLamp.position.y += lamp.up ?? 0;
      const strength = code === fading ? fade : (blink ? 1 : lamp.low ?? 1);
      tellLamp.intensity = lamp.candela * strength;
      tellLamp.distance = lamp.reach;
    }
    else if (tellCode !== null) tellOff();
  }
  function tellOff() { tellCode = null; tellHand = null; tellLamp.intensity = 0; tellLamp.color.set(TL.color); tellLamp.distance = TL.reach; tellLamp.position.set(0, -50, 0); }
  const tellNow = () => ({ code: tellCode, at: tellLamp.position.toArray().map((v) => +v.toFixed(4)), strength: +tellLamp.intensity.toFixed(5), colour: '#' + tellLamp.color.getHexString(), reach: tellLamp.distance, hand: tellHand, marks: faults.filter((f) => TL.codes.includes(f.code)).map((f) => ({ code: f.code, colour: f.was })) ,
    // for tests (lead mails 616 and 621 of Dec 16, 2026): the colour of the tell-tale of EVERY fault as it is in the drawing now,
    // read back from the mesh (bright red in one half of the blink, dark red in the other, while broken), also of a fault
    // that has no light of its own (not in `marks`). A reading only: nothing is lit or drawn by it.
    tells: faults.map((f) => ({ code: f.code, colour: f === paFault && amp.pilot && amp.group.visible
      ? '#' + amp.pilot.material.color.getHexString() : B.colourOf(f.tell), set: f.was })),
    // R453, for tests: the second mark (`lens`) of every fault that has one, read back from the mesh: its colour, whether it is
    // drawn, the middle of the box and its size as the box's own matrix has them (metres: along the wall, upright, off the
    // wall), the way it is turned (degrees about the upright) and its glow. A reading only.
    lenses: faults.filter((f) => f.lens).map((f) => ({ code: f.code, colour: B.colourOf(f.b), set: f.was, ...B.boxOf(f.b) })) });
  // R292 (mails 225 and 230 of Dec 14): the dome of the roller door alarm is a body of the Loading dock's (beacon_dome@J5, a thing of
  // the night, so it starts left out). The night shows it and makes it glow in step with the light of the fault (J5); with no fault
  // it is as built. The glow is set on the dock's own material object, found through the body and its mesh and never by the
  // material's name: the wet-floor sign of the Sculpture court wears another object of the same name, which must not glow.
  // Asked again each picture until the body is there (a false is no error: ?props=0, the Film setting, a build without the dome).
  const DOME = 'beacon_dome@J5', DOME_MESH = 'beacon_dome__dome__signyellow';
  const dome = { body: null, mesh: null, mat: null, built: null, k: -1 };
  function domeGlow(k) {            // k: 0 as built, or how bright the light of the fault is now (0 to 1 of its most)
    if (!dome.mat) {
      let body = null; try { body = propBody(DOME); } catch { /* the records of this build hold no dome */ }
      const mesh = body?.children.find((m) => m.name === DOME_MESH);
      if (!mesh?.material?.emissive) return;
      showProp(DOME, true);
      Object.assign(dome, { body, mesh, mat: mesh.material, built: { color: mesh.material.emissive.clone(), k: mesh.material.emissiveIntensity } });
    }
    if (k === dome.k) return; dome.k = k;
    if (k > 0) { dome.mat.emissive.copy(beacon.color); dome.mat.emissiveIntensity = st.dome.glow * k; }
    else { dome.mat.emissive.copy(dome.built.color); dome.mat.emissiveIntensity = dome.built.k; }
  }
  // for tests: the dome as it is now, who else wears its material object, and every other mesh that wears one of the same name
  function domeNow() {
    if (!dome.mat) return { shown: false };
    let root = dome.body; while (root.parent) root = root.parent;
    const same = [], named = [];
    root.traverse((m) => { if (!m.isMesh || m === dome.mesh) return; const mats = Array.isArray(m.material) ? m.material : [m.material];
      if (mats.includes(dome.mat)) same.push(m.name); else for (const q of mats) if (q?.name && q.name === dome.mat.name) named.push({ mesh: m.name, glows: '#' + q.emissive.getHexString(), strength: q.emissiveIntensity }); });
    return { shown: dome.body.visible, at: dome.body.position.toArray().map((v) => +v.toFixed(3)), material: dome.mat.name, glow: +Math.max(0, dome.k).toFixed(5), glows: '#' + dome.mat.emissive.getHexString(), strength: +dome.mat.emissiveIntensity.toFixed(4),
      built: { glows: '#' + dome.built.color.getHexString(), strength: dome.built.k }, light: +beacon.intensity.toFixed(4), lightAt: beacon.position.toArray(), alsoWornBy: same, sameNameOtherObject: named };
  }
  // water on the floor of the rooms a burst pipe or a running tap floods
  const water = {};
  for (const r of map.rooms) {
    const g = new THREE.Group(); g.visible = false;
    for (const [x0, z0, x1, z1] of r.rects) { const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0 - 0.3, z1 - z0 - 0.3), new THREE.MeshStandardMaterial({ color: '#2a4a66', roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.45, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, 0.012, (z0 + z1) / 2); g.add(m); }
    group.add(g); water[r.id] = g;
  }

  buildRunner(group);
  const tree = finished.has('hall') ? buildHollowTree(group, wood, body.hides.find(h => h.code === 'H15')) : null;
  const sheetedTrolley = finished.has('corridor') ? buildSheetedTrolley(group, body.hides.find(h => h.code === 'H9')) : null;
  const deliveryVan = finished.has('dock') ? buildDeliveryVan(group, body.hides.find(h => h.code === 'H2'), oak) : null;
  const physicalCover = i => tree?.i === i || sheetedTrolley?.i === i || deliveryVan?.i === i || coverDoors.has(i);

  // Both control schemes see the same sign. The boards, cloth and
  // availability of a grip are still properties of the night itself.
  const signAt = buildCoverSigns(group, body.hides.length);
  const hides = body.hides.map((h, i) => {
    const dx = h.x - h.ex, dz = h.z - h.ez, d = Math.hypot(dx, dz) || 1;
    const frame = frameAt(h.ex + (dx / d) * Math.min(0.5, d * 0.5), 0, h.ez + (dz / d) * Math.min(0.5, d * 0.5), Math.atan2(dx, dz));
    const tall = h.posture === 'lie' ? 0.45 : h.posture === 'crouch' ? 0.9 : 1.9, shut = [];
    const door = deliveryVan?.i === i ? deliveryVan : coverDoors.get(i);
    if (!door?.block) {
      for (const [y, tilt] of [[tall * 0.3, 0.22], [tall * 0.55, -0.18], [tall * 0.8, 0.12]]) shut.push({ k: B.add([door?.takeDown ? 2.33 : 1.0, 0.14, 0.05], '#7a5a36', 0.06), at: [0, y, 0], rz: tilt });
      for (const sx of [-0.4, 0.4]) shut.push({ k: B.add([0.06, tall, 0.06], '#7a5a36', 0.06), at: [sx, tall / 2, 0], rz: 0 });
    }
    const sign = signAt(i, h, frame, tree?.i === i ? 2.10 : sheetedTrolley?.i === i ? 1.30 : door?.crown,
      door?.signWidth, h.code === 'H4' ? shut[2] : null);
    const worn = dress[i] ? dress[i].list.map((q) => ({ k: B.add(q.size, q.color, 0), at: q.at })) : [];     // R161: there on the nights the spot is open
    const set = (isOpen, inside = false) => {
      sign(isOpen, inside);
      door?.mark?.(isOpen, inside);
      door?.takeDown?.(!isOpen);
      door?.block?.(!isOpen);
      for (const p of shut) B.place(p.k, ...p.at, { frame, rz: p.rz, shown: !isOpen });
      for (const p of worn) B.place(p.k, ...p.at, { frame: dress[i].frame, shown: isOpen });
    };
    set(true);
    return { set, open: true, inside: false, worn };
  });

  // R652 (the lead's mail 1117 of Dec 23, 2026; kit/mail/lead-1116-coat.md, "Next playable step"): the first coat on the cloakroom
  // rail goes with the hand that slides it. slideCoat(d): d metres along its rail toward the gap (the spot's own -x), clamped by
  // the caller; 0, or anything that is not a positive number, is rest. A picture only: the coat keeps its shape, its height and
  // its depth; no rule, grip or light reads it; no other piece of any spot moves. It holds for one picture and has no clock: the
  // next show() or before() puts the coat back as set() placed it (the same call, so the same numbers), and the caller says d
  // again after each game.frame. A new night, a shut rail, a catch and a caller gone quiet so leave nothing behind. On a rail
  // that is empty tonight nothing is drawn. At rest, 0 does nothing.
  const coat = { i: hides.findIndex((h, i) => body.hides[i].cover === 'coats' && h.worn.length > 0), d: 0 };
  function slideCoat(d) {
    const to = d > 0 && d < Infinity ? d : 0;
    if (to === coat.d) return;
    const h = hides[coat.i];
    if (!h || !h.open) return;          // shut tonight (coat.d is 0 here: a shut rail was never slid), or no rail of coats at all
    const p = h.worn[0];
    coat.d = to;
    if (to) B.place(p.k, p.at[0] - to, p.at[1], p.at[2], { frame: dress[coat.i].frame });
    else B.place(p.k, ...p.at, { frame: dress[coat.i].frame, shown: true });
  }

  // ---- noise makers: a small block where the thing stands (on its furniture, or on the floor)
  // R232: where the thing stands on a piece that is a picture only (the map has no furniture there, so the rules have nothing),
  // the map's line of the noise maker says how high it stands (`on`, metres) and, where its pieces fall off that, how high they
  // lie once it is broken (`shards`; without it they lie where it stood).
  const tint = { shatter: '#b9d4e6', clang: '#8c949c', clatter: '#8a6a48', lure: '#d8c040', auto: '#5a6068' };
  // R636 (lead mail 1101): the shield that leans on the Armour hall's wall (N17, data/props.json `shield`). The lean is built
  // into the model, foot out from the wall, so the quarter turn and half-width lift every other copy lies by would leave it in
  // the air on its rim. Knocked, it goes over forward into the room, top first, and lies
  // face down, back up, flat but for 2.4 degrees, its point where it stood:
  // turned SHIELD_TIP radians (about its depth, as the others) with its foot point SHIELD_LIFT metres up. Both are
  // the fitted model's own measures (Play 333), not rules: a picture only, the night reads neither. Every other copy, and a
  // page whose records hold no `shield`, lies as before.
  const SHIELD_AT = 'N17', SHIELD_TIP = 2.305362, SHIELD_LIFT = 0.030041;
  // R641 (the lead, Dec 23, 2026, job 487): it does not jump from leaning to lying. From the rules step that knocks it the first
  // time it goes over in SHIELD_FALL seconds, turning about its foot from 0 to SHIELD_TIP: it sets off at SHIELD_PUSH of its mean
  // speed (the push) and gains evenly to the floor, near enough what a board of its length does that is pushed over its upright
  // at 4 rad/s (0.61 s, WORKED OUT). Its foot is rounded: an arc of SHIELD_FOOT m about a line that far up, cut in flats an eighth
  // of a turn apart (the model's own, MEASURED). It rolls on that: at every angle its lowest point is on the floor, not under it
  // and not over it, and at SHIELD_TIP that is SHIELD_LIFT to half a micrometre. Leaning and lying are not touched: before the
  // knock and from the end of the fall the copy is put as it was (put, below). Everything over the foot goes away from the wall
  // as it turns. The time is the game's own: the rules' seconds since that step and the place of the picture in the body step
  // (as the floor mist has it, game.js), so it starts from nothing in the first picture of the knock and runs on evenly at any
  // rate of pictures. No clock, and nothing is kept: it is worked out again each picture from the night's own story, so a night
  // played again, a new night, a copy that comes late (fit) and a second picture of one step all have the same. With no `now`
  // (the title after a night) and after a second knock it lies. A picture only: the knock, its noise, who hears it, what the
  // hand reaches and every other thing are as they were.
  const SHIELD_FALL = 0.6, SHIELD_PUSH = 0.8, SHIELD_FOOT = 0.018, SHIELD_FLAT = Math.PI / 4;
  const shieldLift = (tip) => SHIELD_FOOT * (Math.cos(tip - Math.round(tip / SHIELD_FLAT) * SHIELD_FLAT) - Math.cos(tip));
  // R644 (the lead, Dec 23, 2026, a first pass): the halberd rack (data/props.json `rack`) does not jump from standing to lying
  // either. It lies as every other copy does: a quarter turn about its depth, its foot point half its width up. From the rules
  // step that knocks it the first time it goes over in RACK_FALL seconds, setting off at RACK_PUSH of its mean speed and gaining
  // evenly (a tall thing starts slowly). Its foot point rises by half its width times the sine of the turn: the edge of its
  // box it turns over stays on the floor at every angle, at 0 that is standing and at the quarter turn it is lying, both as
  // they were (put, below). Its yaw is not touched. The time is the shield's (fallOf). Two measures of a stand-in's fall, not
  // the kit's and not rules: a picture only.
  const RACK_FALL = 0.7, RACK_PUSH = 0.5;
  // how far over it is: 0 (leaning) to 1 (lying; and whatever is not on its way over). s: the session; t, now, alpha: as show has them
  function fallOf(s, code, t, now, alpha, secs = SHIELD_FALL, push = SHIELD_PUSH) {
    const story = now === undefined ? null : s.story;
    if (!story) return 1;
    const bump = (e) => e.type === 'bump' && e.what === code;
    let k = -1, n = story.length - 1;
    for (; n >= 0 && story[n].t > t - secs; n--) if (bump(story[n])) k = story[n].t;             // the knock this fall began at
    if (k < 0) return 1;
    for (; n >= 0; n--) if (bump(story[n])) return 1;                                             // knocked before: it lies already
    const u = (t - k + (alpha === undefined ? 0 : (Math.max(0, body.state.steps - 1) % BODY_PER_RULE + alpha) * BODY_DT)) / secs;
    return u >= 1 ? 1 : u <= 0 ? 0 : u * (push + (1 - push) * u);
  }
  const trolley = map.noise.find(n => n.code === 'N21');
  const drinks = trolley && buildDrinks(group, trolley);
  const stems = body.makers.find(m => m.code === 'N26');
  const glasses = stems?.support && buildGlasses(group, stems);
  const donation = map.noise.find(n => n.code === 'N29');
  const tray = donation && buildCoinTray(group, donation);
  const seat = body.makers.find(m => m.code === 'N30');
  const officeClock = finished.has('office') ? buildOfficeShell(group, roomOf.office) : null;
  if (finished.has('lobby')) buildLobbyShell(group, roomOf.lobby);
  if (finished.has('sculpture')) buildCourtAisle(group, roomOf.sculpture, body.jobs.find(j => j.code === 'J9'));
  if (finished.has('hall')) buildHallShell(group, roomOf.hall, map.furn, wood, coverMeshes.specimens);
  if (finished.has('corridor')) buildServiceTurn(group, roomOf.corridor);
  if (finished.has('storage')) buildStorageAisle(group, roomOf.storage, map.furn);
  if (finished.has('armour')) buildArmourAisle(group, coverMeshes.knight, roomOf.armour, map.furn);
  if (finished.has('workshop')) buildAltarpiece(group, coverMeshes.altarpiece, roomOf.workshop, map.furn);
  const chair = seat && buildOfficeChair(group, seat, PROPS.clatter.place.find(p => p.code === seat.code).rot);
  const brochures = body.makers.find(m => m.code === 'N28');
  const guideRack = brochures && buildGuideRack(group, brochures, map, rules.hand.body);
  const bin = body.makers.find(m => m.code === 'N33');
  const dryer = body.makers.find(m => m.code === 'N32');
  // The dryer front needs the housing in the built room. Keep the
  // grey-box fallback on pages that don't load the Restrooms.
  const restrooms = finished.has('rest') && bin && dryer ? buildRestrooms(group, bin, dryer,
    roomOf.rest, map.wall, PROPS.clang.place.find(p => p.code === bin.code).rot, rules.hand.body) : null;
  const sinks = finished.has('rest') && map.furn.find(f => f.room === 'rest' && f.id === 'sinks');
  const mirror = sinks ? buildSinkWall(group, sinks, rigs) : null;
  if (finished.has('rest')) buildRestroomShell(group, roomOf.rest);
  const tools = body.makers.find(m => m.code === 'N6');
  const paint = body.makers.find(m => m.code === 'N7');
  const toolTrolley = finished.has('workshop') && tools ? buildToolTrolley(group, tools,
    PROPS.clang.place.find(p => p.code === tools.code).rot) : null;
  const tins = finished.has('workshop') && paint ? buildPaintTins(group,
    PROPS.clatter.place.find(p => p.code === paint.code).rot) : null;
  const sprays = body.makers.find(m => m.code === 'N12');
  const shelf = map.furn.find(f => f.room === 'corridor' && f.id === 'cart');
  const cleaningCart = finished.has('corridor') && sprays && shelf ? buildCleaningCart(group, sprays, shelf) : null;
  const chairs = body.makers.find(m => m.code === 'N13');
  const stackedChairs = finished.has('corridor') && chairs ? buildStackedChairs(group, chairs) : null;
  const dining = body.makers.find(m => m.code === 'N9');
  const staffChair = finished.has('staff') && dining ? buildStaffChair(group, dining) : null;
  const pottery = finished.has('antiq') ? buildPottery(group, body.makers, map) : null;
  const gallery = finished.has('paintings') ? buildGallery(group, coverMeshes.paintings, body.makers, portrait, roomOf.paintings) : null;
  const storage = finished.has('storage') ? buildStorage(group, body.makers) : null;
  const dock = finished.has('dock') ? buildDock(group, body.makers) : null;
  const bucket = body.makers.find(m => m.code === 'N14');
  const dripBucket = finished.has('corridor') && bucket ? buildDripBucket(group, bucket) : null;
  const grate = body.makers.find(m => m.code === 'N11');
  const looseGrate = finished.has('plant') && grate ? buildLooseGrate(group, coverMeshes.plant, grate,
    map.furn.find(f => f.room === 'plant' && f.id === 'grating')) : null;
  const makers = body.makers.map((m) => {
    const q = map.noise.find((n) => n.code === nav.noise[m.i].code) ?? {};
    const base = q.on ?? topAt(m.x, m.z), low = q.shards ?? base, size = m.kind === 'auto' ? [0.7, 0.04, 0.7] : m.kind === 'lure' ? [0.26, 0.2, 0.18] : [0.26, BOX_TALL, 0.26];
    if (q === trolley) size[1] = drinks.tall;
    const handled = q === donation ? tray : m === paint ? tins : m === sprays ? cleaningCart?.bottles :
      m === stems ? glasses : m.code === 'N3' ? dock?.bottles : null;
    if (handled) size[1] = handled.tall;
    if (handled?.gripHeight) m.gripHeight = handled.gripHeight;
    if (toolTrolley && m === tools) size[1] = toolTrolley.tall;
    if (stackedChairs && m === chairs) size[1] = stackedChairs.tall;
    if (staffChair && m === dining) size[1] = staffChair.tall;
    if (pottery?.byCode[m.code]) size[1] = pottery.byCode[m.code].tall;
    if (gallery?.byCode[m.code]) size[1] = gallery.byCode[m.code].tall;
    if (storage?.byCode[m.code]) size[1] = storage.byCode[m.code].tall;
    if (dock?.byCode[m.code]) size[1] = dock.byCode[m.code].tall;
    if (dripBucket && m === bucket) size[1] = dripBucket.tall;
    if (m === seat) size[1] = chair.tall;
    if (m === brochures) size[1] = guideRack.tall;
    if (restrooms && m === bin) size[1] = restrooms.tall;
    m.tall = size[1];                          // R413: how high what is drawn for it stands; fit() says it again when the page's shape for it changes
    const k = K.add(size, tint[m.kind], 0.06), shards = B.add([0.5, 0.03, 0.5], tint[m.kind], 0.04);
    // what the build has for it: a copy of a kind, or bodies by name (those marked `night` start left out and are the night's to show)
    const kind = Object.values(PROPS).find((p) => p.copies && p.place.some((at) => at.code === q.code));
    // (the scanned sculptures are bodies of the same kind: data/statues.json). `up`: how high the record stands it, on another body
    const bodies = Object.entries({ ...PROPS, ...STATUES }).flatMap(([id, p]) => (p.copies ? [] : p.place ?? []).filter((at) => at.code === q.code).map((at) => ({ name: `${id}@${q.code}`, night: !!p.night, side: Math.max(-p.box[0][0], p.box[1][0]), up: at.y ?? 0, tall: p.box[1][1], home: null })));
    // of a thing that breaks, the body that breaks is the one that stands highest (the bust, not its pedestal)
    const top = bodies.filter((b) => !b.night).sort((a, b) => b.up - a.up)[0] ?? null;
    return { i: m.i, k, shards, handled, base, low, half: size[1] / 2, size, color: tint[m.kind], was: '', drawn: 'standing', code: q.code, canThrow: !!m.canThrow, x: m.x, z: m.z, rooms: false,
      kind: m.kind, room: q.room, as: 'box', st: null, bodies, top, copy: kind ? { side: Math.max(-kind.box[0][0], kind.box[1][0]), half: kind.box[1][1] / 2, rot: 0, lie: kind === PROPS.shield && q.code === SHIELD_AT ? { tip: SHIELD_TIP, lift: SHIELD_LIFT } : null, over: kind === PROPS.rack ? { secs: RACK_FALL, push: RACK_PUSH } : null } : null };
  });
  // mail 225, 3: at these two the night shows the Service corridor's own shape, never the copy of the kind. R293: the piece of
  // the room each is, by the names of the room's record (mail 220). The rooms are asked which pieces they hold (shapes()) and a
  // piece is shown or left out only if it is listed: a page that has not loaded the room, or whose room has no such piece, keeps
  // the night's box.
  const ROOMS_SHAPE = { N12: ['corridor', 'cart'], N13: ['corridor', 'chairs'] };
  let pieces = new Set();
  const listed = (room, shape) => { if (!pieces.size) pieces = new Set(shapes().map((p) => `${p.room}/${p.shape}`)); return pieces.has(`${room}/${shape}`); };
  // what stands for noise maker v on this page now (see the head of this file). A thing the hand can take is never a body: a body
  // is not carried.
  const standsAs = (v) => {
    if (drinks && v.code === trolley.code) return 'carrier';
    if (v.handled) return v.handled === tray ? 'tray' : v.handled === tins ? 'tins' :
      v.handled === glasses ? 'glasses' : v.handled === dock?.bottles ? 'bottles' : 'sprays';
    if (toolTrolley && v.code === tools.code) return 'tools';
    if (stackedChairs && v.code === chairs.code) return 'stack';
    if (staffChair && v.code === dining.code) return 'staffChair';
    if (pottery?.byCode[v.code]) return 'pottery';
    if (gallery?.byCode[v.code]) return 'gallery';
    if (storage?.byCode[v.code]) return 'storage';
    if (dock?.byCode[v.code]) return 'dock';
    if (dripBucket && v.code === bucket.code) return 'bucket';
    if (chair && v.code === seat.code) return 'chair';
    if (guideRack && v.code === brochures.code) return 'guides';
    if (restrooms && v.code === bin.code) return 'bin';
    if (restrooms && v.code === dryer.code) return 'room';
    const mine = v.bodies.filter((b) => b.night), built = v.bodies.filter((b) => !b.night);
    if (built.length && !v.canThrow && built.every((b) => propBody(b.name))) return 'body';
    if (ROOMS_SHAPE[v.code]) return listed(...ROOMS_SHAPE[v.code]) ? 'shape' : 'box';
    if (v.rooms) return 'box';
    if (v.copy && copyAt(v.code)) return 'copy';
    if (mine.length && !v.canThrow && mine.every((b) => propBody(b.name))) return 'body';
    if (v.kind === 'auto' && finished.has(v.room)) return 'room';
    return 'box';
  };
  // a body as it was built, and laid on its side at its place: tipped a quarter turn about its own depth, half its width up
  const TIP = new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.PI / 2));
  const lay = (b, down) => {
    const body = propBody(b.name); if (!body) return;
    b.home ??= { p: body.position.clone(), q: body.quaternion.clone() };
    body.position.copy(b.home.p); body.quaternion.copy(b.home.q);
    if (down) { body.position.y += b.side; body.quaternion.multiply(TIP); }
  };
  // which of the two files' things the page holds: asked again each picture until both are there (they are loaded beside the game)
  const probe = { copy: null, body: null, had: -1 };
  let dirty = true;
  function fit() {
    const have = (probe.copy && copyAt(probe.copy) ? 1 : 0) + (probe.body && propBody(probe.body) ? 2 : 0) + (listed(...ROOMS_SHAPE.N12) ? 4 : 0);
    if (have === probe.had && !dirty) return;
    probe.had = have; dirty = false;
    if (sheetedTrolley && listed('corridor', 'trolley')) showShape('corridor', 'trolley', false);
    for (const v of makers) {
      const as = standsAs(v);
      if (as !== v.as) {
        if (v.as === 'copy') showCopy(v.code, false);
        if (v.as === 'body') for (const b of v.bodies) { lay(b, false); showProp(b.name, !b.night); }
        if (v.as === 'shape') { showShape(...ROOMS_SHAPE[v.code], true); for (const b of v.bodies) if (b.night) showProp(b.name, false); }
        v.as = as;
      }
      if (as === 'copy') v.copy.rot = copyAt(v.code).home.rot;
      if (as === 'sprays' || as === 'stack') {
        // Room and loose props can arrive in either order. Keep both
        // stand-ins out of the view, including on the title and retry.
        if (listed(...ROOMS_SHAPE[v.code])) showShape(...ROOMS_SHAPE[v.code], false);
        for (const b of v.bodies) if (b.night) showProp(b.name, false);
      }
      body.makers[v.i].tall = as === 'copy' ? v.copy.half * 2 : v.size[1];       // R413: the copy's height, else the night's box's (what the hand takes is the box)
      v.was = '';
    }
  }
  // the one thing in the hand is a mesh of its own, named 'held thing' (R26): it is drawn where the body holds it, and whoever
  // draws a hand (a headset) can find it by name and move it there after the game's frame. It is shown only while a thing is held.
  // It is one more copy of the same box in a mesh of its own, so that it looks as it did on its table and needs no shader of its own.
  // Where the thing is a copy, this mesh draws nothing and is the place only: the copy is stood where this mesh is when the
  // picture is drawn (its foot `half` under it), so whoever moves 'held thing' after the game's frame moves the copy with it.
  const H = boxes(1, 'held thing', true), held = H.mesh; H.add([1, 1, 1], '#ffffff', 0.06);
  held.visible = false; group.add(held);
  let heldWas = '', carried = null;
  const ownLoad = v => v?.as === 'copy' || v?.as === 'carrier' || !!v?.handled;
  const world = held.updateMatrixWorld;
  held.updateMatrixWorld = function (force) { if (carried?.as === 'copy' && held.visible) placeCopy(carried.code, held.position.x, held.position.y - carried.copy.half, held.position.z); world.call(this, force); };

  // ---- cameras: a small box high on the wall with a red light that blinks while it records
  // The light is ONE small box under the middle of the camera's box (R202, mail 239): it shows from in front, from each side and
  // from under it, and from no place as two red marks side by side. (It was two bars crossed through the box, which showed one
  // red square on each of the four sides, and so two side by side from any place that sees two sides.)
  const LIGHT = [0.08, 0.05, 0.08], CAMBOX = [0.2, 0.14, 0.2];        // a stand-in's sizes, not numbers of the kit
  const cams = map.cams.map((c) => {
    const b = B.add(CAMBOX, '#2c2c30', 0.03), led = B.add(LIGHT, '#ff2020', 1);
    return { code: c.code, b, led, x: c.x, y: c.h, z: c.y, on: true, put: null, flat: null };
  });
  for (const rail of rails) B.place(B.add(rail.size, '#393b3e', 0.015), ...rail.at);

  // ---- what the rooms draw themselves (own.js): the box is left out and the tell-tale is a flat mark on the wall, or the box
  // stands as it always did. `taken` is what ownThings gives: { by: code -> line, fittings: room -> metres under the ceiling }.
  // It can be called again with another list (tests do); what a thing shows (its colour, lit or not, blinking) is kept.
  let left = { by: new Map(), fittings: {} };
  const flat = (k, size, l, shown = true) => { if (!l.tell) { B.place(k, 0, 0, 0, { shown: false }); return; } B.size[k] = size; B.place(k, l.tell[0] + l.face[0] * size[2] / 2, l.tell[1], l.tell[2] + l.face[1] * size[2] / 2, { ry: Math.atan2(l.face[0], l.face[1]), shown }); };   // no place for it in the record: the room shows the thing's state itself, the night draws no tell-tale
  function leaveTo(taken) {
    left = { by: taken?.by ?? new Map(), fittings: taken?.fittings ?? {} };
    switches.place(left.by, flat);
    for (const f of fittings) {
      const under = left.fittings[f.room];
      if (under == null) { B.size[f.k] = FIT; B.place(f.k, f.x, f.y, f.z); }
      else { B.size[f.k] = STRIP; B.place(f.k, f.x, roomOf[f.room].ceil - under - STRIP[1] / 2, f.z); }
    }
    for (const f of faults) {
      const l = left.by.get(f.code);
      if (f.lens && !l?.lens) { f.lens = false; B.size[f.b] = BODY.size; B.tint(f.b, BODY.colour); B.glow(f.b, BODY.glow); }     // the body box is a body box again
      if (l?.lens) { f.lens = true; B.tint(f.b, f.was); B.glow(f.b, 1); flat(f.b, MARK.lens, { tell: l.lens, face: l.face }); flat(f.tell, MARK.fault, l); }   // R453
      else if (l) {
        B.place(f.b, 0, 0, 0, { shown: false });
        // Keep the flat fallback only when there is no mounted pilot.
        flat(f.tell, MARK.fault, l, f !== paFault || !amp.pilot);
      }
      else { B.size[f.tell] = BAND.fault; B.place(f.b, f.x, 1.25, f.z); B.place(f.tell, f.x, 1.37, f.z); }
    }
    partsOf(left.by);
    bootsOf(left.by);
    for (const c of cams) {
      const l = left.by.get(c.code);
      // the light: with a body of the room's, one flat mark where the record says; else the one box under the night's box
      c.flat = l?.tell ? l : null;
      c.put = l ? (on) => flat(c.led, MARK.camera, l, on)
        : (on) => { B.size[c.led] = LIGHT; B.place(c.led, c.x, c.y - (CAMBOX[1] + LIGHT[1]) / 2, c.z, { shown: on }); };
      B.place(c.b, c.x, c.y, c.z, { shown: !l }); c.put(c.on);
    }
    // a noise maker the room shapes itself: the night draws nothing of its own for it at home, unless the hand can take from it (then
    // its box stays as the thing to take). `show` writes it again from the state of the night; this is how it stands before a night.
    for (const v of makers) v.rooms = left.by.has(v.code);
    dirty = true; settle();
  }

  // ---- the leaves of the eight fire doors of the Service corridor (mails 207, 208, 213, 215 and 217 of Dec 14): two copies of one
  // glazed leaf a door (world/copies.js), turned on their hinge lines by the door's code. A picture only: the rules have no leaf, so a
  // leaf stops no body, no sight and no sound, and no rule reads a number of it (config/rules.json, stage.leaf).
  //   - while the fire panel fault (J10) is not on, the leaves stand open as the table has them (flat against the wall, or square to it);
  //     the table is read each picture, so a test can shut a pair with no fault on (tools/madeout.mjs --leaves);
  //   - when J10 starts they shut; when it is fixed they open again;
  //   - while J10 lasts a shut pair swings away from whoever comes to it, the player (with the bang the rules have) or a creature (no
  //     sound), to the far side of the walker, stays so while anybody is in the doorway, and shuts again behind.
  // The far side is fixed by who came first, so a leaf never swings back through a walker in the opening. The copies start left out
  // and the night shows them here; on a page without copies (?props=0) nothing is drawn for a door, as before.
  const LF = st.leaf, RAD = Math.PI / 180;
  // x, half: the opening along the wall; z: the plane the shut leaves lie in (the hinge line, as built: proud of the wall's face; the
  // map's line until the copies are there); push: 0, or the side the leaves are pushed to now (1: the side they stand open on)
  const leaves = map.doors.filter((d) => LF.stands[d.code]).map((d) => ({ code: d.code, x: d.x, z: d.y, half: d.w / 2, hinge: [null, null], angle: [null, null], push: 0, sides: new Map(), shown: false }));
  const hung = (code, n = 0) => { try { return copyAt(code, n); } catch { return null; } };     // a page whose records hold no leaf for a door draws none
  let leafT = null, leafNight = null;
  // the glass of the leaves (mail 237 of Dec 14, ruling 1: a stand-in behind a shut glazed leaf is in view, so the glass may not take
  // it under the made-out line). `stage.leaf.glass` is how much of the glass shows, 0 to 1; it is set on the leaves' own material
  // object, found through their copies' mesh (the glass of a room is another object and stays as built). Read each picture, so a
  // test can set it; with no number the glass stays as built.
  const pane = { mat: null, built: null, was: undefined, looked: false };
  function glass() {
    if (!pane.mat) {
      if (pane.looked) return; let root = group; while (root.parent) root = root.parent;
      if (root === group) return;                // not in the picture yet
      pane.looked = true;
      root.traverse((m) => { if (m.userData?.copies && m.userData.prop === 'leaf' && m.userData.part === 'glass' && m.material?.transparent) { pane.mat = m.material; pane.built = m.material.opacity; } });
      if (!pane.mat) return;
    }
    const v = LF.glass ?? pane.built;
    if (v !== pane.was) { pane.was = v; pane.mat.opacity = v; }
  }
  // for tests: the glass as it shows now, and every mesh that wears the same material object (to be the leaves' own mesh alone)
  function glassNow() {
    const wornBy = [];
    if (pane.mat) { let root = group; while (root.parent) root = root.parent; root.traverse((m) => { if (m.isMesh && (Array.isArray(m.material) ? m.material : [m.material]).includes(pane.mat)) wornBy.push(m.name); }); }
    return { found: !!pane.mat, shows: pane.mat?.opacity ?? null, built: pane.built, wornBy };
  }
  // night: the rules' night (null before one); now: the game's own seconds (body steps at 60 and the part of one a picture is at; the
  // rules' clock goes in quarter seconds, too coarse for a swing); walkers: [{ id, x, z }], everybody who walks now. With no `now` (the
  // title after a night) the leaves stay as they are.
  function swing(night, now, walkers) {
    const fire = !!night?.F.fire, jump = night !== leafNight || leafT === null || now < leafT;
    const dt = now === undefined || jump ? 0 : now - leafT;
    if (now !== undefined) { leafT = now; leafNight = night; }
    for (const d of leaves) {
      const c = hung(d.code);
      if (!c) { d.shown = false; continue; }
      if (!d.shown) { showCopy(d.code, true); d.shown = true; d.z = c.home.z; d.hinge = [c.home.x, hung(d.code, 1)?.home.x ?? null]; d.angle = [null, null]; }
      // who is at the door, and from which side each came: the side a walker was on in the picture before (kept while it is within
      // `watch` of the plane), so that a walker who crosses the plane between two slow pictures still pushes the leaves ahead
      let at = null; const sides = new Map();
      for (const w of walkers) {
        const off = Math.abs(w.z - d.z); if (Math.abs(w.x - d.x) > d.half + LF.beside || off > LF.watch) continue;
        const side = d.sides.get(w.id) ?? (w.z >= d.z ? 1 : -1); sides.set(w.id, off > LF.near ? (w.z >= d.z ? 1 : -1) : side);
        if (fire && off <= LF.near && (!at || off < at.off)) at = { off, side };
      }
      d.sides = sides;
      if (!at) d.push = 0; else if (!d.push) d.push = -at.side;
      for (const n of [0, 1]) {
        const to = (fire ? d.push * LF.pushed : LF.stands[d.code][n]) * RAD, rate = (LF.pushed * RAD) / (fire && d.push ? LF.open : LF.shut);
        const a = d.angle[n] === null || (jump && now !== undefined) ? to : d.angle[n] + Math.max(-rate * dt, Math.min(rate * dt, to - d.angle[n]));
        if (a !== d.angle[n]) { d.angle[n] = a; swingCopy(d.code, a, n); }
      }
    }
    if (leaves.some((d) => d.shown)) glass();
  }

  // The exit stays put whether its chain is hanging from the pins or on the floor.
  const exit = map.wallmarks.find(w => w.kind === 'exit');
  const doors = { x: (exit.x0 + exit.x1) / 2, z: exit.y0 - map.wall - 0.06 };
  const entrance = buildFrontDoors(group, doors, oak, firstLight);
  probe.copy = makers.find((v) => v.copy)?.code ?? null; probe.body = makers.find((v) => v.bodies.length)?.bodies[0].name ?? null;

  // One noise maker onto what stands for it. q: how it is in the night: { broken, inHand, fallen, knocked, home, x, y, z }.
  // (fallen: knocked, not broken and still at home; knocked: knocked at some step of this night, wherever the thing is now.)
  // whether the page holds a broken shape for a thing (a copy under `<code>/broken`): asked once a thing, when its own copy is there
  const secondCopy = (code) => { try { return !!copyAt(`${code}/broken`); } catch { return false; } };
  const STANDING = (v) => ({ broken: false, inHand: false, fallen: false, knocked: false, home: true, x: v.x, y: v.base, z: v.z });
  function put(v, i, q, fall = 1) {
    v.st = q;
    v.drawn = q.broken ? 'broken' : q.inHand ? 'in the hand' : q.fallen ? 'fallen' : q.home ? 'standing' : 'where it landed';
    let box = false;
    if (v.as === 'copy') {
      // on its side: tipped a quarter turn, half its width up. In the hand it is carried by 'held thing' (above).
      showCopy(v.code, !q.broken);
      const lie = q.fallen ? v.copy.lie : null;      // R636: the leaning shield's own way of lying (above); null for every other copy
      if (lie && fall < 1) { const tip = lie.tip * fall; placeCopy(v.code, q.x, q.y + shieldLift(tip), q.z); turnCopy(v.code, v.copy.rot, 0, tip); }      // R641: on its way over (above)
      else if (!lie && q.fallen && v.copy.over && fall < 1) { const tip = (Math.PI / 2) * fall; placeCopy(v.code, q.x, q.y + v.copy.side * Math.sin(tip), q.z); turnCopy(v.code, v.copy.rot, 0, tip); }      // R644: the rack on its way over (above)
      else { placeCopy(v.code, q.x, q.y + (lie ? lie.lift : q.fallen ? v.copy.side : 0), q.z); turnCopy(v.code, v.copy.rot, 0, lie ? lie.tip : q.fallen ? Math.PI / 2 : 0); }
    } else if (v.as === 'body') {
      // the lures stand as built. A room's own bodies lie on their side once the thing is knocked; a thing that breaks loses the
      // body that stands highest (the bust; its pedestal stands), and its pieces are the flat patch
      for (const b of v.bodies) {
        if (b.night) { showProp(b.name, true); continue; }
        const breaks = v.kind === 'shatter';
        showProp(b.name, !(breaks && q.broken && b === v.top));
        lay(b, !breaks && (q.fallen || q.broken));
      }
    } else if (v.as === 'shape') {
      // R293. The piece is the room's and never moves: it stands until the thing is knocked and lies from that step, whatever
      // has become of what the hand took from it. Its second shape is asked for each time (a false is no error): on a page that
      // holds none the piece stays standing. The standing piece and the fallen body are never both in a picture.
      const second = v.bodies.find((b) => b.night && propBody(b.name)), down = !!q.knocked && !!second;
      showShape(...ROOMS_SHAPE[v.code], !down);
      if (second) showProp(second.name, down);
      if (q.home && !q.broken && !q.inHand) v.drawn = down ? 'fallen' : 'standing';
      // what the hand takes from it (the spray bottles) is the night's box: on the piece, on its side on the piece once that lies,
      // and the night's as always in the hand and where it lands. A thing the hand cannot take has no box at all.
      box = v.canThrow && !q.broken && !q.inHand;
      if (box && q.home && down) K.place(v.k, q.x, second.up + second.tall + v.size[0] / 2, q.z, { rz: Math.PI / 2, ry: 0.5 + i * 0.9 });
      else if (box) K.place(v.k, q.x, q.y + v.half, q.z);
    } else if (v.as === 'box') {
      // Where the room shapes the thing itself (own.js) the night lays no box on its side beside the room's standing piece, and draws
      // none at home at all for a thing the hand cannot take.
      const fallen = q.fallen && !v.rooms;
      if (fallen) v.drawn = 'fallen'; else if (q.fallen) v.drawn = 'standing';
      box = fallen || (!q.broken && !q.inHand && !(v.rooms && q.home && !v.canThrow));
      if (fallen) K.place(v.k, q.x, q.y + v.size[0] / 2, q.z, { rz: Math.PI / 2, ry: 0.5 + i * 0.9 });      // on its side: its width is its height now
      else K.place(v.k, q.x, q.y + v.half, q.z, { shown: box });
    }
    if (!box) K.place(v.k, 0, 0, 0, { shown: false });
    v.box = box;
    if (v.handled) {
      showCopy(v.code, false);
      v.pieces = v.handled.place(q, held, body.state.steps * BODY_DT) ?? null;
      if (v.as === 'glasses' || v.as === 'bottles') {
        showCopy(v.code + '/broken', false);
        B.place(v.shards, 0, 0, 0, { shown: false });
        return;
      }
      // A bump rattles the load without toppling it or disabling pickup.
      if (q.home && v.as !== 'sprays') v.drawn = 'standing';
      return;
    }
    if (v.as === 'pottery' || v.as === 'storage') {
      showCopy(v.code, false);
      if (v.kind === 'shatter') showCopy(v.code + '/broken', false);
      const display = v.as === 'pottery' ? pottery : storage;
      v.pieces = q.broken ? { as: v.as, at: [q.x, v.low, q.z], count: display.byCode[v.code].count } : null;
      B.place(v.shards, 0, 0, 0, { shown: false });
      return;
    }
    if (v.as === 'chair' || v.as === 'guides' || v.as === 'bin' || v.as === 'tools' || v.as === 'stack' ||
        v.as === 'staffChair' || v.as === 'bucket' || v.as === 'gallery' || v.as === 'dock') {
      showCopy(v.code, false);
      if (v.as === 'chair') v.drawn = 'standing';
      return;
    }
    if (v.as === 'carrier') {
      v.pieces = drinks.place(q, held, body.state.steps * BODY_DT);
      return;
    }
    // R324 (mail 303 of Dec 14): a jar that breaks shows its broken shape where it broke (world/copies.js, the copy
    // `<code>/broken`: the foot of the jar and its shards round it), on the floor or on the top it stood on, in place of the
    // night's flat patch. A thing whose kind has no broken shape, or a page that holds no copies, keeps the patch.
    // R342 (mail 356 of Dec 15): a thing drawn as a body that breaks (the plaster bust N19) and has a broken shape shows it when
    // it breaks at home, as the room built it (at the pedestal's foot, the stump at its own height): the night shows it and does
    // not place it. Broken away from home it keeps the patch. The copies are loaded beside the bodies: a body asks again until
    // the shape is there (a false is no error).
    if (v.as === 'copy') v.second ??= secondCopy(v.code);
    else if (v.as === 'body' && v.kind === 'shatter') v.second ||= secondCopy(v.code);
    const asBuilt = v.as === 'body' && !!v.second && q.home, lies = (v.as === 'copy' && !!v.second) || asBuilt;
    const low = q.home ? v.low : body.makers[i].support ? q.y : 0;
    if (v.second) { if (q.broken && lies && !asBuilt) placeCopy(`${v.code}/broken`, q.x, low, q.z); showCopy(`${v.code}/broken`, !!q.broken && lies); }
    v.pieces = q.broken ? { as: lies ? 'shape' : 'patch', at: asBuilt ? copyAt(`${v.code}/broken`).at.slice() : [q.x, low, q.z] } : null;
    B.place(v.shards, q.x, low + 0.02, q.z, { shown: !!q.broken && !lies });
  }
  // The Listener's crate (R293, mails 219 and 220): the Storage room builds it broken open, as a piece the game shows and leaves
  // out, and its second shape, shut, is a loose body of the night's (data/props.json, at the place the record calls by the piece's
  // name). From the start of a night the piece is left out and the shut body shown; from the step the Listener wakes the body is
  // left out and the piece shown. A Listener that is not in the night, or that a test has stood (its wake is put off past the end
  // of the night, game.js), never wakes: the crate is shut all night. Both are asked for each time and nothing is called for a
  // piece that is not listed or a body the page does not hold: then the room's crate stands as built.
  const CRATE = ['storage', 'crate_listener'];
  const crate = { body: Object.entries(PROPS).flatMap(([id, p]) => (p.night && !p.copies ? p.place ?? [] : []).filter((at) => at.code === CRATE[1] && at.room === CRATE[0]).map((at) => `${id}@${at.code}`))[0] ?? null, was: '', shut: null };
  function crateAs(open) {
    const has = listed(...CRATE) && !!crate.body && !!propBody(crate.body), now = `${has ? 1 : 0} ${open ? 1 : 0}`;
    if (crate.was === now) return; crate.was = now;
    crate.shut = has ? !open : null;
    if (has) { showShape(...CRATE, open); showProp(crate.body, !open); }
  }
  // ---- R300 (mail 250 of Dec 14): the parts of a fault that the fix moves, where the fault's room built them and lists them in
  // the field `move` of its line (own.js): a lever, a wheel, a button. Each is a body of the night's (data/props.json); the night
  // shows it and poses it from the work on the fault:
  //   turn, slide   at `from` while the fault is on and nothing is done, at `to` when it is fixed and while it is not on; between
  //                 the two as far as the work on the fault has come (the rules' own seconds, night.jobs: prog of secs). The work
  //                 is the rules' and goes on in quarter seconds; a part moves with it, not in those steps and not behind them
  //                 (mail 491 of Dec 15): it starts with the step that counts the first quarter second, goes evenly through
  //                 each quarter second that is counted (session.work: a picture between two steps of the rules has the work
  //                 between the two counts), and is at `to` with the step that has the fault fixed. So the way is gone in the
  //                 fix's seconds less one step of the rules, and a part that is let go stands at the count over that length:
  //                 where the work left it, up to a twentieth of the way further than the count's own share of a 5 s fix, and
  //                 it goes on from there with no jump when the work is taken up again. It falls back to `from` in
  //                 stage.move.trip seconds when the fault starts. Whose turn it is (inTurn) is told by the count itself.
  //                 Two kinds and no other (mail 303 of Dec 14): a button that is pressed is a slide.
  //   more parts    R405 (lead mails 576 and 578 of Dec 16): a line of two parts or more, one after the other. Each part goes
  //                 its way inside its own share of the fault's count: from the count lo x secs to the count hi x secs; only
  //                 the LAST part of the line ends one step of the rules early (secs less one step), so that it is at `to` in
  //                 the last picture before the step that has the fault fixed, as above. So no part moves before its own work
  //                 begins: let go exactly where one part's share ends, the quarter second that was counted last is drawn
  //                 out, the part it belongs to settles at its end, and the next part stands at `from` until a hand is at
  //                 the work again and a quarter second of its own is counted. With the key held the one part ends at the
  //                 very picture at which the next begins. A last part whose share is one step of the rules or less has no
  //                 way to go in the pictures: it stands at `from` until the fault is fixed. Before R405 the picture's work
  //                 was stretched over the whole fix (the count over secs less one step) and shared out after: every handoff
  //                 came early in the picture, and a part let go at a handoff stood up to 13.6 degrees into the next part's
  //                 way (R403). A line of ONE part is posed by the same sum as before, to the last place.
  // A picture only: no rule reads a part, and the fix is the rules' as before. grips() tells where the hand takes each part, in
  // the world (map metres, y up), as it is posed in this picture: the grip is given in the part's own space with the part at
  // `from` and moves with it. A body the page does not hold (the room not loaded, ?props=0) is asked for again each picture and
  // nothing is called for it: a false is no error.
  const MV = st.move, moved = [];
  const valve = buildValve(PROPS.valve_wheel.place.find(p => p.code === 'J4'), 0.146);
  const climate = buildClimate(PROPS.climate_reset.place.find(p => p.code === 'J3'),
    PROPS.climate_dial.place.find(p => p.code === 'J3'));
  const tap = buildTap(PROPS.tap_handle.place.find(p => p.code === 'J12'));
  const keypad = buildKeypad(['1', '5', '9', 'enter'].map(k => PROPS['reset_key_' + k].place.find(p => p.code === 'J6')));
  group.add(valve.group, climate.group, tap.group, keypad.group);
  const panels = Object.entries({
    J5: ['hoist_button'], J10: ['fire_silence', 'fire_reset'], J11: ['recorder_restart'],
  }).map(([code, names]) => {
    const panel = buildButtonPanel(names.map(n => PROPS[n].place.find(p => p.code === code)), map.jobs.find(j => j.code === code).secs);
    group.add(panel.group);
    return { code, panel, parts: [] };
  });
  for (const code of ['J1', 'J2', 'J7', 'J8']) {
    const panel = buildGripStation(map.jobs.find(j => j.code === code));
    group.add(panel.group);
    panels.push({ code, panel, parts: [] });
  }
  const amp = buildAmp(map.jobs.find(j => j.code === 'J9'), oak);
  const paFault = faults.find(f => f.code === 'J9');
  group.add(amp.group);
  let wheel, reset, dial, handle, keys = [];
  const _mq = new THREE.Quaternion(), _ma = new THREE.Vector3(), _mg = new THREE.Vector3();
  let moveT = null, moveNight = null;
  function partsOf(by) {
    for (const m of moved) if (m.body) { m.body.position.copy(m.home.p); m.body.quaternion.copy(m.home.q); showProp(m.name, false); }
    moved.length = 0;
    for (const f of faults) for (const p of by.get(f.code)?.move ?? []) moved.push({ ...p, only: by.get(f.code).move.length === 1, last: p === by.get(f.code).move[by.get(f.code).move.length - 1], code: f.code, body: null, home: null, k: null, out: { code: f.code, body: p.name, kind: p.kind, back: !!p.back, at: [0, 0, 0], value: p.from, progress: 0, lo: p.lo, hi: p.hi, inTurn: false } });
    moveT = null;
    wheel = moved.find(m => m.code === 'J4');
    reset = moved.find(m => m.name === 'climate_reset@J3');
    dial = moved.find(m => m.name === 'climate_dial@J3');
    handle = moved.find(m => m.name === 'tap_handle@J12');
    keys = moved.filter(m => m.code === 'J6');
    for (const station of panels) station.parts = moved.filter(m => m.code === station.code);
  }
  function partBody(m) {
    if (m.body) return m.body;
    let b = null; try { b = propBody(m.name); } catch { /* the records of this build hold no such body */ }
    if (!b) return null;
    m.body = b; m.home = { p: b.position.clone(), q: b.quaternion.clone() }; m.k = null; showProp(m.name, true);
    return b;
  }
  function pose(m, k) {
    const b = partBody(m); if (!b || k === m.k) return;
    m.k = k;
    const v = m.from + (m.to - m.from) * k, d = v - m.from;
    b.position.copy(m.home.p); b.quaternion.copy(m.home.q);
    _ma.set(m.axis[0], m.axis[1], m.axis[2]); _mg.set(m.grip[0], m.grip[1], m.grip[2]);
    if (m.kind === 'turn') { b.quaternion.multiply(_mq.setFromAxisAngle(_ma, v * RAD)); _mg.applyAxisAngle(_ma, d * RAD); }
    else { _mg.addScaledVector(_ma, d); b.position.add(_ma.multiplyScalar(v).applyQuaternion(m.home.q)); }
    _mg.applyQuaternion(m.home.q).add(m.home.p);
    if (b.parent) { b.parent.updateWorldMatrix(true, false); _mg.applyMatrix4(b.parent.matrixWorld); }
    m.out.at[0] = _mg.x; m.out.at[1] = _mg.y; m.out.at[2] = _mg.z; m.out.value = v; m.out.progress = k;
  }
  // s: the session, or null before a night (every part at `to`: nothing is broken). now: the game's own seconds. alpha: how far
  // the picture is through the current body step (none: the count as it stands)
  function moveParts(s, now, alpha, repair = null) {
    if (!moved.length) return;
    const night = s?.night ?? null;
    const jump = night !== moveNight || moveT === null || now === undefined || now < moveT, dt = jump ? 0 : now - moveT;
    if (now !== undefined) { moveT = now; moveNight = night; }
    for (const m of moved) {
      const j = night?.jobs.find((q) => q.code === m.code && q.fixedAt < 0), count = j ? Math.min(1, j.prog / j.secs) : 1;
      // the work as this picture has it, 0 to 1 (see the head of this part): the way is gone in the fix's seconds less one step
      const way = j ? j.secs - RULES_DT : 0, work = !j ? 1 : way > 0 ? Math.min(1, s.work(j, alpha) / way) : j.prog > 0 ? 1 : 0;
      m.out.inTurn = !!j && count >= m.lo && count < m.hi;    // R369: the count of the broken fault is in this part's share now
      // a part that goes back by itself (a button, a key) is in only while the hand is at the work and the work is in its share
      let in_, want;
      // At the top of its lift the phone reaches its stop a rules tick
      // before green. Keep it there through green only for the glove
      // that lifted it. Opening the grip uses the usual spring return.
      if (m.name === 'phone_handset@J2' && repair?.code === m.code && repair === night.jobs[repair.idx] &&
          work >= m.hi && (!j || night.P.fixing === j.idx)) {
        want = 1;
      } else if (m.only || !j) {
        in_ = !m.back || (!!j && night.P.fixing === j.idx && work < m.hi);
        want = in_ ? Math.max(0, Math.min(1, (work - m.lo) / (m.hi - m.lo))) : 0;
      } else {
        // R405: one part of several. w: the picture's work in the rules' seconds; the part's way lies between the counts a and b
        const w = s.work(j, alpha), a = m.lo * j.secs, b = m.last ? way : m.hi * j.secs;
        in_ = !m.back || (night.P.fixing === j.idx && w < b);
        want = in_ && b > a ? Math.max(0, Math.min(1, (w - a) / (b - a))) : 0;
      }
      // A part that stays where the work leaves it is where the work of the picture is: that goes on evenly by itself, so
      // nothing is smoothed. Any other way takes stage.move.trip for the whole way: a part falls back when the fault starts,
      // and a part that goes back by itself goes in and comes out.
      const most = dt / MV.trip;
      pose(m, m.k === null || jump || (!m.back && want >= m.k) ? want : m.k + Math.max(-most, Math.min(most, want - m.k)));
    }
  }
  const grips = () => moved.filter((m) => m.body).map((m) => m.out);

  // ---- the lamp of a fault (R331, mail 333 of Dec 14): a line may carry `boot`: { name: a body of the night's, placed at the
  // fault's code (recorder_lamp@J11), mesh: the mesh in it whose glow is set }. The room built the lens with no lamp and no glow
  // of its own; the night shows the body and sets the glow of that mesh: dark while the fault is on and nothing is done, blinking
  // from the first of the work on it until it is done (stage.boot.blink times a second, by the night's own clock), steady when it
  // is done and while the fault is not on. The glow is the mesh's own colour, stage.boot.glow strong, set on the mesh's own
  // material object, found through the body and the mesh as for the dome. A picture only: no rule reads it and it lights nothing.
  // A body the page does not hold is asked for again each picture: a false is no error.
  const BT = st.boot, boots = [];
  function bootsOf(by) {
    for (const b of boots) if (b.mat) { b.mat.emissive.copy(b.built.color); b.mat.emissiveIntensity = b.built.k; showProp(b.name, false); }
    boots.length = 0;
    for (const f of faults) { const b = by.get(f.code)?.boot; if (b) boots.push({ code: f.code, name: b.name, meshName: b.mesh, body: null, mesh: null, mat: null, built: null, k: null }); }
  }
  function bootGlow(b, k) {           // k: 0 dark, 1 lit
    if (!b.mat) {
      let body = null; try { body = propBody(b.name); } catch { /* the records of this build hold no such body */ }
      let mesh = null; body?.traverse((m) => { if (!mesh && m.isMesh && m.name === b.meshName) mesh = m; });
      if (!body) return;
      if (!b.body) { b.body = body; showProp(b.name, true); }
      if (!mesh?.material?.emissive) return;
      Object.assign(b, { mesh, mat: mesh.material, built: { color: mesh.material.emissive.clone(), k: mesh.material.emissiveIntensity }, k: null });
    }
    if (k === b.k) return; b.k = k;
    b.mat.emissive.copy(b.mat.color); b.mat.emissiveIntensity = BT.glow * k;
  }
  // night: the rules' night, or null before one (nothing is broken: steady). t: seconds of the night
  function bootGlows(night, t) {
    for (const b of boots) {
      const j = night?.jobs.find((q) => q.code === b.code && q.fixedAt < 0);
      bootGlow(b, !j ? 1 : j.prog > 0 ? (Math.floor(t * BT.blink * 2) % 2 === 0 ? 1 : 0) : 0);
    }
  }
  // for tests: each lamp as it is now, and who else wears its material object
  function bootsNow() {
    return boots.map((b) => {
      if (!b.mat) return { code: b.code, body: b.name, mesh: b.meshName, shown: !!b.body?.visible, found: false };
      let root = b.body; while (root.parent) root = root.parent;
      const same = []; root.traverse((m) => { if (m.isMesh && m !== b.mesh && (Array.isArray(m.material) ? m.material : [m.material]).includes(b.mat)) same.push(m.name); });
      return { code: b.code, body: b.name, mesh: b.meshName, shown: b.body.visible, found: true, lit: b.k, glows: '#' + b.mat.emissive.getHexString(), strength: +b.mat.emissiveIntensity.toFixed(4), built: { glows: '#' + b.built.color.getHexString(), strength: b.built.k }, alsoWornBy: same };
    });
  }

  // every noise maker written again as it last stood (before a night: standing at home)
  function settle() {
    officeClock?.(0);
    tree?.show(null);
    sheetedTrolley?.show(null);
    mirror?.([], false);
    for (const door of coverDoors.values()) door.show(null);
    if (coat.d) slideCoat(0);          // R652: no slid coat before a night (above)
    fit();
    crateAs(false);
    moveParts(null, undefined);
    valve.show(wheel?.body && wheel.out, false, 0);
    climate.show(reset, dial, null);
    keypad.show(keys, null);
    for (const { panel, parts } of panels) panel.show(parts, null);
    amp.show(left.by.has('J9'), null, 0);
    tap.show(handle, null, 0);
    tellOff();
    bootGlows(null, 0);
    makers.forEach((v, i) => { if (v.was === '') { put(v, i, v.st ?? STANDING(v)); v.was = 'settled'; } });
    K.mesh.visible = makers.some((v) => v.box);
    swing(null, 0, []);
    domeGlow(0);                             // before a night: the dome shown, as built (in a night `show` sets it again in the same picture)
  }
  leaveTo(own);

  // s: the session; t: seconds of the night; escape: 0 to 1 through a winning door sequence, otherwise 0.
  // walkers: [{ id, x, z }], everybody who walks now (the player and the creatures that are awake): for the leaves of the fire doors. now: the game's own seconds, for their swing.
  // alpha: how far this picture is through the current body step, for the parts a fix moves (none: the count as it stands).
  // repair: the actual job still in the free glove, or null outside a VR grip.
  // A box is written again only when what it shows has changed.
  function show(s, t, escape = 0, walkers = [], now = undefined, alpha = undefined, repair = null) {
    if (coat.d) slideCoat(0);          // R652: the slid coat is back at rest before anything of this picture is drawn (above)
    const night = s.night, F = night.F, R = s.R;
    officeClock?.(s.minute ?? 0);
    const blink = (t * 2) % 1 < 0.5;
    switches.show(night, R, t, now);
    mirror?.(walkers, night.roomLitEff(R.rest));
    // lamps to the lit rooms nearest the player first
    // a lamp spot may have a strength of its own (stage.lamp.candelaOf, by the spot's code: mail 240); the others have stage.lamp.candela
    const b = body.state, lit = [];
    const coverTime = body.hideTime + (alpha ?? 0) * BODY_DT, interrupted = night.done && night.result?.reason === 'caught';
    tree?.show(b, coverTime, interrupted);
    sheetedTrolley?.show(b, coverTime, interrupted);
    // The guard's hiding timer stops at contact. The scene's catch
    // clock keeps running until the report, even when no hand is tracked.
    const light = lightHand();
    for (const door of coverDoors.values()) door.show(b, interrupted ? t - night.t : coverTime, interrupted, light);
    for (const r of map.rooms) if (night.roomLitEff(R[r.id])) for (const p of lampSpots[r.id]) lit.push([Math.hypot(p[0] - b.x, p[2] - b.z), p]);
    lit.sort((a, c) => a[0] - c[0]);
    pool.forEach((p, i) => { if (i < lit.length) { const q = lit[i][1]; p.position.set(q[0], q[1], q[2]); p.intensity = st.lamp.candelaOf?.[q[4]] ?? st.lamp.candela; } else if (p.intensity) { p.intensity = 0; p.position.set(0, -50, 0); } });
    for (const f of fittings) { const on = !!night.roomLitEff(R[f.room]); if (f.on !== on) { f.on = on; B.tint(f.k, on ? '#ffe9c4' : '#3a3835'); B.glow(f.k, on ? 1 : 0); } }
    const broken = new Set(night.jobs.filter((j) => j.fixedAt < 0).map((j) => j.code)), fixed = new Set(night.jobs.filter((j) => j.fixedAt >= 0).map((j) => j.code));
    for (const f of faults) { const col = broken.has(f.code) ? (blink ? '#ff2a1a' : '#400000') : fixed.has(f.code) ? '#30d060' : '#200000'; if (f.was !== col) { f.was = col; B.tint(f.tell, col); if (f.lens) B.tint(f.b, col); } }
    { const pulse = broken.has('J5') ? 0.55 + 0.45 * Math.sin(t * 6.3) : 0; beacon.intensity = 10 * pulse; domeGlow(pulse); }      // the dome glows in step with its light (R292)
    strobe.intensity = F.strobe && (t % 1.2) < 0.6 ? 90 : 0;         // the rules light the Armour hall for the same 0.6 s of every 1.2
    for (const r of map.rooms) water[r.id].visible = !!(F.water && F.water.includes(R[r.id]));
    hides.forEach((h, i) => {
      const open = night.hideOpen[i] === 1, inside = b.phase !== 'free' && b.hidden === i;
      if (h.open !== open || h.inside !== inside) {
        h.open = open; h.inside = inside; h.set(open, inside);
      }
    });
    fit();
    crateAs(!!night.C.find((c) => c.id === 'listener')?.awake);
    moveParts(s, now, alpha, night.done ? null : repair);
    valve.show(wheel?.body && wheel.out, broken.has('J4') && !night.done, now ?? t);
    climate.show(reset, dial, night.jobs.find(j => j.code === 'J3'));
    const keyJob = night.jobs.find(j => j.code === 'J6');
    keypad.show(keys, keyJob, b.focus?.keypad, !night.done && night.P.fixing === keyJob?.idx);
    for (const { code, panel, parts } of panels) panel.show(parts, night.jobs.find(j => j.code === code));
    const pa = night.jobs.find(j => j.code === 'J9');
    amp.show(left.by.has('J9'), pa, pa ? s.work(pa, alpha) : 0, paFault.was);
    const tapJob = night.jobs.find(j => j.code === 'J12');
    tap.show(handle, tapJob, now ?? t, b.focus?.tapStep);
    // Fade the small work light on the game's clock, not wall time. The
    // shutoff, green plate, room lights and what hunters see don't wait.
    const sub = alpha === undefined ? 0 : (Math.max(0, b.steps - 1) % BODY_PER_RULE + alpha) * BODY_DT;
    const last = !night.done && !broken.size
      ? night.jobs.find(j => fadeAfterFix.has(j.code) && j.fixedAt >= 0 && t - j.fixedAt < 1.5) : null;
    const fade = last ? 1 - THREE.MathUtils.smoothstep(t - last.fixedAt + sub, RULES_DT, 1.5) : 0;
    tellGlows(night, broken, blink, b, last?.code, fade);
    bootGlows(night, t);
    let wrote = false;
    body.makers.forEach((m, i) => {
      // a thing that was knocked and did not shatter lies fallen where it stood (R69): on its side and askew. It is a picture only: it
      // stops no body and no rule reads it. (The rules mark a knocked thing in nmDone; a thing that goes off by itself does not fall.)
      const v = makers[i], home = !m.moved, y = home && !m.support ? v.base : m.y, inHand = b.holding === i, knocked = (m.kind === 'clang' || m.kind === 'clatter') && night.nmDone[i] > 0, fallen = home && !m.broken && knocked;
      const fall = fallen && v.as === 'copy' && v.copy.lie ? fallOf(s, v.code, t, now, alpha) : fallen && v.as === 'copy' && v.copy.over ? fallOf(s, v.code, t, now, alpha, v.copy.over.secs, v.copy.over.push) : 1;      // R641: the leaning shield on its way over, a picture at a time; 1 for every other thing and state
      // A load can come to rest exactly where the hand let go. A
      // landing or a fresh knock still changes its animation there.
      const air = !!v.handled && m.air;
      const motion = v.handled ? ` ${+home} ${+air} ${night.nmDone[i]}` : '';
      const was = `${v.as} ${m.broken ? 1 : 0} ${inHand ? 1 : 0} ${fallen ? 1 : 0} ${knocked ? 1 : 0} ${m.x} ${y} ${m.z}${fall < 1 ? ` ${fall}` : ''}${motion}`;
      if (inHand) {
        const up = v.as === 'copy' ? v.copy.half : v.half, now = `${i} ${v.as}`;
        held.position.set(m.x, y + up, m.z);
        if (heldWas !== now) { heldWas = now; if (ownLoad(v)) H.place(0, 0, 0, 0, { shown: false }); else { H.size[0] = v.size; H.tint(0, v.color); H.place(0, 0, 0, 0); } }
      }
      if (v.was === was) return; v.was = was; wrote = true;
      put(v, i, { broken: !!m.broken, inHand, fallen, knocked, home, air, x: m.x, y, z: m.z }, fall);
    });
    if (wrote) K.mesh.visible = makers.some((v) => v.box);
    const seconds = (b.steps + (alpha ?? 0)) * BODY_DT;
    drinks?.scatter(seconds);
    glasses?.show(seconds);
    tray?.show(seconds);
    tins?.show(seconds);
    toolTrolley?.show(alpha);
    cleaningCart?.show(alpha, seconds);
    stackedChairs?.show(alpha);
    staffChair?.show(alpha);
    pottery?.show(b.steps + (alpha ?? 0));
    gallery?.show(alpha);
    storage?.show(alpha);
    dock?.show(alpha, seconds);
    dripBucket?.show(alpha, seconds);
    looseGrate?.show(alpha);
    chair?.show(alpha);
    guideRack?.show(alpha);
    restrooms?.show(alpha);
    const load = makers[b.holding];
    carried = ownLoad(load) ? load : null;
    const led = !F.nocam && (t % 2) < 1.6;
    for (const c of cams) if (c.on !== led) { c.on = led; c.put(led); }
    held.visible = b.holding >= 0;
    swing(night, now, walkers);
    // The last pooled room lamp doubles as sunlight at the end of a
    // successful shift only. Regular room assignment resumes at the title.
    const spill = entrance(escape);
    if (spill && pool.length) {
      const light = pool.at(-1);
      light.position.set(doors.x + 0.36, 1.36, doors.z - 0.23);
      light.intensity = 8 * spill;
    }
  }
  // how noise maker i is drawn now, in a word: 'standing', 'fallen', 'broken', 'in the hand' or 'where it landed' (for tests)
  // on(i): how high it stands at home, and how high its pieces lie there once broken (metres; for tests)
  // leaveTo(taken): see above. owned(): the codes of the things the night leaves to the rooms now, and the rooms whose fittings it does (for tests)
  // as(i): 'copy', 'carrier', 'tray', 'tins', 'sprays', 'stack', 'bucket', 'tools', 'chair', 'guides', 'bin', 'body', 'shape', 'room' or 'box'. before(): the things as they stand before a night
  // crate(): the Listener's crate: { room, shape, body, shut }: shut true or false as the night has it now, null where the page
  // does not hold both of its shapes and the room's piece stands as built (for tests)
  // grips(): R300, the parts of the faults that the fix moves, as posed in this picture: [{ code (the fault), body (its name),
  // kind, back (does it go back to `from` by itself: a button, a key), at: [x, y, z] (where the hand takes it, in the world),
  // value (degrees or metres), progress (0 at `from` to 1 at `to`), lo, hi (R369: the part's share of the fault's count, each
  // 0 to 1 of the fix's seconds, as the record's `move` gives them through movesOf), inTurn (the fault is broken and its count
  // is in this part's share now, whether or not a hand is at the work: at most one part of a fault at a time) }].
  // The same objects from one picture to the next, written again each picture; only parts whose body the page holds.
  // hand(): null, or where 'held thing' is and the code of the copy it carries (null: it is the box itself) (for tests)
  // leaves(): the leaves of the fire doors as drawn now: [{ code, shown, x, z (the plane of the shut leaves), hinges: [x west, x east], push, degrees: [west, east] }] (for tests)
  // covers() (R396, for tests): the covering of each hiding spot that has one of the night's own, as the mesh has it now:
  // [{ code, cover, pieces: how many boxes it is made of, drawn: where each of them is drawn now ([x, y, z]; none on a shut night) }]
  const coversNow = () => body.hides.flatMap((h, i) => (h.cover ? [{ code: h.code, cover: h.cover, pieces: hides[i].worn.length, drawn: hides[i].worn.map((p) => B.drawnAt(p.k)).filter(Boolean) }] : []));
  return { group, show, before: settle, tree, chair, guideRack, restrooms, toolTrolley, cleaningCart, stackedChairs, staffChair, pottery, gallery, storage, dock, deliveryVan, dripBucket, looseGrate,
    sheetedTrolley, coverDoors, physicalCover, slideCoat, covers: coversNow, doors, dome: domeNow, glass: glassNow, grips, boots: bootsNow, tellLight: tellNow, crate: () => ({ room: CRATE[0], shape: CRATE[1], body: crate.body, shut: crate.shut }), leaves: () => leaves.map((d) => ({ code: d.code, shown: d.shown, x: d.x, z: d.z, hinges: d.hinge, push: d.push, degrees: d.angle.map((a) => (a === null ? null : +(a / RAD).toFixed(2))) })), drawn: (i) => makers[i].drawn, as: (i) => makers[i].as, pieces: (i) => makers[i].pieces ?? null, hand: () => (held.visible ? { at: held.position.toArray(), carries: carried?.code ?? null } : null), on: (i) => ({ stands: makers[i].base, shards: makers[i].low }), boxes: { all: B.mesh, makers: K.mesh },
    poseAmp: amp.pose,
    cameras: () => cams.map((c) => (left.by.has(c.code)
      ? { code: c.code, on: c.on, as: c.flat ? 'a flat mark on the room\'s own camera' : 'the room shows it itself', at: c.flat ? c.flat.tell.map((v) => +v.toFixed(3)) : null, size: c.flat ? MARK.camera : null }
      : { code: c.code, on: c.on, as: 'the night\'s light under its box', at: [c.x, +(c.y - (CAMBOX[1] + LIGHT[1]) / 2).toFixed(3), c.z], size: LIGHT })),
    leaveTo, owned: () => ({ things: [...left.by.keys()], fittings: { ...left.fittings } }) };
}
