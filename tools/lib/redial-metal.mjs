// R741. At 6 AM the named group has no children. Inspect the ten
// rendered instances, not its centre. Test one uninstalled alternative
// on a separate matrix; never move or recolour anything in the game.
// node tools/lib/redial-metal.mjs [locker unfixed]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {rules,hz,map,hash} from './listener-walk.mjs';
import {route} from './redial-route.mjs';
import {play} from './redial-play.mjs';
import {stage,visit} from './redial-room.mjs';
import {test,screen} from './redial-check.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),M=()=>new T.Matrix4(),V=()=>new T.Vector3();
const [left,,right,south]=map.rooms.find(r=>r.id==='lobby').rects.slice().sort((a,b)=>b[3]-a[3])[0];
const x=(left+right)/2,z=south-map.wall-.06,span=hz*rules.stage.dawn.doors;
eq([x,round(z),span],[30,39.79,210]);
export const links=Array.from({length:10},(_,j)=>327+j);
export const lock=links.at(-1);
const height=i=>i===lock?.09:.07;
const fall=(age,win)=>win?Math.min(1,Math.max(0,(age-.3*span)/(.4*span)))**2:0;
// Installed: 1.3 radians and 50 mm for the common pivot, on both
// links and lock. Trial: roll the whole chain flat, with the centre
// of each part at half its own thickness above the contact plane.
// Keep the same squared acceleration, start and end instants. Local
// zigzag and sag rotate as one, including the nine alternating links.
export function transform(i,e,trial=false){
  const j=i-links[0],latch=i===lock;
  assert(links[j]===i&&e>=0&&e<=1);
  const y=1.15-e*(1.15-(trial?height(i)/2:.05));
  const base=M().makeRotationX((trial?Math.PI/2:1.3)*e).setPosition(x,y,z);
  const local=M().makeRotationZ(latch?0:(j%2)*.6);
  local.setPosition(latch?0:(j-4)*.17,latch?-.3:-.18*Math.sin(j*Math.PI/8),0);
  const w=base.multiply(local).scale(V().set(.16,latch?.2:.07,height(i)));
  return M().fromArray(w.elements.map(Math.fround));
}
const cmp=(a,b)=>a.elements.every((v,i)=>Math.abs(v-b.elements[i])<2e-6);
function surface(scene){
  const box=scene.getObjectByName('night things: boxes'),floor=scene.getObjectByName('lobby_floor');
  const hook=scene.getObjectByName('front door chain');
  eq([box.isInstancedMesh,box.material.depthWrite,hook.children.length,floor.isMesh,floor.material.depthWrite],
    [true,true,0,true,true]);
  for(const o of [box,floor]){assert(o.material.visible);o.traverseAncestors(p=>assert(p.visible));assert(o.visible);}
  const p=box.geometry.attributes.position;
  const pts=Array.from({length:p.count},(_,i)=>V().fromBufferAttribute(p,i));
  const xyz=[...new Map(pts.map(a=>[a.toArray().join(','),a])).values()];
  eq(xyz.length,8);for(const c of xyz)eq(c.toArray().map(Math.abs),[.5,.5,.5]);
  const ray=new T.Raycaster(V(),V().set(0,-1,0),0,3);
  function clear(w){
    const corners=[];
    for(const v of xyz){
      const p=v.clone().applyMatrix4(w);ray.ray.origin.set(p.x,2,p.z);
      const h=ray.intersectObject(floor,false)[0];
      assert(h&&h.object===floor&&Math.abs(h.point.y)<1e-6,'unmeasured floor at '+p.toArray());
      corners.push(p.y-h.point.y);
    }
    return corners;
  }
  return {box,hook,clear};
}
function spanOf(list){
  return [round(Math.min(...list)),round(Math.max(...list)),list.filter(y=>y< -1e-6).length,list.filter(y=>Math.abs(y)<1e-6).length];
}
function record({box,hook,clear},age,win){
  const t=fall(age,win),rows=[],metal=M(),colour=new T.Color();
  eq([hook.position.x,round(hook.position.y),round(hook.position.z),round(hook.rotation.x)],
    [x,round(1.15-1.1*t),round(z),round(1.3*t)]);
  for(const i of links){
    assert(i<box.count);
    box.getMatrixAt(i,metal);metal.premultiply(box.matrixWorld);
    const expected=transform(i,t),trial=transform(i,t,true);
    assert(cmp(metal,expected),'wrong instance '+i+' at '+age);
    box.getColorAt(i,colour);eq(colour.getHexString(),i===lock?'b08d3c':'9a9aa0');
    if(t===0)assert(cmp(trial,metal),'moved chained pose');
    const now=spanOf(clear(metal)),flat=spanOf(clear(trial));
    eq(flat[2],0,'trial crosses floor at '+age);
    eq(flat[3],t===1?4:0,'trial contact '+i+' at '+age);
    rows.push({i,y:round(metal.elements[13]),now,flat});
  }
  return {age,e:round(t),rows};
}
export async function measure(f,mode){
  const win=mode==='locker';assert(win||mode==='unfixed');
  const v=await play(f.lib,route(mode)),a=test(v),series=[];
  let m;
  const vr=await visit(f,v,c=>{
    if(c.phase!=='dawn')return;
    const age=c.elapsed;m??=surface(c.scene);
    series.push(record(m,age,win));
  },{stepDoors:true});
  const s=screen(vr,v.p);
  eq([a.body,a.rules,v.report.win],[vr.body,vr.events,win]);
  eq(series.map(r=>r.age),[...Array.from({length:span+1},(_,i)=>i),240,300,360,389]);
  const first=series.find(r=>r.rows.some(q=>q.now[2]));
  const low=series[180],original=series[0];
  for(const frame of series){
    if(!win||frame.age<=63)eq(frame.rows,original.rows);
    if(frame.age>=147)eq(frame.rows,low.rows);
    if(!win)for(const q of frame.rows)eq(q.flat,q.now);
  }
  const below=low.rows.filter(c=>c.now[2]>0);
  eq(below.map(c=>c.i),win?[328,329,330,331,332,333,334,336]:[]);
  if(win){
    const latch=low.rows.at(-1);
    eq(latch.now[2],6);assert(latch.now[0]<-.1003&&latch.now[0]>-.1004);
    for(const q of low.rows)eq([q.flat[0]||0,...q.flat.slice(1)],[0,height(q.i),0,4]);
    const even=low.rows.slice(0,-1).map(q=>q.now[0]);
    assert(Math.abs(Math.min(...even)+.04802)<1e-5);
    // Check the descent is continuous. A clamp at the last pose can
    // hide clipping at the instant *before* contact.
    for(let j=64;j<=147;j++)for(const [i,r] of series[j].rows.entries())
      assert(r.flat[0]<series[j-1].rows[i].flat[0],'not descending '+j+' '+i);
  }
  return {mode,frames:series.length,corners:series.length*8*links.length,first:first?.age??null,
    remaining:below.length,original:original.rows,rest:low.rows,series:hash(series),screen:s,vr:hash(vr),
    rules:a.rules,body:a.body,restart:vr.second,session:vr.seal};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const f=await stage(),args=process.argv.slice(2);
  for(const mode of args.length?args:['locker','unfixed']){
    const r=await measure(f,mode);
    console.log('Hardware',mode,hash(r),JSON.stringify(r));
  }
}
