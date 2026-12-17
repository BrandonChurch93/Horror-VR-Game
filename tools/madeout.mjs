// node tools/madeout.mjs [--tier desktop|quest] [--who statue,lamp,listener] [--only staff,storage] [--far 5] [--dist] [--tag name]
// node tools/madeout.mjs --hides H19,H22|all [--tier ...] [--who ...] [--at 6,3] [--tag name]      from inside hiding spots instead
// node tools/madeout.mjs ... --set stage.hide.dim=0,stage.hide.band.2=76      with numbers of config/rules.json set for the measure (test only)
// node tools/madeout.mjs ... --hold      every picture of a place is taken with the night held at a rules step (R199), so a row is
//   the same from run to run; the steps are 40, 48, 56, ... in the order the places are measured. With --hides the night is held
//   once the player is in a spot with the flashlight off, at the first step of 40, 80, 120, ... still ahead, and let go to get out
// R135: can a creature's stand-in of the night be made out with the flashlight off, room by room? In a night, each creature
// is stood (window.__game.stand, for tests only) on the floor of a room, the player is stood `far` metres from it, facing it,
// with the flashlight off, and the picture with it is held against the picture with it left out.
//   The checker's line (tools/play-dock.mjs): the two pictures differ in 12 squares of 4 by 4 pixels or more by more than 12 of
//   255 (Rec. 709 brightness), and those squares differ by 16 or more in the mean.
//   A second number beside the line (ruled Dec 14, 1:38 AM MT; the line itself is not changed): `strongest12`, the mean of the
//   12 squares that differ most, with `twelfth`, how much the twelfth of them differs; `sixteenOrMore`, how many squares
//   differ by 16 or more. The second answer made of them (`madeOutSecond`): 12 squares or more over 12, as the line, and the
//   strongest 12 at 16 or more in the mean. `atTheLine`: the mean within 0.2 of 16 or the squares within 1 of 12.
//   At the line, each answer by its own numbers (ruled Dec 14, 2:58 AM MT): `atTheLineSecond`, the strongest 12 within 0.2 of 16
//   or the squares within 1 of 12. `countsForStep8`: at least one of the two answers is yes and clear of its own line.
//   dust: how many squares differ by as much between two pictures without it; 12 or more and the place is not counted.
//   Its own surface and what is behind it: the squares it covers are found from the same pair with the flashlight on (where it
//   always shows); over those squares, flashlight off, the mean brightness with it (its figure) and without it (behind it).
// The places: in every room of the map, the free floor nearest the middle of the room with `far` metres of clear floor to stand
// off along the room's long side (then its short side); and the four places of room builder C's try of Dec 12 (the Staff room
// and Storage, at 5 m and in the night light's pool). It is a measure, not a pass or fail: it prints one line a place and a
// creature and writes out/madeout-<tier>.json, with the pictures in out/work/madeout/ (not committed).
// --hides: each named hiding spot is gone into with the real keys, the flashlight off, in a night in which it is open, and the
// creature is stood 6 m and then 3 m from the spot along the line the view inside looks down (the way in, or the map's `look`),
// or the nearest line to it, in steps of 5 degrees to either side up to 40, on which the floor is free there and the line from
// the way in is clear; where no such place is, the same places in the same order with a clear line from the way in by the rules'
// own sight (data/sight.u8) instead, and the row says so (`placedBy`); facing the spot. Its squares are there the ones that differ by more than 2 of 255 (`there`: how many);
// most of those are the picture's own noise, so no brightness of the figure or of what is behind it is given from inside a spot.
// --place x,z with --hides: the creature is stood at that one place instead (given by hand; the row says so).
// Where the rule's place is off the middle, the place as far off on the other side is asked and measured too (`otherSide` in
// the row); the cell is the side the rule takes first.
// --only H8,H9 with --hides and --hold: the other spots of the list are gone into, held at their step and left again without a
//   picture, so the spots named are held at the same step as in the whole sequence and the run is short. The file says which
//   spots were passed so (`passedWithoutPictures`); a row is taken as of the whole sequence's instant only where a run of both
//   kinds on one build gave the same figures (out/hides-held.md says where that was measured).
// --empty with --hides and --hold: no stand-in is stood and nothing is measured. One picture is taken from inside each spot at
//   its step, with no creature in it, and the row gives its SHA-256 (`emptyPicture`), to hold against the picture without the
//   creature of a kept row of the same seed and step (every measured row gives the same hash of its own). The same file byte
//   for byte is the same picture pixel for pixel: the room and its light did not change what is seen from the spot.
// --lit on|off (R398, lead mail 521 of Dec 16, 2026): before a place or a spot is measured the player is put on the game's own
//   standing place for the first light switch of its room, facing it; with `on` E lights the room there (read back from the
//   night's state), with `off` nothing is pressed, so that the two runs walk the same way and differ in the room's light alone.
//   Each row says which (`roomLight`), and what the night itself said of the room at the row's own measure
//   (`roomLitAtTheMeasure`, `roomLightAsAsked`). A room without a switch, or in the other state at the measure, is measured as
//   it is, the row says so and answers nothing (its answers are put aside as `measuredAnyway`), and the run ends with exit 1.
//   Anything but on or off ends the run before it starts; so does a --set that is not path=number. A run with --lit or --set
//   is a trial: its record is out/madeout-...-<tag>-<tier>.json (--tag, else `trial-lit-on`, `trial-set`, ...), never the
//   record of an ordinary run.
// Record: out/madeout-hides-<tier>.json.
// node tools/madeout.mjs --leaves all|D3,D12 [--standing D12] [--tier ...] [--who ...] [--at 3,6] [--hold] [--tag name] [--eyeoff 0.3]
//   behind the leaves of the fire doors of the Service corridor (ruled Dec 14, mail 208): can a stand-in be made out through a
//   shut glazed leaf? For each door named the pair is shut for the measure (config/rules.json's stage.leaf.stands set to 0 for
//   that door, as --set does: a test's number; the fire panel fault is not on, and its only other effect is on the rules), the
//   eye is stood in the corridor on the door's middle line, 3 m in front of the plane the shut leaves lie in or, where the floor
//   ends sooner (the corridor is 2.7 m wide), as far in front as the floor is free (`eyeMetresInFront`), and each stand-in is
//   stood 3 m and then 6 m behind the leaves in the room: on the middle line, or on the nearest line to it in steps of 5 degrees
//   to either side up to 40 where the floor is free with room to stand and the line from the eye is clear over free floor, then
//   by the rules' sight (`placedBy`); failing both, on the middle line as far behind as the floor is free if that is at least
//   half of what was asked (`metresBehind` says how far); failing that the cell is kept as not taken, with the reason.
//   --standing: the doors named are measured once more with their leaves standing as config/rules.json has them (D12: both
//   square to the wall), from the corridor and from the room, each with the same rule.
//   --eyeoff m: the eye is stood m metres east of the door's middle line (west below nought); the stand-in stays where the
//   middle line put it (ruled Dec 14, mail 245: what the two meeting stiles of a shut pair cover is hidden as behind any solid thing).
//   Record: out/madeout-leaves-<tier>.json. Each row says the angle the leaves were drawn at (`degrees`).
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { serve, launch, openGame, args, ROOT } from './lib/harness.mjs';
import { playing } from './lib/play.mjs';
import { litOption, setOption, asAsked, roomLit } from './roomlight.mjs';

