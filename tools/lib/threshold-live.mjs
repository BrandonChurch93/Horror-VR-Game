// R667. Two clients, one input tape per route. Split the first catch
// packet into 22 reads; no change to any input that can affect the hunt.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {init,driver} from './valve-glance-live.mjs';
import {schedule as play,ends,order as original} from './shrine-live.mjs';
import {base,old} from './folio-live.mjs';
import {sha,hash} from './listener-walk.mjs';
export {ends,base,old};
const eq=assert.deepStrictEqual;
export const names=original.slice(1);
export const order=['probe',...names.flatMap(m=>[old(m),m])];
export const dense=m=>['early','miss'].includes(base(m));
export const software=['early:41073:41103:41149:41906:41907:41910:41911'];

export function schedule(mode,opts={}){
  assert(order.includes(mode));
  const m=base(mode),p=play(m,{...opts,entrySteps:dense(m)});
  if(m!=='probe'){
    eq(p.last,ends[m]);
    eq(p.commands,hash([...p.rows,...p.extra]));
    if(dense(m)){
      eq(p.ages.slice(0,22),Array.from({length:22},(_,i)=>i+1));
      for(const q of p.extra.slice(0,22))eq(q,{...p.extra[0],n:1});
    }
  }
  return {...p,mode};
}
export const managed=mode=>schedule(mode,{letters:true,eye:640});
export function plans(){
  const cases={};
  for(const m of order){
    const p=managed(m),{query,eye,commands,code,program,marks,rows,last,caught,extra=[]}=p;
    eq([query.seed,eye,commands,program],[1180,640,hash([...rows,...extra]),sha(code)]);
    cases[m]={query,eye,commands,code,program,marks,packets:rows.length+extra.length,last,caught};
    if(names.includes(m))eq(cases[m],cases[old(m)]);
    if(m==='probe'||m!==base(m))continue;
    const ref=play(m,{letters:true,eye:640});
    eq(rows,ref.rows);
    if(dense(m)){
      eq([{...extra[0],n:22},...extra.slice(22)],ref.extra);
      eq(p.ages.slice(21),ref.ages);
      eq(marks.slice(0,marks.indexOf(last)+1),ref.marks.slice(0,ref.marks.indexOf(last)+1));
    }else eq(p,ref);
    const keys=marks.map((k,i)=>k+(p.ages[i-marks.length+extra.length]??0));
    eq(new Set(keys).size,keys.length);
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),all=Object.values(doc.cases);
  for(const [m,p] of Object.entries(doc.cases))console.log(m,p.last,p.packets,p.marks.length,p.commands);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),all.length,all.reduce((n,p)=>n+p.marks.length,0),
    all.reduce((n,p)=>n+p.packets,0));
}
