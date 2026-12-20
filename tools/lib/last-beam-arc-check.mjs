// R480. The old loss and abrupt escape are independent controls. Neither
// archive supplies a pose to the game or to the new input generator.
// node tools/lib/last-beam-arc-check.mjs GAME LOSS GLANCE SPRINT ESCAPE ARC REPORT [--verify]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {sha,digest} from './locker-night.mjs';
import {local} from './inset-saved.mjs';
import {model,hz,period} from './last-beam-plan.mjs';
import {load,measure,pageCheck,sequence,finish,pictures} from './last-beam-read.mjs';
import {sampleBulb} from './last-beam-review.mjs';
import {glance} from './last-beam-glance.mjs';
import {sprint} from './last-beam-sprint.mjs';
import {arc,arcDigest} from './last-beam-arc.mjs';
import {common,strides,look,shelter} from './last-beam-escape.mjs';

const eq=assert.deepEqual,begin=576*hz,enter=579*hz;
const deg=x=>x*180/Math.PI,dist=(a,b)=>Math.hypot(a[1]-b[1],a[2]-b[2]);
const shot=(x,name)=>x.v.frames.find(f=>f.name===name);
const range=(n,fn)=>Array.from({length:n},(_,i)=>fn(i));

export function match(loss,sharp,run,q,old,current){
  const p=common(loss,sharp,q,old.measured);
  eq(p,old.prefix);
  const {v,r}=run,prior=sharp.r;
  eq([v.id,v.identity,v.entry,v.start],['arc',sharp.v.identity,sharp.v.entry,sharp.v.start]);
  eq([run.page,run.views,v.commands,current.walked.commands],[current.page,current.views,arcDigest,arcDigest]);
  eq([current.rig,current.replies],[old.measured.rig,old.measured.replies]);
  const tape=arc().commands,events=tape.flatMap(([k,g])=>g.map(c=>[k,c,false,false,true]));
  eq([tape.length,events.length,current.walked.groups,current.walked.sent],[265,322,265,322]);
  eq(r.keys.slice(2),events);
  const prefix=tape.filter(([k])=>k<begin);
  eq([digest(prefix),prefix.length],[p.commands,p.groups]);
  eq(r.keys.slice(2,2+p.events),loss.r.keys.slice(2));
  for(const k of ['traces','inputs','beats','senses']){
    const n=k==='traces'?begin:p.updates;
    eq(digest(r[k].slice(0,n)),p.hashes[k],k+' before first new input');
  }
  eq(r.story.filter(e=>e.t<=576),prior.story.filter(e=>e.t<=576));
  const through=x=>x.v.frames.filter(f=>f.body<=begin);
  eq(through(run),through(sharp));
  for(const key of ['corner','aisle','before'])eq(current.photos[key],old.measured.photos[key]);
  eq([shot(run,'next').phase,shot(run,'next').body],['night',p.oldHit]);
  const gaps=other=>[begin,p.oldHit-1].map(k=>{
    const gap=dist(r.traces[k],other.r.traces[k]);
    assert(gap>0);return gap;
  });
  return {steps:begin,updates:p.updates,samples:through(run).length,groups:p.groups,events:p.events,
    firstDifferent:begin+1,oldHit:p.oldHit,remaining:p.remaining,commands:p.commands,hashes:p.hashes,
    gapToLoss:gaps(loss),gapToSprint:gaps(sharp)};
}

// Check each motion against its own event, including all the empty steps
// within free movement. Do not charge the game-controlled turn on entry
// to a mouse event. The sensitivity is the default in src/game/input.js.
export function gesture(r){
  const turns=[],moves=new Map(),look=.0022;
  const raw=r.keys.filter(([k,c])=>k>=begin&&c[0]==='mousemove');
  const expected=arc().commands.flatMap(([k,g])=>k<begin?[]:
    g.filter(c=>c[0]==='mousemove').map(c=>[k,c,false,false,true]));
  eq(raw,expected);
  for(const [k,c] of raw){assert(!moves.has(k));moves.set(k,c);}
  const peak=values=>Math.max(...values.map(Math.abs));
  for(let k=begin;k<enter;k++){
    const a=r.traces[k-1],b=r.traces[k],event=moves.get(k);
    eq([a[0],b[0],b[6]],[k,k+1,'free']);
    const y=b[4]-a[4],p=b[5]-a[5];
    if(!event){eq([y,p],[0,0]);continue;}
    assert(Math.abs(y+event[1]*look)<1e-12&&Math.abs(p+event[2]*look)<1e-12,
      'mouse motion does not explain pose '+(k+1));
    assert(y!==0||p!==0);
    turns.push({step:k+1,yaw:deg(y),pitch:deg(p)});
  }
  const sections=[[0,36,1428,0],[36,27,-476,0],[11*period,period,-25,219]].map(([offset,n,x,y])=>{
    const start=begin+offset,end=start+n,keys=range(n,i=>moves.get(start+i));
    assert(keys.every(Boolean));
    eq([1,2].map(j=>keys.reduce((sum,e)=>sum+e[j],0)),[x,y]);
    const u=r.traces[start-1],v=r.traces[end-1],part=turns.filter(t=>t.step>start&&t.step<=end);
    eq(part.length,n);
    return {first:start+1,last:end,steps:n,seconds:n/hz,x,y,yaw:deg(v[4]-u[4]),pitch:deg(v[5]-u[5]),
      maxYaw:peak(part.map(t=>t.yaw)),maxPitch:peak(part.map(t=>t.pitch))};
  });
  eq([moves.size,turns.length,raw.filter(([k])=>k%period).length],[78,78,72]);
  return {turns,sections};
}

