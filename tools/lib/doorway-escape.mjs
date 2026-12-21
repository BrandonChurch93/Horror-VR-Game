// R497. An ordinary stick approach with a line of sight *before* the
// reach. Read a completed visit. This file never launches a browser.
// node tools/lib/doorway-escape.mjs CLEAR_DIR EARLY_DIR
// node tools/lib/doorway-escape.mjs words CLEAR_DIR
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {get} from './van-entry-read.mjs';
import {hash,hz,per,world,rules} from './listener-walk.mjs';
import {packets} from './van-xr-read.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {ink} from './van-entry-field.mjs';
import {grips,residuals} from './cupboard-read.mjs';
import {warning} from './cupboard-view.mjs';
import {centre,clearPlan,preview} from './doorway-peek.mjs';
import {plan,interval,expanded} from './doorway-route.mjs';
import {observe,step,active,darkAt,sight} from './doorway-observe.mjs';
import {responseTime} from './doorway-check.mjs';
import {edits} from './doorway-guards.mjs';
import {scan} from './doorway-sight.mjs';

const eq=assert.deepEqual;
export const brake=2048,pull=2280;
const closeTo=(u,v)=>assert(Number.isFinite(u)&&Math.abs(u-v)<1e-6,u+' vs '+v);
const round=n=>+n.toFixed(6);
const xyz=r=>[r.game.x,r.game.z].map(round);
const at=(v,k)=>{const r=step(v,k);assert(r,'missing step '+k);return r;};
const frame=(v,k)=>at(v,k).game.steps;

// A reference sprint shows that we get back to the same place, carrying
// nothing, and actually make the same pull. Compare the controller inputs
// exactly, and the recorded spatial positions separately. The final
// position can accumulate tiny differences along the longer walk.
export function walk(v,p,fast){
  const a=plan('early'),original=grips(fast,a);
  const pad=t=>expanded(t.payload.rows);
  eq(pad(p).slice(0,brake),pad(a).slice(0,brake));
  eq([v.first,v.device,v.version,v.card,v.summary],[fast.first,fast.device,fast.version,fast.card,fast.summary]);
  const before=t=>t.beats.filter(b=>b.step<brake);
  eq(before(v),before(fast));
  for(const k of [1578,1581,1920,1923,1935,1980]){
    const x=at(v,k),y=at(fast,k);
    for(const f of ['game','jar','hand','controls','throw'])eq(x[f],y[f],f+' at '+k);
  }
  const calm=brake+centre,arrival=p.arrived,start=p.pull-24;
  const stopX=6+(brake-p.leave-30)*rules.player.run/hz;
  const rows=active(v).filter(r=>r.game.steps>p.leave&&r.game.steps<start);
  const totals={run:0,still:0,sneak:0},positions=[];
  for(const r of rows){
    const k=r.game.steps,n=k-p.leave;
    const pace=k<=brake?'run':k>calm&&k<=arrival?'sneak':'still';
    const axes=k<=brake?n<=30?[-1,0]:[0,1]:[0,pace==='sneak'?.5:0];
    eq(r.controls.left.axes.slice(2),axes);
    eq([r.controls.left.buttons[3],r.controls.left.buttons[1],r.game.pace,
      r.game.phase,r.game.holding,r.pulses,r.torch.on],[+(n===1),0,pace,'free',-1,0,true]);
    const x=k<=brake?6+Math.max(0,n-30)*rules.player.run/hz:
      stopX+Math.max(0,Math.min(k,arrival)-calm)*rules.player.sneak/hz;
    closeTo(r.game.x,x);closeTo(r.game.z,9.5+Math.min(n,30)*rules.player.run/hz);
    totals[pace]+=r.controls.n;positions.push([k,pace,...xyz(r)]);
  }
  eq(totals,{run:brake-p.leave,still:centre+start-arrival-1,sneak:arrival-calm});
  eq([frame(v,brake),frame(v,calm),frame(v,arrival),frame(v,start-1)],[2048,2051,2163,2255]);
  eq(xyz(at(v,arrival)),[10.4,11.5]);
  const motion=[],distance=[];
  for(const i of interval(0,24)){
    const r=at(v,start+i),q=at(fast,a.pull-24+i);
    eq(r.controls,q.controls);
    for(const k of ['code','held','mode','open','kind','need','spent','way','rest'])eq(r.cur[k],q.cur[k]);
    for(const k of ['x','y','z','yaw','pitch','roll','eyesApart'])closeTo(r.head[k],q.head[k]);
    for(let j=0;j<3;j++)closeTo(r.hand[j],q.hand[j]);
    closeTo(r.cur.d,q.cur.d);distance.push(...r.hand.map((x,j)=>Math.abs(x-q.hand[j])));
    eq([r.pulses,r.cur.held,r.cur.spent,r.game.phase,xyz(r)],[+(i===24),i>=12,i===24,'free',[10.4,11.5]]);
    motion.push([r.game.steps,r.hand,r.cur.d,r.cur.held,r.cur.spent,r.controls.left.buttons[1]]);
  }
  eq(at(v,p.pull).cur.d,original.last);
  eq(v.beats.filter(b=>b.input.hide>=0).map(b=>[b.step,b.input.hide]),[[p.pull,7]]);
  eq(active(v).filter(r=>r.pulses).map(r=>r.game.steps)[0],p.pull);
  eq(active(v).filter(r=>r.game.steps>=arrival&&r.game.steps<=p.pull).map(r=>r.game.steps),interval(arrival,p.pull));
  return {brake,stopX,calm,arrival,start,grasp:motion[12][0],pull:p.pull,travel:motion.at(-1)[2],
    totals,first:at(v,arrival).cur?.code,stable:hash(positions),motion:hash(motion),
    maxComponentError:Math.max(...distance),sameRulesThrough:before(v).at(-1).witness.t};
}

