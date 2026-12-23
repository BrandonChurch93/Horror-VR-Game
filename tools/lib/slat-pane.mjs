// R601. How many of the head-region changes are already in the clear
// part of H14's fixed opening? Use the shell the game actually draws.
// Geometry and displayed RGB are two measurements, not predicted RGB.
// node tools/lib/slat-pane.mjs OLD_PREFIX NEW_PREFIX
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Scene,Vector2,Vector3,Raycaster,Ray} from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {XR} from '../../src/xr/numbers.js';
import {slat} from './board9-slat.mjs';
import {makeHide} from '../../src/xr/hide.js';
import {makeBody} from '../../src/game/body.js';
import {map,nav,world,rules,hash} from './listener-walk.mjs';
import {camera} from './amphora-sight.mjs';
import {opacity} from './van-xr-pane.mjs';
import {bucket} from './van-xr-motion.mjs';
import {paired,pixels} from './slat-check.mjs';
import {load,itinerary} from './passage-live.mjs';
import {loadCopy,stockIntact,room} from './slat-live.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(4);
const [before,after,...extra]=process.argv.slice(2);
eq(extra,[]);assert(before&&after&&before!==after);
const free=new Uint8Array(read('data/free.u8'));
const spot=makeBody({map,rules,nav,free,sight:world.sight}).hides[13],anchor=map.hides[13];
eq([anchor.code,spot.code,spot.kind,rules.stage.hide.byKind],['H14','H14','shut',false]);
const view=()=>({...rules.stage.hide,fov:rules.hand.fov});
const mesh=makeHide({scene:new Scene(),view});
mesh.frame({spot,eye:anchor.eye});mesh.mesh.updateMatrixWorld(true);
// atan2 can produce -0 along -Z; the recorded JSON stores plain 0.
// At H14 the look is exactly zero in both degrees and radians.
assert(mesh.state.look===0);
const panel={...mesh.state,look:0};
eq([panel.on,panel.look,panel.side,mesh.mesh.material.depthTest],[true,0,null,false]);

