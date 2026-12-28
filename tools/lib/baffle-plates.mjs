// R788. One matched inspection camera for the reversible dryer, then
// both unmodified eye poses in a separate replay of the deployed rules.
// node tools/lib/baffle-plates.mjs labels|framing
// node tools/lib/baffle-plates.mjs write|read|delivered out/work/plates545
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {room,routes} from './baffle-room.mjs';
import {trace} from './baffle-sight.mjs';
import {fixture,replay} from './draught-check.mjs';
import {fan,fit,motor,phase} from './draught-fan.mjs';
import {pieces} from './stile-plates.mjs';
import {paint} from './scuttle-scene.mjs';
import {raster,count} from './vessel-raster.mjs';
import {assemble,bounds,expose,labels} from './alms-plates.mjs';

const eq=assert.deepStrictEqual;
export const renderer='Restrooms. A trial hand dryer under an inspection light and a separate two-eye depth study of the installed Listener stand-in. Pink marks only where the fixed stall front wins over the head. Neither is a lit game capture or a headset test.';
export const spec=[
  [1749,'Hand dryer shutters opening and spinning up under a work light',[
    ['rest','At rest   /   Before and after','Work light   ·   0 and 3.4 s',false],
    ['half','The shutters tilt open','Work light   ·   0.15 s',false],
    ['full','Fan at full speed','Work light   ·   0.30 s',false]]],
  [1750,'The stall door and the fixed wood across the Listener head in stereo depth',[
    ['pull','Left grip   /   200 mm pull','Stereo depth   ·   3298',false],
    ['clear','Pink   /   Wood over the head','Fade ends   ·   +17 steps',true],
    ['lunge','The Listener lunges through','Stereo depth   ·   +24 steps',false]]]
];
const views={face:[[39.69,1.20,36.2],[-1.05,-.14,.31],.406]};
const marks=[0,9,18,204],ids=['rest','half','full','reset'],picks=[-18,17,24];
eq([hz,motor.up*hz,motor.seconds*hz],[60,18,204]);

function shot(q,m,age){
  const {trial:t,b,scene}=q;
  eq([t.starts,t.age,b.steps],[[3180],age,3181+age]);
  const {angle,vent}=phase(age);eq(m.rotor.rotation.z,angle);
  eq(m.leaves.map(a=>a.rotation.x),Array(5).fill(vent));
  const prop=m.meshes.flatMap(a=>pieces(a,'bin'));
  const base=['metal','plaster'].flatMap(k=>pieces(scene.getObjectByName('rest_'+k),k,false));
  const triangles=prop.reduce((n,p)=>n+p.idx.length/3,0);eq(triangles,3936);
  const notes={source:'inspection light',step:b.steps,age,angle,vent,triangles,
    pose:hash(m.meshes.map(x=>x.matrixWorld.elements)),prop:hash(prop),base:hash(base)};
  return {prop,base,deck:[],glove:[],notes};
}

