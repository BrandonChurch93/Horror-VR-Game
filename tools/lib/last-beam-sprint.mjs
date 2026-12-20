// Next question after R478. Model forecasts ONLY. No saved visit, pose
// override or injected outcome. Try the same sprint at three input times.
// node tools/lib/last-beam-sprint.mjs GAME
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {glance} from './last-beam-glance.mjs';
import {model,simulate,hz,period} from './last-beam-plan.mjs';
import {digest} from './locker-night.mjs';

const eq=assert.deepEqual,down=k=>['keydown',k],up=k=>['keyup',k];
const turn=(x,y=0)=>['mousemove',x,y];
export const starts=[575.5,575.75,576];
export function sprint(seconds){
  assert(starts.includes(seconds));
  const {commands,off}=glance(),begin=seconds*hz;
  // If earlier at the corner, include the 66 px course correction
  // normally sent at 575.75. Turn right in two parts, strafe then run
  // forward. Release Shift first. Walk the last quarter second and
  // press E. Never consult the player's position to choose an input.
  const path=[
    [0,[up('KeyS'),up('KeyZ'),down('ShiftLeft'),down('KeyD'),turn(714+(seconds<=575.75?66:0))]],
    [1,[up('KeyD'),down('KeyW'),turn(714)]],
    [2,[turn(-357)]],[3,[turn(-119)]],
    [10,[up('ShiftLeft')]],[11,[up('KeyW'),turn(-25,219),down('KeyE')]],
    [12,[up('KeyE')]]
  ];
  const changed=[...commands.filter(([k])=>k<begin),...path.map(([t,c])=>[begin+t*period,c]),
    ...commands.filter(([k])=>k>=42990)];
  assert(changed.every(([k],i)=>k%period===0&&(!i||changed[i-1][0]<k)));
  for(const key of ['KeyF','Tab']){
    const list=a=>a.filter(([,events])=>events.some(e=>e[1]===key));
    eq(list(changed),list(commands));
  }
  return {commands:changed,off,begin};
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [dir,...args]=process.argv.slice(2);eq(args,[]);
  const m=await model(dir);
  try{
    const ref=simulate(m,glance());eq([ref.summary.t,ref.summary.result.caughtBy],[577.25,'lamp']);
    for(const t of starts){
      const plan=sprint(t),{begin,commands}=plan,y=simulate(m,plan);
      eq(digest(y.traces.slice(0,begin)),digest(ref.traces.slice(0,begin)));
      eq(y.senses.slice(0,begin/period+1),ref.senses.slice(0,begin/period+1));
      const trail=y.beats.flatMap((v,i)=>{
        if(v.t<t||v.t>t+5)return [];
        const s=y.senses[i];
        return [[v.t,...v.pose.slice(0,2),v.pose[5],v.pose[6],s.seen,s.mode,+s.direct.toFixed(3)]];
      });
      console.log('SIMULATION',JSON.stringify({seconds:t,begin,first:begin+1,digest:digest(commands),
        planned:commands.length,used:y.commands.length,steps:y.traces.length,result:y.summary.result,
        events:y.story.filter(e=>e.t>=571),changes:y.summary.changes.filter(e=>e[0]>=begin)}));
      console.log('Route',JSON.stringify(trail));
    }
  }finally{m.pkg.site.clean();}
}
