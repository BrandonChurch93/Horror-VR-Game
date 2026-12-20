// R494. Geometry audit of two isolated copies of the van interior. This reads
// no rendered colour. A path through the wall is not a visible enemy.
// node tools/lib/van-xr-pane.mjs PATH_TO_PAIR [saved-dock-logic-output]
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {XR} from '../../src/xr/numbers.js';
import {makeBody} from '../../src/game/body.js';
import {makeBody as makeRig} from '../../src/xr/body.js';
import {makeWords} from '../../src/xr/words.js';
import {gaze} from './van-xr-gaze.mjs';
import {hash,sha,nav,map,rules,world} from './listener-walk.mjs';
import {size,site,field,BOARD,BAR} from './xr-cover-field.mjs';

const eq=assert.deepEqual,rad=a=>a*Math.PI/180;
const near=(a,b,e=1e-7)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=e,a+' vs '+b);
const H=site('H2'),[x,eye,z]=H.place,free=new Uint8Array(read('data/free.u8'));
const spots=makeBody({map,rules,nav,free,sight:world.sight}).hides,spot=spots[H.i];
eq([size,T.REVISION,spot.code,spot.node,spot.eye,spot.ez],[320,'187','H2',1051,.3,6.45]);
export const pins={
  base:{hide:'9bdf1561f142d364209db8952bc2482d177d1fbb54a4da7ae8083781552891e0',
        numbers:'2d76fbc61bdaad4ce1f3a3da7e5e03af5ef4453a6fe156ec83ffa936e8e5f905'},
  pane:{hide:'568341841b5818eb9cd15238d7953df274ef84b4d04b2927a90fde638608dd9c',
        numbers:'33fa5c9b8fc44d8538c12fb794b44b5c0080fd981dc2b9746df1aae796fb3055'}
};

