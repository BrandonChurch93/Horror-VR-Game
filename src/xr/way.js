import * as THREE from 'three';
import { XR, insideGripUnder } from './numbers.js';
import { addCoverPlate, coverGrip, pushGrip, treeGuide } from './cover-hardware.js';
import { keeperRadius } from '../game/keeper-door.js';
import ROOMS from '../../data/rooms.json';

// Hiding by hand (the lead's mail 249 of Dec 14, the rough pass of Phase 5).
//
// The rules stay the night's. The game goes on seeing its one `use` at a hiding spot, with the spot in front of the body
// (src/game/body.js): one `use` gets in, one `use` gets out, and the rules say who saw it. What changes in the headset is
// what makes that one `use`: no longer the left trigger anywhere within reach, but the left hand on the edge of the thing
// the player hides in, doing what the map's kind of spot asks for:
//
//   shut   (a locker, crate, cupboard or keeper door)          the grip closes on the edge and pulls it toward the body
//   soft   (curtains, the figures' sheet, plastic strips)      the grip closes on the edge and draws it to the side
//   take   (a van, a trolley)                                 the grip closes on the edge: the hand takes it, no more
//
// For a spot one lies or crouches in the head need not come down (the lead's ruling, mail 249): the hand takes the edge,
// the game sees its one `use`, and the view goes down as it does today (the game's own height for the spot, under black).
// Getting out is the same way back, on an edge that stands inside the spot in front of the player: pushed away from the
// body (shut), drawn to the side (soft), taken (under).
// A spot the rules have shut for the night does not move: the hand takes its edge, and the game says its own line.
// A left hand that carries a thing has its grip closed on it already: it takes the edge with its trigger (the first finger
// hooks it), so that a player can hide with a thing in the hand, as on the keys.
// With no left hand in the picture (a controller put down) the trigger gets in and out as before.
//
// Outside, a ribbed grip and marked leaf or cloth follow the hand. Inside, a plain bar sits over the spot's dark.
// Where the room's record gives the place (`grip`, R354, below) the edge stands there, and
// the leaf or cloth hangs from it. The keeper door keeps its recorded upright pull;
// the bare edges under the van and trolley run across. Until a record gives it the edge stands:
//   outside   on the line from the spot's way in to the spot, `way.in` m from the way in (MEASURED on data/map.json,
//             Dec 14: at 21 of the 23 spots the face of the piece the spot is in is 0.5 m from the way in along that
//             line; the two others are in round pieces), `way.high` m over the floor, and for a spot one gets under
//             no higher than what is over it;
//   inside    `way.inside.far` m in front of the spot's place the way the eyes look out, `way.inside.under` m under
//             the spot's eye, and never lower than a hand resting on the floor can take.
// One spot's shapes are drawn at a time (the one the game has in front of the body, else the nearest within `way.seen`):
// three shapes at most, each two draw calls in a two-eye picture.
// It decides nothing: whether the spot is open, whether the player was seen getting in, how long it takes, is the rules'.
// Numbers: `way` in numbers.js. Keyboard and mouse know nothing of this file.
//
// (R396, the lead's mail 516 of Dec 16) A THING THAT IS NOT THERE HAS NO EDGE. At two spots the night takes the thing itself
// away on a night the spot is shut: the coats of the cloakroom rail (the map: "rail empty") and the curtain of the drawings
// alcove ("curtain taken down"); the night draws them only on the nights the spot is open (src/game/things.js, dressOf, R161).
// There is then nothing for a hand to take, so at such a spot on such a night this file draws nothing, takes no grip and makes
// no `use` of its own, whether the spot is only near, is the thing in front of the body, or the hand carries a thing: step()
// answers null (no say), and what is left is what the game does by itself: its own line in the prompt ("Cloakroom rail: rail
// empty"), its own line on a `use` by the trigger with the hand at the spot, as on the keys, and no way in. A spot that is shut
// but whose thing still stands (a locked wardrobe, a nailed crate) is not touched by this: the hand takes its edge, it does not
// move, and the game says its own line, as before.
// Which spots they are is the night's to say, and it says it once, on the body's hides (src/game/body.js, R396 A; the lead's
// mails 676 and 705 of Dec 16): `cover` ('coats', 'curtain' or null) and `coverGoneWhenShut` (true where the covering is the
// night's own and is taken away on a night the spot is shut). This file reads those two and holds no list of its own (it
// repeated the names of the two pieces until that field was on build). Whether a spot is open tonight is read from the
// night's own table, `hideOpen` (the session's night, read only), as the body reads it for the thing in front (body.js).

