// R587. Reconstruct the Statue through every intervening movement
// step, including the ones between XR samples. Compare the recorded
// skinned pose to this separate instance, never to a posed photograph.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Quaternion,Vector3,Euler,Ray,Triangle} from 'three';
import {buildCreatures} from '../../src/creatures/standins.js';
import {XR} from '../../src/xr/numbers.js';
import {map,rules,hz,hash,dt} from './listener-walk.mjs';
import {gap,near} from './return-xr-trace.mjs';
import {phase} from './statue-return-check.mjs';
import {first,off,pass,play} from './hand-beam-route.mjs';

const eq=assert.deepEqual,rad=Math.PI/180,unit=v=>new Vector3(...v);
const torch=JSON.parse(readFileSync('config/showcase.json')).look.torch;
const core=m=>[m.root,m.mesh,m.bones];
const mark=r=>r.phase==='night'&&r.game.steps>=first-1;
const litSpan=p=>[32656,p.name==='away'?32790:32820];
const maxDiff=(a,b)=>Math.max(...a.map((x,i)=>Math.abs(x-b[i])));
const list=['body','neck','head','arms 0','hands 0','arms 1','hands 1','legs 0','legs 1'];
export async function run(api,p){
  const creatures=buildCreatures(map,rules),root=creatures.rigs[0].root;
  const mesh=root.getObjectByName('the Statue, one mesh'),snap=new Map();
  const capture=new Set(p.timeline.map(q=>q.k));
  let steps=0,attached=false;
  // Same session from its creation. This reader has no control over
  // input, time, simulation state, or the model in the XR browser.
  const ref=await play({...api,makeFix(cfg){
    const fix=api.makeFix(cfg);
    return {...fix,frame(opts){
      if(!attached){
        const {body,session}=cfg.game;
        eq(body.state.steps,0);attached=true;
        const next=session.step;
        session.step=()=>{
          next();const b=body.state,k=++steps;eq(b.steps,k);
          const c=session.creature(0,1);
          creatures.step([c],null,b.phase==='free'?[b.x,b.eye,b.z]:null);
          if(k<first-1||session.over)return;
          const at=session.creature(0,0);
          creatures.place([at]);root.updateMatrixWorld(true);
          const bones=mesh.skeleton.bones.map(x=>[x.name,x.matrixWorld.toArray()]);
          const m={root:root.matrixWorld.toArray(),mesh:mesh.matrixWorld.toArray(),bones};
          const val={lit:c.lit,mode:c.mode,key:hash(core(m)),feet:[at.x,at.z]};
          if(capture.has(k))val.value=m;
          snap.set(k,val);
        };
      }
      fix.frame(opts);
    }};
  }},p);
  eq([steps,attached],[ref.summary.steps,true]);
  const [start,end]=litSpan(p),hold=snap.get(start);
  const lit=[];
  for(const [k,s] of snap){
    eq(s.lit,k>=start&&k<=end,'simulated hold '+k);
    if(s.lit){eq(s.key,hold.key,'motion under the lamp '+k);lit.push(k);}
  }
  eq(lit.length,end-start+1);
  if(end+1<steps)assert(snap.get(end+1).key!==hold.key,'statue did not move again');
  return {ref,snap,hold:{steps:lit.length,start,end,key:hold.key,feet:hold.feet,after:snap.get(end+1)?.key??null}};
}

// A ray can cross a face even though NONE of its three vertices falls
// in the cone. Test each edge for an interior maximum of the cosine
// and the triangle for a direct axis hit. If the maximum is inside a
// face, the direction is parallel to the axis, or the line of sight
// also reaches the edge (a coplanar triangle). Both sides are tested.
const zero=new Vector3();
function along(a,axis){return axis.dot(a)/a.length();}
function segment(a,b,axis){
  const aa=a.lengthSq(),ab=a.dot(b)-aa,d2=a.distanceToSquared(b);
  const p=a.dot(axis),q=b.dot(axis)-p,s=p*d2-q*ab;
  if(s<=0)return -1;
  const t=(q*aa-p*ab)/s;
  if(t<=0||t>=1)return -1;
  return (p+q*t)/Math.sqrt(aa+2*t*ab+t*t*d2);
}
export function face(a,b,c,ray,result){
  if(ray.intersectTriangle(a,b,c,false,result))return 1;
  const u=ray.direction;
  return Math.min(1,Math.max(-1,along(a,u),along(b,u),along(c,u),
    segment(a,b,u),segment(b,c,u),segment(c,a,u)));
}
function surface(points,triangles,m,axis){
  const ray=new Ray(zero,axis),result=new Vector3(),tri=new Triangle();
  let nearest=Infinity,best=-1,hits=0,front=Infinity,part=null;
  const threshold=Math.cos(m.angle);
  for(const [i,j,k,joint] of triangles){
    const a=points[i],b=points[j],c=points[k];
    const d=tri.set(a,b,c).closestPointToPoint(zero,result).length();
    nearest=Math.min(nearest,d);
    const cosine=face(a,b,c,ray,result);
    if(cosine>threshold)hits++;
    if(cosine===1&&ray.intersectTriangle(a,b,c,false,result)&&result.length()<front){
      front=result.length();part=list[joint];
    }
    best=Math.max(best,cosine);
  }
  // Only safe to omit the radial clip when every point is in range.
  assert(nearest>0&&points.every(p=>p.length()<m.reach));
  return {triangles:hits,part,front:part?front:null,nearest,missBy:Math.acos(best)/rad};
}

