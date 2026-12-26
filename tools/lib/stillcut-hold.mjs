// R735. Follow the head from contact to the last step before black.
// node tools/lib/stillcut-hold.mjs
// No rendered pixels or edits to the scene. The exclusions below apply
// only to the projected triangles in a separate depth calculation.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Color,Matrix4,Vector3} from 'three';
import {hash} from './listener-walk.mjs';
import {modules} from './regrip-room.mjs';
import {collect} from './filament-depth.mjs';
import {distances} from './parallax-depth.mjs';
import {candidate} from './stillcut-source.mjs';
import {pair} from './stillcut-play.mjs';
import {frame,reportAt} from './stillcut-depth.mjs';

const eq=assert.deepStrictEqual;
const earlier=new Map([
  [24030,'0940a70bbd213ee3969bcf66a27fb92fb318b8395a0e28c7964934b2859340ea'],
  [24060,'99d9a6cdbe655e17fbaba5167c037029f2c9aec7a5856490827ed4bffac7fb00']
]);
const rounded=v=>v.toArray().map(x=>+x.toFixed(5));
const name='night things: boxes',post=name+'#129';

// Identify the instance by the entire assembly and the game's H6
// coordinates. Its identifier alone does not tell us what it is.
function marker({scene,game,state}){
  const h=game.body.hides[state.game.hidden];
  eq([h.code,h.posture,h.x,h.z,h.ex,h.ez],['H6','stand',49.2,.55,49.2,1.45]);
  const z=(h.z+h.ez)/2,parts=[],m=scene.getObjectByName(name);
  const wanted=[[h.x-.4,.95,z],[h.x+.4,.95,z],[h.x,1.9,z]];
  const dx=new Matrix4(),col=new Color();
  for(let i=0;i<m.count;i++){
    m.getMatrixAt(i,dx);dx.premultiply(m.matrixWorld);
    if(!dx.determinant())continue;
    const centre=rounded(new Vector3().setFromMatrixPosition(dx));
    const j=wanted.findIndex(v=>v.every((x,k)=>Math.abs(x-centre[k])<1e-5));
    if(j<0)continue;
    const size=rounded(new Vector3().setFromMatrixScale(dx));
    m.getColorAt(i,col);
    eq([size,col.getHexString(),m.geometry.attributes.glow.getX(i)],
      [j===2?[.86,.06,.06]:[.06,1.9,.06],'2f5a3a',.25]);
    assert(!parts[j]);parts[j]={id:name+'#'+i,centre,size};
  }
  eq(parts.filter(Boolean).length,3);
  assert(parts.slice(0,2).some(p=>p.id===post));
  return parts;
}