const AMBER = 0xe6a23c, GREY = 0x8a8f96, GREEN = 0x58c070, CLOTH = 0x322f28, BLOCKED = 0xcd4435;
// Only moving grips need a stroke and the approach cue for it.
const hasStroke = kind => kind === 'shut' || kind === 'soft';
const acrossBar = c => Math.atan2(-c.left2[1], c.left2[0]);
const brassPull = c => c.kind === 'shut' && c.code !== 'H6' && c.code !== 'H22';

// (R354, room builder B with rooms-b-41; asked as R302) Where a room's record says what a hand takes at a spot, the edge stands
// there and not at the stand-in place: a line `{ "code": "H22", "grip": [x, up, z] }` in the room's `own_things`
// (data/rooms.json, the file the page holds already; map metres: x east, up from the floor, z south, as the record's `tell`).
// Read here from the record itself: the night's ownThings() keeps a spot's code and kind and no more, and needs no more.
// A page that draws the plain grey-box everywhere (?rooms=0) keeps the stand-in places. A grip further than `way.far` from
// the line between its spot and the spot's way in, on the map, is a slip of the record and is left out (and named in state(),
// for the check).
const GRIPS = new Map(), REFUSED = [];
if (!(typeof location !== 'undefined' && new URLSearchParams(location.search).get('rooms') === '0')) {
  for (const [room, rec] of Object.entries(ROOMS ?? {})) for (const l of rec?.own_things ?? []) {
    if (typeof l?.code !== 'string' || l.grip === undefined) continue;
    if (Array.isArray(l.grip) && l.grip.length === 3 && l.grip.every(Number.isFinite) && !GRIPS.has(l.code)) GRIPS.set(l.code, { room, at: l.grip.slice() });
    else REFUSED.push({ room, code: l.code, why: GRIPS.has(l.code) ? 'listed twice' : '`grip` is not [x, up, z]' });
  }
}

