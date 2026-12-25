// Separate geometry control. The winning Night 1 never raises the tablet
// at H17. Pose the real holder, slab and words at the recorded hands/eyes
// without changing that controller tape or claiming a second playthrough.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {execFileSync as exec} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import * as THREE from 'three';
import {XR} from '../../src/xr/numbers.js';
import {readInk,crop} from './valve-glance-pixels.mjs';
import {hash} from './listener-walk.mjs';
import {check,text} from './casket-live.mjs';
import {open,earlier} from './casket-run.mjs';

const eq=assert.deepStrictEqual,radians=Math.PI/180;
const src=p=>read('src/'+p+'.js','utf8');
const section=(s,a,b)=>{
  const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j);
};
const tablet=src('game/tablet'),hands=src('xr/hands'),index=src('xr/index'),words=src('xr/words');
const rules=JSON.parse(read('config/rules.json'));
// Use the actual constructors and positioning code, including the per-eye
// fit and off-axis correction. Hand space is the floor; eye space is world.
const place=new Function('THREE','XR','rules','rig','head','L','up',[
  'const group=(()=>{'+section(tablet,'const feed = rules.stage.feed','// The picture keeps')+'return group;})();',
  'const game={tablet:{group}},s={floor:null},inSheets=false;',
  section(hands,'const holder = new THREE.Group()', '// The box each hand'),
  'const want=holder;holder.add(group);',
  section(hands,'if (want === holder && head)', '// a thing held: the game'),
  section(tablet,'group.visible = up > 0;', 'if (!on)'),
  'rig.updateMatrixWorld(true);return game;'
].join('\n'));
const dock=new Function('THREE','XR','G','session','renderer',
  section(index,'const _dk = new THREE.Vector3()', '// Is the whole tablet')+'return tabletDock();');
const page={createElement:()=>({getContext:()=>({measureText:s=>({width:11*s.length}),
  clearRect(){},strokeText(){},fillText(){}})})};
const make=new Function('THREE','XR','document',words.slice(words.indexOf('const PX'))
  .replace('export function makeWords','function makeWords')+'\nreturn makeWords;');
const mat=a=>new THREE.Matrix4().fromArray(a);
const unit=new THREE.Matrix4();
function tabletAt(r,eyes,up){
  const rig=new THREE.Group(),a=r.rig;
  rig.position.set(a.x,a.y,a.z);rig.rotation.y=a.yaw*radians;
  const [x,y,z,...rot]=r.controls.head;
  const game=place(THREE,XR,rules,rig,{x,y,z,q:new THREE.Quaternion(...rot)},{grip:r.raw},up);
  const point=rig.localToWorld(new THREE.Vector3(...r.raw));
  assert(point.distanceTo(new THREE.Vector3(...r.hand))<1e-5);
  const cameras=eyes.map(q=>({matrix:mat(q.view),projectionMatrix:mat(q.proj)}));
  const d=dock(THREE,XR,game,{rig:{matrixWorld:unit}},{xr:{getCamera:()=>({cameras})}});
  if(!up){eq(d,null);return null;}
  eq([d.slab.length,d.moving.length],[8,8]);
  const slab=game.tablet.group.children[0],{width,height,depth}=slab.geometry.parameters;
  // Include the foreground picture and tiles, not just the backing box.
  const box=new THREE.Box3(new THREE.Vector3(-width/2,-height/2,-depth/2),
    new THREE.Vector3(width/2,height/2,depth/2+.01));
  return {d,box,toLocal:slab.matrixWorld.clone().invert()};
}
// Test even intersections further along the ray: the material always
// draws last, regardless of depth or the apparent order of the two.
function hits(eye,board,data,t){
  const origin=new THREE.Vector3().setFromMatrixPosition(mat(eye.view)).applyMatrix4(t.toLocal);
  const ray=new THREE.Ray(origin,new THREE.Vector3()),p=new THREE.Vector3(),out=new THREE.Vector3();
  const m=t.toLocal.clone().multiply(mat(board.world));
  let count=0;
  for(const {pts} of data.rows)for(const [x,y] of pts){
    p.set(((x+.5)/data.w-.5)*board.size[0],(.5-(y+.5)/data.h)*board.size[1],0).applyMatrix4(m);
    ray.direction.subVectors(p,origin).normalize();
    if(ray.intersectBox(t.box,out))count++;
  }
  return count;
}
function pose(r,s,t,route,options){
  const {board:b,eyes}=s.draw;
  if(!route)return b;
  const w=make(THREE,options,page)({scene:new THREE.Scene()});
  // words.frame receives the current body anchor, not the interpolated
  // camera position. At the last moving step they differ by one body tick.
  const args={screen:null,head:[r.game.x,r.head.y,r.game.z],yaw:r.game.yaw*radians,
    prompt:{lines:[{text}]},about:'H17',at:'H17'};
  // A synthetic tablet press on this one picture, never a forced scene
  // change. Seed the held board with its exact undocked world matrix.
  const a=w.boards.small;
  w.frame(args);mat(b.world).decompose(a.mesh.position,a.mesh.quaternion,a.mesh.scale);
  a.yaw=r.board.yaw;
  const far=options.words.prompt.far;
  a.at=[r.board.x+Math.sin(a.yaw)*far,r.board.z+Math.cos(a.yaw)*far];
  w.dockAt(t.d);w.frame(args);a.mesh.updateMatrixWorld();
  eq(eyes.length,2);
  const result={world:a.mesh.matrixWorld.toArray(),size:b.size,docked:!!a.docked};
  // The dock must not replace or resize the base placement after lowering.
  w.dockAt(null);w.frame(args);a.mesh.updateMatrixWorld();
  assert(a.mesh.matrixWorld.toArray().every((u,i)=>Math.abs(u-b.world[i])<1e-6),'undock '+s.step);
  return result;
}
export async function compare(v,route,levels=[1],options=XR){
  const results=[];
  for(const s of v.shots.filter(q=>check.includes(q.step))){
    const r=v.log[s.index],ink=await readInk(s);
    eq([r.tablet,s.draw.drawn,r.prompt,r.edge.code],[false,false,text,'H17']);
    tabletAt(r,s.draw.eyes,0);
    for(const up of levels){
      const t=tabletAt(r,s.draw.eyes,up),b=pose(r,s,t,route,options);
      const counts=s.draw.eyes.map(e=>[hits(e,b,ink,t),crop({...s.draw,board:b},e,640,ink).out]);
      results.push([s.step,up,!!b.docked,...counts]);
    }
  }
  return results;
}
export async function optionFor(v){
  const code=exec('git',['show',v.summary.game+':src/xr/numbers.js']);
  return (await import('data:text/javascript;base64,'+code.toString('base64'))).XR;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,...extra]=process.argv.slice(2);eq(extra,[]);assert(['basis','old','fresh'].includes(mode));
  const v=mode==='basis'?earlier('veil'):open(mode).visits.veil;
  const levels=mode==='basis'?[1]:[.25,.5,.75,1],opt=await optionFor(v);
  for(const route of [false,true]){
    const rows=await compare(v,route,levels,opt);
    const fail=rows.filter(q=>q.slice(3).flat().some(Boolean));
    console.log(mode,route?'dock':'plain',rows.length,fail.length,hash(rows),JSON.stringify(fail.slice(0,14)));
    if(mode==='fresh'&&route)eq(fail,[]);
  }
}
