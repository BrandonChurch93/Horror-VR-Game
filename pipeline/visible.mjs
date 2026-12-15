// What can be seen from where: a small table for the Play settings, so that a room (and each heavy thing in it) that is
// behind walls from where the eye stands is not drawn at all, in the picture or in the flashlight's shadow pass.
//
//   node pipeline/visible.mjs            writes src/world/visible.json
//
// From: data/map.json (rooms, doors, windows, furniture), data/sight.u8 (600 x 400 cells of 0.1 m, 1 where a wall or
// a tall thing stops sight; doors and arches are open in it), data/props.json and data/statues.json (what stands where).
// Nothing random, no clock: the same inputs give the same file, byte for byte.
//
// The floor plan is enough: every wall in the building reaches its ceiling. What stops the eye here:
//   - the cells of data/sight.u8, but furniture is taken out again unless it reaches its room's ceiling (the Great
//     Hall's piers do; a 3 m partition under a 6 m ceiling does not), because a tall thing is seen over a low one;
//   - a window in a wall between rooms is open to the eye (it stops a creature's sight in the rules, not a picture).
// Units, one bit each: every room, and every placed prop or cast by its own footprint.
// A thing the night shows, leaves out and moves has no unit and goes with the room it is in (request R286), but for the
// places named in PLACES (request R350, ruled Dec 15): the bodies of the night that stand at such a place, each of which
// only ever moves a finger's breadth on its own spot (a key that is pressed 2 mm, and stands pressed for as long as the
// night says), share one unit, `place:<code>`, by their footprints together. A footprint reaches RES (0.1 m) past the
// body's box on every side, so the unit holds for a body that stands within SLACK (0.05 m, half of that) of where it
// was placed and is not turned. MEASURED before it: the four keys of the reset panel J6, 16 mm each on the Armour hall's
// west wall, were drawn from every cell that sees any part of the Armour hall, at one call each in the view and one in
// the flashlight's shadow map: 12 of the 200 calls of a frame for two eyes at the worst place of the probe.
// A body at such a place that is not where it was placed goes with its room again (src/world/visible.js).
// An eye cell is 0.5 m. Rays go out from its four corners (a lattice of points 0.5 m apart), every 0.25 degrees, in steps of
// 0.05 m, and every unit whose ground a ray crosses before it is stopped is seen. A cell then takes what its eight
// neighbours see as well, so an eye anywhere in a cell, a hand's reach from it, or a head leant over, is covered.
// A doorway's own ground (the opening in the wall's thickness, nothing round it) counts as both rooms it joins: each
// room's file holds its own half of the opening's faces, so a ray that enters the opening may end on either half.
// Until Dec 12 the doorway's ground was 0.3 m wider on every side, as a safety margin. MEASURED then at the 23 measure
// points: the margin alone put a room in the list at five of them (the corridor from `court-west`, by 13 ray steps
// on the Great Hall's floor beside D11; the hall from `court-nw`; Paintings from `armour`; the Plant room from
// `workshop`; the Armour hall from `line-court`), and a walk forty times finer from the same cells (every 0.05 m,
// every 0.02 degrees) reached none of those rooms and no room that the table without the margin leaves out.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), process.env.VISIBLE_ROOT ?? '..');
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const M = read('data/map.json'), PROPS = read('data/props.json'), STATUES = read('data/statues.json');
const NX = 600, NZ = 400, RES = 0.1, CELL = 0.5, CX = M.W / CELL, CZ = M.H / CELL;
const LATTICE = 0.5, DEGREES = 0.25, STEP = 0.05, DOOR_MARGIN = 0, GROUND = 0.5;
const SLACK = 0.05;      // metres a body at a place of PLACES may stand from where it was placed and keep the place's unit
const PLACES = ['J6'];   // places of the night whose bodies share a unit of their own (see above); the order is the order of their bits
const block = new Uint8Array(fs.readFileSync(path.join(ROOT, 'data/sight.u8')));
if (block.length !== NX * NZ) throw new Error('data/sight.u8 is not 600 x 400');
const cells = (x0, z0, x1, z1, fn) => {
  for (let j = Math.max(0, Math.floor(z0 / RES + 1e-6)); j < Math.min(NZ, Math.ceil(z1 / RES - 1e-6)); j++)
    for (let i = Math.max(0, Math.floor(x0 / RES + 1e-6)); i < Math.min(NX, Math.ceil(x1 / RES - 1e-6)); i++) fn(j * NX + i, (i + 0.5) * RES, (j + 0.5) * RES);
};
const RID = Object.fromEntries(M.rooms.map((r) => [r.id, r]));
const inRoom = (r, x, z, by = 0) => r.rects.some(([x0, z0, x1, z1]) => x >= x0 + by && x < x1 - by && z >= z0 + by && z < z1 - by);

