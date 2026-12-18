// R436. A camera pixel is not an eye pixel. Use the camera's raw difference
// AND the recorded skin to locate the figure, then follow each eye ray back
// through the tilted picture. Count the direct image, never a contact sheet.
import assert from 'node:assert/strict';
import {Matrix4,Vector3} from 'three';
import {near,polygons} from './valve-sight-pixels.mjs';

const W=480,H=270,N=640,eq=assert.deepEqual;
const matrix=m=>new Matrix4().fromArray(m);
const project=v=>matrix(v.proj).multiply(matrix(v.at).invert());
const side=(a,b,x,y)=>(b.x-a.x)*(y-a.y)-(b.y-a.y)*(x-a.x);
function inside(a,b,c,x,y){
  const s=side(a,b,x,y),t=side(b,c,x,y),u=side(c,a,x,y);
  return (s>=0&&t>=0&&u>=0)||(s<=0&&t<=0&&u<=0);
}
function skin(p,geometry){
  const {points,joints,indices}=geometry,vp=project(p);
  eq(points.length,joints.length);eq(indices.length%3,0);
  eq([...new Set(joints)].sort(),['arms 0','arms 1','body','hands 0','hands 1','head','legs 0','legs 1']);
  const pixels=points.map(a=>{
    assert(a.length===3&&a.every(Number.isFinite));
    const v=new Vector3(...a).applyMatrix4(vp);
    assert(Math.max(Math.abs(v.x),Math.abs(v.y),Math.abs(v.z))<1,'subject clipped by camera');
    return {x:(1+v.x)*W/2,y:(1-v.y)*H/2};
  });
  // Include both windings. This is the silhouette, not a claim about
  // shading. Do not count any sample shared by head and body as head.
  const mask=new Uint8Array(W*H);
  for(let t=0;t<indices.length;t+=3){
    const tri=indices.slice(t,t+3);
    assert(tri.every(i=>Number.isInteger(i)&&pixels[i]&&joints[i]===joints[tri[0]]));
    const [a,b,c]=tri.map(i=>pixels[i]);
    if(Math.abs(side(a,b,c.x,c.y))<1e-9)continue;
    const flag=joints[tri[0]]==='head'?2:1;
    const startX=Math.floor(Math.min(a.x,b.x,c.x)),endX=Math.max(a.x,b.x,c.x);
    const startY=Math.floor(Math.min(a.y,b.y,c.y)),endY=Math.max(a.y,b.y,c.y);
    for(let y=startY;y<endY;y++)for(let x=startX;x<endX;x++)
      if(inside(a,b,c,x+.5,y+.5))mask[y*W+x]|=flag;
  }
  return mask;
}
export function sensor(p,geom,shown,empty){
  eq(p.size,[W,H]);eq(shown.length,W*H*16);eq(empty.length,shown.length);
  const mesh=skin(p,geom),hit=new Uint8Array(W*H),box=[W,H,-1,-1];
  const summary={step:p.step,box,skin:0,different:0,onSkin:0,head:0,ambiguous:0,edge:0,far:0,unchanged:0};
  let maxRGB=0;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    // gl.readPixels is bottom-up. Both the mask and all reported locations
    // are top-down. Check alpha independently of the colour difference.
    const k=16*((H-1-y)*W+x),i=y*W+x;
    eq(shown.readUInt32LE(k+12),empty.readUInt32LE(k+12));
    if(mesh[i])summary.skin++;
    let d=0;
    for(let j=0;j<12;j+=4)d=Math.max(d,Math.abs(shown.readFloatLE(k+j)-empty.readFloatLE(k+j)));
    assert(Number.isFinite(d));
    if(!d){if(mesh[i])summary.unchanged++;continue;}
    summary.different++;maxRGB=Math.max(maxRGB,d);
    if(!mesh[i]){
      const adjacent=[-1,0,1].some(a=>[-1,0,1].some(b=>mesh[(y+a)*W+x+b]));
      summary[adjacent?'edge':'far']++;
      continue;
    }
    hit[i]=mesh[i];summary.onSkin++;
    if(mesh[i]===2)summary.head++;
    if(mesh[i]===3)summary.ambiguous++;
    box[0]=Math.min(x,box[0]);box[1]=Math.min(y,box[1]);
    box[2]=Math.max(x,box[2]);box[3]=Math.max(y,box[3]);
  }
  eq(summary.different,summary.onSkin+summary.edge+summary.far);
  eq(summary.skin,summary.onSkin+summary.unchanged);
  assert(summary.head>0&&summary.onSkin>summary.head,'no figure on the sensor');
  eq(summary.far,0,'camera changed away from the actual mesh');
  return {hit,summary:{...summary,maxRGB}};
}
function ray(row,i){
  const {size:[w,h],world}=row.faces.picture;
  const fwd=project(row.draw.eyes[i]).multiply(matrix(world)),inv=fwd.clone().invert();
  const a=new Vector3(),b=new Vector3();
  return (x,y)=>{
    a.set(2*x/N-1,1-2*y/N,-1).applyMatrix4(inv);
    b.set(2*x/N-1,1-2*y/N,1).applyMatrix4(inv);
    const t=-a.z/(b.z-a.z);assert(t>=0&&t<=1);
    a.lerp(b,t);
    return [(a.x/w+.5)*W,(.5-a.y/h)*H];
  };
}
function diff(a,b,k){
  return Math.max(Math.abs(a[k]-b[k]),Math.abs(a[k+1]-b[k+1]),Math.abs(a[k+2]-b[k+2]));
}
// Same primary channel difference (>8) as the other R436 comparisons.
// Retain exact equality and alternate cutoffs. None is a recognition test.
const counts=()=>({n:0,off:0,on:0,zero:0,weaker:0,same:0,stronger:0,covered:0,peakOff:0,peakOn:0,
  thresholds:[0,8,16,32].map(gt=>({gt,off:0,on:0,lost:0,new:0}))});
