// R651. The same predeclared inputs on both room packages. Neither
// seed selection nor a single controller packet depends on page state.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {record,init,driver,earlier} from './valve-glance-live.mjs';
import {inspect} from './lobby-chase-live.mjs';
import {managed as stride,plans as R650} from './rail-stride-live.mjs';
import {route} from './coat-route.mjs';
const eq=assert.deepStrictEqual;
export const controls=['probe','warn','edgeRight'];
export const matrix=['patrol','reverse','near','nearReverse','right','rightReverse','rightNear','rightNearReverse'];
const visits={
  flight:[{look:true},['rail','reach3','close','draw199','draw205','lift2','turnBack1','t2715','t2716']],
  gap:[{look:true,target:'gap',sign:-1},['close','draw205','t2716']],
  again:[{hand:'right',stand:'near',attempt:'retry'},['close','recover3','fresh','draw205','t2716']],
  miss:[{attempt:'miss'},['close','recover3','draw205','t2716']],
  short:[{attempt:'short',look:true},['draw199','release','turnBack1','t2715','t2716']],
  late:[{delay:30},['close','draw205','lift2']],
  lunge:[{look:true},['t2716']],
  empty:[{seed:666},['close','draw205','t2701']],
  easyLeft:[{seed:621,stand:'near',inside:true},['reach5','close','draw205','t2910']],
  easyRight:[{seed:621,stand:'near',inside:true,hand:'right'},['close','draw205','t2910']],
  rightGap:[{seed:621,hand:'right',stand:'near',target:'gap'},['close','draw205','t2910']]
};
for(const name of matrix){
  const hand=/right/i.test(name)?'right':'left',stand=/near/i.test(name)?'near':'entry',sign=/reverse/i.test(name)?-1:1;
  const marks=name==='patrol'?['close','draw205','t2761','t2910','t3540']:
    name==='rightNear'?['close','draw100','draw205','t2910']:['draw205','t2910'];
  visits[name]=[{seed:621,hand,stand,sign},marks];
}
export const pairs=['flight','gap','again','empty','rightGap','patrol'];
export const order=[...controls,...Object.keys(visits),...pairs.map(earlier)];
export const base=m=>pairs.find(x=>earlier(x)===m)??m;
export function schedule(mode,options={}){
  assert(order.includes(mode),mode);
  if(controls.includes(mode)){eq(options,{});return stride(mode);}
  const key=base(mode),[settings,names]=visits[key];
  const p=route(settings),marks=options.marks??names.map(t=>p.labels[t]);
  assert(marks.length&&marks.every(Number.isInteger),mode+' '+names);
  const hit=p.query.seed===621?null:p.query.seed===666?2701:2716;
  const caught=marks.at(-1)===hit,extra=key==='lunge'?22:0;
  if(caught&&extra){
    // Continue holding the last packet. The game alone decides when
    // contact happens and spends the remainder on the lunge.
    const t=p.timeline.find(t=>t.k===hit);assert(t);p.timeline.length=p.rows.length=t.i+1;
    t.k+=extra;p.rows[t.i].n+=extra;
  }
  const plan=record(p,mode,marks,true,false,caught,options,inspect);
  eq(plan.timeline.at(-1).k,plan.last+extra,mode);
  return {...plan,catchDelay:caught?extra:null};
}
export const managed=m=>controls.includes(m)?stride(m):schedule(m,{eye:640,letters:true});
export function plans(){
  const old=R650(),cases={};
  eq(sha(JSON.stringify(old)+'\n'),'5a1ddcb5ff89988cd67adadefdb16baf4854c45b8bbc89e0f35c429a9e766305');
  for(const m of order){
    const {query,eye,commands,code,program,marks,rows,last,caught}=managed(m);
    eq([query.mode,query.tier,query.sound,commands,program],['live','quest',0,hash(rows),sha(code)]);
    const a=cases[m]={query,eye,commands,code,program,marks,packets:rows.length,last,caught};
    if(controls.includes(m))eq(a,old.cases[m]);
    if(base(m)!==m)eq(a,cases[base(m)]);
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans();
  for(const [k,v] of Object.entries(doc.cases))console.log(k,v.query.seed,v.packets,v.last,v.marks.join(','),v.caught);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),order.length);
}
