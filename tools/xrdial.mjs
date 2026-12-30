// R530 (the lead's mail 1034 of Dec 21, 2026, job 416): when the hand must turn J3's dial, as the headset's source tells the
// night (`handPart(code, done)`, src/xr/fix.js through src/xr/input.js): 0 while the count is in the reset button's share, 1
// from the count at which the dial is due. A check of the answer alone, in node: no browser, no page, no headset. It builds
// the real src/xr/fix.js and src/xr/input.js over a made-up game (the map's own faults, a night's job, the night's parts as
// src/game/things.js grips() lists them). Includes a simulated fingertip on Reset. No rendering or headset.
//   node tools/xrdial.mjs            exit 0: every line passed
// As in tools/xrpart.mjs and tools/xrspring.mjs the data files are read as JSON; src/world/props.js is one line that gives
// the bodies this check puts on a made-up page (the dial, out from the Workshop's wall) and knows no other body.
import { register } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

register('data:text/javascript,' + encodeURIComponent(`
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
export async function load(url, context, next) {
  if (url.endsWith('.json')) return { format: 'module', shortCircuit: true, source: 'export default ' + readFileSync(fileURLToPath(url), 'utf8') + ';' };
  if (url.endsWith('/src/world/props.js')) return { format: 'module', shortCircuit: true, source: 'export const propBody = (name) => globalThis.__xrBodies?.get(name) ?? null;' };
  return next(url, context);
}`), import.meta.url);

const root = fileURLToPath(new URL('..', import.meta.url));
const THREE = await import('three');
const { XR } = await import('../src/xr/numbers.js');
const { makeFix } = await import('../src/xr/fix.js');
const { makeSource } = await import('../src/xr/input.js');
const MAP = JSON.parse(readFileSync(root + 'data/map.json', 'utf8'));
const ROOMS = JSON.parse(readFileSync(root + 'data/rooms.json', 'utf8'));

const found = []; (function walk(o) { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (typeof o.code === 'string' && /^J\d+$/.test(o.code) && Number.isFinite(o.wx)) found.push(o); else Object.values(o).forEach(walk); } })(MAP);
const jobs = found.map((j, i) => ({ i, code: j.code, x: j.x, z: j.y, wx: j.wx, wz: j.wy, secs: j.secs }));
const J = jobs.find((j) => j.code === 'J3'), S = J.secs;
let REC = null; (function walk(o) { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (o.code === 'J3' && Array.isArray(o.move)) REC ??= o; else Object.values(o).forEach(walk); } })(ROOMS);
const sum = REC.move.reduce((v, m) => v + m.share, 0), HI = REC.move[0].share / sum;      // where the record ends the button's share

// the way out from the wall, and a body of the dial that stands on it with its own z looking out
const d = Math.hypot(J.x - J.wx, J.z - J.wz), nx = (J.x - J.wx) / d, nz = (J.z - J.wz) / d, AT = [J.x, J.z];
const dialBody = (out = 0.05) => { const b = new THREE.Object3D(); b.position.set(J.wx + nx * out + nz * 0.07, 1.22, J.wz + nz * out - nx * 0.07); b.rotation.y = Math.atan2(nx, nz); b.updateMatrixWorld(true); return b; };
// the night's two parts of J3 as grips() lists them (src/game/things.js); `over`: what is changed in them
const grip = (i, over = {}) => {
  const m = REC.move[i], b = dialBody(), g = m.grip[2] + (i ? 0 : 0);
  return { code: 'J3', body: `${m.body}@J3`, kind: m.kind, back: false, at: [b.position.x + nx * g - (i ? 0 : nz * 0.14), 1.22, b.position.z + nz * g + (i ? 0 : nx * 0.14)], value: m.from, progress: 0, lo: i ? HI : 0, hi: i ? 1 : HI, inTurn: false, ...over };
};
// a game with one night: `prog` seconds of J3 paid; `parts`: what grips() gives (null: this page holds none of the bodies);
// `bodies`: false, the page knows no body of the dial
const world = ({ prog = 0, parts = null, fixedAt = -1, night = true, bodies = true, others = [] } = {}) => {
  globalThis.__xrBodies = new Map(bodies ? [['climate_dial@J3', dialBody()]] : []);
  const w = { list: parts };
  const game = {
    body: { jobs, state: {} }, live: { dt: 1 / 60 },
    things: { grips: () => [...others, ...(w.list ?? [])] },
    session: night ? { night: { jobs: jobs.map((j, idx) => ({ idx, code: j.code, secs: j.secs, prog: j.code === 'J3' ? prog : 0, fixedAt: j.code === 'J3' ? fixedAt : -1 })) } } : null,
  };
  w.game = game; w.fix = makeFix({ scene: new THREE.Scene(), game }); w.job = game.session?.night.jobs.find((j) => j.code === 'J3');
  w.picture = () => w.fix.frame({ presenting: true, dt: 1 / 72, at: AT });
  // the count as the night has it at `prog` seconds, said to the parts the way things.js says it (inTurn), then a picture
  w.at = (prog) => { w.job.prog = prog; const c = Math.min(1, prog / S); for (const g of w.list ?? []) g.inTurn = c >= g.lo && c < g.hi; w.picture(); return w.fix.state().pieces.J3; };
  return w;
};
const both = (over0 = {}, over1 = {}) => [grip(0, over0), grip(1, over1)];

