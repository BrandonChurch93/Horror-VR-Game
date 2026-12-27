// R775. Measure actual instanced matrices after the simulated renderer
// receives them. The reference uses explicit axes, not the game's poses.
import assert from 'node:assert/strict';
import {Color} from 'three';
import {hash,sha} from './listener-walk.mjs';
import {links,lock,transform} from './redial-metal.mjs';
import {cx,cz,V,M,box,phase,boxTest,epsilon,mm,begin,stop,span,contactPlane} from './shackle-contact.mjs';

const eq=assert.deepStrictEqual,round=v=>+v.toFixed(6);
const unit=new Set(Array.from({length:8},(_,i)=>[1,2,4].map(k=>i&k?.5:-.5).join(',')));
// A second derivation on a millimetre grid. At full rollout the original
// outside of the lock is 45 mm from its centre, that of a link 35 mm.
export function expected(k,f){
  const i=k-links[0],pad=k===lock;
  assert(links[i]===k&&f>=0&&f<=1);
  const a=f*Math.PI/2,s=Math.sin(a),c=Math.cos(a),r=!pad&&i%2?.6:0;
  const u=Math.cos(r),v=Math.sin(r);
  const x=pad?0:170*(i-4),y=pad?-300:-164.75*Math.cos(Math.PI*(i-4)/8),z=pad?-10:0;
  const w=160,h=pad?200:70,d=pad?90:70;
  const out=[
    u*w,c*v*w,s*v*w,0,-v*h,c*u*h,s*u*h,0,0,-s*d,c*d,0,
    cx*1000+x,1150*(1-f)+35*f+c*y-s*z,cz*1000-55.25-180*f+s*y+c*z,1000
  ];
  return M().fromArray(out.map(t=>Math.fround(t/1000)));
}
function read(scene,f,trial){
  const hook=scene.getObjectByName('front door chain'),pieces=scene.getObjectByName('night things: boxes');
  const y=1.15-(trial?1.115:1.1)*f,a=(trial?Math.PI/2:1.3)*f;
  eq([hook.children.length,hook.userData.at,hook.position.x,hook.position.z],[0,[cx,cz],cx,cz]);
  assert(Math.abs(hook.position.y-y)<1e-12&&Math.abs(hook.rotation.x-a)<1e-12);
  eq([pieces.isInstancedMesh,pieces.visible,pieces.material.visible,pieces.material.depthWrite],[true,true,true,true]);
  pieces.traverseAncestors(o=>assert(o.visible));
  const p=pieces.geometry.attributes.position;
  eq(new Set(Array.from({length:p.count},(_,j)=>V().fromBufferAttribute(p,j).toArray().join(','))),unit);
  const colour=new Color();
  return links.map(i=>{
    const m=M(),ref=trial?expected(i,f):transform(i,f);
    assert(i<pieces.count);pieces.getMatrixAt(i,m);m.premultiply(pieces.matrixWorld);
    assert(m.elements.every((v,j)=>Math.abs(v-ref.elements[j])<epsilon),'matrix '+i+' at '+f);
    pieces.getColorAt(i,colour);eq(colour.getHexString(),i===lock?'b08d3c':'9a9aa0');
    return m;
  });
}
// Replaces only the old height expectation of the sealed QA reader B.
// The original reader and its negative control remain executable as is.
export function readTrial(scene,age,won){
  const f=phase(age,won);
  return [age,round(f),...read(scene,f,true).map(w=>round(w.elements[13]))];
}
const range=(lo,hi)=>Array.from({length:hi-lo+1},(_,j)=>lo+j);
export function contacts(trial,doors,win,catching,see){
  let env,first,old,rest,reset=0,last=0;
  const tested=[],changes=[],phases={},timing=[],lows=[],walls=[],pairs=[];
  function sample(c){
    const {scene,phase:ph,elapsed:age,serial,game}=c;
    const b=game.things.boxes.all;
    const start=links[0]*16,end=(lock+1)*16;
    const data=b.instanceMatrix.array.subarray(start,end);
    assert(data.length===160&&data.every(Number.isFinite));
    const values=Buffer.from(data.buffer,data.byteOffset,data.byteLength);
    const active=ph==='dawn'&&win,f=phase(age,active);
    phases[ph]=(phases[ph]??0)+1;
    if(!first){
      eq(f,0);first=Buffer.from(values);
      env={floor:contactPlane(scene),doors};
    }
    if(!f){
      assert(first.equals(values),'assembly moved in '+ph+' at '+age);
      if(serial===2)reset++;
    }
    if(ph==='dawn'){
      eq(game.nights[0].win,win);timing.push([age,f]);
      if(f===1){
        if(!rest)rest=Buffer.from(values);
        assert(rest.equals(values),'movement after landing');
      }
    }
    const moving=ph==='dawn'&&f>last;
    if(!tested.length||moving||ph==='dawn'&&[0,begin,stop+1,180,span].includes(age)||serial===2){
      const matrices=read(scene,f,trial),r=boxTest(matrices,env,true);
      eq(matrices.length,10);
      if(trial){
        eq([r.doors.hit,r.floor.hit,r.pairs.hit],[[],[],[]],'penetration at '+age);
        assert(r.doors.min>.24&&r.pairs.min>.24,'insufficient spacing at '+age);
        eq(r.touch,f===1?links:[]);
        for(const [i,m] of matrices.entries()){
          const points=box(m).points;
          eq(points.filter(v=>Math.abs(v.y)<=epsilon).length,f===1?4:0);
          if(moving)for(const [j,v] of points.entries())assert(v.y<old[i][j].y,'stalled corner '+age);
        }
      }
      if(moving){
        assert(!first.equals(values));changes.push(age);
        for(const [i,w] of matrices.entries()){
          const prior=old[i].reduce((sum,p)=>sum+p.y,0)/8;
          assert(w.elements[13]<prior,'link did not descend: '+links[i]+' at '+age);
        }
      }
      old=matrices.map(m=>box(m).points);
      const h=hash(matrices.map(m=>m.elements));
      tested.push([serial,ph,age,f,h,r.digest]);
      if(ph==='dawn')lows.push([age,r.floor.min,mm(r.lock.g),r.worstLink,r.touch.length,r.lock.under,r.lock.on]);
      if(ph==='dawn'&&age===180)see?.(c,matrices,env,f,r);
      walls.push([r.doors.min,r.doors.at,r.doors.hit.length]);
      pairs.push([r.pairs.min,r.pairs.at,r.pairs.hit.length]);
    }
    if(ph==='dawn')last=f;
  }
  function finish(){
    eq(!!phases.caught,catching);eq(!!phases.dawn,!catching);
    assert(reset>0);eq(!!rest,win);
    eq(changes,win?range(begin+1,stop):[]);
    if(!catching)eq(timing.slice(0,span+1).map(a=>a[0]),range(0,span));
    const worst=list=>list.reduce((a,b)=>a[0]<b[0]?a:b);
    const air=lows.find(a=>a[0]===stop-1),land=lows.find(a=>a[0]===180);
    if(!trial){
      eq(walls[0][2],18);eq(pairs[0].slice(1),['331:336',1]);
      if(win)eq(land[2],-100.3596);
    }
    if(win&&trial){assert(air[1]>0);eq(land.slice(-3),[10,0,4]);}
    return {tested:tested.length,checks:hash(tested),phases,reset,changes:changes.length,
      first:sha(first),rest:rest?sha(rest):null,floor:env.floor.seal,timing:hash(timing),
      wall:worst(walls),pair:worst(pairs),air,land,firstBelow:lows.find(a=>a[1]<-mm(epsilon))?.[0]??null};
  }
  return {sample,finish};
}
