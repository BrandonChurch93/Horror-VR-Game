// R499 adversarial check. Run offline only. Invalid tests are in memory,
// never fed to a player or saved on top of the browser originals.
import assert from 'node:assert/strict';
import {record,pick,aligned} from './egress-read.mjs';
import {audit,review} from './case-key-read.mjs';
import {plan,turn,stopped,again} from './case-key-route.mjs';
import {hz,per,hash} from './listener-walk.mjs';
import {packets} from './van-xr-read.mjs';
const eq=assert.deepEqual;
function degrees(a,b){
  const dot=a.reduce((s,x,j)=>s+x*b[j],0);
  return Math.acos(Math.min(1,Math.abs(dot)/(Math.hypot(...a)*Math.hypot(...b))))*360/Math.PI;
}
const [prior,first,second,...extra]=process.argv.slice(2);
eq(extra,[]);assert(first&&prior);
const {runs,pair}=await review(prior,first,second);
const p=plan(),base=record(prior).data;
const actual=k=>pick(base,k).controls.left.rot;
for(const {info,v,result} of runs){
  const denied=[],expected=hash(v),old=info.mode==='before';
  const change=(title,obj,k,replacement,test=()=>audit(v,base))=>{
    const back=obj[k];assert.notDeepEqual(back,replacement);
    try{
      obj[k]=replacement;
      assert.throws(test,{code:'ERR_ASSERTION'},title);
      denied.push(title);
    }finally{obj[k]=back;}
  };
  const at=k=>pick(v,k),action=at(stopped+2*per),start=at(turn).controls.left.rot;
  const travel=[];
  for(const r of v.log){
    const k=r.game.steps;
    if(k<turn||k>again+90)continue;
    const rotation=degrees(start,r.controls.left.rot);
    if(k<=again)eq(rotation,0);
    else{
      const held=r.job.parts[1];
      const offset=k-again;
      eq(r.controls.left.rot,actual(turn+offset));
      assert(Math.abs(rotation-(offset===1?0:offset))<1e-5);
      if(held.held)assert(Math.abs(rotation+held.turned)<1e-5);
      travel.push([k,rotation,held.turned,held.value,held.held]);
    }
  }
  const end=travel.at(-1),mid=travel.find(x=>x[0]===again+46);
  assert(mid&&Math.abs(end[1]-90)<1e-5);
  const wrong=at(turn+2*per),key=action.job.parts[1],page=at(7473);
  const row=v.beats.find(b=>b.witness.t===118);
  change('regrip counted incorrectly',row.input,'fix',old?-1:0);
  change('edited work amount',action.faults[0],'worked',0);
  change('wrong hinge',wrong.job.parts[0],'body','other');
  change('wrong key',key,'body','other');
  change('wrong angle',key,'value',42);
  change('invisible release',key,'lets',5);
  change('moved grip',wrong.grip,0,wrong.grip[0]+.001);
  change('unrequested roll',wrong.controls.left,'rot',at(again+46).controls.left.rot);
  change('stale timer',wrong,'clock',wrong.clock-1,()=>packets(v,p));
  change('mutated first command',v.log[3].controls,'n',999,()=>packets(v,p));
  change('unexpected job',page.words,'jobs',['J7']);
  change('missing right eye',page.eyes[1],'front',false);
  change('flashlight off',wrong.torch,'on',false);
  change('misaligned view',v.displays[v.shots[0].index],'aligned',false,()=>aligned(v,p));
  if(!old){
    change('clipped text',action.inside[1],'whole',false);
    change('hidden prompt',action,'prompt',null);
    change('missing turn',at(again+46).job.parts[1],'turned',0);
  }
  eq(expected,hash(v));eq(audit(v,base),result);packets(v,p);aligned(v,p);
  eq([hz,per],[60,15]);
  console.log('Rejections',JSON.stringify({mode:info.mode,denied,visit:info.visit,mid,end,poses:travel.length,path:hash(travel)}));
}
if(pair)console.log('Same actions',JSON.stringify(pair));