export async function pair(dir) {
  const files={};
  // Verify both complete module pairs before importing any candidate code.
  for(const [side,ids] of Object.entries(pins)){
    files[side]={};
    for(const [k,id] of Object.entries(ids)){
      const path=resolve(dir,side,k+'.js');
      eq(realpathSync(path),path);assert(lstatSync(path).isFile());
      eq(sha(read(path)),id,path);
      if(side==='base')eq(sha(read(join('src/xr',k+'.js'))),id);
      files[side][k]=pathToFileURL(path).href;
    }
  }
  const out={};
  for(const [k,f] of Object.entries(files)){
    const {makeHide}=await import(f.hide),{XR}=await import(f.numbers);
    out[k]={makeHide,XR};
  }
  const {side,...other}=out.pane.XR.hide;
  eq({...out.pane.XR,hide:other},out.base.XR);
  eq(side,{eyes:.063,spots:{H2:{from:[2.75,6.45],to:[4.75,6.45]}}});
  return out;
}
export function start({makeHide,XR}){
  const scene=new T.Scene(),h=rules.stage.hide;
  eq([h.byKind,h.dim],[false,H.dim]);
  const view=()=>({band:h.band,dim:h.dim,upright:!!h.upright,fov:rules.hand.fov});
  const a=makeHide({scene,view});
  eq(scene.children.length,1);assert(scene.children[0]===a.mesh);
  const place=p=>{
    a.frame({spot:p,eye:p?.eye??1.7});scene.updateMatrixWorld(true);
    eq([a.mesh.visible,a.state.on,a.state.i],[!!p,!!p,p?.i??-1]);
  };
  const end=()=>{place(null);a.mesh.geometry.dispose();a.mesh.material.dispose();};
  return {...a,place,end,XR};
}
const bounds=arr=>[Math.min(...arr),Math.max(...arr)];
const wallOf=(m)=>{
  const {attributes:{position:p,color:c},index:f}=m.geometry;
  eq([p.itemSize,c.itemSize,c.count,f.itemSize],[3,4,p.count,1]);
  eq([f.count%3,m.geometry.drawRange.start,m.geometry.drawRange.count],[0,0,Infinity]);
  const corner=k=>{
    const i=f.getX(k);assert(i>=0&&i<p.count);
    eq([c.getX(i),c.getY(i),c.getZ(i)],[0,0,0]);
    const v=[p.getX(i),p.getY(i),p.getZ(i),c.getW(i)];
    assert(v.every(Number.isFinite));return v;
  };
  return Array.from({length:f.count/3},(_,j)=>[0,1,2].map(k=>corner(j*3+k)));
};
function renderRules(a){
  const m=a.mesh,v=m.material;
  return [m.matrixWorld.elements,m.name,m.renderOrder,m.frustumCulled,
    v.visible,v.color.getHex(),v.transparent,v.opacity,v.vertexColors,v.depthTest,v.depthWrite,
    v.side,v.blending,v.toneMapped,v.alphaTest,v.polygonOffset];
}
// Equal area alone does not rule out a missing face compensated by a
// duplicate. Each rectangle must be tiled by two distinct triangles
// sharing a diagonal. Neither the winding nor the diagonal is prescribed.
// The front fade stops at the corner: column 0 and column 1 of the
// *indexed* grid coincide, but the vertices must still have distinct IDs.
export function lattice(faces,indices){
  const unique=v=>[...new Set(v)].sort((a,b)=>a-b);
  const u=unique(faces.flat().map(p=>-p[2])),v=unique(faces.flat().map(p=>p[1]));
  eq([u.length,v.length,faces.length,indices.length],[5,6,50,150]);
  eq([Math.min(...indices),Math.max(...indices),unique(indices).length],[40,75,36]);
  const along=[u[4],...u.toReversed()];
  const bins=new Map();
  for(const [n,tri] of faces.entries()){
    const vertices=tri.map(([,y,z,c],k)=>{
      const id=indices[n*3+k]-40,i=id%6,j=Math.floor(id/6);
      eq([along[i],v[j]],[-z,y]);
      eq(c,i>=2&&i<=3&&j>=2&&j<=3?H.dim:1);
      return [i,j];
    });
    const [l,r]=bounds(vertices.map(([i])=>i)),[b,t]=bounds(vertices.map(([,j])=>j));
    eq([r-l,t-b],[1,1]);
    const cell=l+5*b,local=vertices.map(([i,j])=>i-l+2*(j-b));
    eq(new Set(local).size,3);
    const absent=[0,1,2,3].find(k=>!local.includes(k));
    if(!bins.has(cell))bins.set(cell,[]);
    bins.get(cell).push(absent);
  }
  eq(bins.size,25);
  for(const a of bins.values())eq([a.length,a[0]+a[1]],[2,3]);
  return {u,v};
}
// Decode the changed triangles, not the declared size of the hole. This
// also checks faces whose positions didn't change but whose opacity did.
export function shape(a,b,rim){
  const prior=wallOf(a),next=wallOf(b);
  eq([prior.length,next.length],[60,108]);
  eq(prior.slice(0,52),next.slice(0,52));eq(prior.slice(-6),next.slice(-6));
  const before=prior.slice(52,-6),after=next.slice(52,-6);
  const grid=lattice(after,b.geometry.index.array.slice(52*3,102*3));
  near(grid.u[0],-rim.planeOffset);near(grid.u[4],H.f);
  eq([grid.v[0],grid.v[5]],[-3,3]);
  for(const [x,y,z,c] of before.flat()){near(x,rim.planeOffset);eq(c,1);}
  for(const [x,y,z,c] of after.flat()){
    near(x,rim.planeOffset);assert(c===1||c===H.dim);
    assert(y>=-3&&y<=3&&-z>=-rim.planeOffset-1e-7&&-z<=H.f+1e-7);
  }
  const edge=after.filter(f=>f.some(p=>p[3]<1)),clear=after.filter(f=>f.every(p=>p[3]<1));
  eq(clear.length,2);
  const range=faces=>[bounds(faces.flat().map(p=>-p[2])),bounds(faces.flat().map(p=>p[1]))];
  const rect=range(clear),outer=range(edge);
  for(const [j,set] of [rim.along,rim.height].entries()){
    for(let k=0;k<2;k++)near(rect[j][k],set[k]);
    assert(outer[j][0]<rect[j][0]&&outer[j][1]>rect[j][1]);
  }
  const area=faces=>faces.reduce((s,[[,y0,z0],[,y1,z1],[,y2,z2]])=>
    s+Math.abs((y1-y0)*(z2-z0)-(y2-y0)*(z1-z0))/2,0);
  const collapsed=after.flatMap((tri,i)=>area([tri])===0?[52+i]:[]);
  eq(collapsed,[52,53,62,63,72,73,82,83,92,93]);
  for(const index of collapsed)for(const [x,y,z,c] of next[index])eq([-z,c],[H.f,1]);
  const corners=next.slice(0,50).flat().filter(([u])=>u===after[0][0][0]);
  assert(corners.length&&corners.every(([u,y,z,c])=>-z===H.f&&c===1));
  eq(bounds(corners.map(p=>p[1])),[-3,3]);
  const [w,h]=rect.map(([a,b])=>b-a);
  near(area(clear),w*h);near(area(after),area(before));
  near(outer[1][0]-rim.top,rim.required);
  near(outer[1][1]-rect[1][1],H.side-H.halfWidth);
  near(rect[0][0]-outer[0][0],H.side-H.halfWidth);
  near(outer[0][1],H.f);
  return {faces:[prior.length,next.length],unmodified:prior.length-before.length,collapsed,
    clear:rect,outer,promptGap:outer[1][0]-rim.top,plane:before[0][0][0]};
}
export function rooms(a,b,rim){
  const rows=[],changed=[];
  // Direct transitions, including into and out of the other "under" spot,
  // exercise the shell key. Don't infer all hides from one example per kind.
  const seq=[...spots,...spots.toReversed(),...['H2','H9','H2','H3','H2'].map(k=>spots.find(s=>s.code===k))];
  let geometry;
  for(const s of seq){
    a.place(s);b.place(s);
    eq(renderRules(a),renderRules(b));
    for(const name of ['lookOut','wayOut','aim'])eq(a[name](s),b[name](s));
    const {side,...old}=b.state;eq(old,a.state);
    eq([s.x,s.eye,s.z],b.state.place);
    const v=[s.code,hash(wallOf(a.mesh)),hash(wallOf(b.mesh))];
    if(s.code==='H2'){
      assert(side&&side.wall==='right');assert.notEqual(v[1],v[2]);
      const g=shape(a.mesh,b.mesh,rim);if(geometry)eq(g,geometry);geometry=g;
    }else{
      eq(side,null);eq(v[1],v[2]);
    }
    if(rows.length<spots.length){rows.push(v);if(v[1]!==v[2])changed.push(v[0]);}
    else eq(v,rows[s.i]);
  }
  eq([spots.length,changed],[23,['H2']]);
  for(const m of [a,b]){m.place(null);eq(m.mesh.visible,false);m.place(spot);}
  return {spots:rows.length,changed,placements:seq.length,digest:hash(rows),geometry};
}

