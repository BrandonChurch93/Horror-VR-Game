// Service threshold to J6, then H11 and out to D13. Exercise the baked batch and
// player's walking grid, not just a bounding box around the new art.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { Box3, Matrix4, Raycaster, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { engine } from './lib/dock-throw-replay.mjs';
import { map, nav, rules, sim, world } from './lib/listener-walk.mjs';
import { sight, signFixture, thingsFixture } from './lib/room-trim.mjs';
import { makeBody } from '../src/game/body.js';
import { openSession } from '../src/game/session.js';
import { makeFirstWarning, makeTabletWarning, signRoute } from '../src/game/directions.js';
import { ownThings } from '../src/game/own.js';
import { clearIsland } from '../src/game/pressed-metal.js';

const { api } = await engine(true);
const { scene } = await new GLTFLoader().parseAsync(Uint8Array.from(read('public/rooms/armour.glb')).buffer,'');
const metal = scene.getObjectByName('armour_metal').geometry;
const room = map.rooms.find(o=>o.id==='armour'), finished = [room.id];
const horse = map.furn.find(f=>f.id==='horse');
const swords = map.furn.filter(f=>f.room===room.id && f.name==='Sword case');
assert.equal(swords.length,2);
const original = metal.index;
assert.equal(original.count,4710*3);
assert(!clearIsland(metal,horse,0,327));
assert(!clearIsland(metal,{...horse,x1:8.5},0,328));
assert(!clearIsland(metal,swords[0],.43,151));
assert.equal(metal.index,original);
const body = makeBody({ nav, map, rules, sight:world.sight, free:new Uint8Array(read('data/free.u8')) });
const own = ownThings(JSON.parse(read('data/rooms.json')), finished, map, rules.stage.switchAt);
const coverMeshes = { armour:scene.getObjectByName('armour_wood').geometry, knight:metal,
  tent:scene.getObjectByName('armour_plaster').geometry };