let passed = 0; const failed = [];
const ok = (name, got, want) => { const same = JSON.stringify(got) === JSON.stringify(want); if (same) passed++; else failed.push(`${name}: got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`); };
// every quarter second of the fault, asked the way the night asks (src/game/body.js: left = secs - prog; done = 1 - left / secs)
const ask = (fix, prog, code = 'J3', s = S) => fix.handPart(code, 1 - Math.max(0, s - prog) / s);
const sweep = (fix) => { const out = []; for (let prog = 0; prog <= S - 0.25 + 1e-9; prog += 0.25) out.push(ask(fix, prog)); return out; };
const want = (firstEnd) => { const out = []; for (let prog = 0; prog <= S - 0.25 + 1e-9; prog += 0.25) out.push(prog < firstEnd * S - 1e-9 ? 0 : 1); return out; };
const ROW = XR.fix.jobs.J3.parts.map((q) => q.to);

ok('the record: J3 is a slide of share 3 and then a turn of share 2, 5 s', [REC.move.map((m) => [m.kind, m.body, m.share]), S, HI], [[['slide', 'climate_reset', 3], ['turn', 'climate_dial', 2]], 5, 0.6]);
ok('the row: a button to 0.6 and then a knob to 1', [XR.fix.jobs.J3.parts.map((q) => q.kind), ROW], [['button', 'knob'], [0.6, 1]]);
ok('no other row is a button and then a knob', Object.entries(XR.fix.jobs).filter(([, s]) => s.kind === 'parts' && s.parts.length === 2 && s.parts[0].kind === 'button' && s.parts[1].kind === 'knob').map(([c]) => c), ['J3']);