// Raycaster reads the committed triangle buffers, interpolating vertex
// opacity on the actual face. One crossing: a shared edge isn't two walls.
const cast=new T.Raycaster(),startPoint=new T.Vector3(),dir=new T.Vector3();
export function opacity(m,from,to) {
  assert(m.visible);startPoint.fromArray(from);
  dir.fromArray(to).sub(startPoint);const len=dir.length();assert(len>0&&Number.isFinite(len));
  cast.set(startPoint,dir.normalize());cast.near=0;cast.far=len+1e-6;
  const hits=cast.intersectObject(m,false);assert(hits.length,'no interior crossing');
  const c=m.geometry.attributes.color;
  let alpha=null;
  for(const {distance,barycoord:p,face:{a,b,c:i}} of hits){
    near(distance,hits[0].distance);near(p.x+p.y+p.z,1);
    const value=p.x*c.getW(a)+p.y*c.getW(b)+p.z*c.getW(i);
    if(alpha!==null)near(value,alpha);else alpha=value;
  }
  assert(Number.isFinite(alpha)&&alpha>=H.dim-1e-6&&alpha<=1+1e-6);
  return alpha;
}

export function stereo(i,turn=-90,pitch=0,ipd=.063,head=H.place){
  assert((i===0||i===1)&&[turn,pitch,ipd,...head].every(Number.isFinite)&&
    head.length===3&&ipd>0&&ipd<H.side&&Math.abs(pitch)<90);
  const cam=new T.PerspectiveCamera(90,1,.01,50);
  cam.rotation.set(rad(pitch),rad(H.yaw+turn),0,'YXZ');
  cam.position.set((i-.5)*ipd,0,0).applyQuaternion(cam.quaternion).add(new T.Vector3(...head));
  cam.updateMatrixWorld(true);
  return cam;
}
const centres=(a,b)=>Array.from({length:size},(_,i)=>i).filter(i=>i+.5>a&&i+.5<b);
const rangeOf=q=>[q[0],q.at(-1)];
// Prove exclusion with a complete bounding rectangle of the feathered
// triangle patch in homogeneous camera space, not a single centre ray.
export function outside(cam,geometry){
  const M=cam.projectionMatrix.clone().multiply(cam.matrixWorldInverse);
  const [along,height]=geometry.outer;
  const p=along.flatMap(a=>height.map(b=>new T.Vector4(x+a,eye+b,z+geometry.plane,1).applyMatrix4(M)));
  return ['x','y','z'].some(k=>[-1,1].some(sign=>p.every(v=>sign*v[k]>v.w+1e-7)));
}

