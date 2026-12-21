// R527: node tools/lib/tablet-outage-night.mjs [--measure]. The first picture
// after the cameras come back, at the six places the count to the next picture can stand at the break (the tablet raised 0 to 5
// body steps later), at 1, 2 and 4 body steps to a picture of the view (at 4 the tablet's own rule skips draws), with the tablet
// lowered, with another camera picked while out, and with the renderer's headset switch on. The stand-in renderer draws nothing:
// each call of its render() is a new tag (its number and the body step), and the tag the picture plane would show is read at
// every picture of the view. STALE: a tag from before the break shown after the fix. Run from the repo root on either tablet.js.
// Seed 132, real body steps, night rules and pathfinder. --measure is for the old game only.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const measure = process.argv[2] === '--measure';
assert.deepEqual(process.argv.slice(2),measure?['--measure']:[]);
const G = process.cwd(), T0 = Date.now();
const THREE = await import(G + '/node_modules/three/build/three.module.js');      // the file the package's own `import` names, so the tablet's three.js and this one are one
const ctx = () => new Proxy({}, { get: (o, k) => (k in o ? o[k] : () => undefined), set: (o, k, v) => { o[k] = v; return true; } });
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: ctx }) };
const { loadWorld } = await import(G + '/tools/lib/world-node.mjs');
const { createSim } = await import(G + '/src/sim/night.js');
const { makeBody } = await import(G + '/src/game/body.js');
const { openSession } = await import(G + '/src/game/session.js');
const { makeWalker } = await import(G + '/src/game/walk.js');
const { buildTablet } = await import(G + '/src/game/tablet.js');
const { byHandOf, wordsOf, atEdgeOf, blankIntent, fixWords, WORDS } = await import(G + '/src/game/input.js');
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
    getRenderTarget: () => null, setRenderTarget() {}, setClearColor() {}, clear() {}, render() { drawn.push({ step: b.steps, t: n.t, camera: tablet.shown + 1, xr: renderer.xr.enabled }); tag = { n: drawn.length, step: b.steps }; } };
  let tag = null; renderer.xr.enabled = !!o.xr;
  const tablet = buildTablet({ map, rules, renderer, camera: new THREE.PerspectiveCamera(70, 16 / 9, 0.05, 100) }), scene = new THREE.Scene();
  const rows = [], notes = [], said = [], trace = [];  let heard = null, tab = false, last = '';
  const note = (what, more = {}) => notes.push({ what, step: b.steps, t: n.t, ...more });
  // one body step: the intent, the night, the tablet's own step, and one picture of the view (so: 60 pictures a second)
  function one(i = {}) {
    if (s.over) return false;
    intent = { ...blankIntent(), keep: !!o.keep && !!i.use, ...i, tablet: i.tablet ?? tab };
    s.step(); tablet.step({ on: b.tablet, cam: b.cam, session: s }); const dn = drawn.length, view = b.steps % (o.pace ?? 1) === 0, drew = view ? tablet.draw({ scene }) : null;
    { const ms = tablet.group.children.filter((m) => m.isMesh), pic = ms.find((m) => m.material?.map?.isRenderTargetTexture), cardM = ms.find((m) => m !== pic && Math.abs(m.position.z - 0.0005) < 1e-9);
      const j = n.jobs.find((q) => q.code === 'J11') ?? null;
      trace.push({ step: b.steps, t: n.t, rulesStep: n.step, tabletUp: b.tablet, cam: b.cam + 1, out: !!n.F.nocam, paid: j?.prog ?? null, fixed: j ? j.fixedAt >= 0 : null, picturePlane: pic ? pic.visible : null, card: cardM ? cardM.visible : null,
        cardFound: !!cardM, groupVisible: tablet.group.visible, asked: drawn.length - dn, drawSaid: drew, noPicture: tablet.words()?.noPicture ?? null, strip: tablet.words()?.lines ?? null,
        view, drew, tagStep: tag?.step ?? null, tagN: tag?.n ?? null, xrAfter: renderer.xr.enabled }); }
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
    return { name, seed: SEED, over: s.over, end: s.over ? (s.state?.().end ?? null) : null, first: n.jobs[0]?.code ?? null, brokeAt: j?.brokeAt ?? null, fixedAt: j?.fixedAt ?? null, prog: j?.prog ?? null, t: n.t, steps: b.steps, notes, said, drawn, rows, trace, o }; };

  // 1. from the desk to the wheel valve in Storage, as the lead's earlier check did, and wait there
  note('start', { at: [b.x, b.z], firstBreakDue: n.jobTimes?.[0] ?? null });
  if (!go(J4.x, J4.y)) { note('did not reach Storage'); return result(); }
  note('at the valve', { at: [+b.x.toFixed(2), +b.z.toFixed(2)] });
  // 2. the tablet up before the outage, camera 4 picked by its number key (the headset's tile does the same: the intent's cam)
  wait(o.delay ?? 0);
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
const crypto = await import('node:crypto'), cp = await import('node:child_process');
const sha = (x) => crypto.createHash('sha256').update(x).digest('hex');
const git = (a) => { try { return cp.execFileSync('git', a.split(' '), { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return 'unknown'; } };
console.log(`tablet.js sha256 ${sha(fs.readFileSync('src/game/tablet.js'))} | HEAD ${git('rev-parse HEAD')} | changed files: ${git('status --short --untracked-files=no') || 'none'} | feed.every ${rules.stage.feed.every} | feed.pictures ${rules.stage.feed.pictures} | seed ${SEED}`);
const UP = 'tablet left up on camera 4', runs = [];
for (const pace of [1, 2, 4]) for (let delay = 0; delay < rules.stage.feed.every; delay++) runs.push(play(`${UP}, raised ${delay} later, ${pace} to a picture`, {}, { plan: HOLD, keep: true, tabletStaysUp: true, delay, pace }));
runs.push(play('tablet lowered for the repair and raised after, 1 to a picture', {}, { plan: HOLD, pace: 1 }));
runs.push(play('tablet lowered for the repair and raised after, 4 to a picture', {}, { plan: HOLD, pace: 4 }));
runs.push(play('tablet left up, next camera picked while out, 1 to a picture', {}, { plan: HOLD, keep: true, tabletStaysUp: true, nextWhileOut: true, pace: 1 }));
runs.push(play('tablet left up, next camera picked while out, 4 to a picture', {}, { plan: HOLD, keep: true, tabletStaysUp: true, nextWhileOut: true, pace: 4 }));
runs.push(play(`${UP}, the renderer's headset switch on, 1 to a picture`, {}, { plan: HOLD, keep: true, tabletStaysUp: true, pace: 1, xr: true }));
const gaps = (a) => [...new Set(a.slice(1).map((x, i) => x - a[i]))].sort((p, q) => p - q).join(',');
let stale = 0, staleUp = 0, bad = 0; const out = [];
for (const r of runs) {
  const T = r.trace, br = T.find((q) => q.out), fx = T.find((q) => q.fixed), asks = r.drawn.map((q) => q.step);
  if (!br || !fx) { console.log(`${r.name} | NO BREAK OR NO FIX`); bad++; continue; }
  const before = asks.filter((x) => x < br.step), inOut = asks.filter((x) => x >= br.step && x < fx.step), after = asks.filter((x) => x >= fx.step);
  const V = T.filter((q) => q.view && q.step >= fx.step && q.tabletUp && q.picturePlane), old = V.filter((q) => q.tagStep < br.step), first = V[0], fresh = V.find((q) => q.tagStep >= fx.step);
  for (const q of T) {
    assert.equal(q.asked, q.drew ? 1 : 0);
    if (!q.tabletUp) continue;
    assert.equal(q.card, q.out);
    assert.equal(q.picturePlane, !q.out);
    assert.equal(!!q.noPicture, q.out);
    if (q.out) assert.equal(q.asked, 0);
  }
  if (!measure) {
    assert.equal(first, T.find(q => q.view && q.step >= fx.step && q.tabletUp));
    assert(first && first.drew && first.asked === 1);
    const actual = r.drawn[first.tagN - 1];
    assert.equal(actual.step, first.step);
    assert.equal(actual.camera, r.o.nextWhileOut ? 5 : 4);
    assert.equal(first.cam, actual.camera);
  }
  // a draw the tablet's own rule skipped: a picture of the view with the tablet up and the cameras on in which draw() said no, though the last picture was 6 body steps old or more
  // (counted outside the outage's own gap: before the break, and from the first fresh picture on)
  const skipped = T.filter((q) => q.view && q.tabletUp && !q.out && q.drew === false && q.tagStep !== null && q.step - q.tagStep >= rules.stage.feed.every && (q.step < br.step || q.tagStep >= fx.step)).length;
  const xrOk = r.drawn.every((q) => q.xr === false) && T.every((q) => q.xrAfter === !!r.o.xr);
  if (old.length) { stale++; if (r.o.tabletStaysUp && !r.o.nextWhileOut) staleUp++; }
  if (!xrOk) bad++;
  const row = { name: r.name, pace: r.o.pace, delay: r.o.delay ?? 0, brokeStep: br.step, fixedStep: fx.step, tabletUpAtFix: fx.tabletUp, lastPictureBefore: before.at(-1), stepsCountedBeforeBreak: br.step - 1 - before.at(-1), picturesInOutage: inOut.length,
    firstViewAfterFix: first ? { step: first.step, showsPictureOfStep: first.tagStep, tag: first.tagN, verdict: first.tagStep < br.step ? 'STALE' : 'FRESH' } : null, staleViews: old.map((q) => q.step), firstFreshView: fresh?.step ?? null,
    firstPictureAskedAfterFix: after[0] ?? null, gapsBefore: gaps(before), gapsAfter: gaps(after.slice(0, 12)), skippedDraws: skipped, picturesBefore: before.length, digestBefore: sha(before.join()).slice(0, 12), digestAll: sha(asks.join()).slice(0, 12), xrOk };
  out.push(row);
  console.log(`${row.name} | break ${row.brokeStep} | fixed ${row.fixedStep} | tablet ${row.tabletUpAtFix ? 'up' : 'down'} at the fix | last picture before ${row.lastPictureBefore} (${row.stepsCountedBeforeBreak} steps counted) | pictures in the outage ${row.picturesInOutage} | first view with the picture plane after the fix: step ${first?.step}, shows the picture of step ${first?.tagStep} (tag ${first?.tagN}): ${row.firstViewAfterFix?.verdict} | stale views ${old.length} [${row.staleViews.join(',')}] | first fresh view ${row.firstFreshView} | first picture asked after the fix ${row.firstPictureAskedAfterFix} | steps between pictures before ${row.gapsBefore}, after ${row.gapsAfter} | draws skipped by the tablet's own rule, the gap not counted: ${row.skippedDraws} | pictures before the break ${row.picturesBefore}, digest ${row.digestBefore} | all pictures digest ${row.digestAll} | headset switch ${xrOk ? 'as it should be' : 'WRONG'}`);
}
console.log(JSON.stringify({ runs: runs.length, withAStaleView: stale, leftUpSameCameraWithAStaleView: staleUp, otherFaults: bad, seconds: +((Date.now() - T0) / 1000).toFixed(1) }));
assert.equal(bad,0);
assert.equal(out.length,23);
for(const [i,r] of out.entries()){
  assert.equal(r.picturesInOutage,0);
  assert.equal(r.xrOk,true);
  if(i<18){
    assert.deepEqual([r.brokeStep,r.fixedStep,r.delay],[1531,2881,i%6]);
    assert.equal(r.gapsBefore,r.pace===4?'12':'6');
    assert.equal(r.gapsAfter,r.gapsBefore);
    if(r.pace===4)assert(r.skippedDraws>0);
  }
  assert.ok(r.firstViewAfterFix && r.firstFreshView!==null);
  if(!measure){
    const first=r.firstViewAfterFix;
    assert.equal(first.verdict,'FRESH',r.name);
    assert.equal(first.showsPictureOfStep,first.step,r.name);
    assert.equal(first.step,r.firstPictureAskedAfterFix);
    assert.deepEqual(r.staleViews,[]);
  }
}
if(!measure)assert.equal(stale,0);
