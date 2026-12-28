// R791. Same title, walk past the dryer, 201 mm pull and hide.
// Only controller packets after arriving in cover are varied.
// node tools/lib/pushbar-replay.mjs left|right [case ...]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,hz,per} from './listener-walk.mjs';
import {sensors} from './crosshand-game.mjs';
import {plan as previous,play,neighbour} from './vernier-replay.mjs';
import {fixtures} from './pushbar-game.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,W=XR.way;
eq([W.grip,W.hold,W.pull,W.inside.push,W.back,hz,per],[.14,.3,.2,.15,.4,60,15]);
const mm=x=>+((x*1000).toFixed(7));
const shifts={near2:2,near1:1,past1:-1,past2:-2};
export const original=['exit149','exit150','exit151'];
export const neighbours=['near2','near1','twinShort','twinLong','past1','past2'];
export const stops=['still','sideways','outside','closedEarly','lostHold','release',
  'grip','pad','gripGap','padGap','lastGripGap','lastPadGap'];
export const variations=['bent','wrist','behind','hold'];
export const retries=['regrip','afterGripGap','afterPadGap'];
export const moves=['forward150','round149','round150','round151',
  'west150','west151','east150','east151','back150','back151'];
export const programs=[...original,...neighbours,...stops,...variations,...retries,...moves];
eq(new Set(programs).size,programs.length);

function report(row,hand){
  const p=sensors(row).pads.find(p=>p.handedness===hand);
  const grip=p.gripSpace.transform,ray=p.targetRaySpace.transform;
  return [grip.position.z,ray.position.z,hash([grip,ray])];
}
function packets(rows){
  const byStep=new Map();let k=0;
  for(const [i,r] of rows.entries()){
    if(i<2)continue;
    k+=r.n;if(r.n===1)byStep.set(k,r);
  }
  eq(k,4066);
  return k=>{const row=byStep.get(k);assert(row,'no single packet '+k);return row;};
}
export function plan(hand,name){
  assert(programs.includes(name));
  if(original.includes(name))return previous(hand,name);
  const p=previous(hand,stops.includes(name)?'exit151':'exit150');
  const rows=p.rows,at=packets(rows),pad=i=>at(i)[hand],copy=(i,v)=>{at(i)[hand]=structuredClone(v);};
  const start=pad(3426),stop=pad(3439),open=i=>{pad(i).buttons[1]=0;};
  const smooth=(j,n)=>T.MathUtils.smoothstep(j,0,n);
  const fault=(k,what,gap)=>{
    const real=at(k),r=gap?structuredClone(real):real;
    if(gap){r.n=0;rows.splice(rows.indexOf(real),0,r);}
    r.fault=what;p.expectedFaults.push([k-(gap?1:0),r.n,what]);
  };
  p.name=name;
  if(neighbours.includes(name)){
    // Go to the next distinct binary32 ray, not an arbitrary epsilon.
    // Also keep two different physical plans that report the SAME poses.
    const z=stop.pos[2],old=report(at(3439),hand),n=shifts[name];
    const target=n?neighbour(z,n):z+(name==='twinShort'?20e-9:-20e-9);
    assert(target!==z);
    for(const i of [3439,3440])pad(i).pos[2]=target;
    const next=report(at(3439),hand);
    if(!n)eq(next,old);
    else{
      eq(next[1],neighbour(old[1],n));
      assert(old[2]!==next[2]&&Math.sign(next[0]-old[0])===Math.sign(n));
    }
  }
  if(name==='still'||name==='sideways'){
    for(let j=1;j<=14;j++){
      const k=3426+j;copy(k,start);
      if(name==='sideways')pad(k).pos[0]+=.15*smooth(j,13);
      if(j===14)open(k);
    }
  }
  if(name==='outside')pad(3426).pos[1]+=W.grip+.001;
  if(name==='closedEarly'){pad(3425).pos[1]-=W.grip+.001;pad(3425).buttons[1]=1;}
  if(name==='lostHold')pad(3432).pos[1]+=W.hold+.001;
  if(name==='release')open(3439);
  if(['grip','pad','gripGap','padGap','lastGripGap','lastPadGap','afterGripGap','afterPadGap'].includes(name))
    fault(name.startsWith('last')?3439:3432,/grip/i.test(name)?'grip':'pad',name.endsWith('Gap'));
  if(name==='bent')pad(3432).pos[0]+=.02;
  if(name==='wrist')pad(3432).rot=new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-.37).toArray();
  if(name==='behind')start.pos[2]=neighbour(start.pos[2],2);
  if(name==='hold'){
    const lift=Array.from({length:16},(_,j)=>pad(3440+j));
    for(let j=1;j<=10;j++)copy(3439+j,stop);
    for(let j=0;j<16;j++)copy(3450+j,lift[j]);
  }
  if(retries.includes(name)){
    // Open at the last short push or after a tracked interruption.
    // Wait with the grip open for more than W.back, then repeat the
    // same squeeze from the real rest position, 45 steps later.
    const next=previous(hand,'exit150'),fresh=packets(next.rows);
    if(name==='regrip'){copy(3439,pad(3438));open(3439);}
    for(let j=1;j<=31;j++){
      const k=3439+j;copy(k,start);open(k);
      pad(k).pos[2]=T.MathUtils.lerp(pad(3439).pos[2],start.pos[2],smooth(j,15));
    }
    for(let i=3426;i<=3455;i++)copy(i+45,fresh(i)[hand]);
  }
  // Remove any earlier stick segment. Keep the original 151 tape
  // byte-identical only in exit151, for comparison with the old log.
  rows.splice(rows.indexOf(at(3525))+1);
  let k=3525;
  function add(n=1){
    const r=structuredClone(at(3525));r.n=n;rows.push(r);k+=n;return r;
  }
  if(moves.includes(name)){
    // 149 and 151 controls use identical sticks to the 150 mm test.
    const control=packets(previous(hand,'exit'+name.slice(-3)).rows);
    for(let i=3439;i<=3455;i++)copy(i,control(i)[hand]);
    const mode=name.slice(0,-3),x=mode==='west'?-.52:mode==='east'?.52:0;
    for(let i=0;i<hz;i++){
      const axes=add().left.axes;axes[2]=x;axes[3]=x?0:mode==='back'?.52:-.52;
    }
    if(mode==='round')for(let i=0;i<hz;i++)add().left.axes[3]=.52;
  }
  while(k<4066)add(Math.min(30,4066-k));
  eq(k,4066);eq(p.travel,201);return p;
}

