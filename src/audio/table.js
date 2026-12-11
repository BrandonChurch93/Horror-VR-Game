// What each entry of the list of sounds (src/game/SOUNDS.md) plays, and what the state of the night adds to it.
// One function for each `what`. Each asks the engine for cues by name and decides nothing about the game. The numbers
// are in numbers.js; the cues in bank.js; what each cue is, in CUES.md.
import { at, hash32 } from '../core/random.js';
import { N } from './numbers.js';
import { FLOORS } from './cues/player.js';

const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const KEY = hash32('sound picks');

// Which of a cue's takes plays: by step number and a salt, with no memory, so the same steps pick the same takes.
const take = (c, name, count, salt = 0) => `${name}.${Math.floor(at(KEY ^ hash32(name), c.n, salt) * count) % count}`;

// Things that come at a steady rate (footfalls, clicks): the moments in this step, each as a part of the step (0 to 1).
function beats(m, inc) {
  const out = [];
  if (inc <= 0) return out;
  let need = 1 - m.acc; m.acc += inc;
  while (m.acc >= 1 - 1e-9) { out.push(clamp(need / inc, 0, 0.999)); need += 1; m.acc -= 1; }
  return out;
}

// A creature's memory between steps: where it was, how far it has come since its last footfall.
function seen(c, s) {
  let m = c.mem.creature[s.who];
  const fresh = !m || m.n !== c.n - 1;
  if (fresh) m = c.mem.creature[s.who] = { x: s.x, z: s.z, n: c.n, acc: 1, clicks: null, held: 0, moved: 0, fresh: true };
  else { m.moved = Math.hypot(s.x - m.x, s.z - m.z); m.x = s.x; m.z = s.z; m.n = c.n; m.fresh = false; }
  if (m.moved > N.jump) m.moved = 0;                     // put somewhere, not walked
  // first seen, there is no step before to measure from: taken as moving at its mode's speed (config/rules.json)
  if (fresh) m.moved = speedOf(c.rules, s.who, s.mode) * c.dt;
  m.held = m.moved < 0.01 ? m.held + 1 : 0;
  return m;
}
const HUNTING = { goto: 1, search: 1, hunt: 1, chase: 1, open: 1 };
function speedOf(rules, who, mode) {
  const r = rules[who] ?? {};
  if (who === 'listener') return mode === 'patrol' ? r.patrol : mode === 'search' ? r.searchSpeed : mode === 'goto' ? r.investigate : r.charge;
  return HUNTING[mode] ? r.chase : r.patrol;
}

const CREATURE = {
  // The Statue: slow bronze footfalls with a long ring and stone grinding; all of it cut dead while a light is on it.
  statue(c, s, g, m) {
    if (s.still) { g.cut(c.when); m.acc = 1; return; }
    g.uncut(c.when);
    const S = N.statue, fast = clamp(m.moved / c.dt / c.rules.statue.chase), hunting = HUNTING[s.mode] ? 1 : 0;
    c.e.loop('statue grind', 'creature.statue.grind', { to: g, when: c.when, level: lerp(S.grind[0], S.grind[1], fast), rate: lerp(0.85, 1.15, fast) });
    for (const f of beats(m, m.moved / S.stride)) c.e.shot(take(c, 'creature.statue.footfall', 3, f * 97), { to: g, when: c.when + f * c.dt, level: S.foot[hunting] });
  },
  // The Lamplighter: a filament whine that rises as it nears (none once it has lost the light), wet breath, bare feet, neck clicks.
  lamp(c, s, g, m) {
    const L = N.lamp, near = clamp(1 - s.far / L.reach), w = L.whine[s.mode] ?? L.whine.patrol;
    if (w > 0) c.e.loop('lamp whine', 'creature.lamp.whine', { to: g, when: c.when, level: w * lerp(L.nearLevel[0], L.nearLevel[1], near), rate: lerp(L.rate[0], L.rate[1], near) });
    c.e.loop('lamp breath', 'creature.lamp.breath', { to: g, when: c.when, level: 1 });
    for (const f of beats(m, m.moved / L.stride)) c.e.shot(take(c, 'creature.lamp.foot', 3, f * 97), { to: g, when: c.when + f * c.dt });
    if (at(KEY, c.n, 7) < L.neck) c.e.shot(take(c, 'creature.lamp.neck', 2), { to: g, when: c.when + 0.1 });
  },
  // The Listener: fast clicks, faster when it hunts, that stop when it stands to listen; claws; its ears as it stops.
  listener(c, s, g, m) {
    const L = N.listener;
    if (m.held >= L.stillSteps) { if (m.held === L.stillSteps) c.e.shot(take(c, 'creature.listener.ear', 3), { to: g, when: c.when }); m.clicks = null; return; }
    const rate = L.clicks[s.mode] ?? L.clicks.patrol;
    for (const f of beats(m.clicks ??= { acc: 1 }, rate * c.dt)) {
      const j = (at(KEY, c.n, Math.round(f * 1000)) - 0.5) * L.jitter / rate;       // not quite even, like a throat
      c.e.shot(take(c, 'creature.listener.click', 4, f * 97), { to: g, when: Math.max(c.when, c.when + f * c.dt + j), level: lerp(0.75, 1, at(KEY, c.n, Math.round(f * 977) + 3)) });
    }
    for (const f of beats(m, m.moved / L.stride)) c.e.shot(take(c, 'creature.listener.claw', 4, f * 97), { to: g, when: c.when + f * c.dt });
  },
};

