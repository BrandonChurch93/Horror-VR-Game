// R740. Escape the Armour hall keypad by stick. From the title, with
// every earlier input retained through the turn. No saved world state.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Euler,Quaternion} from 'three';
import {route as keypad} from './backtrack-route.mjs';
import {map,hash,hz,per,dt,rules} from './listener-walk.mjs';
import {shift} from './tree-xr-device.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,rad=Math.PI/180,f=x=>Math.fround(x)||0;
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const H=map.hides.find(h=>h.code==='H11'),W=XR.way;
export const {grip}=JSON.parse(read('data/rooms/armour.json')).own_things.find(h=>h.code===H.code);
eq([H.kind,H.entry,H.x,H.y,H.ex,H.ey,W.pull,W.aside,grip],
   ['shut','quiet',.9,13.9,.9,15.05,.2,.18,[.9,1.05,14.5]]);
eq([hz,per,dt,XR.turn.mode,XR.turn.smooth,rules.player.run,rules.player.walk],[60,15,.25,'smooth',90,4,2]);
export const fork=19432,count=991;
const pins={
  glance:'3b5268ed6d2219b1e5c75c50852a130c4861085a09b0bc58bdd20c850e2811de',
  linger:'9bf0c6bd4b50f831e184849b6209981cb7e0c6d440a2ffc8b43b135501f3eadb'
};
export const routes={
  early:{peek:'glance'},late:{peek:'linger'},
  walk:{peek:'linger',pace:'walk'},wheel:{peek:'linger',lane:324},
  rim:{peek:'linger',lane:328},around:{peek:'linger',lane:576},
  gaze:{peek:'linger',lane:576,gaze:true},
  short:{peek:'linger',lane:576,short:true},check:{peek:'linger',lane:576,shine:true}
};
export function route(path,options=routes[path]){
  const {peek,pace='run',short=false,shine=false,lane=72}=options;
  const p=keypad(peek),timeline=p.timeline.slice(0,count),rows=p.rows.slice(0,count);
  const labels=Object.fromEntries(timeline.filter(t=>t.label).map(({label,k})=>[label,k]));
  const rest=rows.at(-1),off=shift('left'),hand=rest.left.pos.map((v,i)=>v+off[i]);
  const tail=Object.fromEntries(Object.entries(p.tail).filter(([,k])=>k<=fork)),move={};
  eq([timeline.at(-1),hash(rows),rest.left.rot,rest.left.buttons,rest.right.buttons],
    [{i:count-1,k:fork,label:'back-turn-6'},pins[peek],[0,0,0,1],Array(7).fill(0),Array(7).fill(0)]);
  let k=fork,started=false;
  function send(n,name='',{at,hold=false,axes=[0,0],click=false,tilt=0,look=0,tablet=false,camera=false}={}){
    assert(Number.isSafeInteger(n)&&n>0&&(!name||!Object.hasOwn(move,name)),name+' '+n);
    const label=name?'box-'+name:'';
    do{
      const a=structuredClone(rest);a.n=Math.min(n,hz);
      a.right.axes[2]=0;a.left.axes.splice(2,2,...axes.map(f));
      a.left.buttons[1]=+hold;a.left.buttons[3]=+click;
      a.left.buttons[4]=+tablet;a.left.buttons[5]=+camera;
      a.head.splice(3,4,...new Quaternion().setFromEuler(new Euler(tilt*rad,look*rad,0,'YXZ')).toArray().map(f));
      if(at)a.left.pos=at.map((v,i)=>f(v-off[i]));
      k+=a.n;n-=a.n;timeline.push({i:rows.length,k,label:n?'':label});rows.push(a);
    }while(n);
    if(name)move[name]=labels[label]=k;
  }
  function leg(units,x,y,name){
    assert(['run','walk'].includes(pace));
    let n=units/rules.player[pace];assert(Number.isInteger(n));
    const axes=[x,y];
    if(!started){send(1,'go',{axes,click:pace==='run'});started=true;n--;}
    for(let i=1;n>0;i++,n-=per){
      // One optional glance over the left shoulder. Move the stick
      // in the opposite frame of reference: the headset steers the
      // forward vector. Keep both components outside the dead zone.
      const turn=options.gaze&&({east:[0,0,0,0,15,30,45,60,75,75],
        cannon:[60,45,30],suits:[15,0,0]})[name]?.[i-1]||0;
      const a=Math.sin(turn*rad),b=Math.cos(turn*rad);
      const direction=turn?[x*b-y*a,x*a+y*b]:axes;
      if(turn)assert(direction.every(t=>Math.abs(t)>XR.stick.dead));
      send(Math.min(n,per),n<=per?name:name+'-'+i,{axes:direction,look:turn});
    }
  }
  // Move clear of the suits before going north. Leg lengths in 60ths
  // of a metre, with the same destination at either speed.
  leg(lane,1,0,'east');leg(144,0,-1,'cannon');leg(144,0,-1,'suits');
  leg(144,0,-1,'case');leg(68,0,-1,'north');leg(lane,-1,0,'west');
  send(1,'stop',{tilt:-12});send(9,'door',{tilt:-25});
  // Touch Plus local grip, not a synth use. Draw the free end of the
  // leaf around the hinge, and stay at 199 mm across a night callback.
  const here=[.95,23.35-500/hz],radius=W.aside*2;
  const along=d=>[grip[0]-here[0]+radius-Math.sqrt(radius**2-d**2),grip[1],grip[2]+d-here[1]];
  for(let j=1;j<=6;j++)send(3,j===6?'reach':'',{at:mix(hand,along(0),j/6),tilt:-25-20*j/6});
  const pull=(n,d,label,hold=true)=>send(n,label,{hold,at:along(d),tilt:-45});
  pull(1,0,'grip');pull(6,.05,'quarter');pull(6,.10,'half');pull(6,.15,'swing');
  pull(4,.199,'short');pull(per-k%per+3,.199,'hold');
  const d=short?.199:.201;
  pull(1,d,'full');pull(2,d,'spent');pull(1,d,'release',false);
  send(per-k%per,'before',{at:along(d),tilt:-45});send(1,'entry',{at:along(d),tilt:-45});
  for(let j=1;j<=6;j++)send(5,j===6?'rest':'',{at:mix(along(d),hand,j/6),tilt:-45*(1-j/6)});
  send(44,'last');send(1,'inside');send(19,'slit');
  // The player can betray a good hiding place. Compare the same head
  // and hand poses with and without an early two-second tablet check.
  send(1,'light',{tablet:shine});
  for(let i=1;i<=8;i++)send(per,'light-'+i);
  send(1,'dark',{tablet:shine});
  for(let i=1;i<=40;i++)send(per,'search-'+i);
  // At the next fault watch Camera 3 go from a working feed to a
  // server warning, then check a second selection. No altered clock.
  send(529*hz+1-k,'listen');send(1,'up',{tablet:true});
  send(hz,'one');send(1,'change-2',{camera:true});send(2*per,'two');
  send(1,'change-3',{camera:true});send(hz,'three');
  send(532*hz+per-k,'live');send(1,'outage');send(2*per,'page');
  send(1,'change-4',{camera:true});send(hz,'four');
  send(1,'lower',{tablet:true});send(hz,'clear');
  send(537*hz+1-k,'end');
  eq(hash(rows.slice(0,count)),pins[peek]);
  const marks=Object.values(move);
  eq(timeline.slice(count).filter(t=>t.label).map(t=>t.k),marks);
  return {...p,path,rows,timeline,labels,tail,move,options,commands:hash(rows),payload:{...p.payload,rows,marks}};
}
