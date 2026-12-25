// R699. Component replay, not a second headset recording. Use real
// handedness routing, grip edges, source, shelter records, geometry and
// use pulses. Supply poses, a still origin, and tablet visibility;
// aperture-eyes measures the actual moving tablet on the full route.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import * as THREE from 'three';
import {makeInput,makeSource} from '../../src/xr/input.js';
import {makeHide} from '../../src/xr/hide.js';
import {XR} from '../../src/xr/numbers.js';
import {makeBody} from '../../src/game/body.js';
import {map,world,rules,hz,hash} from './listener-walk.mjs';
import {game,delivery} from './aperture-build.mjs';
const eq=assert.deepStrictEqual,git=(...a)=>execFileSync('git',a,{encoding:'utf8'}).trimEnd();
const plain='ec944b3a7f013bc4db21d8d534c998febd0b23c0',file=delivery.paths[1];
eq(file,'src/xr/way.js');
for(const f of ['src/xr/input.js','src/xr/numbers.js','src/xr/hide.js','src/game/body.js',
  'data/nav.json','data/map.json','config/rules.json','data/rooms.json']){
  eq(git('rev-parse',delivery.records+':'+f),git('rev-parse',game+':'+f));
  eq(git('hash-object',f),git('rev-parse',game+':'+f));
}
const rooms=JSON.parse(readFileSync('data/rooms.json'));
const {hides}=makeBody({nav:world.nav,sight:world.sight,rules,map,free:new Uint8Array(readFileSync('data/free.u8'))});
const gallery=hides[18];
eq([hides.length,gallery.code,gallery.kind,XR.way.inside.push],[23,'H19','soft',.15]);
function from(rev){
  const spec=rev+':'+file;
  eq(git('rev-parse',spec),rev===game?delivery.blobs[1]:plain);
  const text=git('show',spec).replace(/^import .*;$/gm,'').replace('export function makeWay','function makeWay');
  return new Function('THREE','XR','ROOMS',text+'\nreturn makeWay;')(THREE,XR,rooms);
}
const original=from(delivery.records),trial=from(game);
function station(factory){
  const scene=new THREE.Scene(),shell=makeHide({scene}),group=new THREE.Group();
  eq([shell.mesh.renderOrder,shell.mesh.material.depthWrite],[997,false]);
  const way=factory({scene,game:{body:{hides},tablet:{group}},lookOut:shell.lookOut,opening:shell.state});
  const grip=way.group.getObjectByName('way edge inside');
  const snapshot=b=>{
    way.frame({b,presenting:true,dt:1/hz,head:[b.x,b.z]});scene.updateMatrixWorld(true);
    const a=way.state(),m=grip.material;
    eq([grip.visible,m.transparent,m.depthWrite,grip.renderOrder],[true,true,false,998]);
    eq(a.inner,a.drawn.handle);eq(a.inner,grip.position.toArray());
    const {drawn,cur,pulses,last,inner,bar,panel}=a;
    eq([bar,panel],[null,null]);
    return {test:m.depthTest,common:{drawn,cur,pulses,last,inner,matrix:grip.matrixWorld.toArray(),
      color:m.color.getHex(),func:m.depthFunc}};
  };
  return {way,group,snapshot};
}
const bodyOf=h=>({phase:'hidden',hidden:h.i,x:h.x,z:h.z,holding:-1,steps:0,cam:0,tablet:false});
function equalPair(a,b,visible,code){
  eq(a.test,false);eq(b.test,code==='H19'&&visible);
  eq(a.common,b.common);return b.common;
}
// Reuse the same mesh across changes of shelter, including the return
// from H19 while still showing a tablet. No depth setting may leak.
function scope(){
  const cases=[],[a,b]=[original,trial].map(station);
  for(const h of [gallery,...hides]){
    const body=bodyOf(h);
    for(const visible of [true,false,true]){
      const observe=s=>{
        s.group.visible=visible;
        eq(s.way.step(body,{left:{grip:[-2,2,-2]}},{grab:false,closed:false}),false);
        return s.snapshot(body);
      };
      const common=equalPair(observe(a),observe(b),visible,h.code);
      eq(common.drawn.code,h.code);cases.push([h.code,visible,common]);
    }
  }
  return cases;
}
function exercise(factory,hand,screen,breakHold){
  const {way,group,snapshot}=station(factory),b=bodyOf(gallery);
  const input=makeInput(),h=way.edgeOf(gallery,'out');
  const origin={yaw:0,rx:gallery.x,ry:0,rz:gallery.z,head:{x:0,y:gallery.eye,z:0}};
  const source=makeSource({input,way,
    body:{state:origin,ask:()=>({move:[0,0],turn:0,pace:'still',crouch:false})},
    fix:{claims:()=>null,step(){}},hands:{tip:()=>[0,0,0],nearThrowable:()=>false}});
  source.start(9,{phase:'hidden'});
  const frames=[],contacts=[];
  function tick(mm,grab,{tab=false,lost=false,opposite=false}={}){
    const point=h.rest.map((p,j)=>p+h.way[j]*mm/1000);
    const device=side=>{
      const active=side===hand;
      const down=[false,active?grab:opposite,false,false,active&&tab,false];
      return {handedness:side,gamepad:{axes:[0,0,0,0],buttons:down.map(pressed=>({pressed,value:+pressed}))},
        targetRaySpace:{active},gripSpace:{active,grip:true}};
    };
    const session={inputSources:['left','right'].map(device)};
    const pose={getPose({active,grip}){
      if(active&&grip&&lost)return null;
      const [x,y,z]=active?[point[0]-origin.rx,point[1],point[2]-origin.rz]:[0,1.8,-1];
      return {transform:{position:{x,y,z},orientation:{x:0,y:0,z:0,w:1}}};
    }};
    const wish=input.read(session,pose,{},1/hz);
    eq(wish.pads.left,session.inputSources.find(s=>s.handedness===hand).gamepad);
    eq([wish.grab,wish.grabR,wish.hands.left.gripLost],[grab,opposite,lost]);
    const use=source.read(b);eq(use.hand,point);eq([use.grab,use.throw],[false,false]);
    b.tablet=use.tablet;
    // The body has already accepted the second tab in the falling case,
    // but the physical slab still occupies the view.
    const visible=b.tablet||(screen==='fall'&&frames.length>=4);
    group.visible=visible;
    const shot=snapshot(b),c=shot.common;
    eq(c.drawn.mode,'out');eq(c.drawn.code,'H19');
    if(use.use)contacts.push([mm,b.steps,c.pulses,c.last.mode,c.last.code]);
    frames.push({hand,mm,grab,lost,tablet:b.tablet,visible,use:use.use,shot});
    b.steps++;
    return c;
  }
  tick(0,false);
  eq(tick(0,false,{opposite:true}).cur.held,false);
  tick(0,false,{tab:screen!=='down'});tick(0,false);
  eq(tick(0,true,{tab:screen==='fall'}).cur.held,true);
  const halfway=tick(75,true);
  eq(Math.round(halfway.cur.d*1000),75);
  if(breakHold){
    eq(tick(75,true,{lost:true}).cur.held,false);
    eq(tick(150,true).cur.held,false);eq(contacts,[]);
    tick(0,false);eq(tick(0,true).cur.held,true);
  }
  const short=tick(149,true);
  eq([Math.round(short.cur.d*1000),short.cur.held,short.pulses],[149,true,0]);
  const fire=b.steps,end=tick(150,true);
  // The world-space subtraction in way.step can lose a few ulps.
  // Use its own bound in metres, not rounded millimetres, at the stop.
  assert(end.cur.d>=h.need-1e-9&&end.cur.d<=h.need);
  eq([end.cur.spent,end.pulses],[true,1]);
  eq(contacts,[[150,fire,1,'out','H19']]);
  tick(151,true);tick(150,true);tick(150,false);
  eq(contacts,[[150,fire,1,'out','H19']]);
  eq(frames[fire].tablet,screen==='up');eq(frames[fire].visible,screen!=='down');
  return {frames,contacts,rest:h.rest,axis:h.way};
}
const start=XR.hands.light,all=[],paths=[];
try{
  for(const hand of ['left','right']){
    XR.hands.light=hand==='left'?'right':'left';
    all.push(...scope());
    for(const screen of ['down','up','fall'])for(const lost of [false,true]){
      const run=f=>exercise(f,hand,screen,lost),a=run(original),b=run(trial);
      for(const [j,frame] of b.frames.entries()){
        equalPair(a.frames[j].shot,frame.shot,frame.visible,'H19');
        const withoutTest=({shot,...q})=>q;
        eq(withoutTest(frame),withoutTest(a.frames[j]));
      }
      eq(a.contacts,b.contacts);
      paths.push({hand,screen,lost,...b});
    }
  }
}finally{XR.hands.light=start;}
const axes=paths.filter(p=>p.screen==='up'&&!p.lost).map(p=>p.axis);
assert(axes[0].every((v,i)=>Math.abs(v+axes[1][i])<1e-10));
console.log('Scope',hides.length,all.length,hash(all),'Sequences',paths.length,'frames',
  paths.reduce((n,p)=>n+p.frames.length,0),hash(paths));
for(const p of paths)console.log('Grip',p.hand,p.screen,p.lost,p.rest,p.axis,p.contacts);
