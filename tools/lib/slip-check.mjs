// R654. No game changes. The controls must reproduce both the body
// path and every night callback. Compare the inner as well as outer
// grip, and use the simultaneous world positions for actual distances.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {observe} from './valve-glance-check.mjs';
import {engine} from './dock-throw-replay.mjs';
import {run} from './tree-xr-replay.mjs';
import {map,hz,per,rules,hash} from './listener-walk.mjs';
import {game} from './impact-id.mjs';
import {points} from './coat-route.mjs';
import {order,managed} from './slip-live.mjs';
import {cloth} from './impact-check.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,clean=x=>JSON.parse(JSON.stringify(x));
const near=(x,y,bound,why)=>assert(Number.isFinite(x)&&Math.abs(x-y)<=bound,why+': '+x+' / '+y);
const point=(a,b,d,why)=>{eq(a?.length,b?.length,why);a?.forEach((x,i)=>near(x,b[i],d,why+' '+i));};
const shut=[1,3,5,11,13,17,19].map(i=>'H'+i),open=map.hides.map(h=>h.code).filter(s=>!shut.includes(s));
const layout={open,shut},wakes=[['listener',30],['statue',270],['lamp',510]];
const inside=[33.05,1.32,36];
const changes=a=>a.flatMap((q,i)=>i&&q.mode!==a[i-1].mode?[[q.step,q.mode]]:[]);
const dist=({guard,at})=>Math.hypot(guard[0]-at[0],guard[1]-at[1]);
const round=x=>+x.toFixed(6);
const fade=hz*XR.dark.cut;
eq([hz,per,rules.dt,open.length,fade],[60,15,.25,16,18]);
export function outcome(ref,p){
  const {summary:s,frames,beats}=ref,{mode:m,labels:l}=p;
  const f=k=>frames.find(a=>a.label===k),early=p.early??0,last=frames.at(-1);
  const hit={flight:2716,hurry:4021,search:3181}[m]??null,opened=m!=='palm';
  eq([p.query.seed,s.hides,s.wakes,s.steps,frames.length],[1180,layout,wakes,p.last,p.rows.length-2],m);
  eq([p.caught,ref.publicResult?.caughtBy??null],[!!hit,hit?'listener':null],m);
  eq(s.steps,hit??(m==='sweep'?3120:4609),m);
  eq([l.rail,l.close,l.draw205],[2640-early,2665-early,2679-early]);
  const entry=f('close');
  point([entry.x,entry.z],[32.4,35+5/6],1e-6,m);
  eq([entry.focus,entry.phase,entry.cur.held,entry.cur.rest,entry.cur.way,entry.cur.need],
     ['H21','free',true,points.coat,[0,0,1],.2],m);
  eq([f('draw199').pulses,f('draw205').pulses],[0,1],m);
  const uses=[[l.draw205,'free']],path=[[2686-early,'entering']];
  if(m!=='flight')path.push([2761-early,'hidden']);
  const exit=m!=='flight'&&m!=='sweep';
  if(exit){
    const a=f('take'),b=f('out149'),c=f('out151');
    eq([a.cur.mode,a.cur.need,a.cur.held,a.inner,b.pulses,c.pulses,c.cur.spent],
       ['out',.15,opened,inside,1,opened?2:1,opened],m);
    near(b.cur.d,opened ? .149 : 0,1e-6,m);
    near(c.cur.d,opened ? .15 : 0,1e-6,m);
    if(opened){
      uses.push([l.out151,'hidden']);
      path.push([l.out151+1,'exiting'],[l.out151+46,'free']);
      eq([f('outside').phase,f('clear').pace],['free','still'],m);
      if(m!=='search'){
        for(let j=1;j<=5;j++){
          const z=f('metre'+j);eq([z.phase,z.pace],['free','walk'],m);
          point([z.x,z.z],[32.4-j,35.85],1e-6,m);
        }
        for(const z of frames.filter(x=>x.k>l.metre5)){
          eq([z.pace,z.torch,z.tablet],['still',false,false],m);
          point([z.x,z.z],[27.4,35.85],1e-6,m);
        }
      }
    }else eq(last.phase,'hidden',m);
  }
  eq([s.uses,s.changes.map(([t,,phase])=>[t,phase])],[uses,path],m);
  const modes=[[1800,'patrol']];
  if(m==='flight')modes.push([2370,'hunt'],[2715,'search']);
  else if(m!=='avoid'){
    modes.push([2490,'hunt'],[2790,'search']);
    if(s.steps>3390)modes.push([3390,'patrol']);
    if(m==='hurry')modes.push([3795,'hunt']);
  }
  eq(changes(beats),modes,m);
  const fault=beats.find(x=>x.jobs.length);
  eq(fault?.step??null,m==='flight'?null:3105,m);
  if(fault)for(const b of beats.filter(q=>q.step>=3105))eq(b.jobs,[['J4',-1]],m);
  const passes=beats.filter(v=>v.phase==='hidden'&&v.mode==='search').sort((a,b)=>dist(a)-dist(b));
  const closest=passes[0];
  eq(closest?.step??null,['avoid','flight'].includes(m)?null:2820,m);
  // A state transition belongs to the rules beat. Its first packet
  // can be later; do not label a picture one beat ahead of its log.
  const range=k=>{
    const b=beats.find(x=>x.step===k);
    return b?[k,b.mode,round(dist(b))]:null;
  };
  return {m,modes,path,uses,endStep:last.k,lastTime:last.t,caught:hit,position:[last.x,last.z].map(round),
    nearest:closest?[closest.step,round(dist(closest))]:null,fault:fault?.t??null,
    samples:[2685,2760,2790,2820,3045,3105,3390,3675,3690,3720,3735,3795,4020,4605].map(range).filter(Boolean),
    body:s.body,rules:s.rules,events:hash(ref.events)};
}

