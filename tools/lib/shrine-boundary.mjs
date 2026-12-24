// Regression from source, with no recordings, GPU, saved game or prior checkout:
// node tools/lib/shrine-boundary.mjs
import assert from 'node:assert/strict';
import {engine} from './dock-throw-replay.mjs';
import {hash,hz,per,rules,sim,world} from './listener-walk.mjs';
import {split,packets,dawn} from './daybreak-route.mjs';
import {play} from './relay-replay.mjs';
import {route} from './shrine-route.mjs';
import {isolated,managed} from './shrine-live.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual;
eq(process.argv.slice(2),[]);
eq([hz,per,rules.dt,XR.way.pull,packets],[60,15,.25,.2,1212]);
const {api}=await engine(),cases={},inputs={},results={},sight={};
const cadence={};
// finishEnter tests the Statue's navigation node BEFORE the creature's
// next advance. Its smoothed screen position and its walking distance
// to the guard are neither of the inputs to that test. Read consecutive
// rule callbacks; never write to the session or steer the hands here.
function watch(mode){
  if(!['save','seen'].includes(mode))return api;
  const snapshots=sight[mode]=[];
  const {node:target,code}=sim.hides[17];eq(code,'H18');
  const point=i=>[world.X[i],world.Y[i]];
  return {...api,makeFix(args){
    const fix=api.makeFix(args),{game}=args;
    let subscribed=false;
    return {...fix,frame(opts){
      fix.frame(opts);
      if(subscribed)return;
      subscribed=true;
      const n=game.session.night;
      game.session.onStep(()=>{
        const k=game.body.state.steps;
        if(k<41760||k>41790)return;
        const c=n.C[0],lit=n.playerLit();
        eq([c.id,c.awake,n.P.flash,n.P.tablet],['statue',true,false,false]);
        const distance=sim.eu(c.node,target),line=sim.los(c.node,target);
        const limit=lit?rules.statue.seeLit:rules.statue.seeDark;
        snapshots.push({k,from:point(c.node),to:point(target),distance,line,lit,limit,
          inSight:line&&distance<=limit,hidden:n.P.hidden,knows:c.knowsHide,mode:c.mode});
      });
    }};
  }};
}
for(const mode of ['control','early','late','miss','save','seen']){
  const p=inputs[mode]=route(mode);
  const a=await play(watch(mode),p),{summary:s,beats,steps,events,frames,publicResult:result}=a;
  const fix=beats.at(-1).jobs;
  eq(fix,[['J4',125.25],['J11',358.25],['J7',683.75]]);
  const trim=xs=>xs.filter(([k])=>k>split);
  const pulses=trim(s.uses),entry=trim(s.changes).map(([k,,state])=>[k,state]);
  const after=events.filter(e=>e.step>split&&e.type!=='aware');
  const first=type=>after.find(e=>e.type===type);
  const seen=first('found');
  if(seen)eq([seen.who,seen.hide,seen.how],['statue','H18','saw you get in']);
  const use=pulses[0]?.[0]??null,command=beats.filter(b=>b.step>split&&b.input.hide>=0);
  eq(command.map(b=>[b.step,b.input.hide]),use?[[Math.ceil(use/per)*per,17]]:[]);
  eq(pulses,use?[[use,'free']]:[]);
  if(use)eq(entry[0],[command[0].step+1,'entering']);
  if(entry.length===2)eq(entry[1],[entry[0][0]+Math.ceil(rules.player.hideEnter/rules.dt)*per,'hidden']);
  for(let j=split;j<steps.length;j++){
    const [x,z,,,pace,phase,,light,tablet]=steps[j],prev=steps[j-1];
    eq([light,tablet],[false,false]);
    if(phase==='free'){
      assert(['still','sneak'].includes(pace));
      assert(Math.hypot(x-prev[0],z-prev[1])*hz<=rules.player.sneak+1e-7);
    }
  }
  eq([result.jobsFixed,result.faultsAtEnd,result.win,result.caughtBy],
     [3,[],mode==='save',mode==='save'?null:'statue']);
  if(p.door.miss){
    const check=k=>frames.find(f=>f.k===k);
    const {start,grab}=p.door;
    eq([check(start).near,check(grab-3).near,check(grab).near],[false,true,true]);
    for(let k=start;k<grab;k++){
      const f=check(k);
      eq([p.rows[f.i].left.buttons[1],f.cur.held,f.cur.d,f.pulses],[+(k<grab-2),false,0,6]);
    }
    eq(check(grab).cur.held,true);
  }
  cases[mode]=[use,entry[0]?.[0]??null,entry[1]?.[0]??null,first('hunt')?.step??null,
    seen?.step??null,first('caught')?.step??null,s.steps];
  results[mode]={body:s.body,rules:s.rules,prefix:hash(steps.slice(0,split)),
    early:hash(beats.filter(b=>b.step<41700)),travel:frames.find(r=>r.k===41700)?.cur?.d??null};
  if(!['save','seen'].includes(mode))continue;
  // A skipped display is not a skipped rule. The normal turn to the
  // opening occurs on the first hidden display (R592), not at each
  // substep. Compare the exploratory tape to the browser schedule.
  const dense=await play(api,managed(mode));
  eq([dense.steps.length,dense.summary.rules,dense.summary.uses,dense.summary.changes],
     [steps.length,s.rules,s.uses,s.changes]);
  const firstHidden=xs=>xs.find(f=>f.k>split&&f.phase==='hidden').k;
  const start=firstHidden(dense.frames),last=firstHidden(frames),delta=[];
  eq([start,last],[entry[1][0],entry[1][0]+7]);
  for(const [i,row] of steps.entries()){
    const [x,z,yaw,...other]=row,[u,v,turn,...rest]=dense.steps[i];
    eq([x,z,...other],[u,v,...rest]);
    if(turn===yaw)continue;
    eq(row[5],'hidden');assert(Math.abs(Math.abs(turn-yaw)-Math.PI)<1e-8);
    delta.push(i+1);
  }
  eq(delta,Array.from({length:last-start},(_,j)=>start+j+1));
  eq(frames.filter(f=>f.k>=start&&f.k<last),[]);
  cadence[mode]={sparse:last,managed:start,yawOnly:delta,body:dense.summary.body};
}
eq(cases,{
  control:[null,null,null,41805,null,41925,41926],
  early:[41907,41911,null,41805,null,41910,41911],
  late:[41922,41926,null,41805,null,41925,41926],
  miss:[41922,41926,null,41805,null,41925,41926],
  save:[41700,41701,41776,null,null,null,dawn],
  seen:[41701,41716,41791,41790,41790,41910,41911]
});
eq(new Set(Object.values(results).map(r=>r.prefix)).size,1);
eq(results.late,results.miss);
eq(results.save.early,results.seen.early);
console.log('Sight',JSON.stringify(sight));
for(const [m,rows] of Object.entries(sight)){
  eq(rows.map(r=>r.k),[41760,41775,41790]);
  const i=rows.findIndex(r=>r.hidden===17),hit=m==='seen';
  eq(i,hit?2:1);
  const before=rows[i-1],after=rows[i];
  eq([before.hidden,before.knows,before.mode,before.lit,before.limit,before.inSight],
    [-1,-1,'patrol',false,rules.statue.seeDark,hit]);
  eq([after.k,after.lit,after.knows,after.mode],[cases[m][2]-1,false,hit?17:-1,hit?'open':'patrol']);
}
eq(sight.save.slice(0,2).map(r=>r.from),sight.seen.slice(0,2).map(r=>r.from));
for(const rows of Object.values(sight)){
  eq(rows.map(a=>a.line),[false,true,true]);
  eq(rows.map(a=>a.distance<=a.limit),[false,true,true]);
}
console.log('Cadence',JSON.stringify(cadence));
eq(results.save.travel,XR.way.pull);
const short=XR.way.pull-results.seen.travel;
assert(short>.0016&&short<.0017);
const {save,seen}=inputs,one=isolated(save,seen);
// Reject an extra stick movement or an extra grip press, even where
// the movement wouldn't change a catch or any of the chosen images.
const i=seen.timeline.find(q=>q.k===41700).i;
for(const change of [p=>p.rows[i].right.axes[2]=.01,p=>p.rows[i-1].left.buttons[1]=0]){
  const altered=structuredClone(seen);change(altered);
  assert.throws(()=>isolated(save,altered),assert.AssertionError);
}
console.log('Boundary',JSON.stringify({cases,one,short,delay:(cases.seen[1]-cases.save[1])/hz,results}));
console.log('Six controller routes matched; two extra inputs rejected.');