export async function sight(run,measured,old){
  const seen=[],away=[],readings=measured.projections.filter(p=>p.body>=begin);
  const bodies=[begin,...range(5,i=>begin+i*period+1),577.25*hz,
    ...range(6,i=>577.25*hz+i*period+1),578.75*hz,578.75*hz+1];
  eq(readings.map(p=>p.body),bodies);
  for(const name of ['corner','aisle','before','break']){
    const f=shot(run,name),p=measured.projections.find(v=>v.name===name);
    eq([f.phase,f.screen.black,f.screen.hidden,f.screen.tablet,f.torch],['night',0,0,false,false]);
    assert(p.shown&&!p.excluded&&p.head.calls&&p.bulb.calls&&p.bulb.inside);
    const item=await sampleBulb(run,p);
    assert(item.region?.inner>0&&item.region?.amber>0);
    if(name!=='break')eq(item,old.vision.visible.find(o=>o.name===name));
    seen.push(item);
  }
  eq([seen.at(-1).body,seen.at(-1).name],[begin+1,'break']);
  for(const p of readings.slice(2)){
    const f=shot(run,p.name);
    eq([f.phase,f.torch,f.screen.tablet,f.screen.black,f.screen.hidden],['night',false,false,0,0]);
    assert(p.shown&&p.excluded&&!p.inside,'not fully outside at '+p.body);
    away.push({name:p.name,body:p.body,behind:p.behind,bearing:p.head.bearing,clip:p.head.clip,calls:p.calls});
  }
  return {visible:seen,away,...gesture(run.r)};
}

export function comparePath(sharp,run){
  const a=sharp.r.traces,b=run.r.traces;
  const corner=range(13,i=>{
    const k=begin+period*i,x=a[k-1],y=b[k-1];
    return {t:k/hz,x:y[1],z:y[2],gap:dist(x,y),sprint:[x[1],x[2]]};
  });
  let separation=0,where=0;
  for(let i=begin;i<enter;i++){
    const gap=dist(a[i],b[i]);if(gap>separation){separation=gap;where=i+1;}
  }
  const rotation=rows=>{
    const steps=rows.slice(begin,enter).map((b,i)=>Math.abs(deg(b[4]-rows[begin+i-1][4])));
    return {largest:Math.max(...steps),travel:steps.reduce((s,v)=>s+v,0)};
  };
  const before=rotation(a),now=rotation(b);
  assert(now.largest<before.largest&&Math.abs(now.travel-before.travel)<1e-9);
  return {corner,separation,where,before,now};
}

export async function verify(m,loss,sharp,run,glanceBytes,escapeBytes,browser){
  const q=JSON.parse(glanceBytes),old=JSON.parse(escapeBytes);
  eq(sha(glanceBytes),old.control);
  for(const [x,tape,base] of [[loss,glance(),q.turned],[sharp,sprint(576),old.measured]]){
    eq([x.page,x.views],[base.page,base.views]);
    eq(pageCheck(m,x,tape),base.replies);eq(sequence(x.r),base.order);
    eq(finish(x,m.data),base.ending);eq(await pictures(x),base.photos);
    for(const k of ['traces','inputs','beats','senses'])eq(digest(x.r[k]),base.walked[k==='traces'?'path':k]);
  }
  eq(strides(sharp,m.data.rules),old.route);eq(await look(sharp,old.measured,q),old.vision);
  eq(shelter(sharp,old.measured,q.turned),old.tent);
  const measured=await measure(m,run,arc(),browser);
  const prefix=match(loss,sharp,run,q,old,measured);
  const route=strides(run,m.data.rules),vision=await sight(run,measured,old);
  const tent=shelter(run,measured,q.turned),path=comparePath(sharp,run);
  return {loss:sha(glanceBytes),control:sha(escapeBytes),commands:arcDigest,prefix,route,vision,tent,path,measured};
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [game,original,g,saved,e,visits,file,mode,...extra]=process.argv.slice(2);
  eq(extra,[]);assert(!mode||mode==='--verify');local(original,g,saved,e,visits,file);
  eq(new Set([original,saved,visits].map(f=>resolve(f))).size,3);
  const loss=load(original,'glance'),sharp=load(saved,'sprint'),run=load(visits,'arc');
  const m=await model(game),{launch}=await m.pkg.site.load('tools/lib/harness.mjs');
  let browser,out;
  try{
    // Blank tab for arithmetic only. No new game or display captures.
    browser=await launch();out=await verify(m,loss,sharp,run,read(g),read(e),browser);
  }finally{await browser?.close();m.pkg.site.clean();}
  const {prefix,route,vision,measured,tent,path}=out;
  console.log('Matched',prefix,measured.walked);
  console.log('Route',route,'turns',vision.sections,'samples',JSON.stringify(vision.visible));
  console.log('Compared',JSON.stringify(path));
  console.log('Pursuit',tent.modes,measured.order.detect,measured.order.warnings,tent.offer,tent.night);
  const body=Buffer.from(JSON.stringify(out)+'\n');
  if(!mode)write(file,body,{flag:'wx',flush:true});
  assert(read(file).equals(body));console.log('R480 audit',sha(body));
}
