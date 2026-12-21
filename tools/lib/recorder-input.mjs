// R525 (lead 1032, job 414): read-only. Seed 132, the recorder in the Security office (J11): the words for the key, the trigger
// and the hand, what the rules count (a hold, or a press and a wait), and what the tablet's own code says and when it asks for
// a picture, before, in and after the outage. Node, no browser, nothing drawn: the tablet is built with a stand-in page and a
// stand-in renderer that only notes when a camera's picture is asked for. The guard walks and runs by its own feet (the game's
// way-finder, src/game/walk.js); nothing is put anywhere. Run from the repo root. This check records only hashes, no renders or disk writes.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
// R527: --before-feed is the pre-fix game with R526 wording. --original
// keeps both the pre-R526 prompt and the pre-R527 timing as a control.
// With no flags the first draw on the raised tablet must be fresh.
const G = process.cwd(), old = process.argv[2] === '--original';
const before = process.argv[2] === '--before-feed';
const eq=assert.deepEqual;
eq(process.argv.slice(2),old?['--original']:before?['--before-feed']:[]);
const sum=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex');
const THREE = await import(G + '/node_modules/three/build/three.module.js');      // the file the package's own `import` names, so the tablet's three.js and this one are one
const ctx = () => new Proxy({}, { get: (o, k) => (k in o ? o[k] : () => undefined), set: (o, k, v) => { o[k] = v; return true; } });
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: ctx }) };
const { loadWorld } = await import(G + '/tools/lib/world-node.mjs');
const { createSim } = await import(G + '/src/sim/night.js');
const { makeBody } = await import(G + '/src/game/body.js');
const { openSession } = await import(G + '/src/game/session.js');
const { makeWalker } = await import(G + '/src/game/walk.js');
const { buildTablet } = await import(G + '/src/game/tablet.js');
const { byHandOf, wordsOf, atEdgeOf, blankIntent, fixWords } = await import(G + '/src/game/input.js');
const { BODY_HZ: hz, BODY_DT } = await import(G + '/src/core/time.js');
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const world = loadWorld('data', { losTable: false, keep: 1500 }), { nav, sight } = world, sim = createSim(world);
const map = read('data/map.json'), rules = read('config/rules.json'), free = new Uint8Array(fs.readFileSync('data/free.u8'));
const J11 = map.jobs.find((j) => j.code === 'J11'), J4 = map.jobs.find((j) => j.code === 'J4'), SEED = 132, TURN = 9 * BODY_DT;
const wrap = (a) => { a %= Math.PI * 2; if (a > Math.PI) a -= Math.PI * 2; if (a < -Math.PI) a += Math.PI * 2; return a; }, yawTo = (dx, dz) => Math.atan2(-dx, -dz);

