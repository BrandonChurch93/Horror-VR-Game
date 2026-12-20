// R447. Inspect one complete release from the recorded player cameras.
// node tools/lib/listener-ear-check.mjs store|read|strict GAME VISITS REPORT.gz
// The software projection is a model of the actor, NOT a colour mask of
// the game. Re-use each *submitted* lens; flat diagrams all use 1280x720
// even on steps that the live player drew at 320x180 between photographs.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import {inspectBuild} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import * as route from './listener-ear-route.mjs';
import {visit} from './lamp-jaw-read.mjs';
import {actorOf,round,jaw} from './creature-geometry.mjs';
import {cameraView} from './creature-camera.mjs';
import {wide} from './report-route.mjs';

const eq=assert.deepEqual,src='src/creatures/standins.js';
const {modes,impact,hit}=route;
export const lenses=['flat','desktop','left','right'];
const interval=a=>[Math.min(...a),Math.max(...a)];
const normal=a=>JSON.parse(JSON.stringify(a));
export function setup(a,parts){
  const nodes=[];a.r.root.traverse(o=>nodes.push(o));
  eq(a.ids,parts.ids);
  eq(normal(a.meshes.map(m=>({id:nodes.indexOf(m),type:m.geometry.type,color:m.material.color.getHexString(),
    position:Array.from(m.geometry.attributes.position.array),index:Array.from(m.geometry.index.array)}))),parts.geometry);
  eq(a.parts.slice(1,5).map(v=>v.name),['head','jaw','ear 0','ear 1']);
  const hinges=a.r.ears.map(o=>nodes.indexOf(o)),flaps=[];
  for(const [j,o] of a.r.ears.entries()){
    const m=a.meshes[3+j];
    assert(o.parent===a.r.neck&&m.parent===o&&a.piece('ear '+j).mesh===m);
    eq(m.geometry.type,'BoxGeometry');flaps.push(nodes.indexOf(m));
  }
  return {hinges,flaps};
}

// A thin tip can have a large bounding rectangle. Measure the largest
// *filled square*, not its enclosing rectangle. Also locate the exposed
// area relative to the face, in each eye's own coordinates.
function patch(front,id,w,h){
  let row=new Uint16Array(w+1),prev=new Uint16Array(w+1);
  let x0=w,y0=h,x1=-1,y1=-1,pixels=0,sum=0,square=0,origin=null;
  for(let y=0;y<h;y++){
    for(let x=0;x<w;x++){
      if(front[y*w+x]!==id){row[x+1]=0;continue;}
      pixels++;sum+=x+.5;
      x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1);
      const n=row[x+1]=1+Math.min(prev[x],prev[x+1],row[x]);
      if(n>square){square=n;origin=[x+1-n,y+1-n];}
    }
    [row,prev]=[prev,row];
  }
  return {pixels,square,origin,box:pixels?[x0,y0,x1,y1]:null,x:pixels?round(sum/pixels):null};
}

export function project(a,p,c,xr){
  const [left,,w,h]=c.viewport,width=xr?w:wide.width,height=xr?h:wide.height;
  const {data,front,marked}=cameraView(a,{width,height,xr,pose:{...c,head:p.head}});
  const inv=new Matrix4().fromArray(c.camera).invert();
  const verts=a.geometry('world',a.parts.slice(3,5));
  const centre=new Vector3(...p.head).applyMatrix4(inv).applyMatrix4(new Matrix4().fromArray(c.view));
  const mid=(1+centre.x)*width/2;
  eq(data.targets,['ear 0','ear 1']);
  const ears=verts.map(({values,name},i)=>{
    const id=i+3,m=data.stats[id],s=patch(front,id,width,height);
    eq(m.name,name);eq(s.pixels,m.visible);eq(m.framing.points,8);
    const margin=round(Math.min(...values.map(v=>-v.clone().applyMatrix4(inv).z))-c.near);
    eq(margin>0,m.framing.near===0);
    const sent=c.draws[id],out=m.framing;
    let state;
    if(!sent)state='not submitted';
    else if(m.visible)state='exposed';
    else if(m.projected&&m.behind.head===m.projected)state='behind head';
    else if(m.projected)state='other obstruction';
    else if(out.near||out.far)state='depth cut';
    else if(m.span&&(m.span[1]<0||m.span[0]>width||m.span[3]<0||m.span[2]>height))state='off screen';
    else state='no sample';
    const side=s.x===null?null:s.x<mid?'left':'right';
    return {...m,...s,margin,sent,state,side};
  });
  const sample={width,height,rendered:[w,h],head:data.stats[1].visible,jaw:data.stats[2].visible,
    mid:round(mid),near:round(c.near),headMargin:round(c.minDepth-c.near),ears,
    rays:data.check.samples,mask:data.mask,diagram:data.marked};
  return {sample,front,marked,left};
}

