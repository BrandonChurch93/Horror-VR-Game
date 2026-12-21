// R539: two ordinary first pipe faults. Find the guard's route by walking
// the free grid. Feed only controls to the game, never a pose or an actor.
// node tools/lib/storage-cover-plan.mjs
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {world} from './tablet-watch-plan.mjs';
import {survey} from './patrol-map.mjs';
import {run,visits} from './fault-route.mjs';
import {walker} from './shelter-route.mjs';
import {digest} from './locker-night.mjs';
import {compile} from './stride-live.mjs';

export const game='351966c327fef760e57dac79214752362a14ee46';
export const tree='d7c5733a93896f4e1a4e22f95bde148f14ea9ed2';
export const nights={lamp:{seed:2,wait:24,who:1},listener:{seed:666,wait:66,who:2}};
export const legs=[[26.75,.95],[26.75,2.75],[28.35,2.75]];
const eq=assert.deepEqual;
export async function prepare(){
  const {files,summary}=await compile(game,tree);
  eq(summary.manifest,'17f4244e75f2c6e877d071809705ee53b2139dea1abe6fcad278564ffef8e567');
  const fixture={root:process.cwd(),load:p=>import(pathToFileURL(resolve(p)).href),
    read:p=>p.startsWith('dist/')?files.get(p.slice(5)).b:read(p)};
  const data=await world(fixture),g=survey(fixture,data);
  const {BODY_HZ:hz,BODY_PER_RULE:period}=await fixture.load('src/core/time.js');
  const {XR:xr}=await fixture.load('src/xr/numbers.js');
  eq([hz,period,xr.turn.smooth,xr.turn.mode,xr.dark.cut],[60,15,90,'smooth',.3]);
  // Same cardinal paths as in the first J4 visit, including the way back
  // from the gallery. Collapse straight runs, not corners.
  function route(a,b){
    const parent=new Int32Array(g.adj.length).fill(-1),queue=[a];parent[a]=a;
    for(let i=0;i<queue.length&&parent[b]===-1;i++){
      const k=queue[i];
      for(let j=0;j<g.along.length;j++)if(g.adj[k]&(1<<j)){
        const q=k+g.along[j];if(parent[q]<0){parent[q]=k;queue.push(q);}
      }
    }
    const cells=[b];assert(parent[b]>=0);
    while(cells.at(-1)!==a)cells.push(parent[cells.at(-1)]);
    cells.reverse();
    return cells.filter((k,i)=>i&&(i+1===cells.length||k-cells[i-1]!==cells[i+1]-k));
  }
  const m={data,g,hz,period,route,xr};
  const baseline=run(m,visits.find(v=>v.code==='J4'));
  eq(digest(baseline.commands),'c3c7fa73dd972f84736f133ab97951c7b41b23ae02fdf0fedc5a955dc357df12');
  return {m,files,summary,baseline};
}

export function approach({m,baseline},name){
  const spec=nights[name],{seed,wait,who}=spec,{data,hz,period,xr}=m;
  const {commands:tape,row:{shots}}=baseline;
  const {s,n,b,step,commands}=walker(m,seed),r=data.rules;
  eq([n.order[0],n.hideOpen[2],n.hideOpen[3]],[who,0,1]);
  const before=Math.ceil(n.jobTimes[0]/r.dt)*period;
  const seen=shots.break+hz,shift=before-shots.before+wait*hz;
  const start=shots.red-20+shift,ready=shots.ready+shift;
  // Only the length of the two stops changes between the two nights. The
  // first is before the alert, the second just after lowering the tablet.
  const send=c=>step({...c,screen:c.tablet});
  for(let i=0;i<before;i++)send(tape[Math.min(i,shots.before-1)]);
  eq([n.jobs.length,b.tablet,b.pace],[0,false,'still']);
  for(const c of tape.slice(shots.before,seen))send(c);
  eq([n.jobs[0].code,n.jobs[0].brokeAt,b.tablet,b.pace],['J4',before/hz,false,'still']);
  eq(tape[seen-1].move,[0,0]);
  for(let i=0;i<wait*hz;i++)send(tape[seen-1]);
  for(const c of tape.slice(seen,shots.ready))send(c);
  assert(!s.over&&b.torch&&b.focus.o.code==='J4'&&b.steps===ready);
  assert(Math.hypot(b.x-16.35,b.z-.95)<1e-7);
  const keys=commands.slice(0,start),sequence=digest(keys);
  const routes=legs.map(([x,z],i)=>{
    const [a,c]=i?legs[i-1]:[b.x,b.z];
    const length=Math.hypot(x-a,z-c);
    const counts=Object.fromEntries(['run','sneak'].map(p=>{
      const k=length*hz/r.player[p];assert(Math.abs(k-Math.round(k))<1e-7);
      return [p,Math.round(k)];
    }));
    return {x,z,length,counts};
  });
  const plan={name,...spec,hz,period,start,ready,sequence,before,walk:n.jobs[0].walk,
    current:[b.x,b.z,b.yaw,b.pitch],routes,eye:r.hand.eye,
    speed:r.player,cut:xr.dark.cut,turn:xr.turn.smooth,arc:xr.fix.jobs.J4.turn/24,
    hiding:r.player.hideEnter,open:s.state().hides,
    path:commands.reduce((sum,c)=>sum+Math.hypot(...c.move)*r.player[c.pace]/hz,0)};
  return {keys,plan};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const pack=await prepare();
  for(const name of Object.keys(nights))console.log(JSON.stringify(approach(pack,name).plan));
}
