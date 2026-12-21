// R517 (the lead's mail 1029 of Dec 21, 2026): which of J10's two buttons the count is in, as the headset's source tells the
// night (`handPart(code, done)`, src/xr/fix.js through src/xr/input.js). A check of the answer alone, in node: no browser, no
// page, no headset. It builds the real src/xr/fix.js and src/xr/input.js over a made-up game (the map's own faults, a night's
// job, the night's parts as src/game/things.js grips() lists them). STATED, not seen: nothing here is drawn or pressed.
//   node tools/xrpart.mjs            exit 0: every line passed
// Two things are put in the place of what a page gives: the data files are read as JSON (the page's builder does that), and
// src/world/props.js is one line that knows no body (fix.js asks it only for a button's built shape, which no answer here
// is made from).
import { register } from 'node:module';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

register('data:text/javascript,' + encodeURIComponent(`
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
export async function load(url, context, next) {
  if (url.endsWith('.json')) return { format: 'module', shortCircuit: true, source: 'export default ' + readFileSync(fileURLToPath(url), 'utf8') + ';' };
  if (url.endsWith('/src/world/props.js')) return { format: 'module', shortCircuit: true, source: 'export const propBody = () => null;' };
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
const secs = (code) => jobs.find((j) => j.code === code).secs;

// the night's two buttons of J10 as grips() lists them; `over`: what is changed in them
const grip = (i, over = {}) => ({ code: 'J10', body: i ? 'fire_reset' : 'fire_silence', kind: 'slide', back: true, at: [26.23, 1.25, i ? 38.965 : 39.035], value: 0, progress: 0, lo: i * 0.5, hi: 0.5 + i * 0.5, inTurn: false, ...over });
// a game with one night: `prog` seconds of J10 paid; `parts`: what grips() gives (null: this page holds none of the bodies)
const world = ({ prog = 0, parts = null, fixedAt = -1, night = true, others = [] } = {}) => {
  const list = parts ?? [];
  const game = {
    body: { jobs, state: {} }, live: { dt: 1 / 60 },
    things: { grips: () => [...others, ...list] },
    session: night ? { night: { jobs: jobs.map((j, idx) => ({ idx, code: j.code, secs: j.secs, prog: j.code === 'J10' ? prog : 0, fixedAt: j.code === 'J10' ? fixedAt : -1 })) } } : null,
  };
  const fix = makeFix({ scene: new THREE.Scene(), game });
  return { game, fix, list, job: game.session?.night.jobs.find((j) => j.code === 'J10') };
};

let passed = 0; const failed = [];
const ok = (name, got, want) => { const same = JSON.stringify(got) === JSON.stringify(want); if (same) passed++; else failed.push(`${name}: got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`); };
// every quarter second of the fault, asked the way the night asks (src/game/body.js: left = secs - prog; done = 1 - left / secs)
const sweep = (fix, code = 'J10') => { const s = secs(code), out = []; for (let prog = 0; prog <= s - 0.25 + 1e-9; prog += 0.25) { const left = Math.max(0, s - prog); out.push(fix.handPart(code, 1 - left / s)); } return out; };
const want = (firstEnd, s = 5) => { const out = []; for (let prog = 0; prog <= s - 0.25 + 1e-9; prog += 0.25) out.push(prog < firstEnd * s - 1e-9 ? 0 : 1); return out; };

const t0 = Date.now();
for (const hand of ['right', 'left']) {                    // which hand holds the flashlight (the finger is the other one's)
  XR.hands.light = hand; const H = `[flashlight ${hand}] `;

  // 1. the night's own two buttons, shares as the night says them (2.5 s and 2.5 s)
  { const w = world({ parts: [grip(0), grip(1)] });
    ok(H + 'real: every quarter of the 5 s', sweep(w.fix), want(0.5));
    ok(H + 'real: 2.25 s paid is Silence', w.fix.handPart('J10', 1 - 2.75 / 5), 0);
    ok(H + 'real: 2.5 s paid is Reset', w.fix.handPart('J10', 1 - 2.5 / 5), 1);
    ok(H + 'real: nothing paid is Silence', w.fix.handPart('J10', 0), 0);
    ok(H + 'real: 4.75 s paid is Reset', w.fix.handPart('J10', 1 - 0.25 / 5), 1);
    ok(H + 'real: all paid, still on: the last part', w.fix.handPart('J10', 1), 1); }

  // 2. the same, shares that are not halves: the handoff is where the night's `hi` is
  { const w = world({ parts: [grip(0, { lo: 0, hi: 0.3 }), grip(1, { lo: 0.3, hi: 1 })] });
    ok(H + 'real 0.3: every quarter', sweep(w.fix), want(0.3));
    ok(H + 'real 0.3: 1.25 s is Silence', w.fix.handPart('J10', 0.25), 0);
    ok(H + 'real 0.3: 1.5 s is Reset', w.fix.handPart('J10', 0.3), 1);
    ok(H + 'real 0.3: 2 s (before half) is Reset', w.fix.handPart('J10', 0.4), 1); }
  { const w = world({ parts: [grip(0, { lo: 0, hi: 0.7 }), grip(1, { lo: 0.7, hi: 1 })] });
    ok(H + 'real 0.7: every quarter', sweep(w.fix), want(0.7));
    ok(H + 'real 0.7: 2.5 s (half) is still Silence', w.fix.handPart('J10', 0.5), 0); }

  // 3. what a picture left behind is not asked: `inTurn`, how far a button is in, and the turn of the picture before
  { const w = world({ prog: 0, parts: [grip(0, { inTurn: true, progress: 0.9 }), grip(1)] });
    ok(H + 'stale: inTurn and travel say Silence, the count says Reset', w.fix.handPart('J10', 0.5), 1);
    w.fix.frame({ presenting: true, dt: 1 / 72, at: [26.9, 39] });
    ok(H + 'stale: the picture before had its turn at Silence', w.fix.state().pieces.J10.turn, 0);
    ok(H + 'stale: asked after that picture at 2.5 s paid: Reset', w.fix.handPart('J10', 0.5), 1);
    ok(H + 'stale: and at 2.25 s paid: Silence', w.fix.handPart('J10', 0.45), 0); }
  { const w = world({ prog: 3, parts: [grip(0), grip(1, { inTurn: true, progress: 0.2 })] });
    w.fix.frame({ presenting: true, dt: 1 / 72, at: [26.9, 39] });
    ok(H + 'stale: the picture before had its turn at Reset', w.fix.state().pieces.J10.turn, 1);
    ok(H + 'stale: inTurn and the picture before say Reset, the count says Silence', w.fix.handPart('J10', 0.25), 0); }

  // 4. first presentation, and coming back to the panel at Reset: asked before any picture of this page was drawn
  { const w = world({ prog: 0, parts: [grip(0), grip(1)] });
    ok(H + 'first: no picture yet, nothing paid', w.fix.handPart('J10', 0), 0); }
  { const w = world({ prog: 3, parts: [grip(0), grip(1)] });
    ok(H + 'back at Reset: no picture yet, 3 s paid', w.fix.handPart('J10', 1 - 2 / 5), 1);
    const before = JSON.stringify(w.fix.state());
    for (let k = 0; k < 20; k++) w.fix.handPart('J10', k / 20);
    ok(H + 'asking changes nothing that is kept', JSON.stringify(w.fix.state()), before);
    w.fix.frame({ presenting: true, dt: 1 / 72, at: [26.9, 39] });
    ok(H + 'back at Reset: after the first picture', w.fix.handPart('J10', 1 - 2 / 5), 1); }

  // 5. the night poses the two buttons but does not say their shares: the record's (data/rooms.json: alike)
  { const w = world({ parts: [grip(0, { lo: undefined, hi: undefined }), grip(1, { lo: undefined, hi: undefined })] });
    ok(H + 'shares not said: every quarter, by the record', sweep(w.fix), want(0.5)); }
  { const w = world({ parts: [grip(0), grip(1, { hi: undefined })] });
    ok(H + 'one share not said: by the record, not half-told', sweep(w.fix), want(0.5)); }

  // 6. a page without the room's bodies: my own two buttons, the row's ends (numbers.js: 0.8, then 1: 4 s and 1 s)
  { const w = world({ parts: null }), row = XR.fix.jobs.J10.list.map((b) => b.to);
    ok(H + 'fallback: the row is 0.8 then 1', row, [0.8, 1]);
    ok(H + 'fallback: every quarter', sweep(w.fix), want(row[0]));
    ok(H + 'fallback: 3.75 s paid is Silence', w.fix.handPart('J10', 1 - 1.25 / 5), 0);
    ok(H + 'fallback: 4 s paid is Reset', w.fix.handPart('J10', 1 - 1 / 5), 1);
    ok(H + 'fallback: 2.5 s paid (half) is still Silence', w.fix.handPart('J10', 0.5), 0);
    ok(H + 'fallback: first presentation, nothing paid', w.fix.handPart('J10', 0), 0);
    w.fix.frame({ presenting: true, dt: 1 / 72, at: [26.9, 39] });
    ok(H + 'fallback: after a picture, 4 s paid', w.fix.handPart('J10', 0.8), 1); }

  // 7. not known: null, never a guess
  { const w = world({ parts: [grip(0), grip(1)] });
    for (const [name, v] of [['no count', undefined], ['null', null], ['not a number', NaN], ['a string', '0.5'], ['less than nothing', -0.01], ['endless', Infinity]]) ok(H + `unknown: count ${name}`, w.fix.handPart('J10', v), null);
    ok(H + 'unknown: no such fault', w.fix.handPart('J99', 0.5), null);
    ok(H + 'unknown: no code', w.fix.handPart(undefined, 0.5), null);
    for (const code of ['J1', 'J7', 'J5', 'J6', 'J11', 'J12', 'J2', 'J4', 'J8', 'J9']) ok(H + `not two buttons in turn: ${code}`, w.fix.handPart(code, 0.5), null);
    // (R530) J3 is a button and then a dial and has an answer of its own (tools/xrdial.mjs); this page poses no part of it: the row's 0.6
    ok(H + 'J3, a button and then a dial: its own answer (R530)', [w.fix.handPart('J3', 0.5), w.fix.handPart('J3', 0.6)], [0, 1]); }
  ok(H + 'unknown: the fault is fixed', world({ prog: 5, fixedAt: 12, parts: [grip(0), grip(1)] }).fix.handPart('J10', 1), null);
  ok(H + 'unknown: fixed, fallback', world({ prog: 5, fixedAt: 12 }).fix.handPart('J10', 0.9), null);
  ok(H + 'unknown: no night', world({ night: false, parts: [grip(0), grip(1)] }).fix.handPart('J10', 0.5), null);
  ok(H + 'unknown: one part posed', world({ parts: [grip(0)] }).fix.handPart('J10', 0.6), null);
  ok(H + 'unknown: three parts posed', world({ parts: [grip(0), grip(1), grip(1)] }).fix.handPart('J10', 0.6), null);
  ok(H + 'unknown: a part that is no button', world({ parts: [grip(0), grip(1, { kind: 'turn' })] }).fix.handPart('J10', 0.6), null);
  ok(H + 'other faults\' parts are not counted as J10\'s', world({ parts: [grip(0), grip(1)], others: [{ code: 'J7', kind: 'turn', lo: 0, hi: 0.9, at: [0, 0, 0], progress: 0, body: 'x' }] }).fix.handPart('J10', 0.5), 1);

  // 8. what was there stays: the hand's faults are still the hand's, and the source carries both lines
  { const w = world({ parts: [grip(0), grip(1)] });
    ok(H + 'byHand as before', ['J1', 'J7', 'J10', 'J99'].map((c) => w.fix.byHand(c)), [true, true, true, false]);
    const src = makeSource({ input: { wish: {} }, body: w.game.body, hands: {}, fix: w.fix, way: null });
    ok(H + 'source: byHand', ['J1', 'J7', 'J10', 'J99'].map((c) => src.byHand(c)), [true, true, true, false]);
    ok(H + 'source: handPart at the handoff', [src.handPart('J10', 0.45), src.handPart('J10', 0.5)], [0, 1]);
    ok(H + 'source: J1 and J7 have no part', [src.handPart('J1', 0.5), src.handPart('J7', 0.5)], [null, null]);
    const bare = makeSource({ input: { wish: {} }, body: w.game.body, hands: {}, fix: null, way: null });
    ok(H + 'source without the hand\'s faults: neither line', [bare.byHand, bare.handPart], [undefined, undefined]); }
}

const ms = Date.now() - t0;
for (const f of failed) console.log('FAILED ' + f);
console.log(`xrpart: ${passed} passed, ${failed.length} failed, ${ms} ms (node ${process.version}; no browser)`);
process.exit(failed.length ? 1 : 0);
