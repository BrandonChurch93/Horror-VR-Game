// Lead QA. Entry: node tools/lib/xr-release-read.mjs --hands or --decoy
// Unmodified game logic, staged controller inputs, no rendering. Never merge these
// measurements with a headset run. A named sound below is an event, not a listening test.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { Group, Scene, Vector3 } from 'three';
import { createServer } from 'vite';
import { atEdgeOf, byHandOf, wordsOf } from '../../src/game/input.js';
import { makeBody } from '../../src/game/body.js';
import { createSim } from '../../src/sim/night.js';
import { openSession } from '../../src/game/session.js';
import { BODY_DT, BODY_PER_RULE, Clock } from '../../src/core/time.js';
import { followSound, compareSound, compareStarts } from './xr-decoy-read.mjs';

export async function controllerChecks({ grid, sim: reader, body: template, free, map, rules, props, path, close, gap }, mode) {
  const { nav, sight } = grid;
  const items = template.makers.filter(m => m.canThrow).map(m => ({ ...m }));
  assert.equal(items.length, 9);
  const server = await createServer({ configFile: false, publicDir: false, appType: 'custom',
    server: { middlewareMode: true, hmr: false, watch: null }, optimizeDeps: { noDiscovery: true } });
  try {
    const [{ XR }, { makeInput, makeSource }, { makeHands }, { makeBody: makeRig }, { makeFix }, { makeWay }, { makeHide }] =
      await Promise.all(['numbers', 'input', 'hands', 'body', 'fix', 'way', 'hide'].map(n => server.ssrLoadModule('/src/xr/'+n+'.js')));
    const originalLight = XR.hands.light;
    // Compare the two hands in the same world-space throw. The receiver really
    // chooses the item. Vary neither the collision grid nor the law of motion.
    const fresh = () => ({ body: makeBody({ map, nav, sight, free, rules }), sim: createSim(grid) });
    function test(o, hand, type, {body,sim} = fresh(), exit = null) {
      XR.hands.light = hand === 'left' ? 'right' : 'left';
      const scene = new Scene(), rig = new Group(), game = {
        body, live: rules, things: { group: new Group() }, tablet: { group: new Group() }
      };
      scene.add(rig, game.tablet.group);
      const r = makeRig({ grid: nav, sight, free, speeds: rules.player, share: rules.hand.crouch/rules.hand.eye });
      const input = makeInput(), hands = makeHands({ rig, game }), fix = makeFix({ scene, game });
      // No shell is drawn. Only the game's own direction for the inside handle
      // and the rig turn at entry are used.
      const { lookOut } = makeHide({ scene, view: () => assert.fail('Not a drawing test') });
      const way = makeWay({ scene, game, lookOut });
      hands.noThingAt(f => f.kind === 'hide' && way.absent(f.o, !!f.open));
      const source = makeSource({ input, body: r, hands, fix, way, lightOff: () => rules.stage.hide.lightOff !== false });
      body.words(wordsOf(source), byHandOf(source), atEdgeOf(source));
      const s = game.session = openSession({ seed: 1, map, rules, sim, nav, body, source });
      const b = body.state, m = body.makers[o.i], clock = new Clock();
      const shape = Object.values(props).find(p => p.copies && p.place.some(q => q.code === o.code));
      assert(shape && shape.box[0][1] === 0);
      // This is the nominal copy height from the asset, not the box fallback.
      const height = m.tall = shape.box[1][1];
      if (mode === '--hands') {
        assert(body.put(nav.x[o.node], nav.y[o.node], o.x, o.z));
        assert.equal(body.takeable(), o.i);
      }
      r.setHead(0, rules.hand.eye, 0, 0, 0); r.place(b.x, b.z, b.yaw);
      function update() {
        rig.position.set(r.state.rx, r.state.ry, r.state.rz);
        rig.rotation.y = r.state.yaw; rig.updateMatrixWorld(true);
      }
      update();
      const pads = ['left','right'].map(handedness => {
        const pose = { transform: { position: new Vector3(), orientation: { x: 0, y: 0, z: 0, w: 1 } } };
        return { handedness, targetRaySpace: pose, gripSpace: pose, gamepad: {
          axes: [0,0,0,0], buttons: Array.from({ length: 6 }, () => ({ pressed: false, value: 0 })) } };
      });
      const pad = pads.find(p => p.handedness === hand);
      const landed = [], transfers = [];
      s.onStep(events => { for (const e of events) if (e.what === 'landed') landed.push(e); });
      let firstAir = null, contact = null;
      function sample(point, grip, count = 3) {
        pad.gripSpace.transform.position.copy(rig.worldToLocal(new Vector3(...point)));
        Object.assign(pad.gamepad.buttons[1], { pressed: grip, value: Number(grip) });
        const dt = count*BODY_DT, wish = input.read({ inputSources: pads }, { getPose: p => p }, {}, dt);
        assert.equal(wish.pads.left, pad.gamepad);
        hands.rest(wish, null);
        const n = clock.feed(dt, () => {
          const was = b.phase;
          s.step();
          const spot = b.phase === 'free' ? null : body.hides[b.hidden];
          r.after(b, false, spot && { phase:b.phase, eye:spot.eye, roof:spot.roof });
          if (spot && was === 'free' && XR.hide.turn && rules.stage.hide.turn !== false) r.face(lookOut(spot));
          update();
          const q = source.last;
          if (q.grab || q.throw) transfers.push({ at: b.steps, grab: q.grab, want: q.want, release: !!q.throw });
          if (q.throw) {
            assert.equal(b.holding, -1); assert(m.air && !firstAir);
            assert.deepEqual(q.held, b.held);
            firstAir = { at: b.steps, p: [m.x, m.z, m.y] };
          }
          if (m.air) {
            assert(!m.broken && !s.story.some(e => e.type === 'thrown'));
            assert.equal(landed.length, 0);
            assert.notEqual(body.takeable(), o.i);
            assert.equal(hands.offered([m.x, m.y, m.z]), -1);
          } else if (firstAir && !contact) {
            assert.equal(m.y, 0);
            contact = { at: b.steps, p: [m.x, m.z] };
          }
        });
        assert.equal(n, count);
        hands.frame(wish, true, null);
        way.frame({ presenting: true, dt, head: [r.state.hx, r.state.hz], b });
        assert(!s.over || exit);
        if (!['--cover','--window','--escape'].includes(mode)) assert(b.phase === 'free' && !way.holds());
      }
      if (mode !== '--hands') return followSound({
        body, s, r, nav, map, rules, sample, pads, o, m, source, hands, landed, transfers,
        hand, release: type === 'swing', close, gap, path, exit, way
      });
      const reach = [o.x, 1.05, o.z];
      sample(reach, false); assert.equal(hands.offered(reach), o.i);
      sample(reach, true); assert.equal(b.holding, o.i);
      // Face the open floor, choosing a horizontal axis away from the item.
      // A wall on the actual arc must still stop travel. Do not omit such cases.
      const dx = b.x-o.x, dz = b.z-o.z;
      const [ux,uz] = Math.abs(dx)>Math.abs(dz) ? [Math.sign(dx), 0] : [0, Math.sign(dz)||1];
      const p = distance => [b.x+ux*distance, 1.25, b.z+uz*distance];
      const low = p(0.3), high = p(0.82); high[1] += 0.18;
      for (let j=0; j<4; j++) sample(low, true);
      assert.equal(b.holding, o.i); close(m.y, low[1]-height);
      const end = type === 'still' ? low : high;
      sample(end, false, type === 'late' ? 12 : 3);
      assert(firstAir && !contact && source.thrown);
      const t = structuredClone(source.thrown);
      assert.equal(t.thing, o.i);
      end.forEach((v,k) => { close(t.from[k], v); close(t.foot[k], v-(k===1 ? height : 0)); });
      const swinging = type === 'swing';
      if (swinging) {
        close(t.over, 6*BODY_DT); close(t.far, Math.hypot(0.18,0.52));
        close(t.speed, t.far/t.over*XR.swing.gain);
        const size = Math.hypot(...t.dir);
        [0.52*ux,0.18,0.52*uz].forEach((v,k) => close(t.dir[k]/size, v/t.far));
      } else {
        close(t.speed, 0);
        if (type === 'late') assert(12*BODY_DT > XR.swing.late);
      }
      const foot = path(t.foot, t), top = path(t.from, t);
      foot.first.forEach((v,k) => close(v, firstAir.p[k]));
      for (let j=0; j<100 && !contact; j++) sample(end, false, 1);
      assert(contact); assert.equal(contact.at-firstAir.at+1, foot.steps);
      close(gap(contact.p, foot.floor), 0);
      for (let j=0; j<BODY_PER_RULE+2; j++) sample(end, false, 1);
      assert.deepEqual(transfers.map(e => [!!e.grab, e.want, e.release]), [[true,o.i,false],[false,undefined,true]]);
      const impacts = s.inputs.flatMap(k => k.throws ?? []), told = s.story.filter(e => e.type === 'thrown');
      assert.equal(impacts.length, 1); assert.equal(impacts[0].i, o.i);
      close(gap([impacts[0].x, impacts[0].y], contact.p), 0);
      assert.equal(told.length, 1); assert.equal(landed.length, 1);
      assert.equal(told[0].what, o.code); assert.equal(landed[0].thing, o.code);
      assert.equal(landed[0].kind, o.kind); assert.equal(m.broken, o.kind === 'shatter');
      const rounded = contact.p.map(v => +v.toFixed(2));
      assert.deepEqual([told[0].x, told[0].y], rounded);
      assert.deepEqual([landed[0].x, landed[0].z], rounded);
      return { code: o.code, hand, type, height, from: t.from, speed: t.speed, release: firstAir.at,
        steps: foot.steps, stop: foot.stop, floor: contact.p, topSteps: top.steps, topStop: top.stop,
        topMiss: gap(contact.p, top.floor), freeMiss: gap(contact.p, top.free), footMiss: gap(contact.p, foot.floor),
        broken: m.broken, events: landed.length };
    }
    const rows = [];
    try {
      if (mode === '--reuse') {
        const bottles = items.find(o => o.code === 'N3');
        const trace = (components, type) => test(bottles,'left',type,components);
        const original = trace(fresh(),'keep');
        for (const bodyUsed of [false,true]) for (const simUsed of [false,true]) {
          const first = fresh(), next = fresh();
          const prior = trace(first,'swing');
          if (bodyUsed) next.body = first.body;
          if (simUsed) next.sim = first.sim;
          const repeat = trace(next,'keep');
          assert.deepEqual(prior.before,original.before);
          rows.push({ bodyUsed,simUsed,...compareStarts(original,repeat) });
        }
        console.log(JSON.stringify({ scope: 'Diagnostic: common seed, fresh pads, two sessions, not a second night in the UI', rows },null,2));
        return;
      }
      if (['--exit','--cover','--window','--escape'].includes(mode)) {
        const { compareExits, entryWindow, escape } = await import('./xr-decoy-exit.mjs');
        const bottles = items.find(o => o.code === 'N3');
        const run = (release,exit) => test(bottles,'left',release ? 'swing' : 'keep',fresh(),exit);
        if (mode === '--window') entryWindow(run, reader.dist);
        else if (mode === '--escape') escape(run);
        else compareExits(run, mode === '--cover');
        return;
      }
      if (mode === '--decoy') {
        const bottles = items.find(o => o.code === 'N3');
        assert(bottles);
        for (const hand of ['left','right']) rows.push(compareSound(
          test(bottles, hand, 'swing'), test(bottles, hand, 'keep')
        ));
        const [{ hand: left, ...a }, { hand: right, ...b }] = rows;
        assert.equal(left, 'left'); assert.equal(right, 'right'); assert.deepEqual(a, b);
        console.log(JSON.stringify({ scope: 'Synthetic pads from game start, seed 1, no drawings or audio', rows }, null, 2));
        return;
      }
      for (const o of items) for (const type of ['swing','still','late']) {
        const [a,b] = ['left','right'].map(h => {
          try { return test(o,h,type); }
          catch (e) { console.error(o.code,h,type); throw e; }
        });
        assert.equal(a.steps,b.steps); assert.equal(a.stop,b.stop);
        close(gap(a.floor,b.floor),0); close(a.speed,b.speed);
        rows.push(a,b);
      }
    } finally { XR.hands.light = originalLight; }
    const swings = rows.filter(r => r.type === 'swing');
    const clean = swings.filter(r => !r.stop && !r.topStop);
    const bounds = a => a.length ? [Math.min(...a), Math.max(...a)] : null;
    assert.equal(rows.length, items.length*6);
    const totals = { items: items.length, pairedHands: rows.length/2, actions: rows.length,
      swings: swings.length, still: rows.filter(r => r.type === 'still').length, late: rows.filter(r => r.type === 'late').length,
      landings: rows.reduce((n,r) => n+r.events,0), blockedSwings: swings.filter(r => r.stop).length,
      unobstructedBothPredictions: clean.length, topMissClear: bounds(clean.map(r => r.topMiss)),
      bottomMissAll: bounds(rows.map(r => r.footMiss)), sha256: createHash('sha256').update(JSON.stringify(rows)).digest('hex') };
    console.log(JSON.stringify({ scope: 'Synthetic pads, fresh game sessions, asset heights, no drawing or listening', totals, rows },null,2));
  } finally { await server.close(); }
}