export function native(a,b,gap,geometry){
  const plane=new T.Plane(new T.Vector3(0,0,1),-gap.plane),ray=new T.Raycaster();
  const uv=new T.Vector2(),point=new T.Vector3();
  const rows=gap.eyes.map((prior,i)=>{
    eq(prior.i,i);eq(prior.meshes.map(m=>m.possible),[0,0,0,0]);
    const cam=stereo(i),o=cam.position.toArray(),{facets}=field(H,i,-90,0,'right');
    o.forEach((v,j)=>near(v,prior.origin[j],1e-10));
    // Independent matrix projection. World +z points directly along the
    // camera axis. Hence the rectangular target projects to a rectangle.
    const project=(u,v)=>new T.Vector3(u,v,gap.plane).project(cam);
    const A=project(gap.to,gap.sill),B=project(gap.from,0);
    const cols=centres((1+A.x)*size/2,(1+B.x)*size/2);
    const ys=centres((1-A.y)*size/2,(1-B.y)*size/2);
    eq([rangeOf(cols),rangeOf(ys)],[prior.columns,prior.rows]);
    let blocked=0,through=0,over=0;
    for(const row of ys)for(const col of cols){
      uv.set((col+.5)*2/size-1,1-(row+.5)*2/size);ray.setFromCamera(uv,cam);
      assert(ray.ray.intersectPlane(plane,point));
      const target=point.toArray();
      assert(point.x>gap.from&&point.x<gap.to&&point.y>0&&point.y<gap.sill);
      near(point.z,gap.plane);
      if(facets[row*size+col]&(BOARD|BAR))over++;
      if(Math.abs(opacity(a.mesh,o,target)-1)<1e-7)blocked++;
      if(Math.abs(opacity(b.mesh,o,target)-H.dim)<1e-7)through++;
    }
    const count=ys.length*cols.length;
    eq([blocked,through,over,prior.samples,prior.opaque],[count,count,0,count,count]);
    eq(outside(cam,geometry),false);
    return {eye:i?'right':'left',o,columns:cols.length,rows:ys.length,
      x:rangeOf(cols),y:rangeOf(ys),count,blocked,through,over};
  });
  eq(rows.length,2);
  return rows;
}

// This grid is uniform on the wall's target plane, NOT the 320-square
// stereo raster. Its two-eye total happens to equal the right-eye count.
export function uniform(a,b,gap,nx=107,ny=53){
  assert([nx,ny].every(v=>Number.isInteger(v)&&v>0&&v<=size));
  return gap.eyes.map(({origin:o})=>{
    let n=0;
    for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
      const p=[gap.from+(i+.5)*(gap.to-gap.from)/nx,(j+.5)*gap.sill/ny,gap.plane];
      near(opacity(a.mesh,o,p),1);near(opacity(b.mesh,o,p),H.dim);n++;
    }
    return {nx,ny,n};
  });
}

