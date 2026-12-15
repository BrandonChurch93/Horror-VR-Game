// node tools/leafangle.mjs        The leaves of the fire doors that do not lie flat (config/rules.json, stage.leaf.stands: D2 west, both
//                                 of D12): is there an open angle at which a leaf stands clear of the walked line? (mail 237 of Dec 14,
//                                 ruling 2). A measure in Node, no browser, nothing drawn: the rules have no leaf.
// For each such leaf and each angle from 90 to 180 in steps of 5 (0 is shut, 180 flat against the wall):
//   freeCellsInside   how many cells of data/free.u8 (the floor the middle of a walker can stand on, 0.1 m) have their middle inside
//                     the leaf's outline (data/props.json: the box of the kind `leaf`, turned on its hinge line)
//   nearest           the built thing nearest the leaf in plan: a piece of the map's furniture (data/map.json, furn) or a red leaf
//                     of the corridor's own fire doors (the map's wallmarks of the kind firedoor, where src/world/greybox.js draws
//                     them: fireLeaf, 0.15 to 0.21 m off the wall's middle line), and how far the leaf is from it (m; 0: it touches)
//   inFrontOfIt       true when part of the leaf stands in front of that thing along the wall
// A leaf stands clear at an angle when no free cell is inside it and it touches nothing (ruled Dec 14, mail 245: a leaf that stands
// in front of a red leaf with a gap, touching nothing, stands free; "over" in mail 215 meant lying on or in the other leaf).
// Record: out/leafangle.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const rules = read('config/rules.json'), map = read('data/map.json'), nav = read('data/nav.json'), props = read('data/props.json');
const free = fs.readFileSync(path.join(ROOT, 'data/free.u8'));
const isFree = (i, j) => i >= 0 && j >= 0 && i < nav.NX && j < nav.NY && free[j * nav.NX + i] === 1;
const kind = props.leaf, WIDE = kind.box[1][0] - kind.box[0][0], HALF = Math.max(Math.abs(kind.box[0][2]), Math.abs(kind.box[1][2]));
// Where a red leaf lies along the wall at z: the same rule and the same two numbers as fireLeaf in src/world/greybox.js and fire_leaf in
// pipeline/blender/room.py (neither can be loaded here: greybox.js needs the browser's way of reading a JSON file).
const FIRE_LEAF = 1.4, FIRE_CLEAR = 0.2;
function fireLeaf(M, w, z) {
  const hit = (a, b) => M.doors.some((d) => d.wall === 'h' && d.y === z && a < d.x + d.w / 2 + FIRE_CLEAR && b > d.x - d.w / 2 - FIRE_CLEAR);
  return hit(w.x0, w.x0 + FIRE_LEAF) && !hit(w.x0 - FIRE_LEAF, w.x0) ? [w.x0 - FIRE_LEAF, w.x0] : [w.x0, w.x0 + FIRE_LEAF];
}
const RED = [0.15, 0.21];            // a red leaf of the corridor's own fire doors, off the wall's middle line (src/world/greybox.js)

// the built things in plan: [{ name, x0, x1, z0, z1 }]
const things = map.furn.filter((f) => f.shape === 'rect').map((f) => ({ name: f.id, x0: f.x0, x1: f.x1, z0: f.y0, z1: f.y1 }));
for (const w of map.wallmarks) if (w.kind === 'firedoor') {
  const [n0, n1] = fireLeaf(map, w, w.y0), [s0, s1] = fireLeaf(map, w, w.y1);
  things.push({ name: `red leaf at x ${w.x0}, north wall`, x0: n0, x1: n1, z0: w.y0 + RED[0], z1: w.y0 + RED[1] });
  things.push({ name: `red leaf at x ${w.x0}, south wall`, x0: s0, x1: s1, z0: w.y1 - RED[1], z1: w.y1 - RED[0] });
}

