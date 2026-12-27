// R764. Controller inputs from title, matching stand-in and coin mesh.
// node tools/lib/alms-check.mjs left|right
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {prepare,run} from './tins-route.mjs';
import {visit,height,origin} from './alms-input.mjs';
import {mount,alms} from './alms-object.mjs';
import {nav,hz,per,world,hash,sha,rules} from './listener-walk.mjs';
import {arc} from './throw-line.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new T.Vector3(...a),M=()=>new T.Matrix4();
const zero=M().makeScale(0,0,0).elements;
const bytes=a=>sha(Buffer.from(a.buffer,a.byteOffset,a.byteLength));
const close=(a,b)=>assert(Math.abs(a-b)<2e-6,a+' != '+b);
const near=(a,b)=>close(V(...a).distanceTo(V(...b)),0);
export const seed=19;
export const cases={
  drop:{drop:true},high:{drop:true,high:true},short:{},dash:{burst:30},late:{burst:31},
  quiet:{burst:0},walk:{burst:0,pace:'walk'},sprint:{pace:'run'},straight:{degrees:0}
};
// Predicted outcomes are assertions only. The pad does not read them.
const saved={short:[3544,3556,3631],dash:[3526,3541,3616],quiet:[3615,3616,3691],
  straight:[3544,3556,3631]};
const lost={short:[null,53.25],dash:[null,53.25],late:[53.25,53.25],quiet:[null,55],
  walk:[53.25,55.5],sprint:[53.75,53.75],straight:[null,53.25]};

export function shape(m,layout){
  const {attributes:{position:p,normal:n,color:c},index:i,boundingBox:b}=m.geometry;
  const {vertices=20850,triangles=13080,pieces=['bail','ferrules','handle'],groups=371}=layout??{};
  eq([p.count,n.count,c.count,i.count/3],[vertices,vertices,vertices,triangles]);
  if(layout?.articulated){
    // A tilted peg can protrude above its rest box. Check the actual
    // bounds instead of making the moving grip pass a static test.
    eq(b,new T.Box3().setFromBufferAttribute(p));
    eq(b.min.y,0);
    assert(m.geometry.boundingSphere.containsPoint(b.min)&&m.geometry.boundingSphere.containsPoint(b.max));
  }else{
    eq([b.min,b.max].map(v=>v.toArray().map(x=>Math.round(x*1e6))),
      [[-150000,0,-99150],[150000,337700,99150]]);
    eq(b.max.y,Math.fround(height));
  }
  for(const a of [p,n,c,i])assert(a.array.every(Number.isFinite));
  let vertex=0,first=0;
  const a=V(),u=V(),v=V(),parts=m.userData.parts,counts={};
  for(const part of parts){
    eq([part.start,part.first,part.count%3],[vertex,first,0]);
    counts[part.piece]=(counts[part.piece]??0)+part.count/3;
    for(let j=vertex;j<part.end;j++)close(a.fromBufferAttribute(n,j).length(),1);
    for(let j=first;j<first+part.count;j+=3){
      for(const k of [0,1,2])assert(i.getX(j+k)>=vertex&&i.getX(j+k)<part.end);
      a.fromBufferAttribute(p,i.getX(j));u.fromBufferAttribute(p,i.getX(j+1)).sub(a);
      v.fromBufferAttribute(p,i.getX(j+2)).sub(a);assert(u.cross(v).length()>2e-14);
    }
    vertex=part.end;first+=part.count;
  }
  eq([vertex,first,parts.length],[p.count,i.count,groups]);
  eq(Object.keys(counts),['shoe','enamel','rolled rim','lining','plate','DONATIONS','coins','stamp',
    'hinges',...pieces]);
  return {vertices:vertex,triangles:first/3,parts:hash(parts),counts,buffers:[p,n,c,i].map(a=>bytes(a.array))};
}

