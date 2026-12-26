// R709. DIORAMA=out/work/diorama532 node tools/lib/farwatch-verify.mjs
// Check the same posed meshes by a different route. No Three Ray, inverse
// matrices, bounding volumes, navigation grid or material-colour guesses.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,map} from './listener-walk.mjs';
import {contrast,sensitivity} from './xr-booth-meter.mjs';
import {recording,measure,verdict} from './farwatch-check.mjs';
const eq=assert.deepStrictEqual,n=640,round=v=>+v.toFixed(7);
export const verified='bc0ee516b009e681870f8cd87372a287b6b0173f85da680e0b35e33af65a3efb';
const post=map.furn.find(f=>f.id==='settee_post'),seat=map.furn.find(f=>f.id==='settee');
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
const cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
const vertices=f=>[f.t.a,f.t.b,f.t.c].map(p=>[p.x,p.y,p.z]);
const span=v=>[Math.min(...v),Math.max(...v)];
const at=(o,d,t)=>o.map((x,i)=>x+d[i]*t);
const inside=(o,[x,y,z])=>Math.hypot(x-o.cx,z-o.cy)<=o.r+1e-5&&y>=0&&y<=o.h+1e-5;

// A front-facing triangle and the eye form a cone. A direction within
// all three side planes intersects the triangle at det / (normal . d).
// Cast a finite segment, front to back in camera depth. The flat list
// includes even very distant faces; no spatial index or early stop.
function planes(faces,o){
  const data=[],names=[];
  for(const f of faces){
    const [a,b,c]=vertices(f).map(q=>sub(q,o)),normal=cross(sub(b,a),sub(c,a)),det=dot(normal,a);
    if(det>=0)continue;
    data.push(...cross(a,b),...cross(b,c),...cross(c,a),...normal,det);names.push(f.name);
  }
  const v=Float64Array.from(data);
  return ([x,y,z],near,far)=>{
    let t=far,id=-1;
    for(let j=0;j<v.length;j+=13){
      if(v[j]*x+v[j+1]*y+v[j+2]*z>0||v[j+3]*x+v[j+4]*y+v[j+5]*z>0||
        v[j+6]*x+v[j+7]*y+v[j+8]*z>0)continue;
      const hit=v[j+12]/(v[j+9]*x+v[j+10]*y+v[j+11]*z);
      if(hit>=near&&hit<t){id=j;t=hit;}
    }
    return id<0?null:{name:names[id/13],t};
  };
}
function unit(){
  const face=z=>{
    const a={x:-1,y:-1,z},b={x:1,y:-1,z},c={x:0,y:1,z};
    return {name:String(z),t:{a,b,c}};
  };
  const f=face(-3),r={...f,t:{a:f.t.b,b:f.t.a,c:f.t.c}};
  const d=[0,0,-1],o=[0,0,0],check=planes([face(-8),face(-2),face(-4),face(2),r],o);
  eq(check(d,1,10),{name:'-2',t:2});
  eq(check(d,2.1,10),{name:'-4',t:4});
  eq(check(d,2.1,3.9),null);eq(check([.9,0,-1],1,10),null);
  eq(planes([r],o)(d,0,10),null);
  eq(planes([face(1)],o)(d,0,10),null);
}
// Use the recorded columns directly, including each eye's origin.
function camera({view:m,proj:p,vp},e){
  eq(vp,[e*n,0,n,n]);
  eq([p[0],p[5],p[11],p[15]],[1,1,-1,0]);
  for(const i of [1,2,3,4,6,7,8,9,12,13])eq(Math.abs(p[i]),0);
  const near=p[14]/(p[10]-1),far=p[14]/(p[10]+1),o=m.slice(12,15);
  const ray=(x,y)=>[0,1,2].map(i=>m[i]*(x/320-1)+m[i+4]*(1-y/320)-m[i+8]);
  assert(near>0&&far>near);
  return {near,far,o,ray};
}

