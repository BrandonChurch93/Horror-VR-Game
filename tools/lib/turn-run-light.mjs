// R588. There are three different tests here: the model is stationary,
// the wrist light reaches the skin, and the rule ray hits. During a
// turn the rig draws its interpolated pose, while the rules test the
// completed body step. Compare the two rays at their proper times.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Quaternion,Vector3,Euler,Ray,Triangle} from 'three';
import {buildCreatures} from '../../src/creatures/standins.js';
import {XR} from '../../src/xr/numbers.js';
import {map,rules,hz,hash,dt,per} from './listener-walk.mjs';
import {gap,near} from './return-xr-trace.mjs';
import {face} from './hand-beam-light.mjs';
import {first,plans,play} from './turn-run-route.mjs';

const eq=assert.deepEqual,rad=Math.PI/180,unit=v=>new Vector3(...v);
const torch=JSON.parse(readFileSync('config/showcase.json')).look.torch;
const core=m=>[m.root,m.mesh,m.bones];
const mark=r=>r.phase==='night'&&r.game.steps>=first-1;
const litSpan=p=>[32656,Math.ceil(plans[p.name]/per)*per];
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

// Count all faces reached, not just vertices. Use the tested R587
// angular maximum over the interior and edges of each triangle.
const zero=new Vector3();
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
  const delta={skin:0,pos:0,axis:0,reading:0,yaw:0},times=litSpan(p),off=plans[p.name];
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
    const body=r.fit.body,offset=body.look-g.yaw;
    const lag=Math.atan2(Math.sin(offset*rad),Math.cos(offset*rad))/rad;
    const expected=-r.wish.turn*XR.turn.smooth/hz;
    test('yaw',Math.abs(lag-expected),1e-6,k);
    const now=dir.clone().applyAxisAngle(new Vector3(0,1,0),lag*rad);
    const live=r.intent.beam,aimed=unit(live.dir).normalize();
    test('axis',now.distanceTo(aimed),1e-6,k);
    // The controller position is applied after the rig turns but before
    // the next step of translation. Do not add the 4 m/s stride twice.
    const base=unit(c.right.pos).applyEuler(new Euler(0,body.look*rad,0,'YXZ'));
    base.add(new Vector3(g.x,g.y,g.z));
    test('pos',base.distanceTo(unit(live.from)),1e-6,k);
    const yaw=Math.atan2(dir.x,dir.z)/rad,tilt=Math.atan2(dir.y,h)/rad;
    const here={k,lit:ref.lit,on:t.on,...geom,head:m.counts[2][1],yaw,tilt,lag,
      gaze:[head.yaw,head.pitch],pos:t.pos,feet:m.root.slice(12,15),player:[game.x,game.z]};
    seen.push(here);
    if(k%per===0&&32655<=k&&k<=times[1]){
      const {input:b,recorder}=v.beats[k/per];
      test('reading',gap([b.fx,b.fy,b.fup,b.fh],[now.x/h,now.z/h,now.y/h,from.y]),2e-6,k);
      eq([b.flash,b.ftall[0],b.x,b.y],[m.on,3,game.x,game.z]);
      readings.push({...here,holdsNext:recorder.lit});
    }
  }
  eq(held[0].k,times[0]);assert(held.at(-1).k<=times[1]);
  eq(held.length,seen.filter(x=>x.k>=times[0]&&x.k<=times[1]).length);
  eq(readings.filter(x=>x.holdsNext).length,hold.steps/(dt*hz));
  const turning=seen.filter(x=>x.k>32725&&x.k<=32845);
  eq(turning.map(s=>s.k),Array.from({length:120},(_,j)=>j+32726));
  near(turning.reduce((n,s)=>n+s.lag,0),-180,1e-6,'half turn');
  eq(readings.map(s=>s.k),Array.from({length:hold.steps/per+1},(_,i)=>32655+i*per));
  const passAt=seen.find(x=>x.player[1]>hold.feet[1]+1e-6);
  assert(passAt&&passAt.lit&&passAt.k===32783);
  const before=seen.find(x=>x.k===passAt.k-1);
  assert(before.player[1]<=hold.feet[1]&&passAt.player[1]>hold.feet[1]);
  const wrist=v.log.filter(r=>mark(r)&&r.game.steps>=first&&r.game.steps<off);
  const hand=wrist[0].controls.right.pos,head=wrist[0].controls.head.slice(0,3);
  for(const r of wrist)eq([r.controls.right.pos,r.controls.head.slice(0,3)],[hand,head]);
  const arm={hand,head,distance:gap(hand,head),along:before.k,across:Math.abs(before.player[0]-hold.feet[0]),
    low:Math.min(...seen.map(a=>a.nearest)),appears:seen.filter(a=>a.on&&a.part).length,
    heldOff:seen.filter(a=>a.lit&&!a.on).map(a=>a.k),
    heldClear:seen.filter(a=>a.lit&&a.on&&!a.triangles).map(a=>a.k),
    between:seen.filter(a=>a.on&&a.triangles&&!a.corners).map(a=>a.k)};
  const around=seen.filter(a=>p.payload.marks.includes(a.k));
  eq(around.map(a=>a.k),p.payload.marks);
  return {hold,count:seen.length,held:held.length,pose:held[0].key,delta,passAt,
    first:seen[0],last:seen.at(-1),arm,around,readings,log:hash(seen),meters:hash(v.log.map(x=>x.meter))};
}
