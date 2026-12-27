// R769. One unbroken input recording. Generate everything in advance;
// no eyes, door states, job state or enemy positions come from the run.
import assert from 'node:assert/strict';
import * as T from 'three';
import {hz,per,rules,map,hash} from './listener-walk.mjs';
import {seed,crossing} from './pamphlet-input.mjs';
import {XR} from '../../src/xr/numbers.js';
import {tape} from './tins-input.mjs';

const eq=assert.deepStrictEqual,I=XR.way.inside,H=map.hides[20],J=map.jobs[2];
const V=(...a)=>new T.Vector3(...a),Q=(...a)=>new T.Quaternion(...a),half=Math.PI/2;
const yq=(y,p=0)=>Q().setFromEuler(new T.Euler(p,y,0,'YXZ'));
const offset=V(...tape.offset),roll=V(0,0,1),ease=t=>T.MathUtils.smoothstep(t,0,1);
const gripOf=p=>V(...p.pos).add(offset.clone().applyQuaternion(Q(...p.rot)));
const turnRate=XR.turn.smooth*Math.PI/(hz*180);
const pins={
  left:'aeb57a4eab58a79175308590baf11da3e45784296008a34e0c0cb4b46ea07e0d',
  right:'146b7dc0dc2861369a9726f97ccf7e28c90cc49a1f131aac8043bfd43392f84d'
};
eq([seed,hz,per,H.code,H.x,H.y,H.ex,H.ey,I.push,XR.turn.mode,XR.turn.smooth],
   [19,60,15,'H21',33.4,35.85,32.4,35.85,.15,'smooth',90]);
eq([J.code,J.x,J.y,J.secs,J.makes,rules.player.run,rules.player.sneak],
   ['J3',40.2,.95,5,'haze',4,1]);
