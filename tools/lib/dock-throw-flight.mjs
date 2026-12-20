// R490. The old check and a second, independent prediction. Do NOT
// substitute the latter in xrtest, adjust its limit or change the game.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {game,sha,digest} from './locker-night.mjs';
import {near,distance} from './xr-shelter-stick.mjs';
import {arc,add,below,flat,limit,scale,sub} from './throw-line.mjs';

const eq=assert.deepEqual;
export const xyz=o=>[o.x,o.y,o.z];
export const match=(a,b,eps=1e-8)=>{eq(a.length,b.length);near(distance(a,b),0,eps);};
export const onFloor=o=>o.air===false&&o.y===0;
export const passes=miss=>Number.isFinite(miss)&&miss>=0&&miss<limit;

// Exact observations, not a route or inputs to the new recordings.
// The original output is untracked. A fresh checkout needs only the
// numbers here; compareOwner can additionally check the full saved file.
export const prior={
  game,sha:'1bdbc595a51caa16da1d9c3e7d1b5d59f70b03310894dd804503c87b50b57992',
  hand:[9.730358159542085,1.41414213180542,8.346020191907883],
  base:[9.730358159542085,1.1141421318054199,8.346020191907883],
  dir:[-5.199999511240731,1.7999994754787167,3.184081378504381e-16],
  speed:5.502725963431897,over:.10000000000002274,
  landed:[6.177025160194246,0,8.346020191907883],
  want:[5.83035852611153,8.346020191907883,45],miss:.34666663408271603,
  verdict:'FAIL',controlY:.14434218425750744
};
export function compareOwner(bytes){
  eq(sha(bytes),prior.sha);
  const r=JSON.parse(bytes),{throw:a,drop:b,late:c}=r,t=a.thrown;
  eq(digest([a,b,c]),'b8aee7dc815eb0670bca63692a0923e92201e1ee228481a1adeab03d7639ef7c');
  eq([r.commit,r.seed,r.part.part,r.passed,r.failed,r.verdict,r.pass],
    [game.slice(0,7),1,1,72,1,prior.verdict,false]);
  eq([t.from,t.foot,t.dir,t.speed,t.over,xyz(a.landed),a.want,a.miss],
    [prior.hand,prior.base,prior.dir,prior.speed,prior.over,prior.landed,prior.want,prior.miss]);
  eq([a.landed.code,onFloor(a.landed),a.landed.drawn,passes(a.miss)],['N3',true,'broken',false]);
  eq([b.landed.code,b.thrown.speed,b.off,b.landed.air,b.landed.y,onFloor(b.landed)],
    ['N7',0,0,true,prior.controlY,false]);
  eq([c.landed.code,c.apart,c.thrown.speed,c.off,onFloor(c.landed)],['N12',.2,0,0,true]);
  return {hash:prior.sha,verdict:r.verdict,miss:a.miss,stillInAir:b.landed.y};
}

// Match the order of the arithmetic in tools/xrtest.mjs: gravity
// BEFORE position, with all three updates on the contact step too.
function discrete(m,origin,v){
  const dt=1/m.hz,g=m.data.rules.hand.gravity;
  let [x,y,z]=origin,vy=v[1],n=0;
  while(y>0&&n<6000){
    vy-=g*dt;x+=v[0]*dt;z+=v[2]*dt;y+=vy*dt;n++;
  }
  assert(n>0&&n<6000);
  return [x,z,n];
}
export function predict(m,origin,v){
  const sum=discrete(m,origin,v),free=arc(m,origin,v);
  // This room and direction were chosen by the original test, not
  // selected by a search for examples on which either oracle agrees.
  eq(free.stop,null);
  match(sum,[...free.free,free.count],1e-10);
  return {sum,samples:free.samples};
}
export function velocity(m,t){
  const norm=Math.hypot(...t.dir);
  assert(norm>0&&t.speed>=0&&Number.isFinite(t.speed));
  return t.dir.map(x=>x/norm*Math.min(m.data.rules.hand.throwMax,t.speed));
}
export function backwards(m,first,v){
  const {hz,data:{rules:{hand:{gravity}}}}=m;
  return add(sub(first,scale(v,1/hz)),[0,gravity/(hz*hz),0]);
}
export function historical(m){
  const test=read('tools/xrtest.mjs','utf8').split('\n').slice(967,1042).join('\n')+'\n';
  const section=sha(test);
  eq(section,'6b7d614911923fa12add1711b0dacd3983f985774615c44e4553d3824f340ab1');
  eq([limit,passes(.15),passes(.15-Number.EPSILON)],[.15,false,true]);
  const v=velocity(m,prior);
  eq(below(prior.hand,.3),prior.base);
  const top=predict(m,prior.hand,v),foot=predict(m,prior.base,v);
  eq(top.sum,prior.want);eq(foot.sum,[...flat(prior.landed),41]);
  eq(distance(flat(prior.landed),top.sum.slice(0,2)),prior.miss);
  return {...prior,section,basePrediction:foot.sum};
}
