// R743. Browser-safe, reversible A/B adapter for one private game instance.
// No shader patches, alternate rule loop, wall clock, renderer or input hooks.
// The normal site does not import this file. Mount before the first draw.
import * as T from 'three';
import {makeChain} from './shackle-object.mjs';

const installed=new WeakSet();
const expect=(v,why)=>{if(!v)throw new Error('Front door trial: '+why);};
const near=(x,y)=>Number.isFinite(x)&&Math.abs(x-y)<2e-6;
function vector(a,n,check){
  if(!Array.isArray(a)||a.length!==n)return false;
  // every() alone skips holes. Never turn one into a NaN position or
  // silently coerce it to vertex zero in an index buffer.
  for(let i=0;i<n;i++)if(!check(a[i]))return false;
  return true;
}

// Fail closed if an unrelated object ever occupies one of these slots.
// Do not assume every night group ends with a chain of ten instances.
function checkTail(things,box,data){
  const {x,z}=things.doors,marker=things.group.getObjectByName('front door chain');
  expect(box.isInstancedMesh&&box.parent===things.group&&box.name==='night things: boxes'&&
    box.visible&&box.material.visible&&!box.frustumCulled,'shared mesh');
  expect(marker?.parent===things.group&&!marker.children.length&&
    marker.position.equals(new T.Vector3(x,1.15,z))&&marker.quaternion.equals(new T.Quaternion())&&
    marker.scale.equals(new T.Vector3(1,1,1))&&!things.group.getObjectByName('Front doors • trial'),'marker');
  expect(box.count===337&&box.count===box.instanceMatrix.count&&
    box.count===box.instanceColor.count&&box.count===box.geometry.attributes.glow?.count,'layout');
  expect(vector(data.origin,3,Number.isFinite)&&vector(data.door,3,Number.isFinite)&&
    data.origin[0]===x&&data.origin[1]===1.15&&near(data.origin[2],z-.09)&&
    data.door[0]===x&&data.door[1]===1.15&&near(data.door[2],z-.028)&&data.withdraw===12&&
    near(data.travel,.18)&&data.stroke===141/142&&near(data.seat,.057/Math.SQRT2+.016),'fixture');
  // Do not suppress even one old instance for a partial recipe. Validate
  // all three buffers before creating GPU resources or changing the draw.
  for(const [part,points,faces] of [['metal',2069,3873],['plates',164,192],['pins',100,128]]){
    const g=data[part];
    expect(vector(g?.xyz,points*3,Number.isFinite)&&
      vector(g?.col,points*3,n=>Number.isFinite(n)&&n>=0&&n<=1)&&
      vector(g?.ix,faces*3,i=>Number.isInteger(i)&&i>=0&&i<points),'invalid '+part);
  }
  const first=box.count-10,m=new T.Matrix4(),c=new T.Color();
  for(let j=0;j<10;j++){
    const i=j+first,lock=j===9;
    box.getMatrixAt(i,m);box.getColorAt(i,c);
    const want=new T.Matrix4().makeRotationZ(lock?0:(j%2)*.6)
      .setPosition(x+(lock?0:(j-4)*.17),1.15-(lock?.3:Math.sin(j/8*Math.PI)*.18),z)
      .scale(new T.Vector3(.16,lock?.2:.07,lock?.09:.07));
    expect(m.elements.every((a,h)=>near(a,want.elements[h]))&&
      c.getHex()===(lock?0xb08d3c:0x9a9aa0)&&
      near(box.geometry.attributes.glow.getX(i),lock?.15:.12),'slot '+i);
  }
  return first;
}

export function mountChain(game,data){
  const {things,live,BODY_HZ:hz}=game,{group,boxes:{all:box},show}=things;
  const total=box.count,span=live.stage.dawn.doors*hz;
  expect(!installed.has(things),'already attached');
  expect(game.phase==='title'&&!game.session,'mount at the opening title');
  expect(hz===60&&data.begin===.3*span&&data.end===.7*span,'timing');
  const first=checkTail(things,box,data);
  const rig=makeChain(data);
  let active=true,last=0,released=false;

  function dispose(){
    if(!active)return;
    active=false;
    if(things.show===draw)things.show=show;
    box.count=total;
    installed.delete(things);
    rig.dispose();
  }
  function draw(session,t,drop=0,...args){
    // Run hang() too. The ten matrices keep following the original game
    // below the draw limit. An interrupted test can restore them in place
    // at any moment, even if hang() skips its next equal-valued update.
    try{
      const result=show.call(this,session,t,drop,...args);
      if(!active)return result;
      expect(box.count===first&&rig.group.parent===group,'mount lost');
      const won=game.phase==='dawn'&&session.night.result?.win===true;
      // In dawn, game.frame passes night.t + seconds since the verdict
      // to things.show before any tablet pass. At the title the previous
      // report is still present. Never infer a win just from that report.
      const step=won?(t-session.night.t)*hz:0,k=Math.round(step);
      const progress=won?T.MathUtils.clamp((k-data.begin)/(data.end-data.begin),0,1):0;
      expect(k>=0&&near(step,k)&&near(progress,drop),'clock and falling marker disagree');
      const age=Math.min(data.end,Math.max(data.begin-data.withdraw,k));
      if(won!==released||(won&&age!==last)){
        rig.pose(won?age:0,won);
        last=age;released=won;
      }
      return result;
    }catch(error){
      dispose();
      throw error;
    }
  }
  installed.add(things);
  try{
    group.add(rig.group);box.count=first;things.show=draw;
  }catch(error){dispose();throw error;}
  return {rig,first,total,dispose};
}
