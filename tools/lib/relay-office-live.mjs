// R659. Replay the entire title recording. The observer sees the recorder,
// shutter and actual no-picture card; they never feed the controls.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {init,driver,record} from './valve-glance-live.mjs';
import {inspect} from './lobby-chase-live.mjs';
import {followCatch} from './impact-live.mjs';
import {onward} from './shroud-exit.mjs';
import {relay,first,sample} from './relay-route.mjs';
const eq=assert.deepStrictEqual;
const marks={
  probe:[7637],
  open:[9467,9719,10320],
  soft:[9467,9719,10320],
  walk:[9467,9629,10230],
  sprint:[9540,9584,9616,9630,9631],
  trolley:[20294,20325,20326,20490,20568,20595,20596],
  shallow:[21016,21031,21256,21496,21541,21601,21661,21722],
  restart:[9436,16201,16830,16831,17761,17821,17882,17912,17913,17919,17925,17926,17940,17955,
    17970,17971,17972,17985,17986,18165,18766,19280,19670,19910,20090,20264,20384,20490,20768,
    20828,20948,20971,21001,21016,21031,21256,21481,21496,21511,21541,21542,21601,21602,21661,21722]
};
export const order=Object.keys(marks);
function inputs(mode){
  if(mode==='sprint')return sample(onward(mode),[9616,9630,9631]);
  if(mode==='trolley')return sample(relay(),[20325,20326,20595,20596]);
  if(mode==='restart'||mode==='shallow')return relay({clear:60,miss:mode==='shallow'});
  return onward(mode==='probe'?'wait':mode);
}
export function schedule(mode,options={}){
  assert(order.includes(mode),mode);
  const p=inputs(mode),selected=options.marks??marks[mode],caught=['sprint','trolley'].includes(mode);
  eq([hash(p.rows.slice(0,404)),p.timeline[403].k,p.watchSheets,p.watchRail],[first,9436,true,true]);
  eq(selected.at(-1),marks[mode].at(-1));
  p.chase=!['probe','restart','shallow'].includes(mode);
  return witness(p,mode,selected,caught,options);
}
// R660 also records the walk to the office locker. Reuse precisely the
// same recorder observer. Do not regenerate the first 721 controls.
export function witness(p,mode,selected,caught,options){
  const a=record(p,mode,selected,true,false,caught,options,p.chase?inspect:undefined);
  eq(a.last,a.timeline.at(-1).k);
  let code=a.code;
  function once(from,to){
    eq(code.split(from).length,2,from);code=code.replace(from,()=>to);
  }
  // Y/B is a real pad button, not a switch in the camera module.
  once("[c===L?'x-button':'a-button',4]","[c===L?'x-button':'a-button',4],[c===L?'y-button':'b-button',5]");
  once('progress:n.jobs.map',`outage:!!n.F.nocam,progress:n.jobs.map`);
  once('wheel:t.fix.pieces.J4,',`wheel:t.fix.pieces.J4,nightClock:a.clock,outage:!!a.effects?.camerasOut,
      recorder:b.steps>=9436?t.fix.pieces.J11:null,
      signal:b.steps>=9436?G.things().tellLight.tells.find(j=>j.code==='J11'):null,`);
  // The blank and live plane have identical dimensions but are different
  // meshes. Capture both render hooks, not merely the game's requested text.
  once('const cams=[],hashes=[],before=',`
    const blanks=tablet.children.filter(m=>m.position.z===.0005&&m.position.y===.009&&m.material?.map?.isCanvasTexture);
    check(blanks.length===1,'no outage plane');faces.card=blanks[0];
    const cardInk=ink(faces.card.material.map.image,'fillRect');
    const cams=[],hashes=[],before=`);
  once('drawn:tablet.visible,board:',`drawn:tablet.visible,card:tablet.visible&&faces.card.visible?[...cardInk]:null,board:`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  const visit={...a,code,program:sha(code),catchDelay:0};
  return caught?followCatch(visit,options.marks?[22]:[6,22,42,85]):visit;
}
export const managed=m=>schedule(m,{letters:true,eye:640});
export function plans(){
  const cases={},list={};
  for(const mode of order){
    const p=list[mode]=managed(mode);
    const {query,eye,commands,code,program,marks,rows,last,caught,ages=[]}=p;
    eq(query,{mode:'live',tier:'quest',seed:1180,sound:0,xrlight:'right'});
    eq([commands,program,eye],[hash(rows),sha(code),640]);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  const {open,soft,walk,sprint,probe,shallow,restart,trolley}=list;
  eq(probe.rows,restart.rows.slice(0,probe.rows.length));
  eq(trolley.rows.slice(0,restart.start),restart.rows.slice(0,restart.start));
  const hands=structuredClone(soft.rows),grips=[];
  for(const {i,k} of soft.timeline)if(k>9436&&hands[i].left.buttons[1]){
    hands[i].left.buttons[1]=0;grips.push(k);
  }
  eq(grips,[9467,9472]);eq(hands,open.rows);
  for(const p of [walk,sprint])eq(p.rows.slice(0,420),soft.rows.slice(0,420));
  const copy=structuredClone(restart.rows),changes=[];
  for(const {i,k} of restart.timeline){
    const a=copy[i].left.pos,b=shallow.rows[i].left.pos;
    if(a[2]!==b[2]){
      assert(Math.abs(b[2]-a[2]-.003)<1e-7);
      changes.push(k);a[2]=b[2];
    }
  }
  eq(changes,Array.from({length:32},(_,i)=>21031+15*i));eq(copy,shallow.rows);
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),all=Object.values(doc.cases);
  for(const [m,p] of Object.entries(doc.cases))console.log(m,p.packets,p.last,p.marks.length,p.caught,p.commands);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),order.length,all.reduce((n,p)=>n+p.marks.length,0));
}
