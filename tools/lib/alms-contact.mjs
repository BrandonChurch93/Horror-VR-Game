// R764. Rendered poses, not a change to the collision rules. The glove
// is skinned at the sample. Include both the original and the replacement.
// node tools/lib/alms-contact.mjs left|right
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {contact,triangles} from './pass-room.mjs';
import {collider} from './caddy-contact.mjs';
import {prepare,run} from './tins-route.mjs';
import {mount} from './alms-object.mjs';
import {visit} from './alms-input.mjs';
import {seed,cases,outcome} from './alms-check.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,V=(...x)=>new T.Vector3(...x),M=()=>new T.Matrix4();
const mm=v=>Math.round(v*1e6)/1e3,pt=p=>p.toArray().map(mm);
export function hall(pool){
  const walls=[],floor=[];
  pool.room.group.updateMatrixWorld(true);
  pool.room.group.traverse(o=>{
    if(!o.isMesh||!o.visible)return;
    const f=triangles(o,o.matrixWorld,o.name);
    f.forEach((t,i)=>t.face=i);
    if(o.name.endsWith('_floor')){
      assert(f.every(({box:b})=>b.min.y===0&&b.max.y===0));
      floor.push(...f);
    }else walls.push(...f);
  });
  assert(walls.some(t=>t.name==='lobby_wood')&&floor.some(t=>t.name==='lobby_floor'));
  return {walls,floor};
}

// The installed instanced geometry has no part list. Give its local
// triangles one name on a wrapper, not on the actual copy.
export function form(mesh){
  const g=mesh.geometry,parts=mesh.userData.parts??
      [{piece:'stand-in',first:0,count:g.index.count}];
  const probe=collider({geometry:g,userData:{parts}});
  const moves=new Map();
  function position(world){
    const orient=world.clone().setPosition(0,0,0),key=orient.elements.join('/');
    if(!moves.has(key)){
      const faces=triangles(mesh,orient,'copy'),box=new T.Box3(),foot=[];
      for(const t of faces)box.union(t.box);
      const p=g.attributes.position;
      for(let i=0;i<p.count;i++){
        const v=V().fromBufferAttribute(p,i).applyMatrix4(orient);
        if(v.y===box.min.y)foot.push(v);
      }
      assert(foot.length&&Math.abs(box.min.y)<.00001&&moves.size<3);
      for(const q of parts)for(let j=q.first;j<q.first+q.count;j+=3)faces[j/3].name=q.piece;
      moves.set(key,{faces,foot,box});
    }
    return moves.get(key);
  }
  return {probe,position};
}

// Compare the actual faces, not the dimensions of a drawing or grid cell.
// Report the surface and its index even for a single crossing on the way down.
export function wallsAt(model,world,room){
  const {box,foot,faces}=model.position(world),v=V().setFromMatrixPosition(world);
  const here=box.clone().translate(v),tri=new T.Triangle(),local=new T.Box3();
  const hits={},base={},u=V(),tmp=V();
  for(const {name,face,t,box:b} of room.walls){
    if(!here.intersectsBox(b)||!here.intersectsTriangle(t))continue;
    local.copy(b).translate(u.copy(v).negate());
    tri.a.subVectors(t.a,v);tri.b.subVectors(t.b,v);tri.c.subVectors(t.c,v);
    for(const f of faces){
      if(!local.intersectsBox(f.box)||!f.box.intersectsTriangle(tri)||!contact(tri,f.t))continue;
      const k=name+':'+face;
      (hits[k]??=new Set()).add(f.name);
    }
  }
  if(v.y===0){
    for(const p of foot){
      u.addVectors(p,v);
      const f=room.floor.find(({t})=>t.closestPointToPoint(u,tmp).distanceTo(u)<.000011);
      // The wall control straddles the gap between the two floor
      // meshes. Do not snap these vertices to the nearest room.
      const key=f?.name??'unsupported';
      base[key]=(base[key]||0)+1;
    }
  }
  return {hits:Object.fromEntries(Object.entries(hits).map(([k,s])=>[k,[...s].sort()])),
    floor:base,box:here,at:pt(v)};
}

