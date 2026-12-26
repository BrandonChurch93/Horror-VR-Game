// R724. A drawing change must not alter a single movement, rule call,
// gaze, pulse, event, report or restart. Recheck the installed game
// independently, then match the trial exactly except for the local pose.
// node tools/lib/bronze-check.mjs [out/work/bronze571]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Vector3} from 'three';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {displays,ending} from './daybreak-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {prefix,check as baseline} from './clasp-check.mjs';
import {before,first,order,schedule,ends} from './clasp-live.mjs';
import {candidate,current,pair} from './bronze-run.mjs';

const eq=assert.deepStrictEqual;
export const times=[0,1,6,12,22,27,42,72,84];
export const local=(mode,r)=>mode==='sneak'&&r.phase==='caught'&&r.caught.black===false;
// tree-xr-dawn-live counts calls to any bound framebuffer as "other".
// It cannot identify the pass. At the changed beam aim at +42, all
// four reads have one fewer offscreen call, even without the Statue.
// Pin the complete two counters there. Everywhere else require parity.
function checkDraws(old,now,age,kind){
  if(age!==42){eq(now,old);return;}
  assert(['live','held','pursuer','again'].includes(kind));
  const omitted=kind==='pursuer',base={omit:false,canvas:omitted?60:62,
    other:omitted?13:14,skipped:0,error:0};
  eq(old,base);eq(now,{...base,other:base.other-1});
}
const affected=(r)=>{
  const {figures,torch,draws,catch:actor,...same}=r;
  const {head,aim,...catchState}=actor,{head:lit,...angles}=aim;
  eq(lit,head);
  // XR gives applyView a point on the head. The renderer stores the
  // direction as a target ten metres from the light (src/main.js).
  const pos=new Vector3(...torch.pos),direction=new Vector3(...head).sub(pos).normalize();
  eq(pos.addScaledVector(direction,10).toArray(),torch.aim);
  const {at,...statue}=figures[0];eq([statue.name,statue.shown],['statue',true]);
  assert(at.length===3&&at.every(Number.isFinite));
  return {...same,statue,others:figures.slice(1),torchFrom:torch.pos,beam:torch.on,catchState,angles};
};

function compare(a,b,mode){
  const x=a.v,y=b.v,touched=[],different=[],change=[];
  const variable=['summary','script','requests','log','shots'];
  eq(Object.keys(x),Object.keys(y));
  for(const field of Object.keys(x).filter(k=>!variable.includes(k))){
    eq(hash(x[field]),hash(y[field]),mode+' '+field);
  }
  eq(x.log.length,y.log.length);
  for(const [i,r] of y.log.entries()){
    const o=x.log[i],id=mode+' '+i;
    eq(local(mode,r),local(mode,o),id);
    if(!local(mode,r)){eq(hash(r),hash(o),id);continue;}
    eq([r.game.phase,r.game.hidden,r.caught.who,r.game.steps],['entering',16,'statue',ends.sneak.last]);
    const age=r.catch.steps;
    checkDraws(o.draws,r.draws,age,'live');
    touched.push(age);eq(affected(r),affected(o),id+' changed outside the pose');
    if(hash(r)!==hash(o))different.push(age);
  }
  eq(touched,mode==='sneak'?times:[]);
  let checks=0,exact=0,matched=0;
  const passes=[];
  for(const [i,q] of b.observations.entries()){
    const {b:data,r,s}=q,old=a.observations[i],key=mode+' '+s.step+' +'+(s.age??0);
    const {head,frames,...fields}=s,{head:prior,frames:oldFrames,...original}=old.s;
    eq(fields,original,key+' gaze or scene');eq(Object.keys(data),Object.keys(old.b));
    const masks=[];
    for(const [j,f] of frames.entries()){
      const t=oldFrames[j];
      eq([f.frame,f.mode],[t.frame,t.mode],key);
      const age=local(mode,r)?r.catch.steps:null;
      checkDraws(t.draws,f.draws,age,f.mode);
      if(t.draws.other!==f.draws.other)passes.push([age,f.mode,t.draws.other,f.draws.other,f.draws.canvas]);
      checks++;
      if(data[f.mode].equals(old.b[t.mode])){eq(f.gl,t.gl);exact++;}
      else masks.push(f.mode);
    }
    if(!local(mode,r)){
      eq(masks,[],key);eq(head,prior,key);eq(hash(s),hash(old.s),key+' capture');matched++;
    }else change.push([r.catch.steps,r.count,masks,hash(head)!==hash(prior)]);
  }
  eq(change.map(a=>a[0]),touched);
  eq(passes,mode==='sneak'?[[42,'live',14,13,62],[42,'held',14,13,62],
    [42,'pursuer',13,12,60],[42,'again',14,13,62]]:[]);
  return {beats:hash(y.beats),log:hash(y.log),touched,different,change,matched,checks,exact,passes};
}

export async function verify({stock,trial}){
  const original=await baseline(stock);
  const control=hash(original);
  eq(control,'ea86b0920733cf96a1f32942d123444b725f2d5c049236ad059b926c7b63c2a7');
  const build=await candidate(),cases=[];
  try{
    for(const m of order){
      const a=stock.result[m],b=trial.result[m],v=b.v,p=schedule(m);
      const proof=compare(a,b,m),received=network(v,build),out=original.nights[m];
      eq(proof.beats,out.actual);
      const frames=displays(v,p,current,{seed:7,count:first,tape:before});
      const report=ending(v,p,{seed:7,hide:p.caught?null:'H17'});
      eq(prefix(v),original.shared);eq(received,out.received);
      for(const [key,x] of Object.entries({...frames,...report}))eq(x,out[key],m+' '+key);
      if(m==='beam'){
        const steps=v.shots.map(s=>s.step);assert(steps.includes(39121)&&!steps.includes(39106));
        const r=v.log[v.shots.find(s=>s.step===39121).index];
        eq([r.game.phase,r.player.hidden,r.game.torch],['hidden','H17',false]);
      }
      const row={mode:m,...frames,...proof,received,body:out.body,rules:out.rules,
        callbacks:out.callbacks,endT:report.endT,line:report.line,next:report.next};
      cases.push(row);
    }
    return {control,trial:hash(trial.store),cases};
  }finally{build.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const out=await verify(await pair(process.argv[2]));
  for(const r of out.cases)console.log('Visit',JSON.stringify(r));
  console.log('Verified Bronze',hash(out));
}
