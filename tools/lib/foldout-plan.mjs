// R768. Orthographic proof of the three westbound measurements.
// Project the posed triangles, not a rectangle in place of the stand.
// Only the navigation test, sound radius and guide marks are overlays.
import assert from 'node:assert/strict';
import * as T from 'three';
import sharp from 'sharp';
import {hash,sha,rules,nav} from './listener-walk.mjs';
import {mm} from './pamphlet-clearance.mjs';
import {width,depth} from './foldout-object.mjs';
import {rel} from './foldout-input.mjs';
import {raster} from './vessel-raster.mjs';

const eq=assert.deepStrictEqual,W=1280,H=640,w=808,scale=2.45;
const colour={body:'#77eef7',arc:'#ffc35b',paper:'#faf4e5',muted:'#b5c7d1'};
const X=x=>w/2+(40-x)*scale,Y=z=>H/2+(-390-z)*scale;
const V=(...p)=>new T.Vector3(...p);
// South is up, as it is on the page seen from the north aisle.
// Use the world matrix captured at the same draw as the colour sample.
async function overhead(source){
  const {home}=source.notes,span=w/scale/2000,rise=H/scale/2000;
  const lens=new T.OrthographicCamera(-span,span,rise,-rise,.01,4);
  const aim=V(home.x+.04,0,home.z-.390);
  lens.position.copy(aim);lens.position.y=2;lens.up.set(0,0,1);lens.lookAt(aim);
  lens.updateMatrixWorld(true);
  for(const [x,z] of [[81,-400],[-81,-400],[50,-433],[150,-417]]){
    const a=V(home.x+x/1000,.59,home.z+z/1000).project(lens);
    assert(Math.abs(w*(a.x+1)/2-X(x))<1e-8&&Math.abs(H*(1-a.y)/2-Y(z))<1e-8);
  }
  const {ids,materials}=raster(lens,2*w,2*H,source.prop);
  const rgb=Buffer.alloc(12*w*H),ink=materials.map(m=>m&&new T.Color(...m.tint).convertLinearToSRGB().toArray());
  const grid=v=>Math.abs(v-Math.round(v/20)*20)<.18;
  const seen={};let last=-1;
  for(let i=0;i<ids.length;i++){
    const u=(i%(2*w)+.5)/2,v=(Math.floor(i/(2*w))+.5)/2;
    const x=40+(w/2-u)/scale,z=-390+(H/2-v)/scale,id=ids[i];
    const key=materials[id]?.piece;
    if(id){seen[key]=(seen[key]??0)+1;last=v;}
    const fade=1-.23*((v/H-.5)**2+(u/w-.5)**2);
    for(let k=0;k<3;k++){
      const background=[17,34,47][k]+(grid(x)||grid(z)?17:0);
      rgb[i*3+k]=Math.round((id?ink[id][k]*255:background)*fade);
    }
  }
  assert(seen.hem&&seen.paper&&seen.piping&&seen.pleats);
  const edge=-depth+source.notes.contact.travel;
  assert(Math.abs(last-Y(edge))<.6);
  const pixels=await sharp(rgb,{raw:{width:2*w,height:2*H,channels:3}}).resize(w,H).raw().toBuffer();
  return {pixels,seen,last};
}
export async function diagram(source,key,cue){
  const {notes:n}=source,{guard,home,contact,trigger,check,pace}=n;
  const {body}=rules.hand,range=mm(trigger),r=mm(body),[x,z]=rel(...guard);
  eq([range,r,n.angle,n.step,n.age,contact.k],[450,40,0,3045,null,3045]);
  const radius=mm(Math.hypot(guard[0]-home.x,guard[1]-home.z));
  const inside=radius<range,flex=+contact.travel.toFixed(3);
  const stop=key==='stop',brush=key==='brush',gap=stop?-mm(contact.span):Math.abs(check.gap);
  eq([x,z,pace,inside,contact.pressing,!!check.touches,check.cut,flex,gap],
    [stop?150:50,stop?-416.6667:brush?-433.3333:-450,stop?'still':'walk',key!=='miss',
     brush,brush,[],brush?6.667:0,stop?29:brush?0:10]);
  eq(cue,inside?[[n.step,nav.noise[27].code,x,z]]:[]);
  const {pixels,seen,last}=await overhead(source);
  const {paper,muted,arc,body:blue}=colour,px=X(x),py=Y(z),s=r*scale;
  const l=X(width/2),h=X(-width/2),rest=Y(-depth),actual=Y(-depth+contact.travel);
  assert(px-s>0&&py+s<H&&h<w);
  if(stop)assert(Math.abs(l-(px+s)-gap*scale)<1e-6);
  else assert(Math.abs(py-s-actual-gap*scale)<.001);
  // Keep the dimensions off the outlines. No arrow inside a touch.
  const dim=stop?[px+s,py,l,py]:brush?[X(-54),actual,X(-54),rest]:[px,rest,px,py-s];
  const [a,b,c,d]=dim;
  const mark=(x,y)=>stop?`M${x} ${y-8}v16`:`M${x-8} ${y}h16`;
  const measure=`M${a} ${b}L${c} ${d}`+mark(a,b)+mark(c,d);
  const value=brush?flex:gap;
  assert(Math.abs(Math.hypot(c-a,d-b)-value*scale)<.002);
  const title=brush?'Edge pushed in':stop?'Gap at the side':'Gap in front';
  const left=852;
  const detail=stop?['The guard stopped short.','The rack still fell.']:brush?
    ['The edge folded back.','The rack fell.']:['The guard walked clear.','The rack stayed up.'];
  const overlay=Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs><clipPath id="aisle"><rect width="${w}" height="${H}"/></clipPath></defs>
  <g clip-path="url(#aisle)">
    <rect x="${px-s}" y="${py-s}" width="${2*s}" height="${2*s}" fill="${blue}" fill-opacity=".19"/>
    <circle cx="${X(0)}" cy="${Y(0)}" r="${range*scale}" stroke="${arc}" fill="none" stroke-width="3.5"/>
    <path d="M${l} ${rest}H${h}" stroke="${paper}" stroke-dasharray="8 6" stroke-width="3"/>
    <rect x="${px-s}" y="${py-s}" width="${2*s}" height="${2*s}" stroke="${blue}" stroke-width="3" fill="none"/>
    <circle cx="${px}" cy="${py}" r="7" fill="${blue}" stroke="#0b1923" stroke-width="2.5"/>
    <path d="${measure}" stroke="#101e28" fill="none" stroke-width="5"/>
    <path d="${measure}" stroke="#ffffff" fill="none" stroke-width="2.6"/>
    <path d="M42 587v12h${scale*40}v-12" fill="none" stroke="${muted}" stroke-width="2"/>
    <text x="156" y="606" font-family="DejaVu Sans" font-size="21" fill="${muted}">40 mm</text>
  </g>
  <g font-family="DejaVu Sans">
    <rect x="${w}" width="${W-w}" height="${H}" fill="#0e1d28"/>
    <path d="M${w} 0V640" stroke="#334959" stroke-width="2"/>
    <text x="${left}" y="68" font-size="26" fill="${muted}">${title}</text>
    <text x="${left-3}" y="151" font-weight="bold" font-size="65" fill="${paper}">${value} mm</text>
    <text x="${left}" y="215" font-size="25" fill="${paper}">${detail[0]}</text>
    <text x="${left}" y="253" font-size="25" fill="${paper}">${detail[1]}</text>
    <path d="M${left} 297H1236" stroke="#384d5c" stroke-width="2"/>
    <text x="${left}" y="347" font-size="22" fill="${muted}">Top view of the map shelf</text>
    <g font-size="23" fill="${paper}">
      <rect x="${left}" y="389" width="24" height="24" fill="none" stroke="${blue}" stroke-width="3"/>
      <text x="900" y="410">Guard’s movement square</text>
      <path d="M${left} 461h28" stroke="${arc}" stroke-width="4"/>
      <text x="900" y="469">Clatter radius · ${range} mm</text>
      <path d="M${left} 520h28" stroke="${paper}" stroke-dasharray="7 4" stroke-width="3"/>
      <text x="900" y="528">Edge at rest</text>
    </g>
    <text x="${left}" y="602" font-size="21" fill="${muted}">Centre ${inside?'inside':'outside'} at ${radius} mm</text>
  </g></svg>`);
  const bg=Buffer.alloc(3*W*H);
  for(let j=0;j<H;j++)pixels.copy(bg,3*j*W,3*j*w,3*(j+1)*w);
  const rgb=await sharp(bg,{raw:{width:W,height:H,channels:3}}).composite([{input:overlay}]).removeAlpha().raw().toBuffer();
  eq(rgb.length,3*W*H);
  return {pixels:rgb,notes:{...n,plan:{scale,dim,seen,last,flex,gap,value,x,z,radius,cue,
    graphic:sha(overlay),overhead:sha(pixels),source:hash(source.prop)}}};
}
