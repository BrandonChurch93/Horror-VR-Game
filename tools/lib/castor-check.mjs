// R755. Compare one complete, unmodified visit with one drawn with
// the tool trolley. Only the Workshop copy in the metal batch is
// suppressed, and only between the beginning and end of a draw.
// node tools/lib/castor-check.mjs left|right|both [break|run|before|after]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
import * as T from 'three';
import {hz,hash,nav} from './listener-walk.mjs';
import {visit,museum} from './strips-route.mjs';
import {play,options} from './strips-check.mjs';
import {fittings,slot,door,shape,envelope,tiles,clearance} from './castor-clearance.mjs';
import {trolley,instead,when,pose,duration,transfer} from './castor-object.mjs';

const eq=assert.deepStrictEqual,half=Math.PI/2,identity=new T.Matrix4();
const omitted=new T.Matrix4().makeScale(0,0,0).toArray();
const expected={
  break: [4411,null,null,null,5925],
  run:   [4411,4440,4425,4470,null],
  before:[4621,4650,4650,4725,null],
  after: [4636,4665,null,null,5940]
};
export const keys=Object.keys(expected);
const bytes=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength);
function attributes(pool,fit){
  // Instance transforms can be shared by several material batches.
  // Compare each distinct buffer once, including the light attributes.
  const arrays=new Set();
  pool.props.copies.traverse(m=>{
    if(!m.isInstancedMesh)return;
    arrays.add(m.instanceMatrix.array);
    for(const [name,a] of Object.entries(m.geometry.attributes))
      if(name.startsWith('copyAir'))arrays.add(a.array);
  });
  const p=fit.pail.instanceMatrix.array;
  assert(arrays.delete(p));assert(arrays.size>6);
  return [bytes(p),...[...arrays].map(bytes)];
}
const sample=({b,pool,copy,session,things},buffers)=>{
  const api=pool.api,c=api.copyAt('N6');
  eq([c.shown,c.kind,c.room,things.as(5),copy.code,copy.shown],[true,'clang','workshop','copy','N7',true]);
  const x=createHash('sha256');
  x.update(JSON.stringify([b.steps,c,copy,api.copyAt('D3',0),api.copyAt('D3',1),
    session.night.C[2].mode,session.night.nmDone[5],b.holding,b.prompt]));
  for(const a of buffers)x.update(a);
  return x.digest('hex');
};
function checkDoors(pool,fit){
  const mat=new T.Matrix4();
  for(const [j,i] of door.entries()){
    const {at,turn,home,shown}=pool.api.copyAt('D3',j);
    eq([at,turn.slice(1),shown],[[home.x,0,home.z],[0,0],true]);
    const expected=new T.Matrix4().makeRotationY(turn[0]).setPosition(...at);
    for(const m of fit.leaves){
      assert(m.matrixWorld.equals(identity));m.getMatrixAt(i,mat);
      mat.elements.forEach((a,k)=>assert(Math.abs(a-expected.elements[k])<2e-6));
    }
  }
}

// The buffered game clock ticks only every fifteen steps. A fall
// must still move between those instants. Sampling the same pose twice
// or advancing a complete second must not start a new fall.
function timeTest(mesh,home){
  const session={story:[]},b={steps:1},q={session,b},a=74;
  eq(when(q),null);session.story.push({t:a-1,type:'bump',what:'N7'});eq(when(q),null);
  session.story.push({t:a,type:'bump',what:'N6'});
  b.steps=1+a*hz;eq(when(q),0);eq(when(q,.5),.5);
  const start=pose(mesh,home,when(q));
  b.steps+=duration;const end=pose(mesh,home,when(q)),fixed=mesh.matrixWorld.clone();
  session.story.push({t:a+7,type:'bump',what:'N6'});b.steps=1+(a+7)*hz;
  eq(when(q),7*hz);eq(pose(mesh,home,when(q,.25)),end);assert(mesh.matrixWorld.equals(fixed));
  session.story.length=0;b.steps=0;eq(when(q),null);eq(pose(mesh,home,0),start);
}

