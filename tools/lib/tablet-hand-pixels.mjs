// R429 on the hand. Work with the original, unscaled stereo buffer. Neither
// the centre of the head nor a bounding rectangle is a camera in this test.
import a from 'node:assert/strict';
import {Matrix4,Vector4} from 'three';
import sharp from 'sharp';
import {digest,raster} from './tablet-rows-pixels.mjs';

const eq=a.deepEqual;
function close(x,y,e=1e-5){
  a(Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<=e,x+' != '+y);
}
function matrix(m){
  a(m.length===16&&m.every(Number.isFinite));
  const t=new Matrix4().fromArray(m);a(Math.abs(t.determinant())>1e-8);
  return t;
}
function same(s,t){
  eq(s.length,t.length);s.forEach((x,k)=>close(x,t[k]));
}

// Inspect the actual letter pixels separately from what fillText was told.
// One cell per character (the two typefaces are monospaced). Keep the actual
// ink extents, not an assumption that every glyph fills its whole type box.
export function letterpress(dir,z,key,expected,size){
  const t=z.textures[key],bar=key==='bar',height=bar?32:size[1]/2;
  const [w,h]=size,channel=bar?1:0;
  const rgb=raster(dir,z.id+'-'+key,t.file,size);
  eq(t.size,size);eq(t.clear,[[0,0,w,h],'#020403',true]);
  a(Number.isInteger(t.paints)&&t.paints>=1);
  eq(t.calls.length,expected.length);
  const lines=t.calls.map((c,j)=>{
    const text=expected[j],dx=c.advance;
    eq(c.a,[text,18,(j+.5)*height]);
    eq(c.color,bar?'#bfe8c8':'#d0a070');
    a(c.plain&&c.dir!=='rtl'&&c.baseline==='middle'&&['left','start'].includes(c.align));
    a(c.font.startsWith((bar?'30':'26')+'px ')&&c.font.endsWith('monospace'));
    a(dx>0&&18+c.width<w);close(c.width,text.length*dx,.01);
    return {text,dx,cells:[...text].map(char=>({char,ink:0})),bounds:[w,h,-1,-1],ink:0};
  });
  const strength=new Float32Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const i=3*(y*w+x),r=rgb[i],g=rgb[i+1],b=rgb[i+2];
    if(r===2&&g===4&&b===3)continue;
    const line=lines[Math.floor(y/height)];a(line,'stale ink in unused row');
    const col=Math.floor((x+.5-18)/line.dx);
    a(line.cells[col],'ink outside the line');
    line.cells[col].ink++;line.ink++;
    const k=line.bounds;
    k[0]=Math.min(k[0],x);k[1]=Math.min(k[1],y);
    k[2]=Math.max(k[2],x);k[3]=Math.max(k[3],y);
    strength[y*w+x]=Math.max(0,(rgb[i+channel]-(bar?4:2))/(bar?228:206));
  }
  lines.forEach((line,j)=>{
    a(line.ink>0);const [l,t,r,b]=line.bounds;
    a(l>0&&r<w-1&&t>j*height&&b<(j+1)*height-1,'ink against edge');
    for(const c of line.cells)a(c.char===' '||c.ink>0,'missing letter on canvas');
  });
  return {key,w,h,height,channel,strength,lines,rgb:digest(rgb)};
}

// Re-set the expected text on a larger, empty page. No game, no intercepted
// calls or game fonts in this pass. Compare the original full RGB rectangle;
// the extra margins must be clean too. Chrome may switch raster backends
// after the first readback, so try both and say which one matched.
export async function typeset(page,source,expected){
  const {key,w,h}=source,pad=32;
  for(const cpu of [false,true]){
    const data=await page.evaluate(({key,w,h,pad,cpu,expected})=>{
      const c=document.createElement('canvas');c.width=w+2*pad;c.height=h+2*pad;
      const x=c.getContext('2d',cpu?{willReadFrequently:true}:{});
      x.fillStyle='#020403';x.fillRect(0,0,c.width,c.height);
      const bar=key==='bar';
      x.fillStyle=bar?'#bfe8c8':'#d0a070';
      x.font=(bar?30:26)+'px ui-monospace, Menlo, Consolas, monospace';
      x.textBaseline='middle';
      expected.forEach((s,i)=>x.fillText(s,pad+18,pad+(bar?32:h/2)*(i+.5)));
      return c.toDataURL('image/png');
    },{key,w,h,pad,cpu,expected});
    const png=Buffer.from(data.split(',')[1],'base64');
    const all=await sharp(png).removeAlpha().raw().toBuffer();
    const area=Buffer.alloc(w*h*3),stride=w+2*pad;
    eq(all.length,stride*(h+2*pad)*3);
    let outside=0;
    for(let y=0;y<h+2*pad;y++){
      if(y>=pad&&y<pad+h){
        const i=3*(y*stride+pad);all.copy(area,3*w*(y-pad),i,i+3*w);
      }
      for(let x=0;x<stride;x++){
        if(y>=pad&&y<pad+h&&x>=pad&&x<pad+w)continue;
        const i=3*(y*stride+x);
        if(all[i]!==2||all[i+1]!==4||all[i+2]!==3)outside++;
      }
    }
    if(digest(area)===source.rgb){
      eq(outside,0,'ink cut from original canvas');
      return {rgb:source.rgb,cpu,outside};
    }
  }
  a.fail('letters do not match independent setting: '+key+' '+expected.join(' | '));
}

