// Lead QA for 09 #13. No browser, placement, timers or changes to the game.
// node tools/lib/statue-moon-read.mjs <tested checkout> [--require-still]
// Read the real session and skinned stand-in. Test the static court, not
// the renderer, its shadow map, perceived brightness or hardware.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync as read } from 'node:fs';
import { resolve } from 'node:path';
import { Box3, DoubleSide, Euler, Matrix4, Raycaster, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { BODY_HZ, BODY_PER_RULE, RULES_DT } from '../../src/core/time.js';
import { makeBody } from '../../src/game/body.js';
import { blankIntent } from '../../src/game/input.js';
import { openSession } from '../../src/game/session.js';
import { createSim } from '../../src/sim/night.js';
import { buildCreatures } from '../../src/creatures/standins.js';
import { loadWorld } from './world-node.mjs';

const [checkout, check, extra] = process.argv.slice(2);
assert(checkout && !extra && (!check || check === '--require-still'));
const file = 'public/rooms/sculpture.glb';
const json = p => JSON.parse(read(p)), sha = b => createHash('sha256').update(b).digest('hex');
const round = v => +v.toFixed(5);
const inputs = [file,'src/main.js','src/world/rooms.js','src/sim/night.js','src/sim/paths.js',
  'src/core/time.js','src/creatures/standins.js','src/game/game.js','src/game/session.js',
  'src/game/body.js','src/game/input.js','data/free.u8','data/sight.u8','data/map.json',
  'data/nav.json','data/rooms.json','data/statues.json','data/props.json',
  'src/world/props.js','config/showcase.json','config/rules.json'];
for (const p of inputs) assert(read(p).equals(read(resolve(checkout,p))),p);
const map = json('data/map.json'), rules = json('config/rules.json');
const { moon,torch } = json('config/showcase.json').look;
const grid = loadWorld('data',{losTable:false,keep:1500}), {nav,sight} = grid;
const free = read('data/free.u8'), sim = createSim(grid), statue = nav.creatures[0];
assert.equal(statue.id,'statue');
assert.equal(RULES_DT,rules.dt);
assert(moon.lux > 0 && moon.dir[1] < 0);
const source = read('src/main.js','utf8'), rooms = read('src/world/rooms.js','utf8');
assert(source.includes('new THREE.DirectionalLight(LOOK.moon.color, LOOK.moon.lux)'));
assert(source.includes('moon.position.copy(moon.target.position).addScaledVector(moonDir, -60)'));
assert(source.includes("camera.rotation.order = 'YXZ'"));
assert(source.includes('_off.set(0.22, -0.2, -0.1).applyQuaternion(camera.quaternion)'));
assert(source.includes('_e.set(v.pitch + v.torch.pitch, v.yaw + v.torch.yaw, 0)'));
assert(rooms.includes("const FLAT = new Set(['glass', 'sky', 'led', 'case', 'glow']);"));
assert(rooms.includes("m.castShadow = !flat && part !== 'floor';"));
const bytes = read(file), court = (await new GLTFLoader().parseAsync(
  bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'')).scene;
court.updateMatrixWorld(true);
assert.equal(sha(bytes),json('data/rooms.json').sculpture.sha256);
// Be conservative about surfaces; test both sides. Require glass AND sky
// in sequence, and no other hit. An empty trace would not be a positive.
court.traverse(m => { if (m.isMesh) m.material.side = DoubleSide; });
const toward = new Vector3(...moon.dir).negate().normalize();
const trace = start => new Raycaster(start,toward).intersectObject(court,true)
  .map(hit => hit.object.name);
const through = names => names.join(',') === 'sculpture_glass,sculpture_sky';
const roof = trace(new Vector3(7,2.8,35)), glass = trace(new Vector3(9.6,2.8,35.4));
assert(roof[0] === 'sculpture_ceiling' && !through(roof));
assert(through(glass) && !through([]));

// Use the placed bounds as a *veto*, not as proof that an actual triangle
// intercepted a ray. Include both states of loose props, even when absent.
const loose = [];
for (const catalog of ['data/statues.json','data/props.json']) {
  for (const [id,obj] of Object.entries(json(catalog))) for (const p of obj.place??[]) {
    if (p.room!=='sculpture') continue;
    const transform = new Matrix4().makeRotationY((p.rot??0)*Math.PI/180)
      .setPosition(p.x,p.y??0,p.z);
    const bounds = new Box3(...obj.box.map(v=>new Vector3(...v)))
      .applyMatrix4(transform).expandByScalar(0.005);
    assert(!bounds.isEmpty()); loose.push({id,bounds});
  }
}
assert(loose.some(o=>o.id==='runner') && loose.some(o=>o.id==='plaster_bust'));
function veto(ray,far=Infinity) {
  const point = new Vector3();
  return loose.filter(({bounds})=>bounds.containsPoint(ray.origin) ||
    (ray.intersectBox(bounds,point) && ray.origin.distanceTo(point)<=far)).map(o=>o.id);
}
// The rules test the player's horizontal aim, not this ray. Use the view's
// actual offset and the centre of the moving head, not the rule node.
function lampRay(view,rig) {
  assert(view.torch.on && !view.torch.pos && !view.torch.aim);
  rig.root.updateMatrixWorld(true);
  const turn = new Euler(view.pitch,view.yaw,0,'YXZ');
  const origin = new Vector3(...view.pos).add(new Vector3(0.22,-0.2,-0.1).applyEuler(turn));
  turn.set(view.pitch+view.torch.pitch,view.yaw+view.torch.yaw,0);
  const aim = new Vector3(0,0,-1).applyEuler(turn);
  const dir = rig.head.getWorldPosition(new Vector3()).sub(origin);
  const d = dir.length(), angle = dir.angleTo(aim);
  const beam = new Raycaster(origin,dir.normalize(),0,d);
  const hit = beam.intersectObject(rig.root,true)[0];
  assert(hit && hit.distance<d);
  const blocks = beam.intersectObject(court,true).filter(h=>h.distance<=hit.distance)
    .map(h=>h.object.name);
  const bounds = veto(beam.ray,hit.distance);
  const inside = d<=torch.reach && angle<=torch.angle*(1-torch.penumbra);
  return {degrees:angle*180/Math.PI,metres:d,blocks,bounds,inside,
    clear:inside && !blocks.length && !bounds.length};
}

// The extreme vertex toward the moon cannot have another triangle of this
// stand-in above it on the same ray. Verify which bone actually carries it.
function crown(rig) {
  rig.root.updateMatrixWorld(true);
  const mesh = rig.root.getObjectByProperty('isSkinnedMesh',true);
  const {position,skinIndex,skinWeight} = mesh.geometry.attributes;
  let vertex = -1, best = -Infinity;
  const v = new Vector3(), top = new Vector3();
  for (let i=0; i<position.count; i++) {
    mesh.getVertexPosition(i,v).applyMatrix4(mesh.matrixWorld);
    const h = v.dot(toward);
    if (h>best) { best=h; vertex=i; top.copy(v); }
  }
  assert.equal(skinWeight.getX(vertex),1);
  assert.equal(mesh.skeleton.bones[skinIndex.getX(vertex)],rig.head);
  return top;
}

const wake = rules.wakes[0]+rules.wakeWait, grace = wake+rules.wakeTell;
const from = wake-RULES_DT, last = grace+1.5;
const walking = 5*BODY_HZ/rules.player.walk, door = map.doors.find(d => d.code==='D20');
assert(Number.isInteger(walking) && door.wall==='v' && door.a==='office' && door.b==='sculpture');
const x = nav.x[statue.node], z = nav.y[statue.node];
const sw = nav.switches.find(p=>p.room==='sculpture'), room = sim.R.sculpture;
assert.equal(nav.room[statue.node],room);
const wallAt = wake-3;
// Alternate input-only route. Turn north after 126 steps through D20,
// walk 97 more, face the switch. Both trials turn back at the same time.
function trial(seed,flashStart,wall=null) {
  const body = makeBody({nav,sight,map,free,rules}), b = body.state;
  const intent = blankIntent(), actors = buildCreatures(map,rules), rig = actors.rigs[0];
  const s = openSession({seed,sim,nav,map,rules,body,source:{read:()=>intent}});
  const n = s.night, c = n.C[0], events = [], rows = [];
  assert.equal(c.wakeAt,rules.wakes[0]);
  let atDoor, watching, before, prompt;
  const prefix = createHash('sha256');
  const seen = { grace:0, normal:0 }, wallMotion = [], jointMotion = [], beamSamples = [];
  const moonRun = [], sunStart = grace*BODY_HZ, sunEnd = (grace+1+RULES_DT)*BODY_HZ;
  const face = (tx,tz) => Math.atan2(b.x-tx,b.z-tz)-b.yaw;
  const stop = wall===null ? walking : 223;
  const look = wall===null ? walking : (wallAt+1)*BODY_HZ;
  const commonUntil = wall===null ? wake-2 : wallAt;
  for (let step=0; step<(last+RULES_DT)*BODY_HZ; step++) {
    assert(!s.over && b.steps===step);
    intent.move[1] = step<stop ? 1 : 0;
    intent.turn[0] = step===look ? face(x,z) : wall!==null && step===126 ? -b.yaw :
      wall!==null && step===stop ? face(sw.x,sw.y) : 0;
    if (wall!==null && step===wallAt*BODY_HZ) {
      assert.equal(b.focus?.kind,'switch'); assert.equal(b.prompt,'E: light on');
      prompt = b.prompt;
    }
    intent.use = wall===true && step===wallAt*BODY_HZ;
    intent.flashlight = step>=flashStart*BODY_HZ;
    s.step();
    if (b.px>door.x && b.x<=door.x) {
      assert(!atDoor && Math.abs(b.z-door.y)<door.w/2);
      atDoor = [b.steps,round(b.x),round(b.z)];
    }
    if (step===look) {
      if (wall===null) assert(body.clearLine(b.x,b.z,x,z));
      watching = [b.x,b.z,b.yaw];
    }
    if (watching) assert.deepEqual([b.x,b.z,b.yaw],watching);
    const poses = [0,1,2].map(i=>s.creature(i,1));
    actors.step(poses,null);
    if (step<commonUntil*BODY_HZ)
      prefix.update(JSON.stringify([b.x,b.z,b.yaw,b.torch,n.t,c.node,c.awake,c.lit,poses[0]]));
    if (n.t<from) continue;
    actors.place(poses);
    const p = rig.root.position.clone();
    const joints = [rig.body,rig.neck,...rig.arms,...rig.legs].flatMap(j=>j.quaternion.toArray());
    const effective = n.roomLitEff(nav.room[c.node]);
    if (n.t>=wake) {
      assert(c.awake && c.graceUntil===grace && !n.P.tablet && rig.root.visible);
      assert.equal(nav.room[c.node],room);
      assert.equal(effective,wall===true);
      assert.equal(n.P.flash,n.t>flashStart);
      if (n.beamOn(c) && !c.lit) seen[n.t<grace?'grace':'normal']++;
      if (p.distanceTo(before.p)>1e-8) {
        if (n.beamOn(c)) {
          events.push(b.steps);
          beamSamples.push(lampRay(body.view(1,b.steps/BODY_HZ),rig));
        }
        if (effective) wallMotion.push(b.steps);
      }
      if ((effective || n.beamOn(c)) && joints.some((v,i)=>Math.abs(v-before.joints[i])>1e-8))
        jointMotion.push(b.steps);
    }
    before = {p,joints};
    // Keep the 60 Hz samples as well as the six rule endpoints for the
    // unlit walk. An iron bar could intervene between two clear endpoints.
    const moonTest = wall===null && flashStart===Infinity && b.steps>=sunStart && b.steps<=sunEnd;
    if (b.steps%BODY_PER_RULE && !moonTest) continue;
    const h = crown(rig), hits = trace(h), near = veto(new Raycaster(h,toward).ray);
    if (moonTest) {
      const ok = through(hits) && !near.length && nav.moon[c.node]===1 && !n.beamOn(c) && !effective;
      moonRun.push({step:b.steps,p,ok,hits,near});
    }
    // Last body step in this rule interval: interpolation has reached 1.
    if (b.steps%BODY_PER_RULE) continue;
    rows.push({t:n.t,step:b.steps,node:c.node,moon:nav.moon[c.node],beam:n.beamOn(c),
      effective,lit:c.lit,mode:c.mode,root:p.toArray(),ruled:n.posOf(c),top:h.toArray(),
      hits,near,through:through(hits) && !near.length});
  }
  assert(atDoor && s.story.some(e=>e.type==='wake' && e.who==='statue' && e.t===wake));
  const lights = s.story.filter(e=>e.type==='light');
  assert.deepEqual(lights,wall===true ? [{t:wallAt+RULES_DT,type:'light',room:'sculpture'}] : []);
  assert.equal(rows[0].t,from); assert.equal(rows.at(-1).t,last);
  assert.equal(rows.length,1+(last-from)/RULES_DT);
  const stretch = (a,b) => {
    const take = rows.filter(r=>r.t>=a && r.t<=b);
    const vector = row => new Vector3(...row.root);
    const start = vector(take[0]), end = vector(take.at(-1));
    return { times:[a,b],samples:take.length,roofClear:take.filter(r=>r.through).length,
      moonFlags:take.filter(r=>r.moon===1).length,beam:take.filter(r=>r.beam).length,
      room:take.filter(r=>r.effective).length,lit:take.filter(r=>r.lit).length,
      rootDelta:end.clone().sub(start).toArray().map(round),
      groundDisplacement:round(Math.hypot(end.x-start.x,end.z-start.z)),
      maxDrift:round(Math.max(...take.map(p=>vector(p).distanceTo(start)))) };
  };
  const range = a => ({total:a.length,first:a[0]??null,last:a.at(-1)??null});
  let roofPath = null;
  if (moonRun.length) {
    assert.equal(moonRun.length,1+sunEnd-sunStart);
    const moves = [], breaks = [];
    for (const [i,r] of moonRun.entries()) {
      assert.equal(r.step,sunStart+i);
      if (!r.ok) breaks.push({step:r.step,hits:r.hits,near:r.near});
      if (i && r.ok && moonRun[i-1].ok && r.p.distanceTo(moonRun[i-1].p)>1e-8)
        moves.push(r.step);
    }
    roofPath = {samples:moonRun.length,clear:moonRun.length-breaks.length,
      firstBlocked:breaks[0]??null,lastBlocked:breaks.at(-1)??null,clearMoves:range(moves)};
  }
  const beamRays = !beamSamples.length ? null : {
    clear:beamSamples.filter(q=>q.clear).length,
    maxDegrees:Math.max(...beamSamples.map(q=>q.degrees)),maxDistance:Math.max(...beamSamples.map(q=>q.metres)),
    firstObstruction:beamSamples.find(q=>!q.clear)??null
  };
  return { seed,flashAt:Number.isFinite(flashStart)?flashStart:null,atDoor,watching:watching.map(round),
    wall,prompt,lights,prefix:prefix.digest('hex'),beamMotion:range(events),beamRays,beamWithoutFlagSteps:seen,
    wallMotion:range(wallMotion),jointMotion:range(jointMotion),roofPath,
    descent:stretch(from,wake+rules.stage.wakeStep-RULES_DT),
    afterGrace:stretch(grace-RULES_DT,grace+1),rows };
}
const results = [], failures = [];
for (const seed of [5,8,9]) {
  const group = [Infinity,grace-2,wake-2].map(t=>trial(seed,t));
  const [off,late,early] = group;
  assert.equal(new Set(group.map(g=>g.prefix)).size,1);
  assert.deepEqual(late.rows.filter(r=>r.t<=grace-2),off.rows.filter(r=>r.t<=grace-2));
  const paired = late.afterGrace;
  assert(paired.beam===paired.samples && paired.lit>0);
  if (paired.maxDrift || late.jointMotion.total) failures.push({seed,issue:'motion with late beam',root:paired.maxDrift,joints:late.jointMotion.total});
  assert(early.descent.beam===early.descent.samples);
  assert(off.roofPath && off.roofPath.clear>1);
  if (off.roofPath.clearMoves.total)
    failures.push({seed,issue:'motion with moon flags and successive clear court roof rays',steps:off.roofPath.clearMoves.total});
  if (early.beamMotion.total || early.jointMotion.total) failures.push({seed,issue:'motion while beamOn is true'});
  const a = trial(seed,Infinity,false), b = trial(seed,Infinity,true);
  assert.equal(a.prefix,b.prefix); assert.deepEqual(a.watching,b.watching);
  assert(!a.descent.room && b.descent.room===b.descent.samples);
  if (b.wallMotion.total || b.jointMotion.total) failures.push({seed,issue:'motion with switched room light'});
  group.push(a,b);
  for (const {rows,...result} of group) {
    results.push({...result,knots:rows.filter(r=>[from,wake,wake+0.75,last].includes(r.t) ||
      (r.t>=grace-RULES_DT && r.t<=grace+1))});
  }
}
console.log(JSON.stringify({test:'09 #13, rules and pose, not a light readback',inputs:inputs.length,
  court:sha(bytes),moon,torchCoreDeg:torch.angle*(1-torch.penumbra)*180/Math.PI,
  controls:{roof,glass,loose:loose.map(p=>p.id)},results,failures},(_,v)=>typeof v==='number'?round(v):v,2));
if (check && failures.length) process.exitCode=1;