// An independent record of the sensor transforms, not the planned
// offsets. Only the real game loop below can decide to hide or leave.
export function reports(p){
  const {rows,hand}=p,at=packets(rows);
  const a=report(at(3426),hand),b=report(at(3439),hand);
  const poses=rows.slice(rows.indexOf(at(3425)),rows.indexOf(at(3525))+1)
    .map(r=>[r.n,r.fault??null,report(r,hand),r[hand].buttons]);
  return {a:a.slice(0,2),b:b.slice(0,2),delta:[mm(a[0]-b[0]),mm(a[1]-b[1])],poses:hash(poses),
    prefix:hash(rows.slice(0,rows.indexOf(at(3425)))),inputs:hash(rows)};
}

const cuts=[3425,3426,3431,3432,3433,3438,3439,3440,3449,3450,3470,3471,3483,3484,3485];
async function run(host,p){
  const facts=[],path=[],lead=[],returning=retries.includes(p.name);
  const result=await play(host,p,({k,state:s,b,row})=>{
    const w=s.way,c=w.cur;
    if(k<(returning?3484:3439))
      lead.push(hash([k,row.n,b.x,b.z,b.yaw,b.pace,b.phase,b.hand,w.cur,w.pulses,w.panel,w.inner,s.rig,s.veil.dark,s.wish]));
    if(!row.n)return;
    if(cuts.includes(k)&&k<=(returning?3485:p.name==='hold'?3450:3440)){
      const d=b.hand&&c?mm(c.rest[2]-b.hand[2]):null;
      facts.push([k,d,c?mm(c.d):null,Number(!!c?.held),Number(!!c?.spent),w.pulses]);
    }
    if(k>=3525&&k<=3645&&moves.includes(p.name))
      path.push([k,b.x,b.z,b.phase,b.pace,b.hidden,row.left.axes.slice(2),s.veil.dark,w.pulses]);
  });
  const {name,hand,inputs,calls,events,changes,body,rules,seal,finish,steps,faults,frames}=result;
  eq([name,hand,steps,result.travel],[p.name,p.hand,4066,201]);
  eq(faults,p.expectedFaults);assert(lead.length);
  if(moves.includes(name))verifyPath(name,path,calls.length===2);
  return {key:hash(result),inputs,lead:hash(lead),body,rules,frames,seal,finish,faults,facts,calls,changes,events,
    steps,walk:path.length?[path.length,hash(path),path.filter(r=>(r[0]-3525)%60===0).map(r=>[r[0],mm(r[1]),mm(r[2])])]:null};
}

function verifyPath(name,path,free){
  const mode=name.slice(0,-3),length=mode==='round'?120:60;
  const active=path.filter(([k])=>k<=3525+length);eq(active.length,length+1);
  for(const [i,[k,x,z,phase,pace,hidden,axes,dark,n]] of active.entries()){
    eq([k,phase,hidden,dark,n],[3525+i,free?'free':'hidden',free?-1:22,0,free?2:1]);
    const side=mode==='west'?-1:mode==='east'?1:0;
    const d=free?Math.min(i,120-i)/hz:0;
    eq(axes,i?[side*.52,side?0:mode==='back'||i>60?.52:-.52]:[0,0]);
    const target=free?37.95+(side?0:mode==='back'?Math.min(.1,d):-d):39.1;
    assert(Math.abs(z-target)<1e-9&&Math.abs(x-36.5-side*d)<1e-9,name+' '+k+' '+x+' '+z);
    if(free&&i&&mode!=='back')eq(pace,'sneak');
    if(!free)eq(pace,'still');
  }
}

export async function pair(f,hand,name){
  const a=plan(hand,name),b=plan(hand,name);eq(a,b);
  const sensors=reports(a),stock=await run(f.stock,a),trial=await run(f.trial,b);
  eq([stock.inputs,trial.inputs],[sensors.inputs,sensors.inputs]);eq(stock.lead,trial.lead);
  const changed=stock.key!==trial.key;
  if(!changed)eq(stock,trial);
  else{
    eq(hand,'left');eq(stock.calls,[[3298,'in']]);
    eq(trial.calls,[[3298,'in'],[retries.includes(name)?3484:3439,'out']]);
  }
  const data={hand,name,sensors,stock,trial:changed?trial:null};
  console.log('Push',hash(data),JSON.stringify(data));return data;
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...list]=process.argv.slice(2);assert(['left','right'].includes(hand));
  const f=await fixtures();
  for(const name of list.length?list:programs)await pair(f,hand,name);
}
