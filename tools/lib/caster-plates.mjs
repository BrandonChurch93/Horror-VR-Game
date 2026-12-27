// R784. Matched laboratory views from two controller replays. Keep
// the measuring stick out of the game and out of the second picture.
// node tools/lib/caster-plates.mjs labels|framing
// node tools/lib/caster-plates.mjs write|read|delivered out/work/plates541
import assert from 'node:assert/strict';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {serialize,deserialize} from 'node:v8';
import * as T from 'three';
import sharp from 'sharp';
import {hash,sha,rules} from './listener-walk.mjs';
import {prepare} from './tins-route.mjs';
import {lab} from './matins-room.mjs';
import {chair,pose} from './swivel-object.mjs';
import {mm} from './swivel-clearance.mjs';
import {pair} from './caster-check.mjs';
import {fit} from './caster-space.mjs';
import {night} from './caster-night.mjs';
import {raster,count} from './vessel-raster.mjs';
import {assemble,bounds,expose,labels} from './alms-plates.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p);
export const renderer='Security office inspection light. Amber gauge: the walking grid footprint, not a visible player. Second sheet: left glove and mugs from the full night. Not game lighting or a headset capture.';
export const spec=[
  [1741,'Silent approach to the fixed and rolling office chair with the guard marked in amber',[
    ['fixed','Before   /   Guard crosses the seat','Work light   ·   153',true],
    ['free','Same sneak   /   Chair rolls clear','Work light   ·   153',false]]],
  [1742,'Left glove carrying the mugs past the office chair under a work light',[
    ['pass','Passing the chair with the mugs','Work light   ·   41688',false],
    ['wind','Winding up for the throw','Work light   ·   41737',false]]]
];
// x, y, z in world metres. The camera stays put for the A/B.
const views={
  centre:[[22.80,.54,36.44],[-.86,1.35,-2.16],1.62],
  pass:[[22.71,.67,36.34],[-1.26,.92,-1.89],1.91],
  wind:[[22.34,.96,36.355],[-.94,.59,-1.68],.81]
};

