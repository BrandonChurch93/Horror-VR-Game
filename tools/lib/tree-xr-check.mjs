// R553–554. Validate the controller trace first. Then run an independent
// night with those planned inputs and compare rules, grips and both eyes.
// node tools/lib/tree-xr-check.mjs MODE DIRECTORY [MODE DIRECTORY ...]
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {driver} from './van-xr-live.mjs';
import {examine} from './van-xr-pixels.mjs';
import {hz,per,hash,sha,rules} from './listener-walk.mjs';
import {network,production,scriptFor,packed,strip} from './tree-xr-live.mjs';
import {route,modes,seed,eye} from './tree-xr-route.mjs';
import {run,compareRoles} from './tree-xr-replay.mjs';

const eq=assert.deepEqual;
const near=(a,b,id,tol=2e-6)=>assert(Math.abs(a-b)<=tol,id+': '+a+' vs '+b);
const degrees=180/Math.PI;
const copy=x=>JSON.parse(JSON.stringify(x));
// The browser and the headless controller reader take slightly different
// paths through the pose math. No slack for state, time, events, buttons,
// body position, or any field not named here. The angular limits are in
// degrees, distances in metres. See the paired numerical audit in R553.
const epsilon=new Map([
  ['rules.input.fx',3e-11],['rules.input.fy',3e-11],['rules.input.fup',3e-11],
  ['yaw',2e-14],['pitch',1.3e-6],['cur.d',1.2e-9],['cur.handle.2',1.2e-9],
  ['bar.2',1.2e-9],['panel.at.2',6e-10],['panel.wide',1.2e-9]
]);
function compare(a,b,id,path){
  if(Object.is(a,b))return;
  const key=id+' '+path;
  if(epsilon.has(path)){
    assert(Number.isFinite(a)&&Number.isFinite(b),key);
    return near(a,b,key,epsilon.get(path));
  }
  if(!b||typeof b!=='object')return eq(a,b,key);
  assert(a&&typeof a==='object'&&Array.isArray(a)===Array.isArray(b),key);
  if(Array.isArray(b))eq(a.length,b.length,key);
  eq(Object.keys(a).sort(),Object.keys(b).sort(),key);
  for(const k of Object.keys(b))compare(a[k],b[k],id,path+'.'+k);
}
function same(a,b,id){
  if(typeof b==='number')return near(a,b,id);
  if(!b||typeof b!=='object')return eq(a,b,id);
  assert(a&&typeof a==='object',id);
  eq(Object.keys(a).sort(),Object.keys(b).sort(),id);
  for(const k of Object.keys(b))same(a[k],b[k],id+'.'+k);
}
export function saved(dir,mode){
  const load=name=>{
    const f=join(dir,name+'.json.gz');eq(realpathSync(f),resolve(f));
    return read(f);
  };
  const bytes=load('visit'),early=load('observations'),v=JSON.parse(gunzipSync(bytes));
  const plan=route(mode);
  eq([v.query,v.mode,v.eye,v.iwer,v.commands,v.program],
     [plan.query,mode,eye,driver,hash(plan.rows),sha(scriptFor(plan))]);
  eq(sha(packed(v)),sha(bytes));eq(sha(packed(strip(v))),sha(early));
  assert(v.card&&v.version);
  return {v,plan,visit:sha(bytes),observations:sha(early)};
}
export function controls(v,p){
  let k=-hz;
  const timeline=p.rows.map(({n},i)=>{
    assert(Number.isSafeInteger(n)&&n>=(i<3?0:1)&&n<=hz);
    k+=n;
    eq([p.timeline[i].i,p.timeline[i].k],[i,Math.max(0,k)]);
    return {k,sample:p.payload.marks.includes(k)};
  });
  eq(timeline.filter(r=>r.sample).map(r=>r.k),p.payload.marks);
  eq(p.rows.slice(0,3).map(r=>[r.n,r.right.buttons[0]]),[[0,0],[60,0],[0,1]]);
  // As in van-xr-read, permit the last drawing to straddle a catch.
  // Reconstruct the closing packets from the scheduled offsets, not
  // the number of screenshots returned by the page.
  const {log,interruption:hit,first:f}=v;
  eq([v.stop,v.device,v.before],[null,'Meta Quest 3',{phase:'title',night:0}]);
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,seed,0,0,null,'office',[],null]);
  const origin=log[2].clock,last=hit?.i??p.rows.length-1,extra=[],shots=[];
  assert(Number.isSafeInteger(origin)&&origin>=hz&&last>=3&&last<p.rows.length);
  eq(!!hit,p.late);
  if(hit){
    let t=hit.catch.steps;
    assert(Number.isSafeInteger(t)&&t>=0&&t<p.rows[last].n);
    const r=log[last];
    eq(hit,{i:last,clock:r.clock,step:r.game.steps,phase:r.phase,t:r.t,result:r.result,catch:r.catch});
    eq([hit.step,hit.clock,timeline[last].k],[hit.t*hz+1,origin+hit.step+t,hit.step+t]);
    for(const k of p.after)if(k>t){extra.push({n:k-t,k});t=k;}
  }
  eq(log.length,last+1+extra.length);
  let count=log[0].count;assert(Number.isSafeInteger(count)&&count>0);
  for(const [i,r] of log.entries()){
    const e=extra[i-last-1],ended=!!hit&&i>=last;
    const sample=e?{...p.rows[last],n:e.n}:p.rows[i],at=e?hit.step+e.k:timeline[i].k;
    const step=ended?hit.step:Math.max(0,at),elapsed=ended?at-step:0;
    const phase=i<2||elapsed>=3*hz?'title':ended?'caught':'night';
    eq(r.controls,sample,'controller packet '+i);
    eq([r.i,r.phase,r.clock,r.count,r.game.steps,r.asked,r.nightSteps],
       [e?null:i,phase,origin+at,count,step,step,step],'picture '+i);
    eq([r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light],
       ['VR sticks and hands','visible',true,2,2,'quest',p.query.xrlight],'headset '+i);
    if(i>=2){
      const ticks=Math.ceil(step/per);
      eq([r.rule,r.t,r.result],[ticks-Number(ended),Math.max(0,ticks-1)*rules.dt,ended?hit.result:null]);
      eq(r.actors.map(c=>c.id),['statue','lamp','listener']);
    }
    if(phase==='caught'){
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.since,r.caught.black],
        [elapsed,2,'listener',+(elapsed/hz).toFixed(3),elapsed>Math.round((rules.stage.catch.turn+rules.stage.catch.face)*hz)]);
    }else{eq(r.catch,null);assert(!r.caught);}
    if(ended){
      eq(r.reports,log[last].reports);eq(r.reports.length,1);
      const q=r.reports[0];
      eq([q.night,q.seed,q.endT,q.reason,q.caughtBy,q.win],[1,seed,hit.t,'caught','listener',false]);
    }else eq(r.reports,[]);
    if(i>=3&&(ended||timeline[i].sample)){
      const label=e?'end-'+elapsed:ended?'interrupted':'step-'+step;
      const frames=phase==='night'||(phase==='caught'&&!r.caught.black)?3:1;
      shots.push([i,label,r.clock,step,frames]);count+=frames;
    }
    count++;
  }
  eq(v.shots.map(s=>[s.index,s.label,s.clock,s.step,s.frames.length]),shots);
  const r=log.at(-1);
  eq([v.final.phase,v.final.step,v.final.t,v.final.result,v.final.player,v.final.creatures],
    [r.phase,r.rule,r.t,r.result,r.player,r.actors]);
  eq(log.slice(3).filter(r=>r.controls.right.buttons[0]||r.controls.left.buttons[0]).length,0);
  return {origin,packets:last+1,after:extra.length,frames:shots.reduce((n,r)=>n+r[4],0),
    shots:shots.length,atEnd:r.clock,report:r.reports[0]?.line??null};
}
export const row=(v,p,label)=>{
  assert(Object.hasOwn(p.labels,label),label);
  const r=v.log.find((r,i)=>i>=2&&r.i!==null&&r.game.steps===p.labels[label]);
  assert(r,'missing '+label);return r;
};
function beat(b){
  const {t,guard,hidden,entering,mode,at,dist,heard}=b.witness;
  const {step,rule,phase,events,sounds,input,jobs}=b;
  return copy({step,rule,t,phase,guard,hidden,entering,mode,at,dist,heard,events,sounds,input,jobs});
}
export function replay(v,p,ref){
  const {beats,log,interruption:hit}=v,{summary:s}=ref;
  eq([!!hit,s.hand,s.slide,s.tape],[p.late,p.hand,p.slide,p.commands]);
  eq([beats.length,ref.beats.length],[Math.ceil(s.steps/per),Math.ceil(s.steps/per)]);
  for(const [i,b] of beats.entries()){
    eq([b.step,b.witness.t],[i*per,i*rules.dt]);
    compare(beat(b),ref.beats[i],'callback '+i,'rules');
  }
  // Compare the public session report in full. catchWhile is a private
  // simulator metric: check it separately against the observed body.
  eq([ref.publicResult,s.t,s.steps],[hit?.result??null,log.at(-1).t,log.at(-1).game.steps]);
  eq(ref.frames.length,(hit?.i??p.rows.length-1)-1);
  for(const f of ref.frames){
    const r=log[f.i],g=r.game,id=p.mode+' '+f.i;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[f.k,f.t,f.phase,f.pace,f.torch,f.tablet],id);
    eq([g.x,g.z],[f.x,f.z],id+' body');
    for(const k of ['yaw','pitch'])compare(g[k],f[k]*degrees,id,k);
    if(r.phase!=='night')continue;
    for(const k of ['pulses','last','near','cur','bar','inner','panel'])compare(r[k],f[k],id,k);
    eq(r.lines.join(' | ')||null,r.prompt);
    if(r.prompt)assert(r.board&&r.inside?.length===2);
  }
  const pulses=log.flatMap((r,i)=>i>2&&r.pulses>log[i-1].pulses?[[r.game.steps,r.game.phase]]:[]);
  eq(pulses,s.uses);eq(pulses,p.late?[[p.slide,'free']]:[[p.slide,'free'],[3761,'hidden']]);
  const alarm=ref.events.find(e=>e.type==='break');
  eq([s.offer,s.warning,alarm.t,alarm.job],[2481,39,26,'J4']);
  eq(ref.events.filter(e=>e.who==='listener'&&['aware','hunt'].includes(e.type)).map(e=>e.t),[39.25,39.5]);
  if(p.late){
    eq([hit.phase,hit.t,hit.result.caughtBy,s.result.catchWhile,hit.step],['caught',43.5,'listener','getting in',2611]);
    eq([log[hit.i].game.phase,log[hit.i].player.gettingIn,log[hit.i].player.hidden],['entering',true,null]);
  }else{
    eq(s.changes,[[2536,42.25,'entering'],[2611,43.5,'hidden'],[3766,62.75,'exiting'],[3811,63.5,'free']]);
    eq([s.steps,s.t,log.at(-1).game.phase],[3860,64.25,'free']);
    assert(ref.events.some(e=>e.type==='giveup'&&e.who==='listener'));
  }
  return {summary:s,events:ref.events,beats:beats.length,trace:hash(beats.map(beat)),
    controller:hash(log.map(r=>r.controls)),player:hash(log.map(r=>r.game))};
}
const distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
export function gesture(v,p){
  const get=k=>row(v,p,k),sign=p.hand==='left'?1:-1;
  const first=get('hover'),grasp=get('grasp'),fire=get('slide');
  eq([get('pipe').game.tablet,get('leave').game.tablet],[true,false]);
  eq([first.near,first.cur.held,grasp.cur.held,grasp.cur.spent],[true,false,true,false]);
  eq([first.game.steps,grasp.game.steps],[2504,2505]);
  const samples=[];
  function measure(label,mm,mode,held,pulses,spent){
    const r=get(label),c=r.cur,out=mode==='out';
    const id=p.mode+' '+label;
    eq([c.code,c.kind,c.mode,c.open,c.held,c.spent,r.pulses],['H15','soft',mode,true,held,spent,pulses],id);
    eq([r.gloves,r.drawn.drawn,r.fit.leftShown,r.fit.rightShown],['gloves','gloves',true,true],id);
    near(c.d,mm/1000,id);near(c.need,out ? .15 : .20,id);
    same(c.handle,out?r.inner:r.bar,id+' handle');
    if(!out){
      same(c.rest,[20.45,1.05,28.4-sign*.18],id+' rest');
      same(c.way,[0,0,sign],id+' direction');
      near(r.panel.wide,.36-c.d,id+' width');
      same(r.panel.at,[20.45,1.05,28.4+sign*c.d/2],id+' panel');
      eq(r.inner,null);
    }else eq([r.bar,r.panel],[null,null]);
    const delta=distance(r.hand,c.handle);
    samples.push({label,step:r.game.steps,mm:1000*c.d,offMm:1000*delta,
      held,spent,pulses,handle:c.handle,hand:r.hand,end:r.drawn.end,lines:r.lines,fit:r.inside?.map(e=>e.whole)});
  }
  for(const [k,n] of [['hover',0],['grasp',0],['still',0],['half',100],['short',199],['slide',200]])
    measure(k,n,'in',k!=='hover',+(k==='slide'),k==='slide');
  eq(fire.last,{code:'H15',mode:'in',kind:'soft',open:true,step:p.slide-1});
  near(1000*distance(get('short').hand,grasp.hand),199,'start to short',.01);
  near(1000*distance(fire.hand,grasp.hand),201,'start to slide',.01);
  if(!p.late){
    const swept=get('closed-slide'),back=get('back');
    eq(v.log.slice(grasp.i,back.i+1).every(r=>r.controls[p.hand].buttons[1]===1),true);
    near(1000*distance(swept.hand,back.hand),160,'held slide',.01);
    eq([get('release'),get('regrip')].map(r=>r.controls[p.hand].buttons[1]),[0,1]);
    for(const k of ['closed-slide','back','release'])measure(k,0,'out',false,1,false);
    measure('regrip',0,'out',true,1,false);
    measure('exit-short',149,'out',true,1,false);
    measure('exit-slide',150,'out',true,2,true);
    near(1000*distance(get('exit-slide').hand,get('regrip').hand),151,'exit move',.01);
  }
  return samples;
}
export function wholePair(a,b){
  // Both edges of the experiment have the same controller sampling
  // cadence and gaze. Only one free controller translates later.
  const pa=a.plan,pb=b.plan;
  eq([pa.hand,pa.late,pb.late,pa.query],[pb.hand,false,true,pb.query]);
  eq(pa.rows.length,pb.rows.length);
  const changes=[];
  for(const [i,r] of pa.rows.entries()){
    const s=pb.rows[i],h=pa.hand;
    eq({...r,[h]:{...r[h],pos:s[h].pos}},s);
    if(hash(r)!==hash(s))changes.push(pa.timeline[i].k);
  }
  eq(changes,Array.from({length:10},(_,i)=>2526+i));
  const last=b.v.interruption.i;
  const positions=({v})=>v.log.slice(2,last+1).filter(r=>r.game.steps<=pa.slide).map(r=>{
    const b=r.game;return [b.steps,b.x,b.z,b.yaw,b.pitch,b.pace,r.head];
  });
  eq(positions(a),positions(b));
  const prefix=x=>x.v.beats.filter(b=>b.step<pa.slide).map(beat);
  eq(prefix(a),prefix(b));
  return {hand:pa.hand,changes,through:positions(a).at(-1)[0],prefix:hash(prefix(a))};
}
export async function inspect(items){
  const build=await production(),{api}=await engine();
  try{
    const visits={},results=[],pairs=[],refs=new Map();
    for(const [mode,dir] of items){
      assert(modes.includes(mode)&&!visits[mode]);
      const data=saved(dir,mode),{v,plan:p}=data;
      const net=network(v,build),timing=controls(v,p);
      const ref=run(api,p);refs.set(mode,ref);
      const path=replay(v,p,ref),hand=gesture(v,p);
      const photos=await examine(v,dir);
      visits[mode]=data;
      results.push({mode,visit:data.visit,observations:data.observations,net,timing,
        version:v.version,card:v.card,path,hand,photos});
    }
    for(const [a,b] of [['left','later'],['right','right-later']])
      if(visits[a]&&visits[b])pairs.push(wholePair(visits[a],visits[b]));
    for(const [a,b] of [['left','right'],['later','right-later']]){
      if(!visits[a]||!visits[b])continue;
      for(const k of ['version','card','summary'])eq(visits[a].v[k],visits[b].v[k],k);
      const l=refs.get(a),r=refs.get(b);
      eq(l.steps,r.steps);eq(l.publicResult,r.publicResult);eq(l.summary.result,r.summary.result);
      compareRoles(l.beats,r.beats,l.steps);
      compareRoles(visits[a].v.beats,visits[b].v.beats,l.steps,{browser:true});
    }
    return {build:build.summary,results,pairs};
  }finally{build.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),items=[];
  assert(args.length&&args.length%2===0);while(args.length)items.push(args.splice(0,2));
  const report=await inspect(items);
  console.log(JSON.stringify(report));
  console.log('Verified tree XR',hash(report));
}
