// R659. Reconstruct the security renderer independently of the tablet
// messages. A stale render target still exists during an outage. Check
// which face actually drew in each eye, not merely the exposure index.
import assert from 'node:assert/strict';
import {PerspectiveCamera} from 'three';
import {map,rules,hash} from './listener-walk.mjs';
import {clockText} from '../../src/game/session.js';
import {plane} from './tablet-motion-pixels.mjs';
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

// Common display, shutter and lens verifier. The order of faults and
// the expected exposure times belong to the individual night.
export function scanShutter(v,alarm,oldMotion=false){
  const shots=new Map(v.shots.map(s=>[s.index,s])),times=[],cameras=[],faces=[];
  let shown=-1,prev=-1,due=false,age=Infinity,prevDisplay=-Infinity,up=0,lines,blank;
  for(const r of v.log.slice(2)){
    const {steps:k,cam}=r.game,s=shots.get(r.i),key=v.mode+' display '+r.i;
    // Body input freezes at contact, but the tablet steps down throughout
    // the lunge. Its last texture can still draw without another exposure.
    const dropping=r.phase==='caught'&&r.catch.steps>0&&r.game.tablet;
    const on=r.game.tablet&&!dropping;
    if(dropping)eq([r.tabletWords,r.game.steps],[null,v.interruption.step],key);
    // The last rules callback starts one quarter second before the bell.
    // Only a completed dawn, never a catch, advances the displayed minute.
    const clock=clockText(r.phase==='dawn'&&r.result?.reason==='dawn'?rules.night:r.t,rules.night);
    eq(r.nightClock,clock,key);
    if(on){
      const number=cam+1,name=map.cams[cam].name,w=r.tabletWords;
      const [code,broken]=alarm(r,k);
      const job=broken?[{code,words:broken,row:2}]:[];
      const line=broken?'Broken: '+broken:r.alerts.length?'Nothing broken right now.':'Nothing broken yet.';
      eq([r.onGlove,w.clock,w.camera,w.cameras,w.name,w.lines,w.jobs,w.noPicture],
        [true,clock,number,9,name,[clock+'    Camera '+number+' of 9: '+name,line],job,r.outage?black:null],key);
      lines=w.lines;blank=r.outage;
    }
    // Input edges are at the leading step of these packets. There is no
    // off/on pulse within one packet. Count the held displays separately.
    for(let i=0;i<r.controls.n;i++){
      // A button release stops new images, not the animation. The last
      // textures stay on the slab until the seventeenth lowering step.
      up=on?1-(1-up)*.75:up*.75;
      if(!on&&up<.01)up=0;
      if(!on||r.outage){
        due=false;age=Infinity;
        if(!on)shown=-1;
        else prevDisplay=-Infinity;
      }else if(++age>=feed.every||shown!==cam){due=true;shown=cam;age=0;}
    }
    for(let j=0;j<(s?.frames.length??1);j++){
      const frame=r.count+j;
      if(r.phase==='night'&&due&&(shown!==prev||frame-prevDisplay>=feed.pictures)){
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
      const drawn=up>0;
      eq([d.feed,d.drawn,d.card,d.strip,d.tiles],
        [false,drawn,drawn&&blank?black:null,drawn?lines:[],drawn?tiles:[]],key);
      for(const face of ['picture','card','tiles','strip']){
        const culled=oldMotion&&face==='strip'&&[17834,17837].includes(k);
        const visible=drawn&&!culled&&(face==='picture'?!blank:face==='card'?blank:true);
        const calls=d.calls.filter(([name])=>name===face).map(([,eye])=>eye);
        const expected=visible?[0,1]:[];
        if(dropping&&face==='strip'&&visible){
          for(const eye of expected)if(!calls.includes(eye))
            assert(plane(d.eyes[eye],d.faces.strip,v.eye).box[1]>=v.eye,key+' absent strip in view');
          eq(calls,expected.filter(e=>calls.includes(e)),key+' '+face);
        }else eq(calls,expected,key+' '+face);
      }
      if(on){
        if(!r.outage)eq(cameras.at(-1),cam+1,key+' lens');
        faces.push([k,clock,cam+1,r.outage?'card':'picture']);
      }
    }
  }
  eq(v.cameras.map(c=>c.step),times,v.mode+' security shutter');
  v.cameras.forEach((c,i)=>lens(cameras[i]-1,c));
  return {times,cameras,faces,readbacks:hash(v.cameras.map(c=>[c.step,c.lit,c.hash]))};
}

export function shutter(v,oldMotion=false,late=null){
  if(oldMotion)eq(v.mode,'motion');
  const report=scanShutter(v,(r,k)=>{
    const broken=r.outage?'Cameras (Security office)':r.water.length?'Burst pipe (Storage)':
      k>31020&&(!late||r.alerts.find(j=>j.code==='J7').fixedAt<0)?'Open case (Antiquities)':null;
    return [r.outage?'J11':k>31020?'J7':'J4',broken];
  },oldMotion);
  const {times,cameras,faces}=report;
  const landed=!!late||['restart','short','locker'].includes(v.mode),locker=v.mode==='locker';
  eq(times.slice(0,5),[1516,4670,4729,7578,7637]);
  eq(cameras.slice(0,5),[1,1,1,1,1]);
  if(!landed)eq(times.length,5);
  else{
    const post=times.slice(5).filter(k=>k<=21722);
    // Short software captures omit the two opening frames. Each
    // diagnostic redraw is a picture for the three-picture limiter.
    // The state machine above still checks every exposure and lens.
    if(v.mode==='restart')eq(post,faces.some(([k])=>k===21542)?
      [21542,21548,21601,21602,21608,21661]:[21542,21601,21602,21661]);
    eq(post[0],21542);assert(post.includes(21602));
    eq(cameras.slice(5),times.slice(5).map(k=>k<21602?1:2));
    const j=times.indexOf(21602);
    assert.notEqual(v.cameras[j-1].hash,v.cameras[j].hash,'same texture after switch');
    eq(times.filter(k=>k>21722),late??(locker?[32161,32221]:[]));
  }
  return report;
}
