// R532 (the lead's mail 1035 of Dec 21, 2026): which of J8's two parts the hand must work, as the headset's source tells the
// night (`handPart(code, done)`, src/xr/fix.js through src/xr/input.js): 0 while the count is in the window leaf's share, 1
// from the count at which the leaf is shut and the latch is due. Only where the night poses the room's own leaf and latch and
// the hand has taken them (a handle, then a knob); on a page without those bodies the two plain slides of mine that stand in
// are never answered for (null, as before). A check of the answer alone, in node: no browser, no page, no headset. It builds
// the real src/xr/fix.js and src/xr/input.js over a made-up game (the map's own faults, a night's job, the night's parts as
// src/game/things.js grips() lists them). STATED, not seen: nothing here is drawn, held or turned.
//   node tools/xrlatch.mjs            exit 0: every line passed
// As in tools/xrdial.mjs the data files are read as JSON; src/world/props.js is one line that gives the bodies this check
// puts on a made-up page (the leaf and the latch where data/props.json places them) and knows no other body.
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

const found = []; (function walk(o) { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (typeof o.code === 'string' && /^J\d+$/.test(o.code) && Number.isFinite(o.wx)) found.push(o); else Object.values(o).forEach(walk); } })(MAP);
const jobs = found.map((j, i) => ({ i, code: j.code, x: j.x, z: j.y, wx: j.wx, wz: j.wy, secs: j.secs }));
const PROPS = JSON.parse(readFileSync(root + 'data/props.json', 'utf8'));
const LIVE = (await import('../data/rooms.json')).default;          // the very object src/xr/fix.js reads the record from
const J = jobs.find((j) => j.code === 'J8'), S = J.secs;
let REC = null; (function walk(o) { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (o.code === 'J8' && Array.isArray(o.move)) REC ??= o; else Object.values(o).forEach(walk); } })(LIVE);
const sum = REC.move.reduce((v, m) => v + m.share, 0), HI = REC.move[0].share / sum;      // where the record ends the leaf's share
const AT = [J.x, J.z];

// a body where data/props.json places it for J8 (its `rot`: degrees about the upright)
const body = (name) => { const q = PROPS[name].place.find((l) => l.code === 'J8'), b = new THREE.Object3D(); b.position.set(q.x, q.y, q.z); b.rotation.y = (q.rot * Math.PI) / 180; b.updateMatrixWorld(true); return b; };
// the night's two parts of J8 as grips() lists them (src/game/things.js); the grip: the record's own, from the body's place;
// `over`: what is changed in them
const grip = (i, over = {}) => {
  const m = REC.move[i], at = body(m.body).localToWorld(new THREE.Vector3(...m.grip)).toArray();
  return { code: 'J8', body: `${m.body}@J8`, kind: m.kind, back: false, at, value: m.from, progress: 0, lo: i ? HI : 0, hi: i ? 1 : HI, inTurn: false, ...over };
};
// a game with one night: `prog` seconds of J8 paid; `parts`: what grips() gives (null: this page holds none of the bodies);
// `bodies`: false, the page knows no body of the leaf or the latch
const world = ({ prog = 0, parts = null, fixedAt = -1, night = true, bodies = true, others = [] } = {}) => {
  globalThis.__xrBodies = new Map(bodies ? REC.move.map((m) => [`${m.body}@J8`, body(m.body)]) : []);
  const w = { list: parts };
  const game = {
    body: { jobs, state: {} }, live: { dt: 1 / 60 },
    things: { grips: () => [...others, ...(w.list ?? [])] },
    session: night ? { night: { jobs: jobs.map((j, idx) => ({ idx, code: j.code, secs: j.secs, prog: j.code === 'J8' ? prog : 0, fixedAt: j.code === 'J8' ? fixedAt : -1 })) } } : null,
  };
  w.game = game; w.fix = makeFix({ scene: new THREE.Scene(), game }); w.job = game.session?.night.jobs.find((j) => j.code === 'J8');
  w.picture = () => w.fix.frame({ presenting: true, dt: 1 / 72, at: AT });
  // the count as the night has it at `prog` seconds, said to the parts the way things.js says it (inTurn), then a picture
  w.at = (prog) => { w.job.prog = prog; const c = Math.min(1, prog / S); for (const g of w.list ?? []) g.inTurn = c >= g.lo && c < g.hi; w.picture(); return w.fix.state().pieces.J8; };
  return w;
};
const both = (over0 = {}, over1 = {}) => [grip(0, over0), grip(1, over1)];

