// R660. Identical recordings on two builds. The short bursts sample the
// moving slab between button edges, separately from the uncut replay.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {init,driver,earlier} from './valve-glance-live.mjs';
import {plans as prior,schedule as office,witness,order as controls} from './relay-office-live.mjs';
import {sample,relay,first} from './relay-route.mjs';
import {cover} from './relay-cover.mjs';
const eq=assert.deepStrictEqual;
export const pairs=['restart','motion'];
export const base=m=>pairs.find(x=>earlier(x)===m)??m;
export const order=['probe','oldRestart','restart','motion','oldMotion','short','locker',
  ...controls.filter(k=>k!=='probe'&&k!=='restart')];
const sweep=[17760,17761,17762,17764,17767,17770,17776,17821,17822,17823,17825,17828,17834,17837,17838,17882];
const latch=[21722,21842,22094,22211,22242,22260,22266,22278,22279,22282,22291,22321,22411];
const shots={
  motion:sweep,
  short:[...latch,26551,26611,26655,26656],
  locker:[...latch,26611,26835,26836,26911,30601,31021,32160,32161,32221,32282]
};
export const uncut='3f3ba44fcffb6576cbcd2cc3bb4843828473cc8d71e7847df91522baa45a1e69';
export function schedule(mode,opts={}){
  assert(order.includes(mode),mode);
  const m=base(mode);
  let visit;
  if(controls.includes(m))visit=office(m,opts);
  else {
    const p=m==='motion'?relay({clear:60}):cover(m);
    eq([hash(p.rows.slice(0,404)),hash(p.rows.slice(0,721)),p.timeline[720].k],[first,uncut,21722]);
    const cuts=shots[m].filter(k=>!p.timeline.some(t=>t.k===k));
    const clip=sample(p,cuts);clip.chase=false;
    visit=witness(clip,m,opts.marks??shots[m],m==='short',opts);
  }
  if(visit.chase||m==='probe')return visit;
  // Add readouts, not gameplay hooks. In H4 compare the actual exit
  // handle with and without the tablet. In H22 isolate the Statue.
  let code=visit.code;
  function once(a,b){eq(code.split(a).length,2,a);code=code.replace(a,()=>b);}
  // Measure the approach from both sides of the door, including the
  // contact and the separate lunge clock. Do not move the looking pose.
  once('head:rail?null:X.headIn(2,eye,eye)?.map(ranges)??null,',
       'head:step>21722&&!draw.drawn?X.headIn(0,eye,eye).map(ranges):null,');
  once("if(t.phase==='night'){\n      const list=['held'];",
       "if(t.phase==='night'||step>21722){\n      const list=['held'];");
  once('drawn:tablet.visible,card:',`drawn:tablet.visible,
    stack:tablet.children.filter(m=>m.isMesh).map(m=>[m.renderOrder,m.material.transparent,m.material.blending]),
    card:`);
  once("list.push('again');",`
    if(r.game.phase==='hidden'&&r.game.hidden===3&&draw.drawn)list.push('noHandle','emptyHandle');
    if(step>21722&&!draw.drawn)list.push('statue');
    list.push('again');`);
  once('counter.begin(false);',`
    if(mode==='noHandle'||mode==='emptyHandle'){
      const edge=find('way edge inside');
      check(edge.visible&&edge.renderOrder===998,'missing edge');
      mask(edge,undo);
      if(mode==='emptyHandle')mask(tablet,undo);
    }
    if(mode==='statue'){
      const count=X.leaveOut(0,true);
      undo.push(()=>check(X.leaveOut(0,false)===count,'restore statue'));
      check(count>0,'absent statue');
    }
    counter.begin(false);`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  return {...visit,mode,code,program:sha(code),glass:true};
}
export const managed=m=>schedule(m,{eye:640,letters:true});
export function plans(){
  const previous=prior(),cases={};
  eq(sha(JSON.stringify(previous)+'\n'),'b00cff88ac8625384e4681e58cacad042c3e5b5b4325846adef2f5854a994df8');
  for(const m of order){
    const p=managed(m);
    const {query,eye,commands,code,program,marks,rows,last,caught,ages=[]}=p;
    eq([query,commands,program,eye],[previous.cases.probe.query,hash(rows),sha(code),640]);
    if(m==='probe')eq([rows.length,last,commands],[319,7637,previous.cases.probe.commands]);
    else eq([hash(rows.slice(0,404)),p.timeline[403].k],[first,9436]);
    if(['oldRestart','restart','short','locker'].includes(m))eq(hash(rows.slice(0,721)),uncut);
    cases[m]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
    if(controls.includes(m)){
      const {code:_,program:__,...before}=previous.cases[m],{code:___,program:____,...now}=cases[m];
      eq(now,before);
    }
  }
  for(const m of pairs)eq(cases[m],cases[earlier(m)]);
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),cases=Object.entries(doc.cases);
  for(const [m,p] of cases)console.log(m,p.packets,p.last,p.marks.length,p.caught,p.commands);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),cases.length,cases.reduce((n,[,p])=>n+p.marks.length,0));
}
