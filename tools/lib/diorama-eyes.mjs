// R685. The head's bearing, its geometric projection, the rule sight
// test and the actual contrast in a player's eyes are different things.
// node tools/lib/diorama-eyes.mjs [out/work/diorama532]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4} from 'three';
import {map,hash,sha} from './listener-walk.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {contrast} from './xr-booth-meter.mjs';
import {order,contacts} from './diorama-route.mjs';
import {schedule} from './diorama-live.mjs';
import {open} from './diorama-run.mjs';

const eq=assert.deepStrictEqual,n=640,deg=180/Math.PI;
const M=a=>new Matrix4().fromArray(a);
const centre=a=>a.slice(12,15);
const rounded=a=>+a.toFixed(6);
const length=a=>Math.hypot(...a);
const vec=(a,b)=>b.map((v,i)=>v-a[i]);
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const angle=(a,b)=>Math.atan2(length([
  a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]
]),dot(a,b))*deg;
const near=(x,y)=>assert(Number.isFinite(x)&&Math.abs(x-y)<1e-7,x+' vs '+y);
const obj=map.furn.find(t=>t.id===map.hides[15].obj);
eq([obj.id,obj.x0,obj.x1,obj.y1,obj.h],['diorama_e',32.6,40.6,14.8,2.8]);
// hall.py, dioramas(): front pane, with the recessed door to the east.
const panel={low:[obj.x0+.04,.9,obj.y1-.03],high:[obj.x1-.1,obj.h-.18,obj.y1-.02]};
// Test the finite pane, not its infinite plane. A segment from an eye
// to the skull and a ray from the skull use separate bounds.
export function pane(o,d,limit=Infinity){
  let lo=0,hi=limit;
  for(let i=0;i<3;i++){
    const a=panel.low[i],b=panel.high[i];
    if(!d[i]){if(o[i]<a||o[i]>b)return null;continue;}
    const p=(a-o[i])/d[i],q=(b-o[i])/d[i];
    lo=Math.max(lo,Math.min(p,q));hi=Math.min(hi,Math.max(p,q));
    if(lo>hi)return null;
  }
  return o.map((v,i)=>rounded(v+lo*d[i]));
}
export function bearing(pose,eyes){
  for(const a of Object.values(pose)){
    assert(a.length===16&&a.every(Number.isFinite));
    eq([a[3],a[7],a[11],a[15]],[0,0,0,1]);
    assert(M(a).determinant()>0);
  }
  const feet=centre(pose.feet),head=centre(pose.head),neck=centre(pose.neck);
  const forward=a=>{
    const v=a.slice(8,11),l=length(v);assert(l>0);
    return v.map(x=>-x/l);
  };
  const d=forward(pose.head),aim=vec(head,eyes);
  near(angle(d,forward(pose.neck)),0);
  const rowDeg=deg*Math.atan2(Math.abs(d[2]),Math.abs(d[0]));
  const root=forward(pose.feet);
  const plane=degrees=>rounded(degrees*deg);
  return {feet:feet.map(rounded),neck:neck.map(rounded),head:head.map(rounded),
    gap:rounded(feet[2]-panel.high[2]),distance:rounded(Math.hypot(feet[0]-eyes[0],feet[2]-eyes[2])),
    d:d.map(rounded),toGuard:rounded(angle(d,aim)),alongRow:rounded(rowDeg),
    yawRelativeToFeet:plane(Math.atan2(root[2]*d[0]-root[0]*d[2],root[0]*d[0]+root[2]*d[2])),
    pitch:plane(Math.asin(d[1])),aimedThrough:pane(head,d),between:pane(head,aim,1)};
}

// Independent projection against the stand-in's ellipsoid. Pull the
// two lenses into unit-ball space; compare the squared perpendicular
// distance of every forward pixel ray with one. Run lengths must match
// the game's headIn readout, even if a wall covers the whole head.
export function projection(head,lens,side){
  eq(lens.vp,[n*side,0,n,n]);
  const O=M(head).multiply(new Matrix4().makeScale(.13,.2,.15)).invert().multiply(M(lens.view));
  const [a,b,c]=centre(O.elements),u=O.multiply(M(lens.proj).invert()).elements;
  const rays=[];
  for(let y=0;y<n;y++){
    const v=1-2*(y+.5)/n;
    const at=i=>u[4+i]*v+u[8+i]*.5+u[12+i];
    const X=at(0),Y=at(1),Z=at(2),W=at(3);
    for(let x=0;x<n;x++){
      const f=2*(x+.5)/n-1,w=f*u[3]+W;
      const i=f*u[0]+X-a*w,j=f*u[1]+Y-b*w,k=f*u[2]+Z-c*w;
      if(a*i+b*j+c*k>=0)continue;
      if((b*k-c*j)**2+(c*i-a*k)**2+(a*j-b*i)**2>i*i+j*j+k*k)continue;
      const m=n*y+x,r=rays[rays.length-1];
      if(r&&r[0]+r[1]===m)r[1]++;else rays.push([m,1]);
    }
  }
  return rays;
}

