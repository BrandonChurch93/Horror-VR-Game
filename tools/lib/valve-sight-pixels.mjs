// R436. Independent of the recorder. Project each face into each recorded
// eye. A changed screen pixel is not necessarily over the camera picture.
import assert from 'node:assert/strict';
import {Matrix4,Vector4} from 'three';

const N=640,eq=assert.deepEqual;
export function near(x,y,tol=1e-6){
  assert(Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<=tol,x+' != '+y);
}
function matrix(m){
  assert(m.length===16&&m.every(Number.isFinite));
  const t=new Matrix4().fromArray(m);
  assert(t.determinant()!==0);
  return t;
}
function quad(v,face){
  const {world,size:[w,h]}=face;
  assert(w>0&&h>0);
  const m=matrix(v.proj).multiply(matrix(v.at).invert()).multiply(matrix(world));
  const p=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([x,y])=>{
    const a=new Vector4(x*w/2,y*h/2,0,1).applyMatrix4(m);
    assert(a.w>0&&Math.abs(a.z/a.w)<1,'face behind eye or clipped in depth');
    return [(1+a.x/a.w)*N/2,(1-a.y/a.w)*N/2];
  });
  // Directed edges for a front-facing, convex surface, in top-down pixels.
  const inside=(x,y)=>p.every(([u,v],i)=>{
    const [a,b]=p[(i+1)%4];
    return (a-u)*(y-v)-(b-v)*(x-u)>=0;
  });
  assert(inside(...[0,1].map(axis=>p.reduce((a,b)=>a+b[axis]/4,0))),'back of face');
  return {p,inside};
}
export function polygons(row,eye){
  const ref=row.views[eye],v=row.draw.eyes[eye],regions={};
  eq(ref.eye,eye?'right':'left');
  eq(v.viewport,[eye*N,0,N,N]);
  for(const k of ['proj','at']){
    eq([v[k].length,ref[k].length],[16,16]);
    v[k].forEach((n,i)=>near(n,ref[k][i]));
  }
  if(row.panel){
    const q=regions.panel=quad(v,row.panel),b=row.board[eye];
    eq([b.ahead,b.whole],[true,true]);
    for(const [i,name] of ['across','down'].entries()){
      const coords=q.p.map(a=>a[i]/N);
      near(Math.min(...coords),b[name][0],.000501);
      near(Math.max(...coords),b[name][1],.000501);
    }
  }
  if(row.drawn){
    eq(Object.keys(row.faces).sort(),['picture','slab','strip','tiles']);
    for(const [name,m] of Object.entries(row.faces))regions[name]=quad(v,m);
    const worst=Math.max(...regions.slab.p.flat().map(z=>Math.abs(z*2/N-1)));
    assert(row.eyes[eye].front);near(row.eyes[eye].worst,worst,1e-5);
    for(const [name,{p}] of Object.entries(regions)){
      if(name!=='panel')assert(p.flat().every(x=>x>=0&&x<=N),'face leaves eye: '+name);
    }
    // Project the nine hit regions with perspective. These are not the
    // narrower number glyphs. A touched region need not be unselectable.
    const band=row.faces.tiles,[width,height]=band.size;
    eq(row.tiles.length,9);
    regions.buttons=row.tiles.map(({number,at:[x,y],size},j)=>{
      eq(number,j+1);
      near(x,(j+.5)*width/row.tiles.length-width/2);near(y,row.tiles[0].at[1]);
      near(size[0],width/row.tiles.length);near(size[1],height);
      const world=matrix(band.world).multiply(new Matrix4().makeTranslation(x,0,0)).toArray();
      return quad(v,{world,size});
    });
  }
  return regions;
}

function delta(a,b,k){
  return Math.max(Math.abs(a[k]-b[k]),Math.abs(a[k+1]-b[k+1]),Math.abs(a[k+2]-b[k+2]));
}
const counters=()=>({rgb:0,strong:0,picture:0,strongPicture:0,tiles:0,strongTiles:0,
  strip:0,outsideCase:0,buttons:Array(9).fill(0)});
