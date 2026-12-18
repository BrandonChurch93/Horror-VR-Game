// Run from the lead root: node tools/lib/xr-release-read.mjs --exit
// Paired stick routes through D1 toward the cleaner's cupboard. Stop outside
// it or --cover to try the handle. The last line of the test is NOT dawn.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { BODY_HZ } from '../../src/core/time.js';
const sha = v => createHash('sha256').update(JSON.stringify(v)).digest('hex');
const round = v => +v.toFixed(5);

function depart({ body,s,rules,sample,pads,release,listener:c,before,high,close,hits,
  landed,transfers,m,records,way,r }, time, pace, cover) {
  const { night } = s, b = body.state;
  const left = pads.find(v => v.handedness === 'left').gamepad;
  const trace = [], steps = [], signals = [], switches = [];
  const xy = () => [round(b.x),round(b.z)];
  const target = [10.4,11.5], stride = rules.player[pace]/BODY_HZ;
  assert.equal(body.hides[7].code,'H8'); assert.equal(night.hideOpen[7],1);
  s.onStep(events => {
    if (cover?.until && b.steps >= cover.until*BODY_HZ) return;
    const t = night.t;
    const track = { t, xy:xy(), at:night.posOf(c).map(round), mode:c.mode, target:c.last,
      player:!!c.ep?.player, last:c.heardAt, distance:round(c.dP), direct:round(c.eP) };
    if (track.player && !trace.at(-1)?.player) {
      assert(night.sounds.some(e => e.byPlayer && e.self && e.what === pace));
      switches.push({ t, from:trace.at(-1)?.mode, previousTarget:trace.at(-1)?.target,
        to:track.mode, aim:track.target, started:c.ep.t0, chaseCount:night.result.chases[c.i],
        walked:track.distance, threshold:rules.sting*(night.F.pa ? rules.noise.paMusic : 1),
        stingUntil:night.stingUntil[c.i], hunting:events.some(e => e.what === 'hunt starts' && e.who === c.id),
        sting:events.some(e => e.what === 'sting' && e.who === c.id),
        fast:events.some(e=>e.what === 'breath' && e.how === 'fast') });
    }
    for (const e of events) {
      if (e.what === 'music' && e.near.some(v => v.who === c.id)) track.music = true;
      if (e.what === 'heartbeat' && e.hunted) track.hunted = true;
      if (e.what === 'steps') steps.push([t,e.pace]);
      if (['sting','hunt starts','scream','catch hit','landed','knocked','in hiding'].includes(e.what)) signals.push([t,e]);
    }
    trace.push(track);
  });
  while (b.steps < time*BODY_HZ) sample(high,!release);
  const start = b.steps;
  assert.equal(start,time*BODY_HZ);
  assert.deepEqual(xy(),before.still);
  assert.equal(hits.length,Number(release));
  assert.equal(landed.length,hits.length);
  assert.equal(m.broken,release);
  assert(records.every(v => !v.player && !v.self));
  const lead = sha([s.inputs,records,trace]);
  const offset = [high[0]-b.x,high[1],high[2]-b.z];
  const bodyPath = [];
  let travelled = 0, door = null, arrived = null;
  // The same head direction as on the approach. Click the stick once to
  // start running; release the button on the next step without centring.
  function feed(dx, dz) {
    assert(!s.over);
    const amp = pace === 'sneak' ? 0.4 : 1;
    left.axes[2] = -dz*amp; left.axes[3] = dx*amp;
    const click = pace === 'run' && b.steps === start;
    Object.assign(left.buttons[3],{pressed:click,value:Number(click)});
    const [x,z] = [b.x,b.z];
    sample([b.x+offset[0],offset[1],b.z+offset[2]],!release,1);
    assert.equal(b.pace,dx||dz ? pace : 'still');
    assert(body.ok(b.x,b.z)); close(b.x,x+stride*dx); close(b.z,z+stride*dz);
    if (dx||dz) {
      travelled += Math.hypot(b.x-x,b.z-z);
      if (door === null && b.z >= 10-1e-7) door = [b.steps,...xy()];
      bodyPath.push(xy());
    }
  }
  for (const [dx,dz,len] of [[0,1,2],[1,0,4.4]]) {
    const n = Math.round(len/stride); close(stride*n,len);
    for (let k=0; k<n && !s.over; k++) feed(dx,dz);
  }
  if (!s.over) {
    assert.deepEqual(xy(),target); close(travelled,6.4);
    arrived = b.steps/BODY_HZ;
  }
  const atDoor = sha([s.inputs,trace,steps,signals,bodyPath]);
  assert(arrived !== null && b.phase === 'free' && !way.holds() && way.state().pulses === 0);
  let attempt = null;
  if (cover) attempt = cupboard({ b,s,left,sample,way,r,release,offset,close,rules },cover);
  else while (!s.over && b.steps < 44*BODY_HZ) feed(0,0);
  assert.equal(transfers.length,release ? 2 : 1);
  assert.equal(landed.length,Number(release));
  assert.equal(signals.filter(([,e]) => e.what === 'knocked').length,0);
  assert(steps.length && steps.every(([,p]) => p === pace));
  const first = key => trace.find(v => v[key])?.t ?? null;
  const firstHeard = trace.find(v => v.last >= time);
  const caught = s.over ? night.result : null;
  if (caught) {
    assert.equal(caught.caughtBy,c.id); assert.equal(caught.reason,'caught');
    assert(caught.endT >= c.heardAt && caught.endT-c.heardAt <= rules.listener.memory);
    assert.equal(signals.filter(([,e]) => e.what === 'scream').length,1);
    assert.equal(signals.filter(([,e]) => e.what === 'catch hit').length,1);
  }
  assert.equal(switches.length,night.result.chases[c.i]);
  assert.equal(first('hunted'),first('player'));
  if (caught) assert(first('music') !== null && first('music') < caught.tCatch);
  return { release,time,pace,prior:before.prior,lead,firstStep:steps[0][0],door,
    travel:round(travelled),stop:xy(),arrived,until:night.t,stepCount:bodyPath.length,path:sha(bodyPath),
    heard:firstHeard?.t ?? null, heardRange:firstHeard?.distance ?? null, targeted:first('player'),
    warningInSegment:first('music'), fastHeart:first('hunted'), chases:night.result.chases[c.i],
    closest:Math.min(...trace.map(v=>v.direct)), lastHeard:c.heardAt>=time ? c.heardAt : null,
    caught:caught?.endT ?? null, signals:signals.map(([t,e])=>[t,e.what]),
    evidence:sha([trace,signals,steps]),atDoor,switches,attempt };
}

