// R753. Two hands, two outcomes. All of the inputs start at the title.
// node tools/lib/tins-check.mjs left|right
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {prepare,run} from './tins-route.mjs';
import {crossing,pair} from './tins-input.mjs';
import {mount,tins} from './tins-object.mjs';
import {items} from './floor-contact.mjs';
import {sha,hash,hz,per,rules,nav,world,sim} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,V=(...a)=>new T.Vector3(...a),M=()=>new T.Matrix4();
const bytes=a=>sha(Buffer.from(a.buffer,a.byteOffset,a.byteLength));
const mm=x=>Math.round(1e6*x)/1000;
const close=(x,y)=>assert(Math.abs(x-y)<2e-6,x+' instead of '+y);
const near=(a,b)=>close(V(...a).distanceTo(V(...b)),0);
const hidden=M().makeScale(0,0,0).elements;
const {N7}=items;
export const cases={
  recorded:{saved:true},quiet:{},early:{stride:3721},stride:{stride:3736},
  late:{stride:3751},walk:{pace:'walk'},run:{pace:'run'},short:{release:3550}
};
export function inputs(k,hand,hold){
  const cfg=cases[k];assert(cfg&&['left','right'].includes(hand));
  return cfg.saved?pair[hold?'tins-held':'tins']:crossing({hand,hold,...cfg}).rows;
}
export function shape(m){
  const {attributes:{position:p,normal:n,color:c},index:i,boundingBox:b}=m.geometry;
  eq([p.count,n.count,c.count,i.count/3],[15254,15254,15254,15972]);
  for(const a of [p,n,c,i])assert(a.array.every(Number.isFinite));
  eq([b.min,b.max].map(v=>v.toArray().map(mm)),[[-108.61,0,-89],[108.61,337.7,89]]);
  eq(b.max.y,Math.fround(N7.height));
  let vertex=0,first=0;
  const a=V(),u=V(),v=V(),parts=m.userData.parts;
  for(const r of parts){
    eq([r.start,r.first,r.count%3],[vertex,first,0]);
    for(let j=r.start;j<r.end;j++)close(a.fromBufferAttribute(n,j).length(),1);
    for(let j=first;j<first+r.count;j+=3){
      for(const k of [0,1,2])assert(i.getX(j+k)>=r.start&&i.getX(j+k)<r.end);
      a.fromBufferAttribute(p,i.getX(j));u.fromBufferAttribute(p,i.getX(j+1)).sub(a);
      v.fromBufferAttribute(p,i.getX(j+2)).sub(a);assert(u.cross(v).length()>2e-14);
    }
    vertex=r.end;first+=r.count;
  }
  eq([vertex,first],[p.count,i.count]);
  const pieces=[...new Set(parts.map(r=>r.piece))];
  eq(pieces,['foot',...['verdigris','oxide'].flatMap(k=>
    ['can','wrapper','stamp','spill','ear'].map(s=>k+' '+s)),'yoke','bail','ferrule','handle']);
  return {vertices:vertex,triangles:first/3,parts:hash(parts),pieces,buffers:[p,n,c,i].map(a=>bytes(a.array))};
}

// A clatter is tested node to node. Footsteps are not. For the latter
// use both partly travelled links, before the Listener advances, with
// the straight-line lower bound. Also reconstruct and compare the
// AFTER distance that the real night exposes on either side of a walk.
export function range(a,b){
  const {node,budget,target}=a;
  const end=target===undefined||target===node||!budget?null:sim.nextHop(node,target);
  const other=b.hop,leg=[node,0],here=[b.guardNode,0];
  const straight=Math.hypot(a.at[0]-b.guard[0],a.at[1]-b.guard[1]);
  if(end!==null&&other&&((end===other[0]&&node===b.guardNode)||(end===b.guardNode&&node===other[0])))
    return straight;
  if(end!==null){
    const j=world.IX.indexOf(end,world.IP[node]);
    assert(j>=world.IP[node]&&j<world.IP[node+1]);
    leg[1]=Math.min(budget,world.WT[j]);leg.push(end,world.WT[j]-leg[1]);
  }
  if(other){here[1]=other[2];here.push(other[0],other[1]-other[2]);}
  let best=Infinity;
  for(let i=0;i<leg.length;i+=2)for(let j=0;j<here.length;j+=2)
    best=Math.min(best,leg[i+1]+here[j+1]+sim.dist(leg[i],here[j]));
  return Math.max(straight,best);
}
const stepOf=(r,k)=>{const b=r.beats[k/per];eq(b.step,k);return b;};
const changing=(r,k)=>r.beats.filter((b,j)=>b.step>=k&&
  (b.mode!==r.beats[j-1].mode||b.player!==r.beats[j-1].player)).map(b=>[b.step,b.mode,b.player,b.last]);
