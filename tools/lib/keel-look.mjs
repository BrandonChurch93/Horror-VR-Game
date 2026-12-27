// R775. Turn away from the falling lock and look down to find it.
// Exercise the head sensor only, not an alternate scripted camera.
// node tools/lib/keel-look.mjs left escape
// node tools/lib/keel-look.mjs right dark
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {Euler,Matrix4,Quaternion,Vector3} from 'three';
import {hash} from './listener-walk.mjs';
import {lock} from './redial-metal.mjs';
import {box,span} from './shackle-contact.mjs';
import {open,playOne} from './keel-room.mjs';
import {pair} from './keel-check.mjs';
const eq=assert.deepStrictEqual,rad=Math.PI/180;
const yawOf=side=>side==='left'?62:-62;
// Recorder times, independent of where any part or creature ends up.
// Watch the release, look aside, follow the tiles, then look ahead.
const ramp=(t,a,b)=>{
  const u=Math.min(1,Math.max(0,(t-a)/(b-a)));
  return u*u*(3-2*u);
};
function swivel(k,hand){
  return [yawOf(hand)*(ramp(k,36,95)-ramp(k,112,165)),
    -12*(ramp(k,112,165)-ramp(k,180,207))];
}
const vector=(x,y,z)=>new Vector3(x,y,z);
function wrap(f,hand){
  let base,origin,current,mid,anchor,reached=-1;
  const motion=[],steps=[];
  const device=camera=>{
    const s=f.device(camera);
    return {...s,sample(row){
      if(reached<0||reached>=span)return s.sample(row);
      const k=reached+1,head=row.head;
      eq(head,base);eq(row.n,1);
      const [yaw,dip]=swivel(k,hand);
      const next=new Quaternion().setFromEuler(new Euler(dip*rad,yaw*rad,0,'YXZ')).multiply(origin);
      const sent=[...head.slice(0,3),...next.toArray()];
      current=next;
      motion.push([k,head,sent,yaw,dip]);
      // The sampled device sees this pose. The base tape is immutable.
      s.sample({...row,head:sent});
    }};
  };
  const look=({phase,elapsed:k,cameras,scene,row})=>{
    if(phase!=='dawn'||k>span)return;
    eq(k,++reached);
    const [l,r]=cameras.map(c=>c.matrixWorld.clone());
    const pos=m=>vector().setFromMatrixPosition(m);
    const centre=pos(l).lerp(pos(r),.5);
    if(!k){
      base=row.head.slice();current=origin=new Quaternion().fromArray(base,3);
      mid=centre;
      anchor=new Quaternion().setFromRotationMatrix(l).multiply(origin.clone().invert());
    }
    const desired=anchor.clone().multiply(current);
    const bin=scene.getObjectByName('night things: boxes'),w=new Matrix4();
    bin.getMatrixAt(lock,w);w.premultiply(bin.matrixWorld);
    const corners=box(w).points,tests=[];
    for(const [i,m] of [l,r].entries()){
      const q=new Quaternion().setFromRotationMatrix(m).normalize();
      const err=q.angleTo(desired.clone().normalize());
      const p=vector((i-.5)*.063,0,0).applyQuaternion(desired).add(mid);
      const distance=p.distanceTo(pos(m));
      assert(err<2e-6&&distance<2e-6,'lens '+i+' at '+k+' '+err+' '+distance);
      const vp=cameras[i].projectionMatrix.clone().multiply(m.clone().invert());
      const clip=corners.map(v=>v.clone().applyMatrix4(vp));
      // A footprint test in the lens, not evidence of lighting or contrast.
      const inside=clip.filter(v=>v.toArray().every(x=>Math.abs(x)<1)).length;
      const side=clip.every(v=>v.x>1)?1:clip.every(v=>v.x< -1)?-1:0;
      tests.push([inside,side,err,distance]);
    }
    steps.push([k,...tests]);
  };
  const finish=()=>{
    eq(reached,span);eq(motion.length,span);eq(steps.length,span+1);
    const all=steps.flatMap(row=>row.slice(1));
    const max=j=>Math.max(...all.map(t=>t[j]));
    const marks=[0,63,95,105,112,147,165,180,207,210].map(k=>[k,...swivel(k,hand),...steps[k].slice(1).map(t=>t.slice(0,2))]);
    const sides=new Set();
    for(const k of [95,105,112])for(const [n,side] of steps[k].slice(1)){
      eq(n,0);assert(side);sides.add(side);
    }
    eq(sides.size,1);
    for(const k of [0,165,180,207,210])for(const [n,side] of steps[k].slice(1))eq([n,side],[8,0]);
    return {motion:hash(motion),eyes:all.length,worstRadians:max(2),worstMetres:max(3),marks};
  };
  return {f:{...f,device},look,finish};
}
async function sample(which,hand,key){
  const lab=await open(which),g=wrap(lab.f,hand);
  const result=await playOne({...lab,f:g.f},hand,key,g.look);
  return {result,test:g.finish()};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...args]=process.argv.slice(2);
  if(op==='sample')process.stdout.write(JSON.stringify(await sample(...args)));
  else{
    assert(['left','right'].includes(op)&&args.length===1&&['escape','dark'].includes(args[0]));
    const [a,b]=['installed','supported'].map(which=>JSON.parse(execFileSync(process.execPath,
      [fileURLToPath(import.meta.url),'sample',which,op,...args])));
    const r=pair(a.result,b.result,op,args[0]);
    eq(a.test,b.test);
    console.log('Gaze',op,args[0],JSON.stringify({test:a.test,pair:r}));
  }
}