// Exclude only the 16 floats in the substituted instance. Compare
// fallback boxes, bones, actor rigs and all other copies at every pose.
function picture({pool,b,held,actors,things,rig}){
  const {old:[m],index,hands}=pool,slot=M();m.getMatrixAt(index,slot);
  const data=m.instanceMatrix.array.slice();data.fill(0,index*16,index*16+16);
  const pose=o=>[o.visible,o.layers.mask,...o.matrixWorld.elements];
  const skin=h=>[pose(h.group),pose(h.mesh),h.mesh.skeleton.bones.map(pose),h.state];
  const figures=[];actors.group.traverse(o=>figures.push(pose(o)));
  const bins=[];
  pool.props.copies.traverse(o=>{
    if(o.isInstancedMesh)bins.push([o.name,pose(o),o.count,bytes(o===m?data:o.instanceMatrix.array)]);
  });
  const box=o=>[pose(o),o.count,bytes(o.instanceMatrix.array)];
  const rest=hash([b.steps,bins,box(held),box(things.boxes.all),box(things.boxes.makers),
    skin(hands.left),skin(hands.right),pose(rig),figures]);
  return {slot:slot.toArray(),rest};
}
const at=(r,s)=>{const a=r.beats[s/per];eq(a.step,s);return a;};
export function outcome(r,k,hold=false){
  const drop=!!cases[k].drop;
  eq([r.seed,hz,per,r.grabs,r.holding],[seed,60,15,drop?[315,443]:[315],hold||drop?28:-1]);
  eq([r.throws.length,r.landings.length],hold?[0,0]:[1,1]);
  const sounds=r.beats.flatMap(b=>b.sounds.filter(a=>a.thing==='N29').map(a=>[b.step,a.what,a.kind,a.x,a.z]));
  const told=r.beats.flatMap(b=>b.told.filter(a=>a.what==='N29').map(a=>[b.step,a.type,a.x,a.y]));
  let flight=null;
  if(hold){eq(sounds,[]);eq(told,[]);}
  else{
    const [t]=r.throws,[step,x,y,z]=r.landings[0],cue=Math.ceil(step/per)*per;
    eq([t.thing,t.step,step,y,cue],[28,drop?364:3120,drop?388:3147,0,drop?390:3150]);
    near(t.foot,t.anchor);near(t.from,[t.foot[0],t.foot[1]+height,t.foot[2]]);
    const xy=[x,z].map(v=>+v.toFixed(2));
    eq(xy,drop?[25.96,34.1]:k==='straight'?[26.08,31.4]:[26.89,31.47]);
    eq(sounds,[[cue,'landed','clatter',...xy]]);eq(told,[[cue,'thrown',...xy]]);
    const angle=(cases[k].degrees??15)*Math.PI/180;
    const v=drop?[0,0,0]:[5.4*Math.sin(angle),.6,-5.4*Math.cos(angle)];
    close(t.speed,Math.hypot(...v));assert(t.speed<rules.hand.throwMax);
    if(!drop)near(t.dir,v);
    const path=arc({hz,data:{nav,rules,sight:world.sight}},t.foot,v);
    eq([path.count,path.stop],[step+1-t.step,null]);
    near(t.first,path.samples[0]);near(path.last,[x,y,z]);
    flight={step:t.step,at:step,x,z,cue,speed:t.speed};
    if(drop)eq(at(r,cue).awake,false);
    else{
      const b=at(r,cue);eq([b.awake,b.mode,b.last,b.target],[true,'hunt',k==='straight'?6101:6208,b.last]);
    }
  }
  if(drop){
    eq([r.steps,r.changes,r.uses],[475,[],[]]);assert(!r.result);
    return {flight};
  }
  const end=lost[k][+hold];
  if(end!==null){
    eq([r.result.caughtBy,r.result.endT,r.steps,r.uses,r.changes],
       ['listener',end,hz*end+1,[],[]]);
    assert(r.beats.at(-1).told.some(t=>t.type==='caught'));
  }else{
    assert(!r.result);const [use,start,finish]=saved[k];
    eq([r.uses,r.changes,r.beats.at(-1).hidden],[[use],[[start,'entering'],[finish,'hidden']],20]);
    assert(r.steps>=finish+3*hz);
  }
  const beats=[3120,3135,3150,3165,3180,3195].map(s=>at(r,s));
  if(k==='dash'||k==='late'){
    const extra=k==='late';
    eq(beats[0].mode,'patrol');eq(beats[1].last,6970);
    eq(beats.slice(1,4).map(b=>b.pace),['run','run',extra?'run':'sneak']);
    eq(beats[2].last,hold?6972:6208);
    eq(beats[3].last,hold||extra?6972:6208);
    eq(beats[4].mode,hold||extra?'hunt':'search');
    eq(beats[5].mode,hold||extra?'hunt':'search');
  }
  return {flight,end,hidden:r.changes.at(-1)?.[0]??null,targets:beats.map(b=>b.last)};
}

