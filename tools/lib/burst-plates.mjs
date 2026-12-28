// R799. The two locker halves in the controller replay, then the view
// past them. Capture the real transformed vertices before the next step.
// node tools/lib/burst-plates.mjs labels
// node --max-old-space-size=3900 tools/lib/burst-plates.mjs write|read|delivered out/work/burst556
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {PerspectiveCamera,Triangle,Vector3} from 'three';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {light,views} from './caddy-light.mjs';
import {fixtures} from './firstlight-run.mjs';
import {track} from './burst-test.mjs';

const eq=assert.deepStrictEqual,eye=640,V=(...p)=>new Vector3(...p);
const renderer='H22 catch replay. Two work lights on the same locker (right view without roof), then false-colour stereo depth. Not the museum lighting, a headset capture or an installed change.';
export const spec=[
  [1782,'Office locker swinging open from the front and above under a work light',[
    ['shut','Closed   /   Roof off at right','Work light   ·   0.00 s',false],
    ['half','Halfway   /   Opposite swings','Work light   ·   0.10 s',false],
    ['open','Open   /   The path inside','Work light   ·   0.20 s',false]]],
  [1783,'The Listener behind the fixed and swinging locker doors in stereo depth at 4x',[
    ['fixed','Fixed vents   /   Listener','Stereo depth 4x   ·   0.15 s',true],
    ['swing','Swinging doors   /   Same step','Stereo depth 4x   ·   0.15 s',false]]],
  [1784,'The Listener lunging through the open locker in stereo depth',[
    ['approach','Doors open   /   Listener','Stereo depth   ·   0.20 s',false],
    ['jaw','Jaw meets the left glove','Stereo depth   ·   0.30 s',true],
    ['impact','Head crosses the glove','Stereo depth   ·   0.35 s',true]]]
];
const lamps={
  outside:[[20.99,.91,39.08],[2.18,1.38,-3.51],3.2],
  overhead:[[21.18,.95,39.12],[-.56,3.96,-1.30],3.35]
};
function join(left,right){
  const out=Buffer.alloc(6*eye*eye);
  for(const [j,b] of [left,right].entries()){
    eq(b.length,3*eye*eye);
    for(let y=0;y<eye;y++)b.copy(out,(y*2+j)*eye*3,y*eye*3,(y+1)*eye*3);
  }
  return out;
}
// No actor, visor or extra panel in the technical view. Use the actual
// floor under the cabinet. Colours identify the two pieces of steel;
// face normals are from the transformed triangles, not the source pose.
function part(q,piece,tint){
  const pts=[],idx=[],n=V();
  for(const {tri} of q.faces){
    new Triangle(...tri).getNormal(n);
    assert(n.lengthSq()>.99);
    for(const p of tri){idx.push(pts.length);pts.push([...p.toArray(),...n.toArray(),0,0]);}
  }
  return {obj:piece!=='floor',part:piece==='floor'?'floor':'locker',surface:piece,piece,tint,pts,idx};
}
function capture({row,doors,walls}){
  const linked=part(doors[0],'linked',[.105,.21,.265]),east=part(doors[1],'east',[.34,.166,.076]);
  eq([linked.idx.length/3,east.idx.length/3],[700,406]);
  eq(walls.map(o=>o.name),['west','eastWall','roof','rear','floor']);
  const shell=walls.map(w=>part(w,w.name,[.087,.115,.149]));
  const floor=shell.pop(),prop=[linked,east,...shell];
  const notes={elapsed:row.elapsed,angle:row.angle,shapes:prop.map(p=>[p.piece,p.idx.length/3,hash(p)]),floor:hash(floor)};
  return {prop,base:[floor],deck:[],glove:[],notes};
}
async function lamp(scene,k){
  const key='burst:'+k;
  const [aim,offset,span]=lamps[k],at=V(...aim),eyeAt=V(...offset).add(at);
  // The work light shades both sides. Coincident skins with opposing
  // normals otherwise alternate bright and dark across a flat sheet.
  // Each triangle in part() owns three vertices. Face only this view's
  // copy toward its eye; never edit the rig, depth samples or floor.
  let facing=0;
  const prop=scene.prop.filter(p=>k!=='overhead'||p.piece!=='roof').map(p=>{
    const pts=p.pts.map(v=>v.slice());
    eq(p.idx.length,pts.length);assert(p.idx.every((v,i)=>v===i));
    for(let i=0;i<pts.length;i+=3){
      const [x,y,z,nx,ny,nz]=pts[i];
      if(nx*(eyeAt.x-x)+ny*(eyeAt.y-y)+nz*(eyeAt.z-z)>=0)continue;
      for(let j=i;j<i+3;j++)for(let d=3;d<6;d++)pts[j][d]*=-1;
      facing++;
    }
    return {...p,pts};
  });
  const camera=new PerspectiveCamera(360/Math.PI*Math.atan(.5*span/eyeAt.distanceTo(at)),1,.01,6);
  camera.position.copy(eyeAt);camera.lookAt(at);camera.updateMatrixWorld(true);
  for(const p of prop)for(const [x,y,z] of p.pts){
    const v=V(x,y,z).project(camera);
    assert(Math.abs(v.x)<.97&&Math.abs(v.y)<.97&&Math.abs(v.z)<1,k+' cut '+p.piece+' '+v.toArray());
  }
  assert(!Object.hasOwn(views,key));views[key]=lamps[k];
  try{
    const q=await light({...scene,prop},key,false,eye,eye);
    assert(facing>0);q.notes.facing=facing;
    const {coverage:c}=q.notes;
    assert(c.seen>0&&c.pieces.linked);
    if(k==='overhead')assert(!c.pieces.roof);
    eq(c.obstacles,{});
    return q;
  }finally{delete views[key];}
}
// Centre one window on the union of both eye pairs at the one matched
// instant. Never move it separately per eye or per version of the door.
function detail(views){
  const b=views.flatMap(v=>v.controls.map(c=>c.bounds)).filter(Boolean);
  eq(b.length,4);
  const edge=eye/4,axis=i=>{
    const lo=Math.min(...b.map(v=>v[i])),hi=Math.max(...b.map(v=>v[i+2]));
    const start=Math.max(0,Math.min(eye-edge,Math.floor((lo+hi+1-edge)/2)));
    assert(lo>=start&&hi<start+edge);return start;
  };
  return [axis(0),axis(1),edge,4];
}
function crop(src,[x,y,size,z]){
  eq([size*z,src.length],[eye,6*eye*eye]);
  const out=Buffer.alloc(src.length);
  for(let j=0;j<eye;j++)for(let i=0;i<2*eye;i++){
    const a=((y+Math.floor(j/z))*2*eye+Math.floor(i/eye)*eye+x+Math.floor(i%eye/z))*3;
    const k=(j*2*eye+i)*3;
    out[k]=src[a];out[k+1]=src[a+1];out[k+2]=src[a+2];
  }
  return out;
}
async function replay(){
  const f=await fixtures(),images=new Map(),surfaces=new Map();
  const {record,result,proof,arc}=await track(f,'turn',(tag,q)=>{
    const {row,original}=q,t=row.elapsed;
    eq([row.phase,row.fade,tag,hz],['caught',0,'c'+t,60]);
    const put=(key,v,front,window=null)=>{
      const pixels=window?crop(v.pair,window):v.pair;
      const sample={elapsed:t,step:row.step,seconds:t/hz,view:row.view,actor:row.actor,eyes:v.eyes,
        angle:front==='fixed'?0:row.angle,front,mask:v.controls,window,full:sha(v.pair)};
      assert(!images.has(key));images.set(key,{pixels,notes:sample});
      console.log('Stereo',key,sample.angle,window,sample.eyes.map(e=>e.m.clear-(e.leak.head??0)),sha(pixels));
    };
    const now={...q,eyes:row.eyes};
    if([0,6,12].includes(t))surfaces.set(['shut','half','open'][t/6],capture(q));
    if(t===9){
      const window=detail([original,now]);
      put('fixed',original,'fixed',window);put('swing',now,'moving',window);
    }else if(t>=12){
      if(t===18)assert(row.prop['jaw/hand: left']);
      if(t===21)assert(row.prop['head/hand: left']);
      put(({12:'approach',18:'jaw',21:'impact'})[t],now,'moving');
    }
  },['c0','c6','c9','c12','c18','c21']);
  const matched=['fixed','swing'].map(k=>images.get(k).notes);
  for(const k of ['elapsed','view','actor','step','window'])eq(matched[0][k],matched[1][k]);
  assert.notEqual(matched[0].full,matched[1].full);
  eq(matched.map(m=>m.eyes.map(e=>e.m.clear-(e.leak.head??0))),[[307,17],[2215,2219]]);
  eq([...surfaces.values()].map(s=>s.notes.angle),[0,45,90]);
  for(const [key,scene] of surfaces){
    const a=await lamp(scene,'outside'),b=await lamp(scene,'overhead');
    const pixels=join(a.pixels,b.pixels);
    images.set(key,{pixels,notes:{outside:a.notes,overhead:b.notes}});
    console.log('Work light',key,a.notes.coverage.pieces,b.notes.coverage.pieces,sha(pixels));
  }
  const evidence={renderer,lamps,proof,record,arc,full:result.full,restart:result.restart};
  console.log('Matched',hash(evidence));return {images,evidence};
}
export function plates(op,dest='out/work/burst556'){
  if(op==='labels'){for(const item of spec)console.log('Labels',item[0],labels(item).length);return;}
  return assemble(op,dest,spec,replay);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dest,...extra]=process.argv.slice(2);eq(extra,[]);await plates(op,dest);
}
