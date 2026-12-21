// R509. The Listener can reach the search node without reaching the
// guard. Compare actual RGB with the animated rig, the opaque room
// and the world-fixed aperture. No relighting. No pose corrections.
// node tools/lib/amphora-window.mjs R507_EARLY WALK [SNEAK]
// node tools/lib/amphora-window.mjs --opening R507_EARLY WALK
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {map,nav,rules,sha,hash,hz} from './listener-walk.mjs';
import {engine} from './egress-controls.mjs';
import {follow} from './dock-handoff.mjs';
import {pieces,span,bucket} from './van-xr-motion.mjs';
import {opacity} from './van-xr-pane.mjs';
import {prior} from './sarcophagus-check.mjs';
import {inspect} from './amphora-check.mjs';
import {camera} from './amphora-sight.mjs';
import {compare} from './amphora-replay.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {size} from './xr-cover-field.mjs';
import {makeHide} from '../../src/xr/hide.js';
import {XR} from '../../src/xr/numbers.js';

// openNight uses Float32Array graph coordinates. The body hiding
// point is separate and stays at the source precision.
const eq=assert.deepEqual,h=nav.hides[16],anchor=[nav.x[h.node],nav.y[h.node]].map(Math.fround);
const gap=([x,z],[a,b])=>Math.hypot(x-a,z-b),rounded=n=>+n.toFixed(2);

// Test the entire analytic head ellipse against the opaque edge,
// independent of which triangles survived. This uses only recorded
// camera poses and static geometry. A prompt rectangle is not its ink.
export function opening(shot,r,photo){
  const view=rules.stage.hide,spot=map.hides[16];
  eq([spot.code,spot.kind,spot.look,view.byKind,r.hide.look,r.hide.side],
    ['H17','shut',undefined,false,0,null]);
  const shell=makeHide({scene:new T.Scene(),view:()=>({...view,fov:rules.hand.fov})});
  shell.frame({spot:{...spot,i:16,z:spot.y,ez:spot.ey},eye:r.hide.place[1]});
  shell.mesh.updateMatrixWorld(true);
  eq(JSON.parse(JSON.stringify(shell.state)),r.hide);
  const {at,under,soft,dim}=r.hide,board=r.board;
  eq([board.yaw,board.z,board.wall,shell.mesh.material.depthTest],[0,at[2],'front',false]);
  const low=at[1]-under,black=low-soft.under,top=board.y+board.high/2;
  assert(Math.abs(black-top-XR.words.inSpot.gap)<1e-6);
  const eyes=shot.head.map((runs,i)=>{
    const c=camera(r,i),cast=new T.Raycaster(),from=c.position.toArray();
    const z=new T.Vector3(),uv=new T.Vector2(),samples=[];
    let blocked=0,fade=0,clear=0,below=0,overlap=0;
    for(const [start,length] of runs)for(let u=start;u<start+length;u++){
      const x=u%size,y=Math.floor(u/size);
      cast.setFromCamera(uv.set(2*(x+.5)/size-1,1-2*(y+.5)/size),c);
      const {ray}=cast;
      const alpha=opacity(shell.mesh,from,ray.at(10,z).toArray());
      const point=ray.at((at[2]-from[2])/ray.direction.z,z),py=point.y;
      const dx=point.x-at[0],d=py-black,layer=bucket(alpha);
      if(layer==='black')blocked++;else if(layer==='edge')fade++;else clear++;
      if(dx>=-r.hide.left&&dx<=r.hide.right&&py<=at[1]){
        const expected=dim+(1-dim)*Math.min(1,Math.max(0,(low-py)/soft.under));
        assert(Math.abs(expected-alpha)<1e-5);
      }
      if(d<0){eq(layer,'black');below++;}
      if(Math.abs(point.x-board.x)<=board.wide/2&&Math.abs(py-board.y)<=board.high/2)overlap++;
      samples.push([u,d,layer]);
    }
    const count=samples.length,head=photo.eyes[i].inside;
    eq([count,blocked+fade+clear],[photo.eyes[i].projected,count]);
    const ys=samples.map(a=>a[1]*1000);
    return {count,clear,fade,blocked,below,overlap,head,mmAboveBlack:count?[Math.min(...ys),Math.max(...ys)]:null,
      seal:hash(samples)};
  });
  return {k:shot.step,t:r.t,low,black,top,eyes};
}