export function outcome(r,k,hold){
  const {stride,release=3580,saved}=cases[k],short=k==='short';
  eq([r.seed,hz,per,r.grabs,r.holding],[1,60,15,[N7.take],hold?N7.i:-1]);
  eq([r.throws.length,r.landings.length],hold?[0,0]:[1,1]);
  const sounds=r.beats.flatMap(b=>b.sounds.filter(a=>a.thing==='N7').map(a=>[b.step,a.what,a.kind,a.x,a.z]));
  const rulesLog=r.beats.flatMap(b=>b.told.filter(a=>a.what==='N7').map(a=>[b.step,a.type,a.x,a.y]));
  let flight=null;
  if(hold){eq(sounds,[]);eq(rulesLog,[]);}
  else{
    const [t]=r.throws,[at,x,y,z]=r.landings[0],cue=saved?1080:release+35;
    eq([t.thing,t.step,at,y],[N7.i,saved?1050:release,saved?1075:release+34,0]);
    near(t.foot,t.anchor);near(t.from,[t.foot[0],t.foot[1]+N7.height,t.foot[2]]);
    const xy=[x,z].map(v=>+v.toFixed(2));
    eq(sounds,[[cue,'landed','clatter',...xy]]);eq(rulesLog,[[cue,'thrown',...xy]]);
    eq(cue,Math.ceil(at/per)*per);
    const n=at+1-t.step,vel=t.speed?t.dir:[0,0,0],dt=1/hz;
    assert(t.speed<=rules.hand.throwMax);
    near(t.first,t.foot.map((v,j)=>v+vel[j]*dt-(j===1?rules.hand.gravity*dt*dt:0)));
    const altitude=m=>t.foot[1]+m*dt*vel[1]-rules.hand.gravity*dt*dt*m*(m+1)/2;
    assert(altitude(n-1)>0&&altitude(n)<=0);
    near([x,y,z],[t.foot[0]+n*dt*vel[0],0,t.foot[2]+n*dt*vel[2]]);
    flight={step:t.step,speed:t.speed,at,x,z,cue};
    const b=stepOf(r,cue);
    if(saved){eq([b.awake,t.speed,t.dir],[false,0,[0,-1,0]]);}
    else{
      close(t.speed,Math.hypot(.12*hz,.025*hz));
      const target=sim.nodeAt(x,z),d=sim.dist(stepOf(r,cue-per).node,target);
      const noise=nav.noise[N7.i],reach=rules.noise[noise.reach]*rules.noise.maskHear;
      eq([noise.code,b.mask,b.pa,target,reach,mm(d)],['N7',true,false,1901,6,short?6230:5370]);
      assert(b.sounds.some(s=>s.what==='fault'&&s.job==='J8'));
      if(short){assert(d>reach);eq([b.mode,b.player],['patrol',null]);}
      else{assert(d<reach);eq([b.mode,b.last,b.player],['hunt',target,false]);}
      Object.assign(flight,{target,d,reach});
    }
  }
  let walk=null;
  const end=k==='run'?61.5:k==='walk'?62.5:stride&&hold?(k==='late'?63:62.75):null;
  if(saved)eq([r.steps,r.changes,r.uses,r.result],[1125,[],[],null]);
  else if(end){
    eq([r.steps,r.changes,r.uses,r.result.reason,r.result.endT,r.result.caughtBy],
      [end*hz+1,[],[],'caught',end,'listener']);
    assert(stepOf(r,end*hz).told.some(t=>t.type==='caught'&&t.who==='listener'));
  }else{
    const lead=(stride?per:0)+(3580-release);
    eq([r.steps,r.uses,r.changes,r.beats.at(-1).hidden,r.result],
      [4508-lead,[4206-lead],[[4216-lead,'entering'],[4291-lead,'hidden']],4,null]);
    assert(r.offers.includes(r.uses[0]));
  }
  if(stride){
    const at=stride+per-1,b=stepOf(r,at),a=stepOf(r,at-per);
    eq(r.beats.filter(t=>t.step>release&&t.pace==='walk').map(t=>t.step),[at]);
    eq([b.mask,b.pa,b.sounds.filter(s=>s.what==='steps').map(s=>[s.pace,s.wet])],[true,false,[['walk',false]]]);
    close(range(a,a),a.range);close(range(b,b),b.range);
    const d=range(a,b),reach=rules.listener.hearWalk*rules.noise.maskHear;
    const heard=hold||k==='late';
    eq([reach,d<=reach,b.player,b.heard===b.t],[4.5,heard,heard,heard]);
    if(!heard)eq([b.last,b.mode],[1901,'search']);
    else assert(b.told.some(t=>t.type==='hunt'&&t.who==='listener'));
    walk={at,d,reach,heard};
  }
  const changes=saved?[]:changing(r,release);
  if(['quiet','stride','early','short'].includes(k)&&!end){
    eq(changes,hold||short?[]:[[3615,'hunt',false,1901],[3675,'search',false,1901],[4275,'patrol',null,1901]]);
  }
  return {flight,walk,changes,end,hidden:r.changes.at(-1)?.[0]??null};
}

