// R658. Exercise the installed cutoff logic, not a retyped approximation.
// These inputs are isolated unit tests. They never enter either game replay.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {XR as numbers} from '../../src/xr/numbers.js';
import {rules,hz,map,hash} from './listener-walk.mjs';
import {delivery} from './shroud-id.mjs';
const eq=assert.deepStrictEqual;
const limit=numbers.dark.cut;
const ticks=limit*hz;
const near=(a,b)=>assert(Math.abs(a-b)<1e-11,a+' vs '+b);
eq([ticks,hz,map.hides[20].code,rules.stage.hide.turn,numbers.hide.turn],[18,60,'H21',true,true]);
function load(id,blob){
  const file='out/work/trial'+id+'/src/xr/index.js',src=read(file,'utf8');
  eq(createHash('sha1').update('blob '+Buffer.byteLength(src)+'\0').update(src).digest('hex'),blob);
  const part=(a,b)=>{
    const start=src.indexOf(a),end=src.indexOf(b,start);
    assert(start>=0&&end>start,a);return src.slice(start,end);
  };
  const init=part('  let placed =','  const source = makeSource(');
  const logic=part('      const hiding = ph','      const r = body.rig(clock.alpha)');
  const cover=part('      const black = Math.max(b.dark','      if (lifted)');
  // Both turn switches, the aim and any instant cut are observed separately.
  return new Function('hides','length',`
    "use strict";
    const n={cuts:0},hide={lookOut:s=>s.code};
    ${init}
    return ({code='H4',who='listener',phase='entering',ph='night',dt=1/60,lift=0,seat=0,
            turn=true,global=true,dark=0,full=0,other=false})=>{
      const G={caught:()=>who?{who}:null};
      const b={lift,seat,dark},w={black:full},turns=[];
      const body={state:b,face:x=>turns.push(x)};
      const gb={state:{phase,hidden:hides.findIndex(q=>q.code===code)},hides};
      const XR={hide:{turn},dark:{cut:length}},live={stage:{hide:{turn:global}}};
      if(other)cutNow();
      ${logic}
      ${cover}
      return {cut,black,turns,cuts:n.cuts};
    };`)(map.hides,limit);
}
export function matrix(){
  const old=()=>load(500,'b298efe8d8ddf386e08e7133d715f6b8ee2da801');
  const current=()=>load(505,delivery.blobs[0]);
  const log=[];let samples=0,changed=0;
  function test(name,steps){
    const a=old(),b=current(),values=[];
    for(const [q,expect=null,turns=[]] of steps){
      const prev=a(q),now=b(q);samples++;
      eq(now.turns,turns,name);eq(now.turns,prev.turns,name);eq(now.cuts,prev.cuts,name);
      if(expect===null)eq(now,prev,name);
      else{
        near(now.cut,expect);assert(now.cut<=prev.cut);
        if(prev.cut-now.cut>1e-11)changed++;
      }
      if(q.ph!=='caught'||q.code&&q.code!=='H4'||q.who!==undefined&&q.who!=='listener'||q.phase&&q.phase!=='entering')eq(now,prev,name);
      near(now.black,Math.max(q.dark??0,q.full??0,expect??prev.cut));
      values.push([q,prev,now]);
    }
    log.push([name,hash(values)]);
  }
  for(const {code} of map.hides){
    for(const turn of [true,false])for(const global of [true,false]){
      const at={code,turn,global},look=turn&&global?[code]:[];
      test('ordinary '+code+' '+turn+' '+global,[
        [{...at,phase:'free'}],[at],[at],[{...at,phase:'hidden'},null,look],
        [{...at,phase:'hidden'}],[{...at,phase:'exiting'}],[{...at,phase:'free'}],
        [{...at,phase:'free',dt:limit}],[{...at,phase:'hidden'},null,look]
      ]);
    }
    for(const phase of ['entering','exiting','hidden']){
      const q={code,phase},hit={...q,ph:'caught'},clear=code==='H4'&&phase==='entering';
      test('interrupted '+code+' '+phase,[[q,null,phase==='hidden'?[code]:[]],
        [hit,clear?0:null],[{...hit,dt:0},clear?0:null],[{...hit,dt:limit}],[{...hit,full:1}]]);
    }
  }
  for(const key of ['lift','seat','other','anotherHide','exit','rail','both'])for(let age=0;age<=ticks+2;age++){
    const raised=['lift','both'].includes(key)?.23:0,seated=['seat','both'].includes(key)?.32:0;
    const protect={lift:raised,seat:seated,other:key==='other'};
    if(key==='rail')protect.code='H21';
    if(key==='anotherHide')protect.code='H15';
    if(key==='exit')protect.phase='exiting';
    const repeat={lift:raised,seat:seated},hit={...repeat,ph:'caught'};
    if(!age&&['exit','rail','anotherHide'].includes(key))continue;
    const steps=[[{}]];
    if(age)steps.push([protect]);
    for(let j=1;j<age;j++)steps.push([repeat]);
    // A generic cutNow() runs before this picture's fade update; height,
    // seat, exit and other-spot protection run in the update itself.
    const elapsed=age+Number(key==='other');
    steps.push([age?hit:{...hit,...protect},Math.max(0,1-elapsed/ticks)]);
    for(let i=1;i<=ticks+1;i++)steps.push([hit,Math.max(0,1-(elapsed+i)/ticks)]);
    test('safety '+key+' '+age,steps);
  }
  for(const dark of [0,.2,.72,1])for(const full of [0,.6,1])for(const dt of [0,1/120,1/90,1/72,1/hz,.15,.3,.5]){
    const hit={ph:'caught',dark,full,dt};
    test('coverage '+[dark,full,dt],[[{}],[hit,0],[{...hit,dt:0},0],[{...hit,seat:.4},1],
      [{...hit,seat:.4},Math.max(0,1-dt/limit)]]);
  }
  // The rail correction remains independent of which creature caught the guard.
  for(const who of ['statue','lamp',null,'listener']){
    for(const code of ['H4','H21']){
      const hit={code,who,ph:'caught'},clear=code==='H21'||who==='listener';
      test('by '+who+' at '+code,[[{code}],[hit,clear?0:null],[{...hit,dt:0},clear?0:null],[{...hit,full:1},clear?0:null]]);
    }
    // Even a prior H4 entry remains protected during a new H21 catch.
    test('reverse safety '+who,[[{code:'H4'}],[{code:'H21'}],[{code:'H21',who,ph:'caught'},1-2/ticks]]);
  }
  assert(changed>0);
  console.log('Cut checks',log.length,'traces',samples,'samples',changed,'changed',hash(log));
  return log;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)matrix();
