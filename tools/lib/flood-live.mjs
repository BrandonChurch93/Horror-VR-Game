// R656. Start at the title on every visit. Preserve the entire escape
// as input only. Read a real J4 alert for the first hardware checkpoint.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {record,init,driver} from './valve-glance-live.mjs';
import {flood,escaped} from './flood-route.mjs';
const eq=assert.deepStrictEqual;
const cases={
  probe:[{},[4729]],
  run:[{late:4},[4729,6381,6382,6516,6552,6642,6681,6745,6746,6761,6766],6766],
  back:[{late:4,lookBack:true},[6681,6711,6726,6736,6745,6746,6751,6756,6761,6766],6766],
  walk:[{},[4729,5073,5909,6381,6651,6723,6903,6981,7109,7110,7155,7156,7171,7231,
    7336,7501,7516,7531,7547,7577,7637,7713,7833]],
  palm:[{miss:true},[7155,7156,7336,7501,7516,7637,7833]]
};
export const order=Object.keys(cases);
export function schedule(mode,options={}){
  assert(order.includes(mode));
  const [settings,frames,hit]=cases[mode],marks=options.marks??frames;
  const p=flood({east:true,walk:4,lit:true,quick:7,...settings});
  const limit=marks.at(-1),caught=hit===limit;
  assert(!hit||limit<=hit);
  if(caught){
    const q=p.timeline.find(a=>a.k>=hit);
    assert(q&&q.k-hit<p.rows[q.i].n);
    p.rows[q.i].n-=q.k-hit;
    q.k=hit;
  }
  const result=record(p,mode,marks,false,false,caught,options);
  eq(result.timeline.at(-1).k,limit);
  return {...result,catchDelay:caught?0:null};
}
export const managed=m=>schedule(m,{eye:640,letters:true});
export function plans(){
  const cases={},walk=managed('walk'),run=managed('run');
  const cut=(p,k)=>{const a=p.timeline.find(t=>t.k===k);assert(a);return p.rows.slice(0,a.i+1);};
  eq(cut(run,6681),cut(managed('back'),6681));
  eq(cut(run,6381),cut(walk,6381));
  eq(cut(walk,4729),managed('probe').rows);
  const open=structuredClone(walk.rows);
  let held=0;
  for(const {i,k} of walk.timeline)if(k>=7156&&open[i].left.buttons[1]){
    held++;open[i].left.buttons[1]=0;
  }
  eq(held,27);eq(open,managed('palm').rows);
  for(const mode of order){
    const p=managed(mode);
    const {query,eye,commands,code,program,marks,rows,last,caught}=p;
    eq([query.mode,query.tier,query.seed,query.sound,eye,commands,program,hash(cut(p,4609))],
       ['live','quest',1180,0,640,hash(rows),sha(code),escaped]);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length,last,caught};
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),a=Object.values(doc.cases);
  for(const [k,v] of Object.entries(doc.cases))console.log(k,v.packets,v.last,v.marks.length,v.caught,v.commands);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),order.length,a.reduce((n,p)=>n+p.marks.length,0));
}