export async function savedOpening(dir,ref){
  const {v,p,photos,proof}=await inspect(dir,ref);
  eq(p.mode,'slow');
  const rows=[];
  for(const [j,s] of v.shots.entries())if([12125,12185,12245].includes(s.step)){
    const r=v.log[s.index];eq([r.game.phase,r.veil.cut,r.player.hidden],['hidden',0,'H17']);
    rows.push(opening(s,r,photos[j]));
  }
  eq(rows.map(t=>t.t),[202,203,204]);
  for(const [i,r] of rows.entries())for(const e of r.eyes){
    assert(e.count>0);
    if(i===1)eq([e.below,e.blocked,e.head],[e.count,e.count,0]);
    else assert(e.head>0&&e.clear+e.fade>0);
  }
  return {visit:proof.visit,rows,seal:hash(rows)};
}
// Same immutable-room test as R508. Glass has depthWrite off.
async function opaque(v){
  const room=JSON.parse(read('data/rooms.json')).antiq;
  const bytes=read('public/'+room.file),stamp=sha(bytes);
  eq([stamp,bytes.length],[room.sha256,room.bytes]);
  eq(v.requests.filter(r=>r.key===room.file).map(r=>[r.hash,r.n,r.status]),[[stamp,bytes.length,200]]);
  const meta=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)));
  eq([meta.textures,meta.images,meta.buffers.map(b=>b.uri)],[undefined,undefined,[undefined]]);
  const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
  scene.updateMatrixWorld(true);
  const seen=[],faces=[];
  scene.traverse(m=>{
    if(!m.isMesh)return;
    const name=m.name;seen.push(name);
    // rooms.js draws the glass separately, with no depth write. Use
    // front faces only. Never infer a blocked view from the floor plan.
    if(name==='antiq_case')return;
    assert(/^antiq_(floor|metal|wood|plaster)$/.test(name));
    const pos=m.geometry.getAttribute('position'),ix=m.geometry.index;
    eq(ix.count%3,0);
    const points=Array.from({length:pos.count},(_,j)=>new T.Vector3().fromBufferAttribute(pos,j).applyMatrix4(m.matrixWorld));
    for(let i=0;i<ix.count;i+=3){
      const [a,b,c]=[0,1,2].map(j=>points[ix.getX(i+j)]);
      faces.push({a,b,c,name,box:new T.Box3().setFromPoints([a,b,c])});
    }
  });
  eq(seen.sort(),['antiq_case','antiq_floor','antiq_metal','antiq_plaster','antiq_wood']);
  return {stamp,faces};
}

// Verify the complete analytic head projection (including hidden and
// back-facing points). This is a pose test, NOT a visible pixel count.
function projected(c,mesh,encoded){
  const inv=mesh.matrixWorld.clone().invert(),o=c.position.clone().applyMatrix4(inv);
  const k=o.lengthSq()-1,d=new T.Vector3(),hits=[];
  const transform=inv.clone().multiply(c.matrixWorld).multiply(c.projectionMatrixInverse);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    d.set(2*(x+.5)/size-1,1-2*(y+.5)/size,.5).applyMatrix4(transform).sub(o);
    const b=o.dot(d);
    if(b<0&&b*b>=d.lengthSq()*k)hits.push(y*size+x);
  }
  eq(hits,encoded.flatMap(([a,n])=>Array.from({length:n},(_,j)=>a+j)));
  return hits.length;
}

