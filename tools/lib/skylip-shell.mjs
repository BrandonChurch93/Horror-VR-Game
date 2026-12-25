// R686. Build both actual XR shells, including the cache transitions.
// These are rays through the mask mesh, not claims about a display.
// node tools/lib/skylip-shell.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {Scene,Vector3,Raycaster,Triangle} from 'three';
import {makeBody} from '../../src/game/body.js';
import {hash,map,nav,rules,world} from './listener-walk.mjs';
import {delivery,game} from './skylip-build.mjs';

const eq=assert.deepStrictEqual,rad=Math.PI/180;
const uri=s=>'data:text/javascript;base64,'+Buffer.from(s).toString('base64');
const ids=['336ea98ec6affb2a0e40f32cf5fa5c00ad1a9cba','9351c11683adc71fc6a6c2b0776f4ec6509632f8'];
export const top=.5,prior=.2301980963936881;
const git=(...args)=>execFileSync('git',args,{encoding:'utf8'});
async function shell(ref,blobs){
  const [h,n]=delivery.paths.map((file,i)=>{
    const p=ref+':'+file;
    eq(git('rev-parse',p).trim(),blobs[i]);
    return git('show',p);
  });
  const src=h.replace("'three'","'"+import.meta.resolve('three')+"'").replace("'./numbers.js'","'"+uri(n)+"'");
  const {makeHide}=await import(uri(src)),v=rules.stage.hide;
  eq([v.byKind,v.band,rules.hand.fov,v.dim],[false,[14,20,82,88],75,.25]);
  return makeHide({scene:new Scene(),view:()=>({...v,fov:rules.hand.fov})});
}
function readMesh(m,spot){
  const {mesh}=m;
  m.frame({spot,eye:spot.eye});mesh.updateMatrixWorld(true);
  assert(mesh.visible&&m.state.on&&m.state.i===spot.i);
  const g=mesh.geometry;
  return {state:structuredClone(m.state),world:mesh.matrixWorld.toArray(),positions:[...g.attributes.position.array],
    indices:[...g.index.array],rgba:[...g.attributes.color.array]};
}
// After exit the last measured dimensions remain in the inspector,
// but neither the mesh nor the mask is active.
export function compareState(a,b){
  if(a.over===0){eq(b,a);return;}
  eq([a.i,a.over,a.tall],[a.on?15:-1,prior,prior+a.under]);
  eq(b,{...a,over:top,tall:top+a.under});
}
function compareMesh(a,b){
  compareState(a.state,b.state);
  const positions=a.positions.slice(),diff=[];
  for(let j=0;j<positions.length;j++)if(b.positions[j]!==positions[j])diff.push(j);
  // The upper clear and fade rows, and only their y coordinates.
  eq(diff,Array.from({length:12},(_,i)=>3*(18+i)+1));
  for(const j of diff)positions[j]=Math.fround(top+(j>72?a.state.soft.over:0));
  eq(b,{...a,positions,state:b.state});return diff.length;
}
function alpha(mesh,o,d){
  const hit=new Raycaster(o,d).intersectObject(mesh,false)[0];assert(hit);
  const p=mesh.worldToLocal(hit.point.clone()),{a,b,c}=hit.face,{position,color}=mesh.geometry.attributes;
  const point=i=>new Vector3().fromBufferAttribute(position,i);
  const bary=Triangle.getBarycoord(p,point(a),point(b),point(c),new Vector3());
  const black=bary.x*color.getW(a)+bary.y*color.getW(b)+bary.z*color.getW(c);
  return {p,black:+black.toFixed(7)};
}
function directions(a,b){
  const rays=[],centre=[];
  for(const lean of [0,.18])for(const eye of [-.0315,.0315]){
    for(let y=-180;y<180;y+=5)for(let x=-90;x<=90;x+=5){
      const u=y*rad,p=x*rad;
      const o=new Vector3(eye*Math.cos(u),0,-lean-eye*Math.sin(u)).applyMatrix4(a.mesh.matrixWorld);
      const d=new Vector3(-Math.sin(u)*Math.cos(p),Math.sin(p),-Math.cos(u)*Math.cos(p))
        .transformDirection(a.mesh.matrixWorld);
      const {black:old}=alpha(a.mesh,o,d),{p:v,black:now}=alpha(b.mesh,o,d);
      assert(now>=.25&&now<=old);
      if(Math.abs(y)>=90||Math.abs(x)===90)eq([old,now],[1,1]);
      if(y===0&&x===0)eq([old,now],[.25,.25]);
      if(y===0&&!lean&&x===40)eq([old,now],[1,.25]);
      if(y===0&&!lean&&x===50)eq([old,now],[1,1]);
      if(old!==now){
        assert(Math.abs(v.z+.5)<1e-7&&v.y>prior&&v.y<top+b.state.soft.over);
        assert(Math.abs(v.x)<b.state.room);
      }
      rays.push([lean,eye,y,x,old,now]);
      if(y===0&&eye<0&&x>=0&&x%10===0)centre.push([lean,x,old,now]);
    }
  }
  return {rays:rays.length,changed:rays.filter(t=>t[4]!==t[5]).length,centre,hash:hash(rays)};
}
export async function audit(){
  const a=await shell(delivery.records,ids),b=await shell(game,delivery.blobs);
  const free=new Uint8Array(read('data/free.u8'));
  const spots=makeBody({map,nav,rules,free,sight:world.sight}).hides;
  eq([spots.length,spots[15].code],[23,'H16']);
  const rows=[],first=new Map();let lip;
  // Re-enter after a different shell with the same nominal band.
  for(const h of [...spots,spots[15],spots[0],spots[15],spots[1],spots[11],spots[15],spots[22]]){
    const before=readMesh(a,h),after=readMesh(b,h),k=h.code;
    if(k==='H16'){
      const coordinates=compareMesh(before,after);
      const state=hash(after);
      b.frame({spot:h,eye:h.eye+.18});eq(hash(readMesh(b,h)),state);
      if(!lip)lip={coordinates,before:before.state,after:after.state,...directions(a,b)};
    }else eq(after,before,k);
    const entry=[k,hash(before),hash(after)];
    if(first.has(k))eq(first.get(k),entry);else first.set(k,entry);
    rows.push(entry);
    for(const m of [a,b]){
      m.frame({spot:null,eye:h.eye});eq([m.state.on,m.mesh.visible],[false,false]);
    }
  }
  for(const m of [a,b]){m.mesh.geometry.dispose();m.mesh.material.dispose();}
  const changed=[...first.values()].filter(([,before,after])=>before!==after).map(([k])=>k);
  eq([first.size,changed],[23,['H16']]);
  return {places:first.size,entries:rows.length,changedPlaces:changed,placements:hash(rows),...lip};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const result=await audit();
  console.log('Shell',JSON.stringify(result));console.log('Scope',hash(result));
}
