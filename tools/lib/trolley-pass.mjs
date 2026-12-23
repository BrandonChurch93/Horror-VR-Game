// R603. Night owner's seed 20 H9 approach, job 460. The guard waits in
// the office, walks to the trolley, kneels by the hem and takes cover.
// This module only constructs and checks inputs. It does not measure
// what the player sees, simulate a capture or change the installed game.
// node tools/lib/trolley-pass.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {map,nav,world,hz,rules,hash} from './listener-walk.mjs';
import {makeBody} from '../../src/game/body.js';
import {XR} from '../../src/xr/numbers.js';
import {tape} from './court-crate.mjs';

const f=Math.fround,d=Math.PI/180,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),eq=assert.deepStrictEqual;
export const cover='H9';
const {way:W}=XR,H=map.hides.find(h=>h.code===cover);
const via=[['a',28.2,37.4],['b',28.2,32],['c',29.2,30.2],['e',29.2,29.6],
  ['g',26,23.8],['h',26,19],['i',30,13.2],['j',30,12.6],['m',30.6,12.2],
  ['n',32.2,11.6],['stand',32.3,11.55]];

// leave: steps held in the office after switching off the flashlight.
// run: click the left stick during movement. until: last requested step.
export function route({seed=20,leave=0,run=false,until=6015}={}){
  assert(Number.isSafeInteger(leave)&&leave>=0&&Number.isSafeInteger(until)&&until>leave);
  const {send,to,pull,...p}=tape(seed),places={};
  eq([map.start.x,map.start.y,H.kind,H.posture,H.x,H.y,H.ex,H.ey],[23,37.4,'under','crouch',32.3,10.55,32.3,11.4]);
  const door=map.doors.find(q=>q.code==='D20');
  let yaw=Math.atan2(map.start.x-door.x,map.start.y-door.y),at=[map.start.x,map.start.y];
  const rate=d*XR.turn.smooth/hz,stride=(run?rules.player.run:rules.player.walk)/hz;
  const face=(want,label)=>{
    const by=wrap(want-yaw);
    if(Math.abs(by)<1e-3)return;
    const n=Math.max(1,Math.ceil(Math.abs(by)/rate)),stick=f(-by/(n*rate));
    assert(Math.abs(stick)>XR.stick.dead&&Math.abs(stick)<=1,label);
    send(n,label,{stick});send(1);yaw-=n*stick*rate;
  };
  if(leave)send(leave,'waits');
  for(const [label,x,y] of via){
    const dx=x-at[0],dy=y-at[1],n=Math.round(Math.hypot(dx,dy)/stride);
    face(Math.atan2(-dx,-dy),label+'-turn');
    send(n,label,{axes:[0,-1],click:run});
    at=[at[0]-n*stride*Math.sin(yaw),at[1]-n*stride*Math.cos(yaw)];places[label]=[...at,yaw];
  }
  face(Math.atan2(-(H.x-at[0]),-(H.y-at[1])),'align');
  const stand=[...at],look=yaw,c=Math.cos(yaw),s=Math.sin(yaw);
  // The under-cover grip lies just inside the hem, not at the floor.
  const h=makeBody({nav,map,rules,sight:world.sight,free:new Uint8Array(read('data/free.u8'))}).hides.find(q=>q.code===cover);
  const len=Math.hypot(H.ex-H.x,H.ey-H.y),o=[(H.ex-H.x)/len,(H.ey-H.y)/len];
  const high=Math.max(W.least,Math.min(W.high,h.roof??h.eye-W.hem));
  const gx=H.ex-o[0]*W.in-stand[0],gy=H.ey-o[1]*W.in-stand[1],grip=[c*gx-s*gy,high,s*gx+c*gy];
  const rest=[-.2,1.21,-.24],blend=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
  // Lower the tracked head with the left hand. No crouch button.
  const eye=rules.hand.eye,low=rules.hand.crouch,from=p.rows.length,kneel=6;
  for(let j=1;j<=kneel;j++)send(5,j===kneel?'reach':'',{grip:blend(rest,grip,j/kneel),pitch:-5*j});
  send(1,'take',{grip,grab:true,pitch:-30});
  const slide=p.timeline.at(-1).k;
  send(1,'held',{grip,grab:true,pitch:-30});
  send(1,'let',{grip,pitch:-30});
  const down=rest.map((x,i)=>i===1?x-(eye-low):x);
  for(let j=1;j<=6;j++)send(4,'',{grip:blend(grip,down,j/6),pitch:-30+5*j});
  send(60,'inside',{grip:down});
  assert(until>p.timeline.at(-1).k,'end must follow the complete gesture');
  for(let k=p.timeline.at(-1).k;k<until;){
    const n=Math.min(hz,until-k);send(n,k+n===until?'end':'',{grip:down});k+=n;
  }
  for(let i=from;i<p.rows.length;i++)p.rows[i].head[1]=f(eye+(low-eye)*Math.min(1,(i-from+1)/kneel));
  return {...p,cover,places,stand,look,slide,grip,low,opts:{seed,leave,run,until},commands:hash(p.rows)};
}

export function pair(){
  const z=route(),a=route({leave:3300}),b=route({leave:3420});
  eq([z.commands,a.commands,b.commands],[
    '21ab9332236a916696614e93e06d5272443800fda34cf8b130c7117513b08d92',
    'd542e63b4ff56ca00acff442e65aa5c58a0b35cadd598570d4636a12a89ea565',
    'bfb03a49b451a5879a8a8f812d0acb6a465bb7f69752d35f52a19aaa1e3eb29e'
  ]);
  const action=z.rows.slice(5,70),idle=a.rows[5],after=z.rows[70],final=z.rows.at(-1);
  eq([hash(action),action.reduce((sum,r)=>sum+r.n,0),idle.n,after.n,final.n],
    ['fb4af77add0e086220330381fe3fcce9d14f0ad541948f1245c34c007377b0e8',1576,60,60,57]);
  eq({...final,n:hz},after);
  for(const [p,n] of [[z,0],[a,55],[b,57]]){
    eq(p.rows.length,144);
    eq(p.rows,[...z.rows.slice(0,5),...Array(n).fill(idle),...action,...Array(73-n).fill(after),final]);
    eq(p.labels.stand,1418+n*hz);eq(p.labels.take,1492+n*hz);
    eq(p.labels.inside,1578+n*hz);eq(p.labels.end,6015);
    eq(p.rows.map(q=>q.left.buttons[1]).reduce((sum,k)=>sum+k,0),2);
    eq(p.rows.filter(q=>q.right.buttons[3]),[]);
  }
  return [a,b];
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  for(const p of pair()){
    const {stand,take,inside,end}=p.labels;
    console.log('Trolley input',JSON.stringify({wait:p.opts.leave,stand,take,inside,end,
      rows:p.rows.length,tape:p.commands,walk:hash(p.rows.slice(5+p.opts.leave/hz,70+p.opts.leave/hz))}));
  }
}