// furniture lower than its room's ceiling does not stop the eye (only inside the room, never its walls)
let cleared = 0;
for (const f of M.furn) {
  const r = RID[f.room];
  if (!r || f.h >= r.ceil) continue;
  const box = f.shape === 'circle' ? [f.cx - f.r, f.cy - f.r, f.cx + f.r, f.cy + f.r] : [f.x0, f.y0, f.x1, f.y1];
  cells(box[0] - RES, box[1] - RES, box[2] + RES, box[3] + RES, (k, x, z) => { if (block[k] && inRoom(r, x, z, M.wall / 2)) { block[k] = 0; cleared++; } });
}
// a window between two rooms is open to the eye
let opened = 0;
for (const w of M.wallmarks) {
  if (w.kind !== 'window' && w.kind !== 'firedoor') continue;
  const inside = w.x0 > 0 && w.x1 < M.W && w.y0 > 0 && w.y1 < M.H;
  if (!inside) continue;
  cells(Math.min(w.x0, w.x1) - M.wall, Math.min(w.y0, w.y1) - M.wall, Math.max(w.x0, w.x1) + M.wall, Math.max(w.y0, w.y1) + M.wall, (k, x, z) => {
    const along = w.x0 === w.x1 ? z > Math.min(w.y0, w.y1) && z < Math.max(w.y0, w.y1) : x > Math.min(w.x0, w.x1) && x < Math.max(w.x0, w.x1);
    if (along && block[k]) { block[k] = 0; opened++; }
  });
}

// the units
const units = M.rooms.map((r) => ({ name: 'room:' + r.id, room: r.id }));
const bodies = [], places = PLACES.map((code) => ({ name: 'place:' + code, code, room: null, spots: [] }));
for (const [id, p] of Object.entries({ ...PROPS, ...STATUES }).sort(([a], [b]) => (a < b ? -1 : 1))) {
  for (const at of p.place) {
    const [[bx0, , bz0], [bx1, , bz1]] = p.box;
    const body = { name: `${id}@${at.code}`, room: at.room, x: at.x, z: at.z, r: Math.hypot(Math.max(-bx0, bx1), Math.max(-bz0, bz1)) + RES };
    if (!p.night) { bodies.push(body); continue; }
    // a thing the night shows, leaves out and moves (request R286): it goes with the room it is in, but at a place of PLACES.
    // A kind drawn as copies (src/world/copies.js) is no body of the scene's group `props` and never has a unit.
    const place = p.copies ? null : places.find((q) => q.code === at.code);
    if (!place) continue;
    if (place.room && place.room !== at.room) throw new Error(`the place ${at.code} has bodies in two rooms (${place.room}, ${at.room})`);
    place.room = at.room; place.spots.push(body);
  }
}
for (const q of places) if (!q.spots.length) throw new Error(`no body of the night stands at the place ${q.code} (PLACES)`);
units.push(...bodies, ...places);   // the places last: every unit before them keeps its bit
const WORDS = Math.ceil(units.length / 32);
if (WORDS !== 1) throw new Error(`more than 32 units (${units.length}): the table and src/world/visible.js hold one word a cell`);
const bit = Object.fromEntries(units.map((u, i) => [u.name, (1 << i) >>> 0]));

