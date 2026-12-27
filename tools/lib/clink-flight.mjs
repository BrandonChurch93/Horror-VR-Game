// R777. Do not accept a distraction just because the point physics
// missed a wall. Follow the installed office crockery as a whole.
import assert from 'node:assert/strict';
import {Box3,Matrix4,Triangle,Vector3} from 'three';
import {hash,hz,map,rules} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),V=()=>new Vector3();
const d=map.doors.find(x=>x.code==='D21'),g=rules.hand.gravity;
eq([d.a,d.b,d.wall,d.x,d.y,d.w,map.door_h,map.wall],['lobby','office','v',26,37.5,1.4,2.1,.15]);
const lo=d.x-map.wall,hi=d.x+map.wall;
function near(a,b,tolerance=3e-6){
  assert(Math.abs(a-b)<tolerance,a+' vs '+b);
}
const point=(p,i,w)=>V().fromBufferAttribute(p,i).applyMatrix4(w);
function drawn(mesh){
  assert(mesh.isInstancedMesh&&mesh.count===1&&mesh.visible);
  const m=new Matrix4();mesh.getMatrixAt(0,m);
  m.premultiply(mesh.matrixWorld);near(m.determinant(),1);
  return m;
}
// The adjacent rooms own half the reveal each. Select actual triangles
// once; include the glass as well as the opaque shell. No assumption
// that the space below the map's header is empty in the built rooms.
function jambs(scene){
  const zone=new Box3(V().set(lo,0,d.y-d.w/2),V().set(hi,map.door_h+1,d.y+d.w/2));
  const faces=[];
  scene.traverseVisible(o=>{
    if(!o.isMesh||!(/^(office|lobby)_/.test(o.name)))return;
    assert(!o.isInstancedMesh);
    const p=o.geometry.attributes.position,ix=o.geometry.index;
    for(let i=0;i<(ix?.count??p.count);i+=3){
      const abc=[0,1,2].map(j=>point(p,ix?ix.getX(i+j):i+j,o.matrixWorld));
      const tri=new Triangle(...abc);
      if(zone.intersectsTriangle(tri))faces.push({name:o.name,index:i/3,tri});
    }
  });
  for(const r of [d.a,d.b])assert(faces.some(f=>f.name.startsWith(r+'_')),r+' reveal');
  return faces;
}
// Clip the centre-line interval against the expanded thickness of
// the wall. The stack is upright and translates without rotation.
// Linear interpolation between consecutive poses bounds the entire
// displayed step, not just its endpoints.
function crossing(ctx,air){
  const mesh=ctx.scene.getObjectByName('copies: mugs crock');
  const m=drawn(mesh),p=mesh.geometry.attributes.position;
  const shape=m.clone().setPosition(0,0,0);
  const vertices=Array.from({length:p.count},(_,i)=>point(p,i,shape));
  const box=new Box3().setFromPoints(vertices),faces=jambs(ctx.scene);
  near(box.min.y,0);near(box.max.y,.3);
  const cells=[],hits=new Set(),over=[];
  let header=Infinity,side=Infinity,sill=Infinity;
  for(let i=1;i<air.length;i++){
    const [k,...now]=air[i],a=V().fromArray(air[i-1],1),b=V().fromArray(now);
    if(b.x+box.max.x<lo||a.x+box.min.x>hi)continue;
    assert(b.x>a.x);
    const first=Math.max(0,(lo-box.max.x-a.x)/(b.x-a.x));
    const last=Math.min(1,(hi-box.min.x-a.x)/(b.x-a.x));
    assert(first<=last);
    const A=box.clone().translate(a.clone().lerp(b,first));
    const B=box.clone().translate(a.clone().lerp(b,last));
    const sweep=A.union(B);
    header=Math.min(header,map.door_h-sweep.max.y);
    side=Math.min(side,sweep.min.z-(d.y-d.w/2),d.y+d.w/2-sweep.max.z);
    sill=Math.min(sill,sweep.min.y);
    for(const f of faces)if(sweep.intersectsTriangle(f.tri))hits.add(f.name+'#'+f.index);
    // A loose bounding box alone cannot prove that a mug went
    // through a wall. Count actual model points inside the lintel.
    const above=vertices.filter(v=>v.x+b.x>lo&&v.x+b.x<hi&&v.y+b.y>map.door_h);
    if(above.length)over.push([k,above.length]);
    cells.push([k,first,last,...sweep.min.toArray(),...sweep.max.toArray()]);
  }
  assert(cells.length>1&&side>0&&sill>0);
  const clear=header>0&&hits.size===0;
  if(!clear)assert(header<0&&hits.size>0&&over.length>0);
  return {clear,header:round(header),side:round(side),sill:round(sill),steps:[cells[0][0],cells.at(-1)[0]],
    vertices:p.count,triangles:faces.length,hits:[...hits],over,profile:hash([cells,faces,vertices])};
}
export function flight(p){
  const {marks:m,spec}=p,air=[],carried=[];
  let launch,first,door,land,prior,chips;
  function watch(ctx){
    const {k,phase,game,state,scene,api}=ctx;
    if(k<m.offer||k>m.release+80||land||!['night','caught'].includes(phase)||ctx.elapsed)return;
    const b=game.body.state,o=game.body.makers[30],whole=api.copyAt('N31'),pieces=api.copyAt('N31/broken');
    const pos=[o.x,o.y,o.z];
    eq([o.code,o.takes,game.things.as(30),whole.shown,pieces.shown],['N31','mugs','copy',!o.broken,o.broken]);
    if(k===m.offer)eq([b.offer,b.holding,whole.at],[30,-1,[25.1,.9,39.5]]);
    if(spec.mug==='empty'||k===m.offer){
      eq([o.moved,o.air,b.holding,game.things.drawn(30)],[false,false,-1,'standing']);return;
    }
    if(k<m.release||spec.mug==='keep'){
      eq([b.holding,o.moved,o.air,game.things.hand()?.carries],[30,true,false,'N31']);
      if(k===m.grab||k===m.go||k>=m.swing)carried.push([k,...pos]);return;
    }
    if(k===m.release){
      const {thing,dir,speed,foot}=state.thrown;
      eq([thing,b.held,b.holding],[30,foot,-1]);assert(speed<rules.hand.throwMax);
      // The grip supplies a vector, NOT a unit vector. body.step
      // normalizes before applying the speed limit, even on a flat cast.
      const len=Math.hypot(...dir);
      assert(len>1e-6);
      const velocity=dir.map(v=>v*(speed/len));
      velocity.forEach((v,i)=>near(v,[spec.vx,spec.vy,spec.vz][i],.0001));
      launch={k,foot,velocity,speed};
      air.push([k-1,...foot]);
    }
    eq(k,air.at(-1)[0]+1);
    const j=k-m.release+1;
    for(const i of [0,1,2]){
      const h=i===1?g*j*(j+1)/(2*hz*hz):0;
      const v=launch.foot[i]+j*launch.velocity[i]/hz-h;
      near(pos[i],i===1?Math.max(0,v):v,1e-8);
      if(i===1)eq([o.air,o.broken],[v>0,v<=0]);
    }
    air.push([k,...pos]);
    if(o.air){
      const mat=drawn(scene.getObjectByName('copies: mugs crock'));
      eq(whole.at,pos);V().setFromMatrixPosition(mat).toArray().forEach((v,i)=>near(v,pos[i]));
      const shape=mat.setPosition(0,0,0).toArray();
      first??=shape;eq(shape,first);
      if(!door&&o.x>hi+.3)door=crossing(ctx,air);
    }else{
      eq([o.y,game.things.drawn(30),game.things.pieces(30),pieces.at],[0,'broken',{as:'shape',at:pos},pos]);
      const bits=scene.getObjectByName('copies: mugs_broken crock'),mat=drawn(bits);
      V().setFromMatrixPosition(mat).toArray().forEach((v,i)=>near(v,pos[i]));
      const pts=bits.geometry.attributes.position;
      const pile=new Box3().setFromPoints(Array.from({length:pts.count},(_,i)=>point(pts,i,mat)));
      near(pile.min.y,0,.0001);near(pile.max.y,.04,.0001);
      chips={vertices:pts.count,bounds:[...pile.min.toArray(),...pile.max.toArray()].map(round)};
      land=[k,...pos];assert(door);
    }
    if(prior)assert(pos[0]>prior[0]);prior=pos;
  }
  function finish(){
    eq(!!launch,spec.mug==='cast');
    eq(!!carried.length,spec.mug!=='empty');
    if(!launch)return {carried:hash(carried)};
    assert(land);
    const path=air.map(([k,...pt])=>[k-m.release,...pt]);
    return {carried:hash(carried),release:launch.k,from:launch.foot.map(round),velocity:launch.velocity.map(round),
      speed:round(launch.speed),floor:land.map(round),peak:round(Math.max(...air.map(a=>a[2]))),
      path:hash(path),steps:air.length-1,door,chips};
  }
  return {watch,finish};
}