export function makeWay({ scene, game, lookOut }) {
  const gb = game.body, W = XR.way;
  const group = new THREE.Group(); group.name = 'hiding by hand (headset only)'; group.visible = false;
  let added = false;
  const lit = (color, glow) => new THREE.MeshStandardMaterial({ color, roughness: 0.7, metalness: 0.1, emissive: color, emissiveIntensity: glow });
  const box = new THREE.BoxGeometry(1, 1, 1);
  const RET = { code: 'H15', back: 0.16, thick: 0.02 };
  const ell = (sg) => {
    const zs = RET.back / W.leaf.thick, lo = 0.5 - RET.thick / W.leaf.tall / 2, hi = 1 - lo;
    const L = [[0.5, lo], [0.5 + zs, lo], [0.5 + zs, hi], [-0.5, hi], [-0.5, -0.5], [0.5, -0.5]];
    const pos = [], nor = [], idx = [];
    const face = (pts, n) => {
      const o = pos.length / 3, [a, b, c] = pts, e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
      const flip = (e[1] * f[2] - e[2] * f[1]) * n[0] + (e[2] * f[0] - e[0] * f[2]) * n[1] + (e[0] * f[1] - e[1] * f[0]) * n[2] < 0;
      for (const p of pts) { pos.push(...p); nor.push(...n); }
      for (let i = 1; i + 1 < pts.length; i++) idx.push(o, o + (flip ? i + 1 : i), o + (flip ? i : i + 1));
    };
    const at = (x, [u, y]) => [x, y, sg * u];
    for (const x of [-0.5, 0.5]) face(L.map((q) => at(x, q)), [2 * x, 0, 0]);
    L.forEach((q, i) => { const r = L[(i + 1) % 6], du = r[0] - q[0], dy = r[1] - q[1], h = Math.hypot(du, dy); face([at(-0.5, q), at(0.5, q), at(0.5, r), at(-0.5, r)], [0, -du / h, (sg * dy) / h]); });
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
    return g;
  };
  const ELL = { 1: ell(1), '-1': ell(-1) };
  const panel = new THREE.Mesh(box, lit(CLOTH, 0.12)); panel.name = 'way panel';
  const mark = addCoverPlate(panel);
  const grip = coverGrip(), finish = lit(GREY, 0.3), push = pushGrip();
  finish.vertexColors = true;
  const bar = new THREE.Mesh(grip, finish); bar.name = 'way edge';
  const tree = game.things?.tree;
  const guide = tree && treeGuide(group, gb.hides[tree.i]);
  // The Great Hall curtain has its own carriage, not a door panel.
  const atTree = c => guide && c.i === tree.i;
  // These two rails already have sockets in the room. Sleeve the rod
  // only when usable; a boarded entrance keeps the red blocked grip.
  const atRail = c => c.open && c.kind === 'take' &&
    (c.i === game.things?.deliveryVan?.i || c.i === game.things?.sheetedTrolley?.i);
  // the edge inside a spot: over the spot's dark shell (hide.js draws that over everything at 997), under the black of a cut (999)
  const inner = new THREE.Mesh(bar.geometry, new THREE.MeshBasicMaterial({ color: GREY, vertexColors: true, transparent: true, depthTest: false, depthWrite: false, fog: false, toneMapped: false }));
  inner.name = 'way edge inside'; inner.renderOrder = 998; inner.frustumCulled = false;
  group.add(panel, bar, inner);
  panel.visible = bar.visible = inner.visible = false;

  const side = () => (XR.hands.light === 'left' ? -1 : 1);      // +1: the hand that uses is the left one, and the edge stands to its side
  const far3 = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
  // The sheet and the keeper door move, but for the hunters the guard
  // is still hiding among the figures or the wolves.
  const kindOf = h => h.code === 'H4' || h.kind === 'soft' ? 'soft'
    : h.code === 'H16' || h.kind === 'shut' ? 'shut' : 'take';
  // (R396) is the thing a hand takes at spot h away tonight? `open`: what the game says of the spot in front of the body;
  // given none, the night's own table (null while there is no night: nothing is drawn then)
  const openNow = (h) => { const o = game.session?.night?.hideOpen; return o ? o[h.i] === 1 : null; };
  const absent = (h, open = openNow(h)) => open === false && h.coverGoneWhenShut === true;

  // What a hand takes at spot h, getting in ('in') or out ('out'): rest [x, y, z] where the edge is at rest, way [x, y, z]
  // the unit way it is moved (null: it is only taken), need: how far, m; out2, left2: on the map, the way from the spot to
  // the player and the player's left as he faces the spot (in), or the way the eyes look out and its left (out)
  function edgeOf(h, mode) {
    const s = side(), kind = kindOf(h);
    if (mode === 'in') {
      const d = Math.hypot(h.ex - h.x, h.ez - h.z) || 1, ox = (h.ex - h.x) / d, oz = (h.ez - h.z) / d;      // from the spot toward the way in
      const lx = -oz, lz = ox;                                                                             // the left of one who faces the spot
      const px = h.ex - ox * Math.min(W.in, d * 0.9), pz = h.ez - oz * Math.min(W.in, d * 0.9);
      const g = gripOf(h);
      if (g) {
        if (h.code === 'H16') return {
          kind, rest: [...g], way: [ox,0,oz], need: W.pull, out2: [ox,oz], left2: [lx,lz],
          given: true, upright: true, wide: keeperRadius, pivot: [g[0],g[2]-keeperRadius],
          mid: [g[0],g[1],g[2]-keeperRadius/2],
        };
        // the room's own place for the hand: the free edge of the plain leaf or cloth is there. Off the spot's middle line (the
        // line from the way in to the spot) the leaf or cloth reaches from it toward that line, over the opening; on the line
        // (within `way.onLine`) it lies to the side away from the hand that uses, as the stand-in's does
        const off = (g[0] - px) * lx + (g[2] - pz) * lz, on = Math.abs(off) <= W.onLine, sd = on ? s : kind === 'soft' ? -Math.sign(off) : Math.sign(off), rest = [g[0], g[1], g[2]];
        const mid = kind === 'shut' ? [g[0] - lx * sd * W.aside, g[1], g[2] - lz * sd * W.aside] : kind === 'soft' ? [g[0] + lx * sd * W.aside, g[1], g[2] + lz * sd * W.aside] : rest;
        return { kind, rest, way: kind === 'shut' ? [ox, 0, oz] : kind === 'soft' ? [lx * sd, 0, lz * sd] : null, need: kind === 'take' ? 0 : W.pull, mid, out2: [ox, oz], left2: [lx * sd, lz * sd], given: true,
          ...(kind === 'shut' ? hingeOf(mid, [lx * sd, lz * sd]) : null),
          upright: kind === 'take' && h.kind === 'among' };      // (R427) the room's own pull on a thing one hides among: the bar stands on it
      }
      const y = kind === 'take' && h.posture !== 'stand' ? Math.max(W.least, Math.min(W.high, (h.roof ?? h.eye - W.hem))) : W.high;
      if (kind === 'shut') return { kind, rest: [px + lx * s * W.aside, y, pz + lz * s * W.aside], way: [ox, 0, oz], need: W.pull, mid: [px, y, pz], out2: [ox, oz], left2: [lx * s, lz * s], ...hingeOf([px, y, pz], [lx * s, lz * s]) };
      if (kind === 'soft') return { kind, rest: [px - lx * s * W.aside, y, pz - lz * s * W.aside], way: [lx * s, 0, lz * s], need: W.pull, mid: [px, y, pz], out2: [ox, oz], left2: [lx * s, lz * s] };
      return { kind, rest: [px, y, pz], way: null, need: 0, mid: [px, y, pz], out2: [ox, oz], left2: [lx * s, lz * s] };
    }
    const yaw = lookOut(h), dx = -Math.sin(yaw), dz = -Math.cos(yaw), lx = dz, lz = -dx, I = W.inside;        // the way the eyes look out; its left
    const y = Math.max(XR.hide.handFloor + I.least, h.eye - insideGripUnder(h.code));
    const rest = [h.x + dx * I.far + lx * s * I.aside, y, h.z + dz * I.far + lz * s * I.aside];
    if (kind === 'shut') return { kind, rest, way: [dx, 0, dz], need: I.push, mid: rest, out2: [dx, dz], left2: [lx * s, lz * s] };
    if (kind === 'soft') return { kind, rest, way: [lx * s, 0, lz * s], need: I.push, mid: rest, out2: [dx, dz], left2: [lx * s, lz * s] };
    return { kind, rest, way: null, need: 0, mid: rest, out2: [dx, dz], left2: [lx * s, lz * s] };
  }
  // the room's place for the hand at spot h, or null (none given; or given further than `way.far` from the line between the
  // spot and its way in, on the map)
  const gripOf = (h) => {
    const g = GRIPS.get(h.code); if (!g) return null;
    const dx = h.ex - h.x, dz = h.ez - h.z, l2 = dx * dx + dz * dz, u = l2 > 0 ? Math.max(0, Math.min(1, ((g.at[0] - h.x) * dx + (g.at[2] - h.z) * dz) / l2)) : 0;
    return Math.hypot(g.at[0] - h.x - dx * u, g.at[2] - h.z - dz * u) <= W.far ? g.at : null;
  };
  // (R462) A leaf pulled open from outside turns on an upright hinge: the fixed pivot stands at the other side of the middle
  // line, a leaf's width (twice `way.aside`) from the free end at rest. The free end is ONE point, worked out in one place
  // (at(), below) from that pivot and from how far the hand has brought it OUT (d, measured along the first outward line as
  // before, so the pull is still `way.pull` of that): the leaf has turned by asin(d / wide), and its end stands a width
  // from the pivot at that turn. That point is the bar that is drawn, the end of the leaf that is drawn, and what the hand
  // is measured against when it takes the edge, while it holds it, when it goes back, lets go, and while the leaf falls
  // shut. (Before, the hand was measured against a point that went straight out while the drawn leaf swung: 60.7 mm apart
  // at the full pull.) Only the outside edge of a 'shut' spot has it: slides, things only taken and every edge inside go
  // straight as they did.
  const hingeOf = (mid, left2) => ({ pivot: [mid[0] - left2[0] * W.aside, mid[2] - left2[1] * W.aside], wide: 2 * W.aside });
  function at(c, d = c.d) {
    if (!c.way) return c.rest;
    if (!c.pivot) return [c.rest[0] + c.way[0] * d, c.rest[1], c.rest[2] + c.way[2] * d];
    // pivot + left * wide * cos(turn) + out * d, written from the end at rest (pivot + left * wide) so that at d = 0 it IS the rest
    const k = c.wide * (1 - Math.cos(Math.asin(Math.min(1, d / c.wide))));
    return [c.rest[0] - c.left2[0] * k + c.way[0] * d, c.rest[1], c.rest[2] - c.left2[1] * k + c.way[2] * d];
  }

  // the edge in play: of the spot the game has in front of the body (in), or of the spot the body is in (out)
  let cur = null, shown = null, near = false, pulses = 0, last = null;
  const take = (h, mode, open) => {
    const key = `${h.i}|${mode}|${side()}`;
    if (!cur || cur.key !== key) cur = { key, i: h.i, code: h.code, name: h.name, mode, d: 0, held: false, spent: false, ...edgeOf(h, mode) };
    cur.open = open;
    return cur;
  };
  const claims = (b) => (!W.on ? null
    : b.phase === 'free' && b.focus?.kind === 'hide' ? (absent(b.focus.o, !!b.focus.open) ? null : take(b.focus.o, 'in', !!b.focus.open))
      : b.phase === 'hidden' && gb.hides[b.hidden] ? take(gb.hides[b.hidden], 'out', true) : null);

  // Once a body step, asked by the source (input.js) in place of the trigger: has the hand just done what the spot asks?
  // Answers true for ONE step: the game's `use` is one press (src/game/body.js); false while it has not; null where this
  // file has no say (no spot in front of the body or round it, or no left hand: the trigger does it as before).
  // hands: { left: { grip: [x, y, z] } } in the world, or null; flags.grab: the hand is closed now (its grip; with a thing
  // in the hand its trigger). It takes the edge at the step it closes, and not if it comes to the edge closed.
  // (A TRIAL, the lead's mails 874/875; R432) The source tells what the hand did since the last step, in its order:
  // flags.closed: it closed (a closing that may take the edge: of a grip seen open since its controller was gone, mail 827;
  // of the trigger, a pull); flags.opened: it opened; flags.at: where the hand was, in the world, at the picture of that
  // closing (null: it had no place); flags.grab: the level at this step. An opening ends a hold that was on, and a closing
  // told with it may start another (up and down again between two steps). The edge is taken by a closing made in reach of
  // it with the hand still in reach at this step: a closing made out of reach takes nothing when the hand is here by the
  // step, and no level takes anything, whatever it was at the step before (in this session or in one that has ended).
  // A caller that tells the level alone (`closed` not told at all: the checks of tools/lib) is answered as before, from
  // the level at its last step (`was`) and flags.fresh; nothing in the page asks it that way.
  // Cue only: the entrance is gone during the transition, but the same
  // squeeze may still be down when the inside handle comes into view.
  let was = false, entryGrip = null;
  function step(b, hands, flags) {
    const told = !!flags && 'closed' in flags, grab = !!flags?.grab;
    const closed = told ? !!flags.closed && grab : grab && !was && flags?.fresh !== false, opened = told && !!flags.opened; was = grab;
    const c = claims(b);
    const hand = hands?.left?.grip ?? null;
    if (entryGrip && (!grab || opened || closed || !hand || hands.left.gripLost || flags?.lost ||
      entryGrip.side !== side() || entryGrip.full !== (b.holding >= 0) ||
      entryGrip.i !== (b.phase === 'free' ? c?.i : b.hidden))) entryGrip = null;
    if (!c) { cur = null; near = false; return null; }
    if (!hand) { near = false; c.held = false; return null; }
    // (R593) a left hand whose controller has a grip space with no place told at this step (gripLost, input.js: `grip` is
    // the ray's place) is at no place of the edge: it takes nothing, moves nothing and ends nothing, and a hold that was on
    // is let go. The answer is false and not null, so the trigger gets no say by it. flags.lost: at a picture since the
    // last step the place of the grip was not told (R594: gripLost, no place at all, or no controller): the hold is let
    // go, and only a closing told at this step takes the edge again.
    if (hands.left.gripLost) { near = false; c.held = false; return false; }
    near = far3(hand, at(c)) <= W.grip;
    if (!grab) { c.held = false; c.spent = false; return false; }
    if (opened) { c.held = false; c.spent = false; }
    if (flags?.lost) c.held = false;
    if (!c.held) { if (closed && near && (!told || (!!flags.at && far3(flags.at, at(c)) <= W.grip))) c.held = true; else return false; }
    if (c.spent) return false;
    const pulse = () => {
      if (c.open && c.mode === 'in') entryGrip = { i: c.i, side: side(), full: b.holding >= 0 };
      c.spent = true; pulses++;
      last = { code: c.code, mode: c.mode, kind: c.kind, open: c.open, step: b.steps };
      return true;
    };
    if (!c.open || !c.way) return pulse();                 // only taken; or shut for the night: the game says its own line
    const along = (hand[0] - c.rest[0]) * c.way[0] + (hand[2] - c.rest[2]) * c.way[2], d = Math.max(0, Math.min(c.need, along));
    if (far3(hand, at(c, d)) > W.hold) { c.held = false; return false; }      // off its way: it has let go
    c.d = d;
    return d >= c.need - 1e-9 ? pulse() : false;
  }
  // does the grip that closed at this step belong to the edge (and so takes up no thing)?
  const holds = () => !!cur?.held;
  // Focus can change between the input step and the picture. Neither
  // light nor fingers should follow a grip the player just left.
  function activeGrip(b, c) {
    if (!c?.open) return false;
    return c.mode === 'out' ? b.phase === 'hidden' && b.hidden === c.i
      : b.phase === 'free' && b.focus?.kind === 'hide' && b.focus.open && b.focus.o.i === c.i;
  }
  // Light can reach an open glove before it closes, and after it lets go.
  // Outside, only the low rails and fitted entrances return light.
  // A bar drawn for a nearby hiding place isn't enough.
  const proximity = distance => 1 - THREE.MathUtils.smoothstep(distance, W.grip, W.hold);
  const fittedEntry = c => c.mode === 'in' && game.things?.coverDoors?.get(c.i)?.fittedEntry;
  function barBounce(b, hand) {
    if (!activeGrip(b, cur) || (cur.mode === 'in' && !atRail(cur) && !fittedEntry(cur))) return 0;
    return proximity(far3(hand, at(cur)));
  }
  // Guide an open palm at the low rails and fitted pulls, slides and pushes.
  // A closed hand still needs an accepted grip, even on a returning bar.
  function barGrip(b, hand, reaching = false) {
    const c = cur;
    if (!activeGrip(b, c) || (!reaching && !c.held)) return null;
    const horizontal = atRail(c);
    const inside = c.mode === 'out', push = inside && c.kind === 'shut';
    if (reaching && !horizontal && !push && !fittedEntry(c)) return null;
    const door = game.things?.coverDoors?.get(c.i);
    if (!horizontal && !(hasStroke(c.kind) && (door || atTree(c)))) return null;
    if (push && !door?.fittedPush) return null;
    const point = at(c), distance = far3(hand, point);
    if (distance > W.hold) return null;
    const [x, z] = c.out2;
    return { point, yaw: inside ? Math.atan2(-x, -z) : Math.atan2(x, z), horizontal, swing: !!c.pivot,
      reach: reaching ? proximity(distance) : null };
  }

  const tint = (m, color, glow) => { m.color.setHex(color); if (m.emissive) { m.emissive.setHex(color); m.emissiveIntensity = glow; } };
  // Once a picture. dt: seconds since the last; head: [x, z] where the head is on the map; b: the game's body
  function draw({ presenting, dt, head, b }) {
    if (presenting && !added) { scene.add(group); added = true; }
    group.visible = !!presenting && W.on;
    guide?.hide();
    panel.visible = bar.visible = inner.visible = false; shown = null;
    if (!group.visible || !b) return;
    if (cur && !cur.held && cur.d > 0) cur.d = Math.max(0, cur.d - (Math.max(0, dt) / W.back) * cur.need);      // let go: it falls shut again
    // which spot's edge is drawn: the one in play; else, walking, the nearest within sight
    let c = cur;
    if (!c && b.phase === 'free' && head) {
      let best = null, bd = W.seen;
      for (const h of gb.hides) {
        if (absent(h)) continue;
        const e = edgeOf(h, 'in'), d = Math.hypot(e.mid[0] - head[0], e.mid[2] - head[1]);
        if (d <= bd) {
          bd = d;
          best = { i: h.i, code: h.code, mode: 'in', d: 0, held: false, spent: false, open: openNow(h) !== false, ...e };
        }
      }
      c = best;
    }
    if (!c || (b.phase !== 'free' && b.phase !== 'hidden')) return;
    shown = c;
    const idle = c.mode === 'in' && brassPull(c) ? 0xffe6ad : GREY;
    // The hand can open before the next rules tick. Keep the confirmation
    // on the accepted grip, never a different entrance now in reach.
    const confirmed = c.spent || (c.mode === 'out' ? b.exitQueued : b.entryQueued === c.i);
    const color = !c.open ? BLOCKED : confirmed ? GREEN : c.held || (c === cur && near) ? AMBER : idle;
    const glow = confirmed || c.held ? 0.7 : c === cur && near ? 0.55 : 0.3;
    const p = at(c);
    const door = game.things?.coverDoors?.get(c.i);
    const horizontal = atRail(c);
    const mounted = door || atTree(c) || horizontal;
    const banded = mounted && c.open;
    bar.geometry = banded ? push.geometry : grip;
    bar.material = banded ? push.material : finish;
    if (banded) push.show(c, c === cur && near, confirmed);
    else tint(finish, color, glow);
    if (mounted) {
      // Both grips have real fittings. The glove and the tablet occlude
      // them by depth, not by the draw order of the fallback shell.
      bar.visible = true;
      bar.position.fromArray(p); bar.rotation.set(0, 0, 0);
      const length = c.mode === 'out' ? door?.insideBar ?? W.bar.long : W.bar.long;
      bar.scale.set(W.bar.thick, length, W.bar.thick);
      if (horizontal) {
        bar.rotation.set(0, acrossBar(c), -Math.PI / 2);
      } else if (door) {
        panel.geometry = box;
        door.follow(c, p, panel);
        if (panel.visible) mark(c);
      } else {
        guide.place(c, p);
        if (c.open) tree.slide(c.d / c.need, c.mode === 'out');
      }
      return;
    }
    if (c.mode === 'out' && !game.things?.physicalCover?.(c.i)) {
      // Keep the handle above the dark shell (997) but behind the tablet
      // case (997.25) throughout the lift and drop. Only the overlapping
      // pixels are hidden. The actual grip and exit travel never move.
      inner.renderOrder = game.tablet?.group.visible ? 997.125 : 998;
      inner.visible = true; inner.material.color.setHex(color);
      inner.position.set(p[0], p[1], p[2]); inner.scale.set(W.bar.thick, W.bar.long, W.bar.thick); inner.rotation.set(0, 0, 0);
      if (c.kind === 'take') inner.rotation.set(0, acrossBar(c), -Math.PI / 2);
      return;
    }
    bar.visible = true;
    bar.position.set(p[0], p[1], p[2]); bar.rotation.set(0, 0, 0);
    const across = acrossBar(c);                       // the turn that lays a box's x along the player's left
    // only taken: the bar lies across, as the rim or hem of what is taken does; on the room's own upright pull (R427, edgeOf)
    // it stands, the same bar at the same place, so that the picture has one handle and not a bar across a pull
    bar.scale.set(W.bar.thick, W.bar.long, W.bar.thick);
    if (c.kind === 'take' && !c.upright) { bar.rotation.set(0, across, -Math.PI / 2); return; }
    if (c.kind === 'take') return;
    panel.visible = true;
    panel.geometry = box;
    if (c.kind === 'shut') {
      // a leaf on an upright hinge at the other side of the middle line: it reaches from the pivot to its free end, which is
      // the bar's own place p (R462: the one point of at(), the same the hand is measured against)
      const ux = (p[0] - c.pivot[0]) / c.wide, uz = (p[2] - c.pivot[1]) / c.wide;
      panel.position.set((c.pivot[0] + p[0]) / 2, c.rest[1], (c.pivot[1] + p[2]) / 2); panel.scale.set(c.wide, W.leaf.tall, W.leaf.thick); panel.rotation.set(0, Math.atan2(-uz, ux), 0);
    } else {
      // a cloth that hangs from the player's side of the opening to its free edge, which the hand draws over
      const wide = Math.max(0.02, 2 * W.aside - c.d), ax = c.mid[0] + c.left2[0] * W.aside, az = c.mid[2] + c.left2[1] * W.aside;
      panel.position.set(ax - c.left2[0] * wide / 2, c.rest[1], az - c.left2[1] * wide / 2); panel.scale.set(wide, W.leaf.tall, W.leaf.thick); panel.rotation.set(0, across, 0);
      if (c.code === RET.code) panel.geometry = ELL[Math.sin(across) * c.out2[0] + Math.cos(across) * c.out2[1] < 0 ? 1 : -1];
    }
    mark(c);
  }
  // (R652, the lead, Dec 23; draw only) the night's own coat at the Cloakroom rail (H21) goes with the bar: once a picture the game is told how far along the rail (+z of the map, m) the outside bar of the open rail stands from its rest: the bar's own way times how far it is drawn (d: stopped at way.pull by step, and falling back after a let-go, in draw). 0 whenever that bar is not the one drawn (no headset picture, another spot, the rail shut, inside the spot, going in) and at hide(): the coat is home. A game without the hook (game.things.slideCoat) is told nothing. Nothing is read back: the grip, the bar, the panel and the one use are as they were
  const COAT = 'H21', coat = (d) => { game.things?.slideCoat?.(d); };
  function frame(a) { draw(a); coat(bar.visible && shown.code === COAT && shown.open && shown.way ? shown.way[2] * shown.d : 0); }
  function hide() { group.visible = false; cur = null; near = false; entryGrip = null; coat(0); }

  // coverPrompt asks for a gesture only where the hand actually operates
  // an edge. With hand entry off, the trigger is enough.
  const atEdge = (code) => !!W.on && gb.hides.some((h) => h.code === code);
  const atHandle = h => cur?.mode === 'in' && cur.i === h.i && (near || cur.held || cur.spent);

  // The eyes can find a different entrance on the same step as a squeeze.
  // Do not let a miss at the previous handle follow the guard to this one.
  function edgeHint(h, inside) {
    if (inside && entryGrip && entryGrip.i === h.i) return 'release';
    const mode = inside ? 'out' : 'in';
    const c = cur?.code === h.code && cur.mode === mode ? cur : null;
    if (c?.open && was && near && !c.held && !c.spent) return 'retry';
    // Read the same stroke as the moving door. A closed glove alone
    // isn't a grip, nor is a bar falling back after a release.
    if (c?.open && c.kind === 'shut' && c.held && !c.spent)
      return inside ? { pushLeft: c.need - c.d } : { pullLeft: c.need - c.d };
    const kind = kindOf(h);
    // The floor marker can be in focus a full stride before the bar.
    // Leave the directions up until the guard or the actual glove arrives.
    if (!inside && hasStroke(kind) && gb.state?.focus?.o === h && gb.state.focus.open && !(c && (near || c.held || c.spent))) {
      const [x, , z] = c ? at(c) : edgeOf(h, mode).rest;
      if (Math.hypot(gb.state.x - x, gb.state.z - z) > W.pullPrompt) return 'approach';
    }
    if (kind === 'shut') return inside ? 'push' : 'pull';
    if (kind === 'take') return 'take';
    // Read the actual slide. A prop can dictate a particular starting
    // edge regardless of which hand is free; the inside faces out.
    const { way, out2 } = c ?? edgeOf(h, mode);
    const side = way[2] * out2[0] - way[0] * out2[1];
    const slide = (inside ? -side : side) > 0 ? 'left' : 'right';
    if (c?.open && c.held && !c.spent) return { slide, slideLeft: c.need - c.d };
    return slide;
  }

  // for the check: the edge in play (or the one drawn), where its handle is now, and what was last done
  const tell = (c) => (c ? { code: c.code, mode: c.mode, kind: c.kind, open: c.open, given: !!c.given, upright: !!c.upright, rest: [...c.rest], way: c.way ? [...c.way] : null, need: c.need, d: c.d, handle: at(c), held: c.held, spent: c.spent } : null);
  // grips: the spots whose place for the hand is the room's (R354): code -> [x, up, z]; refused: lines left out, and why
  const grips = () => ({ given: Object.fromEntries(gb.hides.filter((h) => gripOf(h)).map((h) => [h.code, [...gripOf(h)]])),
    refused: [...REFUSED, ...gb.hides.filter((h) => GRIPS.has(h.code) && !gripOf(h)).map((h) => ({ room: GRIPS.get(h.code).room, code: h.code, why: `further than ${W.far} m from the line between the spot and its way in` }))] });
  // absent: the spots whose thing is away tonight (R396): nothing of this file is drawn or taken there; covers: what the night's
  // field says of each spot that has a covering of the night's own, as this page's body has it (code -> { cover, goneWhenShut })
  const state = () => ({ on: W.on, shown: group.visible, cur: tell(cur), drawn: tell(shown), near, pulses, last, grips: grips(), absent: gb.hides.filter((h) => absent(h)).map((h) => h.code),
    covers: Object.fromEntries(gb.hides.filter((h) => h.cover != null).map((h) => [h.code, { cover: h.cover, goneWhenShut: h.coverGoneWhenShut === true }])),
    panel: panel.visible ? { at: panel.position.toArray(), turn: (panel.rotation.y * 180) / Math.PI, wide: panel.scale.x } : null,
    bar: bar.visible ? bar.position.toArray() : null, inner: inner.visible ? inner.position.toArray() : null });
  return { claims, step, holds, barGrip, barBounce, frame, hide, atEdge, atHandle, edgeHint, edgeOf, kindOf, grips, absent, state, group };
}