// Check the whole head, including the spaces between pixel centres.
// Straight rays to vertices give extrema of horizontal and vertical
// slope over each finite triangle behind the post. Each vertical panel
// is two front-facing triangles sharing a diagonal. Bound its projected
// height conservatively at BOTH ends. Union the surviving angular spans.
function panels(faces,o){
  const groups=new Map(),slope=([x,y,z])=>[(x-o[0])/(o[2]-z),(y-o[1])/(o[2]-z)];
  for(const f of faces){
    if(f.name!=='lobby_plaster')continue;
    const pts=vertices(f);
    if(!pts.every(p=>inside(post,p)))continue;
    const [lo,hi]=span(pts.map(p=>p[1]));
    if(lo>1.25||hi<1.5)continue;
    const [a,b,c]=pts;
    if(dot(cross(sub(b,a),sub(c,a)),sub(a,o))>=0)continue;
    const ends=[...new Set(pts.map(([x,,z])=>[x,z].join(':')))].sort();
    eq(ends.length,2);eq(new Set(pts.map(p=>p[1])).size,2);
    const key=JSON.stringify([ends,lo,hi]);
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(pts.map(p=>p.join(':')));
  }
  const spans=[];
  for(const pair of groups.values()){
    eq(pair.length,2);
    const joint=pair[0].filter(p=>pair[1].includes(p)).map(p=>p.split(':').map(Number));
    eq(joint.length,2);assert(joint[0][1]!==joint[1][1]);
    assert(joint[0][0]!==joint[1][0]||joint[0][2]!==joint[1][2]);
    const q=[...new Set(pair.flat())].map(p=>p.split(':').map(Number));
    eq(q.length,4);
    const [lo,hi]=span(q.map(p=>p[1]));
    const lower=Math.max(...q.filter(p=>p[1]===lo).map(p=>slope(p)[1]));
    const upper=Math.min(...q.filter(p=>p[1]===hi).map(p=>slope(p)[1]));
    spans.push({x:span(q.map(p=>slope(p)[0])),lower,upper});
  }
  assert(spans.length>0);
  return (faces,whole=false)=>{
    const pts=(whole?faces:faces.filter(f=>f.name==='head')).flatMap(vertices);
    assert(pts.length&&pts.every(p=>p[2]<post.cy-post.r&&o[2]>post.cy+post.r));
    const a=pts.map(slope),[l,r]=span(a.map(p=>p[0])),[b,t]=span(a.map(p=>p[1]));
    const bands=spans.filter(p=>p.lower<b&&p.upper>t).sort((a,b)=>a.x[0]-b.x[0]);
    const union=[];
    for(const {x:[lo,hi]} of bands){
      const prev=union.at(-1);
      if(prev&&lo<=prev[1])prev[1]=Math.max(prev[1],hi);
      else union.push([lo,hi]);
    }
    const cover=union.find(([lo,hi])=>lo<l&&hi>r);
    if(whole&&!cover)return null; // No certificate is not evidence of visibility.
    assert(cover,'head not fully behind verified panels');
    return {panels:bands.length,head:[l,r,b,t].map(round),span:cover.map(round),
      sideMarginMm:round(1000*(o[2]-post.cy)*Math.min(l-cover[0],cover[1]-r))};
  };
}

// For the near end of the hunt, the entire convex hull from either eye
// to any part of the moving figure lies in this box. No triangle whose
// own box misses it can be in the way, even between pixel centres.
function emptyBox(faces,room,origins){
  const points=origins.concat(faces.flatMap(vertices));
  const ext=[0,1,2].map(i=>span(points.map(p=>p[i])));
  for(const f of room){
    const a=vertices(f);
    if(!ext.some(([lo,hi],i)=>a.every(p=>p[i]<lo)||a.every(p=>p[i]>hi)))return false;
  }
  return true;
}