// Compute world positions as bone * inverse bind * rest position.
// This is independent of the browser meter's mesh.getVertexPosition.
function corners(){
  const rig=buildCreatures(map,rules).rigs[0],mesh=rig.root.getObjectByName('the Statue, one mesh');
  const {skinWeight,skinIndex,position}=mesh.geometry.attributes;
  eq(mesh.skeleton.bones.map(b=>b.name),list);
  const local=Array.from({length:position.count},(_,i)=>{
    const j=skinIndex.getX(i);eq(skinWeight.getX(i),1);
    return [j,new Vector3().fromBufferAttribute(position,i).applyMatrix4(mesh.skeleton.boneInverses[j])];
  });
  eq(local.length,389);
  const ix=mesh.geometry.index.array;eq(ix.length,436*3);
  const triangles=Array.from({length:ix.length/3},(_,i)=>{
    const [a,b,c]=ix.slice(3*i,3*i+3);
    eq([local[b][0],local[c][0]],[local[a][0],local[a][0]]);
    return [a,b,c,local[a][0]];
  });
  return (m,axis,at)=>{
    const n=list.map(()=>[0,0]);
    const points=local.map(([j,v])=>{
      const a=m.bones[j][1];
      const point=new Vector3(a[0]*v.x+a[4]*v.y+a[8]*v.z+a[12],
        a[1]*v.x+a[5]*v.y+a[9]*v.z+a[13],a[2]*v.x+a[6]*v.y+a[10]*v.z+a[14]).sub(at);
      n[j][0]++;
      if(point.length()>=m.near&&point.length()<=m.reach&&point.angleTo(axis)<m.angle)n[j][1]++;
      return point;
    });
    eq(n,m.counts,'incorrect cone or mesh');
    const total=n.reduce((t,q)=>t+q[1],0),s=surface(points,triangles,m,axis);
    assert(!total||s.triangles>0);
    return {corners:total,...s};
  };
}

