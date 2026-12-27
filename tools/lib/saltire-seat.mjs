// R763. Can the same rigid mark sit on the real cross-board at other
// entrances? A fit on a board is not proof of visibility in either eye.
// node tools/lib/saltire-seat.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Vector3,Matrix4,Color} from 'three';
import {map,nav,rules,hz,sha,hash} from './listener-walk.mjs';
import {embossed,revision} from './saltire-check.mjs';
import {expose,source} from './saltire-cue.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new Vector3(...p);
const mm=x=>+(x*1000).toFixed(3),close=(a,b)=>Math.abs(a-b)<1e-5;
// Only test the three cross-boards. A jamb, handle, panel or piece of
// furniture behind the grip is not a substitute for that board.
function planks(buildThings,body,h,s){
  const b=body.state,things=buildThings({body,map,nav,rules});
  things.show(s,s.night.t,0,[{id:'player',x:b.x,z:b.z}],b.steps/hz,0);
  things.group.updateMatrixWorld(true);
  const mesh=things.group.getObjectByName('night things: boxes');
  assert(mesh.isInstancedMesh&&mesh.visible&&mesh.material.depthWrite);
  const dx=h.x-h.ex,dz=h.z-h.ez,d=Math.hypot(dx,dz),k=Math.min(.5,d*.5)/d;
  const result=[];
  for(let i=0;i<mesh.count;i++){
    const a=new Matrix4(),c=new Color();
    mesh.getMatrixAt(i,a);a.premultiply(mesh.matrixWorld);
    const p=V().setFromMatrixPosition(a),size=V().setFromMatrixScale(a);
    if(!close(p.x,h.ex+k*dx)||!close(p.z,h.ez+k*dz))continue;
    if(!close(size.x,1)||!close(size.y,.14)||!close(size.z,.05))continue;
    mesh.getColorAt(i,c);eq(c.getHexString(),'7a5a36');
    assert(a.determinant()>0);result.push({a,size,y:p.y});
  }
  eq(result.length,3,h.code);
  return result.sort((a,b)=>a.y-b.y);
}
function sample({buildThings,body,s,h,bar,e,seed,hand}){
  const p=bar.geometry.attributes.position;
  const rear=new Map(),out=V(e.out2[0],0,e.out2[1]);
  for(let j=36;j<p.count;j++){
    const v=bar.getVertexPosition(j,V()).applyMatrix4(bar.matrixWorld);
    const height=v.clone().sub(V(...e.rest)).dot(out);
    if(close(height,.025))rear.set(v.toArray().join(),v);
    else assert(close(height,.03));
  }
  eq(rear.size,12);
  const candidates=planks(buildThings,body,h,s).map(({a,size,y},slot)=>{
    const rel=a.clone().invert(),q=[...rear.values()].map(v=>v.clone().applyMatrix4(rel));
    const gap=q.map(v=>(-v.z-.5)*size.z),edge=q.map(v=>
      Math.min((.5-Math.abs(v.x))*size.x,(.5-Math.abs(v.y))*size.y));
    // Each plank is convex. If every vertex has support inside the
    // rectangle and the same plane, so does the entire rear face.
    assert(gap.every(x=>close(x,gap[0])));
    return {slot:slot+1,y:mm(y),edge:mm(Math.min(...edge)),gap:mm(gap[0]),
      inside:edge.filter(x=>x>=0).length,fit:gap.every(x=>close(x,0))&&edge.every(x=>x>=0),
      matrix:hash(a.toArray())};
  });
  const best=candidates.sort((a,b)=>b.edge-a.edge)[0];
  assert(candidates.filter(c=>c.fit).length<=1);
  eq(best.fit,candidates.some(c=>c.fit));
  return {seed,hand,code:h.code,name:h.name,handle:e.given===true,posture:h.posture,board:best};
}
export async function audit(){
  // Read the exact R762 actions. Inspect once, at the first held
  // refusal of each trial pair. Leave the input and result records intact.
  const u=new URL('./crossbolt-matrix.mjs?seat',import.meta.url);
  let code=read(u,'utf8');
  eq(sha(code),'2e9bdffddf372873bbb965bdb88282f5cb94878a52928c081eb4b2d3ddee210a');
  eq(sha(source()),revision);
  const swap=(a,b)=>{eq(code.split(a).length,2);code=code.replace(a,()=>b);};
  swap("'./crossbolt-cue.mjs'","'./saltire-cue.mjs'");
  swap('await gloves();',"await gloves(); ({buildThings}=await import('../../src/game/things.js'));");
  swap('geo=silhouette(bar,e);','geo=inspect({buildThings,body,s,h,bar,e,seed,hand});');
  code+='\nlet inspect,buildThings; export function withReadback(cb){inspect=cb;return matrix();}';
  expose(u,code);
  const {withReadback}=await import(u.href),rows=[];
  const pairs=await withReadback(q=>{
    const geo=embossed(q.bar,q.e);
    rows.push(sample(q));return geo;
  });
  eq(hash(pairs),'cef88c50a4b5fdbb2ddff6e68719786cbb4be4a3a530d9006ff6ef0ddacf0878');
  const id=({code,hand,seed})=>[code,hand,seed];
  eq(rows.map(id),pairs.filter(r=>r.geo).map(id));
  const byGrip=new Map();
  for(const {seed,...row} of rows){
    const k=row.code+':'+row.hand;
    if(byGrip.has(k))eq(row,byGrip.get(k));
    else byGrip.set(k,row);
  }
  const grips=[...byGrip.values()],tent=grips.filter(r=>r.code==='H12');
  eq([rows.length,grips.length,tent.length],[46,26,2]);
  for(const {board} of tent)eq([board.slot,board.fit,board.inside,board.y],[2,true,12,1045]);
  const both=[],one=[],neither=[];
  for(const code of new Set(grips.map(r=>r.code))){
    const choices=grips.filter(q=>q.code===code);
    eq(choices.map(q=>q.hand),['left','right']);
    const n=choices.filter(r=>r.board.fit).length;
    [neither,one,both][n].push(code);
  }
  const result={pairs:hash(pairs),all:hash(rows),tested:rows.length,supported:rows.filter(x=>x.board.fit).length,
    both,one,neither,grips};
  // These are placements, not a pass on recognition. Preserve the
  // negative cases: no blanket install from the two-eye test at H12.
  eq([...both].sort(),['H12','H17','H18']);
  eq([one.length,neither.length,result.supported],[0,10,12]);
  console.log('Boards',hash(result),JSON.stringify(result));
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await audit();