// Use the handle that way.js actually offers. Move the head and the hand
// over 12 samples, close once, pull over 12 samples, then stay still.
// When already carrying the jar, use the trigger without opening the grip.
function cupboard({ b,s,left,sample,way,r,release,offset,close,rules },{wait=0,press=true,observeEntry,until=44}) {
  const { night } = s, first = b.steps;
  const from = [b.x+offset[0],offset[1],b.z+offset[2]];
  const h = b.focus?.o;
  assert.equal(h?.code,'H8'); assert(b.focus.open && b.prompt.includes(h.name));
  const { rest,way:dir,need } = way.edgeOf(h,'in');
  assert(need > 0 && dir);
  const seen = [], pull = [], motion = [], yaw = r.state.head.yaw;
  left.axes[2] = 0; left.axes[3] = 0;
  Object.assign(left.buttons[3],{pressed:false,value:0});
  let entering = null, hidden = null, dark = null, maxMove = 0, last = [b.x,b.z];
  let atEntry = null, nearest = null;
  const c = night.C.find(o=>o.id==='listener');
  while (!s.over && b.steps < until*BODY_HZ) {
    const n = b.steps-first+1-wait, a = Math.min(1,Math.max(0,n/12));
    const closed = press && n >= 13 && n <= 25, amount = Math.max(0,Math.min(1,(n-13)/12));
    if (n >= 1 && n <= 12) r.setHead(0,rules.hand.eye,0,yaw-a*Math.PI/2,0);
    const hand = rest.map((v,i)=>from[i]+(v-from[i])*a+need*amount*dir[i]);
    if (n <= 25) motion.push([b.steps,r.state.head.yaw,...hand]);
    const trigger = closed && !release;
    Object.assign(left.buttons[0],{pressed:trigger,value:Number(trigger)});
    const before = c.node;
    sample(hand,!release || closed,1);
    const w = way.state();
    if (closed) {
      assert.equal(w.cur?.code,'H8'); assert(w.cur.held);
      close(w.cur.d,need*amount);
      pull.push([b.steps,round(w.cur.d),w.pulses]);
    }
    assert.equal(w.pulses,Number(press && n >= 25));
    const distance = () => ({ t:night.t, phase:b.phase, d:round(c.dP), mode:c.mode,
      heardAt:c.heardAt < 0 ? null : c.heardAt, heardSpot:c.heardHide });
    if (!nearest || c.dP < nearest.d-1e-5) nearest = distance();
    const shift = Math.hypot(b.x-last[0],b.z-last[1]); last=[b.x,b.z];
    maxMove = Math.max(maxMove,shift);
    if (b.phase !== 'free') assert.equal(b.hidden,h.i);
    if (b.phase === 'entering') entering ??= night.t;
    if (b.phase === 'hidden') {
      if (hidden === null && observeEntry) {
        // finishEnter makes sound at the cupboard's node. Hearing is tested
        // before advance, whereas contact uses post-move c.dP. Neither is a
        // distance from a rendered head or a glove.
        const only = night.sounds.filter(e => e.byPlayer);
        assert.equal(only.length,1);
        const [sound] = only;
        assert.equal(sound.hide,h.i);
        assert.equal(sound.r,rules.listener.hearSneak);
        assert(!sound.self && !night.F.mask && !night.F.pa);
        assert.equal(night.P.hidden,h.i);
        assert(night.told.some(e=>e.type === 'hide' && e.hide === 'H8'));
        observeEntry({ before, node:sound.node, radius:sound.r, d:c.dP, heard:c.heardAt === night.t && c.heardHide === h.i,
          caught:night.told.some(e=>e.type === 'caught' && e.who === c.id) });
      }
      hidden ??= night.t;
      atEntry ??= distance();
      if (!b.torch) dark ??= b.steps;
      close(b.x,h.x); close(b.z,h.z);
    }
    assert.equal(b.pace,'still');
    seen.push([b.steps,b.phase,b.x,b.z,b.torch,w.pulses]);
  }
  const w = way.state(), inside = s.story.filter(e=>e.type === 'hide');
  assert.equal(inside.length,Number(hidden !== null));
  if (hidden !== null) {
    assert.equal(inside[0].hide,'H8'); assert.equal(inside[0].t,hidden);
    assert.equal(hidden-entering,Math.ceil(rules.player.hideEnter/rules.dt)*rules.dt);
    if (!s.over) assert(dark !== null);
  }
  return { action:!press?'open hand':release?'grip':'trigger holding N3',rest,need,pulls:pull.length,
    lastPull:pull.at(-1),pulses:w.pulses,entering,hidden,darkStep:dark,
    wait,press,motion:sha(motion),nearest,atEntry,
    caughtWhile:s.over ? night.result.catchWhile : null,end:b.phase,maxMove:round(maxMove),trace:sha(seen) };
}

