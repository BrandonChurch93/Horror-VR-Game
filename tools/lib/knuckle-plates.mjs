// R800. Use the same posed surfaces as the contact probe. Two work
// light studies of the exposed mechanism, then the actual replay lenses.
// node tools/lib/knuckle-plates.mjs labels
// node --max-old-space-size=3900 tools/lib/knuckle-plates.mjs write|read|delivered out/work/knuckle557
import assert from 'node:assert/strict';
import {fork} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {Box3,Plane,Triangle,Vector3} from 'three';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {light,views} from './caddy-light.mjs';
import {run} from './knuckle-test.mjs';

const eq=assert.deepStrictEqual,V=()=>new Vector3();
const renderer='H22 controller replays. Work light on the moving front alone with both hands and torch. Stereo depth at the actual guard lenses for the Listener catch. Not game lighting, a headset capture or an installed change.';
export const spec=[
  [1785,'Right glove pulling the office locker crank under a work light',[
    ['rest','Right hand   /   Outside grip','Work light   ·   At rest',false],
    ['pull','Glove clips the crank','Work light   ·   200 mm',true],
    ['enter','Glove lets go   /   Doors fold','Work light   ·   Before black',false]]],
  [1786,'Left glove pushing out of the office locker under a work light',[
    ['inside','Left hand   /   Inside grip','Work light   ·   At rest',false],
    ['push','Glove clips the plunger','Work light   ·   150 mm',true],
    ['exit','Glove clears the edge','Work light   ·   Before black',false]]],
  [1787,'The Listener lunging at the flashlight in stereo depth',[
    ['lunge','Listener   /   Doors opening','Stereo depth   ·   0.15 s',false],
    ['jaw','Jaw crosses the flashlight','Stereo depth   ·   Step 20',true]]]
];
// Close views share the same lens across each stroke. Pull back only
// for the release. The wall behind the doors is left out on both sides.
const lamps={
  outside:[[21.275,1.046,39.095],[-.56,.223,-.66],.385],
  inside:[[21.11,1.244,39.101],[.34,-.135,.65],.362],
  enter:[[21.18,1.075,39.21],[.22,.64,-1.86],1.137],
  exit:[[21.2,1.14,39.07],[.15,.55,1.89],1.126]
};
const tins={west:[.092,.138,.201],centre:[.083,.215,.244],east:[.092,.138,.201],
  sockets:[.206,.163,.112],crank:[.443,.237,.074],pull:[.74,.343,.086],
  push0:[.76,.352,.091],push1:[.76,.352,.091],shaft0:[.43,.238,.082],shaft1:[.43,.238,.082],
  torch:[.068,.092,.123],'hand: left':[.591,.492,.356],'hand: right':[.591,.492,.356]};