let passed = 0; const failed = [];
const ok = (name, got, want) => { const same = JSON.stringify(got) === JSON.stringify(want); if (same) passed++; else failed.push(`${name}: got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`); };
// every quarter second of the fault, asked the way the night asks (src/game/body.js: left = secs - prog; done = 1 - left / secs)
const ask = (fix, prog, code = 'J8', s = S) => fix.handPart(code, 1 - Math.max(0, s - prog) / s);
const Q = []; for (let prog = 0; prog <= S - 0.25 + 1e-9; prog += 0.25) Q.push(prog);
const sweep = (fix) => Q.map((prog) => ask(fix, prog));
const want = (firstEnd) => Q.map((prog) => (prog < firstEnd * S - 1e-9 ? 0 : 1));
const NONE = Q.map(() => null), two = (fix) => [fix.handPart('J8', 0.2), fix.handPart('J8', 0.9)];
const ROW = XR.fix.jobs.J8.parts;

ok('the record: J8 is two turns that stay, the leaf of share 2 and then the latch of share 1, 3 s', [REC.move.map((m) => [m.kind, m.body, m.share, m.back === true]), S, Math.round(HI * 1e6)], [[['turn', 'window_leaf', 2, false], ['turn', 'window_latch', 1, false]], 3, 666667]);
ok('the row: two slides of mine', [XR.fix.jobs.J8.kind, ROW.map((q) => q.kind)], ['moves', ['slide', 'slide']]);
ok('no other row is two slides', Object.entries(XR.fix.jobs).filter(([, s]) => Array.isArray(s.parts) && s.parts.length === 2 && s.parts.every((q) => q.kind === 'slide')).map(([c]) => c), ['J8']);
ok('the quarters asked: 12, by the record 8 of the leaf and 4 of the latch', [Q.length, want(HI).filter((v) => v === 0).length], [12, 8]);

