// R736. Only a geometric comparison: closest opaque surface per eye
// centre sample and, separately, the central pane of the VR hide mask.
// No brightness, recognition or real headset claims. No rendering in
// makeGame and no changes to the view, actor, lights, fade or input.
// node tools/lib/tambour-depth.mjs full|short|marks [trip ...]
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
import {Vector3,Matrix4,Frustum,Ray} from 'three';
import {hash,sha} from './listener-walk.mjs';
import {distances} from './parallax-depth.mjs';
import {stage,inspect,trips,see,onFloor} from './tambour-visit.mjs';
import {openRoom,parts} from './tambour-scene.mjs';
import {checks,span} from './tambour-path.mjs';

const eq=assert.deepStrictEqual;
const names=['background',...parts,'hand: left','hand: right','torch','plate','cabinet','marker',
  'way panel','way edge','staff_floor','staff_metal','staff_plaster','staff_wood','staff_glow',
  'row front','row back','west return','east return','rear return','foot','crown','runner','tray',
  'tray lip','tray side','post','crossbar','shutter','pull','push','lever','pivot','guide','ram','other'];
export const id=Object.fromEntries(names.map((name,i)=>[name,i]));
const tag=v=>v==null?0:id[v]??id.other;
const M=()=>new Matrix4(),V=()=>new Vector3(),faces=q=>q.faces;
const digest=()=>createHash('sha256');
const equal=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
const bins=['all','body','head','bulb','left','right','torch','inPane','bodyIn','headIn','bulbIn','shutter','pull','push'];
const big=640,small=96;
const fronts=[21873,21897,21904,21911,21916,21921,21936,21990,21991,22002,22015];
const exits=[34961,34972,34977,34981,34987,34993,34999,35026,35050];
export const marks=name=>Number.isInteger(+name)?[0,7,8,9,10,11,12,13,14,15,18,22,23,24,28,40,82,84,85]:
  [...fronts,...see,...exits.map(k=>k-(name==='now'?2700:0))];

// Only triangles forming the central rectangle, not the transition
// to black. Count this subset separately. No compositor simulation.
export function paneOf(){
  let prev;
  return ({state:s,scene})=>{
    if(!s.hide.on)return null;
    const m=scene.getObjectByName('xr hide'),g=m.geometry;
    assert(m.visible&&!m.material.depthWrite&&!m.material.depthTest&&s.hide.i===5&&!s.hide.side&&!s.hide.corner);
    if(prev&&g===prev.g&&m.matrixWorld.equals(prev.matrix))return prev;
    const ids=[14,15,20,15,21,20];
    eq(Array.from(g.index.array.slice(72,78)),ids);
    const p=ids.map(j=>{
      assert(Math.abs(g.attributes.color.getW(j)-s.hide.dim)<1e-6&&s.hide.dim<1);
      return m.getVertexPosition(j,V()).applyMatrix4(m.matrixWorld);
    });
    const tris=[p.slice(0,3),p.slice(3)];
    const f=[...tris,...tris.map(t=>[...t].reverse())].map(tri=>({tri,name:'pane'}));
    return prev={g,matrix:m.matrixWorld.clone(),faces:f};
  };
}

