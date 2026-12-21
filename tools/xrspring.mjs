// R519 (the lead's mail of Dec 21, 2026, job 412): `handPart(code, done)` says 0 for the Staff room's own handset (J2), the
// one part that goes back by itself, and only where the page really has that part in the hand's place for a fault that is
// on. Everything else is what it was (tools/xrpart.mjs, R517, is run beside this and not changed). A check of the answer
// alone, in node: no browser, no page, no headset. STATED, not seen: nothing here is drawn, taken or lifted.
//   node tools/xrspring.mjs          exit 0: every line passed
// As in tools/xrpart.mjs the data files are read as JSON; src/world/props.js is one line that gives the bodies this check
// puts on a made-up page (the phone's handset where data/props.json places it) and knows no other body.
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
const PROPS = JSON.parse(readFileSync(root + 'data/props.json', 'utf8'));

const found = []; (function walk(o) { if (Array.isArray(o)) o.forEach(walk); else if (o && typeof o === 'object') { if (typeof o.code === 'string' && /^J\d+$/.test(o.code) && Number.isFinite(o.wx)) found.push(o); else Object.values(o).forEach(walk); } })(MAP);
const jobs = found.map((j, i) => ({ i, code: j.code, x: j.x, z: j.y, wx: j.wx, wz: j.wy, secs: j.secs }));
const secs = (code) => jobs.find((j) => j.code === code).secs;

// the record's own line of J2 and where the page stands its handset (read, not written here)
let REC = null; for (const r of Object.values(ROOMS)) for (const l of r?.own_things ?? []) if (l?.code === 'J2' && Array.isArray(l.move)) REC ??= l.move;
const PLACE = PROPS.phone_handset.place.find((q) => q.code === 'J2');
const body = () => { const b = new THREE.Object3D(); b.position.set(PLACE.x, PLACE.y, PLACE.z); b.rotation.y = THREE.MathUtils.degToRad(PLACE.rot); b.updateMatrixWorld(true); return b; };
// where the handset's grip is in the world at rest
const gripAt = (g = REC[0].grip) => body().localToWorld(new THREE.Vector3(g[0], g[1], g[2])).toArray();
// the night's one part of J2 as grips() lists it; `over`: what is changed in it
const part = (over = {}) => ({ code: 'J2', body: 'phone_handset@J2', kind: 'turn', back: true, at: gripAt(), value: 0, progress: 0, lo: 0, hi: 1, inTurn: false, ...over });
// J10's two buttons, as tools/xrpart.mjs has them
const button = (i) => ({ code: 'J10', body: i ? 'fire_reset' : 'fire_silence', kind: 'slide', back: true, at: [26.23, 1.25, i ? 38.965 : 39.035], value: 0, progress: 0, lo: i * 0.5, hi: 0.5 + i * 0.5, inTurn: false });
// a game with one night. parts: what grips() gives; page: is the handset's body on this page; pictures: frames drawn first
const world = ({ parts = [part()], prog = 0, fixedAt = -1, night = true, page = true, pictures = 1 } = {}) => {
  globalThis.__xrBodies = new Map(page ? [['phone_handset@J2', body()]] : []);
  const list = [...parts];
  const game = {
    body: { jobs, state: {} }, live: { dt: 1 / 60 },
    things: { grips: () => list },
    session: night ? { night: { jobs: jobs.map((j, idx) => ({ idx, code: j.code, secs: j.secs, prog: j.code === 'J2' ? prog : 0, fixedAt: j.code === 'J2' ? fixedAt : -1 })) } } : null,
  };
  const fix = makeFix({ scene: new THREE.Scene(), game });
  const draw = () => fix.frame({ presenting: true, dt: 1 / 72, at: [42.9, 2.2] });
  for (let k = 0; k < pictures; k++) draw();
  return { game, fix, list, draw, job: game.session?.night.jobs.find((j) => j.code === 'J2'), piece: () => fix.state().pieces.J2 };
};

