// H22 outside. A prompt/desk bounding-box intersection is not evidence
// that a letter falls on the desk. Use the contributing draw, the actual
// canvas, two normal display readbacks, and the final PNG of each eye.
import assert from 'node:assert/strict';
import {Matrix4,Vector4} from 'three';
import sharp from 'sharp';
import {sha,digest} from './locker-night.mjs';
import {readTexture,undoPrompt} from './escape-ink.mjs';
import {imageEye} from './escape-pair.mjs';
import {eye as n} from './xr-shelter-screen.mjs';
import {office} from './desk-live.mjs';

const eq=assert.deepEqual,round=v=>+v.toFixed(4);
const mat=a=>{eq(a.length,16);assert(a.every(Number.isFinite));return new Matrix4().fromArray(a);};
const clip=d=>mat(d.projection).multiply(mat(d.view)).multiply(mat(d.matrix));
const xy=(m,x,y,z)=>{
  const p=new Vector4(x,y,z,1).applyMatrix4(m);
  assert(p.w>0&&Math.abs(p.z)<p.w);
  return [(1+p.x/p.w)*n/2,(1-p.y/p.w)*n/2];
};
const hex=v=>v.toString(16).padStart(6,'0');
const r=v=>v>>>16,b=v=>v&255;
// Descriptive byte value, as in valve-picture-check. Not linear light,
// a physical display reading, a readability threshold or a contrast test.
export const level=v=>round(.2126*r(v)+.7152*(v>>>8&255)+.0722*b(v));
const range=a=>a.length?[Math.min(...a),Math.max(...a)]:null;
const box=a=>a.length?[...range(a.map(t=>t.x)),...range(a.map(t=>t.y))]:null;

// Read the two indexed triangles in the file served for this visit.
// Compare their exact corner order to the active span of the joined mesh.
export function deskFace(bytes){
  eq(sha(bytes),office);eq(bytes.toString('ascii',0,4),'glTF');
  const end=20+bytes.readUInt32LE(12),g=JSON.parse(bytes.subarray(20,end));
  const nodes=g.nodes.filter(m=>m.name==='office_glow');eq(nodes.length,1);
  const primitives=g.meshes[nodes[0].mesh].primitives;eq(primitives.length,1);
  const p=primitives[0],points=g.accessors[p.attributes.POSITION],idx=g.accessors[p.indices];
  eq([points.count,points.type,points.componentType,idx.count,idx.type,idx.componentType],
    [4,'VEC3',5126,6,'SCALAR',5123]);
  function start(a){
    const v=g.bufferViews[a.bufferView];eq([v.buffer,v.byteStride],[0,undefined]);
    return end+8+(v.byteOffset??0)+(a.byteOffset??0);
  }
  const vertices=Array.from({length:4},(_,i)=>[0,1,2].map(k=>bytes.readFloatLE(start(points)+12*i+4*k)));
  const indices=Array.from({length:6},(_,i)=>bytes.readUInt16LE(start(idx)+2*i));
  eq(indices,[0,1,2,0,2,3]);
  const [x,y,z]=points.min,[u,v,w]=points.max;assert(x<u&&y<v&&z===w);
  eq(vertices,[[x,y,z],[u,y,z],[u,v,z],[x,v,z]]);
  return {vertices,indices};
}

function panel(d,{vertices,indices}){
  const q=d.quad;eq(q.part,'office_glow');
  eq(q.indices.map(i=>i-q.indices[0]),indices);
  eq(q.points,indices.map(i=>vertices[i]));
  eq(q.colors.length,indices.length);assert(q.colors.every(a=>a.every(Number.isFinite)));
  for(const a of q.colors)eq(a,q.colors[0]);
  assert(q.at>=0&&q.at%3===0&&q.at+indices.length<=q.count&&q.count%3===0);
  eq(d.matrix,new Matrix4().toArray());
  const m=clip(d),corners=vertices.map(v=>xy(m,...v));
  // The quad is counterclockwise in world XY and y points down in the
  // image. Test the entire unit square against all four half-planes.
  const planes=corners.map(([x,y],i)=>{
    const [u,v]=corners[(i+1)%4],dx=u-x,dy=v-y;
    const radius=(Math.abs(dx)+Math.abs(dy))/2;
    return (a,c)=>{
      const v=dy*(a+.5-x)-dx*(c+.5-y);
      return v>radius?1:v<-radius?-1:0;
    };
  });
  return {corners:corners.map(p=>p.map(round)),test:(x,y)=>{
    const state=planes.map(f=>f(x,y));
    return state.includes(-1)?'away':state.includes(0)?'boundary':'inside';
  }};
}

export async function canvas(draw){
  const tex=await readTexture(draw),{w,h,rows,lines}=tex;
  const data=await sharp(Buffer.from(draw.texture.split(',')[1],'base64')).raw().toBuffer();
  eq(sha(data),tex.rgba);
  const words=rows.map((row,i)=>{
    const lex=row.text.split(' '),{top,bottom}=lines[i];
    eq(row.gaps.length,lex.length-1);
    for(const [k,gap] of row.gaps.entries()){
      assert(gap>0&&gap<w&&(!k||gap>row.gaps[k-1]));
      // No pale letter may straddle a word split. Check each cut on
      // the actual canvas, not an assumed width for the chosen font.
      for(let y=top;y<=bottom;y++){
        const j=4*(w*y+Math.floor(gap));assert(!data[j+3]||data[j]===0,'split inside a letter');
      }
    }
    return lex;
  });
  return {tex,words,data};
}

