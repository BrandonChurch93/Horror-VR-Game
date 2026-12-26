// R742. Opaque depth at the actual cameras used by the replay. Add
// buildGreybox's three opaque exit solids to the five-room fixture.
// No WebGL, type, light, glass, particles, exposure or headset timing.
// node tools/lib/shackle-depth.mjs [locker unfixed]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,sha} from './listener-walk.mjs';
import {fixture} from './postern-fixture.mjs';
import {distances} from './parallax-depth.mjs';
import {links,lock} from './redial-metal.mjs';
import {V,M,begin,stop} from './shackle-contact.mjs';
import {object} from './shackle-mesh.mjs';
import {prepare,run} from './shackle-run.mjs';

const {batches,ray}=await fixture('depth');
const eq=assert.deepStrictEqual,N=640;
export const parts=[...links.map(String),'catch0','catch1'];
export const surfaces=['slab','west pane','east pane','lobby_floor','lobby_wood','lobby_plaster','other'];
export const names=['sky',...parts,...surfaces];
const tag=new Map(names.map((k,i)=>[k,i]));
const key=k=>tag.get(k)??tag.get('other');
const total=o=>Object.values(o).reduce((s,n)=>s+n,0);
const sum=a=>a.reduce((s,n)=>s+n,0);
const stamp={
  locker:'af6b36eda9ee9921dcd0ff5f707cef1f1f46fa7d1df30909f462bf4ec9cfb742',
  unfixed:'c411dd884cd699de18406af603b4a26d9a28ce748f306da3673939d901a5d5b8'
};
export const marks={
  locker:[18,51,60,61,63,64,73,74,90,105,120,132,141,146,147,180,210],
  unfixed:[18,51,61,74,120,147,180,210]
};
const variants=['installed','flat','forged'];
const flat=list=>list.flatMap(a=>a.faces);
const number=k=>typeof k==='number'?String(k):k;

// Separate the ten installed instances without disabling their shared
// mesh. In particular do NOT remove the other objects in that draw.
function snapshot({c,row,matrices,prior,pins,pieces,env,lenses},batch,study){
  const {scene,game}=c,world=[],original=[],previous=[],seen=[];
  const prop=study.check(row.age,c.mode==='locker',pieces,pins);
  const w=M();
  function take(o,m,i){
    if(!m.determinant())return;
    if(o.name==='night things: boxes'&&links.includes(i)){
      const j=links.indexOf(i);eq(m.elements,matrices[j].elements);seen.push(i);
      original.push(batch(o,m,String(i),i));
      previous.push(batch(o,prior[j],String(i),-i));return;
    }
    world.push(batch(o,m,o.name||'other',i));
  }
  eq([game.tablet.group.visible,c.state.hide.on,row.fade],[false,false,0]);
  scene.traverseVisible(o=>{
    if(!o.isMesh||!o.material.visible||!o.material.depthWrite||o.isInstancedMesh&&!o.count)return;
    const m=o.material;
    assert(!Array.isArray(m)&&m.depthTest&&!m.transparent&&m.opacity===1&&m.side===T.FrontSide&&
      !m.alphaTest&&!m.displacementMap&&!m.polygonOffset,o.name);
    if(o.isInstancedMesh)for(let i=0;i<o.count;i++){o.getMatrixAt(i,w);take(o,w.premultiply(o.matrixWorld),i);}
    else take(o,o.matrixWorld,-1);
  });
  eq(seen,links);
  const doors=env.doors.map(({name,aabb:box,faces})=>({name,box,faces:faces.map(tri=>({name,tri}))}));
  eq([flat(original).length,flat(previous).length,flat(doors).length],[120,120,36]);
  eq(world.filter(x=>x.name==='lobby_floor').length,1);
  assert(doors.every(d=>!world.some(w=>w.name===d.name)));world.push(...doors);
  const forged=prop.seen.map(({tri,part,name})=>({tri,name:number(part),finish:name}));
  eq([...new Set(forged.map(o=>o.name))],parts);
  const frames={installed:flat(original),flat:flat(previous),forged};
  const board=scene.getObjectByName('xr words screen');
  eq([board.visible,board.material.depthWrite,board.material.depthTest],[!!row.message,false,false]);
  return {world,lenses,frames,pose:prop.pose,drift:prop.worst,board:board.visible?board.matrixWorld.toArray():null};
}