// Cache a layer only for an identical lens and the same transformed
// triangle batches in the same order. Everything that moves is redrawn.
// The full-resolution witness views also run without this optimization.
export function reader(n){
  let previous,clip;
  const layers=new Map();
  function draw(name,list,eye){
    let old=layers.get(name);
    if(old&&equal(old.list,list))return old.buf;
    const buf=distances(eye,list.flatMap(faces),null,n);
    buf.types=buf.names.map(tag);
    if(name!=='actor')layers.set(name,{list,buf});
    return buf;
  }
  return function sample(q,e,pane,proof=false){
    const eye=q.lenses[e];
    if(!previous||!equal(previous.view,eye.view)||!equal(previous.proj,eye.proj)){
      layers.clear();previous=eye;
      clip=new Frustum().setFromProjectionMatrix(M().fromArray(eye.proj).multiply(M().fromArray(eye.view).invert()));
    }
    const inside=r=>clip.intersectsBox(r.box);
    const common=[],live=[];
    for(const r of q.rest)if(inside(r)){
      if(r.joints||r.name.startsWith('unnamed')||q.hands.includes(r))live.push(r);
      else common.push(r);
    }
    const room=draw('room',common,eye),other=draw('changing',live,eye);
    const actor=draw('actor',q.actor.filter(inside),eye);
    const band=pane?draw('pane',[pane],eye).owner:null;
    const front=actor.types;
    const results=[];
    for(const [key,list] of [['stock',q.old],['trial',q.add]]){
      const metal=draw(key,list.filter(inside),eye);
      const mask=Buffer.alloc(n*n),counts=new Uint32Array(names.length),first=new Map();
      const depth=proof?new Float64Array(n*n):null;
      let all=0,inPane=0,headIn=0,bodyIn=0,bulbIn=0,behind=0;
      const hiddenBy={};
      for(let i=0;i<mask.length;i++){
        let part=room;
        if(other.depth[i]>part.depth[i])part=other;
        if(metal.depth[i]>part.depth[i])part=metal;
        let label;
        if(actor.depth[i]>part.depth[i]){
          label=front[actor.owner[i]];all++;part=actor;
          if(!band||band[i]){
            inPane++;
            if(label===id.body)bodyIn++;
            if(label===id.head)headIn++;
            if(label===id.bulb)bulbIn++;
          }
        }else{
          label=part.types[part.owner[i]];
          if(actor.depth[i]){
            behind++;
            if(front[actor.owner[i]]===id.head){
              const key=part.names[part.owner[i]];
              hiddenBy[key]=(hiddenBy[key]??0)+1;
            }
          }
        }
        if(proof){
          depth[i]=part.depth[i];
          if(!counts[label]&&[id.head,id.body,id.bulb,id.shutter,id.post,id.pull,id.push].includes(label))first.set(label,i);
        }
        counts[label]++;mask[i]=label;
      }
      const sum=[all,counts[id.body],counts[id.head],counts[id.bulb],counts[id['hand: left']],counts[id['hand: right']],
        counts[id.torch],inPane,bodyIn,headIn,bulbIn,counts[id.shutter],counts[id.pull],counts[id.push]];
      const detail=Object.fromEntries(bins.map((v,j)=>[v,sum[j]]));
      const out={...detail,behind,hiddenBy,mask:sha(mask)};
      if(proof){
        const entire=[...q.rest,...list,...q.actor].flatMap(faces);
        const full=distances(eye,entire,null,n);
        let ties=0;
        for(let i=0;i<mask.length;i++){
          if(full.depth[i]!==depth[i])assert.fail('unculled depth at '+[q.now.k,e,key,i]);
          const a=tag(full.names[full.owner[i]]);
          if(a===mask[i])continue;
          assert(a>id['leg 1']&&mask[i]>id['leg 1'],'actor tie');
          ties++;
        }
        const rays=[];
        for(const [label,i] of first)rays.push(witness(eye,n,entire,i,depth[i],label));
        Object.assign(out,{rays,ties});
      }
      results.push({out,sum,mask,depth,band});
    }
    return results;
  };
}

// Independent world-space rays to the first sample of every named
// feature. Compare distance as well as the surface that owns the hit.
function witness(lens,n,scene,i,reciprocal,label){
  const x=i%n,y=Math.floor(i/n),mx=M().fromArray(lens.view);
  const eye=V().setFromMatrixPosition(mx),d=V().set((2*x+1)/n-1,1-(2*y+1)/n,-1);
  const scale=d.length(),near=scale*lens.proj[14]/(lens.proj[10]-1);
  const ray=new Ray(eye,d.transformDirection(mx)),hit=V();
  let best=Infinity,who=0;
  for(const {tri,name} of scene){
    if(!ray.intersectTriangle(...tri,true,hit))continue;
    const dist=eye.distanceTo(hit);
    if(dist>=near&&dist<best){best=dist;who=tag(name);}
  }
  assert(Math.abs(best-scale/reciprocal)<1e-6,'ray range '+[x,y,best,scale/reciprocal]);
  eq(who,label,'ray owner '+[x,y]);
  return [x,y,names[who],best];
}