// A target for a separate test, not a fix. Work from the crate alone,
// before reading any patrol, picture or projected creature. Cut the
// actual bevels at resting eye x and project onto the fixed front plane.
// On a straight segment in front of the eye the extreme slopes occur
// at its endpoints. Trace just either side to check both boundaries.
async function woodSection(){
  const {bytes}=slat(read('public/'+room));
  const buffer=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength);
  const {scene}=await new GLTFLoader().parseAsync(buffer,'');
  scene.updateMatrixWorld(true);
  const [cx,cy,cz]=panel.place,far=cz-panel.at[2],span=XR.hide.side.eyes;
  const front=map.furn.find(f=>f.id===anchor.obj).y0;
  eq([cx,cy,cz,far,span,front],[16.2,1.48,39,.5,.063,38.2]);
  const part=scene.getObjectByName('sculpture_boards'),g=part.geometry,P=g.attributes.position;
  const at=i=>new Vector3().fromBufferAttribute(P,g.index?g.index.getX(i):i).applyMatrix4(part.matrixWorld);
  const tris=[];
  for(let i=0;i<(g.index?.count??P.count);i+=3){
    const t=[at(i),at(i+1),at(i+2)];
    if(t[0].equals(t[1])||!t.every(v=>v.z>=front-.0001&&v.z<panel.at[2]))continue;
    if(t.some(v=>v.x>=cx-span/2)&&t.some(v=>v.x<=cx+span/2))tris.push(t);
  }
  const limits=[-1,0,1].map(sign=>{
    const x=cx+sign*span/2,eye=new Vector3(x,cy,cz);
    let low=-Infinity,high=Infinity;
    for(const t of tris){
      const section=[];
      for(let j=0;j<3;j++){
        const a=t[j],b=t[(j+1)%3];
        if(a.x===x)section.push(a);
        if((a.x-x)*(b.x-x)<0)section.push(a.clone().lerp(b,(x-a.x)/(b.x-a.x)));
      }
      if(!section.length)continue;
      const h=section.map(q=>(q.y-cy)*far/(cz-q.z));
      if(Math.max(...h)<panel.over)low=Math.max(low,...h);
      else {assert(Math.min(...h)>panel.over);high=Math.min(high,...h);}
    }
    assert(Number.isFinite(low)&&Number.isFinite(high)&&low<high);
    const blocked=h=>{
      const r=new Ray(eye,new Vector3(0,h,-far).normalize()),pt=new Vector3();
      return tris.some(t=>!!r.intersectTriangle(...t,false,pt));
    };
    const d=.0001;
    eq([low-d,low+d,panel.over,high-d,high+d].map(blocked),[true,false,false,false,true]);
    return {x,low,high};
  });
  const from=Math.max(...limits.map(t=>t.low)),to=Math.min(...limits.map(t=>t.high));
  assert(from<panel.over&&to>panel.over+panel.soft.over);
  return {limits,from,to,now:panel.over,soft:panel.soft.over,extra:to-panel.over};
}
const section=await woodSection();
console.log('Wood section',JSON.stringify(section));
const n=640,uv=new Vector2(),target=new Vector3(),cast=new Raycaster();
const row=()=>({count:0,strong:0,sum:0,peak:0});
const y=(b,k)=>2126*b[k]+7152*b[k+1]+722*b[k+2];
function readHead(r,runs,e,[a,b,again]){
  assert(a.equals(again));eq([a.length,b.length],[6*n*n,6*n*n]);
  const c=camera(r,e),from=c.position.toArray(),zones=[row(),row(),row()];
  let prev=-1,low=Infinity,high=-Infinity;
  for(const [i,len] of runs){
    assert(len>0&&i>prev&&i+len<=n*n);prev=i+len-1;
    for(let p=i;p<i+len;p++){
      const u=p%n,v=Math.floor(p/n),k=3*((2*v+e)*n+u);
      cast.setFromCamera(uv.set((u+.5)*2/n-1,1-(v+.5)*2/n),c);
      const ray=cast.ray;
      const alpha=opacity(mesh.mesh,from,ray.at(10,target).toArray());
      const group=['pane','edge','black'].indexOf(bucket(alpha));assert(group>=0);
      // Cross-check interpolation with an independent ray-plane hit.
      // This formula is valid only for the front between the two jambs.
      const dist=(panel.at[2]-from[2])/ray.direction.z;assert(dist>0);
      ray.at(dist,target);
      const up=target.y-panel.place[1],right=target.x-panel.place[0];
      assert(up>=-panel.under&&right>=-panel.left&&right<=panel.right);
      const mix=Math.min(1,Math.max(0,(up-panel.over)/panel.soft.over));
      assert(Math.abs(alpha-(panel.dim+(1-panel.dim)*mix))<1e-6);
      low=Math.min(low,up);high=Math.max(high,up);
      const cell=zones[group],d=Math.abs(y(a,k)-y(b,k))/1e4;
      cell.count++;cell.sum+=d;cell.peak=Math.max(cell.peak,d);
      cell.strong+=+(Math.abs(a[k]+a[k+1]+a[k+2]-b[k]-b[k+1]-b[k+2])>9);
    }
  }
  assert(Number.isFinite(low)&&low<=high);
  return {upMM:[round(low*1000),round(high*1000)],
    zones:zones.map(({count,strong,sum,peak})=>({count,strong,
      mean:count?round(sum/count):null,peak:count?round(peak):null}))};
}

const rows=[];
for(const mode of ['crate','lean']){
  const old=load(before+'-'+mode,mode).v,dir=after+'-'+mode;
  const {v}=loadCopy(dir,itinerary(mode));paired(old,v);
  for(const step of [10800,10815,10875]){
    const s=v.shots.find(q=>q.step===step),r=v.log[s.index];
    eq([v.eye,r.game.phase,r.player.hidden,r.torch.on,r.tabletState,r.hide],
      [n,'hidden','H14',false,false,panel]);
    eq(s.frames.map(f=>f.mask),[false,true,false]);
    const rgb=await pixels(dir,s,n);
    const eyes=s.head.map((runs,e)=>readHead(r,runs,e,rgb));eq(eyes.length,2);
    const x={mode,step,t:r.t,overMM:round(panel.over*1000),
      endMM:round(1000*(panel.over+panel.soft.over)),eyes};
    rows.push(x);console.log('Upper edge',JSON.stringify(x));
  }
}
stockIntact();console.log('Head and shell',hash(rows));