const a = args({ tier: 'desktop', who: 'statue,lamp,listener', only: '', far: 5, tag: '', hides: '', at: '6,3', set: '', hold: false, place: '', only: '', empty: false, leaves: '', standing: '', eyeoff: 0, lit: '' });
const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
// Lead mail 612 of Dec 16, 2026: a --lit that is not on or off and a --set that is not `path=number` end the run before it
// starts; a run with --lit or --set is a trial and its record has a path of its own (--tag, else made of the options), so that
// it never takes the place of the record of an ordinary run.
// What the two options mean is in tools/roomlight.mjs (checked there in Node: `node tools/roomlight.mjs`).
let sets = [];
try { litOption(a.lit); sets = setOption(a.set); } catch (e) { console.log('MADE OUT not run: ' + e.message); process.exit(1); }
if ((a.lit !== '' || sets.length) && (a.tag === '' || a.tag === true)) a.tag = ['trial', a.lit !== '' ? 'lit-' + a.lit : '', sets.length ? 'set' : ''].filter(Boolean).join('-');
const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/map.json'), 'utf8')), nav = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/nav.json'), 'utf8'));
const free = fs.readFileSync(path.join(ROOT, 'data/free.u8'));
const isFree = (x, z) => { const i = Math.floor(x / nav.res), j = Math.floor(z / nav.res); return i >= 0 && j >= 0 && i < nav.NX && j < nav.NY && free[j * nav.NX + i] === 1; };
const clear = (x0, z0, x1, z1) => { const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 0.05); for (let k = 0; k <= n; k++) if (!isFree(x0 + (x1 - x0) * k / n, z0 + (z1 - z0) * k / n)) return false; return true; };
// the rules' own sight (data/sight.u8), the line as the rules draw it (src/sim/night.js, clearLine): what blocks sight, not what
// blocks feet. A sheeted figure or a low case stops the old line over free floor and not this one.
const sight = fs.readFileSync(path.join(ROOT, 'data/sight.u8'));
const seen = (x0, z0, x1, z1) => { const dx = x1 - x0, dz = z1 - z0, n = Math.max(2, Math.ceil(Math.hypot(dx, dz) / 0.1)); for (let i = 1; i < n; i++) { const t = i / n, ix = (x0 + dx * t) / nav.res | 0, iz = (z0 + dz * t) / nav.res | 0; if (sight[iz * nav.NX + ix]) return false; } return true; };
const roomAt = (x, z) => map.rooms.find((r) => r.rects.some(([x0, y0, x1, y1]) => x >= x0 && x <= x1 && z >= y0 && z <= y1))?.id ?? null;
const far = Number(a.far), dir = path.join(ROOT, 'out/work/madeout'); fs.mkdirSync(dir, { recursive: true });
const r2 = (v) => +v.toFixed(2);