// The reader shares each source vertex within one draw and reverses
// triangles for mirrored hands. Sum area-weighted normals on cloth
// only. Carry the actual red/green wear attributes along with the pose.
function surface(draw,eye){
  const {name,piece=name,faces,g,world}=draw,cloth=name.startsWith('hand: ');
  const pts=[],idx=[],sum=new Map(),c=cloth&&g.attributes.color;
  const mirrored=cloth&&world.determinant()<0;
  const normal=([a,b,d])=>V().subVectors(b,a).cross(V().subVectors(d,a));
  if(cloth){
    eq(g.index.count,faces.length*3);assert(c);
    for(const {tri} of faces){
      const n=normal(tri);
      for(const p of tri){if(!sum.has(p))sum.set(p,V());sum.get(p).add(n);}
    }
    for(const v of sum.values())v.normalize();
  }
  let flipped=0,zero=0;
  for(const [j,{tri}] of faces.entries()){
    const n=normal(tri);
    if(n.lengthSq()<=1e-20){zero++;continue;}
    n.normalize();
    // Face the view's copy of each hard surface toward the lamp
    // camera; otherwise opposite skins flicker on a single sheet.
    if(!cloth&&n.dot(V().subVectors(eye,tri[0]))<0){n.negate();flipped++;}
    for(const [i,p] of tri.entries()){
      const k=cloth&&g.index.getX(3*j+(mirrored&&i?3-i:i));
      const v=cloth&&sum.get(p).lengthSq()>.99?sum.get(p):n;
      idx.push(pts.length);
      pts.push([...p.toArray(),...v.toArray(),cloth?c.getX(k):0,cloth?c.getY(k):0]);
    }
  }
  assert(tins[piece]&&idx.length);eq(idx.length/3+zero,faces.length);
  return {obj:true,part:cloth?'glove':'metal',surface:piece,piece,tint:tins[piece],pts,idx,flipped,zero};
}
// A touching pair of surface triangles cannot distinguish a resting
// finger from one inside the metal. Clip the actual skinned triangles
// against the main, closed 12-sided barrel, not a smooth proxy, hollow
// glove or the decorative rings. Inset each plane equally. The deepest
// feasible inset is a lower bound on overlap, NOT a wrist correction.
function intrusion(raw,pieces,view){
  const name=view==='outside'?'pull':'push0';
  const metal=pieces.find(o=>o.name===name),hand=raw.world.find(o=>o.name==='hand: left');
  // hardware() emits the barrel first, then four separate raised rings.
  eq(metal.faces.length,5*48);
  const barrel=metal.faces.slice(0,48),vertices=barrel.flatMap(f=>f.tri);
  const box=new Box3().setFromPoints(vertices),at=box.getCenter(V());
  const planes=barrel.map(({tri})=>{
    const p=new Plane().setFromCoplanarPoints(...tri);
    if(p.distanceToPoint(at)>0)p.negate();
    assert(p.distanceToPoint(at)<-.01&&vertices.every(v=>p.distanceToPoint(v)<1e-8));
    return p;
  });
  const candidates=[];
  for(const [face,{tri}] of hand.faces.entries()){
    if(box.intersectsTriangle(new Triangle(...tri)))candidates.push({face,tri});
  }
  function witness(r){
    for(const {face,tri} of candidates){
      let poly=tri;
      for(const p of planes){
        const out=[];
        for(const [i,a] of poly.entries()){
          const b=poly[(i+1)%poly.length],u=p.distanceToPoint(a)+r,v=p.distanceToPoint(b)+r;
          if(u<=0)out.push(a);
          if(u*v<0)out.push(a.clone().lerp(b,u/(u-v)));
        }
        poly=out;if(!poly.length)break;
      }
      if(poly.length)return {face,point:poly[0]};
    }
    return null;
  }
  // Search in integral hundredths of a millimetre. Verify the point
  // lies on the posed face AND inside every half-space at that inset.
  let lo=0,hi=2000;eq(witness(hi/1e5),null);
  while(hi>lo+1){
    const mid=(lo+hi)>>1;
    if(witness(mid/1e5))lo=mid;else hi=mid;
  }
  const found=witness(lo/1e5);
  if(!found)return {name,mm:0,face:null};
  const {face,point}=found,t=new Triangle(...hand.faces[face].tri);
  assert(t.closestPointToPoint(point,V()).distanceTo(point)<1e-8);
  assert(planes.every(p=>p.distanceToPoint(point)<=-lo/1e5+1e-10));
  return {name,mm:lo/100,face,point:point.toArray()};
}
function capture({raw,row,pieces},view){
  const [aim,offset]=lamps[view],eye=V().fromArray(aim).add(V().fromArray(offset));
  const glove=raw.world.filter(o=>['hand: left','hand: right','torch'].includes(o.name)).map(o=>surface(o,eye));
  const prop=pieces.map(p=>surface(p,eye));
  eq([glove.length,prop.length,row.fade,row.burst],[3,10,0,0]);eq(row.steel,{});eq(row.frame,{});
  const shape=[...glove,...prop].map(p=>[p.piece,p.idx.length/3,p.zero,p.flipped,hash(p)]);
  const overlap=row.gripError===null?null:intrusion(raw,pieces,view);
  if(overlap)console.log('Inside metal',row.step,JSON.stringify(overlap));
  // The shared raster keeps pre-room IDs only when given a room pass.
  // Supply an empty layer, as for the vents. No extra geometry or pixels.
  const base=[{obj:false,part:'backdrop',surface:'air',piece:'empty',pts:[],idx:[]}];
  return {glove,prop,deck:[],base,notes:{step:row.step,fold:row.fold,travel:row.travel,grip:row.grip,overlap,shape}};
}
const studiesByTake={
  heard:[[0,'rest','outside'],[49,'pull','outside'],[60,'enter','enter'],['c9','lunge'],['c20','jaw']],
  exitL:[[0,'inside','inside'],[24,'push','inside'],[35,'exit','exit']]
};
async function renderTake(key){
    assert(Object.hasOwn(studiesByTake,key));
    const frames=studiesByTake[key],images=new Map();
    const wanted=frames.map(([tag])=>tag),studies=[];
    const result=await run(key,(tag,q)=>{
      const {row,pair,controls}=q,[,id,view]=frames.find(([t])=>t===tag);
      eq(row.fade,0);
      if(view){
        assert(!pair);eq(row.phase,'night');
        if(id===view&&['enter','exit'].includes(id)){
          assert(row.fold!==0);eq(row.gripError,null);eq(row.grip,{});
        }else{
          assert(row.gripError!==null&&row.gripError<1e-8);
          assert(row.grip['hand: left/'+(key==='heard'?'pull':'push0')]);
          eq(row.travel,[id==='pull'?200:0,id==='push'?150:0,0]);
        }
        studies.push({id,view,scene:capture(q,view)});
      }else{
        eq([row.phase,row.elapsed,hz],['caught',id==='jaw'?20:9,60]);
        eq(row.steel,{});eq(row.other,{});eq(row.grip,{});
        if(id==='jaw')assert(row.gear['jaw/torch']);
        const {eyes,gear,burst,view,actor,elapsed}=row;
        assert(eyes.every(e=>e.m.clear>(e.leak.head??0)));
        images.set(id,{pixels:pair,notes:{elapsed,view,actor,burst,eyes,gear,controls}});
        console.log('Stereo',id,elapsed,eyes.map(e=>e.m.clear-(e.leak.head??0)),sha(pair));
      }
    },wanted,{picturesOnly:true});
    eq([result.proof.stamp,result.selected.length],['986d467e436bea58369af3b6ee540244ec89547d428ecf1b62e970a5fa7e5a13',frames.length]);
    for(const {id,view,scene} of studies){
      const k='knuckle:'+view;
      assert(!Object.hasOwn(views,k));views[k]=lamps[view];
      try{
        const q=await light(scene,k,false,1280,640),counts=q.notes.coverage.pieces;
        eq(q.notes.coverage.obstacles,{});
        eq(q.notes.coverage.seen,q.notes.coverage.footprint);
        assert(counts['hand: left']>0&&counts.centre>0);
        if(view==='outside')assert(counts.pull>0);
        if(view==='inside')assert(counts.push0>0);
        images.set(id,q);
        console.log('Study',id,q.notes.step,q.notes.fold,JSON.stringify(counts),sha(q.pixels));
      }finally{delete views[k];}
    }
    return {images,tape:{...result,wanted}};
}
// These are different games from the title, using the 38-asset and
// 36-asset fixtures respectively. Both require a cold hand cache and
// check both source GLBs. Never clear a cache in the game or combine
// the two pools. Only one replay runs at a time. Transfer in memory.
function fresh(key){
  return new Promise((resolve,reject)=>{
    const p=fork(new URL(import.meta.url),['take',key],{serialization:'advanced'});
    let result;
    p.once('error',reject);
    p.on('message',m=>{if(result)reject(new Error('Extra take '+key));result=m;});
    p.once('exit',(code,signal)=>{
      if(code||signal||!result)return reject(new Error('Incomplete take '+key+': '+(signal??code)));
      resolve(result);
    });
  });
}
async function replay(){
  const images=new Map(),tapes={};
  for(const [key,frames] of Object.entries(studiesByTake)){
    const {images:batch,tape}=await fresh(key);
    eq(tape.key,key);eq(tape.wanted,frames.map(f=>f[0]));
    eq(batch.size,frames.length);tapes[key]=tape;
    for(const [,id] of frames){
      const q=batch.get(id);
      assert(!images.has(id)&&Buffer.isBuffer(q.pixels));
      eq(q.pixels.length,1280*640*3);
      images.set(id,q);
    }
  }
  const evidence={renderer,lamps,tapes};console.log('Matched',hash(evidence));return {images,evidence};
}
export function plates(op,dest='out/work/knuckle557'){
  if(op==='labels'){for(const item of spec)console.log('Labels',item[0],labels(item).length);return;}
  return assemble(op,dest,spec,replay);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dest,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='take'){
    assert(process.connected);
    const data=await renderTake(dest);
    await new Promise((ok,no)=>process.send(data,e=>e?no(e):ok()));
    process.disconnect();
  }else await plates(op,dest);
}
