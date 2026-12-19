// What happens on the NEXT squeeze? Replay the drop, then move only the
// open hand. The body chooses an item, the hand must be near it on the map.
// That contract is NOT a claim of 3D contact between glove and object.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {sha,digest} from './locker-night.mjs';
import {near,distance} from './xr-shelter-stick.mjs';
import {arcLength,below,end,limit} from './throw-line.mjs';
import {setup} from './throw-lab.mjs';
import {drive} from './throw-controls.mjs';
import {cases,key} from './throw-check.mjs';
import {matrix} from './throw-rendered.mjs';

const eq=assert.deepEqual,span=a=>[Math.min(...a),Math.max(...a)];
const [dir,path,out,mode,...extra]=process.argv.slice(2);
assert(dir&&path&&out&&!extra.length&&['--make','--read','--strict'].includes(mode));
const lab=await setup(dir);
try{
  const {m,api:{XR}}=lab,records=matrix(lab,path).records.map(r=>r.row),trials=[];
  for(const test of cases.filter(t=>t.kind==='drop')){
    const {code,method}=test,t={...test,quiet:false},baseline=drive(lab,t);
    const original=records.find(q=>q.key===key(test)),{i,height,breaks,flight}=baseline.row;
    eq(original.active,digest(baseline));
    const target=flight.at(-1),s=method==='left'?-1:1;
    const reach=XR.hand.reach+Math.max(0,m.body.makers[i].take-m.data.rules.hand.use);
    const fixed=baseline.commands.length-1;
    eq([baseline.states[fixed-1].label,baseline.states[fixed].label],['settled','again']);
    const received=[];
    for(const [pose,where,inside] of [
      ['unchanged',null,true],
      ['top',[0,height,end[2]],true],
      ['high',[0,1.17,end[2]],true],
      ['just in',[s*(reach-.001),1.17,end[2]],true],
      ['just out',[s*(reach+.001),height,end[2]],false]
    ]){
      const run=where?drive(lab,t,where):baseline;
      const {row,commands,states}=run;
      eq(commands.slice(0,fixed),baseline.commands.slice(0,fixed));eq(states.slice(0,fixed),baseline.states.slice(0,fixed));
      eq([row.events,row.voices,row.flight,row.physics],[baseline.row.events,baseline.row.voices,flight,baseline.row.physics]);
      const c=commands.at(-1),last=states.at(-1),prev=states.at(-2),hand=c.hand;
      const ground=arcLength(hand,target),accepted=inside&&!breaks;
      eq([row.steps-baseline.row.steps,c.label,c.grip,c.pace,c.step-prev.step,c.hand],
        [where?33:0,'again',true,'still',1,commands.at(-2).hand]);
      eq([ground<=reach,prev.holding,prev.broken,prev.air,prev.point,prev.eligible,prev.offered],
        [inside,-1,breaks,false,target,breaks?-1:i,accepted?i:-1]);
      if(where)near(ground,Math.abs(where[0]));
      eq([row.again,last.holding,last.air,last.broken],[accepted?i:-1,accepted?i:-1,false,breaks]);
      near(distance(last.point,accepted?below(hand,height):target),0);
      const rise=last.point[1]-target[1],jump=distance(target,last.point);
      if(pose==='top'||!accepted)near(jump,0);
      if(accepted&&pose==='high'){near(jump,1.17-height);near(jump,rise);}
      received.push({pose,ground,y:hand[1],accepted,rise,jump,point:last.point,receipt:digest(run)});
    }
    trials.push({key:key(test),reach,breaks,height,target,received});
  }
  const intact=trials.filter(t=>!t.breaks),shards=trials.filter(t=>t.breaks);
  const q=(p,k)=>span(intact.map(t=>t.received.find(v=>v.pose===p)[k]));
  const swings=records.filter(r=>r.method!=='mouse'&&r.kind==='open');
  const clicks=records.filter(r=>r.method==='mouse');
  const flags={handOrigin:swings.filter(r=>!(r.arc.oldMiss<limit)).map(r=>r.key),
    mouseOrigin:clicks.filter(r=>r.arc.gap>1e-7).map(r=>r.key)};
  eq([trials.length,shards.length,intact.length,flags.handOrigin.length,flags.mouseOrigin.length],[18,10,8,18,18]);
  const extraRuns=trials.reduce((n,t)=>n+t.received.length-1,0);
  const report={matrix:sha(read(path)),flags,trials,stats:{extraRuns,shards:shards.length,intact:intact.length,
    normalRise:q('unchanged','rise'),normalTravel:q('unchanged','jump'),horizontal:q('unchanged','ground'),
    low:q('top','jump'),high:q('high','jump'),in:q('just in','ground'),out:q('just out','ground')}};
  if(mode==='--make')write(out,JSON.stringify(report)+'\n',{flag:'wx'});
  eq(JSON.parse(read(out)),report);
  console.log('Same pose before and on the grip, 5 variants per drop',JSON.stringify(report.stats));
  console.log('Fresh grip SHA-256',sha(read(out)));
  console.log('R413/R26 FAIL',flags.handOrigin.length,'of',swings.length,'clear swings using the hand prediction');
  console.log('R456 FAIL',flags.mouseOrigin.length,'of',clicks.length,'mouse launches discontinuous');
  if(mode==='--strict'&&Object.values(flags).some(rows=>rows.length))process.exitCode=2;
}finally{await lab.close();}
