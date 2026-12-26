// R721. The delayed runs from R720, not a spawn at the case.
// The only new movement is after the quiet arrival. The two hands
// use the same physical hinge, grip offsets and arc as portico-route.
import assert from 'node:assert/strict';
import {Vector3,Quaternion,Euler} from 'three';
import {hash,hz,per,map} from './listener-walk.mjs';
import {aisle,first,after,linger} from './catchplate-exit.mjs';
import {gripOffset} from './tree-xr-route.mjs';
import {repair} from './egress-case.mjs';

const eq=assert.deepStrictEqual,up=new Vector3(0,1,0),east=-Math.PI/2;
const job=map.jobs.find(j=>j.code==='J7'),f=x=>Math.fround(x)||0;
const mix=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u);
const rotate=(v,a)=>new Vector3(...v).applyAxisAngle(up,a).toArray();
const pin={
  run:'f51759a425b71da69eb492c81d5a01e6b36eb7651410d0cbf679b0098b376fa0',
  sneak:'7d5e23a7225d2b3bae3670f651e296f4ccef4ed4c3b1e95ddcb4383040971904'
};
export const approachEnd=37709,alarm=31695,contact=35461;
eq([job.x,job.y,job.secs,job.loud,hz,per,first,after,linger],[58.5,23.2,3,false,60,15,764,32252,2700]);
export function route(mode){
  assert(Object.hasOwn(pin,mode));
  const p=aisle(mode,linger),{rows,timeline,labels}=p,limit=rows.length;
  eq([p.commands,hash(rows),timeline[first-1].k,p.labels.lingerH6],[pin[mode],pin[mode],after,after+linger]);
  if(mode==='run')return {...p,mode};
  const base=rows.at(-1),samples=[];
  let k=p.last;
  eq([k,limit,timeline.at(-1).k,base.left.rot],[approachEnd,881,k,[0,0,0,1]]);
  const mark=()=>samples.push(k);
  function send(n,name,row){
    assert(Number.isInteger(n)&&n>0&&n<=hz);
    const label='J7-'+name;
    k+=n;labels[label]=k;
    timeline.push({i:rows.length,k,label});rows.push({...row,n});
  }
  // After turning east from the Staff exit the unwrapped rig is at
  // -5π/2. Use the equivalent -π/2 here for both grip transforms.
  const rig=east,face=(y,pitch)=>new Quaternion().setFromEuler(new Euler(pitch,y-rig,0,'YXZ'));
  const hands=(yaw,left)=>rotate(left?[-.19,1.12,-.23]:[.215,1.32,-.27],yaw);
  function packet({yaw,pitch,left=hands(yaw,true),q=face(yaw,pitch),grab=false,tablet=false,light=false}){
    const r=structuredClone(base);
    r.head.splice(3,4,...face(yaw,pitch).toArray().map(f));
    for(const [side,hand,rot] of [['left',left,q],['right',hands(yaw,false),face(yaw,pitch*.64)]]){
      const c=r[side];c.rot=rot.toArray().map(f);
      const delta=new Vector3(...gripOffset(side)).applyQuaternion(new Quaternion(...c.rot));
      c.pos=new Vector3(...hand).applyAxisAngle(up,-rig).sub(delta).toArray().map(f);
    }
    r.left.buttons[1]=+grab;r.left.buttons[4]=+tablet;r.right.buttons[0]=+light;
    return r;
  }
  send(1,'light',packet({yaw:east,pitch:-.42,light:true}));
  send(2*per,'at-case',packet({yaw:east,pitch:-.42}));mark();
  const caseAt=repair({k,east,rig,face,packet,send,mark,mix,hands,here:[job.x,job.y]});
  eq(hash(rows.slice(0,limit)),pin.sneak);
  return {...p,mode,last:k,commands:hash(rows),samples,caseAt};
}