export function sounds(beats,p){
  const at=t=>beats.find(b=>b.witness.t===t);
  const near=beats.filter(b=>b.witness.t>=33&&b.witness.sound.some(s=>s.self));
  const steps=type=>near.filter(b=>b.witness.sound.some(s=>s.self&&s.what===type)).map(b=>b.witness.t);
  const run=steps('run'),sneak=steps('sneak');
  eq(run,[33.25,33.5,33.75,34,34.25]);eq(near.length,run.length+sneak.length);
  eq(sneak,interval(1,8).map(i=>run.at(-1)+rules.dt*i));
  eq([at(32.75).broken,at(32.75).witness.sound[0].what,at(33).witness.player],[true,'thrown',false]);
  eq(near.filter(b=>b.witness.t===b.witness.heard).map(b=>b.witness.t),run);
  const entry=beats.filter(b=>b.events.some(q=>q.type==='hide'));
  eq(entry.length,1);
  const b=entry[0],i=beats.indexOf(b),last=beats.at(-1),w=b.witness,previous=beats[i-1].witness;
  const [noise]=w.sound;
  eq([w.sound.length,noise.hide,noise.byPlayer,!!noise.self,noise.loud,noise.r,w.hidden],
     [1,7,true,false,false,rules.listener.hearSneak,7]);
  const path=world.paths.row(previous.node)[noise.node]/100,heard=w.heard===w.t;
  eq(heard,path<=noise.r);eq([heard,w.hide,w.heard],[false,-1,run.at(-1)]);
  eq([b.step,b.witness.t,b.events.find(q=>q.type==='hide').hide],[p.close-1,39.25,'H8']);
  eq(beats.filter(b=>b.witness.entering>0).map(b=>b.step),interval(0,4).map(j=>p.pull+j*per));
  const turn=beats.find(b=>b.step>33.25*hz&&b.witness.mode==='search');
  eq([turn.witness.t,w.mode,last.caught,last.witness.t,last.witness.hidden],[36.75,'search',null,43.75,7]);
  assert(beats.slice(i).every(b=>b.witness.hidden===7&&!b.caught&&b.witness.heard===run.at(-1)));
  const nearest=rows=>rows.reduce((a,b)=>b.witness.dist<a.witness.dist?b:a).witness;
  const min=sub=>{const q=nearest(sub);return [q.t,round(q.dist)];};
  return {run,sneak,search:turn.witness.t,outside:min(beats.filter(b=>b.step>=p.arrived&&b.step<p.pull)),
    closure:{t:w.t,from:previous.node,node:noise.node,radius:noise.r,path,after:round(w.dist),heard},
    inside:min(beats.slice(i)),through:last.witness.t};
}

