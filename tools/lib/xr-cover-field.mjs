// R448 / R492 / R493. A pinhole calculation only. No game, Three camera,
// WebGL, prompts, masks or downsampled contact sheets as inputs. Coordinates
// in a hiding spot: [right, up, forward], metres from the resting eye centre.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {XR} from '../../src/xr/numbers.js';

const eq = assert.deepEqual;
const {hand,stage} = JSON.parse(read('config/rules.json'));
const {hides} = JSON.parse(read('data/map.json'));
const {hide:H, words:W, way:Q} = XR;
const {sin,cos,abs,min,max,atan2,tan,PI} = Math;
export const size = 320;
const half = size / 2;
const rad = d => d * PI / 180;
const deg = r => r * 180 / PI;
const ipd = .063; // iwer 2.9.2, square 90-degree eye with parallel axes
const eyeAt = i => (i - .5) * ipd;
const sign = [-1,1];
const gap = W.inSpot.gap;
export const boardWalls = ['front','left','back','right'];

export function site(code) {
  assert(code === 'H2' || code === 'H5');
  const i = hides.findIndex(h=>h.code===code), h = hides[i];
  const {band,dim,byKind} = stage.hide;
  eq([byKind,band,dim,H.byBand,XR.hands.light],[false,[14,20,82,88],.25,true,'right']);
  const f = H.far, slope = tan(rad(hand.fov)/2);
  const halfWidth = f * slope * 16 / 9;
  const [ceil,top,floor,bottom] = band.map(b=>f*slope*(50-b)/50);
  const side = max(H.room,halfWidth + H.soft);
  const eye = h.eye ?? hand.eye;
  const [lx,lz] = h.look ?? [h.ex,h.ey];
  const yaw = deg(atan2(h.x-lx,h.y-lz));
  const heading = deg(atan2(h.x-h.ex,h.y-h.ey));
  const orient = h.kind === 'under' ? 'across' : 'upright';
  const {long,thick} = Q.bar, edge = Q.inside;
  const centre = [-edge.aside,max(H.handFloor+edge.least-eye,-edge.under),edge.far];
  const dims = orient==='across' ? [long,thick,thick] : [thick,long,thick];
  const grip = centre.map((c,k)=>[c-dims[k]/2,c+dims[k]/2]);
  return {code,i,name:h.name,place:[h.x,eye,h.y],lookPoint:[lx,lz],exit:[h.ex,h.ey],
    yaw,heading,f,dim,halfWidth,ceil,top,floor,bottom,side,orient,grip,centre};
}

// The shell does not yaw with the eyes. At a corner the board can
// remain on the previous wall, so the wall is supplied, never guessed.
function plane(beta,dist,u,v) {
  return [u*cos(beta)-dist*sin(beta),v,dist*cos(beta)+u*sin(beta)];
}
export function board(s,turn=0,wall='front') {
  const k=boardWalls.indexOf(wall); assert(k>=0 && Number.isFinite(turn));
  const d=k===0?s.f:s.side, beta=k*PI/2, theta=rad(turn)-beta;
  assert(cos(theta)>1e-3,'facing away from the specified wall');
  const low=k===3?-s.f:-s.side, high=k===1?s.f:s.side;
  const w=W.prompt.width*d/W.prompt.far, h=W.prompt.height*d/W.prompt.far;
  const raw=-d*tan(theta);
  assert(raw>=low-W.inSpot.edge && raw<=high+W.inSpot.edge,'wrong wall');
  const along=max(low+w/2,min(high-w/2,raw));
  const up=k===0?s.bottom-gap-h/2:W.prompt.up*d/W.prompt.far;
  const centre=plane(beta,d,along,up);
  const corners=sign.flatMap(a=>sign.map(b=>plane(beta,d,along+a*w/2,up+b*h/2)));
  return {wall,w,h,d,along,up,centre,corners};
}
export function world(s,[x,y,z]) {
  const a=rad(s.yaw);
  return [s.place[0]+cos(a)*x-sin(a)*z,s.place[1]+y,s.place[2]-sin(a)*x-cos(a)*z];
}

// Angle right of the window centre, NOT the head. Only a vertical line
// at the supplied location is tested. No mesh width, pose or occlusion.
export function column(s,[x,z],turn=0) {
  assert(Number.isFinite(x)&&Number.isFinite(z));
  const a=rad(s.yaw),dx=x-s.place[0],dz=z-s.place[2];
  const right=dx*cos(a)-dz*sin(a),forward=-dx*sin(a)-dz*cos(a);
  assert(Math.hypot(dx,dz)>0);
  const eyes=[0,1].map(i=>{
    const [e,,f]=lens(i,turn).origin;
    const cross=forward>f ? e+(right-e)*(s.f-f)/(forward-f) : null;
    return {rightOfAxis:deg(atan2(right-e,forward-f)),cross,
      inPane:cross!==null && abs(cross)<s.halfWidth,
      inOuter:cross!==null && abs(cross)<s.halfWidth+H.soft};
  });
  return {at:[x,z],turn,right,forward,bearing:deg(atan2(right,forward)),eyes};
}

