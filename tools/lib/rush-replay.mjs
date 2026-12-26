// R729. An interrupted sprint, not the slow Statue route. Keep apart
// the fixed-step model, the recorded ellipsoid rays, and the differences
// between the saved colour images with and without the whole pursuer.
// node tools/lib/rush-replay.mjs [model|eyes] [out/work/ledge574]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Euler,Matrix4,Vector3} from 'three';
import sharp from 'sharp';
import {nav,hz,rules,hash,sha} from './listener-walk.mjs';
import {actorOf,round} from './creature-geometry.mjs';
import {engine} from './dock-throw-replay.mjs';
import {schedule,rehearsal,ends} from './clasp-live.mjs';
import {fixed,distances,checkHead} from './parallax-depth.mjs';
import {target} from './crypt-depth.mjs';
import {interrupted} from './crypt-source.mjs';
import {buildCreatures} from '../../src/creatures/standins.js';
import {XR} from '../../src/xr/numbers.js';
import {compareEye} from './stall-xr-pixels.mjs';
import {audit} from './ledge-replay.mjs';

const eq=assert.deepStrictEqual,C=rules.stage.catch,n=640,who=2,rad=Math.PI/180;
const look=(a,p)=>Math.atan2(p[0]-a[0],p[2]-a[1]);
const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));
const two=x=>+x.toFixed(2)||0;
const close=(a,b)=>assert(Math.abs(a-b)<1e-9,a+' vs '+b);
export const contact=ends.run.last,ages=[0,1,6,12,22,27,42,72,84];
export const visit='62bf6df4befb67c93a2a4507f6e493fa6b0a18c25d16760d4057682a1fb7c3e1';
export const folder='out/work/ledge574';

// Test the positions before doing any picture work. Use the last call
// to session.step too: no makeHands.rest comes after that one.
export async function approach(){
  const {api}=await engine();
  let game,actors,at,way,last=0;
  const a=actorOf((m,r)=>actors=buildCreatures(m,r),who);
  function observe(){
    const s=game.session,b=game.body.state;
    if(!s||b.steps===last)return;
    eq(b.steps,++last);
    at=[0,1,2].map(i=>s.creature(i,1));
    const h=at[who].heard;
    actors.step(at,h<0?null:[nav.x[h],nav.y[h]],b.phase==='free'?[b.x,b.eye,b.z]:null);
  }
  const p=schedule('run'),{v,u}=await rehearsal({...api,makeHands(o){
    game=o.game;
    const h=api.makeHands(o);
    return {...h,rest(...args){const r=h.rest(...args);observe();return r;}};
  },makeWay(o){way=api.makeWay(o);return way;}},p);
  observe();
  const {body,session}=game,b=body.state,spot=body.hides[b.hidden],edge=way.state();
  eq([v.summary.steps,last,session.over,b.phase,spot.code,session.night.result.caughtBy],
    [contact,contact,true,'entering','H17','listener']);
  eq([edge.shown,edge.panel,edge.bar,edge.inner,way.group.visible],[false,null,null,null,false]);
  const flat=body.view(0,b.steps/hz).pos,from=[at[who].x,at[who].z];
  return {actors,a,at,flat,spot,from,trace:{steps:last,body:u.body,rules:u.rules,inputs:p.commands}};
}

export function recorded(dir=folder){
  const path=join(dir,'room.json.xz'),raw=read(path);
  eq(sha(raw),'f134c7de9a2f00aca8284ae382566b774d15ec2b0d3bd37b82f4fe36b8c54a55');
  const db=JSON.parse(execFileSync('xz',['-dc'],{input:raw,maxBuffer:240*1024**2}));
  const v=db.visits.find(t=>t.mode==='run');
  eq([v.eye,db.records.run],[n,visit]);
  return {v,observations:v.shots.map(s=>({s,r:v.log[s.index]}))};
}

