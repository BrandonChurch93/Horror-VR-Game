// R657. From the first title, never from a restored guard. The short
// probe reads both eyes with the repaired tablet up. The other visits
// measure the Listener and the real sheet grip, after each live draw.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {init,driver,record} from './valve-glance-live.mjs';
import {inspect} from './lobby-chase-live.mjs';
import {followCatch} from './impact-live.mjs';
import {managed as original,plans as earlier} from './flood-live.mjs';
import {refuge,repaired} from './refuge-route.mjs';
const eq=assert.deepStrictEqual;
const quiet={speed:2,lead:468,retry:true};
const visits={
  probe:[{},[7637]],
  sprint:[{back:true},[7833,7857,7953,7998,8013,8025,8037,8042,8054,8066,8076,8081,8086],[6,22]],
  early:[{...quiet,lead:466},[8324,8460,8508,8563,8572,8578,8579,8581,8606,8611],[1,6,12,18,22,42,84,85]],
  hide:[quiet,[7833,7857,8325,8326,8403,8461,8509,8524,8539,8563,8564,8573,8578,8579,8580,
    8581,8611,8655,8656,8657,8674,8746,9031,9106,9121,9151,9166,9181,9211,9256,9436]],
  palm:[{...quiet,open:true},[8564,8578,8580,8581,8656,9151,9436]]
};
export const order=Object.keys(visits);
export function schedule(mode,options={}){
  assert(order.includes(mode));
  const [settings,frames,after]=visits[mode],marks=options.marks??frames,probe=mode==='probe';
  const p=refuge(settings);
  p.chase=!probe;
  eq(marks.at(-1),frames.at(-1));
  const visit=record(p,mode,marks,!probe,false,!!after,options,probe?undefined:inspect);
  eq(visit.timeline.at(-1).k,visit.last);
  if(!after)return visit;
  return followCatch({...visit,catchDelay:0},options.marks?mode==='early'?[6,22,82,85]:[22]:after);
}
export const managed=mode=>schedule(mode,{letters:true,eye:640});
export function plans(){
  eq(sha(JSON.stringify(earlier())+'\n'),'54816f976ee7d117648efd064385021a32d43935a3301d64b0e97c24e2391200');
  const prior=original('walk'),cases={};
  eq([prior.commands,prior.rows.length,prior.last],[repaired,335,7833]);
  for(const mode of order){
    const {query,eye,commands,code,program,marks,rows,last,caught,ages=[]}=managed(mode);
    eq([query,eye,commands,program],[prior.query,640,hash(rows),sha(code)]);
    if(mode==='probe')eq(rows,prior.rows.slice(0,rows.length));
    else eq(rows.slice(0,prior.rows.length),prior.rows);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  const safe=managed('hide'),open=structuredClone(safe.rows);
  const changed=[];
  for(const {i,k} of safe.timeline)if(k>=8580&&open[i].left.buttons[1]){
    open[i].left.buttons[1]=0;changed.push(k);
  }
  eq(changed,[8580,8581]);eq(managed('palm').rows,open);
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),all=Object.values(doc.cases);
  for(const [m,p] of Object.entries(doc.cases))console.log(m,p.packets,p.last,p.marks.length,p.caught,p.commands);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),order.length,all.reduce((n,p)=>n+p.marks.length,0));
}
