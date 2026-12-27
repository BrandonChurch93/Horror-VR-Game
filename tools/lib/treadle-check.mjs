// R786. Measure the actual three indexed parts against the Restrooms.
// Compare the two drawings with the very same controls through the hunt.
// node tools/lib/treadle-check.mjs room|stops|stall
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,rules,hz} from './listener-walk.mjs';
import {prepare} from './tins-route.mjs';
import {replay} from './bin-check.mjs';
import {paths,bin} from './bin-route.mjs';
import {triangles} from './pass-room.mjs';
import {shape} from './swivel-clearance.mjs';
import {testMesh,near,mm} from './stile-contact.mjs';
import {binModel,position,substitute,toe,foot,turn,strike,settle} from './treadle-bin.mjs';

const eq=assert.deepStrictEqual,V=(...v)=>new T.Vector3(...v),r=rules.hand.body;
const extent=b=>[b.min,b.max].map(p=>p.toArray().map(mm));
const gap=(a,b)=>Math.hypot(...['x','y','z'].map(k=>Math.max(0,a.min[k]-b.max[k],b.min[k]-a.max[k])));
const walking=(x,z)=>new T.Box3(V(x-r,0,z-r),V(x+r,rules.hand.eye,z+r));
const pose=m=>m.meshes.map(o=>o.matrixWorld.toArray());
const degrees=x=>+T.MathUtils.radToDeg(x).toFixed(4);
eq([hz,r,mm(toe+r),strike,settle],[60,.04,449,30,48]);

export function fit(pool,model){
  const home=pool.api.copyAt(bin.code).home;
  eq([home.x,home.y,home.z,home.swing],[bin.x,0,bin.y,0]);near(home.rot,turn);
  const forms=model.meshes.map(shape);
  eq(forms.map(m=>[m.vertices,m.faces,m.parts]),[[6656,5000,141],[2064,1700,20],[536,288,18]]);
  const bounds=new T.Box3(),data=[],poses=new Map(),v=V();
  let worst=0,tread=Infinity;
  for(let j=0;j<=settle*4;j++){
    const age=j/4,{roll,cap,lever}=position(model,home,age);
    const box=new T.Box3(),touch=new Set();
    for(const m of model.meshes){
      const p=m.geometry.attributes.position;
      for(const part of m.userData.parts)for(let k=part.start;k<part.end;k++){
        v.fromBufferAttribute(p,k).applyMatrix4(m.matrixWorld);
        box.expandByPoint(v);
        if(v.y<1e-8)touch.add(part.piece);
        if(m===model.lever)tread=Math.min(tread,v.y);
      }
    }
    worst=Math.max(worst,Math.abs(box.min.y));
    assert(box.max.z<=home.z+toe+1e-8&&box.min.x>=home.x-foot-1e-8&&box.max.x<=home.x+foot+1e-8);
    assert(touch.has('sole')&&[...touch].every(x=>['sole','rim'].includes(x)));
    eq(touch.has('rim'),[strike,42,settle].includes(age));
    const angles=[roll,cap,lever].map(degrees);
    bounds.union(box);data.push([age,angles,extent(box),[...touch]]);
    if(j%4===0)poses.set(age,{hash:hash(pose(model)),angles,box});
  }
  assert(worst<1e-8&&tread>0);
  eq([0,5,9,30,36,45,48].map(n=>poses.get(n).angles),
    [[0,0,0],[4.1327,17,11],[11.7,34,10.7438],[90,0,0],[85,0,0],[88.8,0,0],[90,0,0]]);
  eq(poses.get(30).hash,poses.get(48).hash);
  const solids={},tiles=[];
  pool.room.group.updateMatrixWorld(true);
  pool.room.group.traverse(o=>{
    if(!o.isMesh||!o.name.startsWith('rest_'))return;
    assert(o.visible);
    for(const f of triangles(o,o.matrixWorld,o.name)){
      if(o.name==='rest_floor'){
        eq([f.box.min.y,f.box.max.y],[0,0]);
        if(f.box.intersectsBox(bounds))tiles.push(f);
      }else{
        const s=solids[o.name]??={faces:0,clear:Infinity};
        s.faces++;s.clear=Math.min(s.clear,mm(gap(bounds,f.box)));
      }
    }
  });
  eq(tiles.length,2);
  const panel=tiles[0].box;eq(tiles[1].box,panel);
  // Compare the real Float32 room corners, not rounded survey figures.
  eq([panel.min.toArray(),panel.max.toArray()],[[34.15,0,35.15],[39.85,0,36.8]].map(p=>p.map(Math.fround)));
  // The triangles meet across a diagonal and span all four corners.
  const corners=tiles.map(({t})=>[t.a,t.b,t.c].map(p=>{
    assert([panel.min.x,panel.max.x].includes(p.x)&&[panel.min.z,panel.max.z].includes(p.z));
    return Number(p.x===panel.max.x)+2*Number(p.z===panel.max.z);
  }));
  for(const set of corners)eq(new Set(set).size,3);
  eq(new Set(corners.flat()).size,4);
  const seam=corners[0].filter(i=>corners[1].includes(i));eq(seam[0]^seam[1],3);
  const edge=mm(Math.min(bounds.min.x-panel.min.x,panel.max.x-bounds.max.x,bounds.min.z-panel.min.z,panel.max.z-bounds.max.z));
  assert(edge>0);
  eq(Object.keys(solids).sort(),['rest_metal','rest_plaster','rest_wood']);
  for(const s of Object.values(solids))assert(s.clear>0,JSON.stringify(solids));
  // Count triangles against a padded walking square, not a drawn shoe.
  position(model,home,null);
  const hits=triangles(model.lever,model.lever.matrixWorld,'pedal');
  const points=[449,451].map(d=>{
    const guard=walking(home.x,home.z+d/1000).expandByScalar(1e-8);
    const parts=new Set();
    for(const [i,f] of hits.entries())if(guard.intersectsTriangle(f.t))
      parts.add(model.lever.userData.parts.find(p=>p.first<=3*i&&p.first+p.count>3*i).piece);
    return [...parts];
  });
  eq(points,[['tread'],[]]);
  const proof={forms:hash(forms),samples:data.length,sweep:hash(data),bounds:extent(bounds),edge,solids,points,
    worstNm:Math.ceil(worst*1e9),tread:mm(tread),panel:extent(panel),assets:hash(pool.assets)};
  return {bounds,home,poses,proof};
}

