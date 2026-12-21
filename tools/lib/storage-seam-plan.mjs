// R546–548. Two versions of the same H4 approach. A command stream,
// not an assigned player position. Use only the exact, named distribution.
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


export const original={
  game:'45adddf105b1fa1a037d0211114463d0f7a7c04b',tree:'73e0827455c7eb0eee0f0e71e0b4c68914a64615',
  asset:'assets/index-CE1p4uMh.js',js:'85d9df90784f1f8efd02e39ebaf24a5cedd9de75100634e46392812b60694223',
  html:'99a1a23adb788653a879172ef4dc43f52fea53546e3e519e035c0808b7e4de08',files:130,
  manifest:'6fec33120438630bec07f462fe1d17799916e04a98e5e5bcf239c5d5da774e2b'
};
export const edge=[28.4,1.05,2.3],target=[28.35,2.75],pitch=-36;
export const tapes={
  run:'e30f78e3ed7aee51f0cf8782c4acfb4d547988e4d0589e24782446af70966fb3',
  ease:'d9b2d17861f96b5f80cc7f31f2c182b60fb3f8114cf8661c95af987ca3cb40e8'
};
const eq=assert.deepEqual;

export async function museum(expected){
  const {files,summary}=await compile(expected.game,expected.tree);
  eq(summary,expected,'Wrong release, JavaScript, HTML or asset set');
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

export function walk(m,seed){
  const w=walker(m,seed),{b,n}=w;
  w.go(m.g.cell(...target));
  w.step({turn:[-b.yaw,pitch*Math.PI/180-b.pitch]});w.wait(m.period);
  const {steps:start,x,z,eye,yaw}=b,open=!!n.hideOpen[3];
  assert(Math.hypot(x-target[0],z-target[1],yaw)<1e-6);
  eq([b.focus?.kind,b.focus?.o?.code,b.focus?.open,b.torch,b.phase,n.jobs.length],['hide','H4',open,true,'free',0]);
  assert(!n.C.some(c=>c.awake));
  const plan={seed,start,hz:m.hz,period:m.period,eye,open,who:2,prompt:b.prompt,stats:w.stats()};
  return {keys:w.commands,plan};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const {m}=await museum(original);
 for(const s of [1,2,3,12])console.log(JSON.stringify(walk(m,s).plan));
}