// Freeze the actual vertices and source triangles while N30 is in
// the scene. The glove is skinned; N31 has one live instance.
function pieces(mesh,part,mat=mesh.matrixWorld,tint){
  const cloth=mesh.isSkinnedMesh;
  let g=mesh.geometry;
  if(cloth){
    g=g.clone();mesh.skeleton.update();
    const p=g.attributes.position,v=V();
    for(let j=0;j<p.count;j++){
      mesh.getVertexPosition(j,v);p.setXYZ(j,v.x,v.y,v.z);
    }
    g.computeVertexNormals();
  }
  const {position:p,normal:n,color:c}=g.attributes,index=g.index;
  const rgb=tint??mesh.material.color.toArray(),N=new T.Matrix3().getNormalMatrix(mat);
  const list=part==='chair'?mesh.userData.parts:[{piece:part,start:0,end:p.count,first:0,count:index.count}];
  const groups=[],a=V(),b=V();let total=0;
  for(const {piece,start,end,first,count} of list){
    const paint=part==='chair'?[c.getX(start),c.getY(start),c.getZ(start)]:rgb;
    const pts=[],idx=[];
    for(let j=start;j<end;j++){
      a.fromBufferAttribute(p,j).applyMatrix4(mat);b.fromBufferAttribute(n,j).applyNormalMatrix(N);
      pts.push([a.x,a.y,a.z,b.x,b.y,b.z,cloth?c.getX(j):0,cloth?c.getY(j):0]);
    }
    for(let j=first;j<first+count;j++){
      const i=index.getX(j);assert(i>=start&&i<end);idx.push(i-start);
    }
    groups.push({part,piece,surface:piece,obj:part!=='floor',tint:paint,pts,idx});total+=count;
  }
  eq(total,index.count);if(cloth)g.dispose();return groups;
}
export function gauge(x,z,marks=11){
  const r=rules.hand.body,parts=[];
  // Dark 10 cm graduations break up the occlusion. All faces share
  // the exact same footprint; the top is just above the chair back.
  eq(r,.04);assert(Number.isInteger(marks)&&marks>0&&marks<=11);
  let lo=0;
  for(let j=1;j<=marks;j++){
    const hi=j/10;
    for(const [y,c] of [[hi-.005,[1,.315,.037]],[hi,[.21,.075,.013]]]){
      const g=new T.BoxGeometry(r*2,y-lo,r*2);
      const mat=new T.Matrix4().makeTranslation(x,(lo+y)/2,z);
      parts.push(...pieces({geometry:g},'gauge',mat,c));g.dispose();lo=y;
    }
  }
  return parts;
}
export function freeze(q,model,axis){
  const {b,scene,stock}=q,{root}=model;
  const floor=scene.getObjectByName('office_floor');
  assert(floor.visible&&floor.isMesh);
  const prop=root.children.flatMap(m=>pieces(m,'chair'));
  const base=pieces(floor,'floor'),glove=[];
  const triangles=prop.reduce((s,r)=>s+r.idx.length/3,0);
  const foot=Math.min(...prop.flatMap(r=>r.pts.map(p=>p[1])));
  eq([root.children.length,triangles],[7,14376]);assert(Math.abs(foot)<2e-6);
  const notes={step:b.steps,guard:[b.x,b.z],home:stock.home,foot,triangles,
    prop:hash(prop),floor:hash(base),world:root.children.map(m=>m.matrixWorld.toArray()),
    roll:mm(Math.hypot(root.position.x-stock.home.x,root.position.z-stock.home.z))};
  if(axis){
    const ray=new T.Raycaster(V(b.x,1.6,b.z),V(0,-1,0),.01,1.6);
    const hit=ray.intersectObject(root,true)[0];
    notes.contact=hit?hit.object.userData.parts.find(r=>hit.faceIndex*3>=r.first&&hit.faceIndex*3<r.first+r.count).piece:null;
    const marker=gauge(b.x,b.z);notes.marker=hash(marker);glove.push(...marker);
  }else{
    const hand=scene.getObjectByName('hand: left'),cups=scene.getObjectByName('copies: mugs crock');
    eq([hand.isSkinnedMesh,hand.visible,cups.isInstancedMesh,cups.visible,cups.count,b.holding],[true,true,true,true,1,30]);
    const m=new T.Matrix4();cups.getMatrixAt(0,m);m.premultiply(cups.matrixWorld);
    assert(m.determinant()!==0);
    const held=pieces(cups,'mugs',m),fingers=pieces(hand,'glove');
    eq([held[0].pts.length,held[0].idx.length],[1568,2352]);
    notes.cups=hash(held);notes.grip=hash(fingers);notes.transform=m.toArray();
    glove.push(...held,...fingers);
  }
  return {prop,base,glove,deck:[],notes};
}
function check(id,edge,c){
  const axis=['fixed','free'].includes(id);
  eq(c.obstacles,{});eq(c.seen,c.footprint);
  for(const k of axis?['seat','wheel','gauge']:['mugs','glove','welt'])assert(c.pieces[k]>0,id+' '+k);
  assert(edge.x<.98&&edge.y<.98,id+' edge '+JSON.stringify(edge));
}
// Each test fixture must load the two shipped glove files from cold.
// Freeze the short replay in a separate JS realm with its own cache.
// This command does not render anything. It exits before lab() starts.
async function silent(){
  const pool=await prepare('N29',true),model=chair(),original=chair(),room=fit(pool,model);
  let before,after;
  const quiet=await pair(pool,model,room,'sneakIn','left',t=>{
    if(t.b.steps!==153)return;
    eq([t.age,t.b.x,mm(t.b.z)],[null,23,36350]);
    pose(original,t.stock.home,0);
    before=freeze(t,original,true);after=freeze(t,t.model,true);
    for(const key of ['step','guard','marker','floor','home'])eq(before.notes[key],after.notes[key]);
    eq([before.notes.contact,before.notes.roll,after.notes.contact,after.notes.roll],['seat',0,null,469.518]);
  });
  eq(quiet.events.knocks,[]);assert(before&&after);
  return {quiet,before,after,room:hash(room.proof),assets:pool.assets};
}
async function replay(framing=false){
  const images=new Map(),shots=new Map(),hand='left';
  const add=(key,camera,source)=>{
    // The last row crops the chair deliberately, never the glove or
    // the stack. Only those two objects define its framing limit.
    const {lens,edge}=bounds(key==='wind'?{...source,prop:[]}:source,camera,views);
    assert(!shots.has(key));shots.set(key,{camera,source,edge});
    if(framing){
      const coverage=count(raster(lens,2560,1280,source.prop.concat(source.glove),source.base));
      const {gauge,mugs,glove,seat,wheel,welt}=coverage.pieces;
      console.log('Fit',key,source.notes.roll,JSON.stringify({edge,gauge,mugs,glove,seat,wheel,welt}));
      check(key,edge,coverage);
    }
  };
  const {quiet,before,after,room,assets}=deserialize(execFileSync(process.execPath,
    [fileURLToPath(import.meta.url),'snapshot'],{maxBuffer:32*1024**2,timeout:60000}));
  add('fixed','centre',before);add('free','centre',after);
  const loaded=await night(await lab(),hand,true,(t,ctx)=>{
    const id={41688:'pass',41737:'wind'}[ctx.k];if(!id)return;
    eq(t.age,null);add(id,id,freeze(t,t.model,false));
  });
  eq([...shots.keys()],['fixed','free','pass','wind']);
  if(framing)return;
  for(const [id,{source,camera,edge}] of shots){
    const pic=await expose(source,camera,false,views),n=pic.notes;
    check(id,edge,n.coverage);eq(n.coloured,0);n.edge=edge;images.set(id,pic);
    console.log('Light',id,n.step,n.roll,n.coverage.seen,sha(pic.pixels));
  }
  return {images,evidence:{renderer,views,hand,room,quiet,night:hash(loaded),assets}};
}
export function plates(op,dest='out/work/plates541'){
  if(op==='labels'){for(const page of spec)console.log('Labels',page[0],labels(page).length);return;}
  if(op==='framing')return replay(true);
  return assemble(op,dest,spec,replay);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...args]=process.argv.slice(2);eq(args,[]);
  if(op==='snapshot'){
    assert(dest===undefined&&!process.stdout.isTTY);
    process.stdout.write(serialize(await silent()));
  }else await plates(op,dest);
}
