// R529. One seed, no relocation. The recorder route already knows how to
// sprint past the mammoth. The R501 wrist recording supplies just the
// poses at the Workshop, NOT the walk, wake or payment history on seed 127.
import assert from 'node:assert/strict';
import {Quaternion,Vector3} from 'three';
import {first,wrist,motion} from './wrist-route.mjs';
import {route as recorder,eye,offset} from './recorder-route.mjs';
import {hz,per,hash,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,copy=structuredClone,f=Math.fround;
export {eye,offset};
export const modes=['baseline','default','swap'];
export const seed=83,code='J3';
const keep={
  baseline:['reset-last','away','regrip','twist-12'],
  default:['alert','mammoth','doors','hover','reset-start','reset-last','away','still-open',
    'regrip','twist-12','fixed','release','verify','clear','next'],
  swap:['alert','reset-start','away','regrip','twist-12','release','verify','clear']
};
// Exchange the poses and the actions OF THE HANDS. The movement stick
// is still left and the turn stick is still right, clicks included.
// Work on the same two world-space pieces. The signed lateral fingertip
// offset is different on a right glove. The dial's axis is not mirrored.
function changeHands(o,i,contact,reach,home){
  const a=copy(o),lamp=a.right,work=a.left;
  lamp.pos[0]=-lamp.pos[0];
  for(const k of [1,2])if(lamp.rot[k])lamp.rot[k]=-lamp.rot[k];
  if(i<contact||i>=home)work.pos[0]=-work.pos[0];
  else{
    // The headset emulator mirrors its grip-space offset as well as
    // the glove. Rotate the correction with the controller at the dial.
    const dx=2*(offset[0]+(i<reach?XR.fix.tipGlove[0]:0));
    const delta=new Vector3(dx,0,0).applyQuaternion(new Quaternion(...work.rot));
    work.pos=work.pos.map((v,j)=>f(v+delta.getComponent(j)));
  }
  [a.left,a.right]=[lamp,work];
  for(const h of ['left','right']){
    a[h].buttons[3]=o[h].buttons[3];a[h].axes=copy(o[h].axes);
  }
  return a;
}

export function route(mode){
  assert(modes.includes(mode));
  const w=first(code),r=recorder('hold'),stand=r.rows[3],labels=r.labels.slice(0,4);
  const seq=copy(r.rows.slice(0,4)),k=r.k.slice(0,4);
  eq([w.code,w.seed,hz,per,rules.dt,rules.player.run,XR.fix.tipGlove,eye],
    [code,127,60,15,.25,4,[.021,.032,-.11],640]);
  eq([map.jobs[2].code,map.jobs[2].secs],[code,5]);
  function send(n,row=stand,label=''){
    assert(Number.isInteger(n)&&n>0);
    for(;n>0;n-=hz){
      const m=Math.min(n,hz);
      seq.push({...copy(row),n:m});labels.push(n>hz?'':label);k.push(k.at(-1)+m);
    }
  }
  function press(key,label){
    const a=copy(stand);a.left.buttons[key]=1;send(1,a,label);
  }
  send(30*hz-k.at(-1),stand,'ready');
  press(4,'raise');send(2*per,stand,'first');
  for(let i=2;i<=4;i++){press(5,'next-'+i);send(per,stand,'camera-'+i);}
  send(2010-k.at(-1),stand,'before');send(1,stand,'mist');send(2*per,stand,'alert');
  press(4,'lower');send(20,stand,'down');
  // Turn east from Security and then north from the Lobby. No turn
  // depends on whether a creature is pursuing or which way it looks.
  for(let i=4;i<=r.labels.indexOf('centre');i++)send(r.rows[i].n,r.rows[i],r.labels[i]);
  for(const [n,x,z,label] of [[90,0,-1,'corridor'],[90,1,0,'doors'],[75,0,-1,'bench'],
    [51,1,0,'tins'],[75,0,-1,'wall'],[12,1,0,'cabinet'],[12,0,-1,'arrive']]){
    const e=copy(stand);e.left.axes=[null,null,x,z];send(n,e,label);
  }
  send(per-k.at(-1)%per,stand,'settle');
  // The controller is clear of the face, pushes the actual button,
  // comes off again and reaches the rotary control with an open glove.
  const contact=seq.length;
  for(const [i,t] of w.approach.slice(-15).entries()){
    eq(t.n,per);
    if(i===1||i===12)send(1,t,i===1?'reset-start':'reset-edge');
    send(i===1||i===12?per-1:per,t,i===0?'hover':i===12?'reset-last':
      i===13?'away':i===14?'dial':'press-'+i);
  }
  const turn=k.at(-1),reach=seq.length-1;
  // Two squeezes without a wrist movement, then a third with rotation.
  for(const [name,grip] of [['still',true],['still-open',false],['regrip',true],['reopen',false]])
    send(per,wrist(w,per,0,grip),name);
  for(const [i,t] of motion(w).entries())
    send(t.n,t,i===0?'take':i===21?'fixed':i===25?'open':i===26?'rest':'twist-'+i);
  const home=seq.length;
  send(per,stand,'release');
  press(4,'verify');send(2*per,stand,'clear');
  press(5,'switch');send(2*per,stand,'next');
  press(4,'put-down');send(2*per,stand,'finish');
  const light=mode==='swap'?'left':'right';
  const query={mode:'live',tier:'quest',seed,sound:0,xrlight:light};
  const rows=light==='right'?seq:seq.map((o,i)=>changeHands(o,i,contact,reach,home));
  const photos=keep[mode];
  const mark=name=>k[labels.indexOf(name)];
  eq(labels.filter(t=>photos.includes(t)),photos);
  eq([mark('mist'),mark('down'),mark('dial'),turn,mark('fixed')],[2011,2062,3405,3405,3571]);
  assert(new Set(labels.filter(Boolean)).size===labels.filter(Boolean).length);
  return {mode,rows,labels,k,photos,seed,turn,query,commands:hash(rows)};
}
