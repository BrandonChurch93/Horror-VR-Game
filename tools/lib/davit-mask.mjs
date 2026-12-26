// R717. A lamp held over the face can defeat an otherwise clear
// silhouette. Separate glass from stem, actor from dock, geometry from
// measured RGB. Compare with R715 at exactly the same lens transforms.
// node tools/lib/davit-mask.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Vector3} from 'three';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {distances} from './parallax-depth.mjs';
import {ages} from './amber-live.mjs';
import {dock} from './amber-eyes.mjs';
import {motion,geometry} from './quay-arc.mjs';
import {pair} from './quay-run.mjs';
import {bend} from './davit-arc.mjs';
import {mouth} from './davit-contact.mjs';
const eq=assert.deepStrictEqual,n=640;
const taps=x=>new Map(x.result.light.observations.filter(o=>o.s.step===3466).map(o=>[o.s.age??0,o]));
const isLamp=({name})=>name==='bulb'||name==='stalk';
const parts=['head','jaw','maw'];
function sample(eye,index,list,room,saved){
  const a=distances(eye,list.filter(f=>!isLamp(f))),lamp=distances(eye,list.filter(isLamp));
  const stats=Object.fromEntries(parts.map(k=>[k,{open:0,stalk:0,bulb:0,van:0,strong:saved?0:null}]));
  const ids=a.names.map(k=>stats[k]);
  let glass=0,signal=saved?0:null;
  const changed=(x,y,j)=>x[j]!==y[j]||x[j+1]!==y[j+1]||x[j+2]!==y[j+2];
  const strong=(x,y,j)=>Math.abs(x[j]-y[j]+x[j+1]-y[j+1]+x[j+2]-y[j+2])>9;
  for(let i=0;i<a.owner.length;i++){
    const z=a.depth[i],d=lamp.depth[i],wall=room.depth[i],p=ids[a.owner[i]];
    const layer=lamp.names[lamp.owner[i]];
    if(d>Math.max(z,wall)&&layer==='bulb'){
      glass++;
      if(saved&&strong(saved.live,saved.bulb,3*(i+(Math.floor(i/n)+index)*n)))signal++;
    }
    if(!p)continue;
    if(z<=wall){eq(room.names[room.owner[i]],'van');p.van++;continue;}
    if(d>z){p[layer]++;continue;}
    p.open++;
    if(saved){
      const j=3*(i+(Math.floor(i/n)+index)*n);
      if(!changed(saved.live,saved.bulb,j)&&strong(saved.live,saved.pursuer,j))p.strong++;
    }
  }
  return {...stats,glass,signal};
}
export async function masks(verbose=false){
  const {after:height}=await pair(process.env.QUAY??'out/work/quay562');
  const old=taps(height),{a,saved,trace}=await motion(),{faces,digest}=await dock();
  eq([...old.keys()],[0,...ages]);
  const cameras=[0,1].map(k=>old.get(k).s.draw.eyes);
  const rooms=cameras.map(pair=>pair.map(eye=>distances(eye,faces)));
  const rows=[];
  for(const q of saved){
    const k=q.k,j=Number(k>0),eyes=cameras[j];
    if(old.has(k))eq(old.get(k).s.draw.eyes,eyes);
    const record=(rgb)=>{
      const {list}=geometry(a,new Vector3(...q.mid),eyes);
      const eyesAt=eyes.map((e,i)=>sample(e,i,list,rooms[j][i],rgb));
      return {intersections:mouth(list),eyes:eyesAt};
    };
    a.at(q.pose);const prior=record(old.get(k)?.b);
    const restore=bend(a,q,trace),trial=record(null);restore();eq(a.take(),q.pose);
    for(const eye of trial.eyes)for(const part of parts)eq(eye[part].van,0);
    const row={k,seen:false,prior,trial};rows.push(row);
    // The unrecorded trial never gets a pixel observation.
    if(verbose)console.log('Model',JSON.stringify(row));
  }
  const intervals=cases=>{
    const spans=[];
    for(const k of cases)if(spans.length&&spans.at(-1)[1]+1===k)spans.at(-1)[1]=k;
    else spans.push([k,k]);
    return spans;
  };
  const report=key=>{
    const crossing=rows.filter(q=>Object.keys(q[key].intersections).length);
    const eyes=[0,1].map(j=>{
      const all=rows.map(q=>q[key].eyes[j]);
      const marks=fn=>intervals(all.flatMap((e,k)=>fn(e)?[k]:[]));
      const peak=fn=>all.reduce((best,e,k)=>fn(e)>best[1]?[k,fn(e)]:best,[null,0]);
      return {glass:marks(e=>e.glass),parts:Object.fromEntries(parts.map(p=>[p,{
        visible:marks(e=>e[p].open),stalk:peak(e=>e[p].stalk),bulb:peak(e=>e[p].bulb),
        van:peak(e=>e[p].van),open:peak(e=>e[p].open)
      }]))};
    });
    const pairs=[...new Set(crossing.flatMap(q=>Object.keys(q[key].intersections)))];
    const hits=Object.fromEntries(pairs.map(p=>{
      const cases=crossing.filter(q=>q[key].intersections[p]);
      return [p,{ages:intervals(cases.map(q=>q.k)),first:cases[0][key].intersections[p]}];
    }));
    return {eyes,intersection:intervals(crossing.map(q=>q.k)),hits};
  };
  eq(rows.length,85);eq(rows.filter(q=>q.seen),[]);
  const summary={digest,trace:hash(rows),prior:report('prior'),trial:report('trial')};
  return {summary,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const {summary}=await masks(true);console.log('Masks',hash(summary),JSON.stringify(summary));
  eq(hash(summary),'588d39fc5bb1693f6c2b3163cdecd3151c562b27c86548d972c123e03dd2b1b4');
  eq(summary.trial.intersection,[]);
  for(const {parts} of summary.trial.eyes)for(const f of ['maw','jaw'])for(const k of ['stalk','bulb','van'])eq(parts[f][k][1],0);
}
