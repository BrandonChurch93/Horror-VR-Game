// Lead QA for kit/09 line 8. Run with xr-release-read.mjs --decoy.
// Synthetic stick and glove poses in a normal game session. The sound events
// here are rule inputs and mixer requests, NOT sound heard on a real device.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { BODY_HZ } from '../../src/core/time.js';
import { points } from './xr-walk-grid.mjs';

const digest = a => createHash('sha256').update(JSON.stringify(a)).digest('hex');
const round = v => +v.toFixed(5);
const pair = p => p.map(round);
const distance = (p,q) => Math.hypot(p[0]-q[0],p[1]-q[1]);

// Distinguish a carry-over in a fixture from an actual response to an
// impact. Retain the first differing pair as evidence even for tiny deltas.
export function compareStarts(original,repeat) {
  const compare = key => {
    const a = original[key], b = repeat[key];
    assert.equal(a.length,b.length);
    const diff = a.flatMap((v,i) => digest(v) === digest(b[i]) ? [] : [i]);
    const k = diff[0];
    return { count:a.length, different:diff.length, first:k, a:a[k], b:b[k] };
  };
  return { prior:repeat.before.prior, priorMatches:original.before.prior === repeat.before.prior,
    ruleInputs:compare('prefix'), awakeStates:compare('records') };
}

export function followSound({ body, s, r, nav, map, rules, sample, pads, o, m, source,
  hands, landed, transfers, hand, release, close, gap, path, exit, way }) {
  const { night } = s, b = body.state, listener = night.C.find(c => c.id === 'listener');
  const me = () => [b.x,b.z], feet = () => pair(me());
  assert.equal(o.code, 'N3'); assert.equal(b.steps, 0);
  assert.deepEqual(me(), [map.start.x,map.start.y]);
  assert.equal(listener.wakeAt, rules.wakes[0]);
  const untracked = listener.heardAt, records = [], hits = [], calls = [];
  s.onStep((cues, told) => {
    for (const e of cues) if (['landed','sting','hunt starts'].includes(e.what)) calls.push([night.t,e]);
    const thrown = night.sounds.filter(e => e.what === 'thrown');
    if (thrown.length) {
      assert.equal(thrown.length, 1);
      assert.equal(told.filter(e => e.type === 'thrown' && e.what === o.code).length, 1);
      hits.push({ t: night.t, ...thrown[0] });
    }
    if (listener.awake) records.push({
      t: night.t, mode: listener.mode, at: night.posOf(listener), node: listener.node,
      last: listener.last, player: listener.ep?.player, heardAt: listener.heardAt,
      self: night.sounds.some(e => e.byPlayer), feet: feet()
    });
  });

  // The physical left stick moves the feet even when the other hand carries.
  // Align the head with the western aisle once and keep it there on the walk.
  r.setHead(0, rules.hand.eye, 0, Math.PI/2-r.state.yaw, 0);
  const axes = pads.find(p => p.handedness === 'left').gamepad.axes;
  const perCell = Math.round(nav.res*BODY_HZ/rules.player.walk), route = [];
  close(perCell*rules.player.walk/BODY_HZ, nav.res);
  function walk(to, carrying) {
    for (const [x,z] of points(body,nav,to)) {
      const dx = Math.round((x-b.x)/nav.res), dz = Math.round((z-b.z)/nav.res);
      assert.equal(Math.abs(dx)+Math.abs(dz),1);
      axes[2] = -dz; axes[3] = dx;
      sample([b.x-0.2,1.2,b.z-0.3], carrying, perCell);
      close(x,b.x); close(z,b.z); assert(body.ok(b.x,b.z));
      assert.equal(b.pace,'walk'); assert.equal(b.holding,carrying ? o.i : -1);
      route.push([b.steps,dx,dz,...feet(),b.holding]);
    }
    axes[2] = 0; axes[3] = 0;
    close(gap(me(),to),0);
  }
  walk([10.6,8.5],false);
  const take = feet(), pickup = [o.x,1.05,o.z];
  sample(pickup,false); assert.equal(hands.offered(pickup),o.i);
  sample(pickup,true); assert.equal(b.holding,o.i);
  walk([6,9.5],true);
  const still = feet(), stopAt = b.steps/BODY_HZ;
  // Two paired nights make the same hand movement. Only the grip differs:
  // open in one, held in the other. The Listener wakes on the game's clock.
  const pose = (d,h) => [b.x+0.6*d,h,b.z-0.8*d], low = pose(0.3,1.25), high = pose(0.82,1.43);
  while (b.steps < (rules.wakes[0]+2)*BODY_HZ) sample(low,true);
  assert(listener.awake && night.t >= listener.graceUntil && b.holding === o.i);
  const wake = s.story.find(v => v.type === 'wake' && v.who === 'listener')?.t;
  assert.equal(wake,rules.wakes[0]);
  const prefix = structuredClone(s.inputs);
  const before = { wake, take, still, stopAt, steps: b.steps, cells: route.length,
    metres: round(route.length*nav.res), motion: digest(route), prior: digest([s.inputs,records]) };
  sample(high,!release);
  const t = source.thrown && structuredClone(source.thrown);
  assert.equal(!!t,release);
  if (exit) return exit({ body,s,rules,sample,pads,release,listener,before,high,close,
    hits,landed,transfers,m,records,way,r });
  for (let k=0; k<8*BODY_HZ; k+=3) sample(high,!release);
  assert.deepEqual(feet(),still);
  assert(records.length && records.every(v => v.heardAt === untracked && !v.player && !v.self));
  assert(!s.story.some(e => e.type === 'hunt' || e.type === 'caught'));
  assert.equal(transfers.length,release ? 2 : 1);
  assert.equal(transfers[0].want,o.i);
  assert.equal(hits.length,Number(release)); assert.equal(calls.length,hits.length);
  assert.equal(landed.length,hits.length); assert.equal(m.broken,release);
  assert.equal(b.holding, release ? -1 : o.i);
  if (!release) return { hand,before,records,prefix };
  const impact = [m.x,m.z], flight = path(t.foot,t);
  assert.equal(flight.stop,null); close(gap(flight.floor,impact),0);
  assert(gap(still,impact)>3);
  const [hit] = hits;
  assert.equal(calls[0][0],hit.t); assert.equal(calls[0][1].thing,'N3');
  assert(!hit.byPlayer && hit.loud && hit.r === rules.noise[nav.noise[o.i].reach]);
  const nodeAt = [nav.x[hit.node],nav.y[hit.node]];
  assert(gap(nodeAt,impact)<0.5);
  return { hand,before,records,prefix,hit,impact,nodeAt,flightSteps:flight.steps,velocity:t.speed };
}