// Trace only the nearest front-facing part on a ray, as in R494/R496.
// The interior is overlaid without a depth test. Trace it to its own
// wall, not just to the paw. Compare normal and omitted RGB at the very
// same pixel. Don't infer recognition from colour changes or geometry.
function trace({r,shot,normal,absent,photo},rig,faces,pane,i){
  const c=camera(r,i),at=c.position.toArray(),parts=pieces(rig),meshes=[...parts.keys()];
  const box=new T.Box3().setFromObject(rig.root,true),range=span(box,c);
  const targetBox=box.clone().expandByPoint(c.position).expandByScalar(1e-6);
  const walls=faces.filter(f=>f.box.intersectsBox(targetBox));
  const cast=new T.Raycaster(),pt=new T.Vector3(),uv=new T.Vector2(),forward=c.getWorldDirection(new T.Vector3());
  const head=projected(c,rig.head,shot.head[i]);
  const analytic=photo.eyes[i];eq(head,analytic.projected);
  const sites={black:0,edge:0,pane:0},open={torso:0,legs:0,head:0,jaw:0,ears:0};
  const changed={wall:0,...sites},wallTypes={},witness=[];
  let nearest=null,total=0,wall=0;
  if(range){
    const [left,right,top,bottom]=range;
    for(let y=top;y<=bottom;y++)for(let x=left;x<=right;x++){
      cast.setFromCamera(uv.set(2*(x+.5)/size-1,1-2*(y+.5)/size),c);
      const ray=cast.ray,scale=ray.direction.dot(forward);
      cast.near=c.near/scale;cast.far=c.far/scale;
      const hit=cast.intersectObjects(meshes,false)[0];
      if(!hit)continue;
      const part=parts.get(hit.object);total++;
      nearest=Math.min(nearest??Infinity,hit.distance);
      let limit=hit.distance-1e-6,block=null;
      for(const f of walls){
        if(!ray.intersectsBox(f.box)||!ray.intersectTriangle(f.a,f.b,f.c,true,pt))continue;
        const dist=pt.distanceTo(ray.origin);
        if(dist>=cast.near&&dist<limit){limit=dist;block=f.name;}
      }
      let layer;
      if(block){
        layer='wall';wall++;wallTypes[block]=(wallTypes[block]??0)+1;
      }else{
        layer=bucket(opacity(pane,at,ray.at(10,pt).toArray()));
        sites[layer]++;if(layer==='pane')open[part]++;
      }
      const off=3*((2*y+i)*size+x);
      const delta=normal[off]!==absent[off]||normal[off+1]!==absent[off+1]||normal[off+2]!==absent[off+2];
      changed[layer]+=Number(delta);
      witness.push([x,y,part,block,layer,delta]);
    }
  }
  const sum=v=>Object.values(v).reduce((s,n)=>s+n,0);
  eq([sum(sites)+wall,sum(wallTypes),sum(open)],[total,wall,sites.pane]);
  const outside=analytic.changed-sum(changed);assert(outside>=0);
  return {head,total,wall,wallTypes,sites,open,changed,outside,nearest,
    rgb:analytic.changed,headDelta:analytic.inside,threshold:analytic.grid.clears,proof:hash(witness)};
}

