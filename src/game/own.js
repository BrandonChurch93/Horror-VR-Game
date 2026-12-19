// What a room draws of the night's things (R283, ruled Dec 14): a finished room may build the shape of a thing the night draws as
// a box (a switch plate, a ceiling fitting, a camera body, the body of a fault, a noise maker that never moves) and say so in its
// record, in `own_things` beside `own_furniture`. The night then leaves its own box out and keeps only what changes in a night:
// the tell-tale, as a small flat mark at the point the record names. Until a room lists a thing, the night's box stays.
//
// A line of `own_things` (data/rooms.json, written from the room's own record):
//   { "code": "J2", "tell": [x, up, z], "face": [dx, dz] }
//     code: the map's code of a fault (J1 to J12) or a camera (C1 to C9); or `<room> switch <n>`, the n-th switch of that room in
//           the map's order (the map gives switches no code). The thing has to be the map's in that room.
//     tell: where the tell-tale goes, in map metres as the record's lamps are written: x east, up from the floor, z south (the
//           map's y). For a switch the small light on the plate, for a fault its red light, for a camera its red light.
//     face: the way the wall faces there, out into the room, along x and z (for a camera: the way its lens looks). Any length.
//   { "code": "J5" }
//     a fault, a camera or a switch by its code alone, with neither `tell` nor `face`: the room shows the state of the thing itself
//     (the dome of the roller door alarm, which the night lights). The night leaves its box out and draws no tell-tale for it.
//     tools/ownthings.mjs names every such line, so that none is left without a tell-tale by mistake.
//   { "code": "J1", "tell": [x, up, z], "face": [dx, dz], "move": [ { "body": "breaker_lever", "kind": "turn", "axis": "x", "from": 100, "to": 0, "grip": [x, y, z] } ] }
//     a fault whose room built the parts that the fix moves (R300, mail 250 of Dec 14). Each part is a body of the night's
//     (data/props.json, placed at the fault's code: `breaker_lever@J1`), in the order they are worked.
//       kind: `turn`  degrees about `axis` through the part's origin; `slide`  metres along `axis`. Both follow the work on the
//             fault: at `from` while the fault is on and nothing is done yet, at `to` when it is fixed and while it is not on.
//             The form has these two kinds and no other (ruled in mail 303 of Dec 14): a button that is pressed is a slide.
//       axis: "x", "y" or "z", of the part's own space (the body as built and placed). grip: where the hand takes the part, in the
//             part's own space with the part at `from`; it moves with the part.
//       share: how much of the work this part takes (any positive number; left out: all parts alike). Parts are moved in order.
//       back: true or false, whether the part goes back to `from` by itself when nothing presses it (mail of the lead of
//             12:22 AM, Dec 15: a key of a panel was shown pressed home with no fault on). Left out: true for a slide (a
//             button, a key: out while no fault is on, in as far as its share of the work has come while the hand is at the
//             work, out again when the hand is off, when its share is over and when the fault is fixed) and false for a turn
//             (a lever: it stays where the work has brought it, and is at `to` while no fault is on).
//   { "code": "J11", ..., "boot": { "body": "recorder_lamp", "mesh": "recorder_lamp__lens__signyellow" } }
//     a fault whose room built a small lamp that says how the fault stands (R331, mail 333 of Dec 14). The body is a body of the
//     night's, placed at the fault's code (`recorder_lamp@J11`); `mesh` names the mesh in it whose glow the night sets: dark
//     while the fault is on, blinking once the work on it has begun, steady when it is done and while it is not on.
//     The night shows the parts and poses them, leaves its box out and keeps the tell-tale (or none, by the code alone), and tells
//     where each grip is in the world (things.grips(), src/game/things.js).
//   { "code": "J1", "tell": [x, up, z], "face": [dx, dz], ..., "light": [x, up, z] }
//     a fault that has a small light of its own while it is broken (R356, mail 385 of Dec 15: the faults named in
//     config/rules.json stage.tellLight.codes; the breaker lever of the Plant room could not be found in the dark). Left out,
//     the light stands stage.tellLight.out before the mark (`tell`), out into the room along `face`. `light` is for a room that
//     wants it elsewhere, so that it falls on the part the hand takes: where it stands, in map metres as `tell` is written.
//     On the line of a fault that is not named there it is kept and not used. A `light` that is not three numbers is refused
//     with its line; on the line of a switch or a camera it is refused, on a hiding spot's or a noise maker's it is not read.
//   { "code": "J7", "tell": [x, up, z], "face": [dx, dz], ..., "lens": [x, up, z] }
//     a fault that has a second, smaller mark (R453, lead mail 957e of Dec 19: the open door of the case of Antiquities stood
//     before the tell-tale; the lens is on the stile the door hangs on, so that the leaf cannot stand before both). `lens` is
//     where it goes, in map metres as `tell` is written. It is on the same wall as the tell-tale and faces as `face` says, has
//     the tell-tale's colour in every state (blinking red while the fault is on, green when it is fixed), glows as it does and
//     throws no light. Its size is the night's (src/game/things.js, MARK.lens). The tell-tale stays where it is. A `lens` that
//     is not three numbers, that is on a line with no `tell` and `face`, or that does not stand in the plane of the tell-tale's
//     wall (LENS_OFF) is refused with its line; on the line of a switch or a camera it is refused, on a hiding spot's or a
//     noise maker's it is not read.
//   { "code": "H7", "grip": [x, up, z] }
//     a hiding spot whose room built what the hand takes at its edge (R353, R359: mail 392 of Dec 15). `grip` is where the hand
//     takes it, in map metres as `tell` is written: x east, up from the floor, z south. The night keeps it as written in what
//     it gives for the code (ownThings().by) and does nothing else with it: the headset's hands read it. Left out: no place.
//     A `grip` that is not three numbers is refused with its line. On a line that is not a hiding spot's it is not read.
//   { "code": "N11" }
//     a noise maker that never moves (the two lures and the two that go off by themselves): the night's box is left out, no more.
//   { "code": "N13" }
//     a noise maker that is knocked or taken in the hand, where the room shapes the piece it is (ruled Dec 14, mails 215 and 219).
//     One the hand cannot take (the stacked chairs): the night draws nothing of its own for it while it is at home, standing or
//     knocked. One the hand can take from (the cleaning cart, whose spray bottles the map names): the room's piece carries nothing,
//     and the night keeps its small box on it as the thing to take; knocked, the box stays where it stands and is not laid on its
//     side beside the room's standing piece. In the hand and where it lands the thing is the night's, as always, and so is the flat
//     patch of a broken thing. (The fallen shape of a piece is a body the night shows by name; that is not this file's.)
//   { "code": "H9" }
//     a hiding spot whose piece the room shapes. Nothing changes: the green mark of the way in and the boards of a shut night stay
//     the night's (the case of R161; R169 is not built).
//   { "code": "fittings", "under": 0.12 }
//     the room has a ceiling fitting at every lamp spot of the night in it (data/lampspots.json). under: how far under the ceiling
//     the fitting's lower face is, in metres. The night keeps the lit face: a thin strip under it that glows while the room is lit.
// Not taken, and the box stays: a door (the leaves are copies, turned by the night), a code the map does not have or has in
// another room, a line without the numbers it needs. tools/ownthings.mjs checks the record of every room for these.