export async function pair(pool,key,hand,take=()=>{},compare){
  const [free,bump,hunt,caught,fixed]=expected[key],fit=fittings(pool);
  const mesh=trolley(),model=shape(mesh),{bounds,proof}=envelope(mesh,fit.home);
  timeTest(mesh,fit.home);
  const buffers=attributes(pool,fit),normal=[],after=[],angles=[],moves=[],knocks=[],draws=[];
  const {info,moves:control,marks,rows}=await play(pool,key,hand,false,q=>{
    normal.push(sample(q,buffers));take(q,false,fit);
  });
  eq([info.free,info.cues.knock,info.chased[0]??null,info.caught===null?null:info.caught*hz,
    info.cues.fixed],[free,bump?[bump]:[],hunt,caught,fixed]);
  if(hunt===4650)eq(info.heard[1].target,nav.noise[5].node);
  const [first,...others]=buffers,span=16*Float32Array.BYTES_PER_ELEMENT,lo=slot*span,hi=lo+span;
  const scratch=buffers.map(a=>Buffer.alloc(a.length));
  let room,resets=0,frame=0;
  const clock=new T.Matrix4(),m=new T.Matrix4();
  const {p,r}=await visit(pool,options(key,hand),q=>{
    const {b,session,body,things}=q,k=b.steps,api=pool.api,o=body.makers[5];
    const age=bump&&k>bump?k-1-bump:null;
    eq(q.frames,frame++);eq(when(q),age);
    eq([o.code,o.name,o.kind,o.canThrow,o.knock,o.x,o.z,o.y,o.tall],
      ['N6','Tool trolley','clang',false,.45,33.2,7.1,0,.3632]);
    const stock=api.copyAt('N6'),{x,z,rot}=fit.home;
    eq([stock.at,stock.turn,stock.home],[[x,age===null?0:.139,z],[rot,0,age===null?0:half],fit.home]);
    eq(session.story.filter(e=>e.type==='bump'&&e.what==='N6').map(e=>e.t*hz),age===null?[]:[bump]);
    checkDoors(pool,fit);room??=tiles(pool,fit,bounds);
    if(k>=marks.hidden)after.push(sample(q,buffers));
    assert(!mesh.parent&&things.group.matrixWorld.equals(identity));
    const parent=things.group.children.slice(),bound=fit.pail.boundingSphere.clone(),vis=fit.pail.visible;
    const otherVisible=first.subarray(0,lo),last=first.subarray(hi);
    buffers.forEach((a,i)=>a.copy(scratch[i]));
    const checkBack=()=>{
      eq(mesh.parent,null);eq(things.group.children.length,parent.length);
      assert(things.group.children.every((m,i)=>m===parent[i]));
      eq(api.copyAt('N6'),stock);eq(fit.pail.visible,vis);
      assert(fit.pail.boundingSphere.equals(bound));
      assert(buffers.every((a,i)=>a.equals(scratch[i])));
    };
    // Interrupt a real draw before motion, and again during the fall.
    if(k===0||age===13){
      const err=new Error('deliberate interrupted inspection');
      assert.throws(()=>instead(q,mesh,()=>{throw err;}),e=>e===err);resets++;checkBack();
    }
    instead(q,mesh,s=>{
      eq(s.age,age);eq(s.stock,stock);
      assert(mesh.parent===things.group&&mesh.visible&&things.group.visible);
      eq([api.copyAt('N6').shown,api.copyAt('N7')],[false,q.copy]);
      fit.pail.getMatrixAt(slot,m);eq(m.elements,omitted);
      assert(otherVisible.equals(scratch[0].subarray(0,lo))&&last.equals(scratch[0].subarray(hi)));
      assert(others.every((a,i)=>a.equals(scratch[i+1])));
      if(age===null)eq(s.angle,0);
      else if(age>=duration)eq(s.angle,half);
      else assert(s.angle>=0&&s.angle<half);
      eq(s.pivot,s.angle<=transfer?'tyre':'stop');
      if(k===0)clock.copy(mesh.matrixWorld);
      if(age===null||age===0)assert(mesh.matrixWorld.equals(clock));
      if(age!==null&&age<=duration)angles.push([age,k,s.angle,s.pivot]);
      draws.push([k,s.age,s.angle,...mesh.matrixWorld.elements]);
      take(s,true,fit);
    });
    checkBack();
  },({b,source})=>{
    moves.push([b.steps,b.x,b.z,b.yaw,b.pitch,b.phase,b.pace,b.torch]);
    if(source.last.grab&&b.holding===5)assert.fail('took the non-throwable trolley');
  });
  eq([hash(r),hash(p.rows),p.marks,r.frames,hash(moves),hash(after),shape(mesh)],
    [info.full,hash(rows),marks,frame,hash(control),hash(normal),model]);
  compare?.(moves,marks);
  for(const b of r.beats)for(const s of b.sounds)if(s.thing==='N6'){
    eq([s.what,s.x,s.z,s.kind],['knocked',33.2,7.1,'clang']);knocks.push(b.step);
  }
  eq(knocks,info.cues.knock);eq(resets,bump?2:1);
  const walk=clearance(moves,bounds);
  eq([walk.approach,walk.pace],[[565.685,4070],[bump?'run':'sneak']]);
  assert(walk.gap>48);
  if(bump){
    eq(angles.length,duration+1);
    for(const [j,[age,k,t]] of angles.entries()){
      eq([age,k],[j,bump+1+j]);assert(j===0||t>angles[j-1][2]);
    }
    assert(bump>=walk.first&&bump<=walk.last);
    eq([angles[0][2],angles.at(-1)[2],angles.find(a=>a[3]==='stop')[0]],[0,half,24]);
  }else eq(angles,[]);
  const receipt={info,model,room,proof,walk,movement:hash(moves),restored:frame,resets,
    guard:hash(normal),matched:normal.length,draws:hash(draws),buffers:buffers.length,knocks,angles};
  mesh.material.dispose();mesh.geometry.dispose();
  return receipt;
}