export const PLAY = {
  // the warning music: each creature near enough has its own three layers; nearer is more
  music(c, s) {
    const M = N.music;
    for (const m of s.near ?? []) {
      const i = clamp(1 - m.far / m.within);              // 0 at the distance the music starts at, 1 at the feet
      c.nearest = Math.max(c.nearest ?? 0, i); c.playing[m.who] = i;
      M.layers.forEach(([a, b], k) => {
        const level = k === 0 ? M.floor + (1 - M.floor) * i : smooth((i - a) / (b - a));
        c.e.loop(`music ${m.who} ${k}`, `music.${m.who}.${k}`, { bus: 'music', when: c.when, level, attack: M.attack, release: M.release, glide: M.glide });
      });
    }
  },
  sting(c, s) {
    c.e.shot(`sting.${s.who}`, { bus: 'music', when: c.when });
    c.mem.stingUntil = c.when + N.music.stingHold;
  },
  creature(c, s) {
    const fn = CREATURE[s.who]; if (!fn) return;
    const g = c.e.group(`creature ${s.who}`, 'creatures', { x: s.x, z: s.z }, c.when);
    fn(c, s, g, seen(c, s));
  },
  wake(c, s) { c.e.shot(`creature.${s.who}.wake`, { bus: 'creatures', at: { x: s.x, z: s.z }, when: c.when }); },
  'hunt starts'(c, s) { voice(c, s.who, 'hunt'); },
  'hunt ends'(c, s) { voice(c, s.who, 'lost'); },
  // a catch: everything else stops and the scream is in the face
  scream(c, s) {
    c.e.end(c.when, N.scream.clear);
    c.e.setBus('music', 0, c.when, N.scream.clear / 3); c.e.setBus('effects', 0, c.when, N.scream.clear / 3);
    c.mem.hushed = true; c.over = true;
    c.e.shot(`creature.${s.who}.scream`, { bus: 'creatures', when: c.when + N.scream.clear });
  },
  steps(c, s) {
    const P = N.steps[s.pace] ?? N.steps.walk, room = c.places.roomAt(c.ear.x, c.ear.z), floor = FLOORS.includes(room?.floor) ? room.floor : 'concrete';
    const m = c.mem.feet; if (m.n !== c.n - 1) m.acc = 1;       // the first footfall of a walk lands at once
    m.n = c.n;
    const rx = Math.cos(c.ear.yaw), rz = -Math.sin(c.ear.yaw);
    for (const f of beats(m, P.rate * c.dt)) {
      m.foot = -(m.foot || 1);
      const p = { x: c.ear.x + rx * P_SIDE * m.foot, z: c.ear.z + rz * P_SIDE * m.foot }, when = c.when + f * c.dt;
      c.e.shot(take(c, `step.${floor}`, 4, f * 97), { at: p, when, level: P.level });
      if (s.wet) c.e.shot(take(c, 'step.wet', 4, f * 89), { at: p, when, level: P.level * N.steps.wet });
    }
  },
  fixing(c, s) { c.e.loop(`fix ${s.job}`, `fix.${s.job}`, { at: { x: s.x, z: s.z }, when: c.when, level: s.loud ? N.fix.loud : N.fix.quiet }); },
  fault(c, s) { c.e.loop(`fault ${s.job}`, `fault.${s.job}`, { at: N.everywhere[s.job] ? null : { x: s.x, z: s.z }, when: c.when }); },
  'fault starts'(c, s) { c.e.shot(`fault.${s.job}.start`, { at: { x: s.x, z: s.z }, when: c.when }); },
  'fault fixed'(c, s) { c.e.shot(`fault.${s.job}.fixed`, { at: { x: s.x, z: s.z }, when: c.when }); },
  'light on'(c, s) { c.e.shot('light.on', { at: c.switchOf(s.room), when: c.when }); c.lit.add(s.room); },
  'light off'(c, s) { c.e.shot('light.off', { at: c.switchOf(s.room), when: c.when }); c.lit.delete(s.room); },
  'breaker pops'(c, s) { c.e.shot('light.pop', { at: c.switchOf(s.room), when: c.when }); c.lit.delete(s.room); },
  'dead switch'(c, s) { c.e.shot(s.why === 'resting' ? 'light.dead.resting' : 'light.dead.breaker', { at: c.switchOf(s.room), when: c.when }); },
  'light put out'(c, s) { c.e.shot('light.snuff', { at: c.switchOf(s.room), when: c.when }); c.lit.delete(s.room); },
  knocked(c, s) { c.e.shot(c.e.has(`knock.${s.thing}`) ? `knock.${s.thing}` : `knock.${c.likeKind(s.kind)}`, { at: { x: s.x, z: s.z }, when: c.when }); },
  landed(c, s) {
    const own = c.e.has(`land.${s.thing}`) ? `land.${s.thing}` : c.e.has(`knock.${s.thing}`) ? `knock.${s.thing}` : `knock.${c.likeKind(s.kind)}`;
    c.e.shot(own, { at: { x: s.x, z: s.z }, when: c.when, level: own.startsWith('land.') ? 1 : N.landed });
  },
  'lure starts'(c, s) { c.e.shot(`lure.${s.thing}.start`, { at: { x: s.x, z: s.z }, when: c.when }); c.mem.lure = { thing: s.thing, n: c.n }; },
  // a lure while it sounds: the radio plays; the desk bell's one ring is its start (rung here if no start was given)
  lure(c, s) {
    const thing = c.lureAt(s.x, s.z);
    if (c.e.has(`lure.${thing}`)) c.e.loop(`lure ${thing}`, `lure.${thing}`, { at: { x: s.x, z: s.z }, when: c.when });
    else if (!(c.mem.lure && c.mem.lure.thing === thing && c.n - c.mem.lure.n <= 12)) { c.e.shot(`lure.${thing}.start`, { at: { x: s.x, z: s.z }, when: c.when }); c.mem.lure = { thing, n: c.n }; }
  },
  'fire door bangs'(c, s) { c.e.shot('door.bang', { at: { x: s.x, z: s.z }, when: c.when }); },
  'in hiding'(c, s) {
    const kind = c.hideKind(s.spot), noisy = `hide.in.${kind}.noisy`;
    c.e.shot(s.noisy && c.e.has(noisy) ? noisy : `hide.in.${kind}`, { at: 'self', when: c.when, level: s.noisy ? N.hide.noisy : 1 });
  },
  'out of hiding'(c) { c.e.shot('hide.out', { at: 'self', when: c.when }); },
  // 6 AM: the night's sounds fade, the clock strikes at the front doors; a win drops the chain and plays the dawn music
  dawn(c, s) {
    c.e.end(c.when, N.dawn.clear); c.over = true;
    c.e.setDuck(1, c.when, N.music.duckTau); c.mem.duck = 1;                 // the night's music is going: the effects come back whole
    for (const who of Object.keys(N.music.clear)) if (c.mem.clear[who]) { c.e.setClear(who, 0, c.when, N.music.clearTau); c.mem.clear[who] = 0; }
    c.e.shot('dawn.chime', { at: c.frontDoors, when: c.when });
    if (s.chain) c.e.shot('dawn.chain', { at: c.frontDoors, when: c.when + N.dawn.chainAt });
    c.e.shot(s.chain ? 'music.dawn' : 'music.dawn.lost', { bus: 'music', when: c.when });
  },
  'doors unchain'(c) { c.e.shot('doors.unchain', { at: c.frontDoors, when: c.when }); },
};
const P_SIDE = N.steps.side;

