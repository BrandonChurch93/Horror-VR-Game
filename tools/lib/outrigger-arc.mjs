// R716. Test the new bend BEFORE recording. Tie the same model to the
// new RGB observations afterwards. Keep the rejected height trial and
// the installed game distinct; no change to either reference recording.
// node tools/lib/outrigger-arc.mjs [out/work/RECORDING]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3,Euler} from 'three';
import sharp from 'sharp';
import {rules,hz,map,hash,sha} from './listener-walk.mjs';
import {round} from './creature-geometry.mjs';
import {checkHead,distances} from './parallax-depth.mjs';
import {pair} from './quay-run.mjs';
import {motion,geometry} from './quay-arc.mjs';
import {dock} from './amber-eyes.mjs';
import {ages} from './amber-live.mjs';
import {proposal,outrigger} from './outrigger-source.mjs';

const eq=assert.deepStrictEqual,V=()=>new Vector3(),M=()=>new Matrix4(),C=rules.stage.catch;
const van=map.furn.find(p=>p.id==='van');
const small=(v,tag)=>assert(Math.abs(v)<2e-9,tag+' '+v);
const position=o=>o.getWorldPosition(V());
const same=(a,b,label)=>{eq(a.length,b.length,label);a.forEach((v,i)=>small(v-b[i],label));};
const taps=b=>new Map(b.result.light.observations.filter(o=>o.s.step===3466).map(o=>[o.s.age??0,o]));
const ends=rows=>[Math.min(...rows),Math.max(...rows)].map(round);
const facing=trace=>Math.atan2(trace.flat[0]-trace.shownFrom[0],trace.flat[2]-trace.shownFrom[1]);
export function bend(a,q,trace){
  const frame=M().makeRotationFromEuler(new Euler(q.pitch,q.yaw,0,'YXZ')).setPosition(...trace.target);
  return outrigger(a.r,van,trace.shownFrom,trace.flat,frame,facing(trace),Math.min(1,q.k/hz/C.turn),C);
}
function joined(a){
  const r=a.r;
  // Test the box ends in world space, independently of the joint solver.
  for(const [part,base,end] of [['lower neck',r.neck,r.n2],['upper neck',r.n2,r.n3],
    ['stalk',r.lean,r.glow]]){
    const m=a.piece(part).mesh,l=m.geometry.parameters.height;
    for(const [sign,o] of [[-1,base],[1,end]]){
      const p=new Vector3(0,sign*l/2,0).applyMatrix4(m.matrixWorld);
      small(p.distanceTo(position(o)),part);
    }
  }
  small(position(a.piece('bulb').mesh).distanceTo(position(r.glow)),'bulb vs light');
  const mouth=a.piece('maw').mesh,lip=a.piece('jaw').mesh;
  const tip=new Vector3(0,mouth.geometry.parameters.height/2,0).applyMatrix4(mouth.matrixWorld);
  const p=lip.worldToLocal(tip),d=lip.geometry.parameters;
  assert(Math.abs(p.x)<=d.width/2+1e-6&&Math.abs(p.y)<=d.height/2+1e-6&&Math.abs(p.z)<=d.depth/2+1e-6,'jaw gap');
}

function depth(eye,parts,room) {
  const {depth,names,owner}=distances(eye,parts,null,640),tally={};
  const features=['head','jaw','maw','bulb','stalk','lower neck','upper neck','other'];
  for(const f of features)tally[f]=[0,0];
  const keys=names.map(k=>tally[k]??tally.other);
  for(let i=0;i<owner.length;i++)if(owner[i])keys[owner[i]][+(depth[i]<=room.depth[i])]++;
  return tally; // [exposed samples, lost to a nearer solid dock surface]
}

