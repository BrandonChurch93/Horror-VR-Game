// R588. Compare both unmodified eyes with a held exclusion of just
// the Statue. A projection alone is not evidence of a readable head.
// Keep contact, the catch flash and the report OUT of player vision.
import assert from 'node:assert/strict';
import {inventory,measurements,headBox} from './statue-return-pixels.mjs';
import {Euler,Matrix4,Vector3} from 'three';
import {buildCreatures} from '../../src/creatures/standins.js';
import {hash,map,rules} from './listener-walk.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {eye as n,plans} from './turn-run-route.mjs';
const eq=assert.deepEqual;
eq(n,640);

// The grid can miss a clipped sliver. Project the whole ellipsoid,
// not just the rays that happen to hit it. For the unit ball ||u||<=1
// the screen coordinate (x + A.u)/(d + D.u) reaches its two extremes
// where (x - q*d)^2 = ||A - q*D||^2. Pixel edges are 0 and n.
export function outline(view){
  const m=view.elements,axis=i=>new Vector3(m[i],m[i+4],m[i+8]);
  const D=axis(2).negate(),d=-m[14],den=d*d-D.lengthSq();
  assert(d>0&&den>0,'head crosses the eye plane');
  const limits=(i,sign)=>{
    const a=axis(i).multiplyScalar(sign),x=sign*m[12+i];
    const mid=(x*d-a.dot(D))/den;
    const reach=Math.sqrt(mid*mid-(x*x-a.lengthSq())/den);
    assert(reach>0);
    return [(1+mid-reach)*n/2,(1+mid+reach)*n/2];
  };
  const [l,r]=limits(0,1),[t,b]=limits(1,-1);
  return [l,t,n-r,n-b];
}

// Measure the entire turn, even between full RGB readbacks. Aim the
// individual eye, not the simulation's body or the culling camera.
// This only asks whether the head falls inside the lens; it cannot
// tell us that the player saw a face through intervening objects.
export function turnProjection(v){
  const rig=buildCreatures(map,rules).rigs[0];
  const shape=rig.shapes.find(s=>s.on===rig.head);
  eq(shape.at,[0,0,0]);assert(shape.ball.every(x=>x>0));
  const rad=Math.PI/180,native=new Map(v.shots.filter(s=>s.label.startsWith('step-')).map(s=>[s.step,s]));
  const rows=[],tightest=[0,1].map(()=>Array(4).fill(null));
  for(const r of v.log){
    const k=r.game.steps;
    if(k<32726||k>32845)continue;
    const h=r.head,a=r.meter.bones[2];
    eq([k,r.phase,r.views,r.game.pace,a[0]],[32726+rows.length,'night',2,'run','head']);
    const world=new Matrix4().fromArray(a[1]).scale(new Vector3(...shape.ball));
    const inv=world.clone().invert();
    const turn=new Euler(h.pitch*rad,h.yaw*rad,h.roll*rad,'YXZ');
    const eyes=[0,1].map(e=>{
      const position=new Vector3((e-.5)*h.eyesApart,0,0).applyEuler(turn).add(h);
      const frame=new Matrix4().makeRotationFromEuler(turn).setPosition(position).invert();
      const margins=outline(frame.multiply(world));
      for(const [j,pixels] of margins.entries()){
        const last=tightest[e][j];
        if(!last||pixels<last.pixels)tightest[e][j]={pixels,k};
      }
      const origin=position.clone().applyMatrix4(inv),d=new Vector3(),radius=origin.lengthSq()-1;
      assert(radius>0,'eye inside head');
      // In this square emulator lens the half-field is 45 degrees.
      // Check against the observed grid and the full-resolution mask
      // rather than assuming this projection on a physical headset.
      const count=(size,expected)=>{
        let total=0,edge=false;
        for(let y=0;y<size;y++)for(let x=0;x<size;x++){
          d.set((2*x+1)/size-1,1-(2*y+1)/size,-1).applyEuler(turn)
            .add(position).applyMatrix4(inv).sub(origin);
          const b=d.dot(origin),hit=b<0&&b*b>=radius*d.lengthSq();
          if(expected&&+hit!==expected[y*size+x])assert.fail('outline '+k+' '+e+' '+x+' '+y);
          if(!hit)continue;
          total++;
          if(!x||!y||x===size-1||y===size-1)edge=true;
        }
        return [total,edge];
      };
      const [area,edge]=count(64);eq(area,r.rays[e],'64 x 64 head '+k+' '+e);
      if(native.has(k)){
        const mask=new Uint8Array(n*n);
        for(const [i,len] of native.get(k).head[e])mask.fill(1,i,i+len);
        count(n,mask);
        const [l,t,r,b]=headBox(native.get(k).head[e]).box;
        for(const [i,pixels] of [l+.5,t+.5,n-r-.5,n-b-.5].entries()){
          const gap=pixels-margins[i];
          assert(gap>=-1e-6&&gap<1.5,'edge disagrees with recorded mask '+k+' '+e);
        }
      }
      return [area,edge,margins];
    });
    rows.push({k,eyes,full:native.has(k)});
  }
  eq(rows.length,120);
  const lengths=[0,1].map(e=>{
    const spans=[];
    for(const {k,eyes} of rows){
      const state=!eyes[e][0]?'absent':eyes[e][1]?'edge':'inside';
      if(spans.at(-1)?.[0]===state)spans.at(-1)[2]=k;else spans.push([state,k,k]);
    }
    return spans;
  });
  return {digest:hash(rows),count:rows.length,lengths,tightest,full:rows.filter(r=>r.full).map(r=>r.k),
    both:rows.filter(r=>r.eyes.every(a=>a[0])).length,pass:rows.find(r=>r.k===32783).eyes};
}

