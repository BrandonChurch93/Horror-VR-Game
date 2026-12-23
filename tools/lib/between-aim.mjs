// R624. A body on axis, a lit head and a head inside the two images
// are three different things. Measure all three on the same display.
// node tools/lib/between-aim.mjs PREFIX REPORT.json
import assert from 'node:assert/strict';
import {readFileSync,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Vector3,Quaternion,Euler} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {hz,rules,sha,hash} from './listener-walk.mjs';
import {load,enemy} from './between-live.mjs';
import {packets,tracking} from './between-audit.mjs';
import {compare,join} from './between-report.mjs';

const eq=assert.deepStrictEqual,deg=180/Math.PI,vec=a=>new Vector3(...a);
const fixed=x=>+x.toFixed(8)||0;
const near=(x,y,k)=>assert(Number.isFinite(x)&&Math.abs(x-y)<3e-7,k+' '+x+' vs '+y);
const orientation=(x,y,z=0)=>new Quaternion().setFromEuler(new Euler(x,y,z,'YXZ'));
const midpoint=({x,y,z})=>vec([x,y,z]);
const basis=h=>orientation(h.pitch/deg,h.yaw/deg,h.roll/deg);

// Work in the basis of the actual two-eye midpoint (not the culling
// camera or the game body's next position). Forward is minus local Z.
// No assumed field of view: the clipped outline comes from headIn().
export function direction(h,point){
  const q=basis(h).invert(),p=vec(point).sub(midpoint(h)).applyQuaternion(q);
  const {x,y,z}=p;
  assert(p.length()>0);
  const yaw=dx=>Math.atan2(dx,-z)*deg;
  return {right:fixed(x),up:fixed(y),forward:fixed(-z),range:fixed(p.length()),
    pitch:fixed(Math.atan2(y,Math.hypot(x,z))*deg),yaw:fixed(yaw(x)),
    eyeYaw:[x+h.eyesApart/2,x-h.eyesApart/2].map(k=>fixed(yaw(k)))};
}

// src/xr/index.js uses the *body* for the origin and the rig for
// display. src/main.js extends the target 10 m along the aim line.
// A correct ray does not guarantee a clear face or adequate light.
export function light(r){
  const {head:h,game:g,torch:t,catch:c}=r,{aim}=c;
  assert(c.shown&&aim&&t.on);
  eq(aim.head,c.head,'different aim joint');
  const pos=vec(t.pos),beam=vec(t.aim).sub(pos),target=vec(c.head).sub(pos);
  near(beam.length(),10,'target length');assert(target.length()>0);
  const miss=target.distanceTo(beam.normalize().multiplyScalar(target.length()));
  near(miss,0,'beam direction');
  const offset=vec(XR.catch.light).applyQuaternion(orientation(aim.pitch,aim.yaw));
  const origin=pos.clone().sub(offset),body=vec([g.x,h.y,g.z]);
  near(origin.distanceTo(body),0,'light base');
  const delta=origin.distanceTo(midpoint(h));
  near(delta,c.steps===0?rules.player.run/hz:0,'display lag');
  return {yaw:fixed(aim.yaw*deg),pitch:fixed(aim.pitch*deg),baseDelta:fixed(delta),miss};
}