function runs(seq){
  const out=[];
  for(const s of seq){
    const end=out.at(-1);
    if(end&&end[1]===s-1)end[1]=s;
    else out.push([s,s]);
  }
  return out;
}
// Expand the stationary wait above a falling object. The original input
// reader takes one display sample at the end of the 17-step pause. Keep
// the unexpanded route as a control for every simulation step and sound.
export function exposed(k,hold=false){
  const {rows,mark}=visit({...cases[k],hold});
  if(!cases[k].drop)return rows;
  let step=0,added=0;
  const expanded=rows.flatMap((p,j)=>{
    if(j>=2)step+=p.n;
    if(step!==mark.rest)return [p];
    eq([step,p.n],[396,17]);added+=p.n-1;
    return Array.from({length:p.n},()=>({...structuredClone(p),n:1}));
  });
  eq(added,16);return expanded;
}
export function inspect(pool,room,k,swap){
  const paths=[],surfaces={},pieces={},marks={},rests=[],cache=new Map(),wallCache=new Map();
  const keep=cases[k].drop?[314,315,351,363,364,365,368,375,387,388,442,443,475]:
    [314,315,351,3119,3120,3121,3122,3146,3147,3150,3196];
  let model,version,flight=0;
  function observe(q){
    const {trial,b,o,i}=q,s=b.steps;
    const mesh=swap?trial.mesh:pool.old[0],pose=M();
    if(swap)pose.copy(mesh.matrixWorld);
    else {mesh.getMatrixAt(pool.index,pose);pose.premultiply(mesh.matrixWorld);}
    assert(mesh.visible&&Math.abs(pose.determinant()-1)<1e-6);
    // R765: the tray base may stay still while the handle moves.
    // Invalidate both the wall faces and the skinned hand probe.
    const revision=mesh.geometry.attributes.position.version;
    if(!model||revision!==version){model=form(mesh);version=revision;}
    const suffix=version?':'+version:'';
    const key=pose.elements.join('/')+suffix;
    if(!wallCache.has(key))wallCache.set(key,wallsAt(model,pose,room));
    const {hits,floor,at}=wallCache.get(key);
    const hand=pool.hands.left.mesh;
    eq(Math.sign(hand.matrixWorld.determinant()),q.hand==='left'?1:-1);
    const id=hash([pose.elements,hand.matrixWorld.elements,hand.skeleton.bones.map(b=>b.matrixWorld.elements)])+suffix;
    if(!cache.has(id))cache.set(id,model.probe.glove(hand,pose.clone().invert()));
    const touch=cache.get(id);
    if(Object.keys(floor).length&&(!rests.length||hash([at,floor])!==hash(rests.at(-1).slice(1))))
      rests.push([s,at,floor]);
    for(const [name,n] of Object.entries(touch.parts))if(n)(pieces[name]??=[]).push(s);
    for(const [name,list] of Object.entries(hits)){
      const a=surfaces[name]??={steps:[],parts:new Set()};
      a.steps.push(s);list.forEach(p=>a.parts.add(p));
    }
    if(o.air)flight++;
    if(keep.includes(s))marks[s]=[b.holding===i,o.air,touch.hits,Object.keys(touch.parts),at];
    paths.push([s,id,hits,floor,touch]);
  }
  function finish(){
    const crossed=Object.entries(surfaces).map(([name,z])=>[name,runs(z.steps),[...z.parts].sort()]);
    const parts=Object.fromEntries(Object.entries(pieces).map(([p,x])=>[p,runs(x)]));
    return {frames:paths.length,flight,walls:wallCache.size,hands:cache.size,
      path:hash(paths),crossed,parts,rests,marks};
  }
  return {observe,finish};
}

// Pin failures as well as clearances. These are intersections of drawn
// triangles (not penetration depths or collision impulses). A resting
// corner in the desk is not made correct by finding floor under it.
function verify(a,k,swap,hand,hold){
  const right=hand==='right',count=s=>a.marks[s][2];
  eq(a.rests.length,hold?1:2);
  for(const [,,floor] of a.rests)eq(floor,{lobby_floor:swap?49:12});
  eq(count(315),swap?(right?12:43):0);
  if(cases[k].drop){
    eq([a.flight,count(368),count(388),count(443)],[24,0,0,swap?(right?92:197):0]);
    eq(a.marks[443][4],a.marks[388][4]);
  }else if(hold){
    eq([a.flight,count(3120),count(3196)],[0,count(3119),count(3119)]);
  }else{
    eq([a.flight,count(3122),count(3147)],[27,0,0]);
    if(k==='dash')eq([count(3120),count(3121)],swap?(right?[0,0]:[150,0]):right?[67,38]:[73,70]);
  }
  if(k!=='straight'){eq(a.crossed,[]);return;}
  eq(a.crossed.map(([f])=>f),[1434,1492,1493,1496,1504,1505,1506,1507,1430].map(n=>'lobby_wood:'+n));
  eq(a.crossed[0][1][0][0],3142);
  assert(a.crossed.at(-1)[1].some(([first,last])=>first===3146&&last>=3147));
}

export async function check(hand){
  assert(['left','right'].includes(hand));
  const pool=await prepare('N29'),room=hall(pool),record=[];
  console.log('Shell',room.walls.length,room.floor.length);
  for(const [k,hold=false] of [['drop'],['high'],['dash'],['dash',true],['straight']]){
    const rows=exposed(k,hold);
    const prior=cases[k].drop?await run(pool,visit(cases[k]).rows,{seed,hand}):null;
    let original;
    for(const swap of [false,true]){
      const test=inspect(pool,room,k,swap);
      const r=await run(pool,rows,{seed,hand,mount:swap?mount:null,observe:test.observe});
      const proof=outcome(r,k,hold),a=test.finish();
      if(prior)for(const f of ['steps','body','rules','grabs','throws','landings','final'])eq(r[f],prior[f],f);
      eq(a.frames,r.frames);eq(a.rests[0][0],0);
      verify(a,k,swap,hand,hold);
      if(swap)eq(hash(r),original);else original=hash(r);
      const title=[hand,k,hold?'carry':'release',swap?'coins':'wood'].join('.');
      console.log(title,hash(a),JSON.stringify(a));
      if(!hold){
        eq(a.flight,proof.flight.at-proof.flight.step);
        eq(a.rests.at(-1)[0],proof.flight.at);
      }
      record.push([title,original,a]);
    }
  }
  console.log('Clearance',hand,hash(record));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,...args]=process.argv.slice(2);eq(args,[]);await check(hand);
}