export async function replay(v,p,e,expected){
  eq(expected.game,game);
  const stats=observe(v,p,expected),ref=run(e.api,p),out=outcome(ref,p),last=v.log.at(-1);
  const awake=a=>a.creatures.map(c=>[c.id,c.wakeAt]).sort((a,b)=>a[1]-b[1]);
  eq([v.first.hides,v.final.hides,awake(v.first),awake(v.final)],[layout,layout,wakes,wakes]);
  eq([ref.publicResult,ref.summary.t,ref.summary.steps,ref.frames.length],
    [last.result,last.t,last.game.steps,p.rows.length-2]); // The night stops at contact. R653 measures the catch separately.
  eq([v.beats.length,ref.beats.length],[Math.ceil(last.game.steps/per),v.beats.length]);
  for(const [i,b] of v.beats.entries()){
    const {t,mode,at,guard,hidden,entering,dist,heard}=b.witness;
    const {step,rule,phase,input,sounds,events,jobs}=b;
    const name=p.mode+' callback '+i;
    eq([step,t,b.awake],[i*per,i*rules.dt,t>=30?['listener']:[]],name);
    const a=clean({step,rule,t,phase,guard,hidden,entering,mode,at,dist,heard,events,sounds,input,jobs});
    const target=ref.beats[i];
    for(const k of ['fx','fy','fup']){
      if(Object.is(a.input[k],target.input[k]))continue;
      near(a.input[k],target.input[k],3e-11,name+' '+k);a.input[k]=target.input[k];
    }
    eq(a,target,name);
    eq(b.progress,jobs.map(([code])=>[code,0]),name);
  }
  for(const a of ref.frames){
    const r=v.log[a.i],g=r.game,name=p.mode+' pose '+a.i;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[a.k,a.t,a.phase,a.pace,a.torch,a.tablet],name);
    point([g.yaw,g.pitch],[a.yaw*180/Math.PI,a.pitch*180/Math.PI],3e-5,name);
    point([g.x,g.z],[a.x,a.z],1e-7,name);
    eq([r.grip,r.absent,r.pulses],[points.coat,false,a.pulses],name);
    eq(r.alerts.map(j=>[j.code,j.fixedAt]),ref.beats.findLast(b=>b.step<a.k)?.jobs??[],name);
    if(a.k<p.labels.rail||r.phase!=='night')continue;
    eq([r.coats.code,r.coats.cover],['H21','coats'],name);
    eq([r.last,r.near,g.prompt],[a.last,a.near,a.prompt],name);
    if(g.phase==='free'&&g.focus?.kind==='hide'&&g.focus.i===20){
      eq(r.coats.drawn.length,r.coats.pieces,name);assert(r.coats.pieces>0);
      eq(r.coats.drawn,cloth(r),name);
    }
    if(!a.cur)eq(r.cur,null,name);
    else{
      const {d,handle,...actual}=r.cur,{d:value,handle:at,...wanted}=a.cur;
      eq(actual,wanted,name);near(d,value,1e-6,name);point(handle,at,1e-6,name);
    }
    point(r.bar,a.bar,1e-6,name);point(r.inner,a.inner,1e-6,name);
    if(a.phase==='hidden'){
      eq([r.hide.on,r.hide.i,g.hidden],[true,20,20],name);
      point([g.x,g.z],[33.4,35.85],1e-7,name);
      near(r.rig.yaw,70,.00001,name+' heading');
      near(r.veil.cut,Math.max(0,1-(a.k-p.labels.t2760)/fade),1e-10,name+' entering fade');
      eq(r.veil.cut,r.veil.dark,name);
      eq(g.torch,a.k===p.labels.t2761,name);
    }else if(a.phase==='entering'||a.phase==='exiting'){
      eq([r.hide.on,r.veil.dark,r.veil.cut],[false,1,1],name);
    }else if(a.phase==='free'&&a.k>=p.labels.outside){
      near(r.veil.cut,Math.max(0,1-(a.k-p.labels.threshold)/fade),1e-10,name+' exit fade');
      eq([r.hide.on,g.hidden,g.torch],[false,-1,false],name);
    }
  }
  const by=key=>v.log.find(r=>r.game.steps===p.labels[key]);
  point(by('close').hand,points.coat,1e-6,p.mode);
  point(by('draw205').hand,[33.04,1.05,35.8],1e-6,p.mode);
  eq(v.log.filter(r=>r.game.steps>=p.labels.rail&&r.intent.use).map(r=>r.game.steps),out.uses.map(([k])=>k),p.mode);
  if(p.mode!=='flight'){
    const entered=by('t2761'),prior=by('t2760');
    eq([prior.game.phase,entered.game.phase,prior.veil.cut,entered.veil.cut],['entering','hidden',1,17/18]);
    // The player is already looking back. R592 takes the current
    // heading to the opening, not another half-turn from that look.
    point([prior.head.yaw,prior.rig.yaw,entered.head.yaw,entered.rig.yaw],
      [20,0,90,70],1e-5,p.mode+' normal turn');
    eq(prior.controls.head,entered.controls.head,p.mode+' no inserted head motion');
    eq(by('see2791').game.torch,false,p.mode);
    if(by('take')){
      for(const [label,d] of [['take',0],['out149',.149],['out151',.151]]){
        const q=by(label);
        point(q.hand,[33.05,1.32,36+d],1e-6,p.mode+' '+label);
        eq(q.cur.held,!p.open,p.mode+' '+label);
      }
    }
  }
  if(p.caught)eq([last.phase,last.catch.steps,last.veil.cut,last.veil.dark],
    ['caught',0,0,0],p.mode+' first contact');
  return {...stats,callbacks:v.beats.length,...out};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {api}=await engine(),tested=[];
  for(const m of order.slice(1)){
    const p=managed(m),r=run(api,p),o=outcome(r,p);
    console.log('Outcome',JSON.stringify(o));tested.push(o);
  }
  console.log('Rules and grips',tested.length,hash(tested));
}