// plan: what the guard does at the recorder: [['hold', seconds paid to reach] | ['off', body steps] ...]
function play(name, src, o = {}) {
  const body = makeBody({ nav, sight, rules, map, free }), b = body.state, walker = makeWalker(body, nav);
  let intent = blankIntent();
  const source = { name, read: () => intent, ...src };
  body.words(wordsOf(source), byHandOf(source), atEdgeOf(source));
  const s = openSession({ sim, map, nav, rules, seed: SEED, body, source }), n = s.night;
  const drawn = [], renderer = { xr: { enabled: false, isPresenting: false }, shadowMap: { autoUpdate: true }, info: { autoReset: true, render: { calls: 0, triangles: 0 } },
    getRenderTarget: () => null, setRenderTarget() {}, setClearColor() {}, clear() {}, render() { drawn.push({ step: b.steps, t: n.t, camera: tablet.shown + 1 }); } };
  const tablet = buildTablet({ map, rules, renderer, camera: new THREE.PerspectiveCamera(70, 16 / 9, 0.05, 100) }), scene = new THREE.Scene();
  const rows = [], notes = [], said = []; let heard = null, tab = false, last = '';
  const note = (what, more = {}) => notes.push({ what, step: b.steps, t: n.t, ...more });
  // one body step: the intent, the night, the tablet's own step, and one picture of the view (so: 60 pictures a second)
  function one(i = {}) {
    if (s.over) return false;
    intent = { ...blankIntent(), keep: !!o.keep && !!i.use, ...i, tablet: i.tablet ?? tab };
    s.step(); tablet.step({ on: b.tablet, cam: b.cam, session: s }); tablet.draw({ scene });
    const w = tablet.words(), j = n.jobs.find((q) => q.code === 'J11') ?? null;
    const now = JSON.stringify(w ? { camera: w.camera, name: w.name, lines: w.lines, noPicture: w.noPicture } : null);
    if (now !== last) { last = now; said.push({ step: b.steps, t: n.t, tablet: w ? JSON.parse(now) : null }); }
    if (s.sounds !== heard) { heard = s.sounds;
      rows.push({ step: b.steps, t: n.t, at: [+b.x.toFixed(2), +b.z.toFixed(2)], use: !!i.use, tablet: b.tablet, cam: b.cam + 1, out: n.F.nocam, prog: j?.prog ?? null, fixed: j ? j.fixedAt >= 0 : null, words: b.prompt,
        cues: heard.filter((q) => q.job === 'J11').map((q) => q.what), awake: n.C.filter((c) => c.awake).map((c) => c.id) }); }
    return true;
  }
  // feet: to (x, z) by the game's own way-finder, turning no faster than the scripted player; false if the night ends or it takes too long
  function go(x, z, pace = 'run', most = 90 * hz) {
    for (let k = 0; k < most && !s.over; k++) {
      const to = walker.toward(b.x, b.z, x, z); if (!to) return true;
      const turn = Math.max(-TURN, Math.min(TURN, wrap(yawTo(to[0] - b.x, to[1] - b.z) - b.yaw)));
      const dx = to[0] - b.x, dz = to[1] - b.z, d = Math.hypot(dx, dz), yaw = b.yaw + turn, sin = Math.sin(yaw), cos = Math.cos(yaw);
      one({ move: [(cos * dx - sin * dz) / d, (-sin * dx - cos * dz) / d], turn: [turn, -b.pitch], pace });
    }
    return false;
  }
  function face(x, z) { for (let k = 0; k < 2 * hz && !s.over; k++) { const d = wrap(yawTo(x - b.x, z - b.z) - b.yaw); if (Math.abs(d) < 1e-6) return; one({ turn: [Math.max(-TURN, Math.min(TURN, d)), -b.pitch] }); } }
  const wait = (k, i) => { for (let q = 0; q < k && !s.over; q++) one(i); };
  const result = () => { const j = n.jobs.find((q) => q.code === 'J11') ?? null;
    return { name, seed: SEED, over: s.over, end: s.over ? (s.state?.().end ?? null) : null, first: n.jobs[0]?.code ?? null, brokeAt: j?.brokeAt ?? null, fixedAt: j?.fixedAt ?? null, prog: j?.prog ?? null, t: n.t, steps: b.steps, notes, said, drawn, rows }; };

  // 1. from the desk to the wheel valve in Storage, as the lead's earlier check did, and wait there
  note('start', { at: [b.x, b.z], firstBreakDue: n.jobTimes?.[0] ?? null });
  if (!go(J4.x, J4.y)) { note('did not reach Storage'); return result(); }
  note('at the valve', { at: [+b.x.toFixed(2), +b.z.toFixed(2)] });
  // 2. the tablet up before the outage, camera 4 picked by its number key (the headset's tile does the same: the intent's cam)
  wait(1, { tablet: (tab = true), cam: 3 }); note('tablet up, camera 4 asked');
  while (!n.jobs.length && !s.over) wait(1);
  note('first break', { code: n.jobs[0]?.code, walk: n.jobs[0]?.walk });
  if (n.jobs[0]?.code !== 'J11') return result();
  wait(2 * hz); note('2 s into the outage, tablet still up');
  if (o.nextWhileOut) { wait(1, { cam: (b.cam + 1) % map.cams.length }); note('next camera asked while out'); wait(hz); }
  if (!o.tabletStaysUp) { tab = false; wait(hz / 2); note('tablet lowered'); }
  // 3. back to the recorder
  if (!go(J11.x, J11.y)) { note('did not reach the recorder'); return result(); }
  face(J11.wx, J11.wy); wait(hz / 2);
  note('at the recorder', { at: [+b.x.toFixed(2), +b.z.toFixed(2)], focus: b.focus?.kind ?? null, code: b.focus?.o?.code ?? null, words: b.prompt });
  // 4. the work
  const j = n.jobs[0];
  for (const [what, v] of o.plan ?? [['hold', J11.secs]]) {
    if (what === 'off') { wait(v); note(`off for ${v} body steps`, { prog: j.prog, words: b.prompt }); }
    else { const from = b.steps; while (j.prog < v && j.fixedAt < 0 && !s.over && b.steps - from < 20 * hz) one({ use: true }); note(`held to ${v} s`, { prog: j.prog, bodySteps: b.steps - from, fixedAt: j.fixedAt, words: b.prompt }); }
  }
  note('work ended', { fixedAt: j.fixedAt, prog: j.prog, out: n.F.nocam });
  // 5. after: a second with the tablet down, the tablet up for 2 s, the next camera (as the headset's button asks: cam + 1), 2 s more
  wait(hz); tab = true; wait(1); note('tablet up again'); wait(2 * hz);
  wait(1, { cam: (b.cam + 1) % map.cams.length }); note('next camera asked'); wait(2 * hz);
  tab = false; wait(hz / 2); note('end');
  return result();
}

