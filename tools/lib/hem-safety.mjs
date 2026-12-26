// R726. Scope test for the in-memory trial. Exercise the actual XR
// dispatch, the two-eye projection guard and ordinary world placements.
// This does not measure readability. See hem-sight for image evidence.
// node tools/lib/hem-safety.mjs
import * as THREE from 'three';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR as plain} from '../../src/xr/numbers.js';
import {source} from './hem-source.mjs';
import {hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,one='src/xr/index.js',opts='src/xr/numbers.js',words='src/xr/words.js';
const read=k=>readFileSync(k,'utf8');
const section=(s,a,b)=>{
  const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j);
};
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
  const data=JSON.parse(read('data/map.json')),mods=source();
  const {XR}=await import('data:text/javascript;base64,'+Buffer.from(mods[opts]).toString('base64'));
  const {drop,inside,floor}=XR.words.aisle;
  eq([drop,inside,floor],[.18,.99,.3]);
  const expected=structuredClone(plain);expected.words.aisle={drop,inside,floor};eq(XR,expected);
  const focus=s=>section(s,'const fNow = gb.state.focus','// (R627)');
  eq(focus(mods[one]),focus(read(one)));
  const check=new Function('gb','wish','w','G','renderer','promptEyes',
    focus(mods[one])+section(mods[one],'const aisleView = ','words.frame({ aisle:')+
    'return {aboutNow,aisleView};');
  const cases=[],target=data.hides.find(o=>o.code==='H17');
  assert(target);eq(data.hides.length,23);
  const spot={x:target.x,z:target.y,ex:target.ex,ez:target.ey};
  const prompts=['open','occupied','hidden','entering','leaving','panel','speech',
    'empty','other','tablet','lowering','monocular'];
  const foc=[null,...data.hides.flatMap(o=>[false,true].map(open=>({kind:'hide',o,open}))),
    ...data.jobs.map(o=>({kind:'job',o})),...data.switches.map((o,i)=>({kind:'switch',o:{...o,i}}))];
  for(const f of foc)for(const t of prompts){
    const state={focus:f,holding:t==='occupied'?0:-1,phase:['hidden','entering','leaving'].includes(t)?t:'free',
      tablet:t==='tablet',prompt:'Grip'};
    const w={said:t==='speech'?'Notice':null,prompt:t==='empty'?null:t==='other'?'Other':'Grip'};
    const visible=t==='lowering',G={tablet:{group:{visible}}},cams=Array(t==='monocular'?1:2).fill(1);
    let calls=0;
    const answer=check({state},{panel:{on:t==='panel'}},w,G,{xr:{getCamera:()=>({cameras:cams})}},
      c=>{calls++;eq(c,cams);return c.length===2?'both':null;});
    const allowed=f?.kind==='hide'&&f.open&&f.o===target;
    eq(calls,+(!!allowed&&(t==='open'||t==='monocular')));
    eq(answer.aisleView,allowed&&t==='open'?'both':null);
    cases.push([t,answer,calls]);
  }
  const plainBoard=program(read(words),plain),trialBoard=program(mods[words],XR);
  const line={lines:[{text:'Grip the edge'}]},all=[];
  const pose=(yaw,x=0,y=1.62)=>({screen:null,prompt:line,about:'H17',at:'H17',yaw,head:[x,y,0]});
  const rad=THREE.MathUtils.degToRad;
  const run=(a,b,f,view,move)=>{
    const prior=hash(f);
    a.frame(f);b.frame({...f,aisle:view?{spot,view}:null});
    eq(hash(f),prior);eq(b.state,a.state);
    const x=a.where().prompt,y=b.where().prompt;
    if(move)eq(y,{...x,y:Math.max(floor,x.y-drop)});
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
    run(a,b,f,refused,false);run(a,b,f,full,move);
    run(a,b,{...f,about:'H17 shut'},full,false);
    run(a,b,{...f,about:'H18'},full,false);
    run(a,b,f,null,false);run(a,b,f,full,move);
    run(a,b,{...f,prompt:null},null,false);
    run(a,b,pose(Math.PI),full,false);
  }
  for(const dir of [1,-1])for(const step of [0,.39,.41]){
    const a=plainBoard(),b=trialBoard();
    run(a,b,pose(dir*rad(60)),full,true);
    // A turn inside the limit retains the existing placement unless
    // the player has walked past the board or its far end.
    for(const k of [80,83,95,145,147]){
      const f=pose(dir*rad(k),-dir*step),count=all.length;
      a.frame(f);const ordinary=a.where().prompt;
      const lower=Math.abs(ordinary.yaw)<Math.atan2(XR.words.prompt.far,XR.words.prompt.width/2);
      run(a,b,f,full,lower);eq(all.length,count+1);
    }
  }
  // Also ensure a low eye cannot move the prompt through the floor.
  for(const y of [.45,.7,1.1,1.62,1.9]){
    const a=plainBoard(),b=trialBoard();
    run(a,b,pose(0,0,y),full,true);run(a,b,pose(0,0,y),null,false);
  }
  return {dispatch:cases.length,active:cases.filter(x=>x[1].aisleView).length,placements:all.length,
    lowered:all.filter(([x,y])=>x&&y&&x.y!==y.y).length,identity:hash([cases,all])};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);console.log('Scope',JSON.stringify(await safety()));
}
