// R637. Keep N17's unmodified office start, sprint, left pull and release.
// The head gesture, dwell and departure below are controller inputs, not
// a function of a creature, a camera, game state or a replay checkpoint.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Quaternion,Euler} from 'three';
import {route} from './shield-route.mjs';
import {shift} from './tree-xr-device.mjs';
import {hash,hz,per,play,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,rad=Math.PI/180,f=x=>Math.fround(x)||0;
const xyz=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export const full='082604c3e85691a5209847aba15da2a56f315048546df606a40e9689f60dcc6f';
export const prefix='81c9f411b715a0b9bf41f9ea9cf10c7b441d97fa834ef1197c72bd5ee6108845';
export const study=[2805,2806,2821,2836,2851],visits=['search','patrol'];
export function path(mode,{lean=mode==='patrol',delay=mode==='patrol'?10:0}={}){
  assert(visits.includes(mode)&&[0,10].includes(delay)&&typeof lean==='boolean');
  const old=route('knock'),cut=1+old.timeline.findIndex(q=>q.k===2760);
  const rows=old.rows.slice(0,cut),timeline=old.timeline.slice(0,cut),rest=rows.at(-1);
  const W=XR.way.inside,H=map.hides.find(h=>h.code==='H11');
  const off=shift('left'),home=rest.left.pos.map((x,i)=>x+off[i]),eye=rules.hand.eye;
  eq([hash(old.rows),hash(rows),cut,old.seed,hz,per,eye],[full,prefix,107,1,60,15,1.62]);
  eq([H.x,H.y,H.ex,H.ey,W.aside,W.under,W.far,W.push],[.9,13.9,.9,15.05,.15,.30,.35,.15]);
  eq([rest.left.rot,rest.left.buttons,rest.right.buttons],[[0,0,0,1],Array(7).fill(0),Array(7).fill(0)]);
  const labels=Object.fromEntries(timeline.filter(q=>q.label).map(q=>[q.label,q.k]));
  let k=timeline.at(-1).k;
  function send(n,label='',{pitch=0,yaw=0,bend=0,at,hold=false,move=false}={}){
    assert(Number.isSafeInteger(n)&&n>0&&(!label||!(label in labels)),label);
    do{
      const q=structuredClone(rest);
      const rot=new Quaternion().setFromEuler(new Euler(pitch*rad,yaw*rad,0,'YXZ'));
      // A 4 cm shift right and 10 cm lower in the headset's own reference
      // space. Return to centre before lifting the left hand to the grip.
      const d=lean?bend:0;
      q.head=[.04*d,eye-.10*d,0,...rot.toArray()].map(f);
      if(at)q.left.pos=at.map((v,i)=>f(v-off[i]));
      q.left.buttons[1]=Number(hold);
      if(move){
        // Inward yaw -180, voluntary glance 30 left. Half-tilt, no click.
        eq(yaw,30);
        q.left.axes.splice(2,2,f(-.5*Math.cos(yaw*rad)),f(-.5*Math.sin(yaw*rad)));
      }
      q.n=Math.min(n,hz);k+=q.n;n-=q.n;
      timeline.push({i:rows.length,k,label:n?'':label});rows.push(q);
    }while(n);
    if(label)labels[label]=k;
  }
  for(const [time,pitch,bend] of [[2770,-6,.15],[2780,-12,.35],[2790,-18,.6],[2795,-20,.75],
    [2800,-23,.9],[2805,-25,1]])send(time-k,time===2805?'match':'',{pitch,bend});
  send(1,'before',{yaw:-1,pitch:-26,bend:1});
  for(const [pitch,yaw,label] of [[-29,-7],[-32,-14],[-34,-20,'closestPass'],[-35,-21],
    [-35,-19],[-34,-16,'after'],[-33,-12],[-31,-8],[-29,-4,'departing']]){
    send(5,label,{pitch,yaw,bend:1});
  }
  eq(study,[labels.match,labels.before,labels.closestPass,labels.after,labels.departing]);
  if(delay)send(delay*hz,'waitInside',{pitch:-29,yaw:-4,bend:1});
  const first=k,reach=d=>[-W.aside,eye-W.under,-W.far-d];
  for(let j=1;j<=6;j++){
    const t=j/6;
    send(4,j===6?'reachOut':'',{pitch:-29-11*t,yaw:-4*(1-t),bend:1-t,at:xyz(home,reach(0),t)});
  }
  const push=(n,d,label,hold=true)=>send(n,label,{pitch:-40,at:reach(d),hold});
  push(1,0,'takeOut');push(6,.05,'pushOne');push(6,.10,'pushTwo');push(6,.149,'notYet');
  push(per-k%per+3,.149,'heldShort');push(1,.151,'leave');push(2,.151,'heldOut');push(1,.151,'openHand',false);
  push(per-k%per,0,'insideLast',false);push(1,0,'leaving',false);
  for(let j=1;j<=6;j++)send(4,j===6?'halfOut':'',{pitch:-40+3*j,yaw:5*j,at:xyz(reach(0),home,j/6)});
  const step=(n,label,move=false)=>send(n,label,{pitch:-22,yaw:30,move});
  step(20,'endFade');step(1,'free');
  step(14,'offCentre',true);step(1,'quarter',true);step(14,'last',true);step(1,'halfMetre',true);
  step(30,'metre',true);step(120,'three',true);step(120,'five',true);step(15,'pause');
  eq([labels.leave,labels.leaving,labels.free,labels.halfMetre,labels.five].map(q=>q-first),
    [48,60,105,135,405]);
  return {mode,lean,delay,seed:old.seed,query:old.query,rows,timeline,labels,commands:hash(rows)};
}

// Independent body and rules prediction. This never supplies the browser
// with a pose or a win/loss. The two uses are replaced by physical grips
// on the live controller tape.
export function predict(p){
  const L=p.labels,r=route('knock').p,changes=[],checks=[];
  r.look=r.look.filter(v=>v[0]<2760);
  r.actions.push([L.leave-1,'use']);r.moves.push([L.free,L.five,1,0,'sneak']);r.end=L.pause;
  let closest=null;
  const {b,n,c}=play(r,({b,n,c})=>{
    const at=n.posOf(c),dist=Math.hypot(b.x-at[0],b.z-at[1]);
    if(b.phase==='hidden'&&(!closest||closest.d>dist))closest={t:n.t,k:b.steps,at,d:dist};
    checks.push({k:b.steps,t:n.t,at,mode:c.mode,heard:c.heardAt,target:c.last,hidden:n.P.hidden,
      phase:b.phase,player:n.P.node,guard:[b.x,b.z]});
  },({b})=>{if(changes.at(-1)?.[1]!==b.phase)changes.push([b.steps,b.phase]);});
  return {changes,checks,closest,end:{k:b.steps,t:n.t,x:b.x,z:b.z,mode:c.mode,phase:b.phase,
    who:n.result?.caughtBy??null,when:n.result?.catchWhile??null}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const paths=visits.map(k=>path(k));
  for(const p of paths){
    const r=predict(p);
    console.log(p.mode,p.commands,p.rows.length,JSON.stringify(p.labels));
    console.log('Predicted',hash(r.checks),r.changes,r.closest,r.end);
  }
  // Excluding the stationary wait, the only different fields are measured
  // translations of the headset. Including it, the entire exit is the same.
  const [a,b]=paths,body=p=>p.rows.slice(p.timeline.findIndex(t=>t.label==='reachOut'));
  eq(body(a),body(b));eq(path('patrol',{lean:false,delay:0}).rows,a.rows);
  const level=path('patrol',{lean:false});
  eq(b.rows.map(q=>({...q,head:q.head.slice(3)})),level.rows.map(q=>({...q,head:q.head.slice(3)})));
  console.log('Shared push and stick',hash(body(a)));
}
