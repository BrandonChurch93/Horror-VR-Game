// R652. Run the same inputs on both installations. Two new tests let go
// just short, hold head and lamp steady and look for a complete return.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {sha,hash} from './listener-walk.mjs';
import {driver,init,earlier,record} from './valve-glance-live.mjs';
import {schedule as original,plans as prior,controls} from './coat-live.mjs';
import {route} from './coat-route.mjs';
import {inspect} from './lobby-chase-live.mjs';
const eq=assert.deepStrictEqual;
export {controls};
export const pairs=['flight','again','lunge','releaseLeft','releaseRight','empty','patrol','rightNear'];
export const order=[...controls,...pairs,...pairs.map(earlier)];
export const base=m=>pairs.find(k=>earlier(k)===m)??m;
function release(hand){
  const p=route({hand,stand:hand==='left'?'entry':'near',attempt:'short'});
  const i=p.timeline.findIndex(t=>t.label==='release'),pose=p.rows[i],k=p.labels.draw199;
  eq([pose.n,pose[hand].buttons[1],p.labels.release],[1,0,k+1]);
  p.rows.length=p.timeline.length=i+1;
  for(const key of Object.keys(p.labels))if(p.labels[key]>k+1)delete p.labels[key];
  for(let t=k+2;t<=2716;t++){
    const label='t'+t;p.labels[label]=t;
    p.timeline.push({i:p.rows.length,k:t,label});
    p.rows.push(structuredClone(pose));
  }
  p.commands=hash(p.rows);
  return p;
}
export function schedule(mode,options={}){
  assert(order.includes(mode),mode);
  const m=base(mode);
  if(!m.startsWith('release'))return {...original(m,options),mode};
  const p=release(m==='releaseLeft'?'left':'right'),k=p.labels.draw199;
  const marks=options.marks??[p.labels.close,p.labels.draw100,k,k+1,k+12,k+23,k+24,2716];
  const caught=marks.at(-1)===2716;
  const v=record(p,mode,marks,true,false,caught,options,inspect);
  return {...v,catchDelay:caught?0:null};
}
export const managed=m=>schedule(m,controls.includes(m)?{}:{eye:640,letters:true});
export function plans(){
  const old=prior(),cases={};
  eq(sha(JSON.stringify(old)+'\n'),'f774db8c9f151b1570743d7e9d05f9a53146285903049f2a2d3b4eb80c0397ee');
  for(const m of order){
    const {query,eye,commands,code,program,marks,rows,last,caught}=managed(m);
    eq([query.mode,query.tier,query.sound,commands,program],['live','quest',0,hash(rows),sha(code)]);
    const v=cases[m]={query,eye,commands,code,program,marks,packets:rows.length,last,caught};
    if(!base(m).startsWith('release'))eq(v,old.cases[base(m)]);
    if(base(m)!==m)eq(v,cases[base(m)]);
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans();
  for(const [k,v] of Object.entries(doc.cases))console.log(k,v.query.seed,v.packets,v.last,v.marks.join(','),v.caught);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),order.length);
}
