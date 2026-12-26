// R727. Exercise the real prompt code. The fake canvas only measures
// guard conditions and placement. Actual letters come from the XR run.
import {safety as original} from './hem-safety.mjs';
import {source as hem} from './hem-source.mjs';
import * as THREE from 'three';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR as plain} from '../../src/xr/numbers.js';
import {source} from './ledge-source.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,one='src/xr/index.js',opts='src/xr/numbers.js',words='src/xr/words.js';
const read=k=>readFileSync(k,'utf8');
const program=(js,numbers)=>{
  // Minimal type metrics only; draw comparisons use real Chrome canvases.
  const pen={measureText:s=>({width:s.length*11}),clearRect(){},strokeText(){},fillText(){}};
  const page={createElement:k=>{eq(k,'canvas');return {getContext:()=>pen};}};
  const make=new Function('THREE','XR','document',
    js.slice(js.indexOf('const PX')).replace('export function makeWords','function makeWords')+
      '\nreturn makeWords;')(THREE,numbers,page);
  return ()=>make({scene:new THREE.Scene()});
};
export async function safety(){
  const data=JSON.parse(read('data/map.json')),mods=source(),cases=await original();
  const {XR}=await import('data:text/javascript;base64,'+Buffer.from(mods[opts]).toString('base64'));
  const {drop,inside,floor}=XR.words.aisle;
  eq([drop,inside,floor],[.27,.99,.3]);
  const expected=structuredClone(plain);expected.words.aisle={drop,inside,floor};eq(XR,expected);
  // The dispatch cannot reach another job or a blocked hiding spot.
  eq(mods[one],hem()[one]);
  const target=data.hides.find(o=>o.code==='H17');
  const spot={x:target.x,z:target.y,ex:target.ex,ez:target.ey};
  const plainBoard=program(read(words),plain),trialBoard=program(mods[words],XR);
  const line={lines:[{text:'Grip the edge'}]},all=[];
  const pose=(yaw,x=0,y=1.62)=>({screen:null,prompt:line,about:'H17',at:'H17',yaw,head:[x,y,0]});
  const rad=THREE.MathUtils.degToRad;
  const run=(a,b,f,view,move)=>{
    const prior=hash(f);
    a.frame(f);b.frame({...f,aisle:view?{spot,view}:null});
    eq(hash(f),prior);eq(b.state,a.state);
    const x=a.where().prompt,y=b.where().prompt;
    if(move)eq(y,{...x,y:Math.max(floor,x.y-(move===true?drop:move))});
    else eq(y,x);
    const delta=b.boards.small.mesh.position.clone().sub(a.boards.small.mesh.position);
    if(x)eq([delta.x,delta.z],[0,0]);
    eq(a.boards.small.mesh.quaternion.toArray(),b.boards.small.mesh.quaternion.toArray());
    eq(a.boards.small.mesh.scale.toArray(),b.boards.small.mesh.scale.toArray());
    all.push([x,y]);
  };
  const full={whole:(corners,lim)=>{
    eq([corners.length,lim],[4,inside]);eq(new Set(corners.map(p=>p.join(','))).size,4);
    assert(corners.flat().every(Number.isFinite));return true;
  }};
  const refused={whole:()=>false};
  for(const angle of [0,42,69,70,90,135,180])for(const dir of [1,-1]){
    const a=plainBoard(),b=trialBoard(),f=pose(rad(dir*angle));
    const move=angle<=69;
    run(a,b,f,full,move);run(a,b,f,full,move);
    run(a,b,f,refused,false);run(a,b,f,full,false);
    run(a,b,{...f,about:'H17 shut'},full,false);
    run(a,b,{...f,about:'H18'},full,false);
    run(a,b,f,null,false);run(a,b,f,full,move);
    run(a,b,{...f,prompt:null},null,false);
    run(a,b,pose(Math.PI),full,false);
  }
  // Direction is chosen once. Cross the old boundary, reverse, and
  // repeat while moving farther than the re-positioning threshold.
  for(const dir of [1,-1])for(const step of [0,.39,.41])for(const lower of [true,false]){
    const a=plainBoard(),b=trialBoard();
    run(a,b,pose(dir*rad(lower?60:135)),full,lower);
    for(const k of [80,83,95,145,147,90,65,45,0]){
      run(a,b,pose(dir*rad(k),-dir*step),full,lower);
    }
    run(a,b,pose(0),refused,false);
    run(a,b,pose(0),full,false);
    run(a,b,{...pose(0),prompt:null},null,false);
    run(a,b,pose(0),full,true);
    run(a,b,{...pose(0),about:'H18'},null,false);
    run(a,b,pose(Math.PI),full,false);
  }
  // Downward gaze alone cannot drag an anchor. Only a real re-seat
  // updates the placement. Even looking straight down is bounded.
  for(const k of [0,10,22,33,42,75,90]){
    const a=plainBoard(),b=trialBoard(),pitch=-rad(k);
    const f={...pose(0),pitch},g={...pose(rad(25)),pitch:0};
    const d=Math.min(drop+XR.words.prompt.height/2,drop/Math.cos(pitch));
    run(a,b,f,full,d);
    run(a,b,{...f,pitch:0},full,d);
    run(a,b,g,full,true);
    run(a,b,{...g,pitch},full,true);
    run(a,b,{...f,pitch},full,d);
  }
  // Also ensure a low eye cannot move the prompt through the floor.
  for(const y of [.45,.7,1.1,1.62,1.9]){
    const a=plainBoard(),b=trialBoard();
    run(a,b,pose(0,0,y),full,true);run(a,b,pose(0,0,y),null,false);
  }
  return {dispatch:cases.dispatch,active:cases.active,placements:all.length,
    lowered:all.filter(([x,y])=>x&&y&&x.y!==y.y).length,identity:hash([cases,all])};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);console.log('Scope',JSON.stringify(await safety()));
}
