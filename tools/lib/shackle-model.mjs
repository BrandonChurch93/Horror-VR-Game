// R742. Isolated mechanical study, not loaded by the game. Metres.
// A forged stadium link, a bent bow threaded through the centre link,
// a bevelled brass case and its keyway. All ten parts share ONE rigid
// transform. No per-link levelling or frame-dependent corrections.
// node tools/lib/shackle-model.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {links,lock} from './redial-metal.mjs';
import {V,M,cx,cz,mm,begin,epsilon} from './shackle-contact.mjs';
import {hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,pi=Math.PI,quarter=pi/2;
const wire=.016,R=.057,L=.058,sag=.18,pitch=.17,sides=8,steps=10;
const seat=R/Math.SQRT2+wire,offset=.09,travel=.18,top=-.292,front=-.056;
const round=v=>v.set(...v.toArray().map(Math.fround));
export function fall(e){
  assert(e>=0&&e<=1);
  return M().makeRotationX(e*quarter).setPosition(cx,1.15+(seat-1.15)*e,cz-offset-travel*e);
}
function part(k){
  const p=[],f=[];
  function vertex(v){p.push(round(v));return p.length-1;}
  function face(name,...abc){
    assert(abc.every(i=>p[i]));
    const tri=new T.Triangle(...abc.map(i=>p[i]));
    assert(tri.getArea()>1e-11,'degenerate '+name);
    f.push({name,abc});
  }
  function bridge(a,b,name,flip=false){
    eq(a.length,b.length);
    for(let i=0;i<a.length;i++){
      const j=(i+1)%a.length;
      if(flip){face(name,a[i],b[j],b[i]);face(name,a[i],a[j],b[j]);}
      else {face(name,a[i],b[i],b[j]);face(name,a[i],b[j],a[j]);}
    }
  }
  function cap(ring,name,reverse=false){
    const centre=vertex(ring.reduce((v,i)=>v.add(p[i]),V()).multiplyScalar(1/ring.length));
    for(let i=0;i<ring.length;i++){
      const j=(i+1)%ring.length;face(name,centre,ring[reverse?j:i],ring[reverse?i:j]);
    }
  }
  // For each segment the corresponding triangles lie in the convex
  // capsule of that segment. Record its actual rounded radial error.
  function sweep(line,frames,r,name,closed){
    const rings=line.map((c,i)=>{
      const [a,b]=frames[i];
      assert(Math.abs(a.dot(b))<1e-7&&Math.abs(a.length()-1)<1e-7&&Math.abs(b.length()-1)<1e-7);
      return Array.from({length:sides},(_,j)=>{
        const t=j*2*pi/sides;
        const k=vertex(c.clone().addScaledVector(a,r*Math.cos(t)).addScaledVector(b,r*Math.sin(t)));
        assert(p[k].distanceTo(c)<=r+1e-7);return k;
      });
    });
    for(let i=0;i<rings.length-(closed?0:1);i++)bridge(rings[i],rings[(i+1)%rings.length],name);
    if(!closed){cap(rings[0],name);cap(rings.at(-1),name,true);}
    const segments=line.slice(0,closed?line.length:-1).map((v,i)=>[v,line[(i+1)%line.length]]);
    return {line,segments,r:r+1e-7};
  }
  return {p,f,k,vertex,face,bridge,cap,sweep};
}
// Slope follows the hanging chain. Roll alternates by 90 degrees.
// The radial support along local z is identical for either twist.
function link(i){
  const x=(i-4)*pitch,y=-sag*Math.sin(pi*i/8),slope=-sag*pi/(8*pitch)*Math.cos(pi*i/8);
  const pose=M().makeRotationZ(Math.atan(slope)).multiply(M().makeRotationX((i%2?-1:1)*pi/4)).setPosition(x,y,0);
  const local=[],frames=[];
  for(const s of [0,1])for(let j=0;j<=steps;j++){
    const a=(s-.5+j/steps)*pi,n=V(Math.cos(a),Math.sin(a),0);
    local.push(n.clone().multiplyScalar(R).add(V(s?-L:L,0,0)));
    frames.push([n.transformDirection(pose),V(0,0,1).transformDirection(pose)]);
  }
  const a=part(links[i]),colour=i%2?'iron':'steel';
  const line=local.map(v=>v.clone().applyMatrix4(pose));
  const rod=a.sweep(line,frames,wire,colour,true);
  return {...a,rod,inverse:pose.clone().invert(),local};
}
function padlock(){
  const a=part(lock),side=V(.39,0,Math.sqrt(1-.39**2)),up=V(0,1,0);
  const bottom=V(0,-sag-R/Math.SQRT2,-R/Math.SQRT2);
  const anchor=(s,h)=>bottom.clone().addScaledVector(side,.059*s).addScaledVector(up,h);
  const line=[V(-.045,top-.006,-.029),V(-.043,top+.011,-.037),
    V(-.032,top+.031,-.072),anchor(-1,-.021)];
  for(let j=0;j<=12;j++){
    const t=pi*(1-j/12);
    line.push(anchor(Math.cos(t),.059*Math.sin(t)));
  }
  line.push(anchor(1,-.021),V(.032,top+.031,.020),V(.043,top+.011,.027),V(.045,top-.006,.029));
  // Parallel transport the octagonal section down the return leg.
  let last=V(1,0,0);
  const frames=line.map((v,j)=>{
    const d=V().subVectors(line[Math.min(j+1,line.length-1)],line[Math.max(j-1,0)]).normalize();
    const b=V().crossVectors(last,d).normalize();last=V().crossVectors(d,b).normalize();
    return [last,b];
  });
  const rod=a.sweep(line,frames,.013,'bow',false),start=a.p.length;
  // The brass silhouette is an octagon with cut lower corners. Front
  // and back bevels both face out. All detail is modelled, not painted
  // onto a picture: two bands, a proud escutcheon, four studs, keyway.
  const centre=top-.079;
  const outline=(w,h,r)=>[[w,-h+r],[w,h-r],[w-r,h],[-w+r,h],[-w,h-r],[-w,-h+r],[-w+r,-h],[w-r,-h]];
  function tiers(x,y,rows){
    let prev;
    for(const [z,xy,n] of rows){
      const ring=xy.map(([u,v])=>a.vertex(V(x+u,y+v,z)));
      if(prev)a.bridge(prev,ring,n,true);else a.cap(ring,n,true);
      prev=ring;
    }
    a.cap(prev,rows.at(-1)[2]);
  }
  tiers(0,centre,[[front,outline(.080,.070,.013),'brass'],[front+.008,outline(.089,.079,.017),'edge'],
    [seat-.008,outline(.089,.079,.017),'bronze'],[seat,outline(.080,.070,.013),'edge']]);
  const circle=(r,n=12)=>Array.from({length:n},(_,j)=>[r*Math.cos(2*pi*j/n),r*Math.sin(2*pi*j/n)]);
  for(const s of [-1,1]){
    tiers(0,centre+.053*s,[[front-.002,outline(.078,.003,.001),'bronze'],[front+.001,outline(.079,.004,.001),'edge']]);
    for(const h of [-1,1])tiers(s*.065,centre+.037*h,[[front-.005,circle(.004,8),'edge'],[front+.001,circle(.008,8),'bronze']]);
  }
  tiers(0,centre,[[front-.007,circle(.037,16),'plate'],[front-.003,circle(.042,16),'edge'],
    [front+.001,circle(.042,16),'bronze']]);
  // A circular eye and a flared slot, one inset-shaped dark silhouette.
  const hole=[[-.011,-.024],[.011,-.024],[.006,-.001]];
  for(let j=0;j<=14;j++){
    const t=(-.32+1.64*j/14)*pi;hole.push([.014*Math.cos(t),.011+.014*Math.sin(t)]);
  }
  hole.push([-.006,-.001]);
  const k=hole.map(([x,y])=>a.vertex(V(x,centre+y,front-.0075)));
  for(const t of T.ShapeUtils.triangulateShape(hole.map(v=>new T.Vector2(...v)),[]))a.face('key',...t.reverse().map(i=>k[i]));
  return {...a,rod,start};
}
// Minimum between two CLOSED segments. Include all four edge minima
// of [0,1]^2 as well as any interior stationary point. Parallel segments
// always attain a minimum on an edge.
export function separation([a,b],[c,d]){
  const u=V().subVectors(b,a),v=V().subVectors(d,c),w=V().subVectors(a,c);
  const A=u.dot(u),B=u.dot(v),C=v.dot(v),D=u.dot(w),E=v.dot(w),det=A*C-B*B;
  assert(A>0&&C>0);
  const clamp=x=>Math.min(1,Math.max(0,x));
  function diff(s,t){return w.clone().addScaledVector(u,s).addScaledVector(v,-t).lengthSq();}
  let best=Math.min(diff(0,clamp(E/C)),diff(1,clamp((E+B)/C)),diff(clamp(-D/A),0),diff(clamp((B-D)/A),1));
  if(det>1e-14*A*C){
    const s=(B*E-C*D)/det,t=(A*E-B*D)/det;
    if(s>=0&&s<=1&&t>=0&&t<=1)best=Math.min(best,diff(s,t));
  }
  return Math.sqrt(best);
}
// Signed crossings of a link's spanning disc by another closed axis.
// A separated pair of rods alone does not prove they are interlocked.
// The bow is closed *inside* its case. No such closing segment is drawn.
function through(a,b){
  const u=b.rod.line.map(v=>v.clone().applyMatrix4(a.inverse));
  for(const v of u)if(Math.abs(v.z)<1e-10)v.z=0;
  let count=0;
  for(const [i,v] of u.entries()){
    const w=u[(i+1)%u.length];if((v.z>0)===(w.z>0))continue;
    const hit=v.clone().lerp(w,-v.z/(w.z-v.z));
    const inside=a.local.every((p,j)=>{
      const q=a.local[(j+1)%a.local.length];
      return (q.x-p.x)*(hit.y-p.y)>(q.y-p.y)*(hit.x-p.x);
    });
    if(inside)count+=w.z>v.z?1:-1;
  }
  return count;
}
export function joints(parts){
  const tests=[],joined=[];
  for(const [i,a] of parts.slice(0,9).entries())for(let j=i+1;j<parts.length;j++){
    const b=parts[j],k=a.k+':'+b.k;
    let distance=Infinity;
    for(const s of a.rod.segments)for(const t of b.rod.segments)distance=Math.min(distance,separation(s,t));
    const rods=distance-a.rod.r-b.rod.r;
    const body=b.k===lock?Math.min(...a.p.map(p=>p.y))-Math.max(...b.p.slice(b.start).map(p=>p.y)):Infinity;
    const gap=Math.min(rods,body),turns=through(a,b);
    assert(gap>0,k+' collision bound '+mm(gap));
    const want=b.k===lock?i===4:j===i+1;
    eq(Math.abs(turns),Number(want),k+' threading');
    if(turns)joined.push(k);
    tests.push({k,mm:mm(gap),turns});
  }
  eq([tests.length,joined.length],[45,9]);
  return {min:Math.min(...tests.map(t=>t.mm)),joined,tests};
}
export function model(){
  const parts=[...Array.from({length:9},(_,i)=>link(i)),padlock()];
  const p=parts.flatMap(a=>a.p),f=parts.flatMap(a=>a.f);
  // A derivative bound over the WHOLE turn, not just the 60 Hz samples.
  // y' <= seat - 1.15 + pi/2 * norm(y,z); z' <= -travel +
  // pi/2 * norm(max(y,0),max(-z,0)). Both negative for every vertex.
  const ySlope=seat-1.15+quarter*Math.max(...p.map(v=>Math.hypot(v.y,v.z)));
  const zSlope=-travel+quarter*Math.max(...p.map(v=>Math.hypot(Math.max(v.y,0),Math.max(-v.z,0))));
  assert(ySlope<0&&zSlope<0,'turn went backward '+[ySlope,zSlope]);
  const atRest=parts.map(a=>a.p.filter(v=>Math.abs(seat-v.z)<1e-7).length);
  for(const v of p)assert(v.z<=seat+1e-7);
  for(const n of atRest)assert(n>=2);
  const checks=joints(parts),serial=parts.map(({k,p,f})=>({k,p,f}));
  const details={vertices:p.length,faces:f.length,seat:mm(seat),atRest,ySlope,zSlope,offset,travel,seal:hash(serial)};
  return {parts,details,checks};
}
export function place(parts,e){
  const pose=fall(e);
  return parts.map(a=>{
    const p=a.p.map(v=>v.clone().applyMatrix4(pose));
    return {p,k:a.k,faces:a.f.map(({name,abc})=>({name,part:a.k,tri:abc.map(i=>p[i])}))};
  });
}
// Two retractable pins in rosettes on the solid panes. At rest the
// upper inner flank of each end link bears on its pin. Both withdraw
// over the 12 body steps BEFORE the original fall starts. No motion on
// a loss. The last 1 mm of each pin remains visible inside its collar.
const pin=.018,raise=R/Math.SQRT2-wire-pin;
export function catches(doors,age,win){
  const q=win?Math.max(0,Math.min(1,(age-begin+12)/12)):0;
  const release=q*q*(3-2*q);
  return [-1,1].map((s,h)=>{
    const o=part('catch'+h),base=doors[h+1].aabb,angle=s*Math.atan(sag*pi/(8*pitch));
    const frame=M().makeRotationZ(angle).setPosition(cx+s*4*pitch,1.15,base.min.z);
    const cap=-.009-(1-release)*.141;
    function turn(rows){
      let prev;
      for(const [z,r,n] of rows){
        const ring=Array.from({length:16},(_,j)=>{
          const a=j*pi/8;return o.vertex(V(Math.cos(a)*r,raise+Math.sin(a)*r,z));
        });
        if(prev)o.bridge(prev,ring,n,true);else o.cap(ring,n,true);
        prev=ring;
      }
      o.cap(prev,rows.at(-1)[2]);
    }
    turn([[-.008,.037,'bronze'],[-.004,.049,'edge'],[0,.049,'bronze']]);
    const split=o.p.length;
    turn([[cap,pin,'pin'],[-.008,pin,'iron']]);
    const p=o.p.map(v=>v.clone().applyMatrix4(frame));
    for(const v of p){
      assert(v.x>base.min.x&&v.x<base.max.x&&v.y>base.min.y&&v.y<base.max.y);
      assert(v.z<=base.min.z+epsilon);
    }
    return {p,k:o.k,release,split,frame,faces:o.f.map(({name,abc})=>({name,tri:abc.map(i=>p[i]),part:o.k}))};
  });
}
// Test separation of whole faces, not their centres. During retraction
// the terminal link straddles the pin. In its local tangent coordinates
// every triangle lies outside at least one face of the pin's prism.
export function pinTest(hardware,placed){
  return hardware.map((o,h)=>{
    const back=Math.min(...o.p.slice(0,o.split).map(p=>p.z));
    const inv=o.frame.clone().invert();
    const tip=Math.min(...o.p.slice(o.split).map(p=>p.z));
    const end=placed[h?8:0];
    let contact=false;
    for(const t of placed){
      const max=Math.max(...t.p.map(p=>p.z));
      assert(max<back-epsilon,'plate');
      if(max<tip-epsilon)continue;
      assert(o.release<1);
      if(t!==end){
        assert(t.p.every(p=>h?p.x<cx+4*pitch-pin:p.x>cx-4*pitch+pin),'unrelated link');
        continue;
      }
      for(const {tri} of t.faces){
        const a=tri.map(v=>v.clone().applyMatrix4(inv));
        assert(a.every(v=>v.x<=-pin+epsilon)||a.every(v=>v.x>=pin-epsilon)||
          a.every(v=>v.y>=raise+pin-epsilon)||a.every(v=>v.y<=raise-pin+epsilon),'pin intrudes');
        // An actual point on the inner straight, not just tangent
        // bounding boxes. It must be on the pin's upper generator.
        for(let j=0;j<3;j++){
          const u=a[j],v=a[(j+1)%3];
          if(u.x*v.x>=0||Math.abs(u.y-raise-pin)>epsilon||Math.abs(v.y-raise-pin)>epsilon)continue;
          const z=u.clone().lerp(v,-u.x/(v.x-u.x)).z+o.frame.elements[14];
          if(z>=tip&&z<=back)contact=true;
        }
      }
    }
    if(o.release===0)assert(contact);
    if(o.release===1)assert(!contact);
    return {contact,tip:mm(tip),release:o.release};
  });
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {parts,details,checks}=model();console.log('Mesh',JSON.stringify(details));
  console.log('Connections',checks.min,checks.joined,hash(checks),checks.tests.filter(t=>t.turns));
  for(const e of [0,.25,.5,.75,1]){
    const a=place(parts,e),b=new T.Box3().setFromPoints(a.flatMap(t=>t.p));
    console.log('Bounds',e,b.min.toArray().map(mm),b.max.toArray().map(mm));
  }
}