// a place in each room: the creature on free floor near the middle, the eye `far` metres off on a clear line, both in the room
function placeIn(room) {
  const [x0, z0, x1, z1] = room.rects.reduce((b, r) => ((r[2] - r[0]) * (r[3] - r[1]) > (b[2] - b[0]) * (b[3] - b[1]) ? r : b)), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  const long = x1 - x0 >= z1 - z0 ? [[1, 0], [-1, 0], [0, 1], [0, -1]] : [[0, 1], [0, -1], [1, 0], [-1, 0]];
  let best = null;
  for (let i = Math.ceil(x0 / 0.5) * 0.5 + 0.5; i <= x1 - 0.5; i += 0.5) for (let j = Math.ceil(z0 / 0.5) * 0.5 + 0.5; j <= z1 - 0.5; j += 0.5) {
    if (!isFree(i, j) || !isFree(i + 0.3, j) || !isFree(i - 0.3, j) || !isFree(i, j + 0.3) || !isFree(i, j - 0.3)) continue;
    for (const [k, [dx, dz]] of long.entries()) {
      const ex = i + dx * far, ez = j + dz * far;
      if (roomAt(ex, ez) !== room.id || !clear(i, j, ex, ez)) continue;
      const cost = Math.hypot(i - cx, j - cz) + (k > 1 ? 100 : 0);
      if (!best || cost < best.cost) best = { cost, at: [r2(i), r2(j)], eye: [r2(ex), r2(ez)] };
    }
  }
  return best && { name: room.id, room: room.id, at: best.at, eye: best.eye };
}
const places = [
  ...map.rooms.map(placeIn).filter(Boolean),
  { name: 'staff, 5 m (room builder C)', room: 'staff', at: [48.3, 3.0], eye: [49.3, 8.4] },
  { name: 'staff, in the pool (room builder C)', room: 'staff', at: [48.6, 3.7], eye: [48.0, 8.6] },
  { name: 'storage, 5 m (room builder C)', room: 'storage', at: [18.1, 5.0], eye: [12.6, 5.0] },
  { name: 'storage, in the pool (room builder C)', room: 'storage', at: [14.3, 5.0], eye: [19.3, 5.0] },
].filter((p) => !a.only || String(a.only).split(',').some((o) => p.name.startsWith(o)));
const noPlace = map.rooms.filter((r) => !places.some((p) => p.room === r.id) && (!a.only || String(a.only).split(',').includes(r.id))).map((r) => r.id);

// the tip a record was made on, and whether the tree held changes not yet committed (the held-table ruling: each record names its build)
function madeOn() {
  try {
    const git = (c) => execSync('git ' + c, { cwd: ROOT, encoding: 'utf8' }).trim();
    return git('rev-parse --short HEAD') + (git('status --porcelain -- src config tools data public') ? ', with changes not yet committed' : '');
  } catch { return 'UNKNOWN: no git here'; }
}
// --leaves: the places behind the leaves of the fire doors. hung: the leaves as the page has them ([{ code, x, z }], z the plane the
// shut leaves lie in); stands: config/rules.json's stage.leaf.stands
function leafPlaces(hung, stands) {
  const list = (v) => (v === true || v === 'all' ? hung.map((d) => d.code) : String(v || '').split(',').filter(Boolean));
  const dists = String(a.at).split(',').map(Number).sort((p, q) => p - q), room = (x, z) => isFree(x, z) && isFree(x + 0.3, z) && isFree(x - 0.3, z) && isFree(x, z + 0.3) && isFree(x, z - 0.3);
  const out = [];
  const one = (d, how, from) => {
    // from: 1 or -1, the side of the plane the eye stands on (along z); the stand-in is stood on the other side
    let front = null;
    const stand = (x, z) => [-0.06, 0.06].every((p) => [-0.06, 0.06].every((q) => isFree(x + p, z + q)));      // the body's own width on the grid, and the rounding of the place
    for (let k = 30; k >= 12 && front === null; k--) if (stand(d.x, r2(d.z + from * k / 10))) front = k / 10;
    const eye = front === null ? null : [r2(d.x), r2(d.z + from * front)], eyeIn = eye && roomAt(eye[0], eye[1]), a0 = Math.atan2(-from, 0);
    for (const D of dists) {
      const base = { door: d.code, leaves: how, asked: D, eyeIn, eye, eyeMetresInFront: front };
      const name = `${d.code} ${how}, from ${eyeIn ?? 'no place'}, ${D} m behind`;
      if (!eye) { out.push({ name, ...base, notTaken: 'no free floor for the eye on the middle line of the door between 1.2 m and 3 m in front of the leaves' }); continue; }
      const scan = (line) => { for (let k = 0; k < 17; k++) {
        const off = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI / 36, x = d.x + Math.cos(a0 + off) * D, z = d.z + Math.sin(a0 + off) * D;
        if (room(x, z) && line(eye[0], eye[1], x, z)) return { at: [r2(x), r2(z)], metresBehind: D, degreesOff: Math.round(off * 180 / Math.PI) };
      } return null; };
      let place = scan(clear);
      if (!place) { place = scan(seen); if (place) place.placedBy = 'the rules\' sight from the eye: no place has a clear line over free floor'; }
      if (!place) for (let k = Math.round(D * 10) - 1; k >= D * 5 && !place; k--) { const z = d.z - from * k / 10; if (room(d.x, z) && seen(eye[0], eye[1], d.x, z) && !out.some((q) => q.door === d.code && q.leaves === how && q.eyeIn === eyeIn && q.metresBehind >= k / 10)) place = { at: [r2(d.x), r2(z)], metresBehind: k / 10, degreesOff: 0, placedBy: 'the middle line, as far behind as the floor is free: no place at the distance asked' }; }
      if (!place) { out.push({ name, ...base, notTaken: `no free floor with room to stand and a line from the eye ${D} m behind the leaves within 40 degrees of the middle line, nor on the middle line from ${D / 2} m` }); continue; }
      out.push({ name, room: roomAt(place.at[0], place.at[1]), ...base, ...place });
    }
  };
  for (const d of hung) {
    const corridor = roomAt(d.x, d.z + 1) === 'corridor' ? 1 : -1;
    if (list(a.leaves).includes(d.code)) one(d, 'shut', corridor);
    if (list(a.standing).includes(d.code)) { const how = 'standing at ' + stands[d.code].join(' and '); one(d, how, corridor); one(d, how, -corridor); }
  }
  // --eyeoff: the stand-in stays where the middle line put it; only the eye is moved, east (or, below nought, west) of the middle line
  const off = Number(a.eyeoff) || 0;
  if (off) for (const q of out) {
    q.name += `, the eye ${Math.abs(off)} m ${off > 0 ? 'east' : 'west'} of the middle line`; q.eyeMetresEastOfTheMiddleLine = off;
    if (q.notTaken) continue;
    q.eye = [r2(q.eye[0] + off), q.eye[1]];
    if (!isFree(q.eye[0], q.eye[1])) q.notTaken = `no free floor for the eye ${Math.abs(off)} m ${off > 0 ? 'east' : 'west'} of the middle line`;
  }
  return out;
}

