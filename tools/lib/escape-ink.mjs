// R463: compare only the actual prompt draw, not adjacent frames. The
// original eye stays intact. All x,y values in a report are local to that
// eye, origin at the upper left. GL's lower-left order is used for hashes.
import assert from 'node:assert/strict';
import {Matrix4,Vector4} from 'three';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {eye as n} from './xr-shelter-screen.mjs';

const eq=assert.deepEqual;
const matrix=a=>{eq(a.length,16);assert(a.every(Number.isFinite));return new Matrix4().fromArray(a);};
const clip=d=>matrix(d.projection).multiply(matrix(d.view)).multiply(matrix(d.matrix));
const offset=(eye,x,y)=>3*(2*n*y+n*eye+x);
const project=(m,x,y,z)=>{
  const p=new Vector4(x,y,z,1).applyMatrix4(m);
  assert(p.w>0&&Math.abs(p.z)<p.w,'near or far clip');
  return [(1+p.x/p.w)*n/2,(1-p.y/p.w)*n/2];
};
const range=v=>[Math.min(...v),Math.max(...v)];
const box=p=>p.length?[...range(p.map(a=>a[0])),...range(p.map(a=>a[1]))]:null;
const cross=([x,y],[u,v],[a,b])=>(u-x)*(b-y)-(v-y)*(a-x);
function half(points){
  const h=[];
  for(const p of points){
    while(h.length>1&&cross(h.at(-2),h.at(-1),p)<=0)h.pop();
    h.push(p);
  }
  return h.slice(0,-1);
}
function footprint(d){
  const c=clip(d),points=[];
  for(const x of [-.5,.5])for(const y of [-.5,.5])for(const z of [-.5,.5])
    points.push(project(c,x,y,z));
  points.sort(([x,y],[u,v])=>x-u||y-v);
  const hull=half(points).concat(half(points.slice().reverse()));
  assert(hull.length>=4&&hull.length<=6);
  const edges=hull.map(([x,y],k)=>{
    const [a,b]=hull[(k+1)%hull.length];
    // A whole unit pixel, not merely its centre, must lie within every
    // half plane. Exclude every questionable sample at the silhouette.
    const dx=a-x,dy=b-y,r=(Math.abs(dx)+Math.abs(dy))/2;
    return (u,v)=>dx*(v+.5-y)-dy*(u+.5-x)>r;
  });
  const contains=(x,y)=>edges.every(f=>f(x,y)),bounds=box(hull);
  const [left,right,top,bottom]=bounds;
  let area=0;
  for(let y=Math.max(0,Math.floor(top));y<Math.min(n,bottom);y++)
    for(let x=Math.max(0,Math.floor(left));x<Math.min(n,right);x++)area+=+contains(x,y);
  assert(area>0);
  return {area,contains,bounds};
}

// Capture includes actual outlined and filled lettering, rather than a
// font substitution on another computer. Use its transparent gutter to
// separate the two lines, not a split inferred from the handle colours.
export async function readTexture(r){
  const prefix='data:image/png;base64,';
  assert(r.texture.startsWith(prefix));const bytes=Buffer.from(r.texture.slice(prefix.length),'base64');
  const {data,info}=await sharp(bytes,{limitInputPixels:1024*256,failOn:'warning'}).raw().toBuffer({resolveWithObject:true});
  const {width:w,height:h}=info;
  eq([w,h,info.channels],[1024,256,4]);eq(r.board.slice(2,4),[w,h]);
  const lines=[];
  for(let y=0;y<h;y++){
    let l=w,u=-1,ink=0,fill=0;
    for(let x=0;x<w;x++){
      const j=4*(w*y+x);
      if(!data[j+3])continue;
      l=Math.min(l,x);u=x;ink++;fill+=+(data[j+2]>150&&data[j+3]>200);
    }
    if(!ink)continue;
    if(!lines.length||lines.at(-1).bottom!==y-1)
      lines.push({left:w,right:-1,top:y,bottom:y,ink:0,fill:0});
    const q=lines.at(-1);
    q.left=Math.min(l,q.left);q.right=Math.max(u,q.right);q.bottom=y;q.ink+=ink;q.fill+=fill;
  }
  eq(lines.length,2);eq(r.rows.length,2);
  for(const [i,v] of lines.entries()){
    const k=r.rows[i];
    assert(k.text.length&&v.left>0&&v.right<w-1&&v.top>0&&v.bottom<h-1&&v.fill>0);
    eq([k.align,k.baseline,k.x,k.fill],['center','top',w/2,'#e9e5d8']);
    // Canvas may omit a normal weight when serialising the CSS font.
    const px=k.font.match(/(?:^|\s)(\d+)px(?:\s|$)/);
    assert(px&&k.y<v.bottom&&k.y+Number(px[1])>v.top);
  }
  return {w,h,lines,rows:r.rows,version:r.board[4],png:sha(bytes),rgba:sha(data)};
}

function plane(d,[width,height],tex){
  const c=clip(d),inv=c.clone().invert().elements,{w,h,lines}=tex;
  // Local plane z=0. Solve for NDC depth at the pixel centre, then
  // invert the homogeneous transform into canvas coordinates.
  const coord=(x,y)=>{
    const u=(x+.5)*2/n-1,v=1-(y+.5)*2/n;
    const z=-(u*inv[2]+v*inv[6]+inv[14])/inv[10];
    assert(Math.abs(z)<1);
    const t=j=>u*inv[j]+v*inv[j+4]+z*inv[j+8]+inv[j+12],q=t(3);
    return [(t(0)/q/width+.5)*w,(.5-t(1)/q/height)*h];
  };
  const line=(x,y)=>{
    const [u,v]=coord(x,y);
    assert(u>=0&&u<w&&v>=0&&v<h,'pixel off the canvas');
    return v<(lines[0].bottom+1+lines[1].top)/2?0:1;
  };
  const corners=lines.map(l=>box([l.left,l.right+1].flatMap(x=>[l.top,l.bottom+1].map(y=>
    project(c,(x/w-.5)*width,(.5-y/h)*height,0)))));
  for(const [l,r,t,b] of corners)assert(l>0&&r<n&&t>0&&b<n,'text outside an eye');
  return {line,corners};
}