// Local coordinates of the face are in metres. Invert the two perspective
// equations on its plane to recover (u,v) at each *pixel centre*. y runs down
// both the stored picture and the original canvas. Also check the inverse at
// all four corners against an independent homogeneous forward projection.
export function project(z,eye,key,[W,H],source){
  const e=z.views[eye],d=z.observed.live[key][eye];
  const {w,h}=source,[sx,sy]=d.size;
  eq(e.eye,eye?'right':'left');eq(d.v,[eye*W/2,0,W/2,H]);
  eq(d.size,z.face[key==='bar'?'strip':'picture'].size);
  close(sx/sy,w/h);
  for(const k of ['at','proj'])same(d[k],e[k]);
  const m=matrix(d.proj).multiply(matrix(d.at).invert()).multiply(matrix(d.world));
  const p=m.elements;
  const point=(u,v)=>{
    const q=new Vector4((u/w-.5)*sx,(.5-v/h)*sy,0,1).applyMatrix4(m);
    a(q.w>0&&Math.abs(q.z)<q.w);
    return [d.v[0]+d.v[2]*(1+q.x/q.w)/2,H*(1-q.y/q.w)/2];
  };
  const uv=(x,y)=>{
    const u=2*(x-d.v[0])/d.v[2]-1,v=1-2*y/H;
    const A=p[0]-u*p[3],B=p[4]-u*p[7],C=u*p[15]-p[12];
    const D=p[1]-v*p[3],E=p[5]-v*p[7],F=v*p[15]-p[13],det=A*E-B*D;
    a(det>0,'edge on or reversed');
    return [w*(.5+(C*E-F*B)/det/sx),h*(.5-(A*F-D*C)/det/sy)];
  };
  const corners=[[0,0],[w,0],[w,h],[0,h]].map(([u,v])=>{
    const [x,y]=point(u,v);
    same(uv(x,y),[u,v]);return [x,y];
  });
  const fits=corners.every(([x,y])=>x>=d.v[0]&&x<d.v[0]+d.v[2]&&y>=0&&y<H);
  return {uv,point,corners,fits};
}

