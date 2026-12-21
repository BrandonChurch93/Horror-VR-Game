// R495. A separate counterexample, not the original sprint and not an
// interpolation of its reach. The guard stays outside to face the sound.
// Export controller poses and step counts only. No place(), stand(), game
// state, rule overrides, teleport, forced catch or forced hide.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Quaternion,Euler} from 'three';
import {right} from './van-right-route.mjs';
import {hash,hz,per,rules} from './listener-walk.mjs';

const eq=assert.deepEqual,F=Math.fround,rad=x=>x*Math.PI/180;
const orientation=(y,p)=>new Quaternion().setFromEuler(new Euler(rad(p),rad(y),0,'YXZ')).toArray().map(F);
const mix=(a,b,u)=>a.map((x,i)=>F(x+(b[i]-x)*u));
export function side(){
  const source=right('right-new');
  eq([hz,per,rules.player.run,rules.player.walk,source.timeline[218].k,source.timeline[223].k],
    [60,15,4,2,3375,3405]);
  const rows=structuredClone(source.payload.rows.slice(0,224));
  const timeline=source.timeline.slice(0,224).map(t=>({...t,sample:false}));
  for(let i=219;i<=223;i++){
    const p=-19-29*(i-218)/5;
    rows[i].head.splice(3,4,...orientation(180,p));timeline[i].label='look down';
  }
  timeline[223].sample=true;
  let k=3405;
  function add(label,n,r,sample=false){
    k+=n;
    rows.push({...structuredClone(r),n});timeline.push({k,label,sample});
  }
  const r=structuredClone(rows.at(-1));
  eq([r.head[1],r.left.buttons.slice(0,4),r.right.buttons.slice(0,4)],
    [F(1.7),[0,0,0,0],[0,0,0,0]]);
  // The previous click is still in effect. The new stick direction is
  // lateral in the view, not another diagonal step down the lane.
  r.left.axes=[null,null,1,0];
  for(let i=0;i<5;i++)add('sidestep',1,r,true);
  r.left.axes=[null,null,0,0];
  add('rest',1,r,true);
  for(let i=1;i<=16;i++){
    r.head.splice(3,4,...orientation(180-2.5*i,-48));
    add('side turn',1,r,true);
  }
  eq(k,3427);
  // Walk parallel to the van at the new angle. Stop beside the handle.
  // Look up, turn with both hands and let the actual hunt play out.
  r.left.axes=[null,null,F(-Math.cos(rad(50))),F(-Math.sin(rad(50)))];
  for(let i=1;i<=5;i++){
    r.head.splice(3,4,...orientation(140,-48+6*i));
    add('walk',i===5?7:6,r,i===5);
  }
  r.left.axes=[null,null,0,0];
  add('stop',1,r);
  const l=r.left.pos,t=r.right.pos,rot=new Quaternion(...r.right.rot);
  for(let i=1;i<=19;i++){
    const yaw=140-7.5*i,u=Math.min(1,i/7),c=Math.cos(rad(yaw)),s=Math.sin(rad(yaw));
    r.head.splice(3,4,...orientation(yaw,-18));
    const point=(x,y,d)=>[x*c-d*s,y,-x*s-d*c];
    r.left.pos=mix(l,point(-.24,1.25,.32),u);
    r.right.pos=mix(t,point(.27,1.33,.42),u);
    r.right.rot=rot.clone().slerp(new Quaternion(...orientation(yaw+4,-14)),u).toArray().map(F);
    add('look back',3,r,[5,10,14,16,18,19].includes(i));
  }
  eq(k,3516);
  for(let i=1;i<=18;i++)add('wait outside',i===1?4:5,r,i<=12||i%3===0);
  for(let i=0;i<12;i++)add('wait outside',per,r,i%3===0);
  const marks=timeline.filter(t=>t.sample).map(t=>t.k);
  eq(marks.slice(0,23),Array.from({length:23},(_,i)=>3405+i));
  const payload={rows,marks,after:source.payload.after,eye:source.payload.eye,handsAndFloor:true};
  eq(rows.slice(0,219),source.payload.rows.slice(0,219));
  assert(rows.slice(219).every(r=>['left','right'].every(h=>r[h].buttons.every(v=>v===0))));
  eq(timeline.length,rows.length);
  eq(rows.reduce((m,r)=>m+r.n,-hz),k);
  return {payload,timeline,tape:hash(timeline),commands:hash(rows)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {payload:{rows,marks},timeline,tape,commands}=side();
  console.log(JSON.stringify({steps:timeline.at(-1).k,packets:rows.length,tape,commands,marks,
    prefix:hash(rows.slice(0,219)),sampled:marks.length}));
}
