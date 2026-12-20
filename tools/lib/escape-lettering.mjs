// R463. The unit of observation is one eye on one display. A second
// plane using the same canvas is not necessarily visible. Likewise a
// clipped plane can still have every letter on screen.
import assert from 'node:assert/strict';
import {Matrix4,Vector4} from 'three';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {eye as n} from './xr-shelter-screen.mjs';
import {readTexture,undoPrompt} from './escape-ink.mjs';
import {fit} from './escape-pair.mjs';

const eq=assert.deepEqual,prec=x=>+x.toFixed(6);
export const marker='way edge inside',prompt='xr words prompt',again=prompt+' again';
const mat=a=>{eq(a.length,16);assert(a.every(Number.isFinite));return new Matrix4().fromArray(a);};
const pv=d=>mat(d.projection).multiply(mat(d.view));
const view=(matrix,x,y,z)=>{
  const p=new Vector4(x,y,z,1).applyMatrix4(matrix);
  assert(p.w>0&&Math.abs(p.z)<p.w,'unsupported depth');
  return [(1+p.x/p.w)*n/2,(1-p.y/p.w)*n/2];
};
const margins=([x,y])=>[x,n-x,y,n-y];

export async function lettering(r){
  const ink=await readTexture(r),{w,h}=ink;
  const rgba=await sharp(Buffer.from(r.texture.split(',')[1],'base64')).raw().toBuffer();
  eq(sha(rgba),ink.rgba);
  // At a fixed y the projective map is monotone on the visible side
  // of the camera. Keep the outer occupied texels for EACH scan line.
  // Each opaque, pale sample is real foreground, not a bounding-box corner.
  const lines=ink.lines.map(({top,bottom,ink:total,fill})=>{
    const rows=[];let all=0,pale=0;
    for(let y=top;y<=bottom;y++){
      let left=w,right=-1,first=w,last=-1;
      for(let x=0;x<w;x++){
        const i=4*(w*y+x);if(!rgba[i+3])continue;
        left=Math.min(left,x);right=x;all++;
        if(rgba[i+2]>150&&rgba[i+3]>200){first=Math.min(x,first);last=x;pale++;}
      }
      assert(left<=right);
      rows.push({y,left,right,first,last});
    }
    eq([all,pale],[total,fill]);return rows;
  });
  return {ink,lines};
}

function projectInk(d,[width,height],{ink:{w,h},lines}){
  const m=pv(d).multiply(mat(d.matrix));
  const point=(x,y)=>margins(view(m,width*(x/w-.5),height*(.5-y/h),0));
  // Include the entire square of every nontransparent source texel.
  // To PROVE clipping, require a pale source texel with ALL four
  // corners past the same border. Record conservative distances in
  // target pixels. Discard the first two pixels for the hard-cut test.
  return lines.map(rows=>{
    let inset=Infinity,miss=0,border=null;
    for(const {y,left,right,first,last} of rows){
      const v=[y,y+1];
      for(const j of v)inset=Math.min(inset,...point(left,j),...point(right+1,j));
      if(last<first)continue;
      for(const u of [first,last]){
        const corners=v.flatMap(j=>[point(u,j),point(u+1,j)]);
        for(let k=0;k<4;k++){
          const outside=-Math.max(...corners.map(p=>p[k]));
          if(outside>miss){miss=outside;border=['left','right','top','bottom'][k];}
        }
      }
    }
    return {inset:prec(inset),outside:prec(miss),border};
  });
}

// Use two near-centre points on the bottom edge of the soft fringe.
// They determine the full projected line even when a far corner of
// the opening lies outside the viewport. Only for H22's front wall.
function lowerEdge(d,sh){
  eq(sh.look,0);const [x,y,z]=sh.at;const m=pv(d);
  const [[x0,y0],[x1,y1]]=[-.1,.1].map(t=>view(m,x+t,y-sh.under-sh.soft.under,z));
  assert(x1>x0);
  const bottom=u=>y0+(y1-y0)*(u-x0)/(x1-x0);
  return (x,y)=>y-Math.max(bottom(x),bottom(x+1));
}
const rect=points=>{
  let l=n,r=-1,t=n,b=-1;
  for(const {x,y} of points){l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);}
  return points.length?[l,r,t,b]:null;
};

// Check an eye in render order; to recover the exact image before the
// text, undo *both* changes in reverse order. A zero-colour-change
// draw (e.g. outside the viewport) must really be an identity.
export function count(r,i,tex,rgb=null){
  const list=r.draws.flatMap((d,j)=>d.eye===i?[{d,p:r.pairs[j]}]:[]);
  const [{d:bar,p:base},...rest]=list;
  eq(bar.name,marker);eq(rest.map(x=>x.d.name).sort(),r.copy?[prompt,again]:[prompt]);
  eq([tex.ink.rows,tex.ink.version],[r.rows,r.board[4]]);
  for(const [j,{p,d}] of list.entries()){
    eq([d.step,d.viewport,d.view,d.projection],[bar.step,[i*n,0,n,n],bar.view,bar.projection]);
    if(j)eq(list[j-1].p.after,p.before,'another draw between the handle and lettering');
    assert(Number.isSafeInteger(p.n)&&p.n>=0&&p.n<=n*n);
    if(!p.n)eq([p.before,p.bounds],[p.after,null]);
    else{
      const [l,u,t,b]=p.bounds;assert(l>=0&&u<n&&t>=0&&b<n&&l<=u&&t<=b);
      assert(p.n<=(u-l+1)*(b-t+1));
    }
  }
  let bare=rgb,opening=Infinity;
  const panels=[];
  for(const {d,p} of rest.reverse()){
    const lines=projectInk(d,r.board,tex),below=lowerEdge(d,r.hide);
    let changes,pale;
    if(rgb){
      if(p.n){
        ({changes,bare}=undoPrompt(bare,i,p));
        eq(rect(changes),p.bounds);
        // A draw may be only a clipped outline or a dark fringe.
        // A blue-channel increase above the handle's own blue is
        // positive evidence of the pale fill reaching the framebuffer.
        pale=changes.filter(({old,now})=>(now&255)>Math.max(old&255,bar.color&255)).length;
        for(const {x,y} of changes)opening=Math.min(opening,below(x,y));
      }else{eq(p.patch,'');pale=0;}
    }
    // 'fit' names the tested plane 'xr words prompt'. Verify the names
    // above, and test the actual matrices of each plane separately.
    const {axisGap,inkGap,center}=fit([bar,{...d,name:prompt}],r.board,i,changes);
    const whole=lines.every(x=>x.inset>=0);
    if(whole)assert(p.n>0,'no visible ink in an in-bounds copy');
    panels.push({name:d.name===prompt?'main':'repeat',n:p.n,whole,cut:lines.some(x=>x.outside>2),
      lines,axisGap,center,...(rgb?{pale,inkGap:inkGap??null}:{})});
  }
  panels.sort((a,b)=>a.name.localeCompare(b.name));
  const visible=panels.filter(t=>t.n).length,whole=panels.filter(t=>t.whole).length;
  if(rgb)assert(visible>0&&Number.isFinite(opening)&&opening>0,'letters in the opening');
  return {bare,eye:{index:i,handle:base.n,panels,visible,whole,cutAll:panels.every(t=>t.cut),
    ...(rgb?{opening:prec(opening)}:{})}};
}
