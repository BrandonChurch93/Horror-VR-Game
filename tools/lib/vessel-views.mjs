// R710. Stereo centres from the two controller runs, not a headset capture.
// node tools/lib/vessel-views.mjs [root]
import ok from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3,Quaternion,PerspectiveCamera} from 'three';
import {fixture} from './vessel-load.mjs';
import {pullPlan} from './amphora-inputs.mjs';
import {follow} from './dock-handoff.mjs';
import {hash} from './listener-walk.mjs';
import {meshes,raster,count} from './vessel-raster.mjs';
const eq=ok.deepStrictEqual;
// First two pairs are new. The other four have independent original
// projection counts from R509 (before the room occludes any pottery).
const pairs=[[11519,11519],[11527,11534],[11528,11536],[11535,11550],
  [11546,11572],[11555,11590]];
const reference=[[2611,2558,997,996],[4633,4359,1181,1178],[18,213,225,230],[0,0,0,0]];

export function eye(matrix,i){
  ok(i===0||i===1);
  const c=new PerspectiveCamera(90,1,.05,140);
  matrix.decompose(c.position,c.quaternion,c.scale);
  c.translateX((i-.5)*.063);c.updateMatrixWorld(true);
  return c;
}
function headPositions(instrument,id){
  const p=pullPlan(id),steps=new Map(),wanted=new Set(pairs.map(a=>a[+(id==='soft')]));
  let rig;
  const env=instrument((body,g,slots)=>{
    const k=body.state.steps;
    if(!wanted.has(k))return;
    const i=p.timeline.findIndex(t=>t.k===k);
    const {head}=p.rows[i];
    const mat=new Matrix4().compose(new Vector3(...head.slice(0,3)),
      new Quaternion(...head.slice(3)).normalize(),new Vector3(1,1,1)).premultiply(rig.matrixWorld);
    const broken=id==='slow'&&k>=11528;
    eq([body.state.phase,body.state.torch,g.drawn(21)],['free',false,broken?'broken':'standing']);
    const slot=slots.find(s=>s.code===(broken?'N22/broken':'N22'));
    const model=new Matrix4();
    slot.both[0].getMatrixAt(slot.k,model);
    eq(model.elements.slice(12,15),[44.2,broken?0:.9,19.3].map(Math.fround));
    ok(!steps.has(k));steps.set(k,mat);
  });
  const makeHands=o=>{rig=o.rig;return env.api.makeHands(o);};
  const s=follow({...env,api:{...env.api,makeHands}},p.rows);
  eq(s.commands,p.commands);eq(steps.size,wanted.size);return steps;
}
export async function crossing(root){
  const {instrument}=await fixture(root,true);
  const a=headPositions(instrument,'slow'),b=headPositions(instrument,'soft');
  return pairs.map(([walk,sneak])=>{
    const left=a.get(walk),right=b.get(sneak);
    const diff=Math.hypot(...left.elements.map((n,i)=>n-right.elements[i]));
    ok(diff<1e-6,walk+' position delta '+diff);
    return {walk,sneak,diff,heads:[right,left]};
  });
}
export async function measure(root){
  const scene=await meshes(root),poses=await crossing(root),report=[];
  for(const [i,{walk,sneak,diff,heads}] of poses.entries()){
    const groups=scene.groups.map((obj,j)=>[0,1].map(k=>{
      const c=eye(heads[j%2],k);
      return count(raster(c,320,320,obj,scene.arch));
    }));
    const old=groups.slice(0,2).flat().map(x=>x.footprint);
    const trial=groups.slice(2).flat();
    if(i>=2)eq(old,reference[i-2],'R509 control at '+walk);
    for(const r of trial)ok(Object.keys(r.obstacles).every(s=>s==='wood'));
    const item={walk,sneak,diff,old,trial};
    report.push(item);
    console.log('Projection',walk,sneak,diff,'old',old.join('/'),'trial',trial.map(
      r=>[r.footprint,r.seen,r.paint,Object.keys(r.pieces).length].join(':')).join('/'));
  }
  eq(report.length,pairs.length);
  console.log('Stereo summary',hash(report),'old footprints checked',reference.flat().length);
  return {scene,poses,report};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {report}=await measure(resolve(process.argv[2]??'.'));
  for(const i of [2,3])console.log('Seen',JSON.stringify(report[i]));
}
