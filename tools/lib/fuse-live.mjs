// R670. Capture a normal confessional exit and two runs from the title.
// Keep the working lever in the Plant room: all J1 reads are observers.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,rules} from './listener-walk.mjs';
import {record,init,driver} from './valve-glance-live.mjs';
import {followCatch} from './impact-live.mjs';
import {schedule as prior,watchLamp} from './lattice-live.mjs';
import {route,isolate,release} from './fuse-route.mjs';
const eq=assert.deepStrictEqual;
export const ages=[1,6,16,17,22,42,84,85];
export const pictures={
  probe:[4384],
  rush:[5221,5237,5238,5248,5249,5251,5295,5296,5308,5428,5501,5566,5581,5599,5611,5625,5626],
  hold:[5221,5237,5848,5849,5896,6101,6166,6226,6410,6508,6603,6738,6788,6898,6988,6991,7006,7043,7089,7119],
  open:[5221,6738,6788,6898,6991,7089,7119]
};
export const order=Object.keys(pictures);
export const tests=['rush:5221:5248:5249:5296:5566:5626',
  'hold:5221:5849:5896:6101:6410:6508:6788:6898:6991:7089:7119',
  'open:5221:6788:6991:7089:7119'];

// No new camera exposure may occur during a held-frame comparison.
// The display gap is counted separately from the body refresh counter.
export function expectedFeeds(p){
  const {every,pictures:gap}=rules.stage.feed,times=[];
  let age=0,due=false,last=-Infinity,frame=0;
  for(const {i,k} of p.timeline){
    if(k<5055||k>=5222&&k<p.labels.checkList){frame++;due=false;continue;}
    if(k===5055||k===p.labels.checkList){age=0;due=true;}
    else{
      age+=p.rows[i].n;
      if(age>=every){due=true;age%=every;}
    }
    // All live samples with the tablet up have at least 3 draws.
    // The precise excess over the minimum is immaterial to the gap.
    const count=p.marks.includes(k)?gap:1;
    for(let j=0;j<count;j++,frame++)if(due&&frame-last>=gap){
      eq(j,0,'feed update during a held comparison at '+k);
      times.push(k);due=false;last=frame;
    }
  }
  return times;
}
export function schedule(mode,options={}){
  assert(order.includes(mode));
  if(mode==='probe')return prior(mode,options);
  const marks=options.marks??pictures[mode],caught=mode==='rush';
  eq(marks.at(-1),pictures[mode].at(-1));
  eq(marks,pictures[mode].filter(k=>marks.includes(k)));
  const a=watchLamp(record(route(mode),mode,marks,true,false,caught,options));
  eq(a.last,a.timeline.at(-1).k);
  expectedFeeds(a);
  const p=watchLever(a);
  return caught?followCatch(p,options.marks?[1,22,42,84,85]:ages):p;
}

// The later boiler run needs the very same J1 reads, including its
// moving contact point. Keep the original R670 recordings reproducible.
export function watchLever(a){
  const once=(s,key,value)=>{eq(s.split(key).length,2,key);return s.replace(key,()=>value);};
  let code=once(a.code,'wheel:t.fix.pieces.J4','lever:t.fix.pieces.J1');
  code=once(code,"rim:a.player?G.things().grips.filter(g=>g.code==='J4')",
    "handles:a.player?G.things().grips.filter(g=>g.code==='J1')");
  code=once(code,"find(q=>q.code==='J4')","find(q=>q.code==='J1')");
  assert(!/\.(stand|put|place|startNight|setSource|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  return {...a,code,program:sha(code)};
}
export const managed=m=>schedule(m,{eye:640,letters:true});
export function plans(){
  const cases={},list={};
  for(const mode of order){
    const p=list[mode]=managed(mode);
    const {query,eye,commands,code,program,marks,rows,last,caught,ages=[]}=p;
    eq(query,{mode:'live',tier:'quest',seed:12,sound:0,xrlight:'right'});
    eq([commands,program,eye],[hash(rows),sha(code),640]);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  isolate(list.rush,list.hold);
  release(list.hold,list.open);
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),all=Object.entries(doc.cases);
  for(const [name,p] of all)console.log(name,p.packets,p.last,p.marks.length,p.commands,p.program,expectedFeeds(managed(name)));
  for(const sample of tests){
    const [m,...t]=sample.split(':'),p=schedule(m,{marks:t.map(Number)});eq(p.rows,managed(m).rows);
  }
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),all.length,
    all.reduce((s,[,p])=>s+p.marks.length,0),all.reduce((s,[,p])=>s+p.packets,0));
}