// The night's lamp spots, worked out once (tools/ownthings.mjs --write) and kept in data/lampspots.json for the game and for the
// room builders: a grid over each rectangle of each room, one lamp for about every `span` metres each way. The lamp hangs half a
// metre under the ceiling and no higher than 5 m; its fitting is at the ceiling, or 0.45 m above a lamp that hangs lower.
export function lampSpots(map, span) {
  const spots = [];
  for (const r of map.rooms) {
    let n = 0;
    for (const [x0, z0, x1, z1] of r.rects) {
      const nx = Math.max(1, Math.round((x1 - x0) / span)), nz = Math.max(1, Math.round((z1 - z0) / span));
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        const lamp = Math.min(r.ceil - 0.5, 5);
        spots.push({ code: `${r.id} fitting ${++n}`, room: r.id, x: x0 + (x1 - x0) * (i + 0.5) / nx, z: z0 + (z1 - z0) * (j + 0.5) / nz, lamp, fitting: Math.min(r.ceil - 0.05, lamp + 0.45), ceil: r.ceil });
      }
    }
  }
  return spots;
}

// Every thing of the night a room's record may name, by its code: { code, kind, room, at: [x, up, z], name }.
// switchAt: how high a switch is (config/rules.json, stage.switchAt).
export function codesOf(map, switchAt) {
  const out = [], n = {};
  for (const s of map.switches) { n[s.room] = (n[s.room] ?? 0) + 1; out.push({ code: `${s.room} switch ${n[s.room]}`, kind: 'switch', room: s.room, at: [s.x, switchAt, s.y], name: 'Light switch' }); }
  for (const j of map.jobs) out.push({ code: j.code, kind: 'fault', room: j.room, at: [j.wx ?? j.x, 1.25, j.wy ?? j.y], name: j.what });
  for (const c of map.cams) out.push({ code: c.code, kind: 'camera', room: c.room, at: [c.x, c.h, c.y], name: 'Camera: ' + c.name });
  for (const q of map.noise) out.push({ code: q.code, kind: q.kind === 'lure' || q.kind === 'auto' ? 'still noise maker' : 'noise maker', room: q.room, at: [q.x, null, q.y], name: q.name });
  for (const h of map.hides) out.push({ code: h.code, kind: 'hide', room: h.room ?? null, at: [h.x, null, h.y], name: h.name });
  for (const d of map.doors) out.push({ code: d.code, kind: 'door', room: null, at: [d.x, null, d.y], name: 'Door' });
  return out;
}