// Actual putInSpot board placement in Node. A no-paint canvas stands
// in only for texture drawing. Check the entire board (not letter ink).
export function boards(){
  assert(!('document' in globalThis));
  const ctx={clearRect(){},strokeText(){},fillText(){},measureText(){return {width:0};}};
  globalThis.document={createElement(tag){eq(tag,'canvas');return {getContext(t){eq(t,'2d');return ctx;}};}};
  try{return makeWords({scene:new T.Scene()});}
  finally{delete globalThis.document;}
}
function headRig(origin) {
  const r=makeRig({grid:nav,free,sight:world.sight,speeds:rules.player,share:rules.hand.crouch/rules.hand.eye});
  const s=r.state,after=phase=>r.after({x,z,phase},false,{phase,eye,roof:spot.roof});
  const initial=rad(origin.yaw);
  r.setHead(0,origin.localY,0,initial,rad(origin.pitch));r.place(x,z,0);
  after('entering');r.face(rad(H.yaw));
  const c=Math.cos(s.yaw),sn=Math.sin(s.yaw);
  return ([dx,dy,dz],turn)=>{
    r.setHead(c*dx-sn*dz,origin.localY+dy,sn*dx+c*dz,initial+rad(turn),0);
    after('hidden');
    const head=[s.hx,s.eye,s.hz];head.forEach((u,j)=>near(u,H.place[j]+[dx,dy,dz][j]));
    near(s.look,rad(H.yaw+turn));near(s.hideEye,eye);
    return {head,yaw:s.look,dark:s.dark};
  };
}
export function surveyBoard(words,sh,pose,geometry){
  words.frame({...pose,shell:sh,prompt:{lines:[{text:'Exit'}]}});
  const panel=words.where().prompt,mesh=words.boards.small.mesh;
  assert(panel&&mesh.visible);mesh.updateMatrixWorld(true);
  const p=mesh.geometry.attributes.position;
  eq(p.count,4);
  const corners=Array.from({length:p.count},(_,i)=>new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(mesh.matrixWorld));
  if(panel.wall==='right'){
    for(const q of corners){
      near(q.z,z+geometry.plane);
      assert(q.x>=x-H.side-1e-7&&q.x<=x+H.f+1e-7);
    }
    const gap=eye+geometry.outer[1][0]-Math.max(...corners.map(q=>q.y));
    assert(gap>=XR.words.inSpot.gap-1e-7,'soft edge reaches the exit instruction');
    return {panel,gap};
  }
  return {panel,gap:null};
}
export function movement(a,b,r,geometry){
  const {lean,gap,inputs}=r,move=headRig(inputs[0]),m=lean.move;
  const shifts=[[0,0],...Array.from({length:8},(_,i)=>[m*Math.cos(i*Math.PI/4),m*Math.sin(i*Math.PI/4)])];
  const extremes=[-m,m].flatMap(dx=>[-m,m].map(dz=>[dx,dz]));
  const turns=[0,...Array.from({length:180},(_,i)=>-1-i),...Array.from({length:180},(_,i)=>i-179)];
  const old=boards(),now=boards(),walls={},gaps=[],fixed=b.mesh.geometry;
  const core=[lean.along,lean.height].map(([l,h])=>[Math.ceil(1000*l)/1000,Math.floor(1000*h)/1000]);
  assert(lean.meshes.every(q=>q.possible===0)&&core.every(([l,h])=>l<h));
  let poses=0,rays=0,extra=0,panels=0;
  const test=o=>{
    let n=0;
    for(const u of core[0])for(const v of core[1]){
      const target=[u,v,gap.plane];
      near(opacity(a.mesh,o,target),1);near(opacity(b.mesh,o,target),H.dim);n++;
    }
    return n;
  };
  for(const [dx,dz] of shifts)for(const dy of [lean.low,0,lean.high]){
    const delta=[dx,dy,dz],state=move(delta,-90);
    near(state.dark,0);poses++;
    for(let i=0;i<2;i++)rays+=test(stereo(i,-90,0,.063,state.head).position.toArray());
    // Check each placement while turning and returning, including both
    // hysteresis transitions. The aperture must not follow the yaw.
    for(const d of turns){
      const pose=move(delta,d);near(pose.dark,0);
      b.frame({spot,eye:pose.head[1]});assert(b.mesh.geometry===fixed);eq(b.mesh.position.toArray(),H.place);
      const pre=surveyBoard(old,a.state,pose,geometry),post=surveyBoard(now,b.state,pose,geometry);
      eq(pre,post);panels++;
      const k=post.panel.wall;walls[k]=(walls[k]??0)+1;
      if(post.gap!==null)gaps.push(post.gap);
    }
  }
  for(const [dx,dz] of extremes)for(const dy of [lean.low,lean.high])for(const e of gap.eyes)
    extra+=test(e.origin.map((v,k)=>v+[dx,dy,dz][k]));
  const fades=[[0,lean.low-.001,0],[0,lean.high+.001,0],[m+.001,0,0],[0,0,-m-.001]].map(d=>{
    near(move([0,0,0],-90).dark,0);return move(d,-90).dark;
  });
  fades.forEach((d,i)=>{assert(d>0&&d<1);near(d,lean.fades[i]);});
  const low=move([0,lean.low,0],-90);
  const floor=[0,1].map(i=>{
    const o=stereo(i,-90,0,.063,low.head).position.toArray();
    return opacity(b.mesh,o,[nav.x[spot.node],.001,gap.plane]);
  });
  assert(floor.every(v=>v>1-1e-6),'retain lower-edge negative control');
  eq([poses,rays,extra],[lean.poses,lean.rays,64]);
  assert(gaps.length>0&&walls.front&&walls.back&&walls.right);
  for(const w of [now,old]){
    w.hide();for(const {mesh,tex} of Object.values(w.boards)){
      mesh.geometry.dispose();mesh.material.dispose();tex.dispose();
    }
  }
  return {core,poses,rays,extra,fades,panels,walls,clearance:bounds(gaps),lowFloor:floor};
}

