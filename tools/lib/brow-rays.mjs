// R677. Separate the lens, the skinned figure, the solid room and the
// black lining. Projection is independent of the measured image delta:
// a dark piece of suit can really be there and have no useful contrast.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3,Box3,Ray} from 'three';
import {sha,hash} from './listener-walk.mjs';
import {opaque} from './sarcophagus-occlusion.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {contrast} from './xr-booth-meter.mjs';
import {reopen} from './brow-run.mjs';
import {views,carve} from './brow-live.mjs';

const eq=assert.deepStrictEqual,n=640,len=n*n;
const mat=a=>new Matrix4().fromArray(a),v=()=>new Vector3();
const modes={live:'pursuer',brow:'browEmpty',room:'roomEmpty'};
const names=Object.keys(modes),to5=x=>+x.toFixed(5);
const abs=Math.abs,min=Math.min,max=Math.max;
const at=(e,j)=>3*(j%n+n*(2*Math.floor(j/n)+e));
const diff=(a,b,k)=>abs(a[k]-b[k]+a[k+1]-b[k+1]+a[k+2]-b[k+2]);
const changed=(a,b,k)=>a[k]!==b[k]||a[k+1]!==b[k+1]||a[k+2]!==b[k+2];
const point=(d,j)=>d.set((j%n+.5)*2/n-1,1-(Math.floor(j/n)+.5)*2/n,.5);
const block=(l,h)=>[l,h].map(to5);
const counts=()=>({hits:0,solid:0,black:0,soft:0,pane:0,weak:0,strong:0,peak:0});

// One joint per vertex with weight 1, and one material (FrontSide).
// View names in the recording are camera WORLD matrices. Pixel centres
// have a top-left origin. Test front faces in that handedness and keep
// the nearest reciprocal camera-space depth (not interpolated world z).
export function silhouette(surface,c){
  const {vertices,triangles:idx,joints,joint,side}=surface;
  eq([side,vertices.length,idx.length%3],[0,joint.length,0]);
  const view=mat(c.view).invert(),proj=mat(c.proj);
  const xyz=vertices.map(p=>v().fromArray(p)),head=joints.indexOf('head');
  assert(head>=0);
  const z=new Float64Array(len),who=new Uint8Array(len),seen=new Uint8Array(len);
  const p=xyz.map(q=>{
    const a=q.clone().applyMatrix4(view),r=-1/a.z;
    a.applyMatrix4(proj);assert(r>0&&abs(a.z)<1,'model needs near/far clipping');
    return [(1+a.x)*n/2,(1-a.y)*n/2,r];
  });
  for(let i=0;i<idx.length;i+=3){
    const a=idx[i],b=idx[i+1],d=idx[i+2],bone=joint[a];eq([joint[b],joint[d]],[bone,bone]);
    const [x,y,h]=p[a],[u,w,g]=p[b],[m,o,t]=p[d];
    const area=(u-x)*(o-y)-(m-x)*(w-y);
    if(area>=0)continue;
    const left=max(0,Math.ceil(min(x,u,m)-.5)),right=min(n-1,Math.floor(max(x,u,m)-.5));
    const top=max(0,Math.ceil(min(y,w,o)-.5)),bottom=min(n-1,Math.floor(max(y,w,o)-.5));
    for(let row=top;row<=bottom;row++)for(let col=left;col<=right;col++){
      const dx=col+.5-x,dy=row+.5-y;
      const s=(dx*(o-y)-dy*(m-x))/area,f=(dy*(u-x)-dx*(w-y))/area;
      if(s<0||f<0||s+f>1)continue;
      const depth=(1-s-f)*h+s*g+f*t,j=row*n+col;
      if(bone===head)seen[j]=1;
      if(depth>z[j]){z[j]=depth;who[j]=bone===head?1:2;}
    }
  }
  return {z,who,seen,box:new Box3().setFromPoints(xyz)};
}

