// R801. Fit the moving metal to the skinned glove, not vice versa.
// A draw-only attachment; never call into controller or night code here.
import assert from 'node:assert/strict';
import {BoxGeometry,CylinderGeometry,Float32BufferAttribute,Vector3} from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {mount as folding} from './lib/knuckle-front.mjs';
import {hash,sha,rules} from './lib/listener-walk.mjs';
import {XR} from '../src/xr/numbers.js';
export {driver,borrow} from './lib/knuckle-front.mjs';

const eq=assert.deepStrictEqual,W=XR.way,D=W.inside;
const X=21.2,Z=39.15,Y=rules.hand.eye-D.under;
const original='986d467e436bea58369af3b6ee540244ec89547d428ecf1b62e970a5fa7e5a13';
eq([W.aside,D.aside,W.pull,D.push,Y.toFixed(2)],[.18,.15,.2,.15,'1.32']);

// Dimensions about each original attachment in mm. Build locally before
// committing room coordinates to float32. Keep one draw per rigid piece.
function casting(x,y,make){
  const parts=[];
  function put(g,a,b,c){
    const part=g.index?g.toNonIndexed():g;
    if(part!==g)g.dispose();
    parts.push(part.translate(a,b,c));
  }
  const box=(a,b,c,w,h,d,r=0)=>put(r?new RoundedBoxGeometry(w,h,d,1,r):new BoxGeometry(w,h,d),a,b,c);
  const post=(a,b,c,h,r,s=r)=>put(new CylinderGeometry(r,s,h,12),a,b,c);
  make(box,post);
  const g=mergeGeometries(parts);
  for(const p of parts)p.dispose();
  const n=g.attributes.position.count;
  g.scale(.001,.001,.001).translate(x,y,Z);
  g.setAttribute('uv1',new Float32BufferAttribute(new Float32Array(2*n),2));
  g.setIndex(Array.from({length:n},(_,i)=>i));
  g.computeBoundingBox();g.computeBoundingSphere();
  return g;
}
function saddle(){
  // The low point travels from x=0 to -15 as the arm turns. Let both
  // wrists slide across the same flat crown; no hand-specific offset.
  return casting(X+W.aside,1.020,(box,post)=>{
    post(0,-83,0,42,10,13);
    post(0,-97,0,6,15);post(0,-68,0,9,16,12);
    box(-7,-54.4,10,94,22,36,5);
    for(const x of [-48,-41,27,34])box(x,-55.4,10,3,21,38);
  });
}
const faces=[71.7,63.75];
function paddle(sign,face){
  // The open hand approaches from below the socket. Route the link across
  // the top, then down the outside of the curled fingers. The ribs stay
  // on the back of the pad, not through its contact face.
  return casting(X+sign*D.aside,Y,(box,post)=>{
    // The shafts sit on opposite sides of the door. In each shaft's
    // coordinates the working thumb points back towards the centre.
    const dir=-sign,x=dir*(face+9);
    box(x/2,-8,-2,Math.abs(x)+12,10,13,2);
    // A single recessed tie between the plungers. Otherwise the unused
    // paddle sweeps through the withdrawing left glove as the door folds.
    if(sign<0){
      const span=2*D.aside*1000-faces[1]-9-x;
      box(x+span/2,-8,-2,span,7,10,2);
    }
    post(x,-35,-3,60,6);
    post(x,-15,-3,6,8);
    box(x,-74,-19,18,48,44,5);
    for(const y of [-85,-74,-63])box(x+dir*9,y,-19,3,4,32);
  });
}
function signature(nodes){
  return hash(Object.entries(nodes).map(([k,{geometry:g}])=>
    [k,sha(g.attributes.position.array),sha(g.index.array)]));
}
export function mount(f,options){
  const mesh=f.pool.room.group.getObjectByName('office_metal');
  const old=mesh.geometry,children=mesh.children.slice(),under=hash(XR.hide.under);
  const rig=folding(f,options),{nodes,proof}=rig,saved=new Map();
  function restore(){
    for(const [node,g] of saved){node.geometry.dispose();node.geometry=g;}
    eq(signature(nodes),proof.stamp);
    rig.restore();
    assert(mesh.geometry===old&&mesh.children.length===children.length);
    assert(children.every((v,i)=>v===mesh.children[i]));eq(hash(XR.hide.under),under);
  }
  try{
    if(!options?.rim)eq(proof.stamp,original);
    eq(signature(nodes),proof.stamp);
    const counts={...proof.counts};
    for(const [id,make] of [['pull',saddle],['push0',()=>paddle(-1,faces[0])],['push1',()=>paddle(1,faces[1])]]){
      const node=nodes[id];eq(counts[id],240);saved.set(node,node.geometry);
      node.geometry=make();counts[id]=node.geometry.index.count/3;
    }
    const stamp=signature(nodes);assert(stamp!==proof.stamp);
    // q.push records the commanded stroke per controller, not the two
    // physical displacements. The crossbar takes BOTH shafts with it.
    function set(q){
      const stroke=Math.max(...q.push);
      eq(Math.min(...q.push),0);
      const anchors=rig.set({...q,push:[stroke,stroke]});
      assert(nodes.push0.matrixWorld.equals(nodes.push1.matrixWorld));
      for(let j=0;j<2;j++){
        const x=X+(j?1:-1)*D.aside;
        const at=z=>new Vector3(x,Y-.008,Z+z);
        const along=at(0).applyMatrix4(nodes['shaft'+j].matrixWorld);
        const back=at(.006).applyMatrix4(nodes['shaft'+j].matrixWorld);
        assert(along.distanceTo(at(0).applyMatrix4(nodes['push'+j].matrixWorld))<1e-8);
        assert(back.distanceTo(at(.006).applyMatrix4(nodes.sockets.matrixWorld))<1e-8);
        assert(Math.abs(back.distanceTo(along)-.006-stroke)<1e-8);
      }
      return anchors;
    }
    return {...rig,set,restore,proof:{...proof,counts,stamp,parent:proof.stamp}};
  }catch(e){restore();throw e;}
}
