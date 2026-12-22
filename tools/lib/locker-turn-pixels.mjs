// R592. Same instant, two eyes, unmodified / Statue omitted / restored.
// Projection, changed torso, changed head, usable contrast and clipping
// are different measurements. Never mark a hidden head as readable.
import assert from 'node:assert/strict';
import {hash} from './listener-walk.mjs';
import {score,unpack} from './van-xr-pixels.mjs';
import {headBox,inventory} from './statue-return-pixels.mjs';
import {sample} from './locker-pair-pixels.mjs';
import {eye as n} from './locker-dash-route.mjs';
import {driver} from './van-xr-live.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual;
eq(n,640);
// The earlier winning observer predates the close-range mesh probe.
// Do not manufacture a clearance or an additional observation for it.
function winning(s,r,images){
  const {phase,game,veil}=r,compare=phase==='night';
  eq([s.step,s.clock,s.frames.map(f=>f.mask),images.length],
    [game.steps,r.clock,compare?[false,true,false]:[false],compare?3:1],s.label);
  for(const [i,f] of s.frames.entries()){
    eq([f.frame,f.head,f.rig,f.torch,f.veil,f.hide,f.edge,f.words,f.catch,f.draws.omit],
      [r.count+1+i,r.head,r.rig,r.torch,veil,r.hide,r.edge,r.lines,null,false],s.label+' drift');
    assert(f.draws.canvas>0);
    if(compare)eq([f.feed,f.draws.other],[r.recorder.feed,0]);
  }
  const black=images[0].every(v=>!v);
  eq(black,veil.dark===1,s.label+' black');
  const a={label:s.label,phase,body:game.phase,step:s.step,t:r.t,age:null,fade:veil.dark,black,
    lit:r.actors[0].lit,torch:r.torch.on,words:r.lines,rgb:s.frames[0].image.rgb};
  if(!compare){
    eq([s.head,s.parts],[undefined,undefined]);assert(phase==='dawn'||phase==='title');return a;
  }
  eq([game.tablet,r.actors[0].id,s.parts,s.head.length],[false,'statue',11,2]);
  const eyes=score(...images,n,s.head,r.rays).map((m,i)=>{
    const h=headBox(s.head[i]),g=m.grid;
    eq(h.count,m.projected);eq(g.clears,g.changed>=12&&g.meanDifference>=16);
    assert(m.headStrong<=m.inside&&m.inside<=h.count&&m.headStrong<=m.strong);
    const signal=m.headStrong>0&&g.clears;
    const type=!h.count?'outside':!m.inside?'no head change':!m.headStrong?'weak':
      !g.clears?'low contrast':'signal';
    return {...h,changed:m.inside,strong:m.headStrong,body:m.strong,pixels:m.changed,
      cells:g.changed,mean:g.meanDifference,type,signal,clipped:h.edges.some(Boolean),rgb:m.rgb};
  });
  return {...a,eyes,whole:eyes.every(e=>e.signal&&!e.clipped),without:s.frames[1].image.rgb};
}