export function lens(i,turn=0,pitch=0) {
  assert((i===0||i===1)&&Number.isFinite(turn)&&Number.isFinite(pitch)&&abs(pitch)<90);
  const a=rad(turn),b=rad(pitch),sa=sin(a),ca=cos(a),sb=sin(b),cb=cos(b),e=eyeAt(i);
  const origin=[ca*e,0,sa*e];
  function project([x,y,z]) {
    const across=ca*x+sa*z-e,along=ca*z-sa*x;
    const depth=cb*along+sb*y;
    if(depth<=1e-6)return null;
    return [half*(1+across/depth),half*(1-(cb*y-sb*along)/depth)];
  }
  function ray(x,y) {
    const u=(x+.5)/half-1,v=1-(y+.5)/half;
    const along=cb-sb*v;
    return [ca*u-sa*along,sb+cb*v,ca*along+sa*u];
  }
  function extent(corners) {
    const p=corners.map(project);
    if(p.some(x=>x===null))return {ahead:false,across:null,down:null,whole:false};
    const span=k=>[min(...p.map(a=>a[k])),max(...p.map(a=>a[k]))];
    const across=span(0),down=span(1);
    return {ahead:true,across,down,whole:[across,down].every(([l,r])=>l>=0&&r<=size)};
  }
  return {origin,project,ray,extent};
}

// Independent ray-box test against the inside grip at rest. It is drawn
// over the dark shell, not between the room and the black mask.
export function meets(o,v,box) {
  if(v[0]===0&&v[1]===0&&v[2]===0)return false;
  let lo=0,hi=Infinity;
  for(let k=0;k<3;k++){
    if(abs(v[k])<1e-12){
      if(o[k]<box[k][0]||o[k]>box[k][1])return false;
      continue;
    }
    const x=(box[k][0]-o[k])/v[k],y=(box[k][1]-o[k])/v[k];
    lo=max(lo,min(x,y));hi=min(hi,max(x,y));
    if(lo>hi)return false;
  }
  return hi>0;
}

export const PANE=1,OUTER=2,BAR=4,BOARD=8;
// Centre samples only. OUTER is a conservative bounding rectangle that
// includes all feathered corners, not a promise of non-black pixels.
export function field(s,i,turn=0,pitch=0,wall='front') {
  const p=board(s,turn,wall),cam=lens(i,turn,pitch),o=cam.origin;
  const extent=cam.extent(p.corners);
  const beta=boardWalls.indexOf(wall)*PI/2,ca=cos(beta),sa=sin(beta);
  const advance=p.d+sa*o[0]-ca*o[2],dx=o[0]*ca+o[2]*sa;
  const facets=new Uint8Array(size*size);
  const rows={clear:[],outer:[],grip:[],textBox:[]};
  let barInPane=0,barInOuter=0,boardOverBar=0,boardInOuter=0;
  for(let y=0;y<size;y++){
    let clear=0,outer=0,grip=0,text=0;
    for(let x=0;x<size;x++){
      const v=cam.ray(x,y);let q=0;
      if(v[2]>0){
        const d=(s.f-o[2])/v[2],r=abs(o[0]+v[0]*d),u=v[1]*d;
        if(r<s.halfWidth+H.soft && u>s.bottom && u<s.ceil){outer++;q|=OUTER;}
        if(r<s.halfWidth && u>s.floor && u<s.top){clear++;q|=PANE;}
      }
      if(meets(o,v,s.grip)){
        grip++;if(q&PANE)barInPane++;if(q&OUTER)barInOuter++;q|=BAR;
      }
      const along=ca*v[2]-sa*v[0];
      if(along>0){
        const t=advance/along;
        if(abs(dx+(v[0]*ca+v[2]*sa)*t-p.along)<p.w/2 && abs(v[1]*t-p.up)<p.h/2){
          text++;if(q&OUTER)boardInOuter++;if(q&BAR)boardOverBar++;q|=BOARD;
        }
      }
      facets[y*size+x]=q;
    }
    rows.clear.push(clear);rows.outer.push(outer);rows.grip.push(grip);rows.textBox.push(text);
  }
  const occupied=list=>{
    const n=list.reduce((a,b)=>a+b,0);
    return {n,rows:n?[list.findIndex(v=>v>0),list.findLastIndex(v=>v>0)]:null};
  };
  const counts=Object.fromEntries(Object.entries(rows).map(([key,list])=>[key,occupied(list)]));
  return {facets,stats:{eye:i,turn,pitch,wall,...counts,extent,
    // y is in pixel-edge coordinates, not the nearest pixel index.
    horizon:half*(1+tan(rad(pitch))),barInPane,barInOuter,boardOverBar,boardInOuter}};
}