const t0 = Date.now();
for (const hand of ['right', 'left']) {                    // which hand holds the flashlight (the finger is the other one's)
  XR.hands.light = hand; const H = `[flashlight ${hand}] `;

  // 1. the loaded page: the night's own reset and dial, taken by the hand (after one picture), shares as the night says them
  { const w = world({ parts: both() }); w.picture(); const s = w.fix.state().pieces.J3;
    ok(H + 'loaded: the hand has the night\'s two parts, a button and a knob', [s.real, s.adopted, s.parts.map((t) => t.kind)], [true, true, ['button', 'knob']]);
    ok(H + 'loaded: every quarter of the 5 s: 12 of the button, 8 of the dial', sweep(w.fix), want(0.6));
    ok(H + 'loaded: 2.75 s paid is the button', ask(w.fix, 2.75), 0);
    ok(H + 'loaded: 3 s paid is the dial', ask(w.fix, 3), 1);
    ok(H + 'loaded: 2.5 s paid (the half) is still the button', w.fix.handPart('J3', 0.5), 0);
    ok(H + 'loaded: nothing paid is the button', w.fix.handPart('J3', 0), 0);
    ok(H + 'loaded: 4.75 s paid is the dial', ask(w.fix, 4.75), 1);
    ok(H + 'loaded: all paid, still on: the dial', w.fix.handPart('J3', 1), 1);
    // the part the hand must work is the one frame() has its turn at (step() pays only that one): the same at every quarter
    const turns = [], says = []; for (let prog = 0; prog <= S - 0.25 + 1e-9; prog += 0.25) { turns.push(w.at(prog).turn); says.push(ask(w.fix, prog)); }
    ok(H + 'loaded: the answer is the part the picture has its turn at, at every quarter', says, turns);
    ok(H + 'loaded: and that is 12 and 8', turns, want(0.6)); }

  // 2. shares that are neither halves nor 3 and 2: the handoff is where the night's `hi` is
  for (const e of [0.3, 0.7, 0.5]) { const w = world({ parts: both({ hi: e }, { lo: e }) }); w.picture();
    ok(H + `loaded ${e}: every quarter`, sweep(w.fix), want(e)); }
  // 3. the night poses the two parts but does not say their shares: the record's (3 and 2)
  { const w = world({ parts: both({ lo: undefined, hi: undefined }, { lo: undefined, hi: undefined }) }); w.picture();
    ok(H + 'shares not said: every quarter, by the record', sweep(w.fix), want(0.6)); }
  { const w = world({ parts: both({}, { hi: undefined }) }); w.picture();
    ok(H + 'one share not said: by the record, not half-told', sweep(w.fix), want(0.6)); }

  // 4. what a picture left behind is not asked; a count that goes back (the hand let go and the count fell) says the button again
  { const w = world({ prog: 0, parts: both({}, { inTurn: true, progress: 0.9 }) }); w.picture();
    ok(H + 'stale: inTurn and the dial\'s travel say the dial, the count says the button', w.fix.handPart('J3', 0.4), 0); }
  { const w = world({ prog: 3.5, parts: both() }); const s = w.at(3.5);
    ok(H + 'retake: the picture at 3.5 s has its turn at the dial', s.turn, 1);
    ok(H + 'retake: asked at 3.5 s: the dial', ask(w.fix, 3.5), 1);
    ok(H + 'retake: the count fell to 2.75 s, no picture since: the button', ask(w.fix, 2.75), 0);
    ok(H + 'retake: and the picture after it agrees', w.at(2.75).turn, 0);
    ok(H + 'retake: paid up to 3 s again: the dial', ask(w.fix, 3), 1);
    ok(H + 'retake: the picture agrees', w.at(3).turn, 1);
    const before = JSON.stringify(w.fix.state());
    for (let k = 0; k <= 20; k++) w.fix.handPart('J3', k / 20);
    ok(H + 'asking changes nothing that is kept', JSON.stringify(w.fix.state()), before); }

  // 5. a page without the room's bodies: my own button and dial, the row's ends (numbers.js: 0.6, then 1)
  { const w = world({ parts: null });
    ok(H + 'fallback: before any picture, every quarter', sweep(w.fix), want(ROW[0]));
    w.picture(); const s = w.fix.state().pieces.J3;
    ok(H + 'fallback: the hand has the row\'s own shapes', [s.real, s.adopted, s.parts.map((t) => t.kind)], [false, false, ['button', 'knob']]);
    ok(H + 'fallback: every quarter', sweep(w.fix), want(ROW[0]));
    ok(H + 'fallback: 2.75 s paid is the button', ask(w.fix, 2.75), 0);
    ok(H + 'fallback: 3 s paid is the dial', ask(w.fix, 3), 1);
    ok(H + 'fallback: 2.5 s paid (the half) is still the button', w.fix.handPart('J3', 0.5), 0);
    ok(H + 'fallback: all paid, still on: the dial', w.fix.handPart('J3', 1), 1);
    const turns = [], says = []; for (let prog = 0; prog <= S - 0.25 + 1e-9; prog += 0.25) { turns.push(w.at(prog).turn); says.push(ask(w.fix, prog)); }
    ok(H + 'fallback: the answer is the part the picture has its turn at, at every quarter', says, turns); }

  // 6. not known: null, never a guess
  { const w = world({ parts: both() }); w.picture();
    for (const [name, v] of [['no count', undefined], ['null', null], ['not a number', NaN], ['a string', '0.7'], ['less than nothing', -0.01], ['endless', Infinity]]) ok(H + `unknown: count ${name}`, w.fix.handPart('J3', v), null);
    ok(H + 'unknown: no such fault', w.fix.handPart('J99', 0.7), null);
    ok(H + 'unknown: no code', w.fix.handPart(undefined, 0.7), null); }
  { const w = world({ parts: null }); for (const [name, v] of [['no count', undefined], ['not a number', NaN], ['less than nothing', -0.01]]) ok(H + `unknown, fallback: count ${name}`, w.fix.handPart('J3', v), null); }
  const posed = (name, o, pics = 1) => { const w = world(o); for (let k = 0; k < pics; k++) w.picture(); ok(H + 'unknown: ' + name, [w.fix.handPart('J3', 0.2), w.fix.handPart('J3', 0.7)], [null, null]); return w; };
  posed('the night\'s parts posed, no picture yet (not in the hand\'s place)', { parts: both() }, 0);
  posed('the fault is fixed, loaded', { prog: 5, fixedAt: 12, parts: both() });
  posed('the fault is fixed, fallback', { prog: 5, fixedAt: 12 });
  posed('no night', { night: false, parts: both() });
  posed('one part posed', { parts: [grip(0)] });
  posed('only the dial posed', { parts: [grip(1)] });
  posed('three parts posed', { parts: [...both(), grip(1)] });
  posed('the two the other way round', { parts: [grip(1), grip(0)] });
  posed('two slides', { parts: both({}, { kind: 'slide' }) });
  posed('two turns', { parts: both({ kind: 'turn' }) });
  posed('another body for the dial', { parts: both({}, { body: 'fire_reset@J3' }) });
  posed('another body for the button', { parts: both({ body: 'climate_dial@J3' }) });
  posed('a body of another fault', { parts: both({}, { body: 'climate_dial@J10' }) });
  posed('the page knows no body of the dial (the row stays, the night\'s parts are not the hand\'s)', { parts: both(), bodies: false });
  { const far = grip(1); far.at = [far.at[0] + nz * 0.2, far.at[1], far.at[2] - nx * 0.2];      // a grip 0.2 m off the axis: a handle, not a knob
    const w = posed('a dial the hand takes as a handle', { parts: [grip(0), far] });
    ok(H + 'unknown: (that one is a handle)', w.fix.state().pieces.J3.parts.map((t) => t.kind), ['button', 'handle']); }
  // the night's list changes after a picture took it (the same first object): only what is asked NOW can tell
  { const w = world({ parts: both() }); w.picture(); w.list[1].body = 'fire_reset@J3';
    ok(H + 'unknown: the dial\'s body is another since the picture', [w.fix.handPart('J3', 0.2), w.fix.handPart('J3', 0.7)], [null, null]); }
  { const w = world({ parts: both() }); w.picture(); w.list[1].kind = 'slide';
    ok(H + 'unknown: the dial\'s kind is another since the picture', [w.fix.handPart('J3', 0.2), w.fix.handPart('J3', 0.7)], [null, null]); }
  { const w = world({ parts: both() }); w.picture(); w.list = both();
    ok(H + 'unknown: other objects of the same shape since the picture', [w.fix.handPart('J3', 0.2), w.fix.handPart('J3', 0.7)], [null, null]);
    w.picture();
    ok(H + 'and after the next picture: theirs', [w.fix.handPart('J3', 0.2), w.fix.handPart('J3', 0.7)], [0, 1]); }
  { const w = world({ parts: both() }); w.picture(); w.list = null;                             // the night's parts go
    ok(H + 'unknown: the parts are gone and no picture since', [w.fix.handPart('J3', 0.2), w.fix.handPart('J3', 0.7)], [null, null]);
    w.picture();
    ok(H + 'and after the next picture: the row', [w.fix.handPart('J3', 0.2), w.fix.handPart('J3', 0.7)], [0, 1]);
    w.list = both();
    ok(H + 'unknown: the parts come and no picture since', [w.fix.handPart('J3', 0.2), w.fix.handPart('J3', 0.7)], [null, null]);
    w.picture();
    ok(H + 'and after the next picture: the night\'s', [w.fix.handPart('J3', 0.2), w.fix.handPart('J3', 0.7)], [0, 1]); }

  // 7. every other fault says what it said: nothing of J3's rides on another code (no part of theirs is posed on this page)
  for (const parts of [both(), null]) { const w = world({ parts, others: [{ code: 'J7', kind: 'turn', lo: 0, hi: 0.9, at: [0, 0, 0], progress: 0, body: 'x' }] }); w.picture(); const P = parts ? 'loaded' : 'fallback';
    const partsAt = code => [0, 0.5, 0.6, 1].map(c => w.fix.handPart(code, c));
    for (const code of ['J1', 'J2', 'J5', 'J6', 'J7', 'J8', 'J11', 'J12']) ok(H + `${P}: no part as before: ${code}`, partsAt(code), [null, null, null, null]);
    // The wheel and hatch now offer their own instructions even when
    // no room models are loaded. Neither should ever inherit Reset.
    ok(H + P + ': reach for the rim throughout', partsAt('J4'), [0, 0, 0, 0]);
    ok(H + P + ': reach for the hatch, then the plug', partsAt('J9'), [0, 4, 4, null]);
    const row10 = XR.fix.jobs.J10.list.map((b) => b.to);
    ok(H + `${P}: J10 (its own two plain buttons) as before`, [0, 0.5, 0.6, row10[0] - 0.01, row10[0], 1].map((c) => w.fix.handPart('J10', c)), [0, 0, 0, 0, 1, 1]);
    ok(H + `${P}: another fault's part is not counted as J3's`, w.fix.handPart('J3', 0.6), 1); }

  // 8. the source carries it
  { const w = world({ parts: both() }); w.picture();
    const src = makeSource({ input: { wish: {} }, body: w.game.body, hands: {}, fix: w.fix, way: null });
    ok(H + 'source: byHand', ['J3', 'J1', 'J99'].map((c) => src.byHand(c)), [true, true, false]);
    ok(H + 'source: handPart at the handoff', [src.handPart('J3', 0.55), src.handPart('J3', 0.6)], [0, 1]);
    const b = w.game.body.state, [x,y,z] = w.fix.state().pieces.J3.parts[0].face;
    Object.assign(b, { phase: 'free', focus: { kind: 'job', o: J }, x, yaw: 0 });
    const cue = (gap, yaw = 0, done = 0) => {
      b.yaw = yaw; b.z = z + gap;
      return src.handApproach('J3', src.handPart('J3', done));
    };
    ok(H + 'ask to close the gap, not to press from a distance', [cue(.701), cue(.699)], ['closer', null]);
    ok(H + 'turn toward Reset before the last step', [cue(.8, -.8), cue(.8, .8)], ['left', 'right']);
    ok(H + 'approach the dial, not Reset, on return', [cue(.8, .8, .6), cue(.8, -.8, .6), cue(.8, 0, .6), cue(.5, 0, .6)],
      ['rightDial', 'leftDial', 'closerDial', null]);
    ok(H + 'a dial in reach or held takes priority', [3, 4, 5].map(part => src.handApproach('J3', part)), [null, null, null]);
    const tip = [x, y, z - .009], grip = [x, y, z + .1];
    ok(H + 'tracked finger reaches before the feet', w.fix.step(b, { left: { tip, grip } }, {}), true);
    ok(H + 'finger contact overrides the approach', [cue(.77, -.8), cue(.77)], [null, null]);
    w.fix.step(b, null, {});
    ok(H + 'lifted finger restores the approach', cue(.77), 'closer'); }
}

const ms = Date.now() - t0;
for (const f of failed) console.log('FAILED ' + f);
console.log(`xrdial: ${passed} passed, ${failed.length} failed, ${ms} ms (node ${process.version}; no browser)`);
process.exit(failed.length ? 1 : 0);