function stamp(rgb,eye){
  let v=2166136261;
  for(let y=n-1;y>=0;y--)for(let x=0,k=offset(eye,0,y);x<n;x++,k+=3)
    v=Math.imul(v^rgb.readUIntBE(k,3),16777619);
  return v>>>0;
}

// Project the bottom of the whole soft fringe, not just the clear pane.
// A changed pixel must be below this line at both of its upper corners.
// These visits are front-wall views; reject an unsupported side view.
function openingLimit(draw,sh){
  const m=matrix(draw.projection).multiply(matrix(draw.view));
  const yaw=sh.look*Math.PI/180,[x,y,z]=sh.at;
  const edge=t=>project(m,x+t*Math.cos(yaw),y-sh.under-sh.soft.under,z-t*Math.sin(yaw));
  const [x0,y0]=edge(-sh.room),[x1,y1]=edge(sh.room);
  assert(x0<x1);
  const line=u=>y0+(y1-y0)*(u-x0)/(x1-x0);
  return (u,v)=>{
    assert(x0<=u&&u+1<=x1,'prompt beyond the front wall');
    const space=v-Math.max(line(u),line(u+1));
    assert(space>0,'a changed prompt pixel touches the view through the opening');
    return space;
  };
}

export function undoPrompt(rgb,eye,pair){
  eq(rgb.length,n*n*6);assert(eye===0||eye===1);
  eq(stamp(rgb,eye),pair.after,'final eye differs from prompt readback');
  const patch=Buffer.from(pair.patch,'base64'),bare=Buffer.from(rgb),changes=[];
  eq(patch.length,pair.n*6);eq(patch.toString('base64'),pair.patch);assert(pair.n>0);
  let prev=-1;
  for(let k=0;k<patch.length;k+=6){
    const i=patch.readUIntBE(k,3);
    assert(i>prev&&i<n*n,'invalid pixel order');prev=i;
    const x=i%n,y=n-1-Math.floor(i/n),j=offset(eye,x,y);
    const old=patch.readUIntBE(k+3,3),now=rgb.readUIntBE(j,3);
    assert(old!==now);bare.writeUIntBE(old,j,3);changes.push({x,y,old,now});
  }
  eq(stamp(bare,eye),pair.before,'reconstructed eye differs from pre-prompt readback');
  return {bare,changes};
}

export function measure(rgb,render,eye,tex){
  const indices=render.draws.flatMap((d,i)=>d.eye===eye?[i]:[]);eq(indices.length,2);
  const [bar,board]=indices.map(i=>render.draws[i]),[b,p]=indices.map(i=>render.pairs[i]);
  eq([bar.name,board.name,bar.order,board.order,bar.viewport],['way edge inside','xr words prompt',998,1000,[n*eye,0,n,n]]);
  eq([bar.step,bar.view,bar.projection,bar.viewport],[board.step,board.view,board.projection,board.viewport]);
  eq(b.after,p.before,'another draw changed the eye before the prompt');assert(b.n>0);
  const {bare,changes}=undoPrompt(rgb,eye,p),surface=footprint(bar),panel=plane(board,render.board,tex);
  const rows=tex.lines.map(()=>({all:[],inside:[],pale:[]}));
  const clearance=openingLimit(board,render.hide);
  let openingPx=Infinity;
  const [x0,x1,y0,y1]=surface.bounds;
  for(let y=Math.max(0,Math.floor(y0));y<Math.min(n,y1);y++)
    for(let x=Math.max(0,Math.floor(x0));x<Math.min(n,x1);x++)
      if(surface.contains(x,y))eq(bare.readUIntBE(offset(eye,x,y),3),bar.color,'not an unlit handle');
  assert(surface.area<=b.n);
  for(const {x,y,old,now} of changes){
    openingPx=Math.min(openingPx,clearance(x,y));
    const line=rows[panel.line(x,y)];
    line.all.push([x,y]);
    if(!surface.contains(x,y))continue;
    eq(old,bar.color);line.inside.push([x,y]);
    // Black edging cannot increase blue on a flat unlit marker. A rise
    // proves a contribution from the pale fill. We deliberately do not
    // call every other changed pixel an outline; some are mixtures.
    if((now&255)>(old&255))line.pale.push([x,y]);
  }
  const bands=rows.map(({all,inside,pale},i)=>{
    assert(all.length>0);
    const bounds=box(all),expected=panel.corners[i];
    for(const j of [0,1,2,3])assert(Math.abs(bounds[j]-expected[j])<6,'ink outside texture footprint');
    return {prompt:all.length,bounds,changed:inside.length,pale:pale.length,contact:box(inside),letters:box(pale)};
  });
  eq(bands[0].prompt+bands[1].prompt,p.n);
  return {eye,bar:bar.color.toString(16),painted:b.n,full:surface.area,bands,openingPx,
    changed:bands[0].changed+bands[1].changed,pale:bands[0].pale+bands[1].pale};
}