function note(c,a,b,ink){
  c.n++;c.off+=a;c.on+=b;c.peakOff=Math.max(c.peakOff,a);c.peakOn=Math.max(c.peakOn,b);
  c[b<a?'weaker':b>a?'stronger':'same']++;
  if(a>0&&b===0)c.zero++;
  if(ink)c.covered++;
  for(const t of c.thresholds){
    t.off+=+(a>t.gt);t.on+=+(b>t.gt);
    t.lost+=+(a>t.gt&&b<=t.gt);t.new+=+(a<=t.gt&&b>t.gt);
  }
}
export function sight(row,eye,frames,{hit,summary}){
  const [shown,shownOff,absent,absentOff]=frames;
  for(const rgb of frames)eq(rgb.length,2*N*N*3);
  const q=polygons(row,eye),back=ray(row,eye),box=summary.box;
  const body=counts(),head=counts(),whole=counts(),nearby=counts();
  const r={id:row.id,step:row.step,eye:row.views[eye].eye,exposure:summary.step,picture:0,figure:whole,
    body,head,neighbourhood:nearby,box:[N,N,-1,-1],beyond:0,peakBeyond:0,offPicture:0,action:0};
  for(const [i,corner] of q.picture.p.entries()){
    const [u,v]=back(...corner);
    near(u,i===1||i===2?W:0);near(v,i>=2?H:0);
  }
  for(let y=0;y<N;y++)for(let x=0,k=3*N*(2*y+eye);x<N;x++,k+=3){
    const X=x+.5,Y=y+.5;
    const a=diff(shownOff,absentOff,k),b=diff(shown,absent,k);
    const word=diff(shown,shownOff,k),blankWord=diff(absent,absentOff,k);
    if(word||blankWord)assert(q.panel.inside(X,Y),'word outside the projected prompt');
    if(a!==b)assert(word||blankWord,'unexplained change');
    if(!q.picture.inside(X,Y)){if(a||b)r.offPicture++;continue;}
    r.picture++;
    if(word)r.action++;
    const [u,v]=back(X,Y);
    assert(u>=0&&u<W&&v>=0&&v<H,'ray outside camera image');
    // Only a ray landing on a changed sensor sample inside the projected
    // skin enters the primary counts. Mixed samples around that silhouette
    // are reported separately; never subtract a fitted background.
    const m=hit[Math.floor(v)*W+Math.floor(u)];
    if(!m){
      if(u<box[0]-16||u>=box[2]+17||v<box[1]-16||v>=box[3]+17){
        if(a||b)r.beyond++;
        r.peakBeyond=Math.max(r.peakBeyond,a,b);
      }else note(nearby,a,b,word||blankWord);
      continue;
    }
    r.box[0]=Math.min(r.box[0],x);r.box[1]=Math.min(r.box[1],y);
    r.box[2]=Math.max(r.box[2],x);r.box[3]=Math.max(r.box[3],y);
    note(whole,a,b,word||blankWord);
    note(m===2?head:body,a,b,word||blankWord);
  }
  eq(r.offPicture,0,'target altered the eye away from the picture');
  eq(whole.n,body.n+head.n);assert(head.n>0&&body.n>0);
  for(const c of [whole,body,head,nearby]){
    eq(c.n,c.weaker+c.same+c.stronger);
    for(const t of c.thresholds)eq(t.off-t.lost+t.new,t.on);
  }
  return r;
}