export async function pair(pool,model,g,hand,job,show){
  const original=await replay(pool,hand,job),track=[],timeline=[],clear=[Infinity,Infinity,Infinity];
  const mesh=pool.props.copies.getObjectByName('copies: clang metal'),a=mesh.instanceMatrix.array;
  eq([mesh.count,a.length],[5,80]);
  let prior=null,minimum=Infinity,at=null,interrupted=0,nearest=Infinity,handFrames=0;
  const swap=await replay(pool,hand,job,(q,route)=>{
    const {x,z,steps:k}=q.b,expected=original.states[1]?.[0],arm=q.things.group.children.slice();
    const stock=pool.api.copyAt('N33'),saved=a.slice(),old=q.session.story.length;
    const check=()=>{
      assert(!model.root.parent);eq(q.things.group.children.length,arm.length);
      assert(arm.every((o,i)=>o===q.things.group.children[i]));
      eq(a,saved);eq(pool.api.copyAt('N33'),stock);eq(q.session.story.length,old);
    };
    if(k===0||k===route.marks.pass||k===expected+9){
      const error=new Error('observer cancelled');
      assert.throws(()=>substitute(q,model,()=>{throw error;}),e=>e===error);
      check();interrupted++;
    }
    substitute(q,model,t=>{
      const {root}=model;
      assert(root.parent===q.things.group&&root.visible&&root.parent.visible);
      eq(a.subarray(0,64),saved.subarray(0,64));eq([a[64],a[69],a[74]],[0,0,0]);
      eq(t.stock.home,g.home);eq(pool.api.copyAt('N33').shown,false);
      eq(t.age,expected&&k>=expected?k-expected:null);
      const phase=Math.min(t.age??0,settle),mark=g.poses.get(phase);
      eq(hash(pose(model)),mark.hash);
      eq([t.roll,t.cap,t.lever].map(degrees),mark.angles);
      const guard=walking(x,z),sweep=guard.clone().union(prior??guard);
      prior=guard;
      // Distance to the envelope is conservative. It can count a brush
      // even after the tread has already lifted away from the foot.
      const d=gap(sweep,g.bounds),dz=sweep.min.z-g.bounds.max.z;
      assert(dz>=-1e-8,k+' crosses the bin by '+(-dz));
      if(d<minimum){minimum=d;at=k;}
      nearest=Math.min(nearest,gap(guard,mark.box));
      if(k===route.marks.pass)eq([mm(x-g.home.x),mm(z-g.home.z),mm(gap(guard,mark.box))],[0,route.mm,route.mm-449]);
      if(k>=route.marks.begin&&k<=Math.min(route.marks.pass+90,3271)){
        for(const [i,name] of ['hand: left','hand: right','copies: torch metal'].entries()){
          const {area}=testMesh(t.scene.getObjectByName(name));
          clear[i]=Math.min(clear[i],gap(area,mark.box));
        }
        handFrames++;
      }
      if(t.age!==null&&t.age<=settle)timeline.push([k,t.age,mark.angles]);
      track.push([k,t.age,mark.hash,x,z]);show?.(t,route);
    });
    check();
  });
  eq(original,swap);eq(track.length,original.frames);
  assert(handFrames>0&&clear.every(v=>v>0&&Number.isFinite(v)));
  eq(mm(minimum),original.ear.mm-449);eq(mm(nearest),mm(minimum));
  if(original.states.length>1){
    eq(timeline[0][0],original.ear.at+1);eq(timeline[0][1],0);
    assert(track.some(([,age])=>age>=settle));
  }else eq(timeline,[]);
  const data={hand,job,steps:original.steps,frames:original.frames,ear:original.ear,outcome:original.outcome,
    at,minimum:mm(minimum),hands:clear.map(mm),handFrames,interrupted,first:timeline[0]?.[0]??null,
    timeline:hash(timeline),poses:hash(track),control:hash(original)};
  return data;
}
async function check(mode){
  assert(['room','stops','stall'].includes(mode));
  const pool=await prepare('N29',true,{rest:true}),model=binModel(),g=fit(pool,model);
  console.log('Restrooms',hash(g.proof),JSON.stringify(g.proof));
  if(mode==='room')return;
  const jobs=mode==='stops'?Object.keys(paths).map(key=>[key]):[
    ['early','walk'],['late','walk'],['early','walk',199],['brush','walk'],['clear','walk'],['quiet','walk'],
    ['early','run'],['late','run'],['early','sneak'],['late','sneak'],['early','walk',200,true],['late','walk',200,true]];
  const list=[];
  for(const hand of ['left','right'])for(const [i,job] of jobs.entries()){
    const v=await pair(pool,model,g,hand,job);
    if(hand==='right')for(const k of ['job','ear','outcome','steps','frames','poses','handFrames','interrupted'])
      eq(v[k],list[i][k]);
    console.log('Matched',hand,job.join('/'),hash(v),JSON.stringify([v.first,v.at,v.minimum,v.hands,v.outcome]));
    list.push(v);
  }
  const total=k=>list.reduce((n,v)=>n+v[k],0),count=k=>list.filter(v=>v.outcome[k]).length;
  const proof={mode,pairs:list.length,sessions:list.length*2,steps:2*total('steps'),frames:2*total('frames'),
    swaps:total('frames'),interrupted:total('interrupted'),handFrames:total('handFrames'),
    clearance:[0,1,2].map(i=>Math.min(...list.map(v=>v.hands[i]))),
    falls:list.filter(v=>v.first).length,hunts:count('hunt'),catches:count('catch'),hides:count('hide'),results:hash(list)};
  console.log('Treadle',hash(proof),JSON.stringify(proof));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await check(process.argv[2]);