function history(){
  const spans={},maximum={},sum=new Array(bins.length).fill(0),h=digest();
  let frames=0;
  function add(k,{out,mask,sum:values}){
    frames++;h.update(mask);
    for(const [j,tag] of bins.entries()){
      const v=values[j];sum[j]+=v;
      if(!v)continue;
      span(spans[tag]??=[],k);
      if(v>(maximum[tag]?.[0]??0))maximum[tag]=[v,k];
    }
    h.update(JSON.stringify([k,values,out.behind,out.hiddenBy]));
  }
  const finish=()=>({frames,sha:h.digest('hex'),spans,maximum,sum});
  return {add,finish};
}
const pair=()=>[history(),history()];
const finish=a=>a.map(v=>v.finish());
const caught=t=>Number.isInteger(+t);
export async function walk(f,name,mode='full',save=null){
  assert(['full','short','marks'].includes(mode));
  const capture=caught(name),N=capture?big:small,keys=marks(name);
  const room=openRoom(name==='right'?'right':'left'),report=checks(),pane=paneOf();
  const stock=pair(),trial=pair(),rows=[],trace=digest(),fine=[reader(big),reader(big)];
  const scan=capture?fine:[reader(N),reader(N)];
  const missing=[{},{}],gained=[{},{}],dark=[],covered=[],header=[];
  let last,count=0,eyesChecked=0;
  const replay=await inspect(f,name,ctx=>{
    const {age,state:s}=ctx,q=room.snapshot(ctx);
    const {now:{k,travel}}=q,t=age??k;
    const proof=(!capture||age!==null)&&keys.includes(t);
    if(mode==='full'&&last!==undefined)eq(k,last+1);
    last=k;
    const c=report.watch(q,age);
    if(mode==='marks'&&!proof)return;
    const band=pane(ctx),fade=s.veil.dark;
    if(fade>0)span(dark,t);
    if(band)span(covered,t);
    if(mode!=='marks'){
      const samples=scan.map((fn,e)=>fn(q,e,band,proof&&capture));
      count++;
      for(const [e,[old,add]] of samples.entries()){
        stock[e].add(t,old);trial[e].add(t,add);
        for(const tag of bins.slice(0,11)){
          if(old.out[tag]&&!add.out[tag])span(missing[e][tag]??=[],t);
          if(!old.out[tag]&&add.out[tag])span(gained[e][tag]??=[],t);
        }
      }
      trace.update(JSON.stringify([t,age,fade,!!band,q.lenses,q.total,travel,s.game.phase,c.hits,c.pairs]));
      if(count%2000===0)console.log('Measured',name,count,k);
      if(proof&&capture)header.push(samples);
    }
    if(!proof)return;
    const data=header.shift()??fine.map((fn,e)=>fn(q,e,band,true));
    const eyes=data.map(v=>v.map(a=>a.out));
    const row={t,k,age,travel,fade,pane:!!band,phase:s.game.phase,at:q.at.toArray(),views:hash(q.lenses),
      hits:c.hits,collisions:c.collisions,eyes};
    rows.push(row);eyesChecked+=2;save?.(name,t,row,data,q);
  },mode==='full'?'full':true);
  eq(rows.map(r=>r.t),keys);
  eq(eyesChecked,keys.length*2);
  const paths=report.result(),proof=hash(rows),intact=room.intact();
  eq(paths.poses,replay.observed);
  if(mode!=='marks')eq(count,paths.poses);
  if(mode==='full')eq(count,capture?237:(name==='now'?32386:35086)-onFloor+1);
  return {name,mode,N,bins,count,proof,rows,paths,intact,controller:hash(replay),replay,trace:trace.digest('hex'),
    stock:finish(stock),trial:finish(trial),missing,gained,dark,covered};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,...args]=process.argv.slice(2),f=await stage();
  for(const name of args.length?args:trips){
    const r=await walk(f,name,mode);
    console.log('Result',name,hash(r),JSON.stringify(r));
  }
}
