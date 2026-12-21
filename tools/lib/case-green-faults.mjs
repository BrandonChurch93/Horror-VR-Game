// R505. Test the new comparisons with deliberately wrong COPIES. In
// particular a valid old instruction is no longer valid for the key.
// node tools/lib/case-green-faults.mjs SNEAK OLD_E OLD_F NEW_E NEW_F
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {pick} from './egress-read.mjs';
import {hash,sha} from './listener-walk.mjs';
import {motion,difference,compareGame,tabletWindows} from './case-green-read.mjs';
import {keyWords,verify} from './case-finish-check.mjs';
import {network,clocks} from './case-finish-read.mjs';
import {samples,footer} from './case-finish-signal.mjs';
import {opposed} from './case-finish-pair.mjs';
import {target} from './case-green-live.mjs';

const eq=assert.deepEqual;
function refuse(list,name,o,key,bad,test){
  assert(Object.hasOwn(o,key),name);const saved=o[key];assert.notDeepEqual(saved,bad,name);
  try{
    o[key]=bad;assert.throws(test,{code:'ERR_ASSERTION'},name);list.push(name);
  }finally{o[key]=saved;}
}
const digest=run=>[hash(run.v),hash(run.pixels.map(sha))];
export function probe(a,b){
  const fingerprint=()=>[a,b].map(x=>x.runs.map(digest)),before=fingerprint(),cases=[];
  for(const [i,r] of b.runs.entries()){
    const old=a.runs[i],v=structuredClone(r.v),denied=[],pixels=r.pixels.map(q=>Buffer.from(q));
    const next={...r,v,pixels},last=r.result.charge.final;
    const t=k=>pick(v,k),q=t(7111),done=t(last);
    const change=(...args)=>refuse(denied,...args);
    const play=()=>motion(old.v,v),board=()=>verify(v,true),check=()=>clocks(v,r.p);
    const headers=()=>network(v,r.p,target);
    const frame=()=>difference(old,next),light=()=>samples(next);
    const lower=t(7204),windows=()=>tabletWindows(v);
    headers();play();board();check();frame();light();windows();
    change('original script',v,'script',old.v.script,headers);
    change('wrong build',v.summary,'game',old.v.summary.game,headers);
    change('bad return',v.requests.at(-1),'status',404,headers);
    change('time slip',q.game,'steps',q.game.steps-1,check);
    change('mask mistaken for display',v.shots[0].frames[0],'mask',true,check);
    change('missed first letter',q,'lines',[q.prompt.slice(1)],play);
    change('old prompt on shut case',q,'prompt',pick(old.v,7111).prompt,board);
    change('early instruction',t(7020),'prompt',keyWords+' (1.8 s)',play);
    change('late instruction',t(7023),'prompt',pick(old.v,7023).prompt,play);
    change('stale instruction',done,'prompt',q.prompt,board);
    change('inconsistent countdown',q.game,'prompt',keyWords+' (0.0 s)',play);
    // All three copies of the string agree, yet 2.75 of 3 s is paid.
    // A cross-check of the text alone must not be able to pass this case.
    const short=keyWords+' (0.2 s)';
    change('consistent but wrong time',v.log,q.i,
      {...q,prompt:short,game:{...q.game,prompt:short},lines:[short]},play);
    change('missing instruction',q,'prompt',null,play);
    change('off right edge',q.inside[1],'whole',false,play);
    change('moved board',q.board,'x',q.board.x+.01,play);
    change('moved glove',q.grip,0,q.grip[0]+.01,play);
    change('opposite trigger',q.controls.right.buttons,0,1,play);
    change('false green',q.signal.lens,'colour','#30d060',board);
    change('late red',done.signal.tell,'colour','#ff2a1a',board);
    change('extra charge',q.faults[0],'worked',3,board);
    change('missed tablet',t(7173).controls.left.buttons,4,0,board);
    change('different camera',t(7203).words,'camera',2,board);
    change('retained list after close',lower,'words',t(7203).words,windows);
    change('slab gone on close',lower,'tablet',false,windows);
    change('right corner out on close',lower.eyes[1],'worst',1.01,windows);
    const end=v.beats.find(b=>b.step===last-1),hunt=v.beats.find(b=>b.events.some(e=>e.type==='hunt'));
    change('silent finish',end,'sounds',end.sounds.filter(s=>s.what!=='fault fixed'),board);
    change('no hunt',hunt,'events',hunt.events.filter(e=>e.type!=='hunt'),play);
    if(!i){
      change('still grip counts',t(7306).job,'use',true,board);
      change('no task on tablet',t(7203).words,'jobs',[],board);
    }
    const s=v.shots.findIndex(x=>x.step===last);
    for(let e=0;e<2;e++){
      const gl=v.displays[q.i].eyes[e];
      change('unchanged eye '+e,gl,'hash',old.v.displays[q.i].eyes[e].hash,play);
      change('damaged after lock '+e,pixels[s],960*e,255-pixels[s][960*e],frame);
      const {x,y}=samples(next).rows[s].probes[e];
      change('green missing '+e,pixels[s],3*(640*y+320*e+x)+1,0,light);
    }
    eq(digest(next),digest(r));cases.push({mode:v.mode,denied});
  }
  const [x,y]=b.runs,copy={...x,v:structuredClone(x.v)},denied=[];
  const same=()=>opposed(copy.v,y.v),strip=()=>footer(copy,y);same();strip();
  refuse(denied,'wrong tablet pose',pick(copy.v,7203),'head',null,strip);
  refuse(denied,'one extra squeeze',pick(copy.v,7141).controls.left.buttons,1,1,same);
  refuse(denied,'later fall back',copy.v.log[1],'gloves','blocks',same);
  eq(fingerprint(),before);cases.push({mode:'pair',denied});
  return {count:cases.reduce((sum,x)=>sum+x.denied.length,0),cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const paths=process.argv.slice(2);eq(paths.length,5);
  const {a,b}=await compareGame(...paths);console.log('Controls',JSON.stringify(probe(a,b)));
}
