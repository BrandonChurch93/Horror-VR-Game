// R659. A scouting replay only. Start at the title and wait out the
// third job's scheduled window after checking the recorder. Never step
// the night directly or steer from a creature position or game event.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {rules,hz,per,hash} from './listener-walk.mjs';
import {relay} from './relay-route.mjs';
import {play} from './relay-replay.mjs';
const eq=assert.deepStrictEqual;
const anchor='3f3ba44fcffb6576cbcd2cc3bb4843828473cc8d71e7847df91522baa45a1e69';
const blocked='34241bcc12e03812a415a6e0a82ee9da393031d33f20d1d8ffbc245743097540';
const checkAt=(rules.night-rules.jobs.tail+rules.jobs.jitter+1)*hz;
eq([rules.jobs.count,hz,per,checkAt],[3,60,15,32160]);
export const stops=['quiet','unfixed','watch','beam'];
export function office(mode){
  assert(stops.includes(mode));
  const missed=mode==='unfixed',p=relay({clear:60,miss:missed});
  const {rows,timeline,labels}=p,base=rows.at(-1),start=rows.length;
  eq([start,p.commands,p.last],[721,missed?blocked:anchor,21722]);
  eq([base.left.axes.slice(2),base.right.axes.slice(2)],[[0,0],[0,0]]);
  let k=p.last;
  function pad(n,name,button){
    const label='J11-after-'+name;
    assert(Number.isInteger(n)&&n>0&&!Object.hasOwn(labels,label));
    while(n>0){
      const row=structuredClone(base);row.n=Math.min(n,hz);
      if(button){
        eq(row.n,1);row[button==='tablet'?'left':'right'].buttons[button==='tablet'?4:0]=1;
      }
      n-=row.n;k+=row.n;
      timeline.push({i:rows.length,k,label:n?'':label});rows.push(row);
    }
    labels[label]=k;
  }
  if(mode==='watch')pad(1,'open','tablet');
  if(mode==='beam')pad(1,'light','torch');
  pad(checkAt-k,'listen');
  if(mode!=='watch')pad(1,'open','tablet');else pad(1,'still');
  pad(hz,'read');pad(1,'close','tablet');pad(hz,'lower');
  return {...p,rows,timeline,labels,start,mode,last:k,commands:hash(rows)};
}
function score(a,p){
  const {steps,beats,events,summary,frames,observed,panels}=a;
  const tail=steps.slice(21722),readings=observed.filter(v=>v.k>21722);
  eq(steps.length,summary.steps);eq(hash(p.rows.slice(0,721)),p.mode==='unfixed'?blocked:anchor);
  const [x,z,yaw]=steps[21721];
  for(const [u,w,angle,,pace,phase] of tail)eq([u,w,angle,pace,phase],[x,z,yaw,'still','free']);
  const changes=readings.flatMap((v,i)=>v.who.flatMap(([name,mode],j)=>
    mode!==readings[i-1]?.who[j][1]?[[v.k,v.t,name,mode]]:[]));
  const closest=readings[0].who.map(([name],i)=>{
    const awake=readings.filter(v=>v.who[i][1]!=='dormant');
    if(!awake.length)return [name,null];
    const p=awake.reduce((l,r)=>l.who[i][5]<r.who[i][5]?l:r);
    return [name,p.k,p.t,p.who[i][5]];
  });
  const after=events.filter(e=>e.step>21722);
  const alarm=beats.find(b=>b.jobs.length===3),last=frames.at(-1);
  const messages=frames.filter(r=>r.k>=checkAt&&r.tablet);
  const prior=beats.find(b=>b.step===21720);
  eq(prior.jobs,[['J4',125.25],['J11',p.mode==='unfixed'?-1:358.25]]);
  eq([prior.t,prior.mode,prior.heard],[362,'patrol',125.25]);
  assert(panels.filter(r=>r.k>21722).every(r=>!r.use));
  return {mode:p.mode,commands:p.commands,through:hash(steps.slice(0,21722)),
    motion:hash(steps.slice(0,21722).map(row=>row.slice(0,9))),
    rules:hash(beats.filter(b=>b.step<=21720)),steps:summary.steps,t:summary.t,
    events:after,changes,closest,alarm:alarm?[alarm.step,alarm.t,alarm.jobs]:null,
    watch:messages.map(f=>f.k),last:[last.phase,last.pace,last.tablet,last.torch],
    result:summary.result,tail:hash(tail),actors:hash(readings.map(z=>[z.k,z.t,z.who]))};
}
export async function scout(){
  const {api}=await engine(),results=[];
  for(const mode of stops){
    const p=office(mode),q=score(await play(api,p),p);
    console.log('Office',JSON.stringify(q));results.push(q);
  }
  const [base,miss,...rest]=results;
  for(const item of rest)eq([item.through,item.rules],[base.through,base.rules]);
  eq(base.through,'e0ad544f8318d1529f015573603597fc2bc0d210e4671dc1b2d6677735a4647a');
  eq(base.rules,'1f42802701d9312d84c7dfb9da7a806284bc5a94566eaac639939e5dc9fae2f7');
  eq(base.motion,miss.motion);
  eq(miss.through,'b03e764cb720376b2f6babaf63bdd210f4802dc16d4eff3c84861433bd41f085');
  eq(miss.rules,'81ebf315fe69c6496a2e7984812c3494a518480e05ad855da7fe697908e3bbe1');
  eq(base.actors,miss.actors);
  eq(rest[0].actors,rest[1].actors);
  assert.notEqual(base.actors,rest[0].actors);
  for(const x of results){
    const signal=rest.includes(x),t=signal?420.75:429.5,start=signal?413.75:427.5;
    eq(x.events.filter(e=>e.type!=='aware').map(e=>[e.step,e.t,e.type,e.who]),
       [[start*hz,start,'hunt','statue'],[t*hz,t,'caught','statue']]);
    eq([x.steps,x.t,x.alarm,x.result.caughtBy,x.result.jobsFixed,x.last,x.watch],
       [t*hz+1,t,null,'statue',x===miss?1:2,['free','still',x===rest[0],x===rest[1]],[]]);
  }
  console.log('From recorder',results.length,hash(results));
  return results;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await scout();