const things = thingsFixture(() => api.buildThings({ body, map, nav, rules, own, finished, coverMeshes }));
const { group } = things;
const trim = group.getObjectByName('Armour hall inlay and fittings');
assert.equal(metal.index.count,(4710-328-11*278-2*152)*3);
const mount = group.getObjectByName(horse.name), base = group.getObjectByName('Sun pedestal');
const ranks = group.children.filter(m=>m.name.startsWith('Standing guard '));
const exhibits3D = [trim, mount, base, ...ranks];
assert.equal(ranks.length,3);
for (const m of exhibits3D) {
  assert.equal(m.userData.room,room.id);
  m.updateWorldMatrix(true,true);
  for (const a of Object.values(m.geometry.attributes)) assert(a.array.every(Number.isFinite));
}
const box = f => new Box3(new Vector3(f.x0,0,f.y0),new Vector3(f.x1,f.h,f.y1));
const niches = map.furn.filter(f=>f.room===room.id && f.name==='Suit of armour');
assert.equal(niches.length,11);
const remaining = new Set(niches);
const guards = [];
for (const row of ranks) {
  assert(row.isInstancedMesh);
  for (let i=0; i<row.count; i++) {
    const m = new Matrix4();
    row.getMatrixAt(i,m);
    const bounds = row.geometry.boundingBox.clone().applyMatrix4(m);
    const f = [...remaining].find(f=>box(f).expandByScalar(.016).containsBox(bounds));
    assert(f,'armour outside case at '+bounds.min.toArray());
    remaining.delete(f);
    const axis = new Vector3(0,0,1).transformDirection(m);
    const expected = f.id.startsWith('w') ? [1,0,0] : [0,0,f.y0<21 ? 1 : -1];
    assert(axis.distanceTo(new Vector3(...expected))<.001,f.id+' faces into the oak');
    const at = (x,y,z) => new Vector3(x,y,z).applyMatrix4(m);
    guards.push({row,at});
    for (const [eye,target] of [[[.13,1.12,-1],[.13,1.12,-.42]],[[-1,.25,0],[-.34,.25,0]]]) {
      const ray = new Raycaster(at(...eye),at(...target).sub(at(...eye)).normalize(),0,.7);
      const hit = ray.intersectObject(row,false)[0];
      assert.equal(hit?.instanceId,i,f.id+' reverse panel');
      const part = row.userData.parts.find(p=>hit.faceIndex*3>=p.first && hit.faceIndex*3<p.first+p.count);
      assert.equal(part.piece,'oak panel');
    }
    for (const [x,y,name] of [[.055,1.70,'helm'],[.04,1.612,'eye slit'],[0,1.062,'stone'],[0,.45,'blade']]) {
      const hit = new Raycaster(at(x,y,.9),axis.clone().negate(),0,.92).intersectObject(row,false)[0];
      assert.equal(hit?.instanceId,i);
      const part = row.userData.parts.find(p=>hit.faceIndex*3>=p.first && hit.faceIndex*3<p.first+p.count);
      assert.equal(part.piece,name,f.id+' '+name+' obscured by '+part.piece);
    }
  }
}
assert.equal(remaining.size,0);
const foot = box(horse);
foot.max.y = room.ceil-.6; // strobe above the sculpture
assert(foot.containsBox(new Box3().setFromObject(mount,true)));
foot.max.y = 1.75;
assert(foot.expandByScalar(.025).containsBox(new Box3().setFromObject(base,true)));
const grid = read('data/free.u8'), at = (x,z) => Math.floor(z/nav.res)*nav.NX + Math.floor(x/nav.res);
const { position, normal } = trim.geometry.attributes;
const exhibits = map.furn.filter(f=>f.room==='armour').map(box);
const cases = map.furn.filter(f=>f.id.startsWith('case_a')||f.id==='cannon').map(f=>box(f).expandByScalar(.025));
const niche = niches.find(f=>f.id==='wsuit0');
cases.push(box(niche).expandByScalar(.02));
const paths = trim.userData.parts.filter(o=>o.piece==='floor paint');
assert.equal(paths.length,20);
let samples = 0, clearance = Infinity;
const p = new Vector3(), from = new Vector3(), to = new Vector3();
const vertex = (i,v) => v.fromBufferAttribute(position,i).applyMatrix4(trim.matrixWorld);
// A blade must be raised inside its bay. The third case keeps its four
// original helmets. Check the actual merged triangles, not the plan.
const blades = trim.userData.parts.filter(p=>p.piece==='sword facet');
const beds = trim.userData.parts.filter(p=>p.piece==='velvet bed');
assert.equal(beds.length,4);
const tips = new Map();
for (const {start,end} of blades) {
  const tip = vertex(end-1,new Vector3());
  const f = swords.find(f=>box(f).containsPoint(tip));
  assert(f);
  const inner = box(f).expandByScalar(-.04);
  inner.min.y = .45;
  inner.max.y = .90;
  for (let i=start;i<end;i++) assert(inner.containsPoint(vertex(i,p)));
  const id = tip.toArray().join(',');
  if (!tips.has(id)) {
    const base = vertex(start,new Vector3());
    assert(tip.y>base.y+.08);
    tips.set(id,{f,x:(base.x+tip.x)/2,z:tip.z});
  }
}
assert.equal(tips.size,8);
for (const f of swords) assert.equal([...tips.values()].filter(t=>t.f===f).length,4);
const radius = rules.hand.body;
for (const {piece,start,end} of trim.userData.parts) {
  if (piece !== 'floor paint') {
    const bounds = new Box3();
    for (let i=start;i<end;i++) bounds.expandByPoint(vertex(i,p));
    assert(cases.some(b=>b.containsBox(bounds)),piece);
    continue;
  }
  for (let i=start; i<end; i++) {
    assert(normal.getY(i)>.999);
    vertex(i,to);
    assert(to.y>0 && to.y<.005);
    if (i<start+2) continue;
    vertex(i-2,from);
    const steps = Math.ceil(from.distanceTo(to)/.025);
    for (let j=0;j<=steps;j++) {
      p.lerpVectors(from,to,j/steps);
      for (const dx of [-radius,radius]) for (const dz of [-radius,radius])
        assert.equal(grid[at(p.x+dx,p.z+dz)],1,'blocked at '+p.toArray());
      for (const e of exhibits) clearance = Math.min(clearance,e.distanceToPoint(p));
      samples++;
    }
  }
}
assert(clearance>.25);
const sensor = map.jobs.find(j=>j.code==='J6'), stripe = paths[2];
const centre = i => vertex(i,from).lerp(vertex(i+1,to),.5).clone();
assert(centre(stripe.start).distanceTo(new Vector3(8.5,0,13.33))<.01);
assert(centre(stripe.end-2).distanceTo(new Vector3(sensor.x,0,sensor.y))<.01);
// The straight run beside the cannon is the one the tablet now points down.
const inlay = [];
for (let i=stripe.start; i<stripe.end; i+=2) inlay.push(centre(i));
const gapStart = inlay.findIndex(p => Math.abs(p.z-18.64)<.001);
const gapEnd = inlay.findIndex(p => Math.abs(p.z-22.35)<.001);
assert(gapStart>0 && gapEnd>gapStart);
assert(inlay.slice(gapStart,gapEnd+1).every(p=>Math.abs(p.x-5.9)<.001));
const branch = paths[7];
assert(centre(branch.start).distanceTo(new Vector3(1.9,.004,23.172))<.001);
assert(centre(branch.end-2).distanceTo(new Vector3(.9,.004,15.1))<.001);
for (let i=branch.start;i<branch.end;i+=2) {
  const point = centre(i);
  if (point.z>15.6) assert(Math.abs(point.x-1.9)<.001);
  assert(body.ok(point.x,point.z,.2));
}
// The new branch meets the edge of the sentry stripe and crosses the
// Service stripe at the middle of its first arc, without painting over it.
const before = paths[12], after = paths[17];
assert(centre(before.start).distanceTo(new Vector3(2.028,.004,15.75))<.001);
assert(centre(after.end-2).distanceTo(new Vector3(16.67,.004,21.5))<.001);
const hub = new Vector3(7.86,.004,17.36);
for (const edge of paths.slice(10,15)) for (const i of [edge.end-2,edge.end-1])
  assert(vertex(i,p).distanceTo(hub)<.511);
