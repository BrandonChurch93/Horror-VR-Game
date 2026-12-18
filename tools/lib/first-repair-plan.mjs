// R437. Fixed inputs, not a solver. Seed 1 only, including the two early losses.
// Run was primary, walk the planned fallback. Sneak was added AFTER both losses.
// Inputs and per-body-step trace hashes pin the separate Node handoff of lead 906.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

export const sha = b => createHash('sha256').update(b).digest('hex');
export const revision = 'e3b5d9af6204a77e497ccde9e2446c23684a304b';
export const tree = 'c6473082b4568aa14a1cd362a75e652e2d7a64eb';
export const seed = 1;
// Keep the photo selection the same at both viewport sizes. Other steps still
// have the observed state and each rule beat is recorded independently.
export function photoSteps(pace) {
  return {
    run: [60,90,2145,2146,2296,2349,2470,2506,2586,2610,2611],
    walk: [3023,3076,3210,3211],
    sneak: [2146,2509,3455,4129,4195,4723,4783,4909,5236,5258,5423,5424,5446,5611,5715,5716],
  }[pace];
}
const plans = {
  run: {
    modifier: 'ShiftLeft', legs: [[53,-1406],[103,-578],[17,163],[117,-525],[25,238]],
    inputs: '014b0cf837eba741d5fabdf3b64226b478820c7a24149e0018b1c64de14be704',
    ticks: 'ad20f462494891635971f28ea47cf1ce677fd42a2f85deacfd7f1fd25e63194e',
  },
  walk: {
    legs: [[107,-1406],[205,-580],[34,161],[234,-520],[147,237],[188,293]],
    inputs: '14f107cf35f63a53107175ab2b7a91d2cd5db712765cabd20c9c7ed11438357d',
    ticks: '64743de7b6bee440f4078c699288f8c0574d355477efbae90fa5bf3f6776ef14',
  },
  sneak: {
    modifier: 'ControlLeft', legs: [[213,-1406],[410,-579],[69,159],[467,-520],[294,238],
      [380,292],[66,-311],[528,-647],[186,530],[349,-218],[165,311]],
    inputs: 'dccbaea81d910f9e94c6f06ef2371c7c0e51bbccb66dc96c4df18e3fd2eefc69',
    ticks: '14aa60e9bf57749f90ca7e69b5d10e0ae3e4e6d98cabc693619019597916b7e4',
  },
};

export function commands(pace) {
  assert(Object.hasOwn(plans,pace));
  const p = plans[pace], list = [];
  let end = 0;
  function add(name,n,dx=0,tap=[],hold=[]) {
    const start = end;
    end += n;
    list.push({name,n,dx,dy:0,tap,hold,start,end});
  }
  add('office',60); add('lift',30,0,['Tab']); add('break',2056); add('read',120); add('lower',30,0,['Tab']);
  p.legs.forEach(([n,dx],i) => add('leg'+(i+1),n,dx,[],[p.modifier,'KeyW'].filter(Boolean)));
  if (pace === 'sneak') { add('aim',1,25); add('hold',292,0,[],['KeyE']); }
  const tuples = list.map(({n,dx,dy,tap,hold}) => [n,dx,dy,tap,hold]);
  assert.equal(sha(JSON.stringify(tuples)),p.inputs);
  return list;
}

// The map uses (x,y) for world (x,z). A rule's nearest grid node is not the
// instant the body crosses an opening. Intersect the segment with its plane.
export function room(map,x,z) {
  const rooms = map.rooms.filter(r => r.rects.some(([a,b,c,d]) => x>=a && z>=b && x<c && z<d));
  assert.equal(rooms.length,1);
  return rooms[0].id;
}
export function crossing(map,before,after,radius) {
  const from = room(map,...before), to = room(map,...after);
  if (from === to) return null;
  const hits = [];
  for (const d of map.doors) {
    if (![d.a,d.b].includes(from) || ![d.a,d.b].includes(to)) continue;
    const i = d.wall === 'h' ? 1 : 0, centre = [d.x,d.y];
    const k = (centre[i]-before[i])/(after[i]-before[i]);
    if (!(k>=0 && k<=1)) continue;
    const at = before.map((v,j) => v + (after[j]-v)*k);
    const margin = d.w/2 - Math.abs(at[1-i]-centre[1-i]) - radius;
    if (margin>=0) hits.push({door:d.code,from,to,at,margin});
  }
  assert.equal(hits.length,1,'crossing outside opening: '+from+' to '+to);
  return hits[0];
}

