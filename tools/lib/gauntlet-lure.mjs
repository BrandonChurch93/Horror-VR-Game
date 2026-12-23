// R631, test only. The lead's 'swing' inputs (gauntlet-xr-inputs.mjs,
// delay 30) with one thing changed: where the left hand ends its swing.
// Same title, head poses, sticks, buttons, row counts and durations.
// The hand's path before the swing begins (step 78 of the 120) and from
// step 106 on is the original. Input only: nothing here plays or places.
import assert from 'node:assert/strict';
import {gauntlet} from './gauntlet-xr-inputs.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
// Left ray offsets in tracking space, metres: the lead's own.
export const ready=[.27,1.19,-.36],stock=[-.22,1.38,-.38];
export const swing='a5c2ef8e9ee3682e64108c5db42c60eeb4b77df2a0293daa6132ff5e1f7adc34';
const first=1063,at=84,from=78,back=106;
// end: where the hand is at step 84, the picture its grip opens.
export function stretch(end=stock,wait=30){
  eq(wait,30);assert(end.length===3&&end.every(Number.isFinite));
  const {tape,rows}=gauntlet('swing',wait),out=rows.map(r=>structuredClone(r));
  eq(hash(rows),swing);
  const part=out.slice(first,first+120),rest=part[105].left.pos;
  eq(part.map(r=>r.n),Array(120).fill(1));
  eq([part[59].left.buttons[1],part[60].left.buttons[1],part[82].left.buttons[1],part[83].left.buttons[1]],[0,1,1,0]);
  const near=(a,b)=>a.every((v,k)=>Math.abs(v-b[k])<1e-6);
  assert(near(part[from-1].left.pos,ready)&&near(part[at-1].left.pos,stock));
  const mix=(p,q,u)=>p.map((x,k)=>Math.fround(x+(q[k]-x)*u));
  for(let t=from+1;t<=back;t++)
    part[t-1].left.pos=t<=at?mix(ready,end,(t-from)/(at-from)):mix(end,rest,(t-at)/(back-at));
  const changed=out.flatMap((r,i)=>hash(r)===hash(rows[i])?[]:[i]);
  if(near(end,stock)){eq(changed,[]);eq(hash(out),swing);}
  else assert(changed.every(i=>i>=first+from&&i<first+back-1));
  for(const i of changed)eq({...out[i],left:{...out[i].left,pos:0}},{...rows[i],left:{...rows[i].left,pos:0}});
  const far=Math.hypot(...end.map((v,k)=>v-ready[k]));
  return {tape,rows:out,commands:hash(out),end,changed:[changed[0]??null,changed.at(-1)??null,changed.length],
    // What the hand asks for: metres in six steps of a sixtieth.
    asked:{metres:far,speed:far/((at-from)/60)}};
}

// Use exactly those two left-hand arcs in the actual game. No placement
// or new camera. Keep the headset steady while the guard waits in H12.
import {pathToFileURL} from 'node:url';
import {plan as normal,load as originalRead,visits as firstNine,original} from './gauntlet-views.mjs';
import {recordPinned,readPinned} from './between-live.mjs';
import {compile} from './breaker-clear-build.mjs';
import {compress} from './night-xr-tape.mjs';
export {original};
const endings={short:-.52,reach:-.58},j=JSON.stringify;
export const visits=[...firstNine,...Object.keys(endings)];
export function plan(key){
  if(firstNine.includes(key))return normal(key);
  assert(Object.hasOwn(endings,key));
  const p=normal('swing'),{rows,commands,changed}=stretch([-.22,1.38,endings[key]]);
  eq(changed,[1141,1167,27]);compress(rows);
  const marks=[39314,39315,39324,39337,39338,39346,39374,39379,39383,39391,39403,39406,
    39421,39436,39451,39481,39511,39571,39631,39691,39751,39811,39871,39931,39991,40051,
    40111,40171,40231,40291,40351,40411,43186];
  const liveAt=p.timeline.filter(t=>marks.includes(t.k)).map(t=>t.i);
  eq(liveAt.map(i=>p.timeline[i].k),marks);
  const omit=p.timeline.filter(t=>t.i>=5&&!liveAt.includes(t.i)).map(t=>t.i);
  const payload={...p.payload,rows,marks,liveAt};
  let code=p.code;
  for(const [a,b] of [[j(p.payload),j(payload)],['idle=new Set('+j(p.omit)+')','idle=new Set('+j(omit)+')']]){
    assert(code.includes(a)&&code.indexOf(a)===code.lastIndexOf(a));
    code=code.replace(a,()=>b);
  }
  new Function('return '+code);
  return {...p,mode:key,rows,commands,marks,omit,payload,code};
}
export function load(dir,key,pin=original){
  if(firstNine.includes(key))return originalRead(dir,key,pin);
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
    for(const k of Object.keys(endings)){
      const p=plan(k);console.log(k,p.rows.length,p.commands,sha(p.code),p.marks.length+p.after.length);
    }
  }else{
    if(op==='record'){
      const b=await compile('.',original.game);eq(b.summary,original);
      await recordPinned(dir,plan(key),b,original);
    }else eq(op,'read');
    const {visit,observations,v}=load(dir,key);
    console.log(key,visit,observations,v.log.length,v.beats.length,v.shots.length);
  }
}