export function inspect(item,record){
  const {p,v,visit,observations}=item,{audit:a,read,eyes}=record;
  assert(!p.opts.hide&&p.contact!==null);
  eq([visit,observations,p.mode,p.commands],[a.visit,a.observations,a.mode,a.commands]);
  eq([packets(v,p),tracking(v,p)],[a.timing,a.head]);
  eq([read,eyes.summary.records],[compare(a,eyes,p),hash(eyes.views)]);
  const at=v.interruption.i,r=v.log[at],before=v.log[at-1],next=v.log[at+1];
  eq([before.game.steps,r.game.steps,r.catch.steps,next.catch.steps],
    [p.contact-1,p.contact,0,1]);
  eq([before.game.pace,r.game.pace,r.head.pitch,r.head.roll],['run','run',0,0]);
  near(midpoint(before.head).distanceTo(midpoint(r.head)),rules.player.run/hz,'last stride');
  for(const [first,second] of [[before,r],[r,next]]){
    near(first.game.x,second.head.x,'previous body x');
    near(first.game.z,second.head.z,'previous body z');
    eq(first.controls.head,second.controls.head);
  }
  let worst=0;
  const poses=eyes.views.filter(e=>e.phase==='caught'&&!e.black).map(e=>{
    const row=v.log[e.index],c=row.catch,k=enemy[c.who],entry=e[k];
    eq([k,c.steps,c.head,row.clock,row.t,row.controls.head],
      [p.who,e.age,c.aim.head,e.clock,r.t,r.controls.head]);
    eq([row.head.pitch,row.head.roll,row.head.yaw],[0,0,r.head.yaw]);
    if(e.age>0)near(midpoint(row.head).distanceTo(midpoint(next.head)),0,'head at rest');
    assert(e.matches&&!e.cut&&entry.drawn);
    const ray=light(row),centre=direction(row.head,c.head);
    worst=Math.max(worst,ray.miss);
    return {age:e.age,centre,ray,
      pixels:entry.eyes.map(t=>t.changed),
      headSignal:entry.eyes.map(t=>t.headStrong),
      borders:entry.eyes.map(t=>t.frame.signal),
      inset:entry.eyes.map(t=>t.frame.inset),
      grid:entry.eyes.map(t=>t.passes),inBoth:entry.insetHead};
  });
  eq(poses.map(e=>e.age),[0,...p.after.filter(n=>n<=hz*(rules.stage.catch.turn+rules.stage.catch.face)+1e-7)]);
  const first=test=>poses.find(test)?.age??null;
  const any=first(e=>e.pixels.some(Boolean)),both=first(e=>e.pixels.every(Boolean));
  const forward=first(e=>e.centre.forward>0),head=first(e=>e.headSignal.every(Boolean));
  const grid=first(e=>e.grid.every(Boolean)),inset=first(e=>e.inBoth);
  eq([grid,inset],[read.timing.first,read.timing.insetAfter]);
  const summary={mode:p.mode,heldYaw:fixed(r.head.yaw),any,both,forward,head,grid,inset,
    steps:poses.length,delta:poses[0].ray.baseDelta,worst,poses:hash(poses)};
  return {summary,poses};
}

function test(item){
  const h={x:1,y:2,z:3,eyesApart:.064,yaw:90,pitch:0,roll:0};
  const a=direction(h,[0,2,3]),b=direction(h,[2,2,3]),c=direction(h,[0,1,3]);
  eq([a.forward,a.yaw,a.pitch,b.forward,c.pitch],[1,0,0,-1,-45]);
  assert(a.eyeYaw[0]>0&&a.eyeYaw[1]<0);
  eq(direction({...h,pitch:-45},[0,1,3]).pitch,0);
  const v=item.v,r=v.log[v.interruption.i],bad=structuredClone(r);
  light(r);bad.torch.aim=vec(bad.torch.pos).multiplyScalar(2).sub(vec(bad.torch.aim)).toArray();
  assert.throws(()=>light(bad),/beam direction/);
  const shifted=structuredClone(r);
  shifted.head.x=shifted.game.x;shifted.head.z=shifted.game.z;
  assert.throws(()=>light(shifted),/display lag/);
  const moved=structuredClone(r);moved.catch.head[0]+=.01;
  assert.throws(()=>light(moved),/different aim joint/);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,file,...extra]=process.argv.slice(2);eq(extra,[]);
  eq(realpathSync(file),resolve(file));const bytes=readFileSync(file),report=JSON.parse(bytes);
  eq(join(report.records),report);
  const results=[];
  for(const [name,record] of Object.entries(report.records)){
    const item=load(prefix+'-'+name,name);test(item);
    const result=inspect(item,record);results.push(result);
    console.log('Aim',JSON.stringify(result));
    console.log('Measured',name,JSON.stringify(result.summary));
  }
  console.log('Checked aim',sha(bytes),hash(results));
}