export function light(v,p,sim){
  const check=corners(),seen=[],held=[],readings=[],{snap,hold}=sim;
  const delta={skin:0,pos:0,axis:0,reading:0},times=litSpan(p);
  const test=(id,n,limit,k)=>{
    near(n,0,limit,k+' '+id);delta[id]=Math.max(delta[id],n);
  };
  for(const r of v.log){
    if(!mark(r)){eq(r.meter,undefined);continue;}
    const {meter:m,rig:g,head,torch:t,controls:c,game}=r,k=game.steps;
    const ref=snap.get(k);
    assert(m&&!m.error,m?.error??'no measurements '+k);
    eq([m.shown,m.pos,m.aim,m.on,m.near,m.angle,m.reach,m.bones.map(q=>q[0])],
      [true,t.pos,t.aim,t.on,.08,torch.angle,torch.reach,list],k+' meter');
    eq([game.torch,t.on,r.actors[0].lit,r.actors[0].mode],
      [k>=first&&k<off,game.torch,ref.lit,ref.mode],k+' torch');
    const [root,mesh,bones]=core(ref.value);
    for(const [a,b] of [[root,m.root],[mesh,m.mesh],...bones.map((q,i)=>[q[1],m.bones[i][1]])]){
      eq(b.length,16);test('skin',maxDiff(a,b),2e-8,k);
    }
    if(ref.lit){
      const key=hash(core(m));
      if(held.length)eq(key,held[0].key,'moving pose in headset '+k);
      held.push({k,key});
    }
    const pivot=new Euler(0,g.yaw*rad,0,'YXZ');
    const pos=unit(c.right.pos).applyEuler(pivot).add(new Vector3(g.x,g.y,g.z));
    const from=unit(t.pos),dir=unit(t.aim).sub(from);
    const aim=new Vector3(0,0,-1).applyQuaternion(new Quaternion(...c.right.rot).normalize()).applyEuler(pivot);
    test('pos',from.distanceTo(pos),1e-6,k);near(dir.length(),10,1e-8,k+' axis');
    dir.normalize();test('axis',dir.distanceTo(aim),1e-6,k);
    const geom=check(m,dir,from),h=Math.hypot(dir.x,dir.z);
    const yaw=Math.atan2(dir.x,dir.z)/rad,tilt=Math.atan2(dir.y,h)/rad;
    const here={k,lit:ref.lit,on:t.on,...geom,head:m.counts[2][1],yaw,tilt,
      gaze:[head.yaw,head.pitch],pos:t.pos,feet:m.root.slice(12,15),player:[game.x,game.z]};
    seen.push(here);
    if(k%15===0&&32655<=k&&k<=32820){
      const {input:b,recorder}=v.beats[k/15];
      test('reading',gap([b.fx,b.fy,b.fup,b.fh],[dir.x/h,dir.z/h,dir.y/h,from.y]),2e-6,k);
      eq([b.flash,b.ftall[0],b.x,b.y],[m.on,3,game.x,game.z]);
      readings.push({...here,holdsNext:recorder.lit});
    }
  }
  eq([held[0].k,held.at(-1).k],times);
  eq(held.length,seen.filter(x=>x.k>=times[0]&&x.k<=times[1]).length);
  eq(readings.filter(x=>x.holdsNext).length,hold.steps/(dt*hz));
  eq(seen.filter(x=>x.k>=32760&&x.k<=Math.min(off,v.interruption.step-1)).length,Math.min(off,v.interruption.step-1)-32760+1);
  const passAt=seen.find(x=>x.player[1]>hold.feet[1]+1e-6);
  assert(passAt&&passAt.lit&&passAt.k>pass);
  const before=seen.find(x=>x.k===passAt.k-1);
  near(before.player[1],hold.feet[1],1e-6,'level with Statue');
  const wrist=v.log.filter(r=>mark(r)&&r.game.steps>=first&&r.game.steps<off);
  const hand=wrist[0].controls.right.pos,head=wrist[0].controls.head.slice(0,3);
  for(const r of wrist)eq([r.controls.right.pos,r.controls.head.slice(0,3)],[hand,head]);
  const arm={hand,head,distance:gap(hand,head),along:before.k,across:Math.abs(before.player[0]-hold.feet[0]),
    low:Math.min(...seen.map(a=>a.nearest)),appears:seen.filter(a=>a.on&&a.part).length,
    heldOff:seen.filter(a=>a.lit&&!a.on).map(a=>a.k),
    heldClear:seen.filter(a=>a.lit&&a.on&&!a.triangles).map(a=>a.k),
    between:seen.filter(a=>a.on&&a.triangles&&!a.corners).map(a=>a.k)};
  const around=seen.filter(a=>a.k>=pass&&a.k<=off).map(a=>[a.k,a.on,a.lit,a.corners,a.triangles,a.missBy,a.part]);
  return {hold,count:seen.length,held:held.length,pose:held[0].key,delta,passAt,
    first:seen[0],last:seen.at(-1),arm,around,readings,log:hash(seen),meters:hash(v.log.map(x=>x.meter))};
}

// The catch uses a SEPARATE beam from the head. The hand continues to
// be drawn but no longer controls the direction. Test on both sides of
// the yaw wrap, including the case of a pursuer coming from behind.
export function catchLight(v){
  const {i,clock}=v.interruption,rows=v.log.slice(i,i+4),proof=[];
  const face=rows[0].catch.aim.yaw;
  eq(rows.map(r=>r.clock-clock),[0,50,85,120]);
  for(const r of rows){
    const {caught:c,catch:hit,fit:{body:b},torch:t}=r;
    const k=hit.steps,q=phase(k),a=hit.aim;
    eq([c.k,c.beam,t.on,c.black,hit.shown,hit.who],[q.k,q.beam,q.beam,q.black,true,0]);
    if(q.black){eq([a,r.veil.dark],[null,1]);continue;}
    const u=Math.min(1,k/(hz*rules.stage.catch.turn)),d=b.look*rad-face;
    near(a.pitch,r.game.pitch*rad*(r.game.pitch>0?q.k*q.k:u),1e-7,'catch tilt');
    near(a.yaw,face+u*Math.atan2(Math.sin(d),Math.cos(d)),1e-7,'catch yaw');
    eq(a.head,hit.head);
    const origin=new Vector3(b.hx,b.eye,b.hz),head=unit(hit.head);
    const lamp=unit(XR.catch.light).applyEuler(new Euler(a.pitch,a.yaw,0,'YXZ')).add(origin);
    near(lamp.distanceTo(unit(t.pos)),0,1e-7,'catch origin');
    const target=head.clone().sub(lamp).normalize().multiplyScalar(10).add(lamp);
    near(target.distanceTo(unit(t.aim)),0,1e-7,'catch target');
    const relative=head.sub(origin).applyEuler(new Euler(-a.pitch,-a.yaw,0,'ZXY'));
    if(q.k===1)near(-relative.z,rules.stage.catch.reach,.013,'head at full reach');
    proof.push({k,from:t.pos,relative:relative.toArray(),distance:relative.length(),q});
  }
  return proof;
}