let passed = 0; const failed = [];
const ok = (name, got, want) => { const same = JSON.stringify(got) === JSON.stringify(want); if (same) passed++; else failed.push(`${name}: got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`); };
const near = (name, got, want, by) => { if (Number.isFinite(got) && Math.abs(got - want) <= by) passed++; else failed.push(`${name}: got ${got}, wanted ${want} within ${by}`); };
// every quarter second of the fault, asked the way the night asks (src/game/body.js: left = secs - prog; done = 1 - left / secs)
const sweep = (fix, code) => { const s = secs(code), out = []; for (let prog = 0; prog <= s - 0.25 + 1e-9; prog += 0.25) out.push(fix.handPart(code, 1 - Math.max(0, s - prog) / s)); return out; };
const all = (v, code = 'J2') => Array(Math.round(secs(code) / 0.25)).fill(v);

const t0 = Date.now();
ok('the record: J2 is one turn that goes back', [REC.length, REC[0].kind, REC[0].back, REC[0].body], [1, 'turn', true, 'phone_handset']);
ok('the row: J2 is my handset', XR.fix.jobs.J2.kind, 'handset');
for (const hand of ['right', 'left']) {                    // which hand holds the flashlight
  XR.hands.light = hand; const H = `[flashlight ${hand}] `;

  // 1. the room's own handset, on the page, posed by the night, the fault on: part 0, at every count
  { const w = world(), s = w.piece();
    ok(H + 'actual: taken as the night\'s own part, a handle', [s.real, s.adopted, s.parts.length, s.parts[0].kind], [true, true, 1, 'handle']);
    near(H + 'actual: grip 0.269 m from its hinge', s.parts[0].radius, Math.hypot(REC[0].grip[1], REC[0].grip[2]), 1e-6);
    near(H + 'actual: its way 0.211 m', s.parts[0].length, Math.hypot(REC[0].grip[1], REC[0].grip[2]) * Math.PI / 4, 1e-6);
    ok(H + 'actual: every quarter of the 4 s', sweep(w.fix, 'J2'), all(0));
    ok(H + 'actual: nothing paid, 0.5 s paid, all paid', [w.fix.handPart('J2', 0), w.fix.handPart('J2', 0.125), w.fix.handPart('J2', 1)], [0, 0, 0]);
    w.job.prog = 2; w.list[0].progress = 0.5; w.draw();
    ok(H + 'actual: half paid, after more pictures', sweep(w.fix, 'J2'), all(0));
    const src = makeSource({ input: { wish: {} }, body: w.game.body, hands: {}, fix: w.fix, way: null });
    ok(H + 'source: carries it', [src.handPart('J2', 0.125), src.handPart('J2', 0.9)], [0, 0]);
    // not known: null, never a guess
    for (const [name, v] of [['no count', undefined], ['null', null], ['not a number', NaN], ['a string', '0.5'], ['less than nothing', -0.01], ['endless', Infinity]]) ok(H + `actual: count ${name}`, w.fix.handPart('J2', v), null);
    // the fault gets fixed: no part from then on, with no picture between
    w.job.fixedAt = 30; ok(H + 'inactive: fixed since the last picture', w.fix.handPart('J2', 1), null);
    w.draw(); ok(H + 'inactive: fixed, after a picture', w.fix.handPart('J2', 1), null);
    w.job.fixedAt = -1; w.job.prog = 0; ok(H + 'broken again: part 0', w.fix.handPart('J2', 0), 0); }

  // 2. inactive
  ok(H + 'inactive: fixed from the start', world({ prog: 4, fixedAt: 12 }).fix.handPart('J2', 1), null);
  ok(H + 'inactive: no night', world({ night: false }).fix.handPart('J2', 0.5), null);

  // 3. not loaded: nothing drawn yet, or not presenting
  ok(H + 'not loaded: before the first picture', world({ pictures: 0 }).fix.handPart('J2', 0.5), null);
  { const w = world({ pictures: 0 }); w.fix.frame({ presenting: false, dt: 1 / 72, at: [42.9, 2.2] });
    ok(H + 'not loaded: a picture that is not the headset\'s', w.fix.handPart('J2', 0.5), null); }
  ok(H + 'not loaded: the handset\'s body is not on this page', world({ page: false }).fix.handPart('J2', 0.5), null);

  // 4. missing: the night poses no part (the fallback: my plain handset, carried to the ear)
  { const w = world({ parts: [] }), s = w.piece();
    ok(H + 'fallback: the row stays, nothing adopted', [s.real, s.adopted, s.parts[0].kind], [false, false, 'handset']);
    ok(H + 'fallback: every quarter', sweep(w.fix, 'J2'), all(null)); }

  // 5. ambiguous: more than one part posed for the fault
  ok(H + 'ambiguous: two parts posed', sweep(world({ parts: [part(), part()] }).fix, 'J2'), all(null));
  { const w = world(); w.list.push(part());
    ok(H + 'ambiguous: a second part since the last picture', w.fix.handPart('J2', 0.5), null); }

  // 6. invalid: a part that is not the record's spring handle
  for (const [name, over] of [['a slide', { kind: 'slide' }], ['stays where it is left (back false)', { back: false }], ['back not said', { back: undefined }], ['back said as 1', { back: 1 }], ['another body', { body: 'phone_base@J2' }], ['the body of another fault', { body: 'phone_handset@J7' }], ['no kind', { kind: undefined }]])
    ok(H + `invalid: ${name}`, sweep(world({ parts: [part(over)] }).fix, 'J2'), all(null));
  { const g = REC[0].grip, w = world({ parts: [part({ at: gripAt([g[0], 0.03, -0.04]) })] }), s = w.piece();
    ok(H + 'invalid: a grip at the hinge is turned by the wrist, no handle', [s.adopted, s.parts[0].kind, w.fix.handPart('J2', 0.5)], [true, 'knob', null]); }
  { const w = world(); w.list[0].back = false; ok(H + 'invalid: no longer goes back, since the last picture', w.fix.handPart('J2', 0.5), null); }
  { const w = world(); w.list[0].kind = 'slide'; ok(H + 'invalid: no longer a turn, since the last picture', w.fix.handPart('J2', 0.5), null); }
  { const w = world(); w.list[0].body = 'phone_base@J2'; ok(H + 'invalid: another body, since the last picture', w.fix.handPart('J2', 0.5), null); }

  // 7. stale: what is adopted is not the part the night poses now
  { const w = world(); w.list[0] = part();
    ok(H + 'stale: another part object since the last picture', w.fix.handPart('J2', 0.5), null);
    w.draw(); ok(H + 'stale: taken anew at the next picture', w.fix.handPart('J2', 0.5), 0); }
  { const w = world(); w.list.length = 0;
    ok(H + 'stale: the part gone since the last picture', w.fix.handPart('J2', 0.5), null);
    w.draw(); ok(H + 'stale: gone, after a picture (the fallback)', [w.piece().adopted, w.fix.handPart('J2', 0.5)], [false, null]); }

  // 8. only J2: what was said before stays, J10 with it
  { const w = world({ parts: [part(), button(0), button(1), { code: 'J1', body: 'x@J1', kind: 'turn', back: true, at: [0, 1, 0], value: 0, progress: 0, lo: 0, hi: 1 }] });
    ok(H + 'J2 beside other faults\' parts', w.fix.handPart('J2', 0.5), 0);
    ok(H + 'J10 as before: every quarter of its 5 s', sweep(w.fix, 'J10'), Array.from({ length: 20 }, (_, k) => (k * 0.25 < 2.5 - 1e-9 ? 0 : 1)));
    for (const code of jobs.map((j) => j.code).filter((c) => c !== 'J2' && c !== 'J10' && c !== 'J3')) ok(H + `no part as before: ${code}`, w.fix.handPart(code, 0.5), null);
    // (R530) J3 is a button and then a dial and has an answer of its own (tools/xrdial.mjs); this page poses no part of it: the row's 0.6
    ok(H + 'J3, a button and then a dial: its own answer (R530)', [w.fix.handPart('J3', 0.5), w.fix.handPart('J3', 0.6)], [0, 1]);
    ok(H + 'no such fault, no code', [w.fix.handPart('J99', 0.5), w.fix.handPart(undefined, 0.5)], [null, null]);
    ok(H + 'byHand as before', ['J1', 'J2', 'J10', 'J99'].map((c) => w.fix.byHand(c)), [true, true, true, false]); }
  { const w = world({ parts: [] });
    ok(H + 'J10 fallback as before (0.8 then 1)', [w.fix.handPart('J10', 0.75), w.fix.handPart('J10', 0.8)], [0, 1]); }
}

const ms = Date.now() - t0;
for (const f of failed) console.log('FAILED ' + f);
console.log(`xrspring: ${passed} passed, ${failed.length} failed, ${ms} ms (node ${process.version}; no browser)`);
process.exit(failed.length ? 1 : 0);