export async function compare(pool,k,hand,hold=false,install=mount){
  const {rows,mark}=visit({...cases[k],hold}),original=hash(rows);
  const stock=[],poses=[],steps=[],motion=[],track=[],jump={},saves=new Map();
  const ref=await run(pool,rows,{hand,seed,observe:q=>stock.push(picture(q))});
  const proof=outcome(ref,k,hold);
  let trial,disposed=0,frames=0,air=0,held=0,worst=0;
  function attach(ctx){
    const before=ctx.things.group.children.slice();
    trial=install(ctx);
    const {mesh}=trial;
    for(const part of [mesh.geometry,mesh.material])part.addEventListener('dispose',()=>disposed++);
    return {...trial,remove(){
      trial.remove();trial.remove();eq([mesh.visible,mesh.parent,disposed],[false,null,2]);
      const after=ctx.things.group.children;
      assert(before.length===after.length&&before.every((o,j)=>after[j]===o));
      ctx.scene.updateMatrixWorld(true);
      if(frames)eq(picture(ctx),stock[frames-1]);
    }};
  }
  function each({b,o}){
    steps.push([b.steps,b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.torch]);
    if(b.steps>=mark.release&&motion.at(-1)?.[1]!==b.pace)motion.push([b.steps,b.pace]);
    if(o.air||b.steps===proof.flight?.at)track.push([o.x,o.y,o.z]);
  }
  function observe(q){
    const {b,o,copy,state,i}=q,s=b.steps,mesh=trial.mesh;
    const current=picture(q),control=stock[frames++];
    eq([mesh.visible,pool.old[0].visible,pool.api.copyAt('N29').shown],[true,true,false]);
    eq(current.slot,zero);eq(current.rest,control.rest,'other objects at '+s);
    assert(mesh.matrixWorld.elements.every((v,j)=>Math.fround(v)===control.slot[j]),'transform at '+s);
    eq(Math.sign(pool.hands.left.mesh.matrixWorld.determinant()),hand==='left'?1:-1);
    const pos=mesh.position.toArray();eq(pos,copy.at);poses.push([s,b.holding,pos,state.hand]);
    if(b.holding===i){
      held++;
      const d=V(0,height,0).applyMatrix4(mesh.matrixWorld).distanceTo(V(...state.hand));
      worst=Math.max(worst,d);close(d,0);
    }else if(o.air)air++;
    if(s===mark.take-1||s===mark.again-1){
      eq([b.holding,state.offer],[-1,i]);saves.set(s,pos);
    }
    if(s===mark.take||s===mark.again){
      eq(b.holding,i);const prev=saves.get(s-1);
      const d=V(...pos).distanceTo(V(...prev));
      close(d,s===315&&cases[k].high?.985-height:0);
      if(s===315){near(prev,[25.5,0,34.5]);near([b.x,0,b.z],[origin[0],0,origin[1]]);}
      else near(prev,[25.96,0,34.1]);
      jump[s]=Math.round(d*1e6)/1000;
    }
    if(s===mark.stop)near([b.x,0,b.z],[32.4,0,35.85]);
  }
  const r=await run(pool,rows,{seed,hand,mount:attach,observe,each});
  eq(hash(r),hash(ref));eq(hash(rows),original);
  eq([frames,disposed,steps.length,stock.length],[r.frames,2,r.steps,r.frames]);
  if(!hold){
    const [t]=r.throws;
    const path=arc({hz,data:{nav,rules,sight:world.sight}},t.foot,t.speed?t.dir:[0,0,0]);
    eq(track.length,path.samples.length);track.forEach((a,j)=>near(a,path.samples[j]));
  }
  if(k==='dash'||k==='late'){
    const stop=k==='late'?3152:3151;
    eq(motion.slice(0,4),[[3120,'still'],[3121,'run'],[stop,'still'],[stop+1,'sneak']]);
  }
  const receipt={sha:hash(r),tape:original,pictures:hash(stock),visible:hash(poses),path:hash(steps),
    frames,steps:r.steps,hand,k,hold,proof,motion,jump,air,held,worst};
  console.log('Pair',hand,k,hold?'carry':'release',hash(receipt),JSON.stringify({frames,steps:r.steps,jump,...proof}));
  return {receipt,steps,beats:r.beats,rows};
}

export async function check(hand,install=mount){
  assert(['left','right'].includes(hand));
  const pool=await prepare('N29'),m=alms(),model=shape(m),receipts={};
  console.log('Model',hash(model),JSON.stringify(model));m.geometry.dispose();m.material.dispose();
  for(const k of Object.keys(cases)){
    const a=await compare(pool,k,hand,false,install);receipts[k]=a.receipt;
    if(cases[k].drop)continue;
    const b=await compare(pool,k,hand,true,install);receipts[k+'Held']=b.receipt;
    const n=Math.min(a.steps.length,b.steps.length);
    // Include the catch tick, but never extend a lost take with a
    // fabricated walk. Only the grip may differ before contact.
    eq(hash(a.steps.slice(0,n)),hash(b.steps.slice(0,n)),'same movement: '+k);
    eq(hash(a.beats.filter(v=>v.step<3150)),hash(b.beats.filter(v=>v.step<3150)));
    let changed=0,step=0;
    for(const [j,row] of a.rows.entries()){
      if(j>=2)step+=row.n;
      if(step>n)break;
      const other=structuredClone(b.rows[j]);
      if(row.left.buttons[1]!==other.left.buttons[1]){
        assert(step>=3120);other.left.buttons[1]=row.left.buttons[1];changed++;
      }
      eq(other,row);
    }
    assert(changed>0);
  }
  const summary={pairs:Object.keys(receipts).length,steps:0,frames:0};
  for(const r of Object.values(receipts)){summary.steps+=r.steps;summary.frames+=r.frames;}
  // This digest uses the R764 reference shape, even when testing a
  // different drawing. The new drawing has its own independent digest.
  const digest=hash({model,receipts,assets:pool.assets});
  console.log('Replay',hand,digest,JSON.stringify(summary));
  return digest;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...extra]=process.argv.slice(2);eq(extra,[]);await check(hand);
}