// Node prediction only. Register the real input parser on stand-in event targets,
// in a synchronous, temporary scope. No global shims are installed in Chromium.
export async function replay(root,pace) {
  const file = s => path.resolve(root,s), load = s => import(pathToFileURL(file(s)).href);
  const json = s => JSON.parse(fs.readFileSync(file(s)));
  const [{loadWorld},{createSim},{makeBody},{makeKeyboardMouse},{openSession},{BODY_DT:dt,BODY_PER_RULE:bpr}] =
    await Promise.all(['tools/lib/world-node.mjs','src/sim/night.js','src/game/body.js','src/game/input.js',
      'src/game/session.js','src/core/time.js'].map(load));
  const rules = json('config/rules.json'), map = json('data/map.json');
  const world = loadWorld(file('data'),{losTable:false,keep:1500}), {nav,sight} = world;
  const body = makeBody({nav,sight,map,rules,free:new Uint8Array(fs.readFileSync(file('data/free.u8')))});
  const list = commands(pace), ticks = [], beats = [], doors = [], screens = [], hooks = {};
  const send = (type,e) => { assert(hooks[type]); for (const f of hooks[type]) f(e); };
  const canvas = {requestPointerLock(){},addEventListener(){}};
  assert(!('document' in globalThis) && !('addEventListener' in globalThis),'standalone Node required');
  try {
    globalThis.document = {pointerLockElement:canvas,addEventListener(){},exitPointerLock(){}};
    globalThis.addEventListener = (type,fn) => (hooks[type] ??= []).push(fn);
    const source = makeKeyboardMouse(canvas,{offer:()=>-1,hide:{spots:body.hides,
      turn:()=>rules.stage.hide.turn!==false,lightOff:()=>rules.stage.hide.lightOff!==false,seconds:()=>rules.player.hideEnter}});
    const session = openSession({sim:createSim(world),nav,map,rules,body,source,seed});
    const s = body.state, N = session.night;
    const pose = () => [s.steps,s.x,s.z,s.yaw,s.pitch,Number(s.tablet)];
    const state = () => [...pose(),N.P.fixing,N.jobs[0]?.prog??0];
    const initial = pose();
    assert.equal(room(map,s.x,s.z),'office');
    session.onStep((sounds,told) => {
      // The hook has the preceding pose and the NEW rule result, before body.step.
      const listener=N.C.find(c=>c.id==='listener');
      beats.push({step:s.steps,t:N.t,told,near:sounds.find(a=>a.what==='music').near,
        listener:{awake:listener.awake,heardAt:listener.heardAt,mode:listener.mode},
        cues:sounds.filter(a=>['steps','knocked','wake','fault starts','hunt starts','fixing','scream','catch hit','fault fixed'].includes(a.what)),
        fixing:sounds.some(a=>a.what==='fixing' && a.job==='J4' && a.loud)});
    });
    let metres = 0;
    for (const c of list) {
      if (c.dx || c.dy) send('mousemove',{movementX:c.dx,movementY:c.dy,buttons:0});
      const down = code => send('keydown',{code,repeat:false,preventDefault(){}});
      const up = code => send('keyup',{code});
      for (const code of c.tap) { down(code); up(code); }
      c.hold.forEach(down);
      for (let j=c.start; j<c.end; j++) {
        const a = [s.x,s.z];
        assert(!session.over);
        session.step();
        assert.equal(s.steps,j+1);
        const b = [s.x,s.z], d = Math.hypot(b[0]-a[0],b[1]-a[1]);
        const wanted = c.hold.includes('KeyW') ? rules.player[pace]*dt : 0;
        assert(body.ok(...b) && Math.abs(d-wanted)<1e-8,'unexpected movement at '+s.steps);
        metres += d;
        const door = crossing(map,a,b,rules.hand.body);
        if (door) doors.push({step:s.steps,...door});
        ticks.push(state());
        screens.push({clock:session.clock,pace:s.pace,bodyPrompt:s.prompt,
          prompt:session.over || s.tablet ? '' : s.prompt,broken:N.jobs.length>0});
      }
      c.hold.slice().reverse().forEach(up);
    }
    assert.equal(sha(JSON.stringify(ticks)),plans[pace].ticks,'independent trace changed');
    assert.deepEqual(doors.map(d=>d.door),pace==='sneak'?['D21','D16','D11','D2']:['D21','D16']);
    assert.equal(N.result.caughtBy,'listener'); assert.equal(N.result.jobsFixed,0);
    return {pace,seed,list,dt,bpr,map,rules,initial,metres,doors,beats,ticks,screens,
      end:s.steps,hash:plans[pace].ticks,inputHash:plans[pace].inputs};
  } finally {
    delete globalThis.document;
    delete globalThis.addEventListener;
  }
}

// Stop on both sides of every boundary, all commands, and the actual last live
// picture. The hold also gets every change of the rule clock through the catch.
export function checkpoints(plan) {
  const stops = new Set(plan.list.map(c=>c.end));
  stops.add(2145); stops.add(plan.end-1);
  for (const {step} of plan.doors) { stops.add(step-1); stops.add(step); }
  let warning = false;
  for (const b of plan.beats) {
    const on = b.near.length>0;
    if (on!==warning || b.told.some(e=>['hunt','wake'].includes(e.type))) stops.add(b.step+1);
    warning = on;
    if (b.step>=plan.list.at(-1).start && plan.pace==='sneak') stops.add(b.step+1);
  }
  if (plan.pace==='sneak') stops.add(plan.list.at(-1).start+1);
  return [...stops].sort((a,b)=>a-b);
}