export function compareSound(thrown,quiet) {
  const { hand,before,records,hit,impact,nodeAt,velocity,flightSteps } = thrown;
  assert.equal(hand,quiet.hand);
  assert.equal(thrown.prefix.length,quiet.prefix.length);
  thrown.prefix.forEach((step,k) => {
    if (digest(step) !== digest(quiet.prefix[k])) console.error('Different input at rules step',k,hand);
    assert.deepEqual(step, quiet.prefix[k]);
  });
  assert.deepEqual(records.map(r => [r.t,r.feet]),quiet.records.map(r => [r.t,r.feet]));
  const at = records.findIndex(r => r.t === hit.t);
  assert(at>0);
  for (let k=0; k<at; k++) assert.deepEqual(records[k],quiet.records[k]);
  assert.deepEqual(before,quiet.before);
  const a = records[at], i = records.findIndex(v => v.t >= hit.t && v.node === hit.node && v.mode === 'search');
  assert(a.mode === 'hunt' && a.last === hit.node && a.player === false);
  assert(i>at); assert(records.slice(at,i).every(r => r.last === hit.node && r.player === false));
  const arrived = records[i], control = quiet.records[i];
  const toGlass = distance(arrived.at,impact), silent = distance(control.at,impact);
  assert(toGlass<0.5 && silent-toGlass>=5);
  assert(distance(arrived.at,before.still)>3);
  return { hand, ...before, speed:round(velocity), flightSteps, impact:pair(impact),
    soundAt:hit.t, target:hit.node, at:nodeAt, reach:hit.r, searchAt:arrived.t,
    listenerToGlass:round(toGlass), listenerToPlayer:round(distance(arrived.at,before.still)),
    quietToSamePoint:round(silent), quietPosition:pair(control.at), quietMode:control.mode,
    throws:1, quietThrows:0, chasesOfPlayer:0, trace:digest([records,quiet.records]) };
}
