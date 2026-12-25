// R665: exercise the creature directly as well as in the four real controller runs.
// Synthetic fixtures, not new routes or recordings. Use the worse, flat underside
// across the whole lip. A part's axis-aligned envelope may overstate its reach.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Vector3,Matrix4} from 'three';
import {buildCreatures} from '../../src/creatures/standins.js';
import {BODY_HZ} from '../../src/core/time.js';

const read=f=>JSON.parse(readFileSync(f)),eq=assert.deepStrictEqual;
const map=read('data/map.json'),rules=read('config/rules.json'),C=rules.stage.catch;
const roof=map.furn.find(f=>f.id==='tomb_roof'),mid=[(roof.x0+roof.x1)/2,(roof.y0+roof.y1)/2];
const actor=(x,z,vx=0,vz=0,mode='chase')=>({x,z,vx,vz,mode,awake:true,lit:false,up:0});
const location=(c,j=0)=>[actor(c.x-c.vx*j/BODY_HZ,c.z-c.vz*j/BODY_HZ)];
const matrix=r=>[r.root,...r.shapes.map(p=>p.on)].flatMap(o=>o.matrixWorld.toArray());
const error=(a,b)=>Math.max(...a.map((x,i)=>Math.abs(x-b[i])));
const round=x=>+x.toFixed(6);
const v=new Vector3(),local=new Vector3(),inv=new Matrix4();
// Project a point in the head's own frame onto the ellipsoid along its
// surface normal. The multiplier bracketed below is monotone outside.
function headGap(q,radii){
  const w=q.toArray(),a=radii.map(x=>x*x);
  const implicit=t=>w.reduce((sum,x,j)=>sum+a[j]*x*x/(t+a[j])**2,0);
  if(implicit(0)<=1)return 0;
  let lo=0,hi=1;
  while(implicit(hi)>1)hi*=2;
  for(let i=0;i<40;i++){
    const mid=(lo+hi)/2;
    if(implicit(mid)>1)lo=mid;else hi=mid;
  }
  return Math.hypot(...w.map((x,i)=>x*lo/(lo+a[i])));
}
function inspect(r,stat,at,eye){
  r.root.updateMatrixWorld(true);
  stat.poses++;
  for(const {name,at:offset,on,box,ball} of r.shapes){
    const m=on.matrixWorld,el=m.elements;
    v.fromArray(offset).applyMatrix4(m);
    const half=box?box.map(x=>x*.5):ball;
    const projected=j=>{
      const x=el[j]*half[0],y=el[j+4]*half[1],z=el[j+8]*half[2];
      return box?Math.abs(x)+Math.abs(y)+Math.abs(z):Math.hypot(x,y,z);
    };
    const x=projected(0),z=projected(2);
    if(v.x+x>=roof.x0&&v.x-x<=roof.x1&&v.z+z>=roof.y0&&v.z-z<=roof.y1){
      const gap=roof.h-(v.y+projected(1));
      if(gap<stat.space){stat.space=gap;stat.closest=[name,...at];}
    }
    if(!eye)continue;
    // A sphere at the largest radius encloses the head but overstates
    // its depth at full reach. Use the ellipsoid and the actual boxes.
    inv.copy(m).invert();
    for(const side of [-.032,0,.032]){
      const p=new Vector3(eye[0]+side,eye[1],eye[2]);
      let d;
      if(box){
        local.copy(p).applyMatrix4(inv);
        for(let i=0;i<3;i++)local.setComponent(i,Math.max(offset[i]-half[i],
          Math.min(offset[i]+half[i],local.getComponent(i))));
        d=p.distanceTo(local.applyMatrix4(m));
      }else{
        assert(offset.every(x=>x===0));
        d=headGap(local.copy(p).applyMatrix4(inv),ball)*m.getMaxScaleOnAxis();
      }
      if(d<stat.eye){stat.eye=d;stat.near=[name,...at,side];}
    }
  }
}
const empty=()=>({poses:0,space:Infinity,eye:Infinity});
const show=(label,t)=>console.log(label,JSON.stringify({...t,space:round(t.space),eye:round(t.eye)}));
function walk(make){
  const a=make(map,rules),b=make({...map,furn:map.furn.filter(f=>f!==roof)},rules);
  const r=a.rigs[0],other=b.rigs[0],speed=rules.statue.chase;
  const stats={...empty(),before:0,after:0,folded:0,arms:0,worstStep:0};
  for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[.6,.8],[-.6,-.8],[.6,-.8],[-.6,.8]]){
    for(const mode of ['patrol','chase'])for(const far of [.78,3]){
      for(const crew of [a,b]){crew.reset();crew.face(0,dx,dz);}
      let found=false,clear=false,last;
      const dir=mode==='patrol'?rules.statue.patrol:speed;
      for(let i=-Math.ceil(7*BODY_HZ/dir);i<=Math.ceil(7*BODY_HZ/dir);i++){
        const d=i*dir/BODY_HZ,c=actor(mid[0]+d*dx,mid[1]+d*dz,dx*dir,dz*dir,mode);
        const eye=[c.x+far*dx,1.62,c.z+far*dz];
        for(const crew of [a,b]){crew.step([c],null,eye);crew.place([c]);crew.rigs[0].root.updateMatrixWorld(true);}
        if(last!==undefined)stats.worstStep=Math.max(stats.worstStep,Math.abs(r.body.rotation.x-last));
        last=r.body.rotation.x;
        eq(r.root.matrixWorld.toArray(),other.root.matrixWorld.toArray());
        eq(r.legs.map(l=>l.matrixWorld.toArray()),other.legs.map(l=>l.matrixWorld.toArray()));
        assert(r.shapes.every(s=>s.on.scale.toArray().every(x=>x===1)));
        if(!a.contactPose()?.body){
          eq(matrix(r),matrix(other));
          if(found){clear=true;stats.after++;}else stats.before++;
        }else{
          assert(!clear);found=true;stats.folded++;
          if(!i){
            if(far===3)assert(r.body.rotation.x<-1&&r.neck.rotation.x>.5);
            else assert(r.body.rotation.x<-.65&&r.body.rotation.x>-.8&&r.neck.rotation.x<-.35);
            for(const arm of r.arms){
              assert(arm.rotation.x+r.body.rotation.x>0);stats.arms++;
            }
          }
        }
        for(const between of [1,.75,.5,.25,0]){
          a.place(location(c,between));inspect(r,stats,[dx,dz,mode,far,i,between]);
        }
      }
      assert(found&&clear);
    }
  }
  show('Walk',stats);assert(stats.space>0&&stats.worstStep<.1);
}
function turns(make){
  const a=make(map,rules),r=a.rigs[0],stats={...empty(),holds:0,release:0,turn:0};
  const speed=rules.statue.chase;
  for(const [x,z] of [[mid[0],mid[1]],[roof.x0-1,mid[1]],[roof.x0-.25,roof.y0-.25],
    [roof.x1+1,roof.y1],[mid[0],roof.y1+.6],[mid[0],roof.y0-1.7]]){
    a.reset();a.face(0,0,-1);
    let old;
    for(let n=0;n<=256;n++){
      const t=n*.098,c=actor(x,z,speed*Math.sin(t),-speed*Math.cos(t));
      a.step([c],null,[x-.42,1.62,z-.2]);a.place([c]);inspect(r,stats,[x,z,n]);
      if(n)stats.turn=Math.max(stats.turn,Math.abs(r.body.rotation.x-old));
      old=r.body.rotation.x;
    }
    const stop=actor(x,z,0,0,'search');
    for(let j=0;j<90;j++){a.step([stop]);a.place([stop]);inspect(r,stats,[x,z,'still',j]);}
    const frozen=matrix(r);
    for(let j=0;j<90;j++){
      a.step([{...stop,lit:true}],null,[x-.25,1,z]);a.place([stop]);inspect(r,stats,[x,z,'beam',j]);
      eq(matrix(r),frozen);stats.holds++;
    }
    a.step([stop]);a.place([stop]);inspect(r,stats,[x,z,'release']);
    assert(error(frozen,matrix(r))>1e-8);stats.release++;
  }
  show('Turn',stats);assert(stats.space>0);
}
function catches(make){
  const a=make(map,rules),r=a.rigs[0],stats={...empty(),flicker:0,open:0,reset:0,initial:0};
  const start=actor(mid[0],mid[1],0,-rules.statue.chase);
  const plinth={...start,x:map.creatures[0].wake.x,z:map.creatures[0].wake.y,awake:false};
  const home=()=>{a.reset();a.place([plinth]);r.root.updateMatrixWorld(true);eq(a.contactPose(),null);return matrix(r);};
  const ref=home();
  for(const h of [rules.hand.crouch,rules.hand.eye,1.7])for(const far of [.4,.7,1,1.25,1.5]){
    for(const weave of [C.weaveHeadset,C.weave])for(const warm of [1,37,173]){
      a.reset();a.face(0,0,-1);
      const eye=[start.x,h,start.z-far],from=[start.x,start.z];
      for(let n=0;n<warm;n++)a.step([start],null,eye);
      a.place([start]);r.root.updateMatrixWorld(true);
      const pose=a.contactPose(),initial=matrix(r);assert(pose);
      const draw=(k,lit)=>{
        // A dark body tick may intervene, or the renderer may draw twice.
        a.step([{...start,lit,vz:0}]);a.place([start]);
        a.lunge(0,from,eye,0,k,C.face*C.gutter*k,lit,weave,1,pose);
        inspect(r,stats,[h,far,weave,warm,k],eye);
      };
      draw(0,true);const gap=error(matrix(r),initial);
      stats.initial=Math.max(stats.initial,gap);assert(gap<1e-8);stats.open++;
      for(let n=1;n<=160;n++){
        const k=n/160;draw(k,false);
        if(n%(160/C.flickers)===0){
          const held=matrix(r);draw(k,true);eq(held,matrix(r));stats.flicker++;
        }
      }
      eq(home(),ref);stats.reset++;
    }
  }
  show('Catch',stats);assert(stats.space>0&&stats.eye>=.05);
}
export function stress(make=buildCreatures){
  for(const [q,d] of [[[0,0,.45],.30],[[0,.6,0],.4],[[.1,0,0],0]]){
    assert(Math.abs(headGap(new Vector3(...q),[.13,.2,.15])-d)<1e-8);
  }
  walk(make);turns(make);catches(make);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)stress();
