// R506. No browser or altered game. Verify the R505 control first, and
// compare all controller samples and night ticks before reading any masks.
// node tools/lib/tablet-motion-read.mjs early|full R505_DIRECTORY NEW_DIRECTORY
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {target} from './case-green-live.mjs';
import {inspect} from './case-finish-read.mjs';
import {verify} from './case-finish-check.mjs';
import {events} from './van-xr-read.mjs';
import {expanded,interval} from './doorway-route.mjs';
import {hash,sha,per,rules,hz} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {plan,program,visits} from './tablet-motion-live.mjs';
import {install} from './tablet-motion-observer.mjs';
import {load} from './tablet-motion-store.mjs';
import {shot,feeds} from './tablet-motion-pixels.mjs';

const eq=assert.deepEqual;
const stock={
  early:'c2b3a62d4c7d54365b3bc77f3348314a329ffca91d983d188c8fc9495ae1cd4b',
  full:'80887741216a0cfe30794dac9cea0e4438801e0f287ecbe035e3ecb2bdb08cc6'
};
export function assets(v){
  eq(v.summary,target);
  eq([v.script,v.stop,v.errors,v.failed,v.blocked],[target.js,null,[],[],[]]);
  eq([v.device,v.version,v.query.sound],['Meta Quest 3','159.0.8154.6',0]);
  const iwer=readFileSync('node_modules/iwer/build/iwer.min.js');
  eq(v.iwer,sha(iwer));eq(v.init,sha(iwer.toString()+'\n;('+install.toString()+')();'));
  assert(v.card.includes('SwiftShader'));
  const seen=new Map();
  for(const r of v.requests){
    const url=r.key==='index.html'?'/?'+new URLSearchParams(v.query):'/'+r.key;
    eq([r.url,r.method,r.status,r.rejected],[url,'GET',200,null]);
    assert(r.n>0&&/^[0-9a-f]{64}$/.test(r.hash));
    if(seen.has(r.key)){assert(/^assets\/sight-[-\w]+\.u8$/.test(r.key));eq(seen.get(r.key),r);}
    seen.set(r.key,r);
  }
  eq([seen.size,seen.get(target.asset).hash,seen.get('index.html').hash],[120,target.js,target.html]);
  assert(v.requests.length<=121);
  seen.delete('index.html');seen.delete(target.asset);
  eq(hash([...seen].sort()),'f5c18238cdf9a40a1dd38a8ac3b3f7745c498614c930090a9e31a3cda0034b02');
}
// XR samples swing once per display, not per body step. A long packet
// resets the estimator; one-step packets preserve its history. Check
// each of the two real schedules. Only the empty-hand history may differ.
export function handHistory(log,i){
  const r=log[i],k=r.game.steps;
  eq([hz,XR.swing.over,XR.swing.late],[60,.06,.1]);
  let j=i;
  while(j>0&&k-log[j].game.steps<hz*XR.swing.over){
    const d=log[j].game.steps-log[j-1].game.steps;
    assert(d>0);eq(d,log[j].controls.n);
    if(d>hz*XR.swing.late)break;
    j--;
  }
  const a=log[j],span=k-a.game.steps,time=span/hz;
  for(const t of log.slice(j,i+1)){
    eq(t.controls.left.rot,r.controls.left.rot);
    eq([t.game.holding,t.controls.left.buttons[1],t.wish.grab,t.intent.throw],[-1,0,false,false]);
  }
  // Unchanged orientation: the offset from controller to grip cancels.
  // IWER rounds each position independently to single precision.
  const delta=r.controls.left.pos.map((x,n)=>x-a.controls.left.pos[n]);
  const velocity=delta.map(d=>time?d/time:0),near=(a,b,t)=>assert(Math.abs(a-b)<=t,k+' swing '+a+' vs '+b);
  near(r.swing.over,time,1e-10);near(r.swing.far,Math.hypot(...delta),3e-7);
  near(r.swing.speed,Math.hypot(...velocity),2e-5);
  eq(Object.keys(r.swing).sort(),['far','over','speed','v']);eq(r.swing.v.length,3);
  velocity.forEach((x,n)=>near(r.swing.v[n],x,2e-5));
  return span;
}
export function timeline(v,base,p){
  assets(v);
  for(const k of ['summary','script','iwer','query','version','card','eye','device','mode','before','first',
    'stop','interruption','final'])eq(v[k],base[k],k);
  eq([v.commands,v.program],[p.commands,sha(program(p))]);
  eq([v.beats.length,base.beats.length,v.log.length,v.displays.length,v.eye,per],[497,497,596,596,320,15]);
  eq(v.beats,base.beats,'changing the display cadence affected the night');
  const cmds=v.log.map(r=>r.controls);
  eq(cmds,p.payload.rows);eq(hash(cmds),p.commands);
  eq(hash(expanded(cmds)),p.held);eq(expanded(cmds),expanded(base.log.map(r=>r.controls)));
  const {ticks}=events(v),check=verify(v,true);eq(ticks,497);
  const offset=v.log[2].clock,marks=p.payload.marks;
  let count=v.log[0].count,index=0,j=0;
  eq(marks,visits.flat());eq(v.shots.map(s=>s.step),marks);
  const changes=[],titles=[],history=[];
  for(const [i,r] of v.log.entries()){
    const {k,sample}=p.timeline[i],step=Math.max(0,k),d=v.displays[i],phase=i<2?'title':'night';
    eq([r.i,r.clock,r.count,r.game.steps,r.asked,r.nightSteps,r.phase,r.views,r.wish.hands,
      r.seen,r.present,r.source,r.tier,r.light,r.reports,r.catch],
      [i,offset+k,count,step,step,step,phase,2,2,'visible',true,'VR sticks and hands','quest','right',[],null]);
    if(i>=2){
      eq([r.rule,r.t,r.result],[Math.ceil(step/per),Math.max(0,Math.ceil(step/per)-1)*rules.dt,null]);
      eq(r.actors.map(a=>a.id),['statue','lamp','listener']);
    }
    eq([d.aligned,d.body,d.clock,d.count,d.phase,d.n,d.eyes.length],[true,step,r.clock,count,phase,r.controls.n,2]);
    for(const [e,q] of d.eyes.entries()){
      eq([q.eye,q.x,q.y,q.width,q.height],[e?'right':'left',320*e,0,320,320]);
      assert(q.mean>=0&&q.mean<=255&&q.lit>=0&&q.lit<=1&&/^[0-9a-f]{1,8}$/.test(q.hash));
    }
    if(sample){
      const s=v.shots[index++];
      eq([s.index,s.label,s.clock,s.step,r.veil.cut],[i,'step-'+k,r.clock,k,0]);
      eq(d.eyes,s.frames[0].gl);
      eq(d.samePNG,s.frames[0].image.png===s.frames[1].image.png);
      count+=s.frames.length-1;
    }else eq(d.samePNG,undefined);
    count++;
    const old=base.log[j];
    if(i>2&&old.game.steps!==step)continue;
    // A first-title glove can still be loading. Account for swing
    // explicitly, before comparing all other state at the common step.
    const sampled=hash(r.swing)!==hash(old.swing);
    if(sampled)history.push([k,handHistory(base.log,j),handHistory(v.log,i)]);
    const norm=(q,origin)=>{
      const {i,count,clock,controls,...out}=structuredClone(q);
      if(sampled)delete out.swing;
      eq(clock-origin,k);
      if(!i){
        titles.push(out.gloves);assert(['gloves','blocks'].includes(out.gloves));
        delete out.gloves;delete out.fit.lowest.left;delete out.fit.curls.right;
      }
      return out;
    };
    eq(norm(r,offset),norm(old,base.log[2].clock),'matched game state '+step);
    if(hash(d.eyes)!==hash(base.displays[j].eyes))changes.push(step);
    j++;
  }
  eq([j,index,v.log.at(-1).game.steps],[516,98,7444]);
  eq(history,[7203,7398].flatMap(k=>[[k,0,4],[k+1,1,4],...[7,10,13,16].map(d=>[k+d,6,4])]));
  return {offset,titles,motion:hash(v.beats),controls:p.held,commands:p.commands,ticks,
    matched:j,history,differentDisplays:changes,completion:check.charge.done};
}
export function spans(keys){
  const list=[];
  for(const k of keys){
    if(list.length&&list.at(-1)[1]+1===k)list.at(-1)[1]=k;
    else list.push([k,k]);
  }
  return list;
}
export function ranges(rows){
  const select=f=>spans(rows.filter(f).map(s=>s.k));
  return {movingDifference:select(r=>!r.moving),drawn:select(r=>r.drawn),up:select(r=>r.up),
    whole:select(r=>r.eyes.every(e=>e.whole)),repair:select(r=>r.repair),
    eyes:[0,1].map(i=>Object.fromEntries(['action','seconds'].map(name=>{
      const measured=rows.filter(r=>r.repair),read=r=>r.eyes[i][name];
      return [name,Object.fromEntries(['changed','picture','tiles','strip','rim','outside','header','job'].map(key=>{
        const value=q=>key==='header'?q.rows[0]:key==='job'?q.rows[1]:q[key];
        let peak=0;for(const r of measured)peak=Math.max(peak,value(read(r)));
        return [key,{steps:select(r=>r.repair&&value(read(r))>0),peak,
          firstPeak:peak?measured.find(r=>value(read(r))===peak).k:null}];
      }))];
    })))};
}
export function pictures(run){
  const {v,pixels}=run;
  const boardPasses=[],feedSteps=feeds(v,boardPasses);
  const rows=v.shots.map((s,i)=>shot(v,pixels,i));
  eq(rows.map(r=>r.k),[...interval(7172,7220),...interval(7367,7415)]);
  for(const row of rows){
    const a=row.k<7300?7173:7368,open=row.k>=a&&row.k<a+31,still=row.k>=a&&row.k<a+47;
    eq([row.up,row.drawn,row.repair],[open,still,v.mode==='early'&&a===7173]);
    if(row.repair)for(const e of row.eyes)assert(e.action.changed&&e.seconds.changed,'missing instruction or timer');
  }
  for(const first of [7173,7368]){
    const inc=rules.stage.feed.every,inside=feedSteps.filter(k=>k>=first&&k<first+48);
    eq(inside,interval(0,Math.floor(30/inc)).map(i=>first+i*inc));
  }
  return {feedSteps,boardPasses,rows,ranges:ranges(rows)};
}
export async function readCase(mode,old,dir){
  const control=await inspect(mode,old,target);
  eq(control.info.visit,stock[mode]);verify(control.v,true);
  const run=await load(dir),p=plan(mode);
  const timing=timeline(run.v,control.v,p),report=pictures(run);
  return {...run,control,p,timing,...report};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,3);
  const {v,visit,obs,timing,feedSteps,boardPasses,rows,ranges}=await readCase(...args);
  console.log('Verified',JSON.stringify({visit,obs,timing,feedSteps,boardPasses,requests:v.requests.length,ranges}));
  console.log('Samples',JSON.stringify(rows.filter(s=>[7172,7173,7184,7203,7204,7205,7206,7219,7220,7398].includes(s.k))));
}