function obstacle(name,p){
  if(name==='lobby_plaster'&&inside(post,p)){assert(p[1]>seat.h&&p[1]<1.75);return 'pedestal';}
  if(name.startsWith('lobby_')&&inside(seat,p))return 'seat';
  assert(['hall_plaster','hall_wood'].includes(name));return name;
}
function coverage({row,trace,frame},e,eye,grid){
  const {o,near,far,ray,room,cache,cover}=eye,q=trace[e],s=row.eyes[e];
  const actor=planes(frame.faces,o),head=planes(frame.faces.filter(f=>f.name==='head'),o);
  const background=(k,d)=>{
    if(!cache.has(k))cache.set(k,room(d,near,far));
    return cache.get(k);
  };
  // All centres inside a padded rectangle, including misses. Check
  // additions as well as omissions against the first implementation.
  const [l,t,r,b]=s.rect.map(Math.floor);
  let tested=0,visible=0,all=0,heads=0;
  const open=new Set(),blocks=new Map();
  for(let y=t-1;y<=b+1;y++)for(let x=l-1;x<=r+1;x++){
    const k=y*n+x,d=ray(x+.5,y+.5),hit=actor(d,near,far),h=head(d,near,far);
    tested++;
    eq(!!h,q.heads.has(k));eq(hit?.name,q.shape.get(k));
    if(!hit)continue;
    all++;heads+=+!!h;
    const scale=Math.hypot(...d),z=hit.t*scale,wall=background(k,d);
    assert(Math.abs(q.hits.get(k).z-z)<1e-7);
    if(wall&&wall.t<hit.t){
      const label=obstacle(wall.name,at(o,d,wall.t));
      eq(label,q.mask.get(k));blocks.set(k,label);
      assert(Math.abs(wall.t*scale-q.blocker(k).z)<1e-7);
    }else{assert(!q.mask.has(k));visible++;open.add(k);}
  }
  eq([all,heads,visible],[s.total,s.head,s.clear]);
  const late=row.mode==='beat',panel=late?cover(frame.faces):null;
  if(late){
    eq(s.below,{pedestal:s.projected});eq([s.open,s.clearHead,s.frontHead,s.headStrong],[0,0,0,0]);
    assert(Object.keys(s.exposed).every(name=>/^(body|leg[0-3])$/.test(name)));
  }else eq([s.open,s.clearHead],[s.projected,s.head]);

  // Image changes can occur at the partially covered edge of a pixel
  // even if its centre is covered. This regular grid is a geometric
  // probe, NOT an assumption about SwiftShader's actual sample pattern.
  let centre=0,neighbour=0,subpixel=0,unaccounted=0;
  for(const k of q.changed.keys()){
    if(open.has(k)){centre++;continue;}
    const x=k%n,y=Math.floor(k/n);
    let close=false,part=false;
    for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(open.has(k+i+j*n))close=true;
    if(late||!close){
      for(let j=0;j<8&&!part;j++)for(let i=0;i<8&&!part;i++){
        const d=ray(x+(i+.5)/8,y+(j+.5)/8),a=actor(d,near,far);
        if(a&&!room(d,near,a.t))part=true;
      }
    }
    if(part)subpixel++;else if(close)neighbour++;else unaccounted++;
  }
  eq(centre+subpixel+neighbour+unaccounted,s.rgb);
  eq(centre+q.result.missingRGB,visible);
  eq(grid.originsClearing,late?0:16);
  // Canonical row-major fingerprint for the explanatory diagram, from
  // the flat plane tests, not a colour key applied to the live image.
  const classes=[...open,...blocks.keys()].sort((a,b)=>a-b).map(k=>[k,blocks.get(k)??'open']);
  return {tested,all,heads,visible,centre,subpixel,neighbour,unaccounted,panel,grid,mask:hash(classes)};
}
export function verify({details,report,room}){
  unit();
  const views=verdict(report);
  eq(views,{views:26,paired:13,closest:[43155,null],clear:[43125,43140,43149,43155],
    passed:[43096,43110,43125,43140,43149,43155],hidden:[43155,43164,43170,43185],
    blockedHeads:[43111,43125,43140,43155,43164,43170,43185],laterPass:[]});
  const cameras=details[0].raw.s.draw.eyes.map((m,i)=>{
    const eye=camera(m,i);
    return {...eye,cache:new Map(),room:planes(room.faces,eye.o),cover:panels(room.faces,eye.o)};
  });
  const rows=details.map(q=>{
    const {row,raw:{b}}=q;
    const grid=sensitivity(b.live,b.pursuer,n,contrast(b.live,b.pursuer,n));
    return {mode:row.mode,k:row.k,eyes:cameras.map((eye,e)=>coverage(q,e,eye,grid[e]))};
  });
  const all=rows.flatMap(r=>r.eyes),late=all.filter(q=>q.panel);
  const total=(v,k)=>v.reduce((a,x)=>a+x[k],0);
  const summary={pixels:total(all,'tested'),figure:total(all,'all'),visible:total(all,'visible'),
    rays:cameras.map(c=>c.cache.size),late:total(late,'all'),open:total(late,'visible'),
    rgbCentre:total(late,'centre'),edge:total(late,'subpixel'),near:total(late,'neighbour'),
    unmatched:total(late,'unaccounted'),allUnmatched:total(all,'unaccounted'),
    margin:span(late.map(p=>p.panel.sideMarginMm)),maxBlocks:Math.max(...late.map(p=>p.grid.countRange[1]))};
  eq(summary,{pixels:198188,figure:80851,visible:79526,rays:[28458,28877],late:1214,open:83,
    rgbCentre:82,edge:42,near:0,unmatched:0,allUnmatched:0,margin:[21.4265979,311.3824222],maxBlocks:2});
  const noRoom=details.filter(d=>d.row.mode==='rush'&&emptyBox(d.frame.faces,room.faces,cameras.map(c=>c.o)))
    .map(d=>d.row.k);
  eq(noRoom,views.clear);
  const entire=details.filter(d=>d.row.mode==='beat').map(d=>({
    k:d.row.k,sides:cameras.map(c=>c.cover(d.frame.faces,true)?.sideMarginMm??null)
  }));
  for(const p of entire){
    const row=rows.find(r=>r.k===p.k&&r.mode==='beat');
    for(const [i,v] of p.sides.entries())if(v!==null)eq(row.eyes[i].visible,0);
  }
  eq(entire.filter(p=>p.sides.every(Number.isFinite)).map(p=>p.k),views.hidden);
  const result={primary:hash(report),views,rows,summary,continuous:{noRoom,entire}};
  eq(hash(result),verified,'changed silhouette, occluder, image or grid');
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const data=await measure(await recording()),v=verify(data);
  for(const row of v.rows)console.log('Direct',JSON.stringify(row));
  console.log('Continuous',JSON.stringify(v.continuous));
  console.log('Recount',v.primary,hash(v),JSON.stringify(v.summary));
}
