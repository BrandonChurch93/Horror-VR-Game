// R661. Offscreen route planning, NOT a recording of the result or a
// claim about the dawn picture. Nothing here reads a patrol to steer.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Quaternion} from 'three';
import {engine} from './dock-throw-replay.mjs';
import {play} from './relay-replay.mjs';
import {managed} from './portico-live.mjs';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,f=x=>Math.fround(x)||0,r=x=>+x.toFixed(6);
export const secure='8933d9febae556d681fe3a019136f14b9a59b5f314279d011fd8d95601031d46';
const start=41149,end=(rules.night-rules.dt)*hz+1,packets=1212;
eq([hz,per,end,XR.turn.smooth,rules.player.run,rules.player.sneak],[60,15,43186,90,4,1]);
export const options=['hold','look','run','sneak'];

export function follow(mode){
  assert(options.includes(mode));
  const base=managed('secure'),{rows,timeline}=base,labels={...base.labels};
  eq([rows.length,hash(rows),timeline.at(-1).k],[packets,secure,start]);
  const home=rows.at(-1),level=structuredClone(rows[timeline.find(q=>q.k===40773).i]);
  level.left.axes[3]=0;
  for(const v of [level,home])for(const h of ['left','right']){
    eq(v[h].axes.slice(2),[0,0]);assert(v[h].buttons.every(x=>!x));
  }
  let k=start;
  const send=(row,n,label='')=>{
    assert(Number.isInteger(n)&&n>0);
    while(n>0){
      const dt=Math.min(n,per);n-=dt;k+=dt;
      const tag=!n&&label?'last-'+label:'';
      if(tag){assert(!Object.hasOwn(labels,tag));labels[tag]=k;}
      timeline.push({i:rows.length,k,label:tag});rows.push({...structuredClone(row),n:dt});
    }
  };
  const aim=(a,b,u)=>new Quaternion(...a).normalize()
    .slerp(new Quaternion(...b).normalize(),u).toArray().map(f);
  const turn=(ticks,dir,tag)=>{
    const row=structuredClone(level);row.right.axes[2]=dir;
    send(row,ticks,tag);
  };
  const go=(ticks,tag)=>{
    const row=structuredClone(level),speed=rules.player[mode];
    row.left.axes[3]=f(speed===1?-.55:-1);
    if(mode==='run'){
      row.left.buttons[3]=1;send(row,1,tag+'-start');row.left.buttons[3]=0;
    }
    send(row,ticks/speed-Number(mode==='run'),tag);
  };
  if(mode!=='hold'){
    // Lift the head. Interpolate both resting gloves over the same half
    // second. The turn itself is the standard smooth right-stick turn.
    for(let j=1;j<=6;j++){
      const u=j/6,row=structuredClone(home);
      row.head.splice(3,4,...aim(home.head.slice(3),level.head.slice(3),u));
      for(const h of ['left','right']){
        row[h].rot=aim(home[h].rot,level[h].rot,u);
        row[h].pos=home[h].pos.map((x,i)=>f(x+(level[h].pos[i]-x)*u));
      }
      send(row,5,j===6?'level':'');
    }
    turn(60,1,'south');turn(60,1,'west');
    if(mode!=='look'){
      // Reverse the straight approach, cross the aisle, turn west again.
      // Distances are integer steps of sneak. Do not correct collisions.
      go(424,'wall');turn(60,-1,'aisle');
      go(460,'door');turn(60,1,'gallery');go(552,'paintings');
    }
  }
  assert(k<end);send(mode==='hold'?home:level,end-k,'end');
  eq(hash(rows.slice(0,packets)),secure);
  // Carry only input and replay settings, not a previous shutter program.
  const {query,hand,trackedTurn,watchRail,watchSheets,afterRecorder,watchCase,slide}=base;
  return {query,hand,trackedTurn,watchRail,watchSheets,afterRecorder,watchCase,slide,
    rows,timeline,labels,mode,commands:hash(rows),last:k};
}

function score(a){
  const {plan:p,steps,summary:s,observed,beats,publicResult:v}=a;
  const old=beats.filter(b=>b.step<start),late=beats.slice(old.length);
  eq([old.length,old.at(-1).step,old.at(-1).t],[2744,41145,685.75]);
  eq([hash(steps.slice(0,start)),hash(old)],[
    '9017ac31a8e7e90a30aac8576144909b400c90861005d21930a7f67d12039df4',
    'e17f882d181296b2992a9cad742a6239ba5ccb1bf6307bc3c80880c104bdf734']);
  eq([s.steps,steps.length,s.t],[late.at(-1).step+1,late.at(-1).step+1,v.endT]);
  eq([v.jobs,v.jobsFixed,v.faultsAtEnd,v.win], [['J4','J11','J7'],3,[],v.reason==='dawn']);
  if(v.win)eq([v.caughtBy,s.steps,s.t],[null,end,rules.night-rules.dt]);
  else eq(v.reason,'caught');
  for(const [i,b] of late.entries()){
    eq([b.step,b.t,b.jobs],[old.at(-1).step+(i+1)*per,b.step/hz,[['J4',125.25],['J11',358.25],['J7',683.75]]]);
  }
  let distance=0;
  for(let i=start;i<steps.length;i++){
    const [x,z,,,pace,phase,,torch,tablet,use]=steps[i],[a,b]=steps[i-1];
    const d=Math.hypot(x-a,z-b);eq([phase,torch,tablet,!!use],['free',false,false,false]);
    if(pace!=='still')eq(pace,p.mode);
    assert(d<=(pace==='still'?0:rules.player[pace])/hz+1e-7);distance+=d;
  }
  if(['look','hold'].includes(p.mode))eq(distance,0);
  const near=observed.filter(q=>q.k>start);
  const closest=near[0].who.map(([id],i)=>{
    const q=near.reduce((a,b)=>a.who[i][5]<=b.who[i][5]?a:b);
    return [id,q.k,q.t,q.who[i][5]];
  });
  return {mode:p.mode,input:p.commands,packets:p.rows.length,steps:s.steps,t:s.t,
    at:steps.at(-1).slice(0,2).map(r),distance:r(distance),result:v,closest,
    body:s.body,rules:s.rules,late:late.length,events:a.events.filter(e=>e.step>start&&e.type!=='aware')};
}

export async function test(){
  const {api}=await engine(),rows=[];
  for(const mode of options){
    const q=score(await play(api,follow(mode)));
    console.log('After',JSON.stringify(q));rows.push(q);
  }
  console.log('Final stretch controls',hash(rows));return rows;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await test();