function project(d,[width,height],{tex:{w,h,lines,rows}}){
  const m=clip(d),inv=m.clone().invert().elements;
  const point=(u,v)=>xy(m,(u/w-.5)*width,(.5-v/h)*height,0);
  const corners=[[0,0],[w,0],[w,h],[0,h]].map(p=>point(...p));
  const margin=Math.min(...corners.flatMap(p=>p.flatMap(a=>[a,n-a])));
  assert(margin>0,'board clipped');
  const split=(lines[0].bottom+1+lines[1].top)/2;
  function locate(x,y){
    // Intersect this output pixel's centre ray with the real canvas.
    const a=2*(x+.5)/n-1,c=1-2*(y+.5)/n;
    const z=-(a*inv[2]+c*inv[6]+inv[14])/inv[10];assert(Math.abs(z)<1);
    const t=k=>a*inv[k]+c*inv[k+4]+z*inv[k+8]+inv[k+12];
    const u=w*(.5+t(0)/t(3)/width),v=h*(.5-t(1)/t(3)/height);
    assert(u>=0&&u<w&&v>=0&&v<h);
    const line=+(v>=split),word=rows[line].gaps.filter(g=>u>=g).length;
    return {line,word};
  }
  return {point,locate,margin:round(margin)};
}

function summary(samples){
  const on=samples.filter(p=>p.contact);
  const warm=on.filter(p=>r(p.now)>b(p.now));
  const dark=on.filter(p=>r(p.now)<r(p.old));
  const core=on.filter(p=>p.core),black=on.filter(p=>p.black);
  return {all:samples.length,bounds:box(samples),contact:on.length,where:box(on),
    boundary:samples.filter(p=>p.area==='boundary').length,
    warm:warm.length,dark:dark.length,both:warm.filter(p=>r(p.now)<r(p.old)).length,
    fillCentre:core.length,blackCentre:black.length,
    before:[...new Set(on.map(p=>hex(p.old)))].sort(),
    level:range(on.map(p=>level(p.now))),gain:range(on.map(p=>r(p.now)-r(p.old)))};
}

export function measureDesk(rgb,draw,i,ink,face){
  const list=draw.draws.filter(d=>d.eye===i);eq(list.length,2);
  const [light,text]=list;
  eq([light.name,text.name,light.order,text.order],['rooms unlit: one mesh','xr words prompt',0,1000]);
  eq([light.view,light.projection,light.viewport,light.step],[text.view,text.projection,[n*i,0,n,n],526]);
  eq([text.viewport,text.step],[light.viewport,526]);
  const pair=draw.pairs[i],{bare,changes}=undoPrompt(rgb,i,pair),desk=panel(light,face);
  const map=project(text,draw.board,ink),buf=Buffer.from(pair.light,'base64');
  eq(buf.toString('base64'),pair.light);eq(buf.length,changes.length*6);
  const samples=new Map();
  for(const [j,q] of changes.entries()){
    const {x,y,old}=q,area=desk.test(x,y),a=buf.readUIntBE(6*j,3),c=buf.readUIntBE(6*j+3,3);
    // The desk and the prompt are NOT consecutive draws. In addition
    // to projection, require proof the joined draw changed this sample
    // AND that RGB survived up to the instant the words were drawn.
    const contact=area==='inside'&&a!==c&&c===old;
    if(contact){
      // The strip is blue and the pale type is warm. Black alone cannot
      // reverse red and blue. A loss of red cannot be pale fill alone.
      assert(r(old)<b(old)&&r(old)<0xe9,'unexpected strip colour');
    }
    samples.set(n*y+x,{...q,...map.locate(x,y),area,contact,drawChanged:a!==c,stayed:c===old});
  }
  // Independent source check. Count unique output pixels hit by the
  // centre of at least one solid cream texel, or a black outline texel.
  // These sets can overlap: the GPU filters the texture before blending.
  const {tex:{lines,w},words,data}=ink;
  for(const [line,row] of lines.entries())for(let y=row.top;y<=row.bottom;y++)
    for(let x=row.left;x<=row.right;x++){
      const j=4*(w*y+x);if(!data[j+3])continue;
      const solid=data.readUInt32BE(j)===0xe9e5d8ff,black=data.readUIntBE(j,3)===0;
      if(!solid&&!black)continue;
      const [u,v]=map.point(x+.5,y+.5),q=samples.get(Math.floor(v)*n+Math.floor(u));
      if(!q)continue;
      eq(line,q.line);if(solid)q.core=true;if(black)q.black=true;
    }
  const all=[...samples.values()],hits=all.filter(p=>p.contact);
  const bands=words.map((row,line)=>{
    const a=all.filter(q=>q.line===line);
    return {...summary(a),words:row.map((word,j)=>({word,...summary(a.filter(q=>q.word===j))}))};
  });
  for(const band of bands)assert(band.words.every(t=>t.all>0),'lost a word');
  eq(bands.reduce((s,v)=>s+v.all,0),pair.n);
  const detail=summary(all),at=all.filter(p=>p.area==='inside');
  return {bare,samples,record:{i,pre:sha(imageEye(bare,i)),post:sha(imageEye(rgb,i)),
    desk:desk.corners,margin:map.margin,inside:at.length,unchanged:at.filter(p=>!p.drawChanged).length,
    overwritten:at.filter(p=>p.drawChanged&&!p.stayed).length,
    patches:[sha(buf),sha(Buffer.from(pair.patch,'base64'))],
    hitMap:digest(hits.map(p=>[p.x,p.y,p.old,p.now,p.line,p.word])),...detail,bands}};
}
