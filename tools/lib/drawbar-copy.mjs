// R751. Test a telescoping grip on the returned carrier, not a
// longer reach. The shoe, sprayers, deck, throw and the two genuine
// controller spaces belong to R750. Only the sleeve and glove move.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {hash,sha,hz} from './listener-walk.mjs';
import {copy as earlier} from './unhook-copy.mjs';
import {centre} from './caddy-object.mjs';

const pin='efa3c92a0eeb7dfb2bf6826ee8866bf025e43a7e6889979503d96c9cbe5cb497';
const V=(...a)=>new T.Vector3(...a);
const rubber=new Set(['reaching','line up','down sleeve','closing','carrying','opening']);
// The sleeve runs from the heel of the centre post into the rubber.
// Leave 10 mm inside the socket at the stop. Every diameter fits
// inside the 9 mm radius at the narrow end of the original spine.
export const bore={heel:.029,top:.245,lap:.010,cap:.249,throat:.009};
export const stroke=bore.top-bore.heel-bore.lap,rate=3.6/hz;

function piston(material){
  const g=new T.BufferGeometry(),parts=[],index=[],p=[],n=[],rgb=[];
  function band(piece,r,lo,hi,col){
    const c=new T.Color(col),s=new T.CylinderGeometry(r,r,hi-lo,16);
    assert(lo>=bore.heel&&hi<=bore.cap&&r<bore.throat);
    s.translate(0,(hi+lo)/2,0);
    const start=p.length/3,first=index.length;
    p.push(...s.attributes.position.array);n.push(...s.attributes.normal.array);
    for(let i=start;i<p.length/3;i++)rgb.push(c.r,c.g,c.b);
    for(const k of s.index.array)index.push(k+start);
    parts.push({piece,colour:col,start,end:p.length/3,first,count:index.length-first});
    s.dispose();
  }
  band('piston',.0073,bore.heel,bore.cap,0xbac9ca);
  band('ferrule',.0085,.230,.244,0x425565);
  band('brass',.0087,.234,.237,0xffbd68);
  for(const a of [.052,.055,.111,.176])band('scribe',.00745,a,a+.001,0x3c505c);
  for(const [name,array] of [['position',p],['normal',n],['color',rgb]])
    g.setAttribute(name,new T.Float32BufferAttribute(array,3));
  g.setIndex(index);g.computeBoundingBox();g.computeBoundingSphere();
  const rod=new T.Mesh(g,material);
  rod.name='N12 • captive piston';rod.userData.parts=parts;
  rod.castShadow=rod.receiveShadow=true;rod.visible=false;
  return rod;
}

function mount(setup,under){
  const {pool,b,o,i}=setup,{mesh,state}=under;
  const child=pool.hands.left.group,rod=piston(mesh.material);
  const {geometry:g}=mesh,{position:p}=g.attributes;
  const parts=mesh.userData.parts.filter(a=>a.piece==='grip');
  const start=parts[0].start,end=parts.at(-1).end;
  assert(parts.every((a,k)=>!k||parts[k-1].end===a.start));
  // Keep one immutable copy of the y coordinates. Never accumulate
  // rounded deltas or scale the grip, its texture or the glove.
  const y=Float32Array.from({length:end-start},(_,j)=>p.getY(start+j));
  const restBox=g.boundingBox.clone(),restSphere=g.boundingSphere.clone();
  const cap=start+y.indexOf(restBox.max.y);
  assert(cap>=start&&Math.max(...y)===restBox.max.y);
  assert(Math.min(...y)<=bore.cap&&Math.min(...y)>bore.top-.003);
  const wrist=V(),local=new T.Matrix4(),axis=V();
  let last=null,length=0,closed=false,original=null;
  mesh.add(rod);
  function set(d){
    if(d===length)return;
    for(let j=start;j<end;j++)p.setY(j,y[j-start]+d);
    p.needsUpdate=true;
    g.boundingBox.copy(restBox);
    g.boundingBox.max.y=p.getY(cap);
    if(d)g.boundingBox.getBoundingSphere(g.boundingSphere);
    else g.boundingSphere.copy(restSphere);
    rod.position.y=length=d;rod.visible=d>0;
  }
  function restore(){
    if(original){child.position.copy(original);original=null;}
    set(0);
  }
  function rest(){restore();under.rest();}
  function sync(){
    if(closed)throw new Error('Detached riser');
    restore();under.sync();state.riser=null;
    const parent=child.parent;
    if(!state.raw||!mesh.visible||!parent?.visible||o.broken||o.restSide||
      (b.holding>=0&&b.holding!==i)||!o.moved){
      last=null;return;
    }
    axis.set(0,1,0).applyQuaternion(mesh.quaternion);
    // Don't try to turn the fallen carrier into an upright one.
    if(axis.y<1-1e-8){last=null;return;}
    if(last&&(b.steps<last.step||parent.scale.x!==last.side))last=null;
    wrist.copy(child.position).applyMatrix4(parent.matrixWorld);
    // Take up exactly the downward correction already requested by
    // the old approach. No rise for an offer, a miss, or the lateral
    // withdrawal. Retain the thumb's path relative to both end rings.
    const want=state.guide&&rubber.has(state.mode)?
      T.MathUtils.clamp(state.raw[1]-wrist.y,0,stroke):0;
    const old=last?.d??0,budget=rate*(last?b.steps-last.step:1);
    const d=T.MathUtils.clamp(want,Math.max(0,old-budget),Math.min(stroke,old+budget));
    last={step:b.steps,side:parent.scale.x,d};
    if(d===0)return;
    original=child.position.clone();
    local.copy(parent.matrixWorld).invert();
    child.position.copy(wrist).addScaledVector(axis,d).applyMatrix4(local);
    set(d);
    state.riser={d,want,baseWrist:wrist.toArray(),height:centre+d,overlap:bore.top-bore.heel-d};
  }
  function remove(){
    if(closed)return;
    restore();rod.removeFromParent();rod.geometry.dispose();
    // The one shared material is disposed by the original carrier.
    under.remove();state.riser=last=null;closed=true;
  }
  return {mesh,rod,state,rest,sync,remove};
}

export async function copy(){
  const game=await earlier();
  assert.equal(hash(game.identity),pin);
  const identity={...game.identity,riser:sha(read(new URL(import.meta.url)))};
  return {...game,identity,mount:q=>mount(q,game.mount(q))};
}