const diff=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
// Count which exact pixels (not the difference of two counts) gain
// or lose a figure when the prompt or the XR hiding shell is omitted.
function crossed(full,empty,alt,absent,e){
  if(!alt)return null;
  let gained=0,lost=0,repainted=0,total=0;
  for(let y=0;y<n;y++)for(let i=3*n*(2*y+e),end=i+3*n;i<end;i+=3){
    const a=diff(full,empty,i),b=diff(alt,absent,i);
    if(diff(full,alt,i))total++;
    if(a&&b){if(diff(full,alt,i)||diff(empty,absent,i))repainted++;}
    else if(b)gained++;else if(a)lost++;
  }
  return {gained,lost,repainted,total};
}
export function sample(p,{s,r,b}){
  const m=p.mode,k=s.step,a=s.age??0,id=[m,k,a].join(':');
  const {draw,drawnPose:pose}=s;
  eq([s.actor,r.actors[0].id,r.figures[0].name,p.eye,draw.drawn,r.game.tablet],
    [0,'statue','statue',n,p.crossing?r.tablet:false,p.crossing?p.windows.some(([a,b])=>k>=a&&k<b):false],id);
  eq([r.i,r.count,r.game.steps,r.catch?.steps??0,draw.mode,r.views],
    [s.index,s.frames[0].frame,k,a,'moving',2],id);
  eq([!!b.slot,!!b.slotPursuer,!!b.bare,!!b.barePursuer],
    [p.slots.includes(k),p.slots.includes(k),!!draw.board,!!draw.board],id);
  eq(s.frames.map(f=>[f.mode,f.rgb]),Object.entries(b).map(([t,rgb])=>[t,sha(rgb)]),id);
  assert(b.live.equals(b.held)&&b.held.equals(b.again),id+' not the same pose');
  const xyz=[r.head.x,r.head.y,r.head.z],centres=draw.eyes.map(l=>centre(l.view));
  for(let j=0;j<3;j++)near((centres[0][j]+centres[1][j])/2,xyz[j]);
  near(length(vec(...centres)),r.head.eyesApart);
  const direction=bearing(pose,xyz);
  const grid=contrast(b.held,b.pursuer,n);
  const eyes=draw.eyes.map((lens,e)=>{
    const spans=projection(pose.head,lens,e);
    eq(hash(spans),hash(s.head[e]),id+' projected skull '+e);
    const one=(full,empty)=>full?compareEye(full,empty,n,e,spans):null;
    const seen=one(b.held,b.pursuer);
    const alternate=(x,y)=>{
      const v=one(x,y);if(!v)return null;
      const mask=crossed(b.held,b.pursuer,x,y,e);
      eq(v.changed-seen.changed,mask.gained-mask.lost);
      return {changed:v.changed,strong:v.strong,headStrong:v.headStrong,...mask};
    };
    assert(seen.headStrong<=seen.inside&&seen.inside<=seen.projected);
    const dark=r.veil.dark===1||!!r.caught?.black;
    const mean=s.frames[0].gl[e].mean;
    if(dark)eq([mean,seen.changed],[0,0],id+' cut '+e);
    const state=dark?r.caught?.black?'cut':'fade':!seen.changed?'none':
      !seen.strong?'weak':!seen.headStrong?'body only':'head region';
    return {state,mean:rounded(mean),seen,grid:grid[e],
      paneToHead:pane(centres[e],vec(centres[e],centre(pose.head)),1),
      bare:alternate(b.bare,b.barePursuer),slot:alternate(b.slot,b.slotPursuer)};
  });
  return {m,k,a,t:r.t,phase:r.phase,cover:r.game.phase,hidden:r.player.hidden,
    mode:r.actors[0].mode,shown:r.figures[0].shown,light:r.torch.on,black:!!r.caught?.black,
    dark:rounded(r.veil.dark),cut:rounded(r.veil.cut),lean:rounded(r.fit.body.lean),prompt:r.prompt,
    corners:r.inside?.map(i=>i.whole)??null,live:sha(b.live),removed:sha(b.pursuer),lens:hash(draw.eyes),
    heading:direction,view:xyz.map(rounded),eyes};
}
export const brief=q=>[q.m,q.k,q.a,q.t,q.cover,q.mode,q.dark,q.light,
  ...q.eyes.map(({state,seen:s,grid:g,bare,slot})=>[state,s.changed,s.strong,s.projected,s.headStrong,
    g.changed,g.meanDifference,g.clears,bare?.gained,slot?.gained,slot?.headStrong])];
export function measure({result},log=false){
  const views=[];
  for(const m of order){
    const p=schedule(m),{observations,visit}=result[m];
    eq(observations.map(x=>x.s.step),p.marks,m);
    const current=observations.map(o=>{
      const q=sample(p,o);
      if(log){
        console.log('View',JSON.stringify(brief(q)));
        console.log('Frame',JSON.stringify(q));
      }
      return q;
    });
    if(contacts[m]){
      const caught=current.filter(q=>q.phase==='caught');
      eq(caught.map(q=>[q.k,q.a,q.black]),[0,...p.ages].map(a=>[contacts[m],a,a===85]));
    }
    views.push(...current);
    if(log)console.log('Measured',m,visit,current.length,hash(current));
  }
  eq(new Set(views.map(q=>[q.m,q.k,q.a].join(':'))).size,views.length);
  return views;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const views=measure(await open(process.argv[2]),true);
  console.log('Stereo',views.length,hash(views));
}