for (const edge of paths.slice(15,20)) for (const i of [edge.start,edge.start+1])
  assert(vertex(i,p).distanceTo(hub)>.767);
for (const leg of [before,after]) for (let i=leg.start;i<leg.end;i+=2) {
  const point = centre(i);
  assert(body.ok(point.x,point.z,.12));
}

// Looking south from H11, the start of the lettering must be on
// the east side of the panel. Both faces should highlight together.
const lettering = [], tips2D = [];
let tip = false;
const {mesh:doors,show} = signFixture({
  fillText(text,x,y) { lettering.push({text,x,y}); },
  beginPath() { tip = true; },
  lineTo(x,y) { if (tip) tips2D.push({x,y}); tip=false; }
});
const {position:pos,uv} = doors.geometry.attributes;
const face = (x,z) => {
  for (let i=0;i<pos.count;i+=24)
    if (Math.abs((pos.getX(i)+pos.getX(i+2))/2-x)<.001 &&
        Math.abs((pos.getZ(i)+pos.getZ(i+2))/2-z)<.001) return i;
  assert.fail('Missing plate at '+[x,z]);
};
const arrow = face(.6,15.83), arch = face(16.767,21.5), court = face(8.5,29.767);
assert(pos.getX(arrow)>pos.getX(arrow+1) && uv.getX(arrow)<uv.getX(arrow+1));
const rows = i => uv.getY(i+2)-uv.getY(i);
assert(Math.abs(rows(arrow)-2*rows(arch))<1e-6);
function highlight(room,door,expected) {
  show(door ? {code:'J12',room,door} : null);
  assert.deepEqual([arrow,arch,court].map(i=>uv.getX(i)*2),expected);
}
highlight('armour','D15',[0,0,1]);
highlight('armour','D13',[1,1,0]);
highlight(null,null,[0,0,0]);
highlight('armour','D13',[1,1,0]);
highlight('hall','D16',[0,0,0]);
const join = face(.6,21.37), bend = face(2.35,13.225);
const atlas = doors.material.map.image;
for (const leg of ['join','aisle','cross','door',null]) {
  const route = {room:'armour',cover:{code:leg?'H11':'H12',leg}};
  show(route);
  for (const i of [join,bend]) {
    assert(pos.getX(i)<pos.getX(i+1) && uv.getX(i)<uv.getX(i+1));
    const lit = i===join ? leg==='join' : leg==='aisle' || leg==='cross';
    assert.equal(uv.getX(i)*2,Number(lit));
    const inside = ({x,y}) => x>uv.getX(i)*atlas.width && x<uv.getX(i+1)*atlas.width &&
      y>(1-uv.getY(i+2))*atlas.height && y<(1-uv.getY(i))*atlas.height;
    const words = lettering.filter(inside), points = tips2D.filter(inside);
    assert.deepEqual(words.map(w=>w.text), i===join ? (lit?['SENTRY','BOX']:['FOOT','GUARDS'])
      : [lit?'SENTRY BOX':'ARMOUR HALL']);
    assert.equal(points.length,Number(lit));
    if (lit) assert.equal(points[0].x<words[0].x, i===bend);
  }
  show(signRoute(route,{stop:true}));
  assert.deepEqual([join,bend].map(i=>uv.getX(i)),[0,0]);
}
// At the Lobby arch the amber exit used to compete with the first
// "Stop" until the guard actually stopped. Exercise the real sign UVs.
const lobby = face(30,29.767), toLobby = {code:'J12',room:'hall',door:'D16'};
for (const key of ['Tab','X','A']) {
  const listen = makeFirstWarning(), tablet = makeTabletWarning(listen.escape);
  let time = 0;
  const checkLight = (near,pace,raised,lit) => {
    const guard = { phase:'free', pace, tablet:raised };
    const mix = [{what:'music',near:near ? [{who:'listener'}] : []}];
    const notice = listen(mix,guard,time+=.25,key!=='Tab',null,true,toLobby.code);
    tablet.hear(mix);
    const panel = tablet.panel(guard,key,toLobby);
    show(signRoute(toLobby,notice,panel,'',false));
    assert.equal(uv.getX(lobby)*2,Number(lit));
    return raised ? panel.warning : notice;
  };
  checkLight(false,'sneak',false,true);
  const stop = checkLight(true,'sneak',false,false);
  assert.match(stop.text,/Stop\. Let it pass\./);
  assert(!stop.holdStill);
  assert.equal(checkLight(true,'sneak',true,false),'Listener: stop');
  assert.equal(checkLight(true,'still',true,false),'Danger · Hold still');
  assert(checkLight(true,'still',false,false).holdStill);
  assert(checkLight(false,'still',false,false).holdStill);
  assert(checkLight(false,'still',false,true).resume);
}
const solid = [...exhibits3D,doors];
scene.traverse(m=>{ if (m.isMesh) solid.push(m); });
scene.updateMatrixWorld(true);
let rays = 0;
// The room loader makes the pane transparent. Looking down from the
// aisle, each eye should meet a blade through it, not a rail or a rest.
const opaque = solid.filter(m=>m.name!=='armour_case');
for (const {f,x,z} of tips.values()) {
  for (const eye of [-.032,.032]) {
    const origin = new Vector3(x+eye,1.62,f.y0-.78);
    const dir = new Vector3(x,z<(f.y0+f.y1)/2 ? .745 : .66,z).sub(origin);
    const hit = new Raycaster(origin,dir.normalize(),0,2.1).intersectObjects(opaque,false)[0];
    assert(hit?.object===trim,f.id+' blade blocked by '+hit?.object.name);
    assert(blades.some(p=>hit.faceIndex*3>=p.first && hit.faceIndex*3<p.first+p.count),
      f.id+' missing blade at '+[x,z]);
    rays++;
  }
}
function check([x,z], target, expected, label, height=1.62) {
  const dx = target[0]-x, dz = target[2]-z;
  for (const offset of [-.032,.032]) {
    const k = offset/Math.hypot(dx,dz);
    const hit = sight([x-k*dz,height,z+k*dx],target,solid);
    assert(hit===expected,label+' from '+[x,z]+' to '+target+' hit '+(hit?.name||'nothing'));
    rays++;
  }
}
for (const {row,at} of guards) {
  const {x,z} = at(0,0,1);
  for (const y of [.45,1.062,1.70]) check([x,z],at(.01,y,.08).toArray(),row,'suit in niche');
}
for (const view of [[8.66,13.06],[8.18,14.21],[7.41,16.06],[6.69,17.05],[5.63,18.37]]) {
  check(view,[8.5,.93,21.5],base,'pedestal');
  for (const pt of [[8.47,4.15,21.5],[9.45,3.68,21.5],[8.9,3,21.5]]) check(view,pt,mount,'rider and horse');
}
for (const pt of [[8.47,4.15,21.5],[9.45,3.68,21.5],[8.9,3,21.5]])
  check([.5,27.5],pt,mount,'Camera 3',5);
