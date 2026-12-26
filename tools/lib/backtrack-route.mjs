// R739. From the title, not a saved night. Every route includes all of
// R738's hold: escape H10 and go three metres east before turning back.
import assert from 'node:assert/strict';
import {Quaternion,Euler} from 'three';
import {route as riser,seed} from './riser-route.mjs';
import {onwardToPanel} from './tree-xr-armour.mjs';
import {hz,per,dt,hash,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

export const base='5c77f3730914bc20a946410d473326df22d47feea4e9b0bf2f8be8c6a9bc30e6';
export const first=17576,prefix=830,keys=['1','5','9','enter'].map(s=>'reset_key_'+s);
const eq=assert.deepStrictEqual,rad=Math.PI/180,f=x=>Math.fround(x)||0;
const panel=map.jobs.find(j=>j.code==='J6'),door=map.doors.find(d=>d.code==='D10');
eq([door.a,door.b,door.x,door.y,door.w,panel.room,panel.secs,panel.loud],
   ['armour','corridor',8.5,13,1.4,'armour',4,false]);
eq([hz,per,dt,seed,rules.player.run,rules.player.walk,rules.player.sneak,XR.turn.mode,XR.turn.smooth,XR.fix.in],
   [60,15,.25,19,4,2,1,'smooth',90,.006]);
export const routes={
  sprint:{pace:'run'},walk:{pace:'walk'},quiet:{pace:'sneak'},
  shallow:{pace:'run',shallow:true},late:{pace:'run',delay:4*hz},
  read:{pace:'run',delay:2*hz,peek:'read'},down:{pace:'run',delay:2*hz,peek:'down'},
  glance:{pace:'run',delay:2*hz,peek:'early'},linger:{pace:'run',delay:2*hz,peek:'late'}
};

// One direction per leg. Distances in 60ths of a metre so that even
// at a sprint we can finish all three approaches at the same keypad.
export function route(path,options=routes[path]){
  const p=riser('hold'),{rows,timeline,labels}=p,rest=rows.at(-1);
  let k=timeline.at(-1).k;
  eq([p.commands,hash(rows),rows.length,k,labels['riser-end']],[base,base,prefix,first,first]);
  eq([rest.left.axes.slice(2),rest.right.axes.slice(2),rest.left.buttons,rest.right.buttons],
    [[0,0],[0,0],Array(7).fill(0),Array(7).fill(0)]);
  const {pace,delay=0,shallow=false,peek=null}=options,tail={};
  assert(['run','walk','sneak'].includes(pace));
  function send(n,label='',{axes=[0,0],turn=0,click=false,tablet=false,pitch=-9,pose=null}={}){
    assert(Number.isSafeInteger(n)&&n>0&&(!label||!Object.hasOwn(tail,label)),label);
    do{
      const q=structuredClone(pose??rest);q.n=Math.min(n,hz);
      if(!pose){
        q.left.axes.splice(2,2,...axes.map(f));q.right.axes[2]=f(turn);
        q.left.buttons[3]=+click;q.left.buttons[4]=+tablet;
        q.head.splice(3,4,...new Quaternion().setFromEuler(new Euler(pitch*rad,0,0,'YXZ')).toArray().map(f));
      }
      k+=q.n;n-=q.n;
      rows.push(q);timeline.push({i:rows.length-1,k,label:n||!label?'':'back-'+label});
    }while(n);
    if(label)labels['back-'+label]=tail[label]=k;
  }
  function turn(sign,label){
    for(let i=1;i<=6;i++)send(10,i===6?label:i===3?label+'-half':'',{turn:sign});
  }
  function leg(units,name,{start=false,side=false,speed=pace}={}){
    const lean=speed==='sneak'?.5:1,axes=side?[lean,0]:[0,-lean];
    let n=units/rules.player[speed];assert(Number.isInteger(n));
    if(start){send(1,name+'-go',{axes,click:speed==='run'});n--;}
    for(let i=1;n>0;i++,n-=per)send(Math.min(n,per),n<=per?name:name+'-'+i,{axes});
  }
  turn(-1,'north');turn(-1,'west');
  if(delay)send(delay,'wait-west');
  // x 51.95 -> 8.55. South through D10. Strafe right past the horse
  // and turn west beyond the cannon. Centre to unlatch a running stick.
  leg(600,'west-crates',{start:true});leg(600,'west-trolley');
  leg(360,'west-chairs');leg(600,'west-cart');leg(444,'north-door');
  turn(-1,'face-south');
  leg(120,'cross-door',{start:true});leg(276,'horse');
  leg(156,'cannon',{side:true});leg(304,'beyond');
  send(1,'brake');leg(2,'align',{speed:'sneak'});
  turn(1,'face-panel');leg(300,'at-wall',{start:true});
  send(1,'stop');
  // Reuse only tracked, unbuttoned hand motions. No panel progress,
  // fix requests, alert, lighting or earlier world state is imported.
  const ref=onwardToPanel('keys'),a=ref.labels['face-fault'],b=ref.labels['hand-clear'];
  const gestures=ref.timeline.filter(t=>t.k>a&&t.k<=b);
  eq([gestures.length,ref.commands],[49,'7a0850aba983a17103bf1bd75a0d8c7564ce8d7dc2a3591137a83972d14046ca']);
  send(per+((a-k)%per+per)%per,'at-keys',{pitch:0});
  let short;
  for(const {i,label} of gestures){
    const q=structuredClone(ref.rows[i]);
    for(const pad of [q.left,q.right])eq([pad.buttons,pad.axes.slice(2)],[Array(7).fill(0),[0,0]]);
    if(label==='short-reset_key_enter')short=q.left.pos;
    if(shallow&&/^(touch|hold)-reset_key_enter/.test(label))q.left.pos=[...short];
    send(q.n,label,{pose:q});
  }
  eq((tail['hand-clear']-b)%per||0,0);
  if(!peek){
    send(1,'tablet-on',{tablet:true,pitch:0});send(hz,'read-1',{pitch:0});send(hz,'read-2',{pitch:0});
    send(1,'tablet-off',{tablet:true,pitch:0});send(hz,'end',{pitch:0});
  }else{
    // Four fixed tapes with the same packet boundaries. Two move the
    // second X edge across a single night callback. The right stick
    // turns to look up the aisle on all four, including the control.
    eq(k,19250);
    const button=(n,label,edge)=>send(n,label,{tablet:edge,pitch:0});
    button(1,'tablet-on',peek!=='down');button(hz,'read-1',false);
    button(8,'before',false);button(1,'early',peek==='early');
    button(1,'late',peek==='late');button(1,'released',false);
    button(49,'read-2',false);button(1,'tablet-off',peek==='read');
    eq(k,19372);
    for(let i=1;i<=9;i++)send(10,'turn-'+i,{turn:1,pitch:0});
    for(let i=1;i<=10;i++)send(per,'aisle-'+i,{pitch:0});
    send(9*hz,'end',{pitch:0});eq(k,20152);
  }
  eq(hash(rows.slice(0,prefix)),base);
  const marks=timeline.filter(t=>t.i>=prefix&&t.label).map(t=>t.k);
  return {...p,path,rows,timeline,labels,tail,options,commands:hash(rows),payload:{...p.payload,rows,marks}};
}
