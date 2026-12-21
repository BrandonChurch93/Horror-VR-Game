// R504. Reach the actual J7 door from the title. Change only the squeeze
// in the last interval, not the path or speed of the left hand. The
// follow-through with open fingers cannot count as a second grip.
import assert from 'node:assert/strict';
import {Quaternion} from 'three';
import {pathToFileURL} from 'node:url';
import {hz,per,rules,hash} from './listener-walk.mjs';
import {query,eye} from './van-xr-route.mjs';
import {expanded} from './doorway-route.mjs';
import {route as walk} from './egress-route.mjs';
import {turn,prefix} from './case-key-route.mjs';

const eq=assert.deepEqual,copy=structuredClone;
export const modes=['early','full'];
export const fifth=turn+5*per+1,endTurn=turn+6*per+1;
export const retake=7260,still=retake+3*per+1,finish=still+per;
export const marks=[turn+46,fifth,turn+90,endTurn,7141,7156,7203,retake+1,still,finish-1,finish,7351,7398];
const base=walk('sneak'),source=base.payload.rows,track=base.timeline;
const index=k=>{const i=track.findIndex(d=>d.k===k);assert(i>=0,String(k));return i;};
const through=label=>{const i=track.findLastIndex(r=>r.label===label);assert(i>0);return i;};
eq([base.commands,base.caseAt.turn,hz,per,rules.dt,eye,query.seed],[prefix,7035,60,15,.25,320,1]);
eq([fifth,endTurn,still,finish],[7111,7126,7306,7321]);
eq([track[through('lower-list')].k,track[through('release-key')].k],[7219,endTurn]);

export function route(mode){
  assert(modes.includes(mode));
  const stop=through('lower-list'),rows=copy(source.slice(0,stop+1)),timeline=copy(track.slice(0,stop+1));
  const span=[];
  for(let i=index(fifth)+1;i<index(endTurn);i++){
    eq([timeline[i].label,rows[i].left.buttons[1]],['lock',1]);
    span.push(rows[i].n);
    if(mode==='early')rows[i].left.buttons[1]=0;
  }
  eq(span,[5,5,4]);
  // X is a real tap on the controller. Keep the beam up for both first
  // inspections so there is no change of lighting during the regrip.
  const off=through('extinguish'),lit=source[through('read-light')];
  eq([rows[off].n,rows[off].right.buttons[0],lit.right.buttons[0]],[1,1,0]);
  rows[off].right.buttons[0]=0;timeline[off].label='keep-light';
  let k=timeline.at(-1).k;
  function push(n,label,pose){
    assert(n>=1&&n<=hz&&Number.isInteger(n));
    rows.push({...copy(pose),n});timeline.push({label,k:k+=n});
  }
  const start=source[through('step-back-from-key')],at=source[index(fifth)];
  push(11,'inspect',lit);push(per,'look-back',start);
  // Return to the very same 76-degree pose, not a fresh zero. This
  // eliminates off-grip rotation from the test for an unearned count.
  const a=new Quaternion(...start.left.rot),b=new Quaternion(...at.left.rot);
  for(let j=1;j<=5;j++){
    const row=copy(at),u=j/5;
    row.left.buttons[1]=0;
    if(j<5){
      row.left.rot=a.clone().slerp(b,u).toArray().map(Math.fround);
      row.left.pos=at.left.pos.map((v,i)=>Math.fround(start.left.pos[i]*(1-u)+v*u));
    }
    push(3,'reach-again',row);
  }
  eq(k,retake);
  push(1,'retake',at);
  for(let j=0;j<9;j++)push(5,'still',at);
  eq(k,still);
  // Replay only the missing 14 degrees and open. Keep the original
  // follow-through, flashlight trigger and second tablet inspection.
  for(let i=index(fifth)+1;i<source.length;i++)push(source[i].n,'again-'+track[i].label,source[i]);
  eq(k,7444);eq(timeline.length,rows.length);
  for(const t of timeline)t.sample=marks.includes(t.k);
  eq(timeline.filter(r=>r.sample).map(r=>r.k),marks);
  const held=expanded(rows),original=expanded(source);
  eq(held.length,k);
  eq(held.slice(0,fifth),original.slice(0,fifth));
  eq(held.slice(still),original.slice(fifth));
  eq(held.slice(retake,still),Array(still-retake).fill(held[fifth-1]));
  eq(held.slice(endTurn-1,7156),original.slice(endTurn-1,7156));
  return {mode,seed:query.seed,query,code:'J7',payload:{...base.payload,rows,marks},timeline,
    end:k,commands:hash(rows),held:hash(held)};
}
export function isolate(a,b){
  eq([a.mode,b.mode],modes);
  const restores=copy(a.payload.rows),diff=[];
  for(const [i,r] of restores.entries()){
    const full=b.payload.rows[i],k=a.timeline[i].k;
    if(r.left.buttons[1]!==full.left.buttons[1]){
      eq([r.left.buttons[1],full.left.buttons[1]],[0,1]);
      r.left.buttons[1]=1;diff.push([k-r.n+1,k]);
    }
  }
  eq(diff,[[7112,7116],[7117,7121],[7122,7125]]);
  eq([restores,a.timeline,a.query,a.payload.marks],[b.payload.rows,b.timeline,b.query,b.payload.marks]);
  return diff;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const pair=modes.map(route);
  for(const p of pair)console.log('Case',p.mode,p.commands,p.held,p.payload.rows.length,p.end,JSON.stringify(p.payload.marks));
  console.log('Squeeze only',JSON.stringify(isolate(...pair)));
}