// what the ground of each small cell belongs to
const mask = new Uint32Array(NX * NZ);
for (const r of M.rooms) for (const [x0, z0, x1, z1] of r.rects) cells(x0, z0, x1, z1, (k, x, z) => { if (!block[k]) mask[k] |= bit['room:' + r.id]; });
for (const d of M.doors) {
  const half = d.w / 2 + DOOR_MARGIN, deep = M.wall / 2 + DOOR_MARGIN;
  const box = d.wall === 'h' ? [d.x - half, d.y - deep, d.x + half, d.y + deep] : [d.x - deep, d.y - half, d.x + deep, d.y + half];
  cells(...box, (k) => { mask[k] |= bit['room:' + d.a] | bit['room:' + d.b]; });
}
const stamp = (b, name) => cells(b.x - b.r, b.z - b.r, b.x + b.r, b.z + b.r, (k, x, z) => { if (Math.hypot(x - b.x, z - b.z) <= b.r + RES) mask[k] |= bit[name]; });
for (const b of bodies) stamp(b, b.name);
for (const q of places) for (const b of q.spots) stamp(b, q.name);

// rays from the lattice
const LX = Math.round(M.W / LATTICE) + 1, LZ = Math.round(M.H / LATTICE) + 1, RAYS = Math.round(360 / DEGREES);
const dirs = new Float64Array(RAYS * 2);
for (let a = 0; a < RAYS; a++) { dirs[a * 2] = Math.cos(a * DEGREES * Math.PI / 180) * STEP / RES; dirs[a * 2 + 1] = Math.sin(a * DEGREES * Math.PI / 180) * STEP / RES; }
const from = new Uint32Array(LX * LZ), has = new Uint8Array(LX * LZ);
for (let lz = 0; lz < LZ; lz++) for (let lx = 0; lx < LX; lx++) {
  // a lattice point on an edge of the plan is moved a twentieth of a metre in, so that it stands in a cell
  const px = Math.min(Math.max(lx * LATTICE, 0.05), M.W - 0.05) / RES, pz = Math.min(Math.max(lz * LATTICE, 0.05), M.H - 0.05) / RES;
  if (block[Math.floor(pz) * NX + Math.floor(px)]) continue;
  let seen = mask[Math.floor(pz) * NX + Math.floor(px)];
  for (let a = 0; a < RAYS; a++) {
    const dx = dirs[a * 2], dz = dirs[a * 2 + 1];
    let x = px, z = pz;
    for (;;) {
      x += dx; z += dz;
      if (x < 0 || z < 0 || x >= NX || z >= NZ) break;
      const k = Math.floor(z) * NX + Math.floor(x);
      seen |= mask[k];
      if (block[k]) break;
    }
  }
  from[lz * LX + lx] = seen >>> 0; has[lz * LX + lx] = 1;
}
// eye cells: the lattice points on and in each cell, then the eight neighbours
const ALL = units.length === 32 ? 0xffffffff : ((1 << units.length) >>> 0) - 1;
const own = new Uint32Array(CX * CZ), any = new Uint8Array(CX * CZ), table = new Uint32Array(CX * CZ);
const per = Math.round(CELL / LATTICE);
for (let cz = 0; cz < CZ; cz++) for (let cx = 0; cx < CX; cx++) {
  for (let j = 0; j <= per; j++) for (let i = 0; i <= per; i++) { const l = (cz * per + j) * LX + cx * per + i; if (has[l]) { own[cz * CX + cx] |= from[l]; any[cz * CX + cx] = 1; } }
}
for (let cz = 0; cz < CZ; cz++) for (let cx = 0; cx < CX; cx++) {
  let v = 0, n = 0;
  for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const x = cx + i, z = cz + j; if (x >= 0 && z >= 0 && x < CX && z < CZ && any[z * CX + x]) { v |= own[z * CX + x]; n++; } }
  table[cz * CX + cx] = n ? v >>> 0 : ALL;   // no standing point in or beside the cell: everything is drawn
}