for (const height of [.42,.92,1.62,1.745]) {
  for (const x of [7.08,7.76,8.5,9.24,9.92]) {
    assert(world.sight[at(x,21.5)]!==0);
    for (const z of [19,24]) check([x,z],[x,height,21.5],base,'solid cover',height);
  }
  for (const z of [20.48,21.5,22.52])
    for (const x of [6,11]) check([x,z],[8.5,height,z],base,'solid cover',height);
}
for (const [a,b] of [[[8.5,13.33],[7.41,16.06]],[[7.41,16.06],[6.34,17.66]],
  [[6.34,17.66],[4,19.45]],[[4,19.45],[2.32,20.46]],[[2.32,20.46],[1.18,22.95]],
  [[1.18,22.95],[1.68,19.9]],[[6.34,17.66],[6.01,22.89]],[[4,19.45],[4,22.7]]]) {
  for (const h of [1.1,1.4,1.65,2]) {
    check(a,[b[0],h,b[1]],undefined,'hunter ahead');
    check(b,[a[0],h,a[1]],undefined,'hunter behind');
  }
}
const props = JSON.parse(read('data/props.json'));
for (const name of ['1','5','9','enter']) {
  const {x,y,z} = props['reset_key_'+name].place.find(p=>p.code==='J6');
  for (const a of [[2.32,20.46],[1.84,21.62],[1.18,22.95],[sensor.x,sensor.y],[.769,23.24]])
    check(a,[x+.034,y,z],undefined,'key '+name);
}
// Stick turn, right sidestep, sprint, slow down past the last niche,
// then step left and walk to the grip. Sample the player's actual grid.
function walk(route) {
  let run = 0, gap = Infinity;
  for (let i=1; i<route.length; i++) {
    from.set(route[i-1][0],0,route[i-1][1]);
    to.set(route[i][0],0,route[i][1]);
    const n = Math.ceil(from.distanceTo(to)/.025);
    for (let j=0; j<=n; j++) {
      p.lerpVectors(from,to,j/n);
      for (const dx of [-radius,radius]) for (const dz of [-radius,radius])
        assert.equal(grid[at(p.x+dx,p.z+dz)],1,'blocked on approach at '+p.toArray());
      for (const f of exhibits) gap = Math.min(gap,f.distanceToPoint(p));
      run++;
    }
  }
  return {run,gap};
}
const route = [[.769,23.24],[1.369,23.24],[1.369,17.24],[1.369,15.44],[1.069,15.44],[1.069,14.873]];
const {run,gap} = walk(route);
assert(gap>.35);
// From the push, turn left and sneak along the sword case. Round
// its east end and pass between the mounted knight and the north rank.
const east = [[.9,15.05],[2.286,15.624],[4.036,15.624],[5.96,16.007],[6.441,16.102],
  [8.208,17.87],[10.153,19.815],[13.618,21.25],[17.118,21.25]];