// A completely dark exposure can be the requested transition or a fault.
// Also count nonzero pixels near the eye centre, not just the exit text.
function slit(frame){
  return [0,1].map(e=>{
    let maximum=0,nonzero=0,total=0;
    for(let y=300;y<340;y++)for(let x=240;x<400;x++){
      const i=3*((2*y+e)*n+x),channel=Math.max(frame[i],frame[i+1],frame[i+2]);
      maximum=Math.max(maximum,channel);nonzero+=Number(channel!==0);total++;
    }
    return {total,nonzero,maximum};
  });
}
// Only the centred, level H22 views in these tapes. IWER's two square
// 90-degree lenses have the same projection but different origins. Trace
// each ray to the fixed front plane in the shelter's own coordinates.
// The middle may look through the slat when the whole head is behind wood.
function opening(v,r,s){
  const {head:h,hide:w}=r,rad=Math.PI/180;
  eq([v.eye,v.iwer,w.i,w.side,w.byBand,h.pitch,h.roll],[n,driver,21,null,true,0,0]);
  const near=(a,b)=>assert(Math.abs(a-b)<1e-6,'centred H22 geometry');
  const far=XR.hide.far,look=w.look*rad;
  near(h.x,w.place[0]);near(h.y,w.place[1]);near(h.z,w.place[2]);
  near(h.x-w.at[0],far*Math.sin(look));near(h.y,w.at[1]);near(h.z-w.at[2],far*Math.cos(look));
  near(w.left+w.right,w.wide);near(w.over+w.under,w.tall);
  const angle=h.yaw*rad-look,S=Math.sin(angle),C=Math.cos(angle);
  const eyes=s.head.map((runs,e)=>{
    const a=(e-.5)*h.eyesApart;
    function ray(u,v){
      const front=C+u*S;
      if(front<=0)return 2;
      const t=(far-S*a)/front,x=C*a+t*(C*u-S),y=t*v;
      const h=x<0?'left':'right',k=y<0?'under':'over';
      const dx=Math.abs(x)-w[h],dy=Math.abs(y)-w[k];
      return dx>=w.soft[h]||dy>=w.soft[k]?2:dx>0||dy>0?1:0;
    }
    const head=[0,0,0]; // clear opening, transition, opaque shell
    for(const [p,len] of runs)for(let i=p;i<p+len;i++){
      const u=(2*(i%n)+1)/n-1,v=1-(2*Math.floor(i/n)+1)/n;
      head[ray(u,v)]++;
    }
    return {centre:ray(0,0),head};
  });
  return {step:s.step,turn:Math.round(Math.abs(Math.atan2(S,C))/rad),eyes};
}
export function group(v,list){
  eq(list.length,v.shots.length);
  const night=[],lunge=[],black=[],hidden=[],entering=[],full=[],both=[],one=[],bodyOnly=[],head=[],partial=[],cut=[],side=[];
  const sight=[];
  let last=-1;
  for(const [i,a] of list.entries()){
    const s=v.shots[i],r=v.log[s.index];
    assert(s.index>last);last=s.index;
    eq([a.phase,a.body,a.age,a.label,a.step,a.rgb,a.black,a.fade],
      [r.phase,r.game.phase,r.catch?.steps??null,s.label,s.step,s.frames[0].image.rgb,r.veil.dark===1,r.veil.dark]);
    if(a.black)black.push(a.label);
    if(!a.eyes){eq(s.frames.length,1);continue;}
    eq([s.frames.length,a.eyes.length,a.rgb,a.without],[3,2,s.frames[2].image.rgb,s.frames[1].image.rgb]);
    const yes=a.eyes.map(e=>{
      eq(e.signal,e.strong>0&&e.cells>=12&&e.mean>=16,a.label+' signal');
      eq(e.clipped,e.edges.some(Boolean));
      if(a.black)eq([e.pixels,e.strong,e.signal],[0,0,false]);return e.signal;
    });
    eq(a.whole,a.eyes.every(e=>e.signal&&!e.clipped));
    if(a.phase==='caught'){
      lunge.push(a.age);
      if(yes.every(Boolean))head.push(a.age);
      if(a.eyes.some(e=>e.clipped))partial.push(a.age);
      // A projected boundary touching the side of an eye is not a
      // camera/skin intersection. An empty list means no penetration.
      for(const e of a.eyes)assert(Array.isArray(e.inside)&&Number.isInteger(e.cut)&&e.cut>=0);
      if(a.eyes.some(e=>e.cut>0||e.inside.length>0))cut.push(a.age);
      continue;
    }
    eq(a.phase,'night');night.push(a.step);
    if(yes.every(Boolean))both.push(a.step);else if(yes.some(Boolean))one.push(a.step);
    if(a.whole)full.push(a.step);
    if(a.eyes.some(e=>e.body)&&a.eyes.every(e=>!e.strong))bodyOnly.push(a.step);
    if(a.body==='entering'){eq(a.black,true);entering.push(a.step);}
    if(a.body==='hidden'){
      const first=v.mode==='take'&&a.step===34591;
      eq([r.player.hidden,r.hide.on,a.torch,r.game.torch,a.black],['H22',true,first,first,false],a.label+' in cover');
      if(v.mode==='take')eq(a.lit,false,a.label+' no longer held');
      const view=opening(v,r,s);
      sight.push(view);
      for(const [i,e] of view.eyes.entries()){
        eq(e.head.reduce((x,y)=>x+y,0),a.eyes[i].count);
        const m=a.centre[i];
        if(e.centre===0)assert(m.maximum>0&&m.nonzero>0,a.label+' dark centre');
        else eq([e.centre,m.maximum,m.nonzero],[2,0,0],a.label+' unexpected light at wall');
      }
      if(view.eyes.every(e=>e.centre===2))side.push([a.step,view.turn]);
      hidden.push(a.step);
    }
  }
  const take=v.mode==='take';
  eq(entering,take?[34516,34532,34544,34548,34561,34576,34588]:[36961,36991,37032]);
  eq(lunge,take?[1,6,18,36,50,72]:[]);
  eq(cut,[],'skin at an eye or triangle across the near clip');
  eq(hidden[0],take?34591:37055);
  if(take)eq(hidden,[34591,34592,34607]);
  eq(side,take?[]:[[41131,80]]);
  if(!take)eq(sight.filter(s=>s.turn).map(s=>[s.step,s.turn,...s.eyes.map(e=>[e.centre,...e.head])]),
    [[41101,40,[0,0,0,217],[0,0,0,221]],[41131,80,[2,0,0,85],[2,0,0,87]]]);
  return {night:night.length,lunge:lunge.length,entering,hidden,side,sight,black,both,one,full,bodyOnly,head,partial,cut};
}

export async function pixels({dir,v,part}){
  eq(v.reuse,undefined);
  const files=inventory(dir,{...v,reuse:[]}),list=[];
  for(const s of v.shots){
    const r=v.log[s.index],b=await unpack(s,part,n);
    const a=(v.mode==='take'?sample:winning)(s,r,b);
    a.centre=slit(b[0]);list.push(a);
  }
  return {files,...group(v,list),digest:hash(list),list};
}