export const start=3724;
export function journey(hand,{wait=0,pace='run',push='full',dial='turn',look=false,read=true,burst=null,lead=0}={}){
  assert(Object.hasOwn(pins,hand)&&Number.isSafeInteger(wait)&&wait>=0);
  assert(['run','sneak','walk'].includes(pace)&&['full','short','open','retry'].includes(push));
  assert(['turn','still','split','skip'].includes(dial));
  assert(!burst||pace==='sneak'&&['hall','aisle','corridor','table'].includes(burst));
  assert(Number.isSafeInteger(lead)&&lead>=0&&(!lead||burst==='table'&&lead<6*hz/rules.player.run));
  const {rows,mark}=crossing('walk',false,{hand,look:true});
  const prefix={steps:mark.end,rows:rows.length,hash:hash(rows)};
  eq(prefix,{steps:start,rows:1060,hash:pins[hand]});
  const base=rows.at(-1),height=base.head[1],sign=hand==='left'?1:-1;
  let k=start,rig=Math.PI-.25,yaw=half,pitch=-.23;
  let grip=gripOf(base.left).applyQuaternion(yq(rig)),wrist=yq(rig).multiply(Q(...base.left.rot));
  const marks={start},legs=[],hit=t=>{assert(!marks[t]);marks[t]=k;};
  const low=V(-sign*.22,1.19,-.31),lamp=V(sign*.24,height-.28,-.24);
  // Express poses relative to this headset floor, not the camera.
  // tins-route exchanges physical pads for the other light hand; both
  // sticks and their clicks stay on the original physical controllers.
  function send({n=1,held=false,screen=false,tx=0,dx=0,dz=0,click=false}={}){
    assert(Number.isInteger(n)&&n>=1&&n<=per);
    assert(!tx||(n===1&&Math.abs(tx)<=1&&Math.abs(tx)>=XR.stick.dead));
    rig-=tx*turnRate;
    const r=structuredClone(base),inverse=yq(-rig);
    function handAt(h,at,rot){
      const q=inverse.clone().multiply(rot);
      h.rot=q.toArray();h.pos=at.clone().applyQuaternion(inverse).sub(offset.clone().applyQuaternion(q)).toArray();
    }
    r.n=n;r.head=[0,height,0,...yq(yaw-rig,pitch).toArray()];
    handAt(r.left,grip,wrist);
    handAt(r.right,lamp.clone().applyQuaternion(yq(yaw)),yq(yaw+.16*sign,pitch));
    r.left.buttons[1]=+held;r.left.buttons[3]=+click;r.left.buttons[4]=+screen;
    const c=Math.cos(yaw),s=Math.sin(yaw);
    r.left.axes.splice(2,2,c*dx-s*dz,s*dx+c*dz);r.right.axes[2]=tx;
    rows.push(r);k+=n;
  }
  function hold(n,rate=per,held=false){
    assert(Number.isSafeInteger(n)&&n>=0);
    while(n){const t=Math.min(n,rate);send({n:t,held});n-=t;}
  }
  function reach(n,to,p,q=yq(yaw),held=false){
    const a=grip,b=pitch,w=wrist;
    for(let i=1;i<=n;i++){
      const t=ease(i/n);grip=a.clone().lerp(to,t);pitch=b+(p-b)*t;
      wrist=w.clone().slerp(q,t);send({held});
    }
  }
  function tablet(key){
    reach(15,V(-sign*.045,height-XR.tablet.up-.03,-.41).applyQuaternion(yq(yaw)),-.13);
    send({screen:read});hit(key+'Up');hold(30,1);hit(key+'Read');
    send({screen:read});hit(key+'Down');
  }
  tablet('alarm');
  const edge=d=>V(-I.far,height-I.under,sign*(I.aside+d));
  reach(20,edge(0),-.51);hold(wait);hit('edge');
  function slide(key,close,d){
    send({held:close});hit(key+'Grip');
    reach(12,edge(.149),-.51,yq(yaw),close);hit(key+'Under');
    grip=edge(d);send({held:close});hit(key+'Slide');
    grip=edge(.149);send();hit(key+'Release');
  }
  if(push==='retry'){
    slide('first',true,.149);reach(24,edge(0),-.51);hold(6,1);hit('again');
  }
  slide('coat',push!=='open',push==='short'?.149:.151);
  const exit=Math.ceil(marks.coatSlide/per)*per+1;
  const free=exit+(Math.ceil(rules.player.hideExit*hz/per)-1)*per;
  reach(free-k,low.clone().applyQuaternion(yq(yaw)),-.19);hit('go');
  let x=H.ex,z=H.ey;
  // A strafe away from the coats. Unwind the initial headset angle
  // with the right stick, maintaining the view across the Lobby.
  const unwind=(rig-half)/(turnRate*54);
  let stride=pace;
  function leg(name,u,v,speed){
    if(name===burst)stride='run';
    speed??=stride;
    const prev=legs.at(-1);
    if(prev?.end===k&&prev.speed!==speed)send();
    const d=Math.hypot(u-x,v-z),n=Math.round(d*hz/rules.player[speed]);
    assert(n>0&&Math.abs(n*rules.player[speed]/hz-d)<1e-8,name);
    const tilt=speed==='sneak'?.42:.9,dx=Math.sign(u-x)*tilt,dz=Math.sign(v-z)*tilt;
    eq(Math.abs(dx)+Math.abs(dz),tilt);
    const run=speed==='run'&&prev?.end!==k;
    legs.push({name,start:k+1,end:k+n,x,z,u,v,speed});
    for(let i=0;i<n;i++){
      const tx=name==='settee'&&i<54?unwind:0;
      send({dx,dz,tx,click:run&&!i});
    }
    x=u;z=v;hit(name);
  }
  // Two ways to look from the same mark: face the arch, or glance
  // south and backpedal. Return to the same orientation at the dais.
  function quarter(direction){
    const a=rig;
    for(let i=1;i<=64;i++){
      const tx=direction*Math.min(1,i/5,(65-i)/5);
      yaw=rig-tx*turnRate;grip=low.clone().applyQuaternion(yq(yaw));wrist=yq(yaw);
      send({tx});
    }
    assert(Math.abs(rig-(a-direction*half))<1e-9);
  }
  leg('settee',x,30.65);leg('arch',30,z);
  const turn=look?-1:1;
  quarter(turn);hit('glance');
  leg('hall',x,25.85);leg('east',34,z);
  quarter(-turn);hit('bone');
  leg('aisle',x,18.05);leg('north',30,z);
  quarter(1);leg('corridor',x,11.65);
  // Advance the sprint along the last six metres, in whole running
  // strides. Same centre line and same one-step neutral transition.
  if(lead)leg('along',36-lead*rules.player.run/hz,z);
  leg('fire',36,z,lead?'run':undefined);
  leg('table',x,6.85);leg('kiln',39.6,z);leg('bench',x,1.05);
  leg('panel',J.x,z);leg('align',x,1,'sneak');send();hit('stop');
  assert(Math.abs(rig)<1e-8);
  const tip=V(...XR.fix.tipGlove);tip.x*=sign;
  const button=depth=>V(40.13-x,1.22,depth-z).sub(tip);
  const knob=V(40.27-x,1.22,.35-z),down=-29*Math.PI/180;
  reach(24,button(.4),down);hold((per-k%per)%per,1);hit('hover');
  // Reset by fingertip only. Lift the finger, then close on the dial.
  grip=button(.33);send();hit('press');hold(3*hz-1,1);hit('pressed');
  grip=button(.4);send();hit('lift');hold(per-1,1);
  reach(per,knob,down);hit('dial');
  const squeeze=dial!=='skip',rotate=dial!=='still';
  function spin(degrees,held){
    wrist=Q().setFromAxisAngle(roll,degrees*Math.PI/180);send({held});
  }
  // Releasing at halfway is a separate recording. Keep the time of
  // the interruption and the neutral grip in the no-turn control too.
  spin(0,squeeze);hit('take');
  for(let j=1;j<=2*hz;j++){
    const a=rotate?90*j/(2*hz):0;
    spin(a,squeeze);
    if(j===hz){
      hit('half');
      if(dial==='split'){
        spin(a,false);hit('off');hold(hz-1,1);
        spin(a,true);hit('retake');hold(per-1,1,true);
      }
    }
  }
  hit('turned');spin(rotate?90:0,false);hit('release');
  reach(30,low,-.18);hit('rest');tablet('result');
  reach(20,low,-.18);hold(2*hz,1);hit('end');
  eq(hash(rows.slice(0,prefix.rows)),prefix.hash);
  return {hand,wait,pace,push,dial,look,read,burst,lead,prefix,marks,legs,rows,commands:hash(rows)};
}