function space(s,m){
  eq(s.clearance.length,2);
  for(const [e,x] of s.clearance.entries()){
    eq([x.inside,x.cut,x.cutPart,x.lines,x.parts,s.parts],[[],0,null,144,8,11],s.label+' eye '+e);
    eq(x.joints,{meshes:1,triangles:436,corners:389,inside:'skin',shapes:8});
    assert(x.near>0&&x.nearest>x.near);
    if(x.nearest<m.closest){m.closest=x.nearest;m.at=[s.label,e,x.part];}
    m.lines+=x.lines;
  }
  m.groups++;
}


// Never discard a failure in one eye or silently count a cropped head
// as whole. Keep ordinary and held frame hashes in the same record.
export async function pixels({dir,v,part,plan}){
  const files=inventory(dir,v),list=[],clearance={closest:Infinity,at:null,lines:0,groups:0};
  for(const s of v.shots){
    const r=v.log[s.index],imgs=await unpack(s,part,n);
    assert(!/^(dim|relit)-/.test(s.label));
    const obs=measurements(s,r,imgs);
    if(obs.eyes){
      space(s,clearance);
      const [a,b,c]=s.frames;
      assert(imgs[0].equals(imgs[2]));
      eq(a.image.rgb,c.image.rgb);
      eq([!!a.mask,!!b.mask,!!c.mask],[false,true,false]);
      eq([r.game.tablet,r.veil.dark],[false,0]);
      // The flashlight has a shadow map. Offscreen draws with it on
      // are not evidence of a tablet update. Read the actual feed
      // counter and check the draw deltas for the one skinned mesh.
      for(const f of s.frames)eq(f.feed,r.recorder.feed,s.label+' stationary feed');
      eq(a.draws,c.draws,s.label+' restored draws');
      const hidden=a.draws.canvas-b.draws.canvas,shadow=a.draws.other-b.draws.other;
      assert(hidden===0||hidden===2,s.label+' stereo draw delta');
      if(r.torch.on){
        assert(a.draws.other>0&&(shadow===0||shadow===1),s.label+' shadow pass');
      }else eq([a.draws.other,b.draws.other],[0,0],s.label+' dark pass');
      obs.without=b.image.rgb;
      obs.whole=obs.eyes.every(e=>e.signal&&!e.clipped);
    }
    list.push(obs);
  }
  eq(list.map(s=>s.label),[...plan.payload.marks.map(k=>'step-'+k),
    'interrupted','end-50','end-85','end-240']);
  eq(list.slice(-4).map(s=>[s.phase,s.k,s.black]),
    [['caught',0,false],['caught',50,false],['caught',85,true],['title',null,false]]);
  const play=list.filter(s=>s.phase==='night');
  eq(play.at(-1).step+1,v.interruption.step);
  eq(play.map(s=>s.beam),plan.payload.marks.map(k=>k<plans[plan.name]));
  eq(clearance.groups,play.length+2);
  const steps=fn=>play.filter(fn).map(s=>s.step);
  const signal=steps(s=>s.eyes.every(e=>e.signal)),whole=steps(s=>s.whole);
  const one=steps(s=>s.eyes.filter(e=>e.signal).length===1);
  const none=steps(s=>!s.eyes.some(e=>e.signal));
  eq([...signal,...one,...none].sort((a,b)=>a-b),plan.payload.marks);
  const turn=turnProjection(v);
  return {files,signal,whole,one,none,clearance,list,turn,sha:hash({list,clearance,turn})};
}