function samples({v,observations},stage){
  eq([v.mode,v.eye,sha(JSON.stringify(v)+'\n')],['run',n,visit]);
  const tape=observations.filter(({s})=>s.step===contact);
  eq(tape.map(({s})=>s.age??0),[...ages,85,145,179,180,240]);
  const shots=new Map(tape.slice(0,ages.length).map(t=>[t.s.age??0,t]));
  const start=shots.get(0).r,still=shots.get(1),g=start.game;
  const {flat,from,spot}=stage;
  eq([g.shownX,g.eye,g.shownZ].map(round),flat.map(round));
  eq([start.head.x,start.head.z],[g.shownX,g.shownZ]);
  eq([still.r.head.x,still.r.head.z],[g.x,g.z]);
  eq(g.steps,contact);
  const fade=XR.dark.cut*hz;eq(fade,18);
  for(const [age,{s,r}] of shots){
    eq([s.actor,s.draw.mode,s.frames.map(f=>f.mode),r.views,r.i],[who,'moving',['live','held','pursuer','again'],2,s.index]);
    eq([r.phase,r.game.phase,r.game.hidden,r.catch.steps,r.catch.who,r.caught.black,r.catch.shown],
      ['caught','entering',16,age,who,false,true]);
    eq([r.caught.who,r.caught.from,r.caught.beam,r.torch.on],['listener',from.map(two),true,true]);
    eq([r.edgeShown,r.edge,r.panel,r.bar,r.inner,r.hide.on,r.board],[false,null,null,null,null,false,null]);
    eq(interrupted(r.phase,r.game,spot,r.caught),null);
    eq([r.controls.head,r.wish.turn,r.head,r.game],[start.controls.head,0,age?still.r.head:start.head,g]);
    if(age)eq(s.draw.eyes,still.s.draw.eyes);
    close(r.veil.dark,Math.max(0,1-(age+1)/fade));
    eq([r.veil.cut,r.veil.edge,r.fit.body.dark],[r.veil.dark,0,0]);
    eq(s.draw.eyes.map(q=>q.vp),[[0,0,n,n],[n,0,n,n]]);
  }
  for(const {s,r,b} of tape.slice(ages.length)){
    if(s.age<180){
      eq([r.phase,r.caught.black],['caught',true]);
      if(b)assert(!b.live.some(Boolean),'not black at '+s.age);
    }else eq(r.phase,'title');
  }
  return shots;
}

// game.frame poses the lunge from the real root. The headset then
// transforms THAT pose using the centimetre-rounded public catch origin.
// Do not steer the recorded camera to face the actor.
export function pose(stage,g,age,shot){
  const {actors,a,flat,at,from}=stage,{root,head}=a.r;
  const t=age/hz,w=Math.min(1,t/C.turn),lead=Math.min(1,2*t/C.turn);
  const k=Math.min(1,Math.max(0,(t-C.turn/2)/(C.face*C.lunge)));
  if(age)actors.step(at.map((x,i)=>({...x,vx:0,vz:0,...i===who?{lit:false}:{}})),null);
  actors.place(at);
  actors.lunge(who,from,flat,look(from,flat)+Math.PI,k,t,true,C.weaveHeadset??C.weave,lead);
  root.updateMatrix();
  const first=look(from.map(two),flat),yaw=first+wrap(g.yaw*rad-first)*w,pitch=g.pitch*rad*w;
  const old=new Matrix4().makeRotationY(first).setPosition(...flat);
  const aim=new Matrix4().makeRotationFromEuler(new Euler(pitch,yaw,0,'YXZ')).setPosition(g.x,g.eye,g.z);
  old.invert().multiply(root.matrix).premultiply(aim).decompose(root.position,root.quaternion,new Vector3());
  actors.group.updateMatrixWorld(true);
  const centre=head.getWorldPosition(new Vector3());
  let error=null;
  if(shot){
    const {r}=shot,light=target(r);
    light.elements.forEach((x,j)=>close(x,aim.elements[j]));
    eq([r.caught.k,r.figures[who].at,r.figures[who].shown],[+k.toFixed(3),root.position.toArray().map(two),true]);
    close(r.catch.aim.yaw,yaw);close(r.catch.aim.pitch,pitch);
    error=centre.distanceTo(new Vector3(...r.catch.head));
    assert(error<1e-6,'head error at +'+age+': '+error);
  }
  return {aim,k,t,yaw,pitch,error};
}

export function surface(a){
  const parts=a.geometry('world');eq(parts.length,9);
  const faces=parts.flatMap(({name,pts,tri})=>tri.map(ids=>({name,tri:ids.map(i=>pts[i])})));
  return {faces,head:a.r.head.matrixWorld.clone(),parts,stamp:hash(a.take())};
}
export async function setting(spot){
  const source=read('src/xr/index.js','utf8');
  assert(source.includes(interrupted.toString()));
  const room=await fixed({recording:false}),z=Math.fround(spot.piece.y0);
  const shell=room.faces.filter(f=>f.name==='sarcophagus');
  const lid=shell.filter(f=>f.tri.every(p=>p.z===z));
  eq([z,shell.length,lid.length],[Math.fround(28.8),58,18]);
  for(const f of lid)f.name='lid';
  return {...room,z};
}