async function dryer({pool,stock},images,framing){
  const model=fan(),shots=[];
  const baseline=await replay(pool,'left',routes.short);
  const run=await replay(pool,'left',routes.short,q=>{
    const age=q.b.steps-3181;
    if(marks.includes(age))shots.push(shot(q,model,age));
  },q=>fit(model,stock.bounds,q));
  eq(fixture(pool),stock);assert(!model.root.parent);model.dispose();
  for(const k of ['arm','first','contact','cool','ear','outcome','steps','frames',
    'comparison','distances','inputs','body','walk','rules','final'])eq(run[k],baseline[k],k);
  eq([run.ear.bump,run.outcome.catch,run.outcome.use],[3180,null,null]);
  eq(shots.map(a=>a.notes.age),marks);
  eq(new Set(shots.map(q=>q.notes.base)).size,1);
  for(const k of ['prop','pose']){
    const r=shots.map(s=>s.notes[k]);eq(new Set(r).size,3);eq(r[0],r[3]);
  }
  const test=[],all=[];
  for(const [j,s] of shots.entries()){
    const id=ids[j],{lens,edge}=bounds(s,'face',views);
    const img=framing?null:await expose(s,'face',false,views);
    const c=img?img.notes.coverage:count(raster(lens,2560,1280,s.prop,s.base));
    const wheel=['blade','fold','boss','hub','nut'].reduce((n,k)=>n+(c.pieces[k]??0),0);
    const row={id,step:s.notes.step,edge,wheel,seen:c.seen,obstacles:c.obstacles,
      surfaces:hash(c.pieces),pixels:img&&sha(img.pixels)};
    console.log('Dryer',JSON.stringify(row));test.push(row);
    if(framing)console.log('Surfaces',id,JSON.stringify(c.pieces));
    assert(edge.x<.97&&edge.y<.97);assert(c.seen>0);
    for(const k of ['blade','vane','bead','badge','lens','fin'])assert(c.pieces[k]>0,id+' '+k);
    if(img){
      eq(img.notes.coloured,0);img.notes.edge=edge;img.notes.wheel=wheel;
      if(j<3)images.set(id,img);all.push(img.pixels);
    }
  }
  eq(test[0].surfaces,test[3].surfaces);
  assert(test[0].wheel<test[1].wheel&&test[1].wheel<test[2].wheel);
  if(!framing){
    assert(all[0].equals(all[3]));eq(new Set(test.map(s=>s.pixels)).size,3);
    const r=images.get('rest').notes;
    r.reset={...shots[3].notes,pixels:test[3].pixels};
  }
  return {reference:hash(baseline),run:hash(run),inputs:run.inputs,event:run.ear,stock:hash(stock),test};
}

// The base picture is keyed by the nearest opaque triangle. Check each
// pink mark against an independent replay of the isolated wood and head.
function tint(art,d,{mask,total}){
  const pixels=art.eyePixels(d),base=sha(pixels),n=640;
  let marked=0,painted=0;eq(mask.length,n*n);
  for(let i=0;i<mask.length;i++)if(mask[i]){
    eq(d.mask[i],Object.keys(art.palette).indexOf('other'));marked++;
    const x=i%n,y=Math.floor(i/n);
    if((x+y)%12>=4&&x&&x<n-1&&mask[i-1]&&mask[i+1]&&mask[i-n]&&mask[i+n])continue;
    pixels.set([255,103,162],i*3);painted++;
  }
  eq(marked,total);eq(painted>0,total>0);
  return {pixels,proof:{base,marked,painted,mask:d.out.mask,depth:sha(Buffer.from(d.depth.buffer)),
    counts:d.out.count,over:d.out.overHead,rays:d.out.rays}};
}
async function build(framing=false){
  const f=await room(),images=new Map(),motorCheck=await dryer(f,images,framing);
  if(framing)return;
  const art=await paint();
  const {results}=await trace(f,'left',200,(row,data,masks)=>{
    const key=spec[1][2][picks.indexOf(row.t)][0];eq(row.fade,0);
    const pair=data.map((q,j)=>tint(art,q,masks[j]));
    eq(pair.map(d=>d.proof.marked),row.eyes.map(e=>e.wood));
    const notes={source:'stereo depth',...row,pair:pair.map(d=>d.proof)};
    const pixels=art.together(...pair.map(d=>d.pixels));images.set(key,{notes,pixels});
    console.log('Eyes',key,notes.k,row.trace,sha(pixels));
  },picks);
  eq(images.size,6);eq(images.get('pull').notes.k,3298);
  eq(images.get('clear').notes.fixed,images.get('lunge').notes.fixed);
  eq(images.get('clear').notes.eyes.map(e=>[e.front,e.wood]),[[49951,14052],[49999,14073]]);
  return {images,evidence:{renderer,views,marks,picks,motorCheck,interval:results}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest='out/work/plates545',...args]=process.argv.slice(2);eq(args,[]);
  if(op==='labels')for(const s of spec)console.log('Labels',s[0],labels(s).length);
  else if(op==='framing')await build(true);
  else await assemble(op,dest,spec,build);
}