// Check the analytic egg separately from the rasterized bronze mesh.
// The latter is faceted and is allowed to occlude itself. Don't assign
// every change inside the smooth envelope to the head.
function lens(runs,c,surface){
  const forward=mat(c.view),un=mat(c.proj).invert();
  const inv=mat(surface.head).multiply(new Matrix4().makeScale(.13,.2,.15)).invert();
  const origin=v().setFromMatrixPosition(forward).applyMatrix4(inv);
  const d=v(),exact=new Uint8Array(len);
  for(const [j,l] of runs)exact.fill(1,j,j+l);
  const h=origin.lengthSq()-1;
  for(let j=0;j<len;j++){
    point(d,j).applyMatrix4(un).applyMatrix4(forward).applyMatrix4(inv).sub(origin);
    const b=origin.dot(d);
    if(+(b<0&&b*b>=d.lengthSq()*h)!==exact[j])assert.fail('head projection at '+j);
  }
  return exact;
}

// Test the recorded triangles, including the black panel around the two
// openings. Interpolate the actual vertex alphas in the lid plane, not
// screen space. Check coverage where two triangles share a border.
export function lining({pos,col,idx}){
  const faces=[];let folded=0;
  for(let i=0;i<idx.length;i+=3){
    const [a,b,c]=idx.slice(i,i+3);
    if([a,b,c].some(k=>pos[3*k+2]!==-.5))continue;
    const [x,y]=pos.slice(3*a,3*a+2),[u,v]=pos.slice(3*b,3*b+2),[r,s]=pos.slice(3*c,3*c+2);
    const area=(u-x)*(s-y)-(v-y)*(r-x);
    // roomOf() places the side wall right at the end of H17's fade.
    // Both original outer columns then have zero width and draw nothing.
    if(area===0&&x===u&&x===r&&(x===pos[0]||x===pos[15])&&Math.max(a,b,c)<36){
      folded++;continue;
    }
    assert(area>0,'inverted lining triangle '+i/3);
    const [A,B,C]=[a,b,c].map(k=>col[4*k+3]);
    faces.push({x,y,u:u-x,v:v-y,r:r-x,s:s-y,area,A,B,C,x0:min(x,u,r),x1:max(x,u,r),y0:min(y,v,s),y1:max(y,v,s)});
  }
  const area=faces.reduce((sum,t)=>sum+t.area/2,0);
  eq(folded,20);
  assert(abs(area-6*(pos[15]-pos[0]))<1e-6);
  return {area,triangles:faces.length,read(x,y){
    if(x<pos[0]||x>pos[15]||abs(y)>3)return 1;
    for(const t of faces){
      if(x<t.x0||x>t.x1||y<t.y0||y>t.y1)continue;
      const dx=x-t.x,dy=y-t.y,b=(dx*t.s-dy*t.r)/t.area,c=(dy*t.u-dx*t.v)/t.area;
      if(b>=-1e-10&&c>=-1e-10&&b+c<=1+1e-10)return t.A+(t.B-t.A)*b+(t.C-t.A)*c;
    }
    assert.fail('gap in front at '+x+','+y);
  }};
}
function grids(b,s){
  return Object.fromEntries(names.map(m=>{
    const x=b[m],y=b[modes[m]],grid=contrast(x,y,n);
    return [m,grid.map((g,e)=>({grid:g,measure:compareEye(x,y,n,e,s.head[e])}))];
  }));
}
function record(q,a,wall,delta){
  q.hits++;
  if(wall){q.solid++;return;}
  if(a>=1-1e-7){q.black++;return;}
  if(a>.2500001)q.soft++;else q.pane++;
  if(delta>9)q.strong++;else q.weak++;
  q.peak=max(delta,q.peak);
}
const rounded=q=>q.map(to5);
// A replay of this particular night is a failing-visibility fixture.
// Don't turn a genuine regression into a pass by moving the comparison
// grid, widening the mask or counting another bone inside the egg.
const reference=new Map([
  [38085,[[0,0,0],[1,12.2,0]]],
  [38116,[[27,14.4,0],[32,16.2,0]]],
  [38131,[[374,18.1,0],[414,18.6,0]]],
  [38146,[[459,20.1,0],[380,21,0]]],
  [38191,[[771,32.3,100],[847,33.9,111]]],
  [38836,[[25,27.6,664],[24,27.7,676]]]
]);
export function regress(k,x){
  const {e,channels:{live,brow,room}}=x;
  eq([x.bleed,x.lost,x.blocked,x.blocks],[0,0,0,{}]);
  for(const m of [live,brow,room])eq(m.occludedSignal,0);
  const [count,delta,head]=reference.get(k)[e];
  eq([live.grid.changed,live.grid.meanDifference,live.head.strong],[count,delta,head]);
  eq(live.grid.clears,k!==38085&&(k!==38116||e===1));
  eq(brow.grid,live.grid);
  eq(brow.head.strong,live.head.strong);
  eq(brow.body.strong-live.body.strong,x.gained);
  if(k>=38116&&k<=38146){
    assert(x.gained>0&&x.different>0&&x.changedEmpty>0);
    eq(live.head.black,live.head.hits);
    if(k!==38131)assert(brow.head.pane>0&&room.head.strong>0);
  }else eq(x.gained,0);
  if(k===38085)assert(!room.grid.clears&&live.body.pane>0);
  if(k===38836)eq(live.head.pane,live.head.hits);
}
export function eye(s,e,b,faces,grid){
  const c=s.draw.eyes[e],a=s.surface;
  eq(c.vp,[e*n,0,n,n]);eq(a.depth,[false,false]);
  const {z,who,box,seen}=silhouette(a,c),egg=lens(s.head[e],c,a);
  const camera=mat(c.view),inv=mat(c.proj).invert(),atEye=v().setFromMatrixPosition(camera);
  const invShell=mat(a.world).invert(),local=atEye.clone().applyMatrix4(invShell);
  const pane=[lining(a.front),lining(a.trial)],d=v(),ray=new Ray(atEye),hit=v(),loc=v();
  box.expandByPoint(atEye);const near=faces.filter(t=>box.intersectsBox(t.box));
  const blocks={},channels=Object.fromEntries(names.map(m=>[m,{...grid[m][e],head:counts(),body:counts(),
    missed:0,occludedSignal:0,offMesh:0}]));
  let self=0,other=0,lost=0,gained=0,different=0,bleed=0,blocked=0,unshaded=0,changedEmpty=0;
  let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity;
  const bounds=[n,n,-1,-1],off=[0,0,0],through=[0,0,0];
  for(let j=0;j<len;j++){
    const k=at(e,j),x=j%n,y=Math.floor(j/n);
    const mark=changed(b.live,b.brow,k),empty=changed(b.pursuer,b.browEmpty,k);
    if(!who[j]){
      for(let h=0;h<3;h++)if(diff(b[names[h]],b[modes[names[h]]],k)>9)off[h]++;
      if(!mark&&!empty)continue;
    }
    point(d,j).applyMatrix4(inv);d.multiplyScalar(-1/d.z).applyMatrix4(camera).sub(atEye);
    loc.copy(d).add(atEye).applyMatrix4(invShell).sub(local);
    const t=(-.5-local.z)/loc.z;
    assert(t>0);const u=local.x+loc.x*t,w=local.y+loc.y*t;
    const alpha=[pane[0].read(u,w),pane[1].read(u,w),0];
    const upper=abs(u)>.07-1e-5&&abs(u)<.25+1e-5&&w>.295-1e-5&&w<.415+1e-5;
    assert(alpha[1]<=alpha[0]+1e-7);
    if(mark||empty){
      different+=+mark;changedEmpty+=+empty;
      if(!upper||alpha[0]!==1||alpha[1]>=1)bleed++;
      bounds[0]=min(x,bounds[0]);bounds[1]=min(y,bounds[1]);
      bounds[2]=max(x,bounds[2]);bounds[3]=max(y,bounds[3]);
    }
    if(!who[j])continue;
    if(seen[j]&&!egg[j])other++;
    if(seen[j]&&who[j]!==1)self++;
    if(who[j]===1){
      x0=min(x0,u);x1=max(x1,u);y0=min(y0,w);y1=max(y1,w);
    }
    // Intersect only between the actual eye and the nearest surface of
    // the figure. Case glass is transparent; keep all fixed stone and
    // metal front faces, with the same culling as the loaded room.
    ray.direction.copy(d).normalize();
    let shortest=d.length()/z[j],wall='';
    for(const f of near){
      if(!ray.intersectsBox(f.box)||!ray.intersectTriangle(f.a,f.b,f.c,true,hit))continue;
      const g=hit.distanceTo(atEye);
      if(g<shortest){shortest=g;wall=f.name;}
    }
    if(wall){blocks[wall]=(blocks[wall]??0)+1;blocked++;}
    const delta=names.map(m=>diff(b[m],b[modes[m]],k));
    for(let h=0;h<3;h++){
      const q=channels[names[h]];
      record(who[j]===1?q.head:q.body,alpha[h],wall,delta[h]);
      if(delta[h]>9&&(wall||alpha[h]>=1-1e-7))through[h]++;
    }
    if(delta[0]>9&&delta[1]<=9)lost++;
    if(delta[1]>9&&delta[0]<=9)gained++;
    if(upper&&delta[2]>9)unshaded++;
  }
  for(const [i,m] of names.entries()){
    const q=channels[m];q.offMesh=off[i];q.occludedSignal=through[i];
    q.missed=q.head.weak+q.body.weak;
    eq(q.head.strong+q.body.strong+off[i]+through[i],q.measure.strong);
    for(const a of [q.head,q.body]){
      eq(a.solid+a.black+a.pane+a.soft,a.hits);
      eq(a.pane+a.soft,a.weak+a.strong);
    }
  }
  return {e,at:rounded(atEye.toArray()),front:local.toArray(),rays:channels.live.head.hits+channels.live.body.hits,
    self,other,span:x0===Infinity?null:[block(x0,x1),block(y0,y1)],near:near.length,blocks,blocked,
    gained,lost,unshaded,different,changedEmpty,bounds,bleed,channels};
}
export async function study(q=reopen()){
  const {faces,stamp}=await opaque(q.v),out=[];let layout;
  eq(faces.length,6536);eq([...reference.keys()],views);
  for(const k of views){
    const s=q.v.shots.find(s=>s.step===k),r=q.v.log[s.index],a=s.surface,b=await q.layers(s);
    const trial=structuredClone(a.front);carve(trial.pos,trial.col,trial.idx);eq(trial,a.trial);
    const key=hash([a.world,a.front,a.trial,s.draw.eyes]);if(!layout)layout=key;
    eq(key,layout);assert(b.live.equals(b.held)&&b.live.equals(b.again));
    const grid=grids(b,s);
    const eyes=[0,1].map(e=>eye(s,e,b,faces,grid));
    for(const x of eyes){
      regress(k,x);
      const {e,blocks,gained,lost,bleed,channels}=x;
      console.log(k,e,JSON.stringify({blocks,gained,lost,bleed,span:x.span,mesh:[x.self,x.other]}));
      for(const m of names){
        const {head:h,body:t,grid:g,measure:a,offMesh,occludedSignal}=channels[m];
        const compact=u=>[u.hits,u.solid,u.black,u.soft,u.pane,u.strong].join('/');
        console.log(m,compact(h),compact(t),a.projected,a.headStrong,a.strong,g.changed,g.meanDifference,
          g.clears,offMesh,occludedSignal);
      }
    }
    out.push({step:k,mode:r.actors[0].mode,actor:r.figures[0].at,triangles:a.triangles.length/3,
      joints:a.joints,geom:hash(a),images:Object.fromEntries(s.frames.map(f=>[f.mode,f.rgb])),eyes});
  }
  return {visit:q.digest,room:stamp,faces:faces.length,layout,results:out};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...rest]=process.argv.slice(2);eq(rest,[]);assert(['inspect','write','check'].includes(op));
  const result=await study(),bytes=Buffer.from(JSON.stringify(result,null,2)+'\n');
  const path='out/work/pixels524.json';
  if(op==='write')fs.writeFileSync(path,bytes,{flag:'wx',flush:true});
  if(op!=='inspect')assert(fs.readFileSync(path).equals(bytes));
  console.log('Sight',result.visit,result.room,result.faces,result.layout,sha(bytes));
}