// A footprint for the texture comparison, not a reconstruction of the shader.
// Integrate a 3 by 3 grid within the projected pixel. This matters for the
// narrow strokes: the canvas has many more samples than the headset frame.
function weights(src,u,v,du,dv){
  const {w,h,strength}=src;
  let f=0,r=0;
  for(let y=-1;y<=1;y++)for(let x=-1;x<=1;x++){
    const i=Math.floor(u+(x*du[0]+y*dv[0])/3),j=Math.floor(v+(x*du[1]+y*dv[1])/3);
    if(i>=0&&i<w&&j>=0&&j<h){f+=strength[j*w+i];r+=strength[j*w+w-1-i];}
  }
  return [f/9,r/9];
}
export function inspectEye(z,eye,size,src,pics){
  const [W,H]=size,start=eye*W/2,end=start+W/2,issues=[];
  const {live,blank,again}=pics;
  for(const q of [live,blank,again])eq(q.length,W*H*3);
  const planes=src.map(s=>{
    const lens=project(z,eye,s.key,size,s),{point,corners,fits}=lens;
    const range=axis=>corners.map(p=>p[axis]),xs=range(0),ys=range(1);
    if(!fits)issues.push(s.key+' cropped');
    const rows=s.lines.map(({text,dx,cells,bounds,ink})=>{
      const [l,t,r,b]=bounds;
      const heights=[l,(l+r+1)/2,r+1].map(x=>{
        const p=point(x,t),q=point(x,b+1);return Math.hypot(p[0]-q[0],p[1]-q[1]);
      });
      return {text,dx,bounds,ink,heights,nonspace:cells.filter(c=>c.char!==' ').length,
        changed:0,strong:0,peak:0,forward:0,mirror:0,energy:0,ref:0,rev:0,
        cellMax:cells.map(()=>0)};
    });
    return {s,lens,rows,minX:Math.floor(Math.min(...xs))-1,maxX:Math.ceil(Math.max(...xs))+1,
      minY:Math.floor(Math.min(...ys))-1,maxY:Math.ceil(Math.max(...ys))+1,changed:0,empty:0};
  });
  let off=0,offMax=0,restored=0,restoreMax=0,changes=0;
  const extra={edge:0,edgeMax:0,textReturn:0,feed:0,feedMax:0,elsewhere:0,elseMax:0};
  // The centre test is strict for every letter cell. For attribution only,
  // separate pixels whose *corner* is on the face; do not add them to ink.
  const corner=[[0,0],[1,0],[0,1],[1,1]];
  const edge=(x,y)=>planes.some(({s,lens})=>corner.some(([dx,dy])=>{
    const [u,v]=lens.uv(x+dx,y+dy);return u>=0&&u<=s.w&&v>=0&&v<=s.h;
  }));
  // In this model the camera screen (not the outage card) and the bar
  // are coplanar. Classify only the recorded face, not its bounding box.
  eq(planes[0].s.key,'bar');
  const {picture,strip}=z.face;
  const feedAt=(x,y)=>{
    if(!z.feed||z.card)return false;
    const {s,lens}=planes[0];
    return [[.5,.5],...corner].some(([dx,dy])=>{
      const [u,v]=lens.uv(x+dx,y+dy);
      const U=strip.at[0]+strip.size[0]*(u/s.w-.5);
      const V=strip.at[1]+strip.size[1]*(.5-v/s.h);
      return Math.abs(U-picture.at[0])<=picture.size[0]/2&&Math.abs(V-picture.at[1])<=picture.size[1]/2;
    });
  };
  const delta=(p,q,k)=>Math.max(Math.abs(p[k]-q[k]),Math.abs(p[k+1]-q[k+1]),Math.abs(p[k+2]-q[k+2]));
  for(let y=0;y<H;y++)for(let x=start;x<end;x++){
    const i=3*(y*W+x),d=delta(live,blank,i),err=delta(live,again,i);
    if(err){restored++;restoreMax=Math.max(restoreMax,err);}
    if(d)changes++;
    let hit=false;
    for(const plane of planes){
      if(x<plane.minX||x>plane.maxX||y<plane.minY||y>plane.maxY)continue;
      const {s,lens,rows}=plane,[u,v]=lens.uv(x+.5,y+.5);
      if(u<0||u>=s.w||v<0||v>=s.h)continue;
      a(!hit,'one sample on both card and list');hit=true;
      if(d)plane.changed++;
      const row=rows[Math.floor(v/s.height)];
      if(!row){if(d>8)plane.empty++;continue;}
      const signal=Math.max(0,live[i+s.channel]-blank[i+s.channel]);
      const du=lens.uv(x+1.5,y+.5),dv=lens.uv(x+.5,y+1.5);
      const [f,r]=weights(s,u,v,[du[0]-u,du[1]-v],[dv[0]-u,dv[1]-v]);
      row.forward+=f*signal;row.mirror+=r*signal;
      row.ref+=f*f;row.rev+=r*r;row.energy+=signal*signal;
      if(d)row.changed++;
      if(signal>8)row.strong++;
      row.peak=Math.max(row.peak,signal);
      const j=Math.floor((u-18)/row.dx);
      if(j>=0&&j<row.cellMax.length)row.cellMax[j]=Math.max(row.cellMax[j],signal);
    }
    if(d&&!hit){off++;offMax=Math.max(offMax,d);}
    if(!d&&!err)continue;
    if(hit||edge(x,y)){
      if(!hit&&d){extra.edge++;extra.edgeMax=Math.max(extra.edgeMax,d);}
      if(err)extra.textReturn++;
    }else if(d&&err&&!delta(blank,again,i)&&feedAt(x,y)){
      // Both later draws agree here, including the returned one. This
      // is *not* a good whole-frame control, even though the strip returned.
      extra.feed++;extra.feedMax=Math.max(extra.feedMax,d);
    }else{
      extra.elsewhere++;extra.elseMax=Math.max(extra.elseMax,err,d);
    }
  }
  if(extra.textReturn)issues.push('lettering did not return');
  if(extra.feed)issues.push('camera picture differed on first draw');
  if(extra.elsewhere)issues.push('unexplained difference outside lettering');
  const content=planes.map(({s,lens:{corners,fits},rows,changed,empty})=>{
    if(empty)issues.push(s.key+' changed beyond last row');
    for(const [i,r] of rows.entries()){
      const missing=[];
      r.cellMax.forEach((n,k)=>{if(r.text[k]!==' '&&n===0)missing.push(k);});
      r.missing=missing;r.present=r.nonspace-missing.length;
      r.strongCells=r.cellMax.filter((n,k)=>r.text[k]!==' '&&n>8).length;
      r.normal=r.forward/Math.sqrt(r.ref*r.energy||1);
      r.reflected=r.mirror/Math.sqrt(r.rev*r.energy||1);
      if(!r.strong||r.normal<=r.reflected||missing.length)
        issues.push(s.key+' row '+(i+1)+' missing or reversed');
    }
    return {key:s.key,corners,fits,changed,empty,rows};
  });
  return {id:z.id,step:z.step,eye:z.views[eye].eye,changes,off,offMax,restored,restoreMax,extra,content,issues};
}
