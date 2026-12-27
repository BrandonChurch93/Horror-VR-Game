// R750. From the second release through contact, check every pose,
// including the turn, walking backwards and the entire stick sprint.
// This counts opaque triangles, not brightness or headset visibility.
// node tools/lib/unhook-sight.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {prepare} from './caddy-route.mjs';
import {hash,hz} from './listener-walk.mjs';
import {copy} from './unhook-copy.mjs';
import {chase} from './unhook-wake.mjs';
import {stereo} from './unhook-plates.mjs';

const eq=assert.deepStrictEqual,first=3285,start=3451,common=3511;
const parts=['body','head','jaw','ear0','ear1','front0','front1','rear0','rear1'];
const sum=o=>Object.values(o).reduce((s,x)=>s+x,0);
function compact(m){
  const face=parts.map(k=>m.count[k]??0);
  eq(m.through,sum(face));eq(m.through,m.all);
  eq(sum(m.cover),m.behind);eq(m.projected,face[1]+sum(m.overHead));
  eq(m.opening,0);eq(m.gripOver,{});
  return {n:m.through,head:face[1],ears:face[3]+face[4],jaw:face[2],face,
    behind:m.behind,cover:m.cover,overHead:m.overHead,mask:m.mask};
}

// Keep one-eye slivers as one-eye slivers. Record closed intervals
// for each side rather than treating an isolated pixel as continuous.
function spans(rows,feature,i){
  const runs=[];
  for(const {step,eyes} of rows){
    if(!(i===2?eyes.every(e=>e[feature]):eyes[i][feature]))continue;
    const prev=runs.at(-1);
    if(prev&&prev[1]===step-1)prev[1]=step;
    else runs.push([step,step]);
  }
  return runs;
}
const windows=rows=>Object.fromEntries(['n','head','ears','jaw'].map(k=>[k,[0,1,2].map(i=>spans(rows,k,i))]));
async function trace(pool,g,viewer,late){
  const tag=late?'late':'early',end=late?common:3616,cache=viewer.batches();
  const rows=[],poses=[],lenses=[],samples={},all=[];
  const {record}=await chase(pool,g,'left',late,'run',q=>{
    const step=q.b.steps;
    if(step<first||step>end)return;
    eq(step,first+rows.length);
    const {notes:n}=viewer.frame(q,cache,false);
    const eyes=n.marks.map(compact);
    const pose=hash([n.guard,n.head,n.lenses]);
    if(step<=common)lenses.push(pose);
    poses.push(hash(n));
    rows.push({step,eyes});
    if(step===common||step===end)samples[step]=hash(n);
    if(step%30===0)console.log('Checked',tag,step,eyes.map(e=>e.n).join('/'));
    for(const e of eyes)all.push(e);
  });
  eq(rows.length,end-first+1);eq(record.run.result.endT,(end-1)/hz);
  const sprint=rows.slice(start-first,common-first+1),view=windows(rows);
  eq(sprint.length,61);
  const at=s=>rows[s-first].eyes;
  const points=new Set([first,start-1,start,3481,3496,common-1,common,end]);
  for(const key of ['n','head'])for(const list of view[key])for(const [a,b] of list){
    for(const s of [a-1,a,b,b+1])if(s>=first&&s<=end)points.add(s);
  }
  const selected=[...points].sort((a,b)=>a-b).map(s=>[s,at(s).map(({mask,...m})=>m)]);
  assert(at(end).every(e=>e.head&&e.jaw&&e.face[3]&&e.face[4]));
  eq(at(common).map(e=>e.n),late?[9046,10000]:[434,443]);
  const result={tag,first,start,end,total:rows.length,commonPath:hash(lenses),
    input:record.tape,replay:hash(record),frames:hash(poses),samples,view,sprint:windows(sprint),
    raysAtCreature:all.reduce((n,e)=>n+e.n,0),selected};
  console.log('Sight',tag,hash(result),JSON.stringify(result));
  return result;
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const pool=await prepare(),g=await copy(),viewer=await stereo();
  const early=await trace(pool,g,viewer,false),late=await trace(pool,g,viewer,true);
  eq(early.commonPath,late.commonPath);
  assert.notEqual(early.samples[common],late.samples[common]);
  console.log('Sightline',early.total+late.total,hash({early,late}));
}
