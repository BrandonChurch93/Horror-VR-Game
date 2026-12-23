// R610. Input only, appended to the walk of trolley-third.mjs
// onward(await repaired(),{pace:'walk'}) (1074 packets, last step
// 32079, standing at the J6 panel facing west). The open left hand
// goes to the four reset keys 1, 5, 9, Enter in turn, as in
// tree-xr-armour.mjs: hover 22 mm off the rest face, 5 mm in, 10 mm in,
// hold to four rule ticks, lift. The key places are read from
// data/props.json and the body pose is the replayed one, not the map
// stand. Sticks, buttons and head stay as the walk left them.
// node tools/lib/trolley-keys-check.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {hz,per,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {finger} from './trolley-return.mjs';
import {repaired,onward} from './trolley-third.mjs';
const f=x=>Math.fround(x)||0,eq=assert.deepStrictEqual;
export const from=32079,tape='ff054932bdf7dd7261f06068737798d27a05fb0c79583c8cfa2cb06b8e423a5d',code='J6';
export const names=['1','5','9','enter'].map(s=>'reset_key_'+s);
// Checked on import of tree-xr-armour.mjs using each GLB: the unpressed face is 0.032 in front of the placed origin, facing east.
export const front=.032;
const props=JSON.parse(read('data/props.json'));
export const faces=names.map(k=>{const q=props[k].place.find(o=>o.code===code);eq(q.rot,90);return [q.x+front,q.y,q.z];});
// MEASURED on the two-prop replay of the walk: [x, z, yaw] of the body at step 32079.
export const stand=[0.9068947090943108,23.540123024924394,14.12455105904088];

export async function walked(){return onward(await repaired(),{pace:'walk'});}

export function keyed(base,{pose=stand,hover=-.022,short=.005,depth=.010,ticks=4,after=120}={}){
  const last=base.rows.at(-1),[x,z,yaw]=pose;
  eq([base.commands,hash(base.rows),base.rows.length,base.timeline.at(-1).k,base.timeline.at(-1).label,last.left.rot,last.left.buttons,last.left.axes],
    [tape,tape,1074,from,'thirdEnd',[0,0,0,1],[0,0,0,0,0,0,0],[null,null,0,0]]);
  assert(depth>=XR.fix.in&&depth<=XR.fix.through&&short<XR.fix.in&&hover<0);
  const rows=[...base.rows],timeline=[...base.timeline],labels={...base.labels},rest=last.left.pos;let k=from;
  // rig space: forward is -z and right is +x
  const fw=[-Math.sin(yaw),-Math.cos(yaw)],rt=[Math.cos(yaw),-Math.sin(yaw)];
  const at=([wx,wy,wz])=>[(wx-x)*rt[0]+(wz-z)*rt[1],wy,-((wx-x)*fw[0]+(wz-z)*fw[1])];
  const point=(i,d)=>at([faces[i][0]-d,faces[i][1],faces[i][2]]).map((v,j)=>f(v-finger[j]));
  const mix=(a,b,t)=>a.map((v,i)=>f(v+t*(b[i]-v)));
  const send=(n,label,pos=rest)=>{
    assert(Number.isSafeInteger(n)&&n>0&&n<=hz&&(!label||!Object.hasOwn(labels,label)),label);
    const q=structuredClone(last);q.n=n;q.left.pos=[...pos];k+=n;rows.push(q);timeline.push({i:rows.length-1,k,label});if(label)labels[label]=k;
  };
  let was=rest;const reach=[];
  for(let i=0;i<4;i++){
    const name=names[i],over=point(i,hover),on=point(i,depth),count=i?3:8;
    for(let j=1;j<=count;j++)send(i?3:5,j===count?'keysHover-'+name:'',mix(was,over,j/count));
    send(1,'keysShort-'+name,point(i,short));send(1,'keysTouch-'+name,on);
    for(let j=1;j<=ticks;j++)send(per-(k-1)%per,'keysHold-'+name+'-'+j,on);
    send(4,'keysLift-'+name,over);was=over;reach.push(on);
  }
  for(let j=1;j<=6;j++)send(5,j===6?'keysHandHome':'',mix(was,rest,j/6));
  for(let n=after;n>0;n-=hz)send(Math.min(n,hz),n<=hz?'keysEnd':'');
  for(const [i,q] of base.rows.entries())assert(rows[i]===q);
  return {...base,rows,timeline,labels,commands:hash(rows),base:base.commands,reach,opts:{...base.opts,until:k}};
}
