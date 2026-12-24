// R658. Replay each title-to-contact path on both packages. No reads
// steer the guard. The stopped image studies do not spend night time.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {driver,init,earlier,record} from './valve-glance-live.mjs';
import {inspect} from './lobby-chase-live.mjs';
import {schedule as rail,plans as rails,followCatch} from './impact-live.mjs';
import {managed as recorded,plans as sheets} from './refuge-live.mjs';
import {isolateAt} from './veil-live.mjs';
import {refuge} from './refuge-route.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const pairs=['probe','early','sprint','hide','palm','flight','again'];
export const order=[...pairs,...pairs.map(earlier)];
export const base=m=>pairs.find(v=>earlier(v)===m)??m;
const marksByRoute={
  early:[8324,8563,8578,8579,8581,8606,8611],
  sprint:[8025,8066,8081,8086],
  hide:[8326,8564,8573,8578,8579,8580,8581,8655,8656,8657,8674,8746,9166,9256,9436],
  palm:[8564,8580,8656,9436],
  flight:[2679,2715,2716],
  again:[2692,2715,2716]
};
export const stops=[9166,9256,9436];
const hit=[1,2,3,4,5,6,7,8,9,10,11,12,13,18,22,42,84,85];
// Software captures fewer poses. Keep each packet within the regular
// one-second limit as well as sampling the last pose before black.
const turn=[1,6,12,13,18,22,42,84,85];
export function schedule(mode,options={}){
  assert(order.includes(mode),mode);
  const m=base(mode),marks=options.marks??marksByRoute[m];
  if(m==='probe')return {...rail(m),mode};
  if(m==='flight'||m==='again')return {...rail(m,{...options,marks}),mode};
  const settings=m==='sprint'?{back:true}:{speed:2,lead:m==='early'?466:468,retry:true,open:m==='palm'};
  const p=refuge(settings),caught=m==='early'||m==='sprint';
  p.chase=true;
  const v=record(p,m,marks,true,false,caught,options,inspect);
  const stock=recorded(m);
  eq([v.commands,v.rows,v.query,v.timeline,v.last],[stock.commands,stock.rows,stock.query,stock.timeline,stock.last]);
  if(caught){
    const ages=m==='sprint'?[6,22]:options.marks?turn:hit;
    return followCatch({...v,mode,catchDelay:0},ages,m==='early');
  }
  return isolateAt({...v,mode},m==='hide'?stops.filter(k=>marks.includes(k)):[]);
}
export const managed=m=>schedule(m,{eye:640,letters:true});
export function plans(){
  const a=sheets(),b=rails(),cases={};
  eq(sha(JSON.stringify(a)+'\n'),'a3762fed04fdeb7e000c792469e9ff3565725d9a15c3bb10f051e1e6fc21d322');
  eq(sha(JSON.stringify(b)+'\n'),'7304be553cb3ea11b44ecc43f66630af22ff3bd5eb3c7ae9c7cb9e228929bdda');
  for(const mode of order){
    const {query,eye,commands,code,program,marks,rows,last,caught,ages=[]}=managed(mode);
    const m=base(mode),old=(['flight','again','probe'].includes(m)?b:a).cases[m];
    eq([query,eye,commands,last,caught],[old.query,640,old.commands,old.last,old.caught]);
    eq([commands,program],[hash(rows),sha(code)]);
    const v=cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
    if(m!==mode)eq(v,cases[m]);
    if(m==='probe')eq(v,old);
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),list=Object.values(doc.cases);
  for(const [m,v] of Object.entries(doc.cases))console.log(m,v.query.seed,v.packets,v.last,v.marks.length,v.caught);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),list.length,list.reduce((s,v)=>s+v.marks.length,0));
}
