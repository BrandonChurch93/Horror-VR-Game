// R559. Keep the original successful chase AND the controller commands
// beyond the tree. A quiet arrival does not prove a repair or an escape.
// Standalone Node check, with room geometry, not a rendered headset run.
import assert from 'node:assert/strict';
import {onward,apparatus,findings} from './tree-xr-pipe.mjs';
import {device} from './tree-xr-device.mjs';
import {engine} from './dock-throw-replay.mjs';
import {hash,hz,per} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,{api}=await engine();
const prefix={
  left:'08696866325654aeb5a6898b99aeb4b83d72d96296dd8edcdf6f3603215d502e',
  right:'2fd84b979d28bb352df66ee741be597e8f4171ce96d62a93646b7f159c368040'
};
// Wait outside AFTER clearing the trunk, not additional time hidden.
// Columns: wait, earned work, last rules time, cause of loss or null.
const waits=[
  [0,5.5,121.25,'fix'],[1,5,121.75,'fix'],[2,4.5,122.25,'fix'],
  [3,4.75,123.5,'fix'],[4,5,124.75,'fix'],[5,5.75,126.5,'fix'],
  [7.5,6,130.5,'idle'],[10,6,154.75,null],[15,0,103,'travel'],
  [20,0,104.75,'travel'],[30,6,174.75,null],[40,6,184.75,null]
];
const controls=[
  ['quiet',0,125,null],['still',.5,144.75,null],['reverse',.25,144.75,null],
  ['open',0,144.75,null],['retake',4,121.25,'fix']
];
const cases=[...waits.map(row=>['sneak',...row]),...controls.map(([id,...row])=>[id,0,...row])];
const report=[];
for(const [id,seconds,work,t,caught] of cases){
  const quiet=id==='quiet',kind=quiet?'sneak':id,delay=seconds*hz;
  const fixed=work===6?121.75+seconds:-1,arrived=caught!=='travel';
  const pair=[];
  for(const h of ['left','right']){
    const p=onward(h,kind,{path:'corners',delay,quiet});
    const {labels:L,rows,timeline}=p;
    eq([p.prefix,p.tree,hash(rows.slice(0,p.prefix)),L['outside-again']],[137,prefix[h],prefix[h],3860]);
    const base=onward(h,'sneak',{path:'corners'});
    const unchanged=rows.filter((_,i)=>!delay||timeline[i].k<=L.settle5||timeline[i].k>L['wait-outside']);
    if(id==='sneak')eq(unchanged,base.rows);
    else eq(rows.slice(0,1+timeline.findIndex(x=>x.k===L.valve)),
      base.rows.slice(0,1+base.timeline.findIndex(x=>x.k===base.labels.valve)));
    const play=await apparatus({api:device(api,h)}),v=play(p),a=findings(v);
    eq(hash(v.steps.slice(0,3860)),'11b7d2b94f3bcdb1b759a0748e66ecebd3773d2d2fd90783d82a06d4a6866cce');
    eq(v.summary.changes,[[2536,42.25,'entering'],[2611,43.5,'hidden'],[3766,62.75,'exiting'],[3811,63.5,'free']]);
    eq(v.summary.uses.filter(([k])=>k<=3860),[[2535,'free'],[3761,'hidden']]);
    eq([a.work,a.at,a.repaired],[work,t,fixed]);
    if(caught)eq([a.result.caughtBy,a.result.catchWhile,a.result.tCatch,a.result.jobsFixed],
      ['listener',caught,t,+(fixed!==-1)]);
    else {eq(a.result,null);eq(a.steps,timeline.at(-1).k);}
    const valve=a.marks.valve;
    eq(!!valve,arrived);
    if(arrived){
      eq([valve.k,valve.t,valve.focus,valve.torch,valve.tablet,valve.pace],
        [6911+delay,115+seconds,'J4',false,false,'still']);
      assert(Math.hypot(valve.x-16.35,valve.z-.95,valve.yaw)<1e-9);
      eq([a.first.worked,a.first.job,a.first.wet],[0,-1,[1,5]]);
    }
    eq((a.fixing?.[0]??0)*per,work*hz);
    eq(a.events.filter(e=>e.type==='fixed').map(e=>[e.t,e.job]),fixed<0?[]:[[fixed,'J4']]);
    eq(!!a.hold,arrived&&!quiet&&kind!=='open');
    for(const r of v.log){
      assert(!r.light.held);
      const done=fixed>=0&&r.t>=fixed;
      eq(r.wet,done?[]:[1,5]);
      eq(r.job,done?fixed:-1);
      if(done)eq(r.worked,6);
    }
    if(fixed>=0){
      eq(a.fixing,[24,116+seconds,fixed]);
      eq([a.mechanism,a.marks['after-wheel'].tablet],[120,true]);
      if(!caught)eq([a.marks.wait.tablet,a.marks.wait.t],[false,t]);
      if(seconds===10)eq(a.events.filter(e=>e.type==='giveup').map(e=>e.t),[145.25]);
    }else assert(a.mechanism<120);
    if(quiet||kind==='open')eq([a.hold,a.mechanism,a.pursuit],[null,0,null]);
    if(kind==='still'||kind==='reverse')eq(a.clockwise,0);
    if(kind==='retake'){
      const grip=name=>v.log.find(r=>r.k===L[name]).free.held;
      eq(['half-turn-wheel','open-hand','retake-rim','hold-rim'].map(grip),[true,false,true,true]);
    }
    pair.push({hand:h,commands:a.commands,wheel:a.wheel,rules:a.rules,body:a.body,
      outcome:[valve?.t??null,a.work,a.repaired,a.at,a.result?.catchWhile??null],
      events:a.events.map(e=>[e.t,e.type]),fixing:a.fixing,water:v.log.at(-1).wet});
  }
  const common=({body,outcome,events,fixing,water})=>({body,outcome,events,fixing,water});
  eq(common(pair[0]),common(pair[1]));
  assert.notEqual(pair[0].commands,pair[1].commands);
  report.push({id,seconds,pair});
}
console.log(JSON.stringify(report));
console.log('Verified wheel control',hash(report));