const out = { leaf: { wide: WIDE, halfThick: HALF }, stands: rules.stage.leaf.stands, leaves: [] };
for (const [code, stands] of Object.entries(rules.stage.leaf.stands)) {
  const door = map.doors.find((d) => d.code === code), places = kind.place.filter((p) => p.code === code);
  stands.forEach((deg0, n) => {
    if (deg0 === 180) return;
    const p = places[n], sx = p.x < door.x ? 1 : -1, sz = p.z >= door.y ? 1 : -1;        // shut it points to the middle of the opening; it opens to the side its hinge line is on
    const L = { leaf: `${code} ${n === 0 ? 'west' : 'east'}`, hinge: [p.x, p.z], standsAt: deg0, angles: [] };
    for (let deg = 90; deg <= 180; deg += 5) {
      const a = deg * Math.PI / 180, ux = sx * Math.cos(a), uz = sz * Math.sin(a);
      const inside = (x, z) => { const dx = x - p.x, dz = z - p.z, s = dx * ux + dz * uz, t = -dx * uz + dz * ux; return s >= 0 && s <= WIDE && Math.abs(t) <= HALF; };
      let cells = 0;
      for (let i = Math.floor((p.x - 1) / nav.res); i <= (p.x + 1) / nav.res; i++) for (let j = Math.floor((p.z - 1) / nav.res); j <= (p.z + 1) / nav.res; j++) if (isFree(i, j) && inside((i + 0.5) * nav.res, (j + 0.5) * nav.res)) cells++;
      let best = null;
      for (const T of things) {
        let least = Infinity, over = false;
        for (let s = 0; s <= WIDE + 1e-9; s += WIDE / 54) for (const t of [-HALF, 0, HALF]) {
          const x = p.x + s * ux - t * uz, z = p.z + s * uz + t * ux;
          least = Math.min(least, Math.hypot(Math.max(T.x0 - x, 0, x - T.x1), Math.max(T.z0 - z, 0, z - T.z1)));
          if (x > T.x0 && x < T.x1 && Math.abs(z - (T.z0 + T.z1) / 2) < 1) over = true;
        }
        if (!best || least < best.metres) best = { name: T.name, metres: +least.toFixed(3), over };
      }
      L.angles.push({ degrees: deg, freeCellsInside: cells, nearest: best.name, metres: best.metres, inFrontOfIt: best.over, clear: cells === 0 && best.metres > 0 });
    }
    L.clearAt = L.angles.filter((q) => q.clear).map((q) => q.degrees);
    L.clearOfTheFloorAt = L.angles.filter((q) => q.freeCellsInside === 0).map((q) => q.degrees);
    L.touchesNothingAt = L.angles.filter((q) => q.metres > 0).map((q) => q.degrees);
    L.standsClearNow = L.clearAt.includes(deg0);
    out.leaves.push(L);
  });
}
fs.mkdirSync(path.join(ROOT, 'out'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'out/leafangle.json'), JSON.stringify(out, null, 1));
for (const L of out.leaves) {
  console.log(`${L.leaf}, hinge ${L.hinge.join(', ')}, stands at ${L.standsAt}`);
  for (const q of L.angles) console.log(`  ${String(q.degrees).padStart(3)}: free cells inside ${String(q.freeCellsInside).padStart(2)}; ${q.metres.toFixed(3)} m from ${q.nearest}${q.inFrontOfIt ? ', in front of it' : ''}${q.clear ? '  CLEAR' : ''}`);
  console.log(`  clear of the walked floor at: ${L.clearOfTheFloorAt.join(', ') || 'no angle'}; touching nothing at: ${L.touchesNothingAt.join(', ') || 'no angle'}; both at: ${L.clearAt.join(', ') || 'no angle'}`);
}
const now = out.leaves.filter((L) => L.standsClearNow), not = out.leaves.filter((L) => !L.standsClearNow);
console.log(`LEAF ANGLE: ${out.leaves.length} leaves that do not lie flat; ${now.length} stand clear at the angle they stand at${now.length ? ' (' + now.map((L) => `${L.leaf} at ${L.standsAt}`).join(', ') + ')' : ''}; not clear: ${not.map((L) => `${L.leaf} at ${L.standsAt}${L.clearAt.length ? '' : ', no angle clears it'}`).join('; ') || 'none'}. Record: out/leafangle.json.`);