const exit = walk(east);
assert(exit.gap>radius);
for (let i=1;i<east.length;i++) {
  const a=east[i-1],b=east[i];
  for (const y of [1.1,1.72]) {
    check(a,[b[0],y,b[1]],undefined,'hunter on exit');
    check(b,[a[0],y,a[1]],undefined,'hunter in pursuit');
  }
}
for (const view of east.slice(4,-1))
  for (const z of [20.6,21.5,22.4]) check(view,[16.77,3.95,z],doors,'Great Hall arch');
const sentry = body.hides.find(h=>h.code==='H11');
const signs = group.getObjectByName('Hiding place signs'), plate = signs.geometry;
const lamps = group.getObjectByName('Sentry box · lamps');
const omitted = () => new Set(plate.index.array.slice(sentry.i*6,sentry.i*6+6)).size===1;
solid.push(signs,things.boxes.all);
group.getObjectByName(sentry.name).traverse(m=>{ if(m.isMesh) solid.push(m); });
for (const eye of [1.5,1.62,1.74]) {
  for (const x of [.769,.95,1.17]) for (const tx of [.34,.6,.86])
    check([x,23.35],[tx,1.61,21.368],doors,'around the first suit',eye);
  for (const view of [[1.9,18.55],[2.15,16.15],[2.15,15.017]]) for (const tx of [1.79,2.35,2.91])
    check(view,[tx,1.54,13.223],doors,'left at the sentry box',eye);
}
for (const [seed,open] of [[1912,true],[1180,false],[1912,true]]) {
  const s = openSession({nav,map,rules,sim,body,seed,source:{}});
  assert.equal(s.night.hideOpen[sentry.i],Number(open));
  things.show(s,0);
  group.updateMatrixWorld(true);
  assert(!omitted());
  assert.equal(Math.round(3*plate.attributes.uv.getX(4*sentry.i)),open?0:1);
  assert.equal(lamps.material.emissive.g>.1,open);
  // Aim at the bottom corners of the actual lettering and symbols.
  // A ray just to the centre can pass while the oak clips the H.
  const sign = new Vector3().fromBufferAttribute(plate.attributes.position,4*sentry.i)
    .lerp(new Vector3().fromBufferAttribute(plate.attributes.position,4*sentry.i+2),.5);
  assert(Math.abs(sign.x-sentry.x)<.001 && Math.abs(sign.z-14.622)<.001);
  const approach = Array.from({length:27},(_,i)=>[1.369,23.24-i*.3]);
  for (const a of [...approach,route[4]]) {
    for (const dx of [-.28,0,.28]) for (const height of [1.5,1.62])
      check(a,[sign.x+dx,sign.y-.085,sign.z-.002],signs,open?'HIDE':'CLOSED',height);
    for (const dx of [-.414,.414])
      check(a,[sign.x+dx,sign.y-.06,sign.z-.002],signs,'arrow or cross');
  }
  for (const side of [-1,1]) for (const a of [route[3],route[4]])
    check(a,[sentry.x+side*.468,1.54,14.56],lamps,'sentry lamp');
  if (!open) continue;
  for (const z of [16.2,18.6,21,23.24]) for (const height of [.78,1.4,1.72]) {
    check(route[4],[1.369,height,z],undefined,'hunter behind');
    check([1.369,z],[1.069,height,15.44],undefined,'hunter ahead');
  }
  Object.assign(body.state,{phase:'hidden',hidden:sentry.i});
  things.show(s,0);
  group.updateMatrixWorld(true);
  assert(omitted() && lamps.material.emissive.g<.01);
  for (const view of [[sentry.x,sentry.z],east[0]])
    for (const x of [.33,.6,.87]) for (const y of [1.53,1.69])
      for (const eye of [1.5,1.62,1.74]) check(view,[x,y,15.833],doors,'Great Hall arrow',eye);
  for (const z of [16.2,18.6,21,23.24]) for (const height of [1.4,1.72])
    check([sentry.x,sentry.z],[1.369,height,z],undefined,'sentry slit');
  Object.assign(body.state,{phase:'free',hidden:-1});
  things.show(s,0);
  assert(!omitted() && lamps.material.emissive.g>.1);
}
console.log('Armour hall:',tips.size,'raised swords,',samples,'walking samples, minimum gap',clearance.toFixed(3),'m,',rays,
  'stereo sight rays; cover, mount, Camera 3, hunters and reset clear.',
  run,'samples to H11, minimum gap',gap.toFixed(3),'m.',
  exit.run,'samples from H11 to D13, minimum gap',exit.gap.toFixed(3),'m.',
  exhibits3D.map(m=>[m.name,m.geometry.index.count/3,m.count??1]));