export function compareExits(run,cover) {
  const rows = [];
  for (const time of [33,35.5]) for (const release of [true,false]) {
    const fork = ['sneak','walk','run'].map(pace => run(release,args => depart(args,time,pace,cover)));
    assert.equal(new Set(fork.map(row => row.lead)).size,1);
    rows.push(...fork);
  }
  assert.equal(new Set(rows.map(row => row.prior)).size,1);
  for (const row of rows) assert.equal(row.path,rows.find(other=>other.pace===row.pace).path);
  console.log(JSON.stringify({ scope:'Seed 1, left grip, same 59.1 m approach, leave D1 toward H8. Synthetic pads, no rendering or listening.',
    cover,
    endStep:44*BODY_HZ, memory: 'Age of the last personal sound checked on each catch', rows }, null, 2));
}

// The fast escape, not all timings on the map. Resolve the actual 60 Hz
// hand steps separately from the 4 Hz decisions. Do not assume monotonicity.
export function entryWindow(run, dist) {
  const inspected = new Map();
  const play = (wait,press) => run(true,args => depart(args,33,'run',{ wait,press,
    observeEntry: e => {
      assert(press && !inspected.has(wait));
      const metres = dist(e.before,e.node);
      assert.equal(e.heard,metres <= e.radius);
      // In this one unobstructed chase the last step was heard outside H8,
      // so it cannot identify the hiding spot. See night.js, tick().
      assert.equal(e.caught,e.heard && e.d <= 1.2);
      inspected.set(wait,{ ...e, d:round(e.d), metres:round(metres) });
    }
  }));
  const all = Array.from({length:BODY_HZ+1},(_,n)=>play(n,true));
  const groups = [];
  for (const u of all) {
    const a = u.attempt;
    assert.equal(u.atDoor,all[0].atDoor);
    assert.equal(a.pulses,1);
    assert.equal(a.lastPull[0],Math.round(u.arrived*BODY_HZ)+a.wait+25);
    const signature = [a.entering,a.hidden,u.caught,a.caughtWhile,a.end];
    if (!groups.length || sha(groups.at(-1).signature)!==sha(signature)) {
      groups.push({ first:a.wait,signature,firstPulse:a.lastPull[0],atEntry:a.atEntry,nearest:a.nearest });
    }
    assert.equal(inspected.has(a.wait),a.hidden !== null);
    const entry = inspected.get(a.wait) ?? null;
    const g = groups.at(-1);
    if (g.first === a.wait) g.entrySound = entry;
    else assert.deepEqual(g.entrySound,entry);
    Object.assign(g,{last:a.wait,lastPulse:a.lastPull[0]});
  }
  const controls = [...new Set(groups.flatMap(g=>[g.first,g.last]))].map(wait=>{
    const u = play(wait,false);
    assert.equal(u.atDoor,all[wait].atDoor);
    assert.equal(u.attempt.motion,all[wait].attempt.motion);
    assert.equal(u.attempt.pulses,0); assert.equal(u.attempt.hidden,null);
    return {wait,caught:u.caught,until:u.until,motion:u.attempt.motion};
  });
  console.log(JSON.stringify({ scope:'One synthetic early run after N3, no rendered play. Delay only the complete hand and head sequence after arrival.',
    hz:BODY_HZ,atDoor:all[0].atDoor,arrived:all[0].arrived,until:Math.max(...all.map(u=>u.until)),
    columns:['entering','hidden','caught','caughtWhile','lastPhase'],groups,controls,
    samples:all.length,closedTrace:sha(all),openTrace:sha(controls) },null,2));
}

