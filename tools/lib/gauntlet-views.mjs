// R629. The first six visits look at the tent. For three additional
// visits look down, with normal headset poses, to see what the hand took.
// Watch follows the throw, spending one second of the long wait outside
// instead of inside the tent. These are new plays, not alternative cameras
// on the original night. Use only matched plays to assess an asset change.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Quaternion,Euler} from 'three';
import {recordPinned,readPinned} from './between-live.mjs';
import {plan as base,load as first,visits as ordinary,original} from './gauntlet-live.mjs';
import {compile} from './breaker-clear-build.mjs';
import {compress} from './night-xr-tape.mjs';
import {sha,hash,hz} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,j=JSON.stringify,f=x=>Math.fround(x)||0;
const variant={fall:'drop',flap:'carry',watch:'swing'};
export const views=Object.keys(variant),visits=[...ordinary,...views];
export {original};
function sample(k,knots){
  const i=knots.findIndex(a=>a[0]>=k);
  assert(i>=0);if(!i)return knots[0].slice(1);
  const [a,y,p]=knots[i-1],[b,z,q]=knots[i],t=(k-a)/(b-a);
  return [y+(z-y)*t,p+(q-p)*t];
}
export function plan(mode){
  if(ordinary.includes(mode))return base(mode);
  assert(views.includes(mode));
  const stock=base(variant[mode]),watch=mode==='watch',add=watch?hz:0;
  const rows=stock.rows.map(r=>structuredClone(r));
  if(watch){
    eq(stock.timeline[1255].k,42871);eq(rows[1255].n,hz);eq(rows[1254],rows[1255]);
    rows.splice(1255,1);
    eq(stock.timeline[1182].k,39374);const pause=rows[1183];
    eq(pause.left.axes.slice(2),[0,0]);eq(pause.left.buttons,[0,0,0,0,0,0,0]);
    rows.splice(1183,0,...Array.from({length:hz},()=>({...structuredClone(pause),n:1})));
  }
  const knots=watch?[[39254,0,0],[39294,0,-48],[39320,0,-54],[39329,0,-54],
    [39340,32,-41],[39357,82,-19],[39375,99,-23],[39394,99,-23],[39434,0,-43]]:
    [[39254,0,0],[39294,0,-48],[39320,0,-55],[39342,0,-58],
      [39362,0,mode==='fall'?-76:-57],[39374,0,-43]];
  let at=-hz;const timeline=rows.map(({n},i)=>({i,k:at+=n}));
  for(const {i,k} of timeline){
    if(k<=39254||k>39374+add)continue;
    const r=rows[i],move=k<=39374;
    eq(r.n,1);eq(r.left.axes.slice(2),move?[0,-1]:[0,0]);
    const [y,x]=sample(k,knots).map(a=>a*Math.PI/180);
    const q=new Quaternion().setFromEuler(new Euler(x,y,0,'YXZ'));
    r.head.splice(3,4,...q.toArray().map(f));
    // In this game forward follows the head. Strafe right while looking
    // left, preserving the walk down the aisle. No forced change of rig.
    if(move&&y)r.left.axes.splice(2,2,f(Math.sin(y)),f(-Math.cos(y)));
  }
  eq(at,stock.contact);compress(rows);
  const marks=[39294,39314,39315,39319,39324,39327,39332,39337,39338,39339,39346,
    39355,39360,39361,39362,39363,39368,39372,39374,
    ...(watch?[39377,39378,39379,39383,39391,39403,39424,39434]:[]),
    ...[39379,39383,39403,39406,39481,39571].map(k=>k+add),43186];
  const liveAt=timeline.filter(t=>marks.includes(t.k)).map(t=>t.i);
  eq(liveAt.map(i=>timeline[i].k),marks);eq(liveAt.at(-1),rows.length-1);
  const omit=timeline.filter(t=>t.i>=5&&!liveAt.includes(t.i)).map(t=>t.i);
  const payload={...stock.payload,rows,marks,liveAt};let code=stock.code;
  for(const [a,b] of [[j(stock.payload),j(payload)],['idle=new Set('+j(stock.omit)+')','idle=new Set('+j(omit)+')']]){
    assert(code.includes(a)&&code.indexOf(a)===code.lastIndexOf(a));
    code=code.replace(a,()=>b);
  }
  new Function('return '+code);
  return {...stock,mode,rows,marks,code,commands:hash(rows),payload,timeline,omit};
}
export function load(dir,key,pin=original){
  if(ordinary.includes(key))return first(dir,key,pin);
  const p=plan(key),item=readPinned(dir,p,pin),{v}=item;
  eq(v.summary,pin);eq(v.first.seed,32);
  eq([v.interruption.step,v.interruption.result.caughtBy,v.final.phase],[p.contact,p.who,'title']);
  eq(v.log.filter(r=>r.i!==null).map(r=>r.controls),p.rows.slice(0,v.interruption.i+1));
  eq(v.shots.map(s=>s.label),[...p.marks.slice(0,-1).map(k=>'step-'+k),'interrupted',...p.after.map(k=>'end-'+k)]);
  return item;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,key,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='plan'){
    for(const k of views){
      const p=plan(k);console.log(k,p.rows.length,p.commands,sha(p.code),p.marks.length+p.after.length);
    }
  }else{
    if(op==='record'){
      const b=await compile('.',original.game);eq(b.summary,original);
      await recordPinned(dir,plan(key),b,original);
    }else eq(op,'read');
    const {visit,observations,v}=load(dir,key);console.log(key,visit,observations,v.log.length,v.beats.length,v.shots.length);
  }
}
