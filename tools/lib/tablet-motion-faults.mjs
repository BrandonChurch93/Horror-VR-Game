// R506. Negative controls on copies. Each mutation must fail a check
// that passed before it, never just fail to open data or start a page.
// node tools/lib/tablet-motion-faults.mjs R505_EARLY EARLY LEFT RIGHT RAIL
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {sha,hash} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {readCase,assets,timeline} from './tablet-motion-read.mjs';
import {readControl,common,wheel,refusal} from './tablet-motion-control.mjs';
import {shot,feeds} from './tablet-motion-pixels.mjs';

const eq=assert.deepEqual;
const digest=(v,p)=>[hash(v),hash(p.map(row=>row.map(b=>sha(b))))];
export function challenge(run){
  const v=structuredClone(run.v),{mode,eye:n}=v;
  const pixels=run.pixels.map(row=>row.slice()),before=digest(run.v,run.pixels),denied=[];
  const named=id=>v.log.find(r=>r.label===id);
  function fail(what,o,key,bad,test){
    assert(Object.hasOwn(o,key),what);const good=o[key];assert.notDeepEqual(good,bad,what);
    try{o[key]=bad;assert.throws(test,{code:'ERR_ASSERTION'},what);denied.push(what);}
    finally{o[key]=good;}
  }
  const early=mode==='early',rail=mode==='rail',key=early?7203:rail?'lower-away':'inspect';
  const i=v.shots.findIndex(s=>early?s.step===key:s.label===key);assert(i>=0);
  const s=v.shots[i],r=v.log[s.index],frames=s.frames,p=pixels[i];
  const single=()=>shot(v,pixels,i),camera=()=>feeds(v,[]),network=()=>assets(v);
  network();camera();single();
  fail('wrong game',v.summary,'game','0'.repeat(40),network);
  fail('failed resource',v.requests.at(-1),'status',404,network);
  fail('wrong camera direction',v.cams[0].view,0,v.cams[0].view[0]+.01,camera);
  fail('tablet inside its own feed',v.cams[0],'calls',[['strip',-1]],camera);
  fail('dropped camera refresh',v.cams,0,{...v.cams[0],step:v.cams[1].step},camera);
  fail('wrong frame',frames[1],'frame',frames[1].frame-1,single);
  fail('stale exposure',frames[0].draw,'camera',frames[0].draw.camera-1,single);
  fail('redraw in place of live',frames[0].draw,'mode','held',single);
  fail('unreported change of pose',frames[1].draw.eyes[1].view,12,5,single);
  fail('one changed word',frames[0].draw.prompt,0,'Other instruction',single);
  fail('missing list on face',frames[0].draw,'strip',[],single);
  fail('shifted right corner',r.eyes[1],'worst',r.eyes[1].worst+.05,single);
  fail('missing last eye',frames[0].draw.eyes,1,frames[0].draw.eyes[0],single);
  fail('missing last frame',s,'frames',frames.slice(0,-1),single);
  // Swap a single half of the restored image with the action-omitted
  // half and update that image's own hashes. It must still be rejected.
  for(let e=0;e<2;e++){
    const last=frames.length-1,f=frames[last],b=Buffer.from(p[last]),half=n*3;
    for(let y=0;y<n;y++){
      const k=half*(2*y+e);p[2].copy(b,k,k,k+half);
    }
    assert(!b.equals(p[last]));const good=p[last];
    const fake={...f,image:{...f.image,rgb:sha(b)},gl:[gl(b,n,0),gl(b,n,1)]};
    try{p[last]=b;fail('one unrestored eye '+e,frames,last,fake,single);}
    finally{p[last]=good;}
  }
  if(!rail){
    fail('clock lost',frames[3].draw,'mode','action',single);
    fail('timer changed in just one control',frames[2].draw.paint.parts.at(-1),'text','(0.0 s)',single);
    const noTime=frames.map((f,j)=>j!==2&&j!==3?f:
      {...f,draw:{...f.draw,paint:{...f.draw.paint,parts:f.draw.paint.parts.slice(0,-1)}}});
    fail('timer removed in both controls',s,'frames',noTime,single);
  }
  if(early){
    const path=()=>timeline(v,run.control.v,run.p);
    path();
    fail('extra wrist credit',r.faults[0],'worked',3,path);
    fail('lost lift button',v.log.find(t=>t.game.steps===7173).controls.left.buttons,4,0,path);
    const hunt=v.beats.find(e=>e.events.some(a=>a.type==='hunt'));
    fail('changed chase',hunt,'events',hunt.events.filter(e=>e.type!=='hunt'),path);
  }else{
    const keys=()=>common(v,mode),names=keys();
    fail('wrong flashlight',r,'light',r.light==='left'?'right':'left',keys);
    fail('one body step late',r.game,'steps',r.game.steps+1,keys);
    if(rail){
      const warn=()=>refusal(v,names);warn();
      fail('new deadline',r,'until',r.until+1,warn);
      fail('notice on raised tablet',named('held'),'said',r.said,warn);
      fail('early expiry',named('last'),'said','',warn);
      fail('late expiry',named('expiry'),'said',r.said,warn);
    }else{
      const grip=()=>wheel(v,names);grip();
      fail('phantom wheel',r.wheel.job,'real',false,grip);
      fail('wheel in one eye only',r.wheel,'submitted',[0],grip);
      fail('wrong wrist',r.other,1,1,grip);
      fail('wrong payment',r.wheel.fault,'worked',.75,grip);
      fail('incorrect timer',r,'screen','Turn the wheel valve shut (0.0 s)',grip);
      fail('lost repair',named('checked').words,'jobs',r.words.jobs,grip);
    }
  }
  eq(digest(v,pixels),before);eq(digest(run.v,run.pixels),before);
  return {mode,denied};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [old,early,left,right,rail,...rest]=process.argv.slice(2);eq(rest,[]);
  const cases=[challenge(await readCase('early',old,early))];
  for(const [id,dir] of Object.entries({left,right,rail}))cases.push(challenge(await readControl(id,dir)));
  console.log('Controls',JSON.stringify({count:cases.reduce((n,c)=>n+c.denied.length,0),cases}));
}