// Contrast is an image test, not recognition by a person. Keep the
// first difference, first change over the head and first contrast pass
// distinct. Never turn a sampled run into a continuous duration.
export function readView(v,p,photos){
  const view=sight(v,photos),{rows}=view;
  const outside=rows.filter(x=>x.phase==='free'),wait=outside.filter(x=>x.time<p.pull-24);
  const dense=wait.filter(x=>x.time>=36*hz&&x.time<=36*hz+3*per+1);
  eq(dense.map(x=>x.time),interval(36*hz,36*hz+3*per+1));
  eq(outside.at(-1).time,p.pull);
  const inside=rows.filter(x=>x.phase==='hidden');
  assert(outside.every(x=>x.beam&&!x.black)&&inside.every(x=>!x.black&&x.beam===(x.time===p.close)));
  for(const x of [...outside,...inside]){
    eq(x.delta.length,2);
    eq(x.signal,x.delta.every(([n])=>n>0));eq(x.head,x.delta.every(([,n])=>n>0));
    eq(x.contrast,x.delta.every(([,,,n,m])=>n>=12&&m>=16));eq(x.clears,x.head&&x.contrast);
  }
  const first=name=>wait.find(x=>x[name])?.time??null;
  const head=first('head'),pass=first('clears'),signal=first('signal');
  const latest=wait.findLast(x=>x.clears);
  const found=wait.filter(x=>x.clears);
  assert(pass!==null&&pass<p.pull-24,'no two-eye head and contrast sample before reaching');
  assert(at(v,pass).pulses===0&&at(v,pass).cur?.held!==true);
  const one=j=>wait.find(x=>x.delta[j][0])?.time??null;
  const reached=p.pull-24;
  // A complete run of consecutive photographs can be counted. Never
  // interpolate from the sparse later photos to extend its duration.
  const consecutive=[];
  for(const {time,clears} of dense){
    if(!clears)continue;
    const last=consecutive.at(-1);
    if(last&&last[1]===time-1)last[1]=time;
    else consecutive.push([time,time]);
  }
  eq(consecutive.flatMap(([lo,hi])=>interval(lo,hi)),dense.filter(x=>x.clears).map(x=>x.time));
  return {signal,head,pass,eyes:[one(0),one(1)],first:found[0].delta,last:latest.time,
    beforeReach:reached-pass,beforeGrip:p.pull-12-pass,beforePull:p.pull-pass,
    consecutive,stops:found.map(x=>x.time),whileHunting:found.filter(x=>x.actor==='hunt').map(x=>x.time),
    dense:[dense[0].time,dense.at(-1).time],throughReach:outside.filter(x=>x.time>=reached&&x.clears).map(x=>x.time),
    inside:inside.filter(x=>x.clears).map(x=>x.time)};
}

function negatives(item,fast,visible){
  const {v,photos,route:p}=item,checks=edits(item);
  const test=(label,source,edit,check)=>{
    const twin=structuredClone(source);edit(twin);
    assert.throws(()=>check(twin),{code:'ERR_ASSERTION'},label);
    checks.denied.push('clear:'+label);
  };
  const tracks=x=>walk(x,p,fast),audio=x=>sounds(x,p),eyes=x=>readView(v,p,x);
  test('run-click',v,q=>{at(q,p.leave+1).controls.left.buttons[3]=0;},tracks);
  test('no-centre',v,q=>{at(q,brake+centre).controls.left.axes[3]=.5;},tracks);
  test('full-tilt',v,q=>{at(q,p.arrived).controls.left.axes[3]=1;},tracks);
  test('lateral-skip',v,q=>{at(q,p.arrived-2).game.z+=.02;},tracks);
  test('early-pull',v,q=>{at(q,p.pull-1).pulses=1;},tracks);
  test('false-reach',v,q=>{at(q,p.pull).hand[2]+=.001;},tracks);
  test('changed-door-radius',v.beats,q=>{q.find(b=>b.step===p.close-1).witness.sound[0].r+=1;},audio);
  test('different-last-noise',v.beats,q=>{q.find(b=>b.step===p.close-1).witness.heard=35;},audio);
  test('missed-footfall',v.beats,q=>{q.find(b=>b.witness.t===34.5).witness.sound=[];},audio);
  const idx=photos.findIndex(s=>s.step===visible.pass);assert(idx>=0);
  test('missing-approach',photos,q=>{q.splice(idx,1);},eyes);
  test('wrong-contrast',photos,q=>{q[idx].eyes[1].grid.clears=false;},eyes);
  eq(hash([v,photos]),checks.unchanged);eq(new Set(checks.denied).size,checks.denied.length);
  return checks;
}

