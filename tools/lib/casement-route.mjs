// R531. One new night. Only the hand poses at the window come from
// R501; the start, alert on Camera 6 and stick route are all played here.
import assert from 'node:assert/strict';
import {Vector3,Quaternion} from 'three';
import {first,motion,wrist} from './wrist-route.mjs';
import {route as office,eye,offset} from './recorder-route.mjs';
import {pathTo,per,hz,hash,rules,map} from './listener-walk.mjs';

const eq=assert.deepEqual,copy=structuredClone,f=Math.fround;
export {eye,offset};
export const seed=38,code='J8',alarm=54.25;
const pictures={
  baseline:['pull-24','release','up','level','regrip','twist-6'],
  default:['alert','south-4','reach','pull-12','pull-24','release','up','level',
    'hold','regrip','twist-6','fixed','off','verify','clear'],
  swap:['reach','pull-12','release','level','regrip','twist-6','off','verify','clear'],
  dash:['alert','click','partition','stop','caught','rush','face','black','title']
};
export const modes=Object.keys(pictures);
// Keep each thumbstick and its click on the original controller. Move
// the working glove to the same physical piece using its mirrored grip
// offset (no fingertip offset on either the handle or the rotating latch).
function swap(o,working){
  const a=copy(o),lamp=a.right,hand=a.left;
  lamp.pos[0]=-lamp.pos[0];
  for(const j of [1,2])if(lamp.rot[j])lamp.rot[j]=-lamp.rot[j];
  if(!working)hand.pos[0]=-hand.pos[0];
  else{
    const delta=new Vector3(2*offset[0],0,0).applyQuaternion(new Quaternion(...hand.rot));
    hand.pos=hand.pos.map((v,i)=>f(v+delta.getComponent(i)));
  }
  [a.left,a.right]=[lamp,hand];
  for(const key of ['left','right']){
    a[key].buttons[3]=o[key].buttons[3];a[key].axes=copy(o[key].axes);
  }
  return a;
}
function look(row,degrees){
  const out=copy(row),a=degrees*Math.PI/360;
  out.head.splice(3,4,f(Math.sin(a)),0,0,f(Math.cos(a)));
  return out;
}
export function route(mode){
  assert(modes.includes(mode));
  const r=office('hold'),w=first(code),idle=r.rows[3],dash=mode==='dash';
  const labels=r.labels.slice(0,4),k=r.k.slice(0,4),seq=copy(r.rows.slice(0,4));
  eq(labels,['enter','title','start','office']);labels[1]='start-title';
  eq([w.seed,w.degrees,map.jobs[7].code,map.jobs[7].secs,rules.dt,hz,per],[61,75,code,3,.25,60,15]);
  function send(n,row=idle,name=''){
    assert(Number.isSafeInteger(n)&&n>0);
    for(;n>0;n-=hz){
      const m=Math.min(n,hz);
      seq.push({...copy(row),n:m});labels.push(n>hz?'':name);k.push(k.at(-1)+m);
    }
  }
  function press(j,name){const a=copy(idle);a.left.buttons[j]=1;send(1,a,name);}
  send((alarm-3)*hz-k.at(-1),idle,'ready');
  press(4,'raise');send(20,idle,'view-1');
  for(let i=2;i<=6;i++){press(5,'next-'+i);send(per,idle,'view-'+i);}
  send(alarm*hz-k.at(-1),idle,'before');send(1,idle,'broken');send(2*per,idle,'alert');
  press(4,'lower');send(2*per,idle,'down');
  for(let i=4;i<=r.labels.indexOf('east');i++)send(r.rows[i].n,r.rows[i],r.labels[i]);
  // Both take the same east turn and pass through the same rooms.
  // The dash includes a left stick click. Neither route steers on sound.
  for(const [i,[start,end,x,z]] of pathTo([58,39.2]).moves.entries()){
    const a=copy(idle);a.left.axes=[null,null,z,x?-1:0];
    let n=end-start;
    if(dash&&i===0){a.left.buttons[3]=1;send(2,a,'click');a.left.buttons[3]=0;n=n/2-2;}
    // The original 15-step sidestep ended the night on step three.
    // Ask for that draw before the remaining display-only interval.
    if(dash&&i===1){eq([n,k.at(-1)],[15,3853]);send(3,a,'caught');break;}
    send(n,a,['partition','gap','edge','corner','frame','far','wall','marks'][i]);
    if(!i)send(per,idle,'stop');
  }
  let contact,home;
  if(dash){
    eq(k.at(-1),3856);
    for(const [n,key] of [[9,'rush'],[18,'face'],[45,'end'],[13,'black'],[35,'dark'],[59,'last'],[1,'title']])
      send(n,idle,key);
  }else{
    const t=copy(idle);t.right.axes[2]=1;
    for(let i=1;i<=4;i++)send(per,t,'south-'+i);
    send(per-k.at(-1)%per,idle,'arrive');
    contact=seq.length;
    for(const [i,a] of w.approach.slice(-27).entries()){
      if(i===25){
        // Same open glove and released handle, three head pitches in
        // the same 15 body steps. Do not reposition the prompt.
        eq(a.n,15);send(1,a,'release');send(7,look(a,25),'up');send(7,look(a,0),'level');
      }else send(a.n,a,i===0?'reach':i===26?'latch':'pull-'+i);
    }
    for(const [i,closed] of [true,false,true,false].entries()){
      const a=wrist(w,per,0,closed);
      send(per,i===2?look(a,0):a,['hold','let','regrip','reopen'][i]);
    }
    for(const [i,a] of motion(w).entries())send(a.n,a,i===12?'fixed':'twist-'+i);
    home=seq.length;send(30,idle,'off');
    press(4,'verify');send(30,idle,'clear');press(4,'put-down');send(30,idle,'done');
    eq([k[labels.indexOf('release')],k[labels.indexOf('fixed')],k.at(-1)],[4756,4906,5029]);
  }
  const rows=mode==='swap'?seq.map((o,i)=>swap(o,i>=contact&&i<home)):seq;
  const query={mode:'live',tier:'quest',seed,sound:0,xrlight:mode==='swap'?'left':'right'};
  const photos=pictures[mode];
  eq(labels.filter(l=>photos.includes(l)),photos);
  eq(new Set(labels.filter(Boolean)).size,labels.filter(Boolean).length);
  return {mode,rows,labels,k,photos,seed,query,commands:hash(rows)};
}
