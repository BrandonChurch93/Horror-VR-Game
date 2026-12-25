// R694. A second, rules-only experiment. This is the installed input
// path and the original seed, not a claim about hearing or seeing a
// tablet in a headset. No alarm, player, AI or clock setters.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hz,per,rules,hash,nav} from './listener-walk.mjs';
import {close,point} from './crossing-play.mjs';
import {sightLine} from './bolt-check.mjs';
import {play} from './bolt-play.mjs';
import {route,door,watch} from './bolt-route.mjs';
import {extend,first,start,order,job,fault} from './wick-exit.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,spot=i=>[nav.x[i],nav.y[i]];
const grip=XR.way.inside;
const earlyEnd=20026,leave=30477,exit=30481,free=30526,end=30586;
const when=k=>Math.floor((k-1)/per)*rules.dt;
const centre=[door.x,door.y],outer=[door.ex,door.ey];

// Prove the differences on the wires, not just on the plan labels.
export function isolates(plans){
  const base=plans.wait;
  const check={};
  for(const id of order){
    const p=plans[id],rows=structuredClone(p.rows),edges=[];
    eq([p.mode,p.seed,p.hand,p.third,p.last,p.rows.length,p.commands,hash(rows.slice(0,first))],
       [id,9,'left','H6',end,871,hash(rows),start]);
    eq(p.timeline,base.timeline);
    for(const {k,i} of p.timeline.slice(first)){
      const q=rows[i],b=base.rows[i];
      eq([q.right,q.left.axes,q.right.axes],[b.right,[null,null,0,0],[null,null,0,0]]);
      if(id==='early'&&q.left.buttons[4]!==b.left.buttons[4]){
        edges.push([k,q.left.buttons[4]]);q.left.buttons[4]=b.left.buttons[4];
      }else if(id==='open'&&q.left.buttons[1]!==b.left.buttons[1]){
        edges.push([k,q.left.buttons[1]]);q.left.buttons[1]=b.left.buttons[1];
      }else if(id==='short'&&q.left.pos[2]!==b.left.pos[2]){
        edges.push([k,+(q.left.pos[2]-b.left.pos[2]).toFixed(6)]);q.left.pos[2]=b.left.pos[2];
      }
    }
    eq(rows,base.rows,'uncontrolled input '+id);
    if(id==='early')eq(edges,[[19802,1],[19862,1],[20102,0],[20162,0]]);
    if(id==='open')eq(edges,Array.from({length:5},(_,j)=>[leave-4+j,0]));
    if(id==='short')eq(edges.map(x=>x[1]),[.002,.002,.002,.0016,.0012,.0008,.0004]);
    check[id]=edges;
  }
  return check;
}

// While hidden, the game checks the line between two navigation
// nodes before advancing the hunter. The anchor for detection is
// H6's walkable node, NOT the eye inside the cabinet.
function exposure(ref,k){
  const j=k/per,q=ref.beats[j],m=ref.beats[j-1].actors[1],c=q.actors[1];
  eq([q.step,q.hidden,q.guardNode,q.input.tablet,q.input.flash,m.mode,m.knows],
    [k,5,door.node,true,false,'patrol',-1]);
  const ray=sightLine(spot(m.node),spot(q.guardNode));
  const range=point(m.at,spot(q.guardNode));
  close(range,m.direct,'hidden range',1e-6);
  const found=range<=rules.lamp.seeTablet&&!ray.blocked;
  eq([c.mode,c.sees,c.knows],[found?'open':'patrol',false,found?5:-1]);
  return {k,t:q.t,node:m.node,range,blocked:ray.blocked,found};
}