// Ownership is modelled at pixel centres; the change itself comes only
// from two saved buffers, and a changed pixel need not have an owner.
const bin=()=>({projected:0,clear:0,lid:0,shell:0,other:0,changed:0,strong:0});
export function lens(eye,e,mesh,solid,shot,plot){
  const {s,b}=shot??{};
  const mask=s?checkHead(eye,mesh.head,s.head[e]):null;
  const rgb=b?compareEye(b.live,b.pursuer,n,e,s.head[e]):null;
  if(rgb)eq(rgb.projected,mask);
  const actor=distances(eye,mesh.faces),view=new Matrix4().fromArray(eye.view).invert();
  const parts={},all=bin(),strays={outside:0,behind:0};
  let forward=-Infinity;
  for(const p of mesh.parts){
    parts[p.name]=bin();
    for(const v of p.values)forward=Math.max(forward,-v.clone().applyMatrix4(view).z);
  }
  for(let j=0;j<n*n;j++){
    const name=actor.names[actor.owner[j]];
    let changed=false,strong=false;
    if(b){
      const i=3*(j+(Math.floor(j/n)+e)*n);
      const x=b.live[i]-b.pursuer[i],y=b.live[i+1]-b.pursuer[i+1],z=b.live[i+2]-b.pursuer[i+2];
      changed=!!(x||y||z);strong=Math.abs(x+y+z)>9;
    }
    if(!name){if(changed)strays.outside++;continue;}
    const block=solid.depth[j]>actor.depth[j]?solid.names[solid.owner[j]]:null;
    const key=!block?'clear':block==='lid'?'lid':block==='sarcophagus'?'shell':'other';
    for(const q of [parts[name],all]){
      q.projected++;q[key]++;
      if(!block&&changed){q.changed++;if(strong)q.strong++;}
    }
    if(block&&changed)strays.behind++;
    if(plot)plot(j,name,block,changed);
  }
  eq(all.projected,all.clear+all.lid+all.shell+all.other);
  if(rgb)eq(rgb.changed,all.changed+strays.behind+strays.outside);
  return {forward:round(forward),mask,rgb,all,parts,...rgb?{strays}:{}};
}

export async function inspect(run,probe){
  const stage=await approach(),room=await setting(stage.spot),shots=samples(run,stage);
  const start=shots.get(0).r,g=start.game,rows=[],background=new Map();
  const at=start.figures[who].at,h=start.head;
  const bearing=round(wrap(Math.atan2(h.x-at[0],h.z-at[2])-h.yaw*rad)/rad);
  const last=Math.floor((C.turn+C.face)*hz);eq(last,84);
  for(let age=0;age<=last;age++){
    const shot=shots.get(age),cameras=shots.get(age?1:0).s.draw.eyes;
    const frame=pose(stage,g,age,shot),mesh=surface(stage.a);
    if(shot?.b){
      const {s,b}=shot;
      for(const f of s.frames)eq(sha(b[f.mode]),f.rgb);
      assert(b.live.equals(b.held)&&b.live.equals(b.again));
    }
    const eyes=cameras.map((eye,e)=>{
      if(!background.has(eye))background.set(eye,distances(eye,room.faces));
      return lens(eye,e,mesh,background.get(eye),shot);
    });
    const row={age,recorded:!!shot?.b,error:frame.error,cut:shot?.r.veil.cut??null,stamp:mesh.stamp,eyes};
    if(probe)await probe({stage,frame,row,mesh,room,cameras,shot,background});
    rows.push(row);
  }
  eq(background.size,4);
  const first=fn=>[0,1].map(e=>rows.find(r=>fn(r.eyes[e]))?.age??null);
  const result={visit,trace:stage.trace,bearing,room:room.stamp,from:stage.from,flat:stage.flat,
    centre:[g.x,g.eye,g.z],checks:rows.filter(q=>q.error!==null).map(q=>[q.age,q.error]),
    firstMesh:first(x=>x.all.projected),firstClear:first(x=>x.all.clear),
    firstHead:first(x=>x.parts.head.clear),firstRGB:first(x=>x.rgb?.changed),hash:hash(rows)};
  return {result,rows};
}

export async function verify(dir=folder){
  const {data,analysis,evidence}=await audit(dir,undefined,false);
  const {trial}=data,run=trial.result.run;
  eq([trial.store.records.run,run.v.card],[visit,evidence.renderer]);
  const endings=Object.entries(trial.result).map(([m,{v}])=>{
    const last=v.log.at(-1),[report]=last.reports;
    eq([last.phase,last.seed,last.night,last.game.steps,report.jobsFixed,report.caughtBy,report.endT],
      ['night',8,2,15,3,ends[m].who,ends[m].time]);
    return [m,report.reason,report.caughtBy,report.clock];
  });
  eq(endings,[['beam','dawn',null,'6:00 AM'],['run','caught','listener','5:20 AM'],['sneak','caught','statue','5:25 AM']]);
  const {result,rows}=await inspect(run);
  return {run,rows,result:{...result,endings,installed:hash(evidence),grip:analysis.pull.find(p=>p.use)}};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  sharp.cache(false);sharp.concurrency(1);
  const [mode='eyes',dir=folder,...rest]=process.argv.slice(2);
  eq(rest,[]);assert(['model','eyes'].includes(mode));
  const {result,rows}=mode==='model'?await inspect(recorded(dir)):await verify(dir);
  for(const r of rows)if(r.age<=24||r.error!==null)console.log('Sample',JSON.stringify(r));
  console.log('Rush',hash(result),JSON.stringify(result));
}
