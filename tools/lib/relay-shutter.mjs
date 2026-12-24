// R659. Reconstruct the security renderer independently of the tablet
// messages. A stale render target still exists during an outage. Check
// which face actually drew in each eye, not merely the exposure index.
import assert from 'node:assert/strict';
import {PerspectiveCamera} from 'three';
import {map,rules,hash} from './listener-walk.mjs';
import {clockText} from '../../src/game/session.js';
const eq=assert.deepStrictEqual,feed=rules.stage.feed;
const black=['No picture.','The camera server is down.'];
const tiles=Array.from({length:9},(_,i)=>String(i+1));
eq([rules.night,feed.every,feed.pictures,map.cams.length],[720,6,3,9]);
eq(map.cams.slice(0,2).map(c=>[c.code,c.name]),[['C1','Lobby'],['C2','Great Hall']]);

function lens(cam,capture){
  const c=map.cams[cam],a=c.dir*Math.PI/180,x=Math.cos(a),z=Math.sin(a);
  const ratio=feed.width/feed.height;
  const camera=new PerspectiveCamera(360/Math.PI*Math.atan(Math.tan(map.cam_fov*Math.PI/360)/ratio),ratio,.1,80);
  camera.position.set(c.x+.2*x,c.h-.1,c.y+.2*z);
  camera.lookAt(c.x+7*x,map.cam_target,c.y+7*z);camera.updateMatrixWorld();
  eq([capture.feed,capture.size,capture.calls],[true,[feed.width,feed.height],[]]);
  for(const [key,matrix] of [['view',camera.matrixWorld],['proj',camera.projectionMatrix]]){
    eq(capture[key].length,16);
    matrix.elements.forEach((v,i)=>assert(Math.abs(v-capture[key][i])<1e-7,c.code+' '+key+' '+i));
  }
  assert(capture.lit>0&&capture.lit<=feed.width*feed.height&&/^[a-f0-9]{64}$/.test(capture.hash));
}

export function shutter(v){
  const shots=new Map(v.shots.map(s=>[s.index,s])),times=[],cameras=[],faces=[];
  let shown=-1,prev=-1,due=false,age=Infinity,prevDisplay=-Infinity;
  for(const r of v.log.slice(2)){
    const {steps:k,tablet:on,cam}=r.game,s=shots.get(r.i),key=v.mode+' display '+r.i;
    const clock=clockText(r.t,rules.night);
    eq(r.nightClock,clock,key);
    if(on){
      const number=cam+1,name=map.cams[cam].name,w=r.tabletWords;
      const broken=r.outage?'Cameras (Security office)':r.water.length?'Burst pipe (Storage)':null;
      const job=broken?[{code:r.outage?'J11':'J4',words:broken,row:2}]:[];
      const line=broken?'Broken: '+broken:r.alerts.length?'Nothing broken right now.':'Nothing broken yet.';
      eq([r.onGlove,w.clock,w.camera,w.cameras,w.name,w.lines,w.jobs,w.noPicture],
        [true,clock,number,9,name,[clock+'    Camera '+number+' of 9: '+name,line],job,r.outage?black:null],key);
    }
    // Input edges are at the leading step of these packets. There is no
    // off/on pulse within one packet. Count the held displays separately.
    for(let i=0;i<r.controls.n;i++){
      if(!on||r.outage){
        due=false;age=Infinity;
        if(!on)shown=-1;
        else prevDisplay=-Infinity;
      }else if(++age>=feed.every||shown!==cam){due=true;shown=cam;age=0;}
    }
    for(let j=0;j<(s?.frames.length??1);j++){
      const frame=r.count+j;
      if(due&&(shown!==prev||frame-prevDisplay>=feed.pictures)){
        prev=shown;prevDisplay=frame;due=false;
        assert(on&&!r.outage&&[0,1].includes(cam),key);
        times.push(k);cameras.push(cam+1);
      }
      if(!s)continue;
      const d=s.draw;
      eq(s.frames[j].frame,frame,key+' frame');
      // The observer records the moving view. A held comparison later
      // in the same step can itself cross the three-picture limiter.
      if(j)continue;
      eq(d.camera,times.length-1,key+' live exposure');
      eq([d.feed,d.drawn,d.card,d.strip,d.tiles],
        [false,on,on&&r.outage?black:null,on?r.tabletWords.lines:[],on?tiles:[]],key);
      for(const face of ['picture','card','tiles','strip']){
        const visible=on&&(face==='picture'?!r.outage:face==='card'?r.outage:true);
        eq(d.calls.filter(([name])=>name===face).map(([,eye])=>eye),visible?[0,1]:[],key+' '+face);
      }
      if(on){
        if(!r.outage)eq(cameras.at(-1),cam+1,key+' lens');
        faces.push([k,clock,cam+1,r.outage?'card':'picture']);
      }
    }
  }
  eq(v.cameras.map(c=>c.step),times,v.mode+' security shutter');
  v.cameras.forEach((c,i)=>lens(cameras[i]-1,c));
  const landed=v.mode==='restart';
  eq(times,[1516,4670,4729,7578,7637,...landed?[21542,21548,21601,21602,21608,21661]:[]]);
  eq(cameras,[1,1,1,1,1,...landed?[1,1,1,2,2,2]:[]]);
  if(landed)assert.notEqual(v.cameras.at(-4).hash,v.cameras.at(-3).hash,'same texture after switch');
  return {times,cameras,faces,readbacks:hash(v.cameras.map(c=>[c.step,c.lit,c.hash]))};
}
