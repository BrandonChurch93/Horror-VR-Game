// R591. The guard can stop the Statue by aiming away from the head
// camera. Neither a geometric projection nor a positive rules test is
// evidence of contrast in either lens. Use the original RGB triplets.
import assert from 'node:assert/strict';
import {hash} from './listener-walk.mjs';
import {score,unpack} from './van-xr-pixels.mjs';
import {both,inventory,headBox} from './statue-return-pixels.mjs';
import {eye as n} from './locker-dash-route.mjs';

const eq=assert.deepEqual;
eq(n,640);

export function sample(s,r,frames){
  const {label,step,clock,subject,parts,head,clearance}=s;
  const {phase,game,veil,rig,torch,lines}=r,age=r.catch?.steps??null;
  const compare=phase==='night'||(phase==='caught'&&!r.caught.black);
  eq([subject,step,clock,s.frames.map(f=>f.mask),frames.length],
     [0,game.steps,r.clock,compare?[false,true,false]:[false],compare?3:1],label);
  for(const [i,f] of s.frames.entries()){
    eq([f.frame,f.head,f.rig,f.torch,f.veil,f.hide,f.edge,f.words,f.catch,f.draws.omit],
      [r.count+i+1,r.head,rig,torch,veil,r.hide,r.edge,lines,r.catch,false],label+' drift');
    assert(f.draws.canvas>0);
  }
  const black=frames[0].every(x=>!x);
  eq(black,veil.dark===1,label+' actual black');
  const a={label,phase,body:game.phase,step,t:r.t,age,fade:veil.dark,black,lit:r.actors[0].lit,
    torch:torch.on,words:lines,rgb:s.frames[0].image.rgb};
  if(!compare){
    eq([parts,head,clearance],[undefined,undefined,undefined]);
    assert(black||phase==='dawn'||phase==='title');return a;
  }
  eq([game.tablet,r.actors[0].id,parts,head.length,clearance.length],[false,'statue',11,2,2]);
  const grade=score(...frames,n,head,r.rays);
  const eyes=both(i=>{
    const h=headBox(head[i]),m=grade[i],g=m.grid,c=clearance[i];
    eq(h.count,m.projected);eq(g.clears,g.changed>=12&&g.meanDifference>=16);
    assert(m.headStrong<=m.inside&&m.inside<=h.count&&m.headStrong<=m.strong);
    eq([c.near,c.lines,c.parts,c.joints],[.05,144,8,
      {meshes:1,triangles:436,corners:389,inside:'skin',shapes:8}]);
    const signal=m.headStrong>0&&g.clears;
    const type=!h.count?'outside':!m.inside?'no head change':!m.headStrong?'weak':
      !g.clears?'low contrast':'signal';
    if(black)eq([m.changed,m.inside,m.strong,signal],[0,0,0,false]);
    return {...h,changed:m.inside,strong:m.headStrong,body:m.strong,pixels:m.changed,
      cells:g.changed,mean:g.meanDifference,type,signal,clipped:h.edges.some(Boolean),
      inside:c.inside,cut:c.cut,cutPart:c.cutPart,nearest:c.nearest,part:c.part,rgb:m.rgb};
  });
  return {...a,eyes,without:s.frames[1].image.rgb,whole:eyes.every(e=>e.signal&&!e.clipped)};
}

export function separate(v,list){
  eq(list.length,v.shots.length);let prior=-1;
  for(const [i,m] of list.entries()){
    const s=v.shots[i],r=v.log[s.index];
    eq([s.label,r.phase,r.game.phase,s.step,s.frames[0].image.rgb,r.catch?.steps??null],
      [m.label,m.phase,m.body,m.step,m.rgb,m.age]);
    assert(s.index>prior);prior=s.index;
    if(!m.eyes){eq(s.frames.length,1);continue;}
    eq([m.eyes.length,m.rgb,m.without],[2,s.frames[2].image.rgb,s.frames[1].image.rgb]);
    for(const e of m.eyes)eq(e.signal,e.strong>0&&e.cells>=12&&e.mean>=16);
    eq(m.whole,m.eyes.every(e=>e.signal&&!e.clipped));
  }
  const before=list.filter(m=>m.phase==='night'),during=before.filter(m=>m.body==='entering');
  const after=list.filter(m=>m.phase==='caught'&&!m.black),loss=v.mode==='take';
  eq(during.map(m=>m.step),loss?[34516,34532,34544]:[]);
  eq(after.map(m=>m.age),loss?[2,6,18,36,50,72]:[]);
  const pair=m=>m.eyes.every(e=>e.signal);
  return {night:before.length,lunge:after.length,preContact:before.filter(pair).map(m=>m.step),
    complete:before.filter(m=>m.whole).map(m=>m.step),
    single:before.filter(m=>!pair(m)&&m.eyes.some(e=>e.signal)).map(m=>m.step),
    exposed:before.filter(m=>m.eyes.some(e=>e.count)).map(m=>m.step),
    bodyOnly:before.filter(m=>m.eyes.some(e=>e.body)&&!m.eyes.some(e=>e.strong)).map(m=>m.step),
    held:before.filter(m=>m.lit).map(m=>m.step),entryBlack:during.filter(m=>m.black).map(m=>m.step),
    catchSignals:after.filter(pair).map(m=>m.age),wholeCatch:after.filter(m=>m.whole).map(m=>m.age),
    black:list.filter(m=>m.black).map(m=>m.label),ungraded:list.filter(m=>!m.eyes).map(m=>m.label)};
}

export async function pixels({dir,v,part}){
  const files=inventory(dir,v),list=[];
  for(const s of v.shots)list.push(sample(s,v.log[s.index],await unpack(s,part,n)));
  return {files,...separate(v,list),digest:hash(list),list};
}