export async function windowStudy(dir,ref){
  const {v,p,proof,photos}=await inspect(dir,ref);
  eq([v.eye,h.code,h.node,hz,rules.stage.hide.byKind],[size,'H17',5603,60,false]);
  assert(['slow','soft'].includes(p.mode));
  const env=await engine(),{buildCreatures}=await import('../../src/creatures/standins.js');
  const actors=buildCreatures(map,rules),{stamp,faces}=await opaque(v);
  const view=rules.stage.hide,pane=env.api.makeHide({scene:new T.Scene(),view:()=>({
    band:view.band,dim:view.dim,upright:!!view.upright,fov:rules.hand.fov})});
  const marks=new Map(),views=[],samples=[];
  for(const [i,shot] of v.shots.entries()){
    const r=v.log[shot.index],k=r.game.steps;
    if(r.game.phase!=='hidden')continue;
    eq([k,r.game.hidden,r.hide.on,r.actors[2].id],[shot.step,16,true,'listener']);
    const [normal,absent,again]=await unpack(shot,x=>read(dir+'/'+x),size);
    assert(normal.equals(again));eq(sha(normal),photos[i].rgb);
    marks.set(k,{r,shot,normal,absent,photo:photos[i]});
  }
  let game,last=0;
  function observe(){
    const s=game?.session,b=game?.body.state,k=b?.steps;
    if(!s||k===last)return;
    eq(k,++last);
    const pose=a=>[0,1,2].map(i=>s.creature(i,a));
    const at=pose(1),t=at[2].heard;actors.step(at,t<0?null:[nav.x[t],nav.y[t]]);
    if(b.phase!=='hidden'||k<p.hidden)return;
    const shown=pose(0),c=shown[2],n=s.night,rule=n.posOf(n.C[2]),body=[b.x,b.z];
    eq([b.hidden,n.P.hidden,n.P.node,n.P.px,n.P.py,s.over,c.id,c.awake],[16,16,h.node,...anchor,false,'listener',true]);
    eq(body,[h.x,h.y]);
    const root=[c.x,c.z],path=n.C[2].dP;
    const row={k,t:n.t,mode:c.mode,path,rule,body,root,ruleToBody:gap(rule,body),rootToBody:gap(root,body)};
    samples.push(row);
    if(!marks.has(k))return;
    const frame=marks.get(k),{r}=frame;
    eq([n.t,c.mode,...body,...rule.map(rounded)],[r.t,r.actors[2].mode,r.game.x,r.game.z,r.actors[2].x,r.actors[2].z]);
    actors.place(shown);actors.group.updateMatrixWorld(true);
    const rig=actors.rigs[2];
    eq([r.figures[2].shown,r.figures[2].at],[true,rig.root.position.toArray().map(rounded)]);
    const spot=game.body.hides[b.hidden];
    pane.frame({spot,eye:r.hide.place[1]});pane.mesh.updateMatrixWorld(true);
    const clean=({look,...state})=>state;
    eq(clean(pane.state),clean(r.hide));
    assert(Math.abs(pane.state.look*180/Math.PI-r.hide.look)<.001);
    const eyes=[0,1].map(i=>trace(frame,rig,faces,pane.mesh,i));
    views.push({...row,head:[r.head.x,r.head.y,r.head.z],fade:r.veil.cut,eyes});
  }
  function makeHands(o){
    assert(!game);game=o.game;const hands=env.api.makeHands(o);
    return {...hands,rest(...args){const x=hands.rest(...args);observe();return x;}};
  }
  actors.reset();
  const session=follow({...env,api:{...env.api,makeHands}},p.payload.rows);
  observe();
  const replay=compare(session,v,p);
  eq([samples.length,samples[0].k,samples.at(-1).k,last],[p.end-p.hidden+1,p.hidden,p.end,p.end]);
  eq(views.map(v=>v.k),[...marks.keys()]);
  const min=(list,key)=>list.reduce((a,b)=>a[key]<=b[key]?a:b);
  const pick=q=>{const {eyes,...brief}=q;return brief;};
  const firstZero=samples.find(r=>r.path===0);
  if(p.mode==='slow'){
    assert(firstZero&&firstZero.ruleToBody>0);
    eq([firstZero.t,firstZero.rule,proof.story.cover.t],[203,anchor,firstZero.t]);
  }else assert(!firstZero);
  return {views,summary:{mode:p.mode,files:proof.visit,room:stamp,triangles:faces.length,anchor,hiding:[h.x,h.y],
    commands:p.commands,decisions:replay.decisions,steps:samples.length,recorded:views.length,firstZero,
    closestRoot:min(samples,'rootToBody'),closestPhoto:pick(min(views,'rootToBody')),
    withHead:views.filter(x=>x.eyes.every(y=>y.headDelta)).map(x=>x.k),
    stepsHash:hash(samples),observed:hash(views)}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  if(process.argv[2]==='--opening'){
    const [before,dir,...extra]=process.argv.slice(3);eq(extra,[]);
    console.log('Aperture',JSON.stringify(await savedOpening(dir,prior(before))));
  }else{
  const [before,...dirs]=process.argv.slice(2),ref=prior(before);
  assert(dirs.length===1||dirs.length===2);
  for(const dir of dirs){
    const {views,summary}=await windowStudy(dir,ref);
    for(const row of views)console.log('Window',summary.mode,JSON.stringify(row));
    console.log('Approach',JSON.stringify(summary));
  }
  }
}