const HOLD = [['hold', 8]], LIFT = [['hold', 4], ['off', hz], ['hold', 8]], PRESS = [['hold', 1], ['off', 12 * hz]];
const hand = (light) => ({ words: 'headset', light, byHand: (c) => c === 'J11' });
const runs = [
  play('keyboard, E held for the eight seconds', {}, { plan: HOLD }),
  play('keyboard, finger lifted for one second midway', {}, { plan: LIFT }),
  play('keyboard, E for one second, then let go and wait 12 s (press and wait)', {}, { plan: PRESS }),
  play('keyboard, kept hold (the game\'s way on a keyboard), eight seconds', {}, { plan: HOLD, keep: true }),
  play('keyboard, tablet left up from before the outage to the end, next camera asked while out', {}, { plan: HOLD, keep: true, tabletStaysUp: true, nextWhileOut: true }),
  play('keyboard, tablet left up from before the outage to the end, the same camera all the while', {}, { plan: HOLD, keep: true, tabletStaysUp: true }),
  play('headset, trigger, flashlight right, eight seconds', { words: 'headset', light: 'right' }, { plan: HOLD }),
  play('headset, trigger, flashlight left, eight seconds', { words: 'headset', light: 'left' }, { plan: HOLD }),
  play('headset, by hand (use as a finger on the button would give it), flashlight right, eight seconds', hand('right'), { plan: HOLD }),
  play('headset, by hand, flashlight left, finger lifted for one second midway', hand('left'), { plan: LIFT }),
  play('headset, by hand, flashlight right, one second, then the finger off for 12 s', hand('right'), { plan: PRESS }),
];

// R526 acceptance controls. The path to Storage uses the game walker,
// not the VR stick tape, so the repair time is intentionally different.
const original='Restart the recorder and wait for it to boot';
const corrected='Hold the recorder button until the timer ends';
const shown=old?original:corrected;
eq([J11.secs,J11.fix,fixWords('J11',J11.fix)],[8,original,shown]);
eq([hz,rules.dt,rules.stage.feed.every],[60,.25,6]);
const result=[], nonVisual=[];
for(const [i,r] of runs.entries()){
  const prefix=i<6?'E, held: ':i===6?'Left trigger, held: ':i===7?'Right trigger, held: ':'';
  const fixed=[48.5,49.5,-1,48.5,49,48,48.5,48.5,48.5,49.5,-1][i];
  const unpaid=fixed===-1;
  eq([r.over,r.end,r.first,r.brokeAt,r.fixedAt,r.prog],[false,null,'J11',25.5,fixed,unpaid?1:8],r.name);
  const names=r.rows.filter(q=>q.words.includes('recorder'));
  assert(names.length>0);
  for(const q of names){
    assert(!q.fixed);
    const kept=i>=3&&i<=5&&q.use;
    const lead=kept?'Keep E held, stand still, look anywhere: ':prefix;
    eq(q.words,lead+shown+' ('+(J11.secs-q.prog).toFixed(1)+' s)',r.name+' at '+q.t);
  }
  const calls=w=>r.rows.filter(q=>q.cues.includes(w)).length;
  eq([calls('fault starts'),calls('fixing'),calls('fault fixed')],[1,unpaid?4:31,unpaid?0:1]);
  const broken=r.said.find(q=>q.step===1531)?.tablet;
  eq([broken.camera,broken.name,broken.lines.at(-1),broken.noPicture],
    [4,'Sculpture court','Broken: Cameras (Security office)',['No picture.','The camera server is down.']]);
  assert(!r.drawn.some(d=>d.step>=1531&&(unpaid||d.step<=fixed*hz)));
  let first=null;
  if(unpaid){
    const last=r.rows.at(-1);
    assert(last.out&&!last.fixed&&last.prog===1);
    const reached=r.rows.find(q=>q.prog===1);assert(last.t-reached.t>=12);
  }else{
    const f=r.rows.find(q=>q.cues.includes('fault fixed'));
    eq([f.out,f.cues,f.step],[false,['fault fixed'],fixed*hz+1]);
    const d=r.drawn.find(q=>q.step>=f.step);
    first=[d.camera,d.step-f.step];
    // Request timing only. Matched eye-buffer tests verify what was visible.
    eq(first,i===4?[5,0]:i===5?[4,(old||before)?2:0]:[4,61]);
    if(i===5){
      const {every}=rules.stage.feed;
      const resumed=r.drawn.filter(x=>x.step>=f.step&&x.camera===4);
      assert(resumed.length>2);
      for(const [k,x] of resumed.entries())eq(x.step,d.step+k*every,r.name);
    }
    assert(r.said.some(q=>q.step>=f.step&&q.tablet?.lines.at(-1)==='Nothing broken right now.'));
  }
  const clean=JSON.parse(JSON.stringify(r).replaceAll(shown,original));
  const {drawn,...unchanged}=clean;
  nonVisual.push(sum(unchanged));
  result.push({i,name:r.name,first:prefix+shown,fixed,worked:r.prog,count:names.length,
    feed:first,normalised:sum(clean)});
}
console.log('Recorder inputs',JSON.stringify(result));
console.log('Without wording',sum(result.map(r=>r.normalised)));
console.log('Without drawing requests or wording',sum(nonVisual));
