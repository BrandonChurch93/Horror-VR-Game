// R663. Identical controller packets for each pair. The short ending
// schedules only thin the observations, not one step of the night.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {init,driver} from './valve-glance-live.mjs';
import {schedule as play} from './daybreak-live.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const names=['run','near','bull'],ends={run:41476,near:42961,bull:43186};
export const old=m=>'old'+m[0].toUpperCase()+m.slice(1);
export const base=m=>m.startsWith('old')?m[3].toLowerCase()+m.slice(4):m;
export const order=['probe',...names.flatMap(m=>[old(m),m])];
const marks=m=>[41073,41103,41149,ends[m]-1,ends[m]];
export const software=['bull:'+marks('bull').join(':')];

export function schedule(mode,opts={}){
  assert(order.includes(mode));
  const m=base(mode);
  if(m==='probe')return play(m,opts);
  const chosen=marks(m);
  if(opts.marks)eq(opts.marks,chosen);
  const p=play(m,{...opts,marks:chosen});
  let code=p.code;
  function once(a,b){
    eq(code.split(a).length,2,a);
    code=code.replace(a,()=>b);
  }
  // Capture the first legible title in the dawn pair, at the same time
  // as the existing 60-step input. Asking for the two readbacks together
  // does not advance the game, refresh its display or turn the head.
  if(m==='bull'){
    once("live&&X.picture('image/png'),live&&X.probe()",
      "(live||i===1)&&X.picture('image/png'),(live||i===1)&&X.probe()");
    once('log.push(r);',`if(i===1){
      for(const v of [f.state,p.state])check(v.phase==='title'&&v.views===2&&v.step===r.clock&&
        v.counts.pictures===r.count&&v.counts.titleSteps===60,'shifted initial title');
      check(r.draws.canvas>0&&!r.draws.skipped&&!r.draws.omit&&!r.draws.error,'no first title');
      r.cover={frame:r.count,gl:p.eyes,url:f.url};
    }
    log.push(r);`);
  }
  // Geometry only. Never use the canvas dimensions as letter heights.
  once('if(i===null)r.i=log.length;',`if(i===null)r.i=log.length;
    if(t.phase==='title'||t.words.screen==='words'){
      const list=[...window.__motionScenes].map(s=>s.getObjectByName('xr words screen')).filter(Boolean);
      check(list.length===1&&list[0].visible,'missing screen');
      const b=list[0],d=b.geometry.parameters;
      r.face={matrix:b.matrixWorld.toArray(),size:[d.width,d.height]};
    }`);
  new Function('return '+code);
  eq(p.last,ends[m]);eq(p.commands,hash([...p.rows,...p.extra]));
  return {...p,mode,code,program:sha(code)};
}
export const managed=m=>schedule(m,{eye:640,letters:true});
export function plans(){
  const cases={};
  for(const m of order){
    const p=managed(m),{query,eye,commands,code,program,marks,rows,last,caught,extra=[]}=p;
    eq([query.seed,eye,commands,program],[1180,640,hash([...rows,...extra]),sha(code)]);
    cases[m]={query,eye,commands,code,program,marks,packets:rows.length+extra.length,last,caught};
    if(names.includes(m))eq(cases[m],cases[old(m)]);
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),all=Object.values(doc.cases);
  for(const [m,p] of Object.entries(doc.cases))console.log(m,p.last,p.packets,p.marks.length,p.commands);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),all.length,all.reduce((n,p)=>n+p.marks.length,0));
}