// Resume the same live session without changing the night or the Listener.
// A separate "still" control pushes the inner handle but never moves the stick.
export function escape(run) {
  const rows = [];
  for (const start of [37,40,44,48,52]) for (const pace of ['still','sneak','run']) {
    rows.push(run(true,args => {
      const entered = depart(args,33,'run',{until:start});
      const { body,s,way,pads,r,sample,rules,listener:c,close } = args;
      const b = body.state, { night } = s, h = body.hides[7];
      assert.equal(b.phase,'hidden'); assert.equal(b.steps,start*BODY_HZ);
      assert.equal(entered.attempt.hidden,36.5);
      assert.equal(way.state().pulses,1);
      const at = sha([s.inputs,s.story,entered.attempt.trace,c.node,c.heardAt,c.dP]);
      const left = pads.find(v=>v.handedness === 'left').gamepad;
      const inside = way.edgeOf(h,'out'), outer = way.edgeOf(h,'in');
      const from = outer.rest.map((v,i)=>v+outer.need*outer.way[i]);
      const { rest,need,way:dir } = inside;
      assert(dir && need > 0);
      const range = round(c.dP), route = [];
      let out = null, free = null, steps = 0, jump = null, heard = null;
      const goal = pace === 'still' ? 0 : BODY_HZ*4/rules.player[pace];
      assert(Number.isInteger(goal));
      const move = rest.map((v,i)=>v+need*dir[i]);
      const startStep = b.steps;
      while (!s.over && b.steps < 60*BODY_HZ) {
        const k = b.steps-startStep+1, a = Math.min(1,k/12);
        const pull = Math.min(1,Math.max(0,(k-13)/12));
        const squeeze = k >= 13 && k <= 25;
        const hand = rest.map((v,i)=>from[i]+(v-from[i])*a+pull*need*dir[i]);
        const forward = free !== null && steps < goal;
        const [x,z] = [b.x,b.z];
        if (forward) {
          r.setHead(0,rules.hand.eye,0,Math.PI/2-r.state.yaw,0);
          const click = pace === 'run' && steps === 0;
          Object.assign(left.buttons[3],{pressed:click,value:Number(click)});
          left.axes[3] = pace === 'sneak' ? -0.4 : -1;
        } else {
          Object.assign(left.buttons[3],{pressed:false,value:0});
          left.axes[3] = 0;
        }
        if (k > 25) { hand[0] = move[0]+(x-h.x); hand[2] = move[2]+(z-h.z); }
        sample(hand,squeeze,1);
        const state = way.state();
        assert.equal(state.pulses,k < 25 ? 1 : 2);
        if (squeeze) {
          assert(state.cur?.held && state.cur.mode === 'out' && state.cur.code === h.code);
          close(state.cur.d,need*pull);
        }
        if (b.phase === 'exiting') out ??= night.t;
        if (b.phase === 'free' && free === null) {
          assert(out !== null);
          free = night.t; jump = round(Math.hypot(b.x-x,b.z-z));
          close(b.x,h.ex); close(b.z,h.ez);
        }
        if (forward) {
          assert.equal(b.pace,pace); assert(body.ok(b.x,b.z));
          close(x-b.x,rules.player[pace]/BODY_HZ); close(b.z,z); steps++;
        }
        if (c.heardAt >= start) heard ??= c.heardAt;
        route.push([b.steps,b.phase,b.x,b.z,c.mode,c.dP,c.heardAt]);
      }
      assert.equal(s.story.filter(e=>e.type === 'unhide').length,1);
      assert(free !== null);
      if (!s.over) assert.equal(steps,goal);
      if (s.over) {
        assert.equal(night.result.caughtBy,'listener');
        assert(night.t-c.heardAt <= rules.listener.memory);
      }
      return { start,pace,at,range,need,out,free,jump,heard,steps,metres:round(h.ex-b.x),
        caught:s.over ? night.t : null,until:night.t,trace:sha(route) };
    }));
  }
  for (const v of rows) {
    const same = rows.find(z=>z.start === v.start);
    assert.equal(v.at,same.at); assert.equal(v.free,same.free);
  }
  console.log(JSON.stringify({scope:'Seed 1 only. Start reaching at the indicated body time. Push H8 open, then stay or go four metres west. Rules times, not an end to the night.',
    rows },null,2));
}
