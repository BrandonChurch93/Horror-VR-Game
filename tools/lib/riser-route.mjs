// R738. Turn EAST at the Workshop fire door. The only inputs are the
// title trigger, headset and both Touch Plus controllers. No saved night.
import assert from 'node:assert/strict';
import {Euler,Quaternion} from 'three';
import {itinerary as previous,seed,eye,prefix} from './trolley-xr-route.mjs';
import {shift} from './tree-xr-device.mjs';
import {hz,per,hash,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,rad=Math.PI/180,f=x=>Math.fround(x)||0;
const W=XR.way,I=W.inside,rate=XR.turn.smooth;
export const H=map.hides.find(o=>o.code==='H10');
export {seed,eye};
const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
const paths={
  quiet:[415,14484,'9a8b19a3f856c99ec494cdfef0d39c014b06660805daa0171d468fa247c2d8f4'],
  rush:[402,13827,'fda11db42a5e7cd9bd85fb302d22a076e690b111671cfc7f23df84680b3001ba']
};
export const modes=['quiet','sprint','rush','wait','chase','brake','release','clean','hold','twitch'];
export function route(mode){
  assert(modes.includes(mode));
  // The control sprint and sneak split AFTER the same step through D3
  // and the same left turn. The separate rush starts back at the panel.
  const listen=mode==='hold'||mode==='twitch',brake=mode==='brake'||listen;
  const style=mode==='rush'?'rush':'quiet',fast=brake||['rush','sprint','chase','clean'].includes(mode);
  const watch=brake||['wait','chase','release','clean'].includes(mode);
  const old=previous(style),[cut,through,seal]=paths[style];
  const rows=old.rows.slice(0,cut),timeline=old.timeline.slice(0,cut);
  const labels=Object.fromEntries(timeline.filter(t=>t.label).map(t=>[t.label,t.k]));
  const rest=rows[old.cut-1],off=shift('left'),hand=rest.left.pos.map((x,i)=>x+off[i]);
  eq([hz,per,seed,old.hand,rate,old.cut,labels.finish,labels['through-d3'],timeline.at(-1).k],
     [60,15,19,'left',90,383,13488,through,through]);
  eq(hash(rows.slice(0,old.cut)),prefix);eq(hash(rows),seal);
  eq([H.x,H.y,H.ex,H.ey,H.look,H.kind,H.posture,H.entry,H.view,H.group],
     [48.95,12.5,48.95,11.65,[56.95,11.5],'shut','stand','quiet','vent grille','keep']);
  eq([W.in,W.high,W.aside,W.pull,W.grip,W.back,I.aside,I.under,I.far,I.push,rules.hand.eye],
     [.45,1.05,.18,.2,.14,.4,.15,.3,.35,.15,1.62]);
  eq([rest.left.rot,rest.left.buttons,rest.right.buttons],[ [0,0,0,1],Array(7).fill(0),Array(7).fill(0)]);
  let k=through;
  function send(n,name='',{at=hand,hold=false,tilt=0,look=0,axes=[0,0],turn=0,click=false,tablet=false}={}){
    const label=name?'riser-'+name:'';
    assert(Number.isSafeInteger(n)&&n>0&&(!name||!Object.hasOwn(labels,label)),label);
    do{
      const a=structuredClone(rest);a.n=Math.min(n,hz);
      a.left.axes.splice(2,2,...axes.map(f));a.right.axes[2]=f(turn);
      a.left.buttons[1]=+hold;a.left.buttons[3]=+click;a.left.buttons[4]=+tablet;
      a.left.pos=at.map((x,i)=>f(x-off[i]));
      a.head.splice(3,4,...new Quaternion().setFromEuler(new Euler(tilt*rad,look*rad,0,'YXZ')).toArray().map(f));
      n-=a.n;k+=a.n;timeline.push({i:rows.length,k,label:n?'':label});rows.push(a);
    }while(n);
    if(label)labels[label]=k;
  }
  function turn(sign,name){
    for(let i=1;i<=6;i++)send(10,i===6?name:i===3?name+'-half':'',{turn:sign,tilt:-9});
  }
  turn(-1,'east');
  const split=rows.length;
  if(watch){
    // Let it come back. Look left toward D3 as it crosses the lane,
    // then look east again. This schedule is fixed before game.start().
    send(7*hz,'return',{tilt:-9});
    for(let i=1;i<=18;i++)send(5,i===18?'door':'',{look:i*5,tilt:-9-i});
    send(hz,'pass',{look:90,tilt:-27});
    for(let i=1;i<=18;i++)send(5,i===18?'clear-lane':'',{look:90-i*5,tilt:i-27});
    send(9*hz,'still',{tilt:-9});
    eq(k,14544+20*hz);
  }
  const fork=rows.length;
  // Integers in 60ths of a metre. Pass the stack of crates before
  // facing the pair of doors. Keep the final approach quiet in both.
  function go(units,run,name,start=false){
    const n=units/(run?rules.player.run:rules.player.sneak),axes=[0,run?-1:-.5];
    if(start)send(1,name+'-start',{axes,tilt:-9,click:run});
    send(n-Number(start),name,{axes,tilt:-9});
  }
  go(144,fast,'lane',true);go(144,fast,'crates');go(96,fast,'past');
  go(200,fast,'alcove');
  // Light tilt alone does NOT disarm the stick-click run. Centre first.
  if(brake)send(1,'brake',{tilt:-9});
  go(192,fast&&!brake,'beside');
  turn(1,'south');
  if(listen){
    // Same run, stick release, quiet strides and turn as brake. Do not
    // take the short step toward the handle while it is searching.
    for(let i=1;i<=15;i++)send(3,i===15?'west':'',{look:-i*6,tilt:-9-i*2});
    // The pair differs by ONE controller axis for ONE movement step.
    // No change to head, grip, button timing or subsequent commands.
    send(1,'check-step',{look:-90,tilt:-39,axes:[0,mode==='twitch'?-.5:0]});
    for(let i=1;i<=16;i++)send(per-Number(i===1),'search-'+i,{look:-90,tilt:-39});
    for(let i=1;i<=15;i++)send(3,i===15?'resume':'',{look:i*6-90,tilt:i*2-39});
  }
  go(16,false,'stop');
  const x=36+776/hz,z=11.4+16/hz;
  // Facing south, the left grip is east of the hinge. Move both
  // components along its circular arc; never drag the door by script.
  const wide=2*W.aside;
  const edge=mm=>{
    const d=mm/1000;
    return [x-H.ex+W.aside-Math.sqrt(wide**2-d**2),W.high,z-H.ey-W.in+d];
  };
  for(let i=1;i<=6;i++)send(3,i===6?'handle':'',{at:mix(hand,edge(0),i/6),tilt:-9-i*4});
  const pull=(mm,name,hold)=>send(1,name,{at:edge(mm),tilt:-33,hold});
  pull(0,'first',true);
  for(const d of [20,40,60,80,100,120,140,160,180,199])pull(d,'short-'+d,true);
  // Release control: reposition exactly like the retry, but leave the
  // fingers open. Never request a hide in response to an observed miss.
  const grip=mode!=='release';
  if(mode==='clean')pull(201,'complete',true);
  else{
    pull(199,'let-go',false);
    for(let j=1;j<=8;j++)send(3,j===8?'closed':'',{at:mix(edge(199),edge(0),j/8),tilt:-33});
    for(const d of [0,20,40,60,80,100,120,140,160,180,199,201])pull(d,'again-'+d,grip);
  }
  pull(201,'held',grip);pull(201,'open',false);
  for(let i=1;i<=6;i++)send(3,i===6?'back':'',{at:mix(edge(201),hand,i/6),tilt:-33*(1-i/6)});
  for(let j=1;j<=6*per;j++)send(1,j%per===0?'settle-'+j/per:'');
  // A short head check left, right and back to centre. The hiding
  // shell is not allowed to follow the head. No stick turn here.
  for(let j=1;j<=24;j++)send(3,({6:'left',12:'centre',18:'right',24:'forward'})[j],
    {look:5*(j<=6?j:j<=18?12-j:j-24)});
  if(k<270*hz){send(270*hz-k,'listen');send(1,'wake');}
  else send(per-k%per+1,'listen');
  for(let j=1;k<284*hz+1;j++)send(per,'watch-'+j);
  eq(k,284*hz+1);
  send(1,'tablet',{tablet:true});send(hz,'check');send(hz,'alarm');
  send(1,'lower',{tablet:true});send(hz,'clear');
  // Both attempts push along the normal of the grille, not the
  // north-facing exterior door. First let go just below the threshold.
  const back=mm=>[-I.aside,rules.hand.eye-I.under,-I.far-mm/1000];
  for(let j=1;j<=6;j++)send(3,j===6?'inside':'',{at:mix(hand,back(0),j/6),tilt:-6*j});
  for(const attempt of ['probe','push']){
    for(const d of [0,25,50,75,100,125,149,...(attempt==='push'?[151]:[])]){
      send(1,attempt+'-'+d,{at:back(d),tilt:-36,hold:grip});
    }
    send(1,attempt+'-off',{at:back(attempt==='probe'?149:151),tilt:-36});
    for(let j=1;j<=8;j++)send(3,j===8?attempt+'-home':'',attempt==='probe'?
      {at:mix(back(149),back(0),j/8),tilt:-36}:{at:mix(back(151),hand,j/8),tilt:-36*(1-j/8)});
  }
  for(let i=1;i<=hz;i++)send(1,i===hz?'outside':'');
  // Correct the small angle between the sightline and east by stick.
  const axis=Math.atan2(H.y-H.look[1],H.look[0]-H.x)/rad*hz/(6*rate);
  assert(axis>XR.stick.dead&&axis<=1);
  send(6,'line',{turn:axis});send(12,'level');go(180,false,'walk-away',true);send(12,'end');
  eq(hash(rows.slice(0,cut)),seal);
  const marks=timeline.filter(t=>t.i>=cut&&t.label&&!/^riser-watch-/.test(t.label)).map(t=>t.k);
  return {mode,seed,hand:old.hand,query:old.query,cut,split,fork,rows,timeline,labels,commands:hash(rows),
    payload:{rows,marks,after:old.after,eye,handsAndFloor:true}};
}