// what ground each eye-sized cell stands on or beside: the rooms within GROUND metres of it. A small thing that is not in
// the list of units (a switch on a wall, a lamp's fitting, a hiding spot's frame) is left out only when none of the rooms
// its box stands on or beside is seen; a thing on a wall between two rooms so belongs to both.
const ROOMS = ((1 << M.rooms.length) >>> 0) - 1;
if (M.rooms.length > 16) throw new Error('more than 16 rooms: `ground` holds 16 bits a cell');
const ground = new Uint16Array(CX * CZ);
for (let cz = 0; cz < CZ; cz++) for (let cx = 0; cx < CX; cx++) {
  let v = 0;
  cells(cx * CELL - GROUND, cz * CELL - GROUND, (cx + 1) * CELL + GROUND, (cz + 1) * CELL + GROUND, (k) => { v |= mask[k] & ROOMS; });
  ground[cz * CX + cx] = v;
}
const bytes = Buffer.from(table.buffer, table.byteOffset, table.byteLength);   // little-endian words, row by row from z = 0
const countOf = (v) => { let c = 0; for (let i = 0; i < units.length; i++) if (v & (1 << i)) c++; return c; };
const roomOf = (x, z) => M.rooms.find((r) => inRoom(r, x, z))?.id;
const hidden = {};   // for each room: the share of its eye cells from which each heavy unit is not seen
for (let cz = 0; cz < CZ; cz++) for (let cx = 0; cx < CX; cx++) {
  const r = roomOf((cx + 0.5) * CELL, (cz + 0.5) * CELL); if (!r) continue;
  const h = hidden[r] ??= { cells: 0, court: 0, bodies: 0 };
  h.cells++; if (!(table[cz * CX + cx] & bit['room:sculpture'])) h.court++;
  h.bodies += bodies.filter((b) => table[cz * CX + cx] & bit[b.name]).length;
}
const out = {
  what: 'What can be seen from where, for the Play settings (src/world/visible.js): for each cell of the floor plan (`cell` metres), one bit for each unit that can be seen from it.',
  cell: CELL, nx: CX, nz: CZ,
  units: units.map((u) => u.name),
  // the bodies of the night that share the unit `place:<code>` while each stands where it was placed
  places: Object.fromEntries(places.map((q) => [q.code, q.spots.map((b) => b.name)])),
  slack: SLACK,
  // each room's ceiling height: a part of a room that rises above it (a roof lantern, the sky over a skylight) can be seen
  // over walls from a room with a higher glass roof, and no floor plan says so: it is never left out
  ceil: Object.fromEntries(M.rooms.map((r) => [r.id, r.ceil])),
  table: bytes.toString('base64'),
  // 16 bits a cell, little-endian, row by row from z = 0: the rooms within `made.ground` metres of the cell
  ground: Buffer.from(ground.buffer, ground.byteOffset, ground.byteLength).toString('base64'),
  made: {
    lattice: LATTICE, degrees: DEGREES, step: STEP, doorMargin: DOOR_MARGIN, ground: GROUND,
    furnitureCellsOpened: cleared, windowCellsOpened: opened,
    meanUnitsSeen: +(Array.from(table).reduce((s, v) => s + countOf(v), 0) / table.length).toFixed(2),
    // for each place of PLACES: the eye cells that see it, and those that see its room (the cells it was drawn from before)
    places: Object.fromEntries(places.map((q) => [q.code, { room: q.room, cellsSeenFrom: Array.from(table).filter((v) => v & bit[q.name]).length, cellsRoomSeenFrom: Array.from(table).filter((v) => v & bit['room:' + q.room]).length }])),
    rooms: Object.fromEntries(Object.entries(hidden).map(([r, h]) => [r, { cells: h.cells, courtNotSeenFrom: h.court, bodiesSeenMean: +(h.bodies / h.cells).toFixed(2) }])),
  },
  recipe: { tool: 'Node ' + process.versions.node.split('.')[0], command: 'node pipeline/visible.mjs', inputs: ['pipeline/visible.mjs', 'data/map.json', 'data/sight.u8', 'data/props.json', 'data/statues.json'] },
};
const file = process.env.VISIBLE_OUT ?? 'src/world/visible.json';
fs.writeFileSync(path.join(ROOT, file), JSON.stringify(out, null, 1) + '\n');
console.log(JSON.stringify({ file, bytes: fs.statSync(path.join(ROOT, file)).size, units: units.length, ...out.made }, null, 1));