// in the page: the three pairs of pictures of one place (PNG, base64) -> the measures
const measure = (page, pics, own = false) => page.evaluate(async ([pics, own]) => {
  const px = async (b64) => { const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0); const d = x.getImageData(0, 0, c.width, c.height);
    const W = c.width >> 2, H = c.height >> 2, v = new Float32Array(W * H);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let s = 0; for (let q = 0; q < 4; q++) for (let p = 0; p < 4; p++) { const i = ((y * 4 + q) * c.width + x * 4 + p) * 4; s += 0.2126 * d.data[i] + 0.7152 * d.data[i + 1] + 0.0722 * d.data[i + 2]; } v[y * W + x] = s / 16; }
    return v; };
  const [on, onOut, off, offOut, offOut2] = await Promise.all(pics.map(px)), r = (v, d = 2) => +v.toFixed(d);
  const line = (A, B) => { let n = 0, s = 0, darker = 0, n16 = 0; const all = new Float64Array(A.length);
    for (let i = 0; i < A.length; i++) { const d = A[i] - B[i]; all[i] = Math.abs(d); if (all[i] >= 16) n16++; if (Math.abs(d) > 12) { n++; s += Math.abs(d); if (d < 0) darker++; } }
    all.sort(); let t = 0; for (let k = 1; k <= 12; k++) t += all[all.length - k];
    return { squares: n, by: n ? r(s / n, 1) : 0, darker, strongest12: r(t / 12, 1), twelfth: r(all[all.length - 12], 1), sixteenOrMore: n16 }; };
  let n = 0, fig = 0, behind = 0, diff = 0;
  for (let i = 0; i < on.length; i++) if (own ? Math.abs(off[i] - offOut[i]) > 2 : Math.abs(on[i] - onOut[i]) > 12) { n++; fig += off[i]; behind += offOut[i]; diff += Math.abs(off[i] - offOut[i]); }
  const L = line(off, offOut);
  const dust = line(offOut, offOut2).squares;
  const lost = 'not measured: the picture without it changed by itself', near = Math.abs(L.squares - 12) <= 1, atTheLine = (L.squares > 0 && Math.abs(L.by - 16) <= 0.2) || near, atTheLineSecond = Math.abs(L.strongest12 - 16) <= 0.2 || near;
  const madeOut = L.squares >= 12 && L.by >= 16, madeOutSecond = L.squares >= 12 && L.strongest12 >= 16;
  return { ...L, madeOut: dust >= 12 ? lost : madeOut, madeOutSecond: dust >= 12 ? lost : madeOutSecond, ...(atTheLine ? { atTheLine } : {}), ...(atTheLineSecond ? { atTheLineSecond } : {}), ...(dust >= 12 ? {} : { countsForStep8: (madeOut && !atTheLine) || (madeOutSecond && !atTheLineSecond) }), dust, itsSquares: n, figure: n ? r(fig / n) : null, behind: n ? r(behind / n) : null, meanDifference: n ? r(diff / n) : null };
}, [pics.map((b) => b.toString('base64')), own]);