export async function sweep(trial=null,verbose=false){
  const {before,after}=await pair(process.env.QUAY??'out/work/quay562');
  eq([after.store.meta,after.store.rgb],[
    'b9e7ca219968503477e17e96622722915704a96f7fc2ffd6056e04d2076fc1ca',
    '62f10b4510d9cc85fa4781f99ed55ed357f012b1ace351b4f25d5552291f6676']);
  const baseline=taps(before),old=taps(after),live=trial&&taps(trial);
  for(const set of [baseline,old,live].filter(Boolean))eq([...set.keys()],[0,...ages]);
  const {a,saved,trace,control}=await motion(),{faces,digest}=await dock(),rows=[],ties=[];
  const lenses=[0,1].map(k=>old.get(k).s.draw.eyes);
  const rooms=lenses.map(set=>set.map(e=>distances(e,faces,null,640)));
  const {r}=a,clearance={},times=new Set();
  const y1=Math.max(...faces.filter(t=>t.name==='van').flatMap(t=>t.tri.map(p=>p.z)));
  eq(round(y1),van.y1);
  for(const q of saved) {
    const {k}=q,j=Number(k>0),eyes=lenses[j],mid=V().fromArray(eyes[0].view,12).lerp(V().fromArray(eyes[1].view,12),.5);
    same(mid.toArray(),q.mid,'midpoint');
    if(old.has(k)){
      for(const set of [old,baseline]){
        const {s,r:b}=set.get(k),dy=set===old?0:trace.height-map.hides[1].eye;
        eq(b.controls.head,control.head);eq(b.caught.from,trace.shownFrom);
        for(const [part,p] of [['head',b.catch.head],['bulb',s.source.bulb],['root',s.source.root]])
          same(p,q[part].map((n,i)=>i===1?n-dy:n),part);
      }
    }
    a.at(q.pose);
    const restore=bend(a,q,trace);
    const source={head:position(r.head).toArray(),root:position(r.root).toArray(),bulb:position(r.glow).toArray()};
    const {list,low,high,nearest}=geometry(a,mid,eyes);
    joined(a);
    // The *entire* triangle clears a plane iff all its corners clear
    // it. This includes the undersides, backfaces and the invisible tip.
    let floor=Infinity,sill=Infinity;
    for(const {tri,name} of list){
      const entry=clearance[name]??={floor:[Infinity],sill:[Infinity]};
      for(const p of tri){
        if(p.y<entry.floor[0])entry.floor=[p.y,k];
        if(p.z-y1<entry.sill[0])entry.sill=[p.z-y1,k];
        floor=Math.min(floor,p.y);sill=Math.min(sill,p.z-y1);
      }
    }
    const model=a.take();
    const metrics=eyes.map((e,i)=>depth(e,list,rooms[j][i]));
    if(live?.has(k)){
      const {s,r:b}=live.get(k);
      eq(s.draw.eyes,eyes);eq(b.controls.head,control.head);
      eq(s.source.bulb,s.source.light);eq(s.source.power,old.get(k).s.source.power);
      same(b.catch.head,source.head,'head');same(b.catch.aim.head,source.head,'aim');
      for(const key of ['root','bulb'])same(s.source[key],source[key],key);
      ties.push([k,...eyes.map((eye,i)=>checkHead(eye,r.head.matrixWorld,s.head[i]))]);
    }
    const row={k,...Object.fromEntries(Object.entries(source).map(([n,x])=>[n,x.map(round)])),
      low:round(low),high:round(high),floor:round(floor),sill:round(sill),size:round(r.n3.scale.x),
      nearest:nearest.map(p=>[round(p.distance),p.part]),pose:hash(model),metrics};
    restore();eq(a.take(),q.pose,'restore '+k);
    const again=bend(a,q,trace);eq(a.take(),model,'held draw '+k);again();eq(a.take(),q.pose);
    rows.push(row);times.add(k);
    if(verbose&&(old.has(k)||[25,26,27,28].includes(k)))console.log('Bend',JSON.stringify(row));
  }
  eq([saved.length,times.size],[85,85]);
  if(live)eq(ties.map(p=>p[0]),[0,...ages.slice(0,-1)]);
  const minimum=field=>Math.min(...rows.map(q=>q[field]));
  const nearest=[0,1,2].map(i=>rows.map(q=>[...q.nearest[i],q.k]).sort((a,b)=>a[0]-b[0])[0]);
  const blocked=rows.reduce((sum,r)=>sum+r.metrics.reduce((n,m)=>n+Object.values(m).reduce((a,p)=>a+p[1],0),0),0);
  const visible=Object.fromEntries(['head','bulb','maw','jaw'].map(part=>[part,[0,1].map(i=>{
    const hit=rows.filter(q=>q.metrics[i][part][0]>0);
    return [hit[0]?.k??null,hit.at(-1)?.k??null,hit.length];
  })]));
  const summary={poses:rows.length,triangles:a.parts.reduce((n,p)=>n+p.tri.length,0),digest,
    trial:sha(proposal()),nearest,floor:minimum('floor'),sill:minimum('sill'),bulb:minimum('low'),
    size:ends(rows.map(q=>q.size)),blocked,visible,trace:hash(rows)};
  if(verbose)console.log('Parts',JSON.stringify(clearance));
  console.log('Geometry',hash(summary),JSON.stringify(summary));
  if(live)console.log('Ties',JSON.stringify(ties));
  const near=lenses[0][0].proj[14]/(lenses[0][0].proj[10]-1);
  assert(nearest[0][0]>=C.clear&&nearest.slice(1).every(([d])=>d>Math.sqrt(3)*near));
  assert(summary.bulb>0&&summary.floor>0&&summary.sill>0);
  eq(blocked,0);
  return {summary,ties,trace,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const dir=process.argv[2],data=dir?await (await import('./outrigger-run.mjs')).recordings(dir):null;
  await sweep(data?.after,true);
}