// a creature's voice at its own place (its `creature` entry of the same step), or at the ear if it has none
function voice(c, who, which) {
  const g = c.e.groupOf(`creature ${who}`);
  c.e.shot(`creature.${who}.${which}`, g ? { to: g, when: c.when } : { bus: 'creatures', at: 'self', when: c.when });
}

// What the list leaves to the state of the night: the two clicks in the hand, the room's tone, lit rooms' hum,
// and the standing effects of faults. `state`: { flashlight, tablet, lit, effects } as night() gives them; any may be missing.
export function standing(c, state) {
  const e = c.e, room = c.places.roomAt(c.ear.x, c.ear.z), fx = state?.effects ?? {};
  if (state) {
    const now = { flashlight: !!state.player?.flashlight, tablet: !!state.player?.tablet }, was = c.mem.hand;
    if (was) {
      if (now.flashlight !== was.flashlight) e.shot(now.flashlight ? 'hand.flashlight.on' : 'hand.flashlight.off', { at: 'self', when: c.when });
      if (now.tablet !== was.tablet) e.shot(now.tablet ? 'hand.tablet.up' : 'hand.tablet.down', { at: 'self', when: c.when });
    }
    c.mem.hand = now;
    if (now.tablet && fx.camerasOut) e.loop('tablet static', 'hand.tablet.static', { when: c.when });      // the cameras are out: snow on the tablet
    if (state.lit) { c.lit.clear(); for (const id of listOf(state.lit)) c.lit.add(id); }
    e.setShut(fx.fireDoors ? c.fireDoor : null);                 // the fire doors swing shut while the fire panel faults
    if (fx.haze) e.loop('haze', 'bed.haze', { when: c.when, attack: N.bed.fade, release: N.bed.fade });
    for (const id of listOf(fx.water)) { const r = c.places.byId[id]; if (r) e.loop(`water ${id}`, 'bed.water', { at: c.places.nearestIn(r, c.ear.x, c.ear.z), when: c.when, attack: N.bed.fade, release: N.bed.fade }); }
  }
  // the hum of each lit room, from the nearest point of it
  for (const id of c.lit) { const r = c.places.byId[id]; if (r) e.loop(`hum ${id}`, 'light.hum', { at: c.places.nearestIn(r, c.ear.x, c.ear.z), when: c.when, level: N.hum }); }
  // the tone of the room the ear is in: one bed at a time, crossing over at a doorway
  if (c.beds && room) e.loop('bed', `bed.${N.bed.of[room.id] ?? 'back'}`, { when: c.when, attack: N.bed.fade, release: N.bed.fade });
  // the effects fall back under a warning music and under a sting, so that neither is covered
  const M = N.music, under = c.nearest == null ? 1 : 1 - lerp(M.duck[0], M.duck[1], c.nearest);
  const duck = Math.min(under, c.when < (c.mem.stingUntil ?? -1) ? M.stingDuck : 1);
  if (duck !== c.mem.duck) { e.setDuck(duck, c.when, M.duckTau); c.mem.duck = duck; }
  for (const who of Object.keys(M.clear)) {
    const dB = who in c.playing ? M.clear[who].dB : 0;
    if (dB !== (c.mem.clear[who] ?? 0)) { e.setClear(who, dB, c.when, M.clearTau); c.mem.clear[who] = dB; }
  }
}
// rooms as a list, however the state holds them: ['hall'], a Set, or { hall: true }
function listOf(v) { return !v ? [] : Array.isArray(v) ? v : v instanceof Set ? [...v] : typeof v === 'object' ? Object.keys(v).filter((k) => v[k]) : []; }