// Compare all other copies (including the two moving leaves), the
// original fallback boxes, both wrist poses, bones and creature rigs.
// Keep the 16 floats of the one replaced slot separate.
function snapshot({pool,b,held,actors,things,rig}){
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
export async function compare(pool,k,hand,hold){
  const rows=inputs(k,hand,hold),before=hash(rows),stock=[],steps=[],positions=[];
  const ref=await run(pool,rows,{hand,observe:q=>stock.push(snapshot(q))});
  const result=outcome(ref,k,hold);
  let trial,freed=0,frames=0,high=0,take=0,moved=0,held=0,air=0,handError=0;
  function attach(ctx){
    const tree=ctx.things.group.children.slice();
    trial=mount(ctx);
    const {mesh}=trial;
    let count=0;
    for(const q of [mesh.geometry,mesh.material])q.addEventListener('dispose',()=>count++);
    return {...trial,remove(){
      trial.remove();trial.remove();eq([mesh.visible,mesh.parent,count],[false,null,2]);
      const children=ctx.things.group.children;
      assert(children.length===tree.length&&children.every((o,j)=>o===tree[j]));
      ctx.scene.updateMatrixWorld(true);
      if(frames)eq(snapshot(ctx),stock[frames-1]);
      freed++;
    }};
  }
  const each=({b})=>steps.push([b.steps,b.x,b.z,b.yaw,b.pitch,b.pace,b.phase,b.torch]);
  const observe=q=>{
    const {b,o,copy,state}=q,s=b.steps,mesh=trial.mesh;
    const sample=snapshot(q),control=stock[frames++];
    eq([mesh.visible,pool.old[0].count,pool.old[0].visible,pool.api.copyAt('N7').shown],[true,10,true,false]);
    eq(sample.slot,hidden);eq(sample.rest,control.rest,'other objects at '+s);
    // Instancing stores floats. An Euler rotation can preserve -0 where
    // composing the world matrix gives +0. Require numeric equality for
    // every float, not equality of the sign bit of a zero.
    assert(mesh.matrixWorld.elements.every((v,j)=>Math.fround(v)===control.slot[j]),'different transform at '+s);
    eq(Math.sign(pool.hands.left.mesh.matrixWorld.determinant()),hand==='left'?1:-1);
    const pos=mesh.position.toArray();
    eq(pos,copy.at);
    if(b.holding===N7.i){
      held++;
      const d=V(0,o.tall,0).applyMatrix4(mesh.matrixWorld).distanceTo(V(...state.hand));
      handError=Math.max(handError,d);close(d,0);
    }else if(o.air)air++;
    if(s===1020){
      eq([b.holding,state.offer],[-1,N7.i]);near(pos,N7.home);
    }
    if(s>1020&&!take){
      take=s;high=mm(pos[1]);moved=mm(V(...pos).distanceTo(V(...N7.home)));
      eq([s,b.holding,high],cases[k].saved?[1030,6,646.442]:[1021,6,0]);
      if(!cases[k].saved){near(pos,N7.home);eq(moved,0);}
    }
    if(s===3614&&!hold&&k!=='short')eq(copy.room,'corridor');
    positions.push([s,...pos,...copy.turn]);
  };
  const r=await run(pool,rows,{hand,each,observe,mount:attach});
  eq([hash(rows),frames,freed,pool.api.copyAt('N7').shown],[before,r.frames,1,true]);
  eq(r,ref,k+' '+hand+' simulation or display drift');
  return {r,rows,steps,record:{full:hash(r),stock:hash(stock),positions:hash(positions),handError,frames,held,air,
    take,high,moved,steps:r.steps,uses:r.uses,result}};
}
export async function suite(hand){
  const pool=await prepare(),m=tins(),object=shape(m);
  m.geometry.dispose();m.material.dispose();
  const record={hand,assets:pool.assets,object,visits:{}};
  for(const k of Object.keys(cases)){
    const a=await compare(pool,k,hand,false),b=await compare(pool,k,hand,true);
    // Only the grip differs. Same triggers, headset and controller
    // transforms. Compare actual guard movement up to the earlier end.
    const pad=rows=>rows.map(row=>{const r=structuredClone(row);r.left.buttons[1]=0;return r;});
    eq(pad(a.rows),pad(b.rows));
    const j=a.rows.findIndex((r,i)=>r.left.buttons[1]!==b.rows[i].left.buttons[1]);
    assert(j>2);
    const first=a.rows.slice(2,j).reduce((x,r)=>x+r.n,1);
    eq(first,a.r.throws[0].step);
    const n=Math.min(a.steps.length,b.steps.length);
    eq(hash(a.steps.slice(0,n)),hash(b.steps.slice(0,n)),k+' guard motion');
    const cue=a.record.result.flight.cue;
    eq(a.r.beats.slice(0,cue/per),b.r.beats.slice(0,cue/per));
    const v=record.visits[k]={first,matched:n,move:hash(a.steps.slice(0,n)),cast:a.record,carry:b.record};
    console.log('Pair',hand,k,hash(v),JSON.stringify(v));
  }
  console.log('Matched',hand,hash(record),JSON.stringify(object));
  return record;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [hand,...other]=process.argv.slice(2);eq(other,[]);await suite(hand);
}