const WHY = {
  door: 'a door leaf is a copy the night turns, not a piece of the room',
};
const PLAIN = new Set(['still noise maker', 'noise maker', 'hide']);       // named by the code alone: no tell-tale to place
const three = (v) => Array.isArray(v) && v.length === 3 && v.every((x) => Number.isFinite(x));
const LENS_OFF = 1e-6;        // metres: how far a `lens` may stand off the plane of its tell-tale's wall (R453); a number of this check, not of the kit
const KINDS = new Set(['turn', 'slide']), AXES = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] };

// The parts of a fault that move (the field `move` of a line): null when the line has none, a string that says what is wrong, or
// [{ name (the body, `breaker_lever@J1`), kind, axis: [x, y, z], from, to, grip: [x, y, z], lo, hi }]: lo to hi is the part of
// the work, 0 to 1, in which this part moves.
// The lamp of a fault that the night lights (the field `boot` of a line, R331): null when the line has none, a string that says
// what is wrong, or { name (the body, `recorder_lamp@J11`), mesh (the name of the mesh in it whose glow is set) }.
export function bootOf(code, boot) {
  if (boot === undefined) return null;
  if (!boot || typeof boot !== 'object' || Array.isArray(boot)) return '`boot` is not { body, mesh }';
  if (typeof boot.body !== 'string' || !boot.body) return '`boot` has no body';
  if (typeof boot.mesh !== 'string' || !boot.mesh) return '`boot` has no mesh: the name of the mesh in the body whose glow the night sets';
  return { name: `${boot.body}@${code}`, mesh: boot.mesh };
}

export function movesOf(code, move) {
  if (move === undefined) return null;
  if (!Array.isArray(move) || !move.length) return '`move` is not a list of parts';
  const parts = [];
  for (const m of move) {
    if (typeof m?.body !== 'string' || !m.body) return '`move`: a part has no body';
    if (!KINDS.has(m.kind)) return `\`move\`: the part ${m.body} has no kind (turn or slide; a button that is pressed is a slide)`;
    if (!AXES[m.axis]) return `\`move\`: the part ${m.body} has no axis (x, y or z)`;
    if (!Number.isFinite(m.from) || !Number.isFinite(m.to)) return `\`move\`: the part ${m.body} has no \`from\` and \`to\``;
    if (!three(m.grip)) return `\`move\`: the part ${m.body} has no \`grip\`: [x, y, z] in the part's own space`;
    if (m.share !== undefined && !(Number.isFinite(m.share) && m.share > 0)) return `\`move\`: the share of the part ${m.body} is not a positive number`;
    if (m.back !== undefined && typeof m.back !== 'boolean') return `\`move\`: \`back\` of the part ${m.body} is not true or false`;
    parts.push({ name: `${m.body}@${code}`, kind: m.kind, axis: AXES[m.axis].slice(), from: m.from, to: m.to, grip: m.grip.slice(), back: m.back ?? m.kind === 'slide', share: m.share ?? 1 });
  }
  const sum = parts.reduce((a, p) => a + p.share, 0); let at = 0;
  for (const p of parts) { p.lo = at / sum; at += p.share; p.hi = at / sum; delete p.share; }
  return parts;
}