const ids = ['statue', 'lamp', 'listener'], who = String(a.who).split(',').map((w) => (w === 'lamplighter' ? 'lamp' : w));
const made = (rows, id) => rows.filter((r) => r.who === id && r.madeOut === true).length + ' of ' + rows.filter((r) => r.who === id && typeof r.madeOut === 'boolean').length;
const site = await serve({ dist: !!a.dist }), browser = await launch(), rows = [];
const size = { width: 960, height: 540 }, esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// --lit: the room's light, at the room's own switch, once a room and a page
const LIT = a.lit === 'on' || a.lit === 'off' ? a.lit : null;
const lighter = (P, G) => { const done = new Map(); return async (room) => {
  if (!LIT) return {};
  if (done.has(room)) return done.get(room);
  const sw = (await G(() => window.__game.things().switches)).find((q) => q.room === room);
  let out;
  if (!sw) out = { roomLight: 'the room has no switch' };
  else if (!(await G(([x, z, fx, fz]) => window.__game.put(x, z, fx, fz), [sw.node[0], sw.node[1], sw.x, sw.z]))) out = { roomLight: 'the player could not be put at the switch' };
  else {
    const at = (await P.within(() => /light on/.test(window.__game.screen().prompt ?? ''), null, 8)).ok;
    if (LIT === 'on' && at) await P.tap('KeyE');
    if (LIT === 'on') await P.within((room) => window.__game.night().lit.includes(room), room, 16);
    await P.pass(2);
    // read from the night itself, for on and for off alike (lead mail 612 of Dec 16, 2026)
    const lit = roomLit(await G(() => window.__game.night()?.lit ?? null), room);      // true, false, or null when the list could not be read (lead mail 691)
    out = { roomLight: !at ? `asked ${LIT}: no words for the switch at its standing place` : lit === (LIT === 'on') ? LIT : lit === null ? `asked ${LIT}, and the night's list of lit rooms could not be read` : `asked ${LIT}, and the night says the room is ${lit ? 'lit' : 'not lit'}`, atSwitch: sw.i + 1, wordsAtTheSwitch: at, litAtTheSwitch: lit };
  }
  done.set(room, out); return out;
}; };
// --lit: the room's light as it really is at a row's measure, read from the night (not from what was asked, nor from what the
// switch said earlier). A row whose room had no switch, or was in the other state at its measure, keeps its numbers and answers
// nothing: its answers are put aside (`measuredAnyway`) and the run ends with exit code 1.
let lightNotAsAsked = 0;
const litNow = async (G, room) => roomLit(await G(() => window.__game.night()?.lit ?? null), room);
const lightAsAsked = (row, sw) => {
  if (!LIT || !row) return row;
  row.roomLightAsAsked = asAsked({ asked: LIT, switchFound: sw.atSwitch !== undefined, stood: sw.atSwitch !== undefined, words: sw.wordsAtTheSwitch, atTheSwitch: sw.litAtTheSwitch, atTheMeasures: [row.roomLitAtTheMeasure] });
  if (!row.roomLightAsAsked) {
    lightNotAsAsked++; row.measuredAnyway = {};
    for (const k of ['madeOut', 'madeOutSecond', 'countsForStep8']) if (k in row) { row.measuredAnyway[k] = row[k]; row[k] = null; }
    row.notCounted = `the room's light was not as asked (${LIT}) at this row's measure`;
  }
  return row;
};
try {
  if (!a.hides) {
    const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed: 1, tier: a.tier }, size);
    const P = await playing(page), { G } = P, light = lighter(P, G);
    await P.click();
    if (!(await P.within(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2, null, 20)).ok) throw new Error('the night did not start');
    for (const [p, v] of sets) if (!(await G(([p, v]) => window.__game.set(p, v), [p, v]))) throw new Error('could not set ' + p);
    for (const id of ids) { await G((id) => window.__game.stand(id, 0, 0), id); await G((id) => window.__game.stand(id), id); }      // puts every wake off for the night
    // --hold: the night stands still at a rules step while the pictures of one flashlight setting are taken; it is let go to
    // switch the flashlight (a key the rules read) and held again at the next step of the list. Game time does not pass while it
    // is held, so the waits are counted in pictures drawn there.
    const drawn = (n) => page.evaluate((n) => new Promise((done) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : done()); f(); }), n);
    let holds = 0;
    const hold = async () => { if (!a.hold) return null; let n = 40 + 8 * holds++; const at = await G(() => window.__game.night().step); while (n <= at) n = 40 + 8 * holds++;
      await G((n) => window.__game.holdAt(n), n); await page.waitForFunction((n) => window.__game.night().step >= n, n, { timeout: 180000 }); return G(() => window.__game.night().step); };
    const letGo = async () => { if (a.hold) await G(() => window.__game.holdAt()); };
    const wait = (seconds) => (a.hold ? drawn(3) : P.pass(seconds));
    const shot = async (file) => { await wait(0.1); return page.screenshot({ path: file ? path.join(dir, file) : undefined, type: 'png', timeout: 180000 }); };
    const flashlight = async (want) => { if ((await G(() => window.__game.night().player.flashlight)) !== want) { await P.tap('KeyF'); await P.within((w) => window.__game.night().player.flashlight === w, want, 5); } };
    // --leaves: the places are asked of the page (where the leaves hang), and a pair is shut, or stood as the table has it, before its places
    const stands = a.leaves || a.standing ? JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8')).stage.leaf : null;
    const list = stands ? leafPlaces(await G(() => window.__game.things().leaves), stands.stands) : places;
    let hungAs = null;
    const hang = async (p) => {
      if (!p.door || hungAs === p.door + p.leaves) return;
      await letGo();
      for (const d of Object.keys(stands.stands)) for (const n of [0, 1]) { const v = d === p.door && p.leaves === 'shut' ? 0 : stands.stands[d][n]; if (!(await G(([q, v]) => window.__game.set(q, v), [`stage.leaf.stands.${d}.${n}`, v]))) throw new Error('could not set the leaves of ' + d); }
      await P.pass(stands.shut * 2 + 0.5); hungAs = p.door + p.leaves;
    };
    for (const p of list) for (const id of who) {
      const i = ids.indexOf(id), slug = `${a.tag ? a.tag + '-' : ''}${a.tier}-${p.name.replace(/[^a-z0-9]+/gi, '-').replace(/-$/, '')}-${id}`;
      if (p.notTaken) { const { name, ...q } = p; rows.push({ place: name, who: id, ...q }); console.log(JSON.stringify(rows.at(-1))); continue; }
      await hang(p);
      await letGo(); const roomLight = await light(p.room);
      await letGo(); await flashlight(true); const heldOn = await hold();
      const put = await G(([e, c]) => window.__game.put(e[0], e[1], c[0], c[1]), [p.eye, p.at]);
      const stood = await G(([id, c, e]) => window.__game.stand(id, c[0], c[1], e[0], e[1]), [id, p.at, p.eye]);
      if (!put || !stood) { rows.push({ place: p.name, who: id, error: `put ${put}, stood ${stood}` }); console.log(JSON.stringify(rows.at(-1))); await G((id) => window.__game.stand(id), id); continue; }
      const pics = [];
      await wait(0.3); pics.push(await shot(null)); await G((i) => window.__game.leaveOut(i, true), i); pics.push(await shot(null)); await G((i) => window.__game.leaveOut(i, false), i);
      await letGo(); await flashlight(false); const heldOff = await hold(); if (a.hold) await G(([e, c]) => window.__game.put(e[0], e[1], c[0], c[1]), [p.eye, p.at]);
      await wait(0.3); pics.push(await shot(`${slug}.png`)); await G((i) => window.__game.leaveOut(i, true), i); pics.push(await shot(`${slug}-left-out.png`)); pics.push(await shot(null)); await G((i) => window.__game.leaveOut(i, false), i);
      const leaf = p.door ? { door: p.door, leaves: p.leaves, degrees: (await G((c) => window.__game.things().leaves.find((d) => d.code === c), p.door)).degrees, eyeIn: p.eyeIn, eyeMetresInFront: p.eyeMetresInFront, asked: p.asked, metresBehind: p.metresBehind, degreesOff: p.degreesOff, ...(p.eyeMetresEastOfTheMiddleLine ? { eyeMetresEastOfTheMiddleLine: p.eyeMetresEastOfTheMiddleLine } : {}), ...(p.placedBy ? { placedBy: p.placedBy } : {}) } : {};
      const m = await measure(page, pics), row = { place: p.name, who: id, ...leaf, at: p.at, eye: p.eye, metres: r2(Math.hypot(p.at[0] - p.eye[0], p.at[1] - p.eye[1])), ...(a.hold ? { heldAt: [heldOn, heldOff] } : {}), ...roomLight, ...(LIT ? { roomLitAtTheMeasure: await litNow(G, p.room) } : {}), ...m };
      lightAsAsked(row, roomLight); rows.push(row); console.log(JSON.stringify(row));
      await G((id) => window.__game.stand(id), id);
    }
    await letGo();
    if (errors.length) console.log(JSON.stringify({ pageErrors: errors.slice(0, 5) }));
    if (stands) {
      const nt = rows.filter((r) => r.notTaken).length, for8 = (id) => rows.filter((r) => r.who === id && r.countsForStep8 === true).length + ' of ' + rows.filter((r) => r.who === id && typeof r.countsForStep8 === 'boolean').length;
      console.log(`MADE OUT behind the leaves of the fire doors, flashlight off, ${a.tier}${a.hold ? ', the night held' : ''}: ` + who.map((id) => `${id} ${made(rows, id)} by the line, ${for8(id)} for step 8`).join(', ') + `; not taken: ${nt} of ${rows.length} cells`);
      fs.writeFileSync(path.join(ROOT, `out/madeout-leaves-${a.tag ? a.tag + '-' : ''}${a.tier}.json`), JSON.stringify({ tier: a.tier, sets, held: !!a.hold, leaves: String(a.leaves), standing: String(a.standing), madeOn: madeOn(), command: 'node tools/madeout.mjs ' + process.argv.slice(2).join(' '), leaf: Object.fromEntries(Object.entries(stands).filter(([k]) => k !== '_note')), checkersLine: 'squares >= 12 and by >= 16', secondReading: 'squares >= 12 and strongest12 >= 16', forStep8: '(madeOut and not atTheLine) or (madeOutSecond and not atTheLineSecond)', rows }, null, 1) + '\n');
    } else {
    console.log(`MADE OUT with the flashlight off, ${a.tier}, ${far} m${a.hold ? ', the night held' : ''}: ` + who.map((id) => `${id} ${made(rows, id)}`).join(', ') + (noPlace.length ? `; no place found in: ${noPlace.join(', ')}` : ''));
    fs.writeFileSync(path.join(ROOT, `out/madeout-${a.tag ? a.tag + '-' : ''}${a.tier}.json`), JSON.stringify({ tier: a.tier, sets, far, held: !!a.hold, checkersLine: 'squares >= 12 and by >= 16', secondReading: 'squares >= 12 and strongest12 >= 16', noPlace, rows }, null, 1) + '\n');
    }
  } else {
    const codes = map.hides.map((h) => h.code), want = a.hides === 'all' || a.hides === true ? codes : String(a.hides).split(','), dists = String(a.at).split(',').map(Number);
    // nights that between them have every wanted spot open (which spots are shut is the first thing a seed decides)
    const { createSim } = await import('../src/sim/night.js'), { loadWorld } = await import('./lib/world-node.mjs');
    const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'config/rules.json'), 'utf8')), cfg = structuredClone(rules); delete cfg._from;
    const sim = createSim(loadWorld(path.join(ROOT, 'data'), { losTable: false, keep: 200 })), left = new Set(want), plan = [];
    const given = typeof a.place === 'string' && a.place ? a.place.split(',').map(Number) : null;
    const only = typeof a.only === 'string' && a.only ? new Set(a.only.split(',')) : null, passed = [];
    if (only && !a.hold) throw new Error('--only needs --hold: without it a spot has no step of its own');
    if (a.empty && !a.hold) throw new Error('--empty needs --hold: without it the picture is of no step');
    for (let s = 1; s < 5000 && left.size; s++) {
      const o = Array.from(sim.openNight(cfg, null, s, {}).hideOpen), got = [...left].filter((c) => o[codes.indexOf(c)]);
      if (got.length >= Math.min(left.size, 4) || (s > 200 && got.length)) { plan.push({ seed: s, spots: got }); for (const c of got) left.delete(c); }
    }
    for (const { seed, spots } of plan) {
      const { page, errors } = await openGame(browser, site.url, { mode: 'live', seed, tier: a.tier }, size);
      const P = await playing(page), { G } = P, until = async (fn, arg, seconds = 20) => (await P.within(fn, arg, seconds)).ok, light = lighter(P, G);
      await P.click();
      if (!(await until(() => window.__game.screen().phase === 'night' && window.__game.night().step > 2))) throw new Error('the night did not start');
      for (const [p, v] of sets) if (!(await G(([p, v]) => window.__game.set(p, v), [p, v]))) throw new Error('could not set ' + p);
      for (const id of ids) { await G((id) => window.__game.stand(id, 0, 0), id); await G((id) => window.__game.stand(id), id); }
      const things = await G(() => window.__game.things());
      // --hold: once the player is in a spot with the flashlight off, the night stands still at a rules step while the pictures of
      // that spot are taken (R199), and is let go to get out and into the next. The steps are a list, 40 apart (ten seconds of the
      // night), and a spot takes the first of them still ahead: getting out of one spot and into the next takes less than that, so
      // a spot is held at the same step in every run and a cell at the bar reads the same. Each row says the step (`heldAt`).
      const drawn = (n) => page.evaluate((n) => new Promise((done) => { const f = () => (n-- > 0 ? requestAnimationFrame(f) : done()); f(); }), n);
      const hold = async () => { if (!a.hold) return null; const at = await G(() => window.__game.night().step), n = Math.ceil((at + 3) / 40) * 40;
        await G((n) => window.__game.holdAt(n), n); await page.waitForFunction((n) => window.__game.night().step >= n, n, { timeout: 180000 }); return G(() => window.__game.night().step); };
      const letGo = async () => { if (a.hold) await G(() => window.__game.holdAt()); };
      const wait = (seconds) => (a.hold ? drawn(3) : P.pass(seconds));
      const shot = async (file) => { await wait(0.1); return page.screenshot({ path: file ? path.join(dir, file) : undefined, type: 'png', timeout: 180000 }); };
      for (const code of spots) {
        const h = things.hides.find((q) => q.code === code), m = map.hides.find((q) => q.code === code);
        const around = [h.node, ...[0.7, 1.0, 0.45].flatMap((r) => Array.from({ length: 12 }, (_, k) => [h.x + Math.cos(k * Math.PI / 6) * r, h.z + Math.sin(k * Math.PI / 6) * r]))];
        const roomLight = await light(roomAt(h.spot[0], h.spot[1]));
        let at = false;
        for (const p of around) {
          if (!(await G(([p, h]) => window.__game.put(p[0], p[1], h.x, h.z), [p, h]))) continue;
          if (await until((w) => new RegExp(w).test(window.__game.screen().prompt), '^E: hide in here \\(' + esc(h.name), 0.5)) { at = true; break; }
        }
        if (at) { if (await G(() => window.__game.night().player.flashlight)) await P.tap('KeyF'); await P.tap('KeyE'); at = await until((c) => window.__game.night().player.hidden === c, code, 15); await P.pass(0.5); }
        if (!at || (await G(() => window.__game.night().player.flashlight))) { for (const id of who) { rows.push({ hide: code, name: h.name, who: id, error: 'not hidden with the flashlight off' }); console.log(JSON.stringify(rows.at(-1))); } continue; }
        const a0 = Math.atan2(h.look[1] - h.spot[1], h.look[0] - h.spot[0]), heldAt = await hold();
        if (only && !only.has(code)) {
          passed.push({ hide: code, seed, heldAt }); console.log(JSON.stringify({ hide: code, passedWithoutPictures: true, heldAt }));
          await letGo(); await P.tap('KeyE'); await until(() => { const p = window.__game.night().player; return p.hidden === null && !p.gettingOut; }, null, 15); continue;
        }
        if (a.empty) {
          const slug = `${a.tag ? a.tag + '-' : ''}${a.tier}-${code}-empty`; await wait(0.3);
          rows.push({ hide: code, name: h.name, kind: m.kind, room: roomAt(h.spot[0], h.spot[1]), seed, heldAt, emptyPicture: sha(await shot(`${slug}.png`)) }); console.log(JSON.stringify(rows.at(-1)));
          await letGo(); await P.tap('KeyE'); await until(() => { const p = window.__game.night().player; return p.hidden === null && !p.gettingOut; }, null, 15); continue;
        }
        for (const d of dists) {
          // the place: on the middle of the view, or the nearest to it within 40 degrees, on free floor with room to stand, with a
          // clear line over free floor from the way in. Where that gives none (ruled Dec 13, 5:55 PM MT): the same places in the
          // same order, with a clear line from the way in by the rules' sight instead; the row says so (`placedBy`). The old rule
          // is asked first, so no cell it places moves.
          const scan = (line) => { for (let k = 0; k < 17; k++) {
            const off = (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.PI / 36, x = h.spot[0] + Math.cos(a0 + off) * d, z = h.spot[1] + Math.sin(a0 + off) * d;
            if (isFree(x, z) && isFree(x + 0.3, z) && isFree(x - 0.3, z) && isFree(x, z + 0.3) && isFree(x, z - 0.3) && line(h.x, h.z, x, z)) return { at: [r2(x), r2(z)], degreesOff: Math.round(off * 180 / Math.PI) };
          } return null; };
          let place = scan(clear);
          if (!place) { place = scan(seen); if (place) place.placedBy = 'the rules\' sight from the way in: no place has a clear line over free floor'; }
          // --place x,z: one place given by hand instead of the rule's (to measure where another check stands its figure); the row
          // says so, and gives how far from the spot and how many degrees off the view's middle it is (the sign as in the rule)
          // both sides (ruled Dec 14, 1:38 AM MT): where the rule's place is off the middle, the place as far off on the other side
          // is asked by the same test and, where it passes, measured too. The cell keeps the side the rule takes first (plus
          // before minus at each step); the other side stands beside it in the row (`otherSide`), or says why it was not asked.
          let other = null;
          if (place && place.degreesOff && !given) {
            const off = (-place.degreesOff / 5) * Math.PI / 36, x = h.spot[0] + Math.cos(a0 + off) * d, z = h.spot[1] + Math.sin(a0 + off) * d;
            const free = isFree(x, z) && isFree(x + 0.3, z) && isFree(x - 0.3, z) && isFree(x, z + 0.3) && isFree(x, z - 0.3), ln = (place.placedBy ? seen : clear)(h.x, h.z, x, z);
            other = { at: [r2(x), r2(z)], degreesOff: -place.degreesOff, ...(free && ln ? {} : { notAsked: !free ? 'not free floor with room to stand' : (place.placedBy ? 'no clear line from the way in by the rules\' sight' : 'no clear line over free floor from the way in') }) };
          }
          if (given) { const dx = given[0] - h.spot[0], dz = given[1] - h.spot[1]; let off = Math.atan2(dz, dx) - a0; off = Math.atan2(Math.sin(off), Math.cos(off)); place = { at: given, degreesOff: Math.round(off * 180 / Math.PI), givenByHand: true, metresFromTheSpot: r2(Math.hypot(dx, dz)), freeFloor: isFree(given[0], given[1]), clearLineFromTheWayIn: clear(h.x, h.z, given[0], given[1]) }; }
          for (const id of who) {
            const i = ids.indexOf(id), slug = `${a.tag ? a.tag + '-' : ''}${a.tier}-${code}-${d}m-${id}`;
            if (!place) { rows.push({ hide: code, name: h.name, kind: m.kind, room: roomAt(h.spot[0], h.spot[1]), who: id, metres: d, error: 'no free place with a clear line from the way in within 40 degrees of the view, over free floor or by the rules\' sight' }); console.log(JSON.stringify(rows.at(-1))); continue; }
            // one place: the stand-in stood there, the pictures with it and with it left out, the measure, the stand-in taken away
            const take = async (at, slug) => {
              const stood = await G(([id, c, e]) => window.__game.stand(id, c[0], c[1], e[0], e[1]), [id, at, h.spot]);
              await wait(0.3);
              const pics = [null, null]; pics.push(await shot(`${slug}.png`)); await G((i) => window.__game.leaveOut(i, true), i); pics.push(await shot(`${slug}-left-out.png`)); pics.push(await shot(null)); await G((i) => window.__game.leaveOut(i, false), i);
              pics[0] = pics[2]; pics[1] = pics[3];
              const { itsSquares, figure, behind, meanDifference, ...ms } = await measure(page, pics, true);
              await G((id) => window.__game.stand(id), id);
              // held, the two pictures are of one instant: if no square differs by more than 2 of 255, nothing of it is in the picture
              return { stood, ...(a.hold ? { heldAt, seed, emptyPicture: sha(pics[3]) } : {}), ...(LIT ? { roomLitAtTheMeasure: await litNow(G, roomAt(h.spot[0], h.spot[1])) } : {}), ...ms, there: itsSquares, ...(a.hold && itsSquares === 0 ? { nothingOfItInThePicture: true } : {}) };
            };
            const row = { hide: code, name: h.name, kind: m.kind, room: roomAt(h.spot[0], h.spot[1]), who: id, metres: d, ...roomLight, ...place, ...(await take(place.at, slug)) };
            if (other) row.otherSide = other.notAsked ? other : { ...other, ...(await take(other.at, `${slug}-other-side`)) };
            lightAsAsked(row, roomLight); if (row.otherSide && !row.otherSide.notAsked) lightAsAsked(row.otherSide, roomLight);
            rows.push(row); console.log(JSON.stringify(row));
          }
        }
        await letGo(); await P.tap('KeyE');
        await until(() => { const p = window.__game.night().player; return p.hidden === null && !p.gettingOut; }, null, 15);
      }
      if (errors.length) console.log(JSON.stringify({ pageErrors: errors.slice(0, 5) }));
      await page.close();
    }
    console.log(a.empty ? `EMPTY PICTURES from inside the hiding spots, flashlight off, ${a.tier}, the night held: ${rows.length} taken` + (left.size ? `; no night found with ${[...left].join(', ')} open` : '') : `MADE OUT from inside the hiding spots, flashlight off, ${a.tier}${a.hold ? ', the night held' : ''}: ` + who.map((id) => dists.map((d) => `${id} at ${d} m ${made(rows.filter((r) => r.metres === d), id)}`).join(', ')).join('; ') + (left.size ? `; no night found with ${[...left].join(', ')} open` : '')
      + (rows.some((r) => r.nothingOfItInThePicture) ? `; nothing of it in the picture: ${rows.filter((r) => r.nothingOfItInThePicture).map((r) => `${r.hide} ${r.who} ${r.metres} m`).join(', ')}` : ''));
    fs.writeFileSync(path.join(ROOT, `out/madeout-hides-${a.tag ? a.tag + '-' : ''}${a.tier}.json`), JSON.stringify({ tier: a.tier, sets, held: !!a.hold, ...(a.empty ? { emptyOnly: true } : {}), checkersLine: 'squares >= 12 and by >= 16', secondReading: 'squares >= 12 and strongest12 >= 16', forStep8: '(madeOut and not atTheLine) or (madeOutSecond and not atTheLineSecond)', plan, ...(only ? { passedWithoutPictures: passed } : {}), rows }, null, 1) + '\n');
  }
} finally { await browser.close(); await site.close(); }
if (lightNotAsAsked) console.log(`MADE OUT: --lit ${LIT} was asked and the room's light was not so at ${lightNotAsAsked} measure(s): those rows answer nothing. Exit 1.`);
process.exit(lightNotAsAsked ? 1 : 0);
