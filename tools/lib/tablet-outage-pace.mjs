// R527, lead 1033 (job 415): the tablet's own throttle (draw(): at most one picture of the same camera in `feed.pictures` pictures
// of the view) at the first picture after the card goes. A small controlled matrix on the real src/game/tablet.js: its step()
// and draw() are called by this file tick by tick (a tick is a body step), with a made-up night that only says cameras out or
// haze, and a stand-in renderer whose every render() is a new tag (its number and tick). Nothing is drawn; no game is played.
// STALE: a picture of the view, after the card is gone, in which the picture plane holds a tag from before the card.
// Run from the repo root: node tools/lib/tablet-outage-pace.mjs [--measure] (old controls only).
import fs from 'node:fs';
import assert from 'node:assert/strict';
const measure = process.argv[2] === '--measure';
assert.deepEqual(process.argv.slice(2),measure?['--measure']:[]);
const G = process.cwd(), T0 = Date.now();
const THREE = await import(G + '/node_modules/three/build/three.module.js');
const ctx = () => new Proxy({}, { get: (o, k) => (k in o ? o[k] : () => undefined), set: (o, k, v) => { o[k] = v; return true; } });
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: ctx }) };
const { buildTablet } = await import(G + '/src/game/tablet.js');
const crypto = await import('node:crypto'), cp = await import('node:child_process');
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8')), map = read('data/map.json'), rules = read('config/rules.json'), feed = rules.stage.feed;
const git = (a) => { try { return cp.execFileSync('git', a.split(' '), { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return 'unknown'; } };
console.log(`tablet.js sha256 ${crypto.createHash('sha256').update(fs.readFileSync('src/game/tablet.js')).digest('hex')} | HEAD ${git('rev-parse HEAD')} | changed files: ${git('status --short --untracked-files=no') || 'none'} | feed.every ${feed.every} | feed.pictures ${feed.pictures}`);
const CODE = { nocam: 'J11', haze: 'J3' };
// plan: segments in turn: { n: ticks, on (tablet up, default true), cam (default 3: camera 4), out (the card is up), view: (i, tick) => whether a picture of the view is made at this tick (default: every tick), cut: true on the first segment after which an older tag is stale }
function scen(card, plan) {
  let tick = 0, tag = null, drawn = 0;
  const renderer = { xr: { enabled: false, isPresenting: false }, shadowMap: { autoUpdate: true }, info: { autoReset: true, render: { calls: 0, triangles: 0 } },
    getRenderTarget: () => null, setRenderTarget() {}, setClearColor() {}, clear() {}, render() { tag = { n: ++drawn, tick, cam: tablet.shown }; } };
  const tablet = buildTablet({ map, rules, renderer, camera: new THREE.PerspectiveCamera(70, 16 / 9, 0.05, 100) }), scene = new THREE.Scene();
  const job = { code: CODE[card], fixedAt: -1 }, night = { F: { nocam: false, haze: false }, jobs: [] };
  const session = { night, clock: '12:00 AM', body: { jobs: map.jobs.map((j) => ({ code: j.code, what: j.what })) }, roomName: () => 'a room' };
  const ms = tablet.group.children.filter((m) => m.isMesh), pic = ms.find((m) => m.material?.map?.isRenderTargetTexture);
  const rows = []; let cut = null, fixedTick = null, postViews = 0, lastPostView = null;
  for (const seg of plan) {
    if (seg.cut) { cut = tick + 1; }
    for (let i = 0; i < seg.n; i++) {
      tick++;
      const out = !!seg.out; night.F[card] = out; night.jobs = out ? [job] : cut !== null && !seg.cut ? [{ ...job, fixedAt: 1 }] : [];
      if (seg.after && fixedTick === null) fixedTick = tick;
      const on = seg.on ?? true; tablet.step({ on, cam: seg.cam ?? 3, session });
      const previous = drawn, view = seg.view ? !!seg.view(i, tick) : true, drew = view ? tablet.draw({ scene }) : null;
      assert.equal(drawn - previous, drew ? 1 : 0);
      if (!on || out) assert.equal(drawn, previous);
      if (on) assert.equal(pic.visible, !out);
      if (seg.after && view && on) {
        // Do not let an absent first view pass by comparing two nulls. Both
        // the clock and the selected camera must belong to this picture.
        if (!measure && postViews === 0) {
          assert.equal(drew, true);
          assert.equal(tag.tick, tick);
          assert.equal(tag.cam, seg.cam ?? 3);
        }
        if (drew) {
          if (lastPostView !== null) assert(postViews - lastPostView >= feed.pictures);
          lastPostView = postViews;
        }
        postViews++;
      }
      rows.push({ tick, on, out, view, drew, plane: on && pic.visible, tagTick: tag?.tick ?? null, after: !!seg.after, card: tablet.words()?.noPicture?.[1] ?? null });
    }
  }
  const A = rows.filter((r) => r.after && r.view && r.plane), stale = A.filter((r) => r.tagTick < cut), fresh = A.find((r) => r.tagTick >= fixedTick);
  assert(postViews > 0 && A.length === postViews && fresh);
  return { cut, fixedTick, staleViews: stale.length, staleTicks: stale.map((r) => r.tick - fixedTick), firstViewAfter: A[0] ? A[0].tick - fixedTick : null, firstFresh: fresh ? fresh.tick - fixedTick : null,
    viewsInOutage: rows.filter((r) => r.out && r.view).length, cardSaid: rows.find((r) => r.out)?.card ?? null, drawn };
}
const all = () => true, none = () => false, firstK = (k) => (i) => i < k, everyAt = (p, ph) => (i, tick) => tick % p === ph;
const out = [], say = (group, name, r) => { out.push({ group, name, ...r }); console.log(`${group} | ${name} | views in the outage ${r.viewsInOutage} | stale views ${r.staleViews} [${r.staleTicks.join(',')}] | first view ${r.firstViewAfter}, first fresh ${r.firstFresh} (ticks after the card went)${r.cardSaid ? ' | ' + r.cardSaid : ''}`); };
// A. the card up for 300 ticks; `pre` pictures of the view between the last camera picture and the card; `k` pictures of the view under the card
for (const card of ['nocam', 'haze']) for (const pre of [0, 1, 2, 5]) for (const k of [0, 1, 2, 3, 300]) {
  say('A', `${card}, ${pre} views after the last picture, ${k === 300 ? 'a view every tick' : k + ' views'} under the card`, scen(card, [{ n: 55 + pre }, { n: 300, out: true, view: firstK(k), cut: true }, { n: 24, after: true }]));
}
// B, C. a steady pace of p ticks to a picture of the view, every phase of it; the card up for the shortest time the rules allow (the fault's seconds of work: 300 ticks for haze, 480 for the cameras)
const SECS = { nocam: map.jobs.find((j) => j.code === 'J11').secs, haze: map.jobs.find((j) => j.code === 'J3').secs };
for (const card of ['nocam', 'haze']) for (const p of [1, 2, 4, 15, 30, 60, 100, 150, 200, 300, 600]) {
  const L = SECS[card] * 60; let worst = 0, withStale = 0, n = 0; const firsts = new Set();
  for (let ph = 0; ph < p; ph++) for (const lead of [600, 601, 602, 603, 604, 605]) {
    const r = scen(card, [{ n: lead, view: everyAt(p, ph) }, { n: L, out: true, view: everyAt(p, ph), cut: true }, { n: 4 * Math.max(p, 6), after: true, view: everyAt(p, ph) }]);
    n++; if (r.staleViews) withStale++; worst = Math.max(worst, r.staleViews); firsts.add(r.firstFresh - r.firstViewAfter);
  }
  const line = { group: p <= 60 ? 'B (live play can be this slow: at most 60 ticks to a picture)' : 'C (more than 60 ticks to a picture: the bot page\'s speed only)', name: `${card}, ${L} ticks under the card, ${p} ticks to a picture`, cases: n, withStale, worstStaleViews: worst, ticksFromFirstViewToFresh: [...firsts].sort((a, b) => a - b) };
  out.push(line); console.log(`${line.group} | ${line.name} | cases ${n} | with a stale view ${withStale} | most stale views ${worst} | ticks from the first view to the first fresh one: ${line.ticksFromFirstViewToFresh.join(',')}`);
}
// D. another camera picked under the card; E. the tablet lowered under the card and raised before it goes; no picture of the view under the card at all
for (const card of ['nocam', 'haze']) {
  say('D', `${card}, camera 5 picked under the card, no view under the card`, scen(card, [{ n: 55 }, { n: 150, out: true, view: none, cut: true }, { n: 150, out: true, view: none, cam: 4 }, { n: 24, after: true, cam: 4 }]));
  say('D', `${card}, camera 5 picked and camera 4 picked again under the card, no view under the card`, scen(card, [{ n: 55 }, { n: 100, out: true, view: none, cut: true }, { n: 100, out: true, view: none, cam: 4 }, { n: 100, out: true, view: none }, { n: 24, after: true }]));
  say('E', `${card}, tablet lowered and raised under the card, no view under the card`, scen(card, [{ n: 55 }, { n: 100, out: true, view: none, cut: true }, { n: 100, out: true, view: none, on: false }, { n: 100, out: true, view: none }, { n: 24, after: true }]));
  say('E', `${card}, tablet lowered under the card and raised 60 ticks after it went, no view until then`, scen(card, [{ n: 55 }, { n: 100, out: true, view: none, cut: true }, { n: 200, out: true, view: none, on: false }, { n: 60, view: none, on: false }, { n: 24, after: true }]));
}
console.log(JSON.stringify({ lines: out.length, seconds: +((Date.now() - T0) / 1000).toFixed(1) }));
assert.equal(out.length,70);
assert.equal(out.filter(r=>r.group==='A').length,40);
for(const card of ['nocam','haze']){
  const rows=out.filter(r=>r.name.startsWith(card+','));
  for(const [id,count] of [['B',672],['C',8100]]){
    const group=rows.filter(r=>r.group.startsWith(id+' ('));
    assert.equal(group.reduce((n,r)=>n+r.cases,0),count);
    if(!measure)for(const row of group){
      assert.equal(row.withStale,0,row.name);
      assert.deepEqual(row.ticksFromFirstViewToFresh,[0],row.name);
    }
  }
  const individual=rows.filter(r=>'firstViewAfter' in r);
  assert.equal(individual.length,24);
  for(const row of individual){
    assert.equal(row.cardSaid,card==='nocam'?'The camera server is down.':'The cameras see only haze.');
    assert.notEqual(row.firstViewAfter,null);
    assert.notEqual(row.firstFresh,null);
    if(!measure){
      assert.equal(row.staleViews,0,row.name);
      assert.equal(row.firstViewAfter,row.firstFresh,row.name);
    }
  }
}
