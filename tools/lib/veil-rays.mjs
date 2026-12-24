// R655. Trace the centre of each changed pixel, not a line to a guessed
// point on the Listener. A crossing alone is not depth or recognition.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {Box3,Vector3,Ray} from 'three';
import {map,sha} from './listener-walk.mjs';
import {fixed} from './veil-check.mjs';
const eq=assert.deepStrictEqual;
const {w}=fixed;
const f=map.furn.find(i=>i.id==='coats');
const sides=[f.y0+.02,f.y1-.02],left=f.x0+.06,right=f.x1,top=1.75;
const near=(a,b)=>Math.abs(a-b)<1e-5;
eq([w.at,w.place,w.look],[[32.9,1.62,35.85],[33.4,1.62,35.85],Math.PI/2]);

// Check the inner face of each board on the actual staged room. Do not
// stand in the entire map rectangle (which includes the opening!) for it.
export function geometry(base){
  const b=read(join(base,'rooms/lobby.glb')),lobby=sha(b),things=sha(read('src/game/things.js'));
  eq(lobby,'b7d8315d32de00af38c4dbea3763fa8cd8ba1bcb448adcf0ad7c432b41675761');
  eq(things,'c1fd6d4d63b2768ff73805740c1dc2eb633343c711ee4ee144a484616f7b3a3c');
  const len=b.readUInt32LE(12),j=JSON.parse(b.subarray(20,20+len));
  eq(j.nodes[3],{mesh:3,name:'lobby_wood'});assert(j.scenes[j.scene].nodes.includes(3));
  const p=j.meshes[3].primitives[0];
  const data=(i,type,ct)=>{
    const a=j.accessors[i],v=j.bufferViews[a.bufferView];
    eq([a.type,a.componentType,v.byteStride,v.buffer],[type,ct,undefined,0]);
    return [a.count,len+28+(v.byteOffset??0)+(a.byteOffset??0)];
  };
  const [count,start]=data(p.indices,'SCALAR',5123);
  const [n,offset]=data(p.attributes.POSITION,'VEC3',5126);
  const vertex=k=>{
    const i=b.readUInt16LE(start+2*k);assert(i<n);
    return [0,4,8].map(a=>b.readFloatLE(offset+12*i+a));
  };
  const boards=sides.map((z,h)=>{
    const tris=[];let area=0;
    for(let k=0;k<count;k+=3){
      const a=[k,k+1,k+2].map(vertex);
      if(!a.every(([x,y,d])=>near(d,z)&&(near(x,left)||near(x,right))&&(near(y,0)||near(y,top))))continue;
      const [[x,y],[u,v],[r,t]]=a;
      const cross=(u-x)*(t-y)-(r-x)*(v-y);
      assert(cross*(h?-1:1)>0);area+=Math.abs(cross)*.5;
      tris.push(a.map(([x,y])=>Number(near(x,right))+2*Number(near(y,top))));
    }
    eq(tris.length,2);eq(new Set(tris.flat()).size,4);
    const edge=tris[0].filter(i=>tris[1].includes(i));
    eq(edge.length,2);eq(edge[0]^edge[1],3);assert(near(area,(right-left)*top));
    return {z,left,right,top,tris};
  });
  return {lobby,things,boards};
}

// The stored view transforms camera to world. Pixel indices here use
// the top-down RGB buffers, not the bottom-up WebGL canvas.
export function lensRays(lens,n,q){
  const {view:a,proj:p}=lens;
  eq([p[0],p[5],p[8],p[9],p[11],p[15]],[1,1,0,0,-1,0]);
  const eye=new Vector3().fromArray(a,12),dir=new Vector3(),r=new Ray(eye,dir);
  const {x,y,z}=eye;assert(x>left&&x<right&&z>sides[0]&&z<sides[1]&&y>0&&y<top);
  eq(q.coats.drawn,[[33.1,1.145,35.52],[33.1,1.145,35.36]]);
  // R652: the hanging blocks in things.js are turned a quarter turn;
  // by this time the hand has released the sliding block. These are
  // widths in world axes, not dimensions in the dress's own frame.
  const boxes=q.coats.drawn.map(c=>new Box3().setFromCenterAndSize(
    new Vector3(...c),new Vector3(.12,1.15,.15)));
  return (u,v)=>{
    const dx=(2*u+1)/n-1,dy=1-(2*v+1)/n;
    dir.set(a[0]*dx+a[4]*dy-a[8],a[1]*dx+a[5]*dy-a[9],a[2]*dx+a[6]*dy-a[10]);
    const h=dir.z>0?1:0,along=(sides[h]-z)/dir.z;
    const bx=x+along*dir.x,by=y+along*dir.y;
    const board=along>0&&bx>=left&&bx<=right&&by>=0&&by<=top?h+1:0;
    const coat=r.intersectsBox(boxes[0])?1:r.intersectsBox(boxes[1])?2:0;
    const t=(w.at[0]-x)/dir.x;
    if(!(t>0))return {zone:'away',board,coat};
    const across=w.at[2]-z-t*dir.z,drop=w.at[1]-y-t*dir.y;
    const pad=drop-w.under-w.soft.under;
    const zone=Math.abs(across)>=w.room?'side':pad>0?'below':
      -drop>w.over+w.soft.over?'above':drop>w.under||-drop>w.over||
      across< -w.left||across>w.right?'soft':'opening';
    return {zone,pad,board,coat};
  };
}

export function footprint(){
  return {pixels:0,opening:0,soft:0,below:0,above:0,side:0,away:0,
    board:[0,0],coat:[0,0],both:0,neither:0,belowBy:null};
}
export function add(t,a){
  t.pixels++;t[a.zone]++;
  if(a.coat)t.coat[a.coat-1]++;
  if(a.board)t.board[a.board-1]++;
  if(a.coat&&a.board)t.both++;
  if(!a.coat&&!a.board)t.neither++;
  if(a.zone==='below'){
    const x=a.pad;
    t.belowBy=t.belowBy?[Math.min(x,t.belowBy[0]),Math.max(x,t.belowBy[1])]:[x,x];
  }
}