function count(c,d,mask){
  c.rgb++;if(d>8)c.strong++;
  if(mask.picture){c.picture++;if(d>8)c.strongPicture++;}
  if(mask.tiles){
    c.tiles++;if(d>8)c.strongTiles++;
    c.buttons[mask.button]++;
  }
  if(mask.strip)c.strip++;
  if(!mask.slab)c.outsideCase++;
}
const components=['action','seconds','notice'];
// The two text runs are separated by transparent texels, but the board is
// reduced to a fraction of its canvas size. At this one junction the same
// sample can respond to either omission. Do not assign it to one run or
// count it twice in the total. Away from the junction require exact RGB.
function junction(row,quad,x,y,k,images){
  const {parts,split,size:[w,h]}=row.draw.paint;
  const [tl,tr,br,bl]=quad.p;
  // This fixture looks straight at the prompt (NOT the tilted tablet).
  near(tl[0],bl[0]);near(tr[0],br[0]);near(tl[1],tr[1]);near(bl[1],br[1]);
  const at=tl[0]+split*(tr[0]-tl[0])/w,ty=(y+.5-tl[1])*h/(bl[1]-tl[1]);
  const [,top,,bottom]=parts.at(-1).box;
  assert(Math.abs(x+.5-at)<=1&&ty>=top&&ty<bottom,'change away from timer gap');
  for(let j=k;j<k+3;j++){
    const residual=images.action[j]+images.seconds[j]-images.live[j]-images.direct[j];
    assert(Math.abs(residual)<=1,'unexplained channel at timer gap');
  }
}
export function measure(row,eye,images,cameraChanged){
  const q=polygons(row,eye),out={};
  const {live,camera,direct}=images;
  const shared=counters(),rounded=counters();
  for(const k of ['camera','direct',...components]){
    out[k]=counters();eq(images[k].length,2*N*N*3);
  }
  eq(live.length,2*N*N*3);
  let coloured=0,distinct=0,area=0;
  const mask={};
  for(let y=0;y<N;y++)for(let x=0,k=3*N*(2*y+eye);x<N;x++,k+=3){
    const mate=k+3*N*(eye?-1:1);
    if(live[k]||live[k+1]||live[k+2])coloured++;
    if(live[k]!==live[mate]||live[k+1]!==live[mate+1]||live[k+2]!==live[mate+2])distinct++;
    mask.picture=q.picture?.inside(x+.5,y+.5);
    if(mask.picture)area++;
    const c=delta(live,camera,k),d=delta(live,direct,k);
    const a=delta(live,images.action,k),t=delta(live,images.seconds,k),n=delta(live,images.notice,k);
    if(!(c||d||a||t||n))continue;
    mask.slab=q.slab?.inside(x+.5,y+.5);
    mask.strip=q.strip?.inside(x+.5,y+.5);
    mask.tiles=q.tiles?.inside(x+.5,y+.5);
    if(mask.tiles){
      mask.button=q.buttons.findIndex(b=>b.inside(x+.5,y+.5));
      assert(mask.button>=0,'unassigned camera region');
    }
    if(c){
      assert(cameraChanged&&mask.picture,'camera-only change outside the photographed view');
      count(out.camera,c,mask);
    }
    if(d||a||t||n){
      assert(q.panel?.inside(x+.5,y+.5),'change outside projected prompt');
      assert(d&&(a||t||n),'unexplained prompt change at '+[row.id,eye,x,y]);
      count(out.direct,d,mask);
      if(a)count(out.action,a,mask);
      if(t)count(out.seconds,t,mask);
      if(n)count(out.notice,n,mask);
      if(n){
        assert(!a&&!t,'notice overlapped another line');
        eq(delta(images.notice,direct,k),0,'unexplained background under warning');
      }else if(a&&t){
        junction(row,q.panel,x,y,k,images);
        count(shared,d,mask);
      }else if(delta(a?images.action:images.seconds,direct,k)){
        // A single visible delta, with up to a one-level rounding residual
        // at the very same gap. It is not a second changed pixel.
        junction(row,q.panel,x,y,k,images);
        count(rounded,d,mask);
      }
    }
  }
  assert(coloured>0&&distinct>0,'blank or repeated eye');
  eq(area>0,row.drawn);
  for(const k of components){
    const expected=!!row.draw.paint?.parts.some(p=>p.key===k);
    eq(out[k].strong>0,expected,row.id+' '+k);
    if(!expected)eq(out[k].rgb,0);
  }
  for(const c of Object.values(out))eq(c.tiles,c.buttons.reduce((a,b)=>a+b,0));
  // The raw masks form an exact union. A thresholded mask need not: two
  // weak deltas can together exceed a threshold. Count those directly.
  for(const k of ['rgb','picture','tiles','strip','outsideCase'])
    eq(out.direct[k]+shared[k],components.reduce((s,v)=>s+out[v][k],0));
  out.direct.buttons.forEach((n,j)=>eq(n+shared.buttons[j],components.reduce((s,v)=>s+out[v].buttons[j],0)));
  if(!cameraChanged||!row.drawn)eq(out.camera.rgb,0);
  return {area,...out,shared,rounded};
}
