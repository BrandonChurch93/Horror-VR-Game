// R675. Two controller tapes from the same Night 1 title. The running
// and backing-away alternatives are both authored before the page opens.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {driver,init} from './valve-glance-live.mjs';
import {sample} from './relay-route.mjs';
import {recordEnding} from './daybreak-live.mjs';
import {plans as old,managed as hasp,schedule as prior,watchOffice} from './hasp-live.mjs';
import {cross,split,prefix,packets,dawn} from './effigy-route.mjs';

const eq=assert.deepStrictEqual;
const first=[36319,36379];
export const pictures={
  probe:[4384],
  dash:[...first,36394,36405,36406],
  veil:[...first,36380,36994,37080,37170,37200,37230,37350,37500,37760,37821,37852,
    37876,37877,37891,37951,37966,38085,38116,38146,38836,43185,dawn]
};
export const order=Object.keys(pictures);
export const tests=['dash:36379:36405:36406','veil:36379:37200:37877:38116:43185:43186'];
export const action={dash:{pace:'run'},veil:{light:true,wait:600}};
export function schedule(mode,options={}){
  assert(order.includes(mode));
  if(mode==='probe')return prior(mode,options);
  const keys=pictures[mode],last=keys.at(-1),marks=options.marks??keys;
  eq(marks,keys.filter(k=>marks.includes(k)));
  eq(marks.at(-1),last);
  const p=sample(cross(action[mode]),keys),prev=hasp('secure');
  eq([prev.last,prev.rows.length,prev.commands],[split,packets,prefix]);
  eq(p.timeline.slice(0,packets),prev.timeline);
  const out=watchOffice(recordEnding(p,mode,marks,options,last,prev.rows,0));
  eq(out.timeline.at(-2).k,last-1);
  return out;
}
export const managed=m=>schedule(m,{eye:640,letters:true});
export function confirm({dash,veil}){
  const prior=hasp('secure');
  for(const p of [dash,veil]){
    eq(p.rows.slice(0,packets),prior.rows);
    eq(p.timeline.slice(0,packets),prior.timeline);
    eq(p.rows.slice(packets,packets+12).map(r=>[r.n,r.right.axes[2]]),Array(12).fill([10,1]));
    eq(p.timeline[packets+11].k,36379);
    eq(p.extra.filter(r=>r.left.buttons[0]),[p.extra.at(-2)]);
    eq(p.extra.at(-2).n,0);
  }
  const common=dash.rows.slice(0,packets+12);
  eq(common,veil.rows.slice(0,common.length));
  const presses=(p,side,i)=>p.timeline.slice(packets).filter(t=>p.rows[t.i][side].buttons[i]).map(t=>t.k);
  eq(presses(dash,'left',3),[36380]);eq(presses(dash,'right',0),[]);
  eq(presses(veil,'left',3),[]);eq(presses(veil,'right',0),[36380,37951]);
  eq([veil.last,dash.last],[dawn,36406]);
  return {steps:36379,packets:common.length,hash:hash(common)};
}
export function plans(){
  const list={},cases={};
  for(const m of order){
    const p=list[m]=managed(m);
    const {query,eye,commands,code,program,marks,rows,last,caught,extra=[]}=p;
    eq(query,{mode:'live',tier:'quest',seed:12,sound:0,xrlight:'right'});
    eq([eye,commands,program],[640,hash([...rows,...extra]),sha(code)]);
    const ids=marks.map((k,i)=>k+(p.ages?.[i-marks.length+extra.length]??0));
    eq(new Set(ids).size,ids.length);
    cases[m]={query,eye,commands,code,program,marks,packets:rows.length+extra.length,last,caught};
  }
  confirm(list);return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(sha(JSON.stringify(old())+'\n'),'e8fa7eccb8d1a089199270d2b9c937a852af715ba905b7f45555049d7ca5015a');
  const doc=plans(),bytes=JSON.stringify(doc)+'\n';
  for(const spec of tests){
    const [m,...k]=spec.split(':'),p=managed(m),q=schedule(m,{eye:144,marks:k.map(Number)});
    eq(q.rows,p.rows);eq(q.timeline,p.timeline);
    console.log(m,p.rows.length,p.extra.length,p.marks.length,p.commands,p.program);
  }
  console.log('Programs',sha(bytes),Buffer.byteLength(bytes));
}
