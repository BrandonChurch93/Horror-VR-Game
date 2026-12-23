// R641: replay the ORIGINAL R636 stick run, same control value per tick.
// Subdivide packets around impact so there is a drawn state at every step.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync as rd} from 'node:fs';
import {plan as sparse,readXR} from './shield-live.mjs';
import {readPinned} from './between-live.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
const unroll=rows=>hash(rows.slice(3).flatMap(({n,...row})=>Array(n).fill(row)));
// Optional observer on the public session handed to the sound listener.
// Call the actual step once with its original receiver and arguments.
// No edits to an input, a state, the route, rendering or the clock.
async function trace(run){
  const ticks=[];let body,step;
  window.__game.onSounds((sounds,told,s)=>{
    if(body)return;
    body=s.body;step=body.step;
    if(body.state.steps!==0)throw Error('late observer');
    body.step=function(...args){
      const out=step.apply(this,args),b=body.state,n=s.night,c=n.C[2],i=args[0];
      if(b.steps!==ticks.length+1)throw Error('missed step');
      ticks.push(structuredClone({k:b.steps,at:[b.x,b.z],eye:b.eye,yaw:b.yaw,pitch:b.pitch,
        pace:b.pace,torch:b.torch,phase:b.phase,hide:b.hidden,holding:b.holding,offer:b.offer,
        intent:[i.move,i.turn,i.pace,i.use,i.grab,i.flashlight,i.crouch,i.tablet,i.beam,i.hand],
        listener:[c.mode,c.node,c.last,c.heardAt,c.loud],night:[n.step,n.t,n.P.hidden,n.P.entering,n.nmDone[16]]}));
      return out;
    };
  });
  try{return {...await run(),ticks};}finally{if(body)body.step=step;}
}
export function plan(mode,{only=null,short=false,perStep=false}={}){
  const original=sparse(mode),rows=[],timeline=[];
  eq(original.labels.beforeRule,2460);eq(original.labels.afterRule,2461);
  for(const [j,old] of original.timeline.entries()){
    const source=original.rows[j],split=old.k>2458&&old.k<=2554;
    const n=split?source.n:1;
    for(let q=1;q<=n;q++){
      const k=old.k-n+q,i=rows.length;
      rows.push(split?{...source,n:1}:source);timeline.push({i,k,label:q===n?old.label:''});
    }
  }
  eq(unroll(rows),unroll(original.rows));eq(rows.slice(0,3),original.rows.slice(0,3));
  const expanded=unroll(rows),last=timeline.at(-1).k;
  eq(last,3510);
  for(const item of original.timeline){
    const match=timeline.find(q=>q.k===item.k&&q.label===item.label);
    assert(match);
    const {n,...before}=original.rows[item.i],{n:m,...after}=rows[match.i];eq(before,after);
  }
  if(only){
    const index=timeline.findIndex(t=>t.k===only);
    assert(index>2);timeline.length=rows.length=index+1;
  }
  const steps=timeline.map(t=>t.k);
  const marks=only?[only]:short?[2460,2461,2477,2497,2554]:[...new Set([...original.marks,2460,...range(2461,2510).filter(k=>k%4===1)])].sort((a,b)=>a-b);
  eq(steps.filter(k=>marks.includes(k)),marks);
  const omit=timeline.filter(t=>t.i>=5&&!marks.includes(t.k)).map(t=>t.i);
  const payload={...original.payload,rows,steps,marks,omit};
  const needle=JSON.stringify(original.payload);eq(original.code.split(needle).length,2);
  const main=original.code.replace(needle,()=>JSON.stringify(payload));
  const code=perStep?'('+trace+')(()=>'+main+')':main;
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye|handsOut|feedAgain|leaveOut)\(/.test(code));
  new Function('return '+code);
  return {...original,rows,timeline,payload,commands:hash(rows),expanded,code,marks,perStep};
}
// Match each expanded input against what the headset actually reported,
// not just against another result of the route generator. The miss is a
// separate recording and must never be used as the knock control.
export function anchor(mode,p=plan(mode)){
  const want={
    knock:'5a9710af2ce14b7d51fa17389ab489290ce31a0a4b3ca601d7f15091bc331819',
    miss:'5c99da2eafdc204d54090fabfadf1269c1d5df2c0ae9e74462c90e0b7190bb4b'
  };
  const w='out/work/',pin=JSON.parse(rd(w+'trial483.package')),hit=mode==='knock';
  eq(pin.game,'6a0ad0c927c1725b3c53740dfbc6bdd35db3e224');
  const {v,visit}=readXR(w+'shield483-trial-'+mode,mode,pin);
  eq([visit,v.log.length,v.log.at(-1).k,v.beats.length],[want[mode],121,3510,234]);
  const recorded=v.log.map(r=>r.controls);
  eq(p.rows.slice(0,3),recorded.slice(0,3));
  eq([p.mode,p.rows.length,p.timeline.at(-1).k],[mode,208,3510]);
  eq(unroll(p.rows),unroll(recorded));eq(unroll(p.rows),p.expanded);
  eq(p.timeline.filter(t=>t.k>2458&&t.k<=2554).map(t=>t.k),range(2459,2554));
  eq(v.beats.map(q=>q.k),range(0,233).map(i=>15*i));
  const sounds=v.beats.flatMap(q=>q.sounds.filter(x=>x.thing).map(x=>[q.k,q.t,x.what,x.kind,x.thing]));
  eq(sounds,hit?[[2460,41,'knocked','clang','N17']]:[]);
  const poses=v.beats.filter((q,i,a)=>!i||q.mode!==a[i-1].mode).map(q=>[q.t,q.mode]);
  eq(poses,[[0,'dormant'],[30,'patrol'],...(hit?[[41,'hunt'],[46.5,'search'],[56.5,'patrol']]:[])]);
  const end=v.log.at(-1);
  eq([end.now.phase,end.now.inside,end.now.mode,end.pulses],['hidden',10,'patrol',1]);
  return {mode,visit,expanded:p.expanded,beats:hash(v.beats),poses,sounds};
}
export function readVR(dir,mode,pin,options={}){
  const p=plan(mode,options),record=readPinned(dir,p,pin),{v}=record;
  eq(hash(v.beats),mode==='knock'?'0350a437a2ee204a82f84e76e242a706d9087e1dcefda1c6781790577252fbd9':'3dd47d0845fb7b5b9f217612527377d41153a73e6deedca8a560c092639685fe');
  eq(v.summary,pin);eq([v.first.seed,v.first.player.room,v.final.phase,v.beats.length],[1,'office','night',234]);
  eq(v.log.map(x=>x.controls),p.rows);eq(v.log.map(x=>x.k),p.payload.steps);eq(v.shots.map(x=>x.step),p.marks);
  eq(v.log.filter(x=>x.k>2458&&x.k<=2554).map(x=>x.k),range(2459,2554));
  if(p.perStep)checkTicks(v,p);
  for(const r of v.log){
    eq([r.draws.error,r.views,r.draws.omit],[0,2,p.payload.omit.includes(r.i)]);
    if(r.draws.omit)eq(r.draws.canvas,0);
    if(r.i>2)eq(r.now.k,r.k);
  }
  return record;
}
export function checkTicks(v,p){
  eq(v.ticks.length,p.timeline.at(-1).k);
  for(const [j,q] of v.ticks.entries()){
    eq(q.k,j+1);eq(q.night[0],Math.floor(j/15)+1);
    assert(q.at.every(Number.isFinite));
  }
  for(const row of v.log.slice(3)){
    const a=v.ticks[row.k-1],b=row.now;
    for(const key of ['at','eye','yaw','pitch','pace','torch','phase'])eq(a[key],b[key],key+' '+row.k);
    eq([a.listener[0],a.night[2],a.holding],[b.mode,b.inside,b.held]);
  }
  return hash(v.ticks);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,side,mode,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='plan'){
    for(const name of ['knock','miss']){
      for(const only of [null,2477]){
        const p=plan(name,{only});
        console.log(name,only,p.commands,sha(p.code),p.expanded,p.rows.length,p.marks.join(','));
      }
    }
  }else{
    // This additional historical check requires the original local R636 receipts.
    eq([op,side,mode],['anchor',undefined,undefined]);
    for(const name of ['knock','miss'])console.log('Anchor',JSON.stringify(anchor(name)));
  }
}
