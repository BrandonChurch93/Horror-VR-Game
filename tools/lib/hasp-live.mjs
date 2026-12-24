// R674. Play from the title every time. Continue the walk recording
// literally; no substitution of a nearby pose, save or camera for a step.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz} from './listener-walk.mjs';
import {driver,init} from './valve-glance-live.mjs';
import {sample} from './relay-route.mjs';
import {witness} from './relay-office-live.mjs';
import {watchLever} from './fuse-live.mjs';
import {schedule as spill,plans as prior,managed as restored} from './spill-live.mjs';
import {cabinet,plans as previous} from './portico-live.mjs';
import {route,start,alarm,prefix} from './hasp-route.mjs';

const eq=assert.deepStrictEqual;
export const options={flight:{rush:true,exit:false},pull:{short:true},bolt:{pace:'run'},now:{},secure:{wait:600}};
export const contact={flight:21001,bolt:31906,now:35596};
export const pictures={
  probe:[4384],
  flight:[20902,20964,20994,21000,21001],
  pull:[21379,21511],
  bolt:[31755,31830,31875,31905,31906],
  now:[35535,35566,35595,35596],
  secure:[20805,21258,21345,21378,21379,21391,21511,31351,31412,32134,32135,32191,32737,
    34225,34873,35914,35986,36046,36091,36135,36136,36166,36213,36259]
};
export const order=Object.keys(pictures);
export const tests=['flight:20994:21001','pull:21379:21511','bolt:31875:31906',
  'now:35566:35595:35596','secure:21379:31412:32135:35986:36091:36136:36213:36259'];
const keys=a=>[...new Set(a)].sort((x,y)=>x-y);
function prepare(mode){
  const raw=route(options[mode]),cuts=pictures[mode].slice();
  // The release frames after X keep the live camera cadence independent
  // of the number of stopped comparisons. The catch interrupts the night,
  // not the last standing pose on the next controller packet.
  if(mode==='now'||mode==='secure'){
    const shift=options[mode].wait??0;
    for(const k of [35584,35585,35595,35596])cuts.push(k+shift);
  }
  const p=sample(raw,keys(cuts.filter(k=>k>start)));
  eq([p.timeline[804].k,hash(p.rows.slice(0,805))],[start,prefix]);
  return {...p,chase:false,lattice:false,watchRail:true,watchCase:true};
}
export function schedule(mode,opts={}){
  assert(order.includes(mode));
  if(mode==='probe')return spill(mode,opts);
  const p=prepare(mode),caught=Object.hasOwn(contact,mode);
  const marks=opts.marks??pictures[mode];
  eq(marks,pictures[mode].filter(k=>marks.includes(k)));
  eq(marks.at(-1),contact[mode]??(mode==='pull'?21511:p.last));
  const base=watchOffice(witness(p,mode,marks,caught,opts));
  // The Listener is the nearby threat on departure. At the case itself
  // measure the Statue, not the Listener left behind in Paintings.
  const repair=mode==='now'||mode==='secure',wait=options[mode].wait??0;
  const lo=repair?p.caseAt.ready-64:99999,hi=repair?p.caseAt.stop+31:99999;
  const out=cabinet(base,repair?0:2,[alarm+1,34320+wait,lo,hi]);
  eq(out.timeline.at(-1).k,out.last);
  return out;
}
// Same title and rule witnesses on the fourth leg. The read-only
// actor snapshot is taken at each rule update, not at picture time.
export function watchOffice(recording){
  const base=watchLever(recording);
  eq(base.query.seed,12);
  let code=base.code;
  const once=(s,t)=>{eq(code.split(s).length,2,s);code=code.replace(s,()=>t);};
  once('first.seed===666','first.seed===12');
  once('sound:n.sounds,hidden:',`guardNode:n.P.node,open:n.hideOpen[19],gap:n.hideOpen[6],locker:n.hideOpen[21],
      cast:n.C.map(o=>({id:o.id,awake:o.awake,mode:o.mode,at:n.posOf(o),
        node:o.node,sees:o.sees,knows:o.knowsHide,heard:o.heardAt,heardHide:o.heardHide,
        path:o.dP,direct:o.eP})),sound:n.sounds,hidden:`);
  return {...base,code,program:sha(code)};
}
export const managed=m=>schedule(m,{eye:640,letters:true});

export function confirm(list){
  const original=restored('walk'),{flight,pull,bolt,now,secure}=list;
  for(const p of [flight,pull,bolt,now,secure]){
    eq(p.rows.slice(0,805),original.rows);
    eq(p.timeline.slice(0,805),original.timeline);
    eq(p.rows[805].left.buttons[4],1);
    eq(p.rows[806].left.buttons[4],0);
    eq(p.rows[807].left.buttons[3],+(p===flight));
  }
  const reach=p=>p.timeline.find(t=>t.k===21379).i;
  eq(pull.rows.slice(0,reach(pull)),now.rows.slice(0,reach(now)));
  const at=(p,k)=>p.timeline.find(t=>t.k===k).i;
  const end=at(now,31473)+1;
  eq(bolt.rows.slice(0,end),now.rows.slice(0,end));
  eq(secure.rows.slice(0,end),now.rows.slice(0,end));
  const wait=secure.rows.slice(end,end+10);
  for(const r of wait)eq(r,{...now.rows[end-1],n:hz});
  // Compare all input bits from reaching for the inside grip to the
  // early death, not just the chosen positions or the time at the key.
  const a=now.rows.slice(end),b=secure.rows.slice(end+wait.length,end+wait.length+a.length);
  eq(a,b);
  return {common:hash(original.rows),until:hash(now.rows.slice(0,end)),wait:wait.length*hz,
    identical:a.length,after:hash(a)};
}
export function plans(){
  const list={},cases={};
  for(const m of order){
    const p=list[m]=managed(m);
    const {query,eye,commands,code,program,marks,rows,last,caught,ages=[]}=p;
    eq(query,{mode:'live',tier:'quest',seed:12,sound:0,xrlight:'right'});
    eq([eye,commands,program],[640,hash(rows),sha(code)]);
    cases[m]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  confirm(list);return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(sha(JSON.stringify(prior())+'\n'),'8483a20ef8a88ece7f3eaf39c33db6d3d04a5bdd6740819c592cc4eddc1c6615');
  const old=sha(JSON.stringify(previous())+'\n');
  eq(old,'a5e522d9a63da49bfb8b6d117b8b514787a2f64e8c0969190acb19cadd435a6f');
  console.log('Earlier case',old);
  const doc=plans(),cases=Object.values(doc.cases);
  for(const m of order){
    const p=doc.cases[m];console.log(m,p.packets,p.last,p.marks.length,p.commands);
  }
  for(const spec of tests){
    const [m,...s]=spec.split(':');eq(schedule(m,{marks:s.map(Number)}).rows,managed(m).rows);
  }
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),cases.length,
    cases.reduce((n,p)=>n+p.marks.length,0),cases.reduce((n,p)=>n+p.packets,0));
}