// A nearer object can conceal a *second* obstruction. Count only the
// head samples that would actually reach an eye, leaving the stalk,
// jaw, hands and all other props present. No extrapolation from rays.
function layers(ctx,parts,eyes){
  const {rig,scene,cameras}=ctx;
  const bulb=rig.stalk.children.find(o=>o.isMesh&&o.material.isMeshBasicMaterial);
  const {figure,glass,room}=collect({rig,scene,bulb});
  const frameNames=parts.map(p=>p.id);
  eq(room.filter(t=>frameNames.includes(t.name)).length,36);
  const omit=[[],frameNames,['plate'],['plate','cabinet'],[...frameNames,'plate','cabinet']];
  return cameras.map((c,index)=>{
    const view=c.matrixWorld.toArray(),proj=c.projectionMatrix.toArray().map(Math.fround);
    const lens={view,proj},actor=distances(lens,[...figure,...glass]);
    eq(hash(lens),eyes[index].lens);
    const counts=omit.map(skip=>{
      const sceneDepth=distances(lens,room.filter(t=>!skip.includes(t.name))).depth;
      let n=0;
      for(let i=0;i<sceneDepth.length;i++)
        if(actor.depth[i]>sceneDepth[i]&&actor.names[actor.owner[i]]==='head')n++;
      return n;
    });
    const [live,noFrame,noPlate,noSteel,neither]=counts;
    eq(live,eyes[index].head);
    assert(live<=noFrame&&noFrame<=neither&&live<=noPlate&&noPlate<=noSteel&&noSteel<=neither);
    return counts;
  });
}
function spans(rows,fn){
  const out=[];
  for(const row of rows.filter(fn)){
    if(out.at(-1)?.[1]===row.age-1)out.at(-1)[1]++;
    else out.push([row.age,row.age]);
  }
  return out;
}
export async function follow(lib,trial,k,profile='level'){
  assert(earlier.has(k));
  const rows=[],tests=[];
  let frameParts,black;
  const r=await pair(lib,trial.lib,[k,profile],new Map(),(ctx,old)=>{
    const {age,state:s}=ctx;
    if(age>=85){
      eq([old.dark,s.veil.dark,ctx.game.caught().black],[1,1,true]);
      black??=age;return;
    }
    eq([age,old.age,old.target,s.veil.dark],[rows.length,age,true,s.veil.cut]);
    const eyes=frame(ctx).map(p=>p.data);
    rows.push({age,old:old.dark,trial:s.veil.dark,eyes});
    if(k===24060&&age>=8&&age<=14){
      const parts=marker(ctx);
      frameParts??=parts;eq(parts,frameParts);
      tests.push([age,...layers(ctx,parts,eyes)]);
    }
  });
  eq([rows.length,black],[85,85]);
  const compact=reportAt(k,r,rows.filter(q=>q.age<=22||q.age===82||q.age===84));
  if(profile==='level')eq(hash(compact),earlier.get(k));
  const report=reportAt(k,r,rows);
  const {first,clear,gains}=report;
  const eyes=[0,1].map(i=>Object.fromEntries(['projected','front','head','bulb'].map(key=>
    [key,spans(rows,q=>q.eyes[i][key]>0)])));
  if(profile==='level'){
    // These ranges are for the two specific tapes only. A sample of
    // the head is not the whole figure, and the bulb is independent.
    if(k===24030){
      eq([first,clear,gains],[[24,24],[24,24],[]]);
      for(const e of eyes)eq(e,{projected:[[9,84]],front:[[23,84]],head:[[24,84]],bulb:[]});
    }else{
      eq([first,clear,gains],[[8,8],[18,8],[8,14,15,16,17]]);
      for(const e of eyes)eq(e.head,[[8,8],[14,84]]);
      eq(tests.map(v=>v[0]),[8,9,10,11,12,13,14]);
      for(const [age,...sides] of tests)for(const [i,counts] of sides.entries()){
        const [live,noFrame,noPlate,noSteel,neither]=counts;
        eq([live,noSteel],[noFrame,neither]);
        assert(rows[age].eyes[i].bulb>0&&noSteel>0);
        if(age>=9&&age<=13)eq([live,noPlate>0],[0,age===13]);
      }
    }
  }
  const mark=new Set([8,9,10,11,12,13,14,22,82,84]);
  for(const age of first)if(age!==null){mark.add(age-1);mark.add(age);}
  const boundary=rows.filter(r=>mark.has(r.age)).map(r=>
    [r.age,...r.eyes.map(e=>[e.head,e.bulb,e.owners])]);
  const rays=rows.reduce((n,q)=>n+q.eyes.reduce((m,e)=>m+e.rays.length,0),0);
  return {k,profile,first,clear,gains,black,eyes,boundary,tests,frameParts,rays,
    frames:rows.length,session:hash(r),sparse:hash(compact),dense:hash(report)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [k,profile,...extra]=process.argv.slice(2);eq(extra,[]);
  const lib=await modules(),trial=await candidate(lib);
  for(const step of k?[Number(k)]:earlier.keys()){
    const result=await follow(lib,trial,step,profile);
    console.log('Hold',hash(result),JSON.stringify(result));
  }
}