export function ending(ref,base){
  const {steps,beats,frames,summary:s,plan:p}=ref,{mode:id}=p;
  const early=id==='early',success=id==='wait',last=early?earlyEnd:end;
  eq([hash(steps.slice(0,watch)),hash(beats.slice(0,base.beats.length)),hash(frames.slice(0,base.frames.length))],
    [base.summary.body,base.summary.rules,hash(base.frames)],'earlier escape');
  eq([s.steps,steps.length,s.calls,beats.length,s.t,s.tape,s.body,s.rules],
    [last,last,Math.ceil(last/per),Math.ceil(last/per),when(last),hash(p.rows),hash(steps),hash(beats)]);
  eq([hz,per,watch,grip.push,job.code,job.room,free-exit],
    [60,15,19801,.15,'J8','paintings',(Math.ceil(rules.player.hideExit/rules.dt)-1)*per]);
  eq(s.uses,[...base.summary.uses,...success?[[leave,'hidden']]:[]]);
  eq(s.changes,[...base.summary.changes,...success?[[exit,508,'exiting'],[free,508.75,'free']]:[]]);
  const events=ref.events.filter(a=>a.step>=watch);
  const key=events.filter(a=>a.type!=='aware').map(a=>[a.step,a.t,a.type,a.who??a.job??null,a.hide??null]);
  if(early){
    eq(key,[[19815,330.25,'found','lamp','H6'],[19815,330.25,'hunt','lamp',null],
      [20025,333.75,'caught','lamp',null]]);
    const r=s.result;
    eq([r.caughtBy,r.catchMode,r.catchWhile,r.catchNode,r.tCatch,r.jobsFixed,r.faultsAtEnd],
      ['lamp','open','hidden',door.node,333.75,2,[]]);
  }else{
    eq(s.result,null);
    eq(key,[[fault-1,506.5,'break','J8',null],...success?[[free-1,508.75,'unhide',null,null]]:[]]);
  }
  const at=k=>frames.find(f=>f.k===k);
  const windows=early?[[19802,19862]]:[[20102,20162],[30392,30452]];
  eq(p.windows.slice(2,early?3:4),windows);
  const exposed=k=>windows.some(([a,b])=>k>=a&&k<b);
  const light=[],push=[];
  for(let k=watch+1;k<=last;k++){
    const a=steps[k-1],tag=id+' '+k;
    const phase=success&&k>=exit?(k>=free?'free':'exiting'):'hidden';
    eq(a.slice(4),['still',phase,phase==='free'?-1:5,false,exposed(k),success&&k===leave],tag);
    const u=success?Math.max(0,Math.min(1,(k-exit+1)/(free-exit))):0;
    close(point(centre.map((x,j)=>x+(outer[j]-x)*u),a),0,tag+' doorway',1e-8);
    close(a[2],Math.PI,tag+' heading',2e-7);
  }
  for(const b of beats.slice(base.beats.length)){
    eq([b.t,b.input.tablet,b.input.leave,b.input.flash,b.input.fix,b.input.hide],
      [b.step/hz,exposed(b.step),success&&b.step===exit-1,false,-1,-1]);
    const c=b.actors[1],known=early&&b.step>=19815;
    eq([c.mode,c.sees,c.knows],[known?'open':'patrol',false,known?5:-1]);
    if(b.input.tablet)light.push(b.step);
  }
  eq(light,windows.flatMap(([k])=>Array.from({length:hz/per},(_,j)=>k-2+(j+1)*per)));
  const rays=windows.map(([k])=>exposure(ref,k-2+per));
  eq(rays.map(r=>r.found),early?[true]:[false,false]);
  if(!early){
    for(const [j,depth] of [0,.05,.10,.149,id==='short'?.149:.151].entries()){
      const k=leave-4+j,f=at(k),c=f.cur,grab=id!=='open',done=success&&k===leave;
      const d=grab?Math.min(grip.push,depth):0;
      // Proximity is measured before this step's push. The edge
      // stays at rest when the same motion is made without gripping.
      const previous=push.at(-1)?.[1]??0;
      eq([c.code,c.mode,c.kind,c.need,c.open,c.held,c.spent,f.pulses,f.phase,f.tablet,f.near],
        ['H6','out','shut',grip.push,true,grab,done,done?6:5,'hidden',false,Math.abs(depth-previous)<=XR.way.grip]);
      const rest=[door.x+grip.aside,rules.hand.eye-grip.under,door.y+grip.far];
      close(point(rest,c.rest),0,'inside');
      close(point(c.way,[0,0,1]),0,'push direction');
      close(c.d,d,'travel '+k,5e-8);
      close(point(f.inner,[rest[0],rest[1],rest[2]+d]),0,'handle '+k,5e-8);
      eq(f.inner,c.handle);
      push.push([k,c.d,c.held,c.spent,f.pulses]);
    }
    if(success){
      eq([at(leave).last,at(leave+1).cur.held,at(free-1).phase,at(free).phase],
        [{code:'H6',mode:'out',kind:'shut',open:true,step:leave-1},false,'exiting','free']);
      eq(steps[free-2].slice(0,2),steps[free-1].slice(0,2),'no last-step jump');
    }
  }
  return {id,tape:s.tape,body:s.body,rules:s.rules,packets:frames.length+2,last,t:s.t,calls:s.calls,
    windows,light,rays,events,push,place:steps.at(-1).slice(0,2),phase:steps.at(-1)[5]};
}

export async function proof(log=false){
  const plans=Object.fromEntries(order.map(k=>[k,extend(k)])),changes=isolates(plans);
  const {api}=await engine(),base=await play(api,route('dash')),runs={};
  const common=new Map();
  for(const id of order){
    const ref=await play(api,plans[id]),r=ending(ref,base);
    if(id!=='early'){
      const before=[hash(ref.beats.filter(b=>b.step<exit-1)),hash(ref.steps.slice(0,leave-1))];
      if(!common.size)common.set('test',before);else eq(before,common.get('test'));
    }
    runs[id]=r;
    if(log)console.log('Inside',JSON.stringify(r));
  }
  const result={changes,runs,threshold:rules.lamp.seeTablet,base:base.summary.body};
  if(log)console.log('Input checks',JSON.stringify(changes),'range',result.threshold,'base',result.base);
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  console.log('Exit checks',hash(await proof(true)));
}