// rooms: the contents of data/rooms.json. loaded: the ids of the rooms this page draws as finished rooms.
// Gives { by: code -> line, for the things the night leaves to the room on this page; fittings: room -> under;
//         waiting: the lines of rooms this page has not loaded (the night's box stays); refused: [{ room, code, why }] }.
export function ownThings(rooms, loaded, map, switchAt) {
  const known = new Map(codesOf(map, switchAt).map((c) => [c.code, c])), by = new Map(), fittings = {}, waiting = [], refused = [];
  for (const [room, rec] of Object.entries(rooms ?? {})) {
    for (const line of rec?.own_things ?? []) {
      const code = line?.code, no = (why) => refused.push({ room, code: code ?? null, why });
      if (typeof code !== 'string') { no('the line has no code'); continue; }
      let take = null;
      if (code === 'fittings') {
        if (!(Number.isFinite(line.under) && line.under >= 0)) { no('`under` is missing: how far under the ceiling the lower face of the fitting is, in metres'); continue; }
        take = () => { fittings[room] = line.under; };
      } else {
        const k = known.get(code);
        if (!k) { no('the map has no thing with this code'); continue; }
        if (WHY[k.kind]) { no(WHY[k.kind]); continue; }
        if (k.room !== room) { no(`the map has it in the room ${k.room}`); continue; }
        if (by.has(code) || waiting.some((w) => w.code === code)) { no('listed twice'); continue; }
        if (PLAIN.has(k.kind)) {
          // R359 (mail 392 of Dec 15, for R353 and the VR builder's R302): the place for the hand at a hiding spot, kept as the room wrote it
          let grip = null;
          if (k.kind === 'hide' && line.grip !== undefined) { if (!three(line.grip)) { no('`grip` is not three numbers: [x, up, z], where the hand takes the hiding spot, in map metres'); continue; } grip = line.grip.slice(); }
          take = () => by.set(code, { code, kind: k.kind, ...(grip ? { grip } : {}) });
        }
        else {
          // the parts the fix moves (R300): a fault's only
          const move = movesOf(code, line.move);
          if (typeof move === 'string') { no(move); continue; }
          if (move && k.kind !== 'fault') { no('`move` is for a fault'); continue; }
          // the lamp the night lights by the state of the fault (R331): a fault's only
          const boot = bootOf(code, line.boot);
          if (typeof boot === 'string') { no(boot); continue; }
          if (boot && k.kind !== 'fault') { no('`boot` is for a fault'); continue; }
          // where the small light of the fault stands (R356), when the room wants it elsewhere than before its mark: a fault's only
          if (line.light !== undefined && k.kind !== 'fault') { no('`light` is for a fault'); continue; }
          if (line.light !== undefined && !three(line.light)) { no('`light` is not three numbers: [x, up, z], where the small light of the fault stands, in map metres'); continue; }
          // the second, smaller mark of a fault (R453): a fault's only, three numbers, with a tell-tale, on the tell-tale's wall
          if (line.lens !== undefined && k.kind !== 'fault') { no('`lens` is for a fault'); continue; }
          if (line.lens !== undefined && !three(line.lens)) { no('`lens` is not three numbers: [x, up, z], where the second mark of the fault goes, in map metres'); continue; }
          if (line.lens !== undefined && line.tell === undefined && line.face === undefined) { no('`lens` goes with `tell` and `face`: a fault named by its code alone has no tell-tale to stand beside'); continue; }
          const more = { ...(move ? { move } : {}), ...(boot ? { boot } : {}), ...(line.light ? { light: line.light.slice() } : {}), ...(line.lens ? { lens: line.lens.slice() } : {}) };
          // by the code alone: the room shows the state of the thing itself (the dome of J5); the night draws no box and no tell-tale
          if (line.tell === undefined && line.face === undefined) { take = () => by.set(code, { code, kind: k.kind, tell: null, face: null, ...more }); if (loaded.includes(room)) take(); else waiting.push({ room, code }); continue; }
          if (!three(line.tell)) { no('`tell` is missing: [x, up, z], where the tell-tale goes'); continue; }
          const f = line.face, len = Array.isArray(f) && f.length === 2 && f.every((x) => Number.isFinite(x)) ? Math.hypot(f[0], f[1]) : 0;
          if (!(len > 0)) { no('`face` is missing: [dx, dz], the way the wall faces there'); continue; }
          if (line.lens !== undefined && !(Math.abs(((line.lens[0] - line.tell[0]) * f[0] + (line.lens[2] - line.tell[2]) * f[1]) / len) <= LENS_OFF)) { no('`lens` does not stand on the wall of the tell-tale: it is off the plane through `tell` that `face` looks out of'); continue; }
          take = () => by.set(code, { code, kind: k.kind, tell: line.tell.slice(), face: [f[0] / len, f[1] / len], ...more });
        }
      }
      if (loaded.includes(room)) take(); else waiting.push({ room, code });
    }
  }
  return { by, fittings, waiting, refused };
}
