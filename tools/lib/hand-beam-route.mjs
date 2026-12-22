// R587. A hand-held light, a running guard, and no change to the night.
// This is a tape of stick, trigger and pose samples. It has no access to
// the running game, the actor's position, a camera hook or a checkpoint.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Euler,Quaternion} from 'three';
import {itinerary as departure,play,eye,seed,prefix} from './return-xr-route.mjs';
import {per,hz,dt,hash} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';

export {eye,seed,play};
export const visits=['away','follow'];
export const first=32642,pass=32775,off=32806,rest=32865;
export const stop={away:[546.5,32791],follow:[551.75,33106],lift:[546.75,32806]};
const eq=assert.deepEqual,rad=Math.PI/180;
const dial=(yaw,pitch)=>new Quaternion().setFromEuler(new Euler(pitch*rad,yaw*rad,0,'YXZ')).toArray().map(v=>Math.fround(v)||0);
const start=[[first,6,-7],[32670,-5,2],[32715,-8,4],[32745,-14,9],[32760,-24,14],[pass,-60,24]];
// Angles are local to the headset rig, not world-space angles. In the
// approach the player looks up, then down again, without steering the lamp.
const motions={
  away:[[32790,0,-7],[32805,6,-7]],
  follow:[[32790,-127,45],[32805,-145,32]],
  lift:[[32790,-89,61],[32805,-64,33]]
};
const release=name=>name==='lift'?32792:off;
function orient(k,path){
  const i=path.findIndex(([u])=>u>=k);
  assert(i>=0);
  const [u,x,y]=path[i];if(k===u)return dial(x,y);
  const [v,a,b]=path[i-1],f=(k-v)/(u-v);
  return dial(a+f*(x-a),b+f*(y-b));
}
// Both runs split the same packets, including the first possible missed
// update. An update at step N uses the input of the Nth body step. Its
// decision first appears on screen at N+1.
export function itinerary(name){
  assert(Object.hasOwn(motions,name));
  const p=departure('rush'),path=[...start,...motions[name],[rest,6,-7]];
  const {labels:L}=p;
  eq([p.cut,p.wait,hz,per,dt,seed,p.commands,L['side-box-start'],L['last-stride'],L['face-east-half']],
    [914,0,60,15,.25,19,'c4c70b17afe0fbf02356d15d72caf816337ad2bd0696db04a3f06a2326986694',first,32730,33106]);
  const rows=[],timeline=[],marks=name==='away'?[32730,32775,32790]:
    [32671,32716,32730,32760,32775,32790,32805,32821,32992,33076,33105];
  const after=[50,85,120,180,240];
  const split=new Set([first,32791,32792,32806,32807,32821,33105,...marks]);
  for(let k=32655;k<=32820;k+=per){split.add(k);split.add(k+1);}
  for(let k=32645;k<=rest;k+=5)split.add(k);
  // 60 Hz through the pass; the rest holds a controller sample between
  // packets as in the original recorder.
  for(let k=32760;k<=off;k++)split.add(k);
  const cuts=[...split].sort((a,b)=>a-b);
  for(const {i,k,label} of p.timeline){
    const old=p.rows[i];let prev=k-old.n;
    for(const h of [...cuts.filter(t=>prev<t&&t<k),k]){
      const row=structuredClone(old);row.n=h-prev;
      if(h>=first&&h<=rest){
        assert(prev>=first-1);eq(old.right.buttons[0],0);
        row.right.rot=orient(h,path);
        row.right.buttons[0]=Number(h===first||h===release(name));
      }
      timeline.push({i:rows.length,k:h,label:h===k?label:''});
      rows.push(row);prev=h;
    }
  }
  const commands=hash(rows);
  const plan={...p,rows,timeline,commands,name,path,after,payload:{...p.payload,rows,marks,after}};
  prove(plan,p);
  return plan;
}

// Collapse only the interval cuts. Check every requested body step,
// including the unplayed tail, against the original non-aim controls.
export function prove(q,p=departure('rush')){
  eq(q.mode,'rush');eq(q.query,p.query);eq(q.labels,p.labels);
  eq(hash(q.rows.slice(0,q.cut)),prefix);eq(q.rows,q.payload.rows);
  eq(q.commands,hash(q.rows));eq(q.rows.length,q.timeline.length);
  eq(q.timeline.filter(t=>q.payload.marks.includes(t.k)).map(t=>t.k),q.payload.marks);
  eq(q.timeline.slice(0,939),p.timeline.slice(0,939));
  const pulls=[];let j=0,peak=0,prior;
  for(const {i,k,label} of p.timeline){
    const src=p.rows[i];let left=src.n;
    do{
      const r=q.rows[j],t=q.timeline[j];assert(t&&r);
      assert(Number.isSafeInteger(r.n)&&r.n<=left&&(r.n>0||i<=2));left-=r.n;
      eq(t,{i:j,k:k-left,label:left?'':label});
      const a=structuredClone(r);a.n=src.n;
      if(t.k>=first&&t.k<=rest){
        eq(a.right.rot,orient(t.k,q.path));
        const now=new Quaternion(...a.right.rot);assert(Math.abs(now.length()-1)<1e-7);
        if(prior)peak=Math.max(peak,prior.angleTo(now)/rad);
        prior=now;
        if(a.right.buttons[0])pulls.push([t.k,r.n,a.right.buttons[0]]);
        a.right.rot=src.right.rot;a.right.buttons[0]=src.right.buttons[0];
      }
      eq(a,src,'non-aim input changed at '+t.k);j++;
    }while(left);
  }
  eq(j,q.rows.length);eq(pulls,[[first,1,1],[release(q.name),1,1]]);
  return {packets:j,pulls,peak,requested:q.timeline.at(-1).k};
}
export function outcome(p,v){
  const {t,steps,result}=v.summary;
  eq([t,steps],stop[p.name]);
  eq([result.reason,result.caughtBy,result.jobsFixed,result.faultsAtEnd,result.hides],
    ['caught','statue',2,['J11'],3]);
  const span=v.seen.filter(x=>x.t>=544.25&&x.t<=547);
  for(const [j,o] of span.entries()){
    const b=v.beats.find(x=>x.t===o.t);eq(o.t,544.25+j*dt);
    eq(o.lit,j<({away:9,follow:11,lift:10})[p.name]);
    eq([b.input.flash,b.input.tablet,o.lamp],[b.step<release(p.name),false,'patrol']);
  }
  const lit=span.filter(o=>o.lit);
  eq(lit.at(-1).t,({away:546.25,follow:546.75,lift:546.5})[p.name]);
  eq(new Set(lit.map(a=>JSON.stringify(a.at))).size,1);
  const last=v.frames.at(-1);
  return {name:p.name,t,steps,lit:lit.length,through:lit.at(-1).t,at:lit[0].at,
    position:[last.x,last.z],report:v.publicResult,events:v.events.filter(e=>e.t>542)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine();
  for(const name of [...visits,'lift']){
    const p=itinerary(name),v=await play(api,p);
    console.log('Controls',p.commands,JSON.stringify(prove(p)));
    console.log('Replay',JSON.stringify(outcome(p,v)));
    for(const b of v.beats.filter(b=>b.t>=544.25&&b.t<=547)){
      const h=b.input;
      console.log(b.t,b.step,h.flash,+((Math.atan2(h.fx,h.fy))/rad).toFixed(3),+(Math.atan(h.fup)/rad).toFixed(3),b.guard.map(c=>+c.toFixed(3)));
    }
  }
}
