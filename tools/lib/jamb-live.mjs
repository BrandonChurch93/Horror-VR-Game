// R668. Reuse R666's complete input stream, including both ends of the
// night. Only the selection of recorded pictures and stopped layers varies.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {init,driver} from './valve-glance-live.mjs';
import {schedule as previous,ends} from './shrine-live.mjs';
import {endingAt} from './daybreak-live.mjs';
import {base,old,names,order} from './threshold-live.mjs';
import {hash,sha} from './listener-walk.mjs';
export {base,old,ends,names,order};

const eq=assert.deepStrictEqual;
export const turn=Array.from({length:11},(_,i)=>41915+i);
const first=[41073,41103,41149];
const frames={
  early:[41891,41892,41907,41910,41911],
  miss:[41891,41892,41896,41905,41907,...turn,41926],
  save:[41685,41699,41700,41701,41776,41793,41910,43185,43186],
  seen:[41685,41699,41700,41701,41715,41716,41791,41808,41910,41911]
};
export const software=['miss:41073:41103:41149:41907:41917:41918:41920:41922:41925:41926'];
export function schedule(mode,opts={}){
  assert(order.includes(mode));
  const m=base(mode);
  if(m==='probe')return previous(m,opts);
  const ref=previous(m),all=[...first,...frames[m]],marks=opts.marks??all;
  eq(marks,all.filter(k=>marks.includes(k)));eq(marks.slice(0,3),first);
  eq(marks.slice(-2),[ends[m]-1,ends[m]]);
  const p=endingAt(ref,m,marks,{...opts,marks},ends[m]);
  eq([p.rows,p.timeline,p.extra,p.ages,p.commands],[ref.rows,ref.timeline,ref.extra,ref.ages,ref.commands]);
  const checks=m==='miss'?turn:m==='early'?[41910]:[];
  for(const k of checks)eq(p.rows[p.timeline.find(t=>t.k===k).i].n,1);
  let code=p.code;
  function once(a,b){eq(code.split(a).length,2,a);code=code.replace(a,()=>b);}
  // Compute coverage against the unobscured view. The live frame
  // always comes first. Re-rendering the original closes every set.
  if(checks.length){
    once("list.push('again');",`if(${JSON.stringify(checks)}.includes(step)&&r.phase==='night'){
        check(draw.board&&!draw.drawn&&r.edge?.code==='H18'&&r.edge.mode==='in'&&r.bar,'wrong edge');
        list.push('bareHands','bareGrip','barePursuer');
      }
      list.push('again');`);
    once("if(mode==='pursuer'){",`if(mode==='bareHands'){
            const hands=new Set();
            for(const scene of window.__motionScenes)scene.traverse(o=>{if(o.name==='xr hand')hands.add(o);});
            check(hands.size===2,'hand count');s.hands=hands.size;
            for(const hand of hands)mask(hand,undo);
          }
          if(mode==='bareGrip')mask(find('way edge'),undo);
          if(mode==='pursuer'||mode==='barePursuer'){`);
    new Function('return '+code);
  }
  return {...p,mode,code,program:sha(code),jamb:checks};
}
export const managed=mode=>schedule(mode,{eye:640,letters:true});
export function plans(){
  const cases={};
  for(const m of order){
    const p=managed(m),{query,eye,commands,code,program,marks,rows,last,caught,extra=[]}=p;
    eq([query.seed,eye,commands,program],[1180,640,hash([...rows,...extra]),sha(code)]);
    cases[m]={query,eye,commands,code,program,marks,packets:rows.length+extra.length,last,caught};
    if(names.includes(m))eq(cases[m],cases[old(m)]);
    const keys=marks.map((k,i)=>k+(p.ages?.[i-marks.length+extra.length]??0));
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