// Swapping hands also mirrors the look towards H5's inner grip.
// Check the actual 28-step reach, hold and return, not just a
// tolerance on the two gaze angles. All non-gaze samples must match.
function mirrored(left,right,m){
  eq(right.length,left.length);eq(m.reach-m.wait,28);
  const blend=t=>T.MathUtils.smoothstep(t,0,1);
  let peak=0;
  for(const [i,[k,x,z,yaw,pitch,...rest]] of right.entries()){
    const [j,u,v,turn,angle,...other]=left[i];
    eq([k,x,z,...rest],[j,u,v,...other]);
    const delta=.64*blend((k-m.wait)/28)*(1-blend((k-m.letGo)/(m.free-m.letGo)));
    assert(Math.abs(turn-yaw-delta)<1e-12,'unexpected yaw difference at '+k);
    assert(Math.abs(pitch-angle)<1e-12,'unexpected pitch difference at '+k);
    peak=Math.max(peak,turn-yaw);
  }
  assert(Math.abs(peak-.64)<1e-12);
}
export async function check(which='both',choice){
  const hands=which==='both'?['left','right']:[which];
  assert(hands.every(a=>a==='left'||a==='right'));assert(!choice||keys.includes(choice));
  const pool=await museum(),pairs=[];
  for(const key of choice?[choice]:keys){
    let left,track;
    for(const hand of hands){
      const c=await pair(pool,key,hand,undefined,(moves,marks)=>{
        if(track)mirrored(track,moves,marks);else track=moves;
      }),{info:v,walk,knocks,angles}=c;
      const proof={steps:v.steps,frames:v.frames,approach:walk,free:v.free,rules:v.rules,
        caught:v.caught,heard:v.heard,chased:v.chased,cues:v.cues,knocks,angles,scene:c.draws};
      if(left)eq(proof,left);else left=proof;
      console.log('Matched',key,hand,hash(c),JSON.stringify({full:v.full,steps:v.steps,draws:c.restored,
        common:c.matched,resets:c.resets,buffers:c.buffers,walk,knocks,chased:v.chased,heard:v.heard,
        roll:angles.length?[angles[0][1],angles.at(-1)[1]]:null,caught:v.caught,fixed:v.cues.fixed}));
      pairs.push(c);
    }
  }
  const total=f=>pairs.reduce((a,p)=>a+f(p),0);
  const doc={cases:pairs.length,visits:2*pairs.length,steps:2*total(p=>p.info.steps),draws:2*total(p=>p.restored),
    trial:total(p=>p.restored),compared:total(p=>p.matched),interrupts:total(p=>p.resets),buffers:pairs[0].buffers,
    assets:hash(pool.assets),model:hash(pairs[0].model),room:pairs[0].room,proof:hash(pairs)};
  console.log('Verified',which,choice??'all',hash(doc),JSON.stringify(doc));return doc;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which,key,...extra]=process.argv.slice(2);eq(extra,[]);await check(which,key);
}
