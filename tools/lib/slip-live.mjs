// R654. Every visit starts at the title. Two overlapping reads keep
// the size of a single browser result bounded. The "escape" visit
// itself still plays the whole sequence without a break or a splice.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,per} from './listener-walk.mjs';
import {record,init,driver} from './valve-glance-live.mjs';
import {inspect} from './lobby-chase-live.mjs';
import {schedule as old} from './coat-live.mjs';
import {plans as prior} from './impact-live.mjs';
import {slip} from './slip-route.mjs';
const eq=assert.deepStrictEqual;
const visits={
  sweep:[{},[2640,2665,2679,2715,2716,2761,2775,2781,2784,2787,2790,2791,2796,2800,2805,2810,2815,2820,2835,2880,2940,3000,3030,3045,3060,3075,3090,3105,3120]],
  escape:[{},[2640,2679,2791,2805,3045,3105,3210,3390,3660,3723,3734,3735,3781,3799,3811,3829,3949,3994,4006,4020,4035,4609]],
  hurry:[{leave:3675},[2640,2791,3045,3719,3720,3784,3796,3934,3979,3987,3991,3994,4005,4020,4021],4021],
  search:[{leave:3060},[2640,3060,3105,3151,3169,3181],3181],
  palm:[{open:true},[2640,3734,3735,3781,4609]],
  avoid:[{early:150,leave:3840},[2490,2529,2910,3735,4609]],
  lower:[{lower:.08},[2640,2791,2805,2820,3000,3045,3105,4609]]
};
export const order=['probe','flight',...Object.keys(visits)];
export function schedule(mode,options={}){
  assert(order.includes(mode),mode);
  if(mode==='probe')return old(mode);
  if(mode==='flight')return old(mode,{...options,marks:options.marks??[2640,2679,2715,2716]});
  const [settings,defaults,hit]=visits[mode],p=slip(settings),marks=options.marks??defaults;
  const limit=marks.at(-1),caught=limit===hit;
  assert(!hit||limit<=hit);
  // End the request exactly at contact even if it falls within
  // a longer hold. Never pass a later catch age off as first contact.
  if(caught){
    const q=p.timeline.find(a=>a.k>=hit);
    assert(q&&q.k-hit<p.rows[q.i].n);
    p.rows[q.i].n-=q.k-hit;
    q.k=hit;
  }
  const plan=record(p,mode,marks,true,false,caught,options,inspect);
  eq(plan.timeline.at(-1).k,limit);
  return {...plan,catchDelay:caught?0:null};
}
export const managed=m=>schedule(m,{eye:640,letters:true});
export function plans(){
  const before=prior(),cases={};
  eq(sha(JSON.stringify(before)+'\n'),'7304be553cb3ea11b44ecc43f66630af22ff3bd5eb3c7ae9c7cb9e228929bdda');
  const safe=managed('escape'),rush=managed('hurry'),sweep=managed('sweep');
  eq(sweep.rows,safe.rows.slice(0,sweep.rows.length));
  const idx=safe.timeline.find(t=>t.label==='wait').i,cut=structuredClone(safe.rows.slice(0,rush.rows.length));
  cut[idx].n-=per;eq(cut,rush.rows,'only a single rules interval less in cover');
  for(const mode of order){
    const {query,eye,commands,code,program,marks,rows,last,caught}=managed(mode);
    eq([query.mode,query.tier,query.sound,query.seed,eye,commands,program],
       ['live','quest',0,mode==='probe'?666:1180,640,hash(rows),sha(code)]);
    const v=cases[mode]={query,eye,commands,code,program,marks,packets:rows.length,last,caught};
    if(mode==='probe')eq(v,before.cases.probe);
    if(mode==='flight')eq(commands,before.cases.flight.commands);
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),a=Object.values(doc.cases);
  for(const [m,q] of Object.entries(doc.cases))console.log(m,q.query.seed,q.packets,q.last,q.marks.length,q.caught,q.commands);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),order.length,a.reduce((n,p)=>n+p.marks.length,0));
}
