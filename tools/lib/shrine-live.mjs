// R666. The same three repairs, walking input through the chamber,
// ordinary grip edges, a real ending and the trigger for another night.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {driver,init} from './valve-glance-live.mjs';
import {endingAt,schedule as earlier} from './daybreak-live.mjs';
import {split,dawn,packets} from './daybreak-route.mjs';
import {route} from './shrine-route.mjs';
import {secure} from './portico-after.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const seq=(a,b)=>Array.from({length:b-a+1},(_,i)=>i+a);
const start=[41073,41103,split];
const first=[41653,41761,41806,41866,41891,41892];
const clasp=[41469,41582,41614,41657,41659,41674,41683,41685,41693,41699,41700,41701];
const crack=[41812,41835,41865,41880,41895,41910];
const points={
  early:[...start,...first,41900,41906,41907,41910,41911],
  miss:[...start,...first,41896,41905,41907,41915,41921,41922,41925,41926],
  save:[...start,...clasp,41776,41793,41794,...crack,42045,42105,42150,42435,42495,42540,43185,dawn],
  seen:[...start,...clasp,41715,41716,41790,41791,41808,41809,...crack,41911]
};
export const order=['probe',...Object.keys(points)];
export const ends={early:41911,miss:41926,save:dawn,seen:41911};
const all=[...new Set([...Object.values(points).flat(),...seq(41773,41812)])].sort((a,b)=>a-b);
export const sample='save:41073:41103:41149:41659:41685:41700:41701:41776:41794:42105:43185:43186';
export function schedule(mode,options={}){
  assert(order.includes(mode),mode);
  if(mode==='probe')return earlier(mode,options);
  const marks=options.marks??points[mode],last=ends[mode];
  assert(marks.every((k,i)=>points[mode].includes(k)&&k>(marks[i-1]??0)));
  eq(marks.slice(0,3),start);eq(marks.slice(-2),[last-1,last]);
  const p=route(mode,all);
  eq([p.watchShrine,p.trackedTurn,p.hand,p.query.seed],[true,true,'left',1180]);
  const a=endingAt(p,mode,marks,{...options,marks},last);
  eq([a.last,a.timeline.at(-1).k,a.enemy,a.caught],[last,last,0,last!==dawn]);
  eq(hash(a.rows.slice(0,packets)),secure);
  return a;
}
export const managed=m=>schedule(m,{letters:true,eye:640});

// The experiment is specified before any game is started. Compare
// every sample to contact, including the n and both tracked hands.
export function isolated(save,seen){
  eq(save.timeline.slice(0,seen.timeline.length),seen.timeline);
  const different=[];
  for(const {k,i} of seen.timeline){
    const a=save.rows[i],b=seen.rows[i];
    if(k!==41700){eq(a,b);continue;}
    eq(a.n,1);
    eq(a,{...b,left:{...b.left,pos:a.left.pos}});
    const delta=a.left.pos.map((x,j)=>x-b.left.pos[j]);
    eq(delta[1],0);assert(Math.abs(delta[2]-.009)<1e-7&&delta[0]>0);
    different.push([k,...delta]);
  }
  eq(different.length,1);
  return different[0];
}

export function plans(){
  const cases={},visits={};
  for(const m of order){
    const a=visits[m]=managed(m);
    const {query,eye,commands,code,program,marks,rows,last,caught,extra=[]}=a;
    eq(query,{mode:'live',tier:'quest',seed:1180,sound:0,xrlight:'right'});
    eq([eye,commands,program],[640,hash([...rows,...extra]),sha(code)]);
    cases[m]={query,eye,commands,code,program,marks,packets:rows.length+extra.length,last,caught};
    if(m!=='probe'){
      const keys=marks.map((k,i)=>k+(a.ages[i-marks.length+extra.length]??0));
      eq(new Set(keys).size,keys.length);
    }
  }
  isolated(visits.save,visits.seen);
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),v=Object.values(doc.cases);
  for(const [m,a] of Object.entries(doc.cases))console.log(m,a.packets,a.last,a.marks.length,a.caught,a.commands);
  console.log('Only position',isolated(managed('save'),managed('seen')));
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),v.length,v.reduce((n,p)=>n+p.marks.length,0));
}