const t0 = Date.now();
for (const hand of ['right', 'left']) {                    // which hand holds the flashlight (the other one does the work)
  XR.hands.light = hand; const H = `[flashlight ${hand}] `;

  // 1. the loaded page: the night's own leaf and latch, taken by the hand (after one picture), shares as the night says them
  { const w = world({ parts: both() }); w.picture(); const s = w.fix.state().pieces.J8;
    ok(H + 'loaded: the hand has the night\'s two parts, a handle and a knob', [s.real, s.adopted, s.parts.map((t) => t.kind)], [true, true, ['handle', 'knob']]);
    ok(H + 'loaded: every quarter of the 3 s: 8 of the leaf, 4 of the latch', sweep(w.fix), want(HI));
    ok(H + 'loaded: 1.75 s paid is the leaf', ask(w.fix, 1.75), 0);
    ok(H + 'loaded: 2 s paid is the latch', ask(w.fix, 2), 1);
    ok(H + 'loaded: 1.5 s paid (the half) is still the leaf', w.fix.handPart('J8', 0.5), 0);
    ok(H + 'loaded: nothing paid is the leaf', w.fix.handPart('J8', 0), 0);
    ok(H + 'loaded: 2.75 s paid is the latch', ask(w.fix, 2.75), 1);
    ok(H + 'loaded: all paid, still on: the latch', w.fix.handPart('J8', 1), 1);
    // the part the hand must work is the one frame() has its turn at: the same at every quarter
    const turns = [], says = []; for (const prog of Q) { turns.push(w.at(prog).turn); says.push(ask(w.fix, prog)); }
    ok(H + 'loaded: the answer is the part the picture has its turn at, at every quarter', says, turns);
    ok(H + 'loaded: and that is 8 and 4', turns, want(HI)); }

  // 2. shares that are neither halves nor 2 and 1: the handoff is where the night's `hi` is
  for (const e of [0.25, 0.5, 0.75]) { const w = world({ parts: both({ hi: e }, { lo: e }) }); w.picture();
    ok(H + `loaded ${e}: every quarter`, sweep(w.fix), want(e)); }
  // 3. the night poses the two parts but does not say their shares: the record's (2 and 1), not the row's `ends`
  { const w = world({ parts: both({ lo: undefined, hi: undefined }, { lo: undefined, hi: undefined }) }); w.picture();
    ok(H + 'shares not said: every quarter, by the record', sweep(w.fix), want(HI)); }
  { const w = world({ parts: both({}, { hi: undefined }) }); w.picture();
    ok(H + 'one share not said: by the record, not half-told', sweep(w.fix), want(HI)); }
  { const keep = REC.move.map((m) => m.share); REC.move[0].share = 1; REC.move[1].share = 3;      // another record: the leaf a quarter
    const w = world({ parts: both({ lo: undefined, hi: undefined }, { lo: undefined, hi: undefined }) }); w.picture();
    ok(H + 'shares not said, a record of 1 and 3: every quarter by THAT record (the row\'s two thirds are not asked)', sweep(w.fix), want(0.25));
    REC.move.forEach((m, i) => { m.share = keep[i]; }); }

  // 4. what a picture left behind is not asked; a count that goes back (the hand let go and the count fell) says the leaf again
  { const w = world({ prog: 0, parts: both({ progress: 1 }, { inTurn: true, progress: 0.9 }) }); w.picture();
    ok(H + 'stale: inTurn and the parts\' travel say the latch, the count says the leaf', w.fix.handPart('J8', 0.4), 0); }
  { const w = world({ prog: 2.25, parts: both() }); const s = w.at(2.25);
    ok(H + 'retake: the picture at 2.25 s has its turn at the latch', s.turn, 1);
    ok(H + 'retake: asked at 2.25 s: the latch', ask(w.fix, 2.25), 1);
    ok(H + 'retake: the count fell to 1.75 s, no picture since: the leaf', ask(w.fix, 1.75), 0);
    ok(H + 'retake: and the picture after it agrees', w.at(1.75).turn, 0);
    ok(H + 'retake: paid up to 2 s again: the latch', ask(w.fix, 2), 1);
    ok(H + 'retake: the picture agrees', w.at(2).turn, 1);
    const before = JSON.stringify(w.fix.state());
    for (let k = 0; k <= 20; k++) w.fix.handPart('J8', k / 20);
    ok(H + 'asking changes nothing that is kept', JSON.stringify(w.fix.state()), before); }

  // 5. a page without the room's bodies: my two plain slides stand in, and they are NEVER answered for (as before: null)
  { const w = world({ parts: null });
    ok(H + 'fallback: before any picture, every quarter: no answer', sweep(w.fix), NONE);
    w.picture(); const s = w.fix.state().pieces.J8;
    ok(H + 'fallback: the hand has the row\'s own two slides', [s.real, s.adopted, s.parts.map((t) => t.kind)], [false, false, ['slide', 'slide']]);
    ok(H + 'fallback: every quarter: no answer', sweep(w.fix), NONE);
    const turns = []; for (const prog of Q) { turns.push(w.at(prog).turn); }
    ok(H + 'fallback: (the picture has its own turn there, 8 and 4, and still no answer is made of it)', [turns, sweep(w.fix)], [want(ROW[0].ends), NONE]);
    ok(H + 'fallback: all paid, nothing paid, the half: no answer', [1, 0, 0.5].map((c) => w.fix.handPart('J8', c)), [null, null, null]); }
  { const w = world({ parts: both(), bodies: false }); w.picture(); const s = w.fix.state().pieces.J8;      // the parts are listed and the page has no body of them
    ok(H + 'fallback: parts listed, no body on the page: the row stays', [s.real, s.parts.map((t) => t.kind)], [false, ['slide', 'slide']]);
    ok(H + 'fallback: and every quarter: no answer', sweep(w.fix), NONE); }

  // 6. not known: null, never a guess
  { const w = world({ parts: both() }); w.picture();
    for (const [name, v] of [['no count', undefined], ['null', null], ['not a number', NaN], ['a string', '0.7'], ['less than nothing', -0.01], ['endless', Infinity]]) ok(H + `unknown: count ${name}`, w.fix.handPart('J8', v), null);
    ok(H + 'unknown: no such fault', w.fix.handPart('J99', 0.7), null);
    ok(H + 'unknown: no code', w.fix.handPart(undefined, 0.7), null); }
  const posed = (name, o, pics = 1) => { const w = world(o); for (let k = 0; k < pics; k++) w.picture(); ok(H + 'unknown: ' + name, two(w.fix), [null, null]); return w; };
  posed('the night\'s parts posed, no picture yet (not in the hand\'s place)', { parts: both() }, 0);
  posed('the fault is fixed, loaded', { prog: 3, fixedAt: 12, parts: both() });
  posed('the fault is fixed, fallback', { prog: 3, fixedAt: 12 });
  posed('no night', { night: false, parts: both() });
  posed('one part posed', { parts: [grip(0)] });
  posed('only the latch posed', { parts: [grip(1)] });
  posed('three parts posed', { parts: [...both(), grip(1)] });
  posed('the two the other way round', { parts: [grip(1), grip(0)] });
  posed('the leaf a slide', { parts: both({ kind: 'slide' }) });
  posed('the latch a slide', { parts: both({}, { kind: 'slide' }) });
  posed('two slides (the night\'s own, not mine)', { parts: both({ kind: 'slide' }, { kind: 'slide' }) });
  posed('a leaf that goes back by itself', { parts: both({ back: true }) });
  posed('a latch that goes back by itself', { parts: both({}, { back: true }) });
  posed('another body for the latch', { parts: both({}, { body: 'window_leaf@J8' }) });
  posed('another body for the leaf', { parts: both({ body: 'window_latch@J8' }) });
  posed('a body of another fault', { parts: both({}, { body: 'window_latch@J7' }) });
  { const near = grip(0), ax = body('window_leaf').position; near.at = [ax.x - 0.05, near.at[1], ax.z];      // a grip 5 cm off the leaf's axis: a knob
    const w = posed('a leaf the hand takes as a knob', { parts: [near, grip(1)] });
    ok(H + 'unknown: (those are two knobs)', w.fix.state().pieces.J8.parts.map((t) => t.kind), ['knob', 'knob']); }
  { const far = grip(1); far.at = [far.at[0] + 0.2, far.at[1], far.at[2]];                                    // a grip 0.2 m further off the latch's axis: a handle
    const w = posed('a latch the hand takes as a handle', { parts: [grip(0), far] });
    ok(H + 'unknown: (those are two handles)', w.fix.state().pieces.J8.parts.map((t) => t.kind), ['handle', 'handle']); }
  // the night's list changes after a picture took it (the same first object): only what is asked NOW can tell
  for (const [name, change] of [
    ['the latch\'s body is another', (w) => { w.list[1].body = 'window_leaf@J8'; }], ['the leaf\'s body is another', (w) => { w.list[0].body = 'window_latch@J8'; }],
    ['the latch\'s kind is another', (w) => { w.list[1].kind = 'slide'; }], ['the leaf\'s kind is another', (w) => { w.list[0].kind = 'slide'; }],
    ['the latch goes back', (w) => { w.list[1].back = true; }], ['the leaf goes back', (w) => { w.list[0].back = true; }],
    ['a third part is listed', (w) => { w.list.push(grip(1)); }], ['the latch is no longer listed', (w) => { w.list.pop(); }],
  ]) { const w = world({ parts: both() }); w.picture(); ok(H + `(before: ${name})`, two(w.fix), [0, 1]); change(w); ok(H + `unknown: ${name} since the picture`, two(w.fix), [null, null]); }
  // the record changes after a picture took it (data that does not go with what the hand has): null
  for (const [name, i, key, v] of [['the record\'s leaf is a slide', 0, 'kind', 'slide'], ['the record\'s latch is a slide', 1, 'kind', 'slide'], ['the record\'s leaf goes back', 0, 'back', true], ['the record\'s latch goes back', 1, 'back', true], ['the record\'s latch is another body', 1, 'body', 'window_leaf'], ['the record\'s leaf is another body', 0, 'body', 'window_latch']]) {
    const w = world({ parts: both() }); w.picture(); const had = Object.hasOwn(REC.move[i], key), keep = REC.move[i][key];
    REC.move[i][key] = v; ok(H + `unknown: ${name} since the picture`, two(w.fix), [null, null]);
    if (had) REC.move[i][key] = keep; else delete REC.move[i][key];
    ok(H + `(and with the record as it was: ${name})`, two(w.fix), [0, 1]); }
  { const w = world({ parts: both() }); w.picture(); const keep = REC.move; REC.move = [...keep];                // (the record's list as fix.js holds it is the old one: the same lines)
    ok(H + 'the record\'s lines are the same objects: still answered', two(w.fix), [0, 1]); REC.move = keep; }
  { const w = world({ parts: both() }); w.picture(); w.list = both();
    ok(H + 'unknown: other objects of the same shape since the picture', two(w.fix), [null, null]);
    w.picture();
    ok(H + 'and after the next picture: theirs', two(w.fix), [0, 1]); }
  { const w = world({ parts: both() }); w.picture(); w.list = null;                             // the night's parts go
    ok(H + 'unknown: the parts are gone and no picture since', two(w.fix), [null, null]);
    w.picture();
    ok(H + 'and after the next picture: the row, and no answer', two(w.fix), [null, null]);
    w.list = both();
    ok(H + 'unknown: the parts come and no picture since', two(w.fix), [null, null]);
    w.picture();
    ok(H + 'and after the next picture: the night\'s', two(w.fix), [0, 1]); }
  { const w = world({ prog: 2.5, parts: both() }); w.at(2.5); ok(H + '(on, 2.5 s: the latch)', ask(w.fix, 2.5), 1);
    w.job.fixedAt = 80; ok(H + 'unknown: fixed since the picture', two(w.fix), [null, null]);
    w.job.fixedAt = -1; w.job.prog = 0; ok(H + 'on again, nothing paid, no picture since: the leaf', ask(w.fix, 0), 0); }

  // 7. every other fault says what it said: nothing of J8's rides on another code (no part of theirs is posed on this page)
  for (const parts of [both(), null]) { const w = world({ parts, others: [{ code: 'J7', kind: 'turn', lo: 0, hi: 0.9, at: [0, 0, 0], progress: 0, body: 'x' }] }); w.picture(); const P = parts ? 'loaded' : 'fallback';
    for (const code of ['J1', 'J2', 'J4', 'J5', 'J6', 'J7', 'J9', 'J11', 'J12']) ok(H + `${P}: no part as before: ${code}`, [0, 0.5, 0.6, 2 / 3, 1].map((c) => w.fix.handPart(code, c)), [null, null, null, null, null]);
    const row10 = XR.fix.jobs.J10.list.map((b) => b.to), row3 = XR.fix.jobs.J3.parts.map((q) => q.to);
    ok(H + `${P}: J10 (its own two plain buttons) as before`, [0, 0.5, 0.6, row10[0] - 0.01, row10[0], 1].map((c) => w.fix.handPart('J10', c)), [0, 0, 0, 0, 1, 1]);
    ok(H + `${P}: J3 (its own button and dial) as before`, [0, 0.5, row3[0] - 0.01, row3[0], 2 / 3, 1].map((c) => w.fix.handPart('J3', c)), [0, 0, 0, 1, 1, 1]);
    ok(H + `${P}: another fault's part is not counted as J8's`, w.fix.handPart('J8', 0.7), parts ? 1 : null); }
  // parts of J8's shape under another code are not J8's, and J8's own are not another's
  { const w = world({ parts: null, others: both().map((g) => ({ ...g, code: 'J9' })) }); w.picture();
    ok(H + 'a leaf and a latch listed for J9: neither J8 nor J9 is answered', [two(w.fix), w.fix.handPart('J9', 0.2), w.fix.handPart('J9', 0.9)], [[null, null], null, null]); }

  // 8. the source carries it
  { const w = world({ parts: both() }); w.picture();
    const src = makeSource({ input: { wish: {} }, body: w.game.body, hands: {}, fix: w.fix, way: null });
    ok(H + 'source: byHand', ['J8', 'J1', 'J99'].map((c) => src.byHand(c)), [true, true, false]);
    ok(H + 'source: handPart at the handoff', [src.handPart('J8', 0.66), src.handPart('J8', 2 / 3)], [0, 1]); }
  { const w = world({ parts: null }); w.picture();
    const src = makeSource({ input: { wish: {} }, body: w.game.body, hands: {}, fix: w.fix, way: null });
    ok(H + 'source, fallback: no answer', [src.handPart('J8', 0.2), src.handPart('J8', 0.9)], [null, null]); }
}

const ms = Date.now() - t0;
for (const f of failed) console.log('FAILED ' + f);
console.log(`xrlatch: ${passed} passed, ${failed.length} failed, ${ms} ms (node ${process.version}; no browser)`);
process.exit(failed.length ? 1 : 0);