export async function escape(dir,early){
  const {press:p,a,b,result}=await preview(brake,pull);
  eq(p,clearPlan(brake,pull));eq([a.end[0],b.end[0]],[2640,2640]);
  const fast=get(early,'visit');
  eq(fast.record,'28b9cc34bc5ff21697a088f76764ec03af83de539e4d714cd7ebe74d149870c9');
  const item=await observe(dir,p),{v,proof,photos,view}=item;
  eq(v.mode,'clear');
  const delta=residuals(a.beats,v.beats);
  eq([v.interruption,v.final.phase,v.final.player.hidden,v.final.player.flashlight],[null,'night','H8',false]);
  eq(active(v).filter(r=>r.game.steps>=p.start&&darkAt(v,r.i)).map(r=>r.game.steps),interval(p.begin,p.close-1));
  eq(packets(v,p),proof.timing);
  const reached=walk(v,p,fast.data),hearing=sounds(v.beats,p),cue=warning(v),warningTime=responseTime(v,p);
  eq(hearing,sounds(a.beats,p));eq([result.open.caught,result.open.until],[null,43.75]);
  console.log('Control',JSON.stringify({reached,hearing,cue,warningTime,open:result.open}));
  console.log('Visit',JSON.stringify(proof));console.log('Eyes',JSON.stringify(view.rows));
  const visible=readView(v,p,photos);
  console.log('Window',JSON.stringify(visible));
  const [line]=await scan([['clear',p,dir]]);
  eq(line.record,proof.record);assert(Math.max(...line.first)<=visible.pass);
  const guard=negatives(item,fast.data,visible);
  return {result,reached,hearing,cue,warningTime,delta,visible,line,guard,frames:proof.timing.frames,
    firstDifferenceAfterRay:visible.signal-Math.max(...line.first),afterWarning:visible.pass-warningTime.firstDisplay};
}

// Test for competition with the prompt, without guessing which changes
// the text caused. Only use the stationary pose before the hand moves.
// Find bright locations in the projected board when the Listener is
// omitted, keeping only those present in EVERY sampled omission. Count
// which of these exact locations also change when the figure is back.
// Not OCR, not a second scene with the words removed, not a loss score.
export async function words(dir){
  const {data:v,record}=get(dir,'visit'),p=clearPlan(brake,pull),n=v.eye;
  eq([v.mode,n],['clear',320]);packets(v,p);
  const shots=v.shots.filter(s=>s.step>p.arrived&&s.step<pull-24);
  eq(shots.map(s=>s.step),[...interval(p.arrived+1,2206),2221,2236,2251,2255]);
  const anchor=v.log[shots[0].index],marks=[null,null],rows=[];
  for(const s of shots){
    const r=v.log[s.index];
    eq([r.head,r.board,r.prompt,r.edge.code,r.game.phase,r.pulses],
       [anchor.head,anchor.board,anchor.prompt,'H8','free',0]);
    eq(s.frames.map(f=>f.mask),[false,true,false]);
    assert(r.prompt.includes("Cleaner's cupboard")&&v.displays[s.index].samePNG);
    const [a,b,c]=await unpack(s,f=>read(join(dir,f)),n);
    assert(a.equals(c));
    const changes=marks.map((previous,e)=>{
      const print=ink(r,b,e);
      assert(print.whole&&print.hits>0);
      const [x0,y0,x1,y1]=print.box,here=new Set(),changed=new Set();
      for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
        const i=3*((2*y+e)*n+x);
        if(Math.min(b[i],b[i+1],b[i+2])<109)continue;
        const pos=y*n+x;
        here.add(pos);
        if(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2])changed.add(pos);
      }
      eq(here.size,print.hits);
      marks[e]=previous?new Set([...previous].filter(j=>here.has(j))):here;
      return changed;
    });
    rows.push({step:s.step,changes});
  }
  const stable=marks.map(m=>[...m]);
  assert(stable.every(s=>s.length>0));
  const trace=rows.map(({step,changes})=>[step,...stable.map((m,e)=>m.filter(i=>changes[e].has(i)).length)]);
  const both=trace.filter(([,l,r])=>l&&r).map(([s])=>s);
  return {record,stationary:shots.length,stable:stable.map(x=>x.length),
    both,trace,digest:hash([stable,trace])};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,early,...extra]=process.argv.slice(2);eq(extra,[]);
  if(dir==='words')console.log('Words',JSON.stringify(await words(early)));
  else console.log('Escape',JSON.stringify(await escape(dir,early)));
}