function summarize(rows){
  const ends=rows.at(-1).k;
  eq(rows.map(f=>f.k),Array.from({length:ends+1},(_,j)=>j));
  const perEar=[0,1].map(i=>{
    const values=rows.map(f=>f.ears[i]),held=values.slice(impact);
    const runs=[];
    for(const [k,v] of values.entries()){
      if(!runs.length||runs.at(-1)[2]!==v.state)runs.push([k,k,v.state]);
      else runs.at(-1)[1]=k;
    }
    const column=key=>interval(held.map(e=>e[key]));
    return {runs,heldPixels:column('visible'),heldSquare:column('square'),
      margin:interval(values.map(e=>e.margin)),edge:values.filter(e=>e.framing.edge>0).length,
      clipped:values.filter(e=>e.framing.near||e.framing.far).length,
      draws:interval(values.map(e=>e.sent))};
  });
  const score=rows.filter(f=>f.ears.every(e=>e.sent&&e.visible>0)).length;
  const both=rows.filter(f=>f.ears.every(e=>e.state==='exposed')&&f.ears[0].side!==f.ears[1].side).length;
  const range=key=>interval(rows.slice(impact).map(f=>f[key]));
  return {steps:rows.length,score,both,perEar,head:range('head'),jaw:range('jaw'),
    rays:rows.reduce((n,f)=>n+f.rays,0)};
}

export async function measure(pkg,dir){
  const a=actorOf((await pkg.site.load(src)).buildCreatures,2);
  const eyes={},visits=[];
  for(const key of modes){
    const {r,info}=await visit(pkg,dir,key,route);
    const xr=key==='stereo',ids=setup(a,r.parts),names=xr?lenses.slice(2):[key];
    const series=names.map(()=>[]),motion=[];
    const other=(poses,omit)=>poses.filter((_,j)=>!omit.includes(j));
    for(const f of r.frames){
      if(!f.pose)continue;
      const k=f.offset,p=f.pose;a.at(p.transforms);
      eq(a.meshes.length,p.worlds.length);
      for(const [i,m] of a.meshes.entries()){
        const v=m.matrixWorld.toArray();
        eq(v.length,p.worlds[i].length);
        assert(v.every((n,j)=>Math.abs(n-p.worlds[i][j])<2e-8),'wrong mesh '+i+' on '+k);
      }
      const joint=[...ids.hinges,...ids.flaps];
      const still={...p,transforms:other(p.transforms,joint),worlds:other(p.worlds,[3,4]),
        lenses:p.lenses.map(c=>({...c,draws:other(c.draws,[3,4])}))};
      const timing={...f,pose:null,gl:null};
      motion.push({k,other:digest([still,timing]),mouth:digest(jaw(a)),ears:digest(joint.map(j=>p.transforms[j])),
        full:digest(p)});
      if(k<0)continue;
      for(const [i,c] of p.lenses.entries()){
        assert(c.draws[1]===1&&c.draws[2]===1&&c.clipped===0&&c.minDepth>c.near);
        const {sample:s}=project(a,p,c,xr);
        series[i].push({k,...s});
      }
    }
    visits.push({info,inputs:digest([r.p,r.entry,r.end]),ids,motion});
    for(const [i,name] of names.entries()){
      const rows=series[i],summary=summarize(rows);
      eyes[name]={summary,rows};
      console.log('LENS',name,JSON.stringify(summary));
      for(const k of [0,17,19,20,21,22,impact,hit,rows.length-1]){
        const f=rows[k];console.log(name,k,'head',f.head,'jaw',f.jaw,
          ...f.ears.map(e=>[e.visible,e.projected,e.square,e.framing.inside,e.state].join('/')));
      }
    }
  }
  pkg.site.clean();return {build:pkg.summary,visits,eyes};
}

export function strict(report){
  for(const name of lenses){
    const {summary:s,rows}=report.eyes[name];
    eq(s.score,s.steps,name+' missing ears');eq(s.both,s.steps,name+' same side');
    for(const v of s.perEar){
      eq(v.draws,[1,1]);eq(v.clipped,0);assert(v.margin[0]>0);
      assert(v.heldSquare[0]>1,'a tip alone is not a silhouette');
    }
    assert(rows.every(f=>f.head>0&&f.headMargin>0));
    assert(s.jaw[0]>0);
  }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [op,game,dir,file,...args]=process.argv.slice(2);
  assert(!args.length&&['store','read','strict'].includes(op));
  for(const p of [game,dir,file])eq(dirname(resolve(p)),resolve('out/work'));
  const result=await measure(inspectBuild(game),dir),plain=JSON.stringify(result)+'\n';
  if(op==='store')write(file,gzipSync(plain,{level:9}),{flag:'wx'});
  const bytes=read(file);assert(gunzipSync(bytes).equals(Buffer.from(plain)));
  console.log('EAR CHECK',sha(bytes),digest(result));
  if(op==='strict')strict(result);
}