export async function audit(dir,earlier) {
  const modules=await pair(dir),r=await gaze(earlier);
  const a=start(modules.base),b=start(modules.pane);
  try{
    const hides=rooms(a,b,r.rim),{geometry:g}=hides;
    const pixels=native(a,b,r.gap,g),grid=uniform(a,b,r.gap);
    const paths=movement(a,b,r,g);
    const total=pixels.reduce((s,e)=>s+e.count,0),fixed=grid.reduce((s,e)=>s+e.n,0);
    const front=r.inputs.map(input=>{
      const misses=[0,1].map(i=>[input.pitch,0].map(p=>outside(stereo(i,0,p),g)));
      assert(misses.flat().every(Boolean));
      return {name:input.name,pitch:input.pitch,unchanged:input.commands,misses};
    });
    const at=r.side.rows.map(({node,at,eyes})=>{
      const samples=r.gap.eyes.map(({origin:o},i)=>{
        const p=[at[0],eye,at[1]],old=opacity(a.mesh,o,p),now=opacity(b.mesh,o,p);
        near(old,eyes[i].hit.black);assert(now<=old+1e-7);
        return {framed:eyes[i].framed,room:eyes[i].clear,old,now};
      });
      return {node,samples};
    });
    for(const e of at.find(q=>q.node===spot.node).samples){
      eq([e.framed,e.room],[true,true]);near(e.old,1);near(e.now,H.dim);
    }
    return {scope:'Isolated geometry. No renderer, playthrough, moving enemy or human recognition verdict.',
      node:spot.node,from:r.gap.from,to:r.gap.to,plane:r.gap.plane,sill:r.gap.sill,dim:H.dim,
      hides,pixels,total,grid,fixed,paths,front,at,dock:r.dock,archive:r.earlier?.search??null};
  }finally{a.end();b.end();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,file,...extra]=process.argv.slice(2);eq(extra,[]);
  const result=await audit(dir,file);
  console.log('Native eye counts',result.pixels.map(e=>e.count),'total',result.total,
    'uniform plane counts',result.grid.map(e=>e.n),'total',result.fixed);
  console.log('Changed spots',result.hides.changed,'same placements',result.paths.panels,
    'minimum measured gap in mm',result.paths.clearance[0]*1000);
  console.log(JSON.stringify(result));
}