// Compute the anonymous object footprint, then let every opaque room
// triangle compete with it. Confirm the result against a second, single
// pass without culling. The masks use only the winning front faces.
function view(q,eye,full,age){
  const clip=new T.Frustum().setFromProjectionMatrix(M().fromArray(eye.proj).multiply(M().fromArray(eye.view).invert()));
  const all=flat(q.world),near=flat(q.world.filter(x=>clip.intersectsBox(x.box)));
  const room=distances(eye,near),wt=room.names.map(k=>k?key(k):0);
  const data={};
  for(const v of variants){
    const obj=q.frames[v],only=distances(eye,obj),combined=full?[...all,...obj]:null;
    const confirm=full?distances(eye,combined):null;
    const at=only.names.map(k=>k?key(k):0),ct=confirm?.names.map(k=>k?key(k):0);
    const mask=Buffer.alloc(N*N),depth=room.depth.slice(),lost={},visible={},bounds={},projected={};
    const probes=new Map(),rays=[],blockers=new Map(),inventory=new Uint32Array(names.length);
    const count=(a,k)=>{a[k]=(a[k]??0)+1;};
    const fit=(k,i)=>{
      const b=bounds[k]??=[N,N,-1,-1],x=i%N,y=Math.floor(i/N);
      b[0]=Math.min(b[0],x);b[1]=Math.min(b[1],y);b[2]=Math.max(b[2],x);b[3]=Math.max(b[3],y);
    };
    for(let i=0;i<mask.length;i++){
      let k=wt[room.owner[i]];
      if(only.owner[i]){
        const j=at[only.owner[i]],p=names[j];assert(j>0&&j<=parts.length);count(projected,p);
        if(only.depth[i]>depth[i]){
          k=j;depth[i]=only.depth[i];count(visible,p);fit(p,i);
          if(!probes.has(p))probes.set(p,i);
        }else{
          const who=room.names[room.owner[i]];count(lost,who);
          if(!blockers.has(who))blockers.set(who,i);
        }
      }
      if(confirm&&(ct[confirm.owner[i]]!==k||depth[i]!==confirm.depth[i]))assert.fail('unculled depth '+[i,v]);
      mask[i]=k;inventory[k]++;
    }
    eq(total(visible)+total(lost),total(projected));eq(sum(inventory),N*N);
    if(full){
      for(const [k,i] of [...probes,...blockers])rays.push(ray(eye,combined,i,depth[i],k,N));
      for(const [k,i] of blockers)rays.push(ray(eye,obj,i,only.depth[i],only.names[only.owner[i]],N));
    }
    for(const k of surfaces.slice(0,4))assert(inventory[key(k)]>0,k);
    // In the flat control the middle box can be swallowed by the solid
    // lock before the room gets any say. Require a positive silhouette
    // on its own, and account for EVERY one of its missing samples.
    const buried={};
    for(const k of links)if(!projected[k]){
      assert(v==='flat'&&k===331&&age>=141,'lost silhouette '+[age,v,k]);
      const piece=obj.filter(o=>o.name===String(k));eq(piece.length,12);
      const solo=distances(eye,piece),by={};let first;
      for(let i=0;i<mask.length;i++)if(solo.owner[i]){
        assert(only.depth[i]>solo.depth[i]);
        count(by,only.names[only.owner[i]]);first??=i;
      }
      eq(Object.keys(by),[String(lock)]);assert(by[lock]>0);
      if(full){
        rays.push(ray(eye,piece,first,solo.depth[first],String(k),N));
        rays.push(ray(eye,obj,first,only.depth[first],String(lock),N));
      }
      buried[k]=by;
    }
    if(v==='forged'){
      eq(lost,{});for(const k of parts)assert(visible[k]>0,'missing '+k);
    }
    const linkSum=sum(links.slice(0,-1).map(k=>visible[k]??0));
    const out={linkSum,lock:visible[lock]??0,projected,visible,lost,buried,bounds,rays,mask:sha(mask),depth:sha(Buffer.from(depth.buffer))};
    data[v]={mask,depth,out};
  }
  return data;
}
export async function inspect(prepared,mode,save=()=>{},select=marks[mode]){
  const study=object(prepared),batch=batches(),rows=[],win=mode==='locker';
  const result=await run(prepared,mode,packet=>{
    const {row:{age,e,fade,message},lenses}=packet;
    if(!select.includes(age))return;
    const q=snapshot(packet,batch,study);
    const full=[18,74,120,141,147,180].includes(age);
    const eyes=lenses.map(l=>view(q,l,full,age));
    const report={age,e,fade,message,pose:q.pose,drift:q.drift,views:hash(lenses),board:q.board&&hash(q.board),
      full,variants:Object.fromEntries(variants.map(v=>[v,eyes.map(p=>p[v].out)]))};
    if(!e)eq(report.variants.installed,report.variants.flat);
    if(!win||age<=begin-12||age>=stop){
      const ref=rows.find(r=>r.pose===q.pose);
      if(ref)for(const v of variants)for(const [j,p] of report.variants[v].entries()){
        const a=ref.variants[v][j];eq([p.projected,p.visible,p.lost,p.bounds],[a.projected,a.visible,a.lost,a.bounds]);
      }
    }
    rows.push(report);save(report,eyes,packet,study);
  },false);
  eq(result.stamp,stamp[mode]);eq([result.clear,result.firstWord],[18,74]);
  eq(rows.map(r=>r.age),select);
  study.rig.dispose();
  const seal=hash(rows),at=rows.find(r=>r.age===180);
  if(at){
    if(win){
      eq(at.variants.installed.map(e=>[e.lock,e.lost.lobby_floor,e.lost.slab]),[[104,259,24],[104,260,24]]);
      for(const o of at.variants.flat)eq([o.lock,o.lost,o.buried],[182,{slab:24},{331:{336:104}}]);
      eq(at.variants.forged.map(e=>[e.lock,e.linkSum]),[[275,847],[275,846]]);
    }else{
      eq(at.variants.installed.map(e=>e.lock),[208,208]);
      eq(at.variants.forged.map(e=>[e.lock,e.linkSum]),[[214,811],[214,811]]);
    }
  }
  if(select.length===marks[mode].length){
    eq(select,marks[mode]);
    eq(seal,win?'66f9f95b6e08ec85af6f356c74b346bd15ac0d3ddb3407bcd66e82e079cfdef7':
      'ef92ebbefab55a53656e5722f44ff385f3a9856187eed046b2f6ec81fdac8b85');
  }
  const samples=rows.flatMap(r=>Object.values(r.variants).flat());
  const plates=rows.flatMap(r=>r.variants.forged);
  return {mode,session:result.loop,stamp:result.stamp,exit:result.exit,lenses:result.lenses,prop:study.summary.mesh,
    sequence:result.sequence,night2:result.night2,poses:rows.length,images:samples.length,
    unculled:rows.filter(r=>r.full).length*6,rays:sum(samples.map(t=>t.rays.length)),
    minLock:Math.min(...plates.map(t=>t.lock)),maxLock:Math.max(...plates.map(t=>t.lock)),
    minLink:Math.min(...plates.flatMap(t=>links.slice(0,-1).map(k=>t.visible[k]))),seal};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const f=await prepare(),modes=process.argv.slice(2);
  for(const mode of modes.length?modes:['locker','unfixed']){
    const result=await inspect(f,mode,row=>{
      const values=variants.map(v=>row.variants[v].map(e=>[e.linkSum,e.lock,e.lost,e.buried]));
      console.log('Stereo',mode,row.age,JSON.stringify(values));
    });
    console.log('Depth',hash(result),JSON.stringify(result));
  }
}
