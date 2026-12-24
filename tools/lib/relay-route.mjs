// R659. One controller recording from the title to the recorder. No scene
// access, position setters, patrol feedback or time jumps in this module.
import assert from 'node:assert/strict';
import {hz,per,rules,map,hash} from './listener-walk.mjs';
import {onward} from './shroud-exit.mjs';
import {gripOffset} from './tree-xr-route.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,round=x=>Math.fround(x)||0;
const job=map.jobs.find(v=>v.code==='J11'),f=XR.fix;
export const first='9be17f7337e2b4490c45e0ccd83bb431e0d475c24cf1ca471fb0a12ed50e6709';
export const original='5aeaa2a9bb56257af7629862fb2943f7336afdfab29f8d54099230c91bddae41';
eq([hz,per,XR.turn.smooth,XR.stick.walkAt,f.in,f.tipGlove],[60,15,90,.7,.006,[.021,.032,-.11]]);
eq([job.x,job.y,job.wx,job.wy,job.secs,job.loud],[25.4,36.75,25.4,36.2,8,false]);
eq([rules.player.sneak,rules.player.walk,rules.player.run],[1,2,4]);
const mix=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);

// Cut only constant-input packets, never split a button press into a
// second press. Splitting lets us see both sides of the same tick.
export function sample(p,stops){
  const {rows,timeline}=p,out=[],line=[];
  const add=(r,t,n,k,label)=>{line.push({...t,i:out.length,k,label});out.push({...r,n});};
  for(const t of timeline){
    const r=rows[t.i];let prev=t.k-r.n;
    for(const cut of stops)if(prev<cut&&cut<t.k){
      assert(t.i>=404);
      add(r,t,cut-prev,cut,'');prev=cut;
    }
    add(r,t,t.k-prev,t.k,t.label);
  }
  eq(out.slice(0,404),rows.slice(0,404));
  eq(line.filter(t=>stops.includes(t.k)).map(t=>t.k),stops);
  return {...p,rows:out,timeline:line,commands:hash(out)};
}
export const cuts=[16199,16200,16201,16829,16830,16831,17925,17926,17940,17955,17970,17971,17972];
export function relay({pace=2,miss=false,wait=0,light=false,clear=0}={}){
  const p=sample(onward('wait'),cuts),{rows,timeline,labels}=p;
  eq([p.query.seed,p.hand,p.last,hash(rows.slice(0,404)),hash(onward('wait').rows)],[1180,'left',18766,first,original]);
  const rest=rows.at(-1),off=gripOffset('left'),home=rest.left.pos.map((v,i)=>v+off[i]);
  eq(rest.left.rot,[0,0,0,1]);
  let k=p.last;
  const start=rows.length;
  function pad(n,name='',{x=0,z=0,turn=0,click=false,torch=false,tablet=false,camera=false,
                           hand=home,pitch=-8}={}){
    const label=name?'J11-'+name:'';
    assert(Number.isInteger(n)&&n>0&&(!label||!Object.hasOwn(labels,label)),label+' '+n);
    const a=pitch*Math.PI/360,r=structuredClone(rest);
    r.head.splice(3,4,round(Math.sin(a)),0,0,round(Math.cos(a)));
    r.left.pos=hand.map((v,i)=>round(v-off[i]));
    r.left.axes.splice(2,2,round(x),round(z));r.right.axes[2]=round(turn);
    r.left.buttons[3]=+click;r.left.buttons[4]=+tablet;r.left.buttons[5]=+camera;r.right.buttons[0]=+torch;
    while(n>0){
      const m=Math.min(hz,n);k+=m;n-=m;
      timeline.push({i:rows.length,k,label:n?'':label});rows.push({...structuredClone(r),n:m});
    }
    if(label)labels[label]=k;
  }
  assert([1,2,4].includes(pace)&&Number.isInteger(wait)&&wait>=0);
  let running=false;
  function turn(sign,tag){
    for(let i=1;i<=6;i++)pad(10,i===6?tag:i===3?tag+'-mid':'',{turn:sign});
    running=false;
  }
  // Lengths in full-tilt sneak steps. Forward is -Z on the stick.
  function go(ticks,x,z,tag){
    const tilt=pace===1?.55:1,stick={x:x*tilt,z:z*tilt};
    const click=pace===4&&!running;
    if(click)pad(1,tag+'-click',{...stick,click});
    pad(ticks/pace-Number(click),tag,stick);running=pace===4;
  }
  if(wait)pad(wait,'delay');
  if(light)pad(1,'lamp',{torch:true});
  turn(1,'look-west');go(392,0,-1,'racks');turn(-1,'turn-south');
  go(200,0,-1,'corner');go(52,1,0,'D2');go(144,0,-1,'corridor');
  turn(-1,'look-east');go(272,0,-1,'chairs');go(268,0,-1,'D11');turn(1,'look-hall');
  go(240,0,-1,'hall');go(240,1,0,'west');
  // Cross before, rather than through, the reception drinks trolley.
  // Repay exactly the same number of forward steps after the traverse.
  assert(Number.isInteger(clear)&&clear>=0&&clear<=180&&clear%pace===0);
  go(360,0,-1,'mammoth');go(408-clear,0,-1,'past');go(240,-1,0,'D16');
  go(152+clear,0,-1,'lobby');go(156,1,0,'settee');go(300,0,-1,'desk');go(100,0,-1,'D21');
  turn(1,'look-office');go(120,0,-1,'inside');turn(1,'look-north');
  go(44,0,-1,'recorder');pad(1,'stop',{pitch:-12});
  // Transparent deterministic fingertip trajectory. Measure from the
  // unpressed button, not through the wall or off the moving model.
  const point=d=>[0,1.25,job.wy-job.y-d].map((v,i)=>v-f.tipGlove[i]);
  const hover=point(-.03);
  for(let i=1;i<=6;i++)pad(5,i===6?'hover':'',{hand:mix(home,hover,i/6),pitch:-12-i*3});
  pad(per,'short',{hand:point(.005),pitch:-30});
  for(let i=1;i<=job.secs*hz/per;i++)pad(per,'hold-'+i,{hand:point(miss?.005:.008),pitch:-30});
  pad(per,'release',{hand:hover,pitch:-30});
  for(let i=1;i<=6;i++)pad(5,i===6?'away':'',{hand:mix(hover,home,i/6),pitch:-30+i*5});
  // Allow feed cadence to advance on ordinary game presentations.
  const read=(tag,key)=>{
    pad(1,tag+'-press',{[key]:true,pitch:0});
    const {every,pictures}=rules.stage.feed;
    for(let i=1;i<pictures;i++)pad(every,'',{pitch:0});
    pad(hz-1-(pictures-1)*every,tag,{pitch:0});
  };
  read('check','tablet');read('next','camera');pad(1,'down',{tablet:true});pad(hz,'finish');
  return {...p,rows,timeline,labels,start,pace,wait,miss,light,clear,last:k,mode:'office',commands:hash(rows)};
}
