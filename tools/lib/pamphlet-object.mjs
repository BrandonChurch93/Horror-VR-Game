// R767. The Lobby's N28 only. A walnut literature rack facing the
// north lane. Guides are tucked behind the brass rails, never pickups.
// Author in mm: right, height, out of the printed page. Then turn to
// face north. The old bundle of rods has its own unrelated 236° yaw.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {hz} from './listener-walk.mjs';

const V=(...p)=>new T.Vector3(...p),up=V(0,1,0),half=Math.PI/2;
const walnut=0x55342a,oak=0x8e5230,veneer=0xab6939,ebony=0x311f1f;
const brass=0xc58f49,gold=0xecc176,bronze=0x85552e,patina=0x265057;
const paper=0xece2bf,crease=0xb3986b,ink=0x132534,rust=0xab382d,jade=0x146060;
const glyphs={
  G:[[4,.7],[3.2,0],[.9,0],[0,.8],[0,3.2],[.9,4],[4,4],[4,2.2],[2.1,2.2]],
  U:[[0,0],[0,3.2],[1,4],[3,4],[4,3.2],[4,0]],
  I:[[.5,0],[3.5,0],null,[2,0],[2,4],null,[.5,4],[3.5,4]],
  D:[[0,0],[2.7,0],[4,1],[4,3],[2.7,4],[0,4],[0,0]],
  E:[[4,0],[0,0],[0,4],[4,4],null,[0,2],[3.1,2]],
  S:[[4,0],[.8,0],[0,.6],[0,1.5],[.8,2],[3.2,2],[4,2.5],[4,3.4],[3.2,4],[0,4]]
};

export function stand(){
  const position=[],normal=[],color=[],index=[],parts=[];
  const p=V(),n=V();
  let piece='shoes',frame=null;
  function add(g,tint){
    if(frame)g.applyMatrix4(frame);
    g.rotateY(Math.PI);
    const {position:P,normal:N}=g.attributes,c=new T.Color(tint);
    const start=position.length/3,first=index.length;
    for(let j=0;j<P.count;j++){
      p.fromBufferAttribute(P,j).multiplyScalar(.001);n.fromBufferAttribute(N,j);
      position.push(p.x,p.y,p.z);normal.push(n.x,n.y,n.z);color.push(c.r,c.g,c.b);
    }
    for(let j=0;j<(g.index?.count??P.count);j++)index.push(start+(g.index?.getX(j)??j));
    parts.push({piece,tint,start,end:position.length/3,first,count:index.length-first});
    g.dispose();
  }
  function slab(x,y,z,w,h,d,c,r=0){
    // Leave a flat between opposite bevels even on the thin brass pads.
    const g=r?new RoundedBoxGeometry(w,h,d,1,Math.min(r,.45*Math.min(w,h,d))):new T.BoxGeometry(w,h,d);
    add(g.translate(x,y,z),c);
  }
  function rod(a,b,r,c,sides=10){
    const d=V(...b).sub(V(...a)),m=V(...a).addScaledVector(d,.5);
    const q=new T.Quaternion().setFromUnitVectors(up,d.clone().normalize());
    add(new T.CylinderGeometry(r,r,d.length(),sides).applyQuaternion(q).translate(m.x,m.y,m.z),c);
  }
  const pin=(u,y,z,r,c)=>rod([u,y,z],[u,y,z+3],r,c,12);
  // Print fields as flat die cuts; no alpha, bitmap font or depth bias.
  function print(x,y,z,points,c){
    const path=new T.Shape(points.map(([a,b])=>new T.Vector2(a,b)));
    add(new T.ShapeGeometry(path).translate(x,y,z),c);
  }
  const rect=(x,y,z,w,h,c)=>add(new T.PlaneGeometry(w,h).translate(x,y,z),c);
  const dot=(x,y,z,r,c,k=20)=>add(new T.CircleGeometry(r,k).translate(x,y,z),c);
  function rule(x,y,u,v,z,t,c){
    const a=Math.atan2(v-y,u-x);
    add(new T.PlaneGeometry(Math.hypot(u-x,v-y)+t*.45,t).rotateZ(a).translate((x+u)/2,(y+v)/2,z),c);
  }
  // Full-depth shoes and pads in line with the shoulder stops: the
  // two outer edges take the entire roll and the top rests on pads.
  for(const s of [-1,1]){
    for(const t of [-1,1])slab(s*201,7,t*119,42,14,48,ebony);
    slab(s*198,20,0,43,21,290,walnut,3);
  }
  piece='plinth';
  slab(0,41,0,439,26,288,walnut,5);
  slab(0,54,0,421,5,268,brass);
  slab(0,66,0,410,21,256,oak,4);
  slab(0,77,0,394,9,237,ebony,3);
  slab(0,91,-34,380,22,150,walnut,3);
  piece='back';
  slab(0,562,-88,380,941,18,ebony,4);
  slab(0,572,-98,338,868,5,walnut);
  for(const s of [-1,1]){
    piece='stile';
    slab(s*194,576,-66,25,968,67,walnut,4);
    slab(s*194,580,-32,21,945,6,oak,2);
    slab(s*194,579,-28,4,932,2,brass);
    slab(s*206,573,-68,4,884,29,oak);
    slab(s*209,574,-68,3,840,4,bronze);
    for(const h of [108,1012]){
      piece='pad';
      slab(s*196,h,-69,46,43,82,bronze,4);
      slab(s*219,h,-69,6,34,74,ebony);
      slab(s*195,h,-26,31,32,6,brass,3);
      pin(s*195,h,-23,6,ebony);
    }
    piece='brace';
    rod([s*191,70,94],[s*191,290,-60],10,bronze);
    rod([s*191,76,91],[s*191,192,10],11,brass);
  }
  piece='pediment';
  slab(0,989,-57,372,146,48,walnut,5);
  slab(0,986,-30,354,117,8,brass,3);
  slab(0,986,-24,344,108,6,patina,2);
  slab(0,1052,-59,420,13,91,ebony,3);
  slab(0,1060,-59,431,5,94,brass,2);
  slab(0,1071,-59,439,19,99,oak,4);
  slab(0,1082,-59,394,9,85,walnut,2);
  // Pierced fan and finial, set into the crown.
  for(let k=-4;k<=4;k++){
    const a=k*Math.PI/10;
    rod([0,1084,-58],[55*Math.sin(a),1084+55*Math.cos(a),-58],2.6,brass,8);
  }
  add(new T.TorusGeometry(55,4,8,24,Math.PI).translate(0,1084,-58),gold);
  pin(0,1085,-57,13,bronze);
  slab(0,1085,-61,158,9,76,brass,2);
  piece='lettering';
  // Strokes laid out by hand on a four by four grid. Row zero is top.
  for(const [j,letter] of [...'GUIDES'].entries()){
    let prev=null;
    for(const pt of glyphs[letter]){
      if(!pt){prev=null;continue;}
      const x=(j-2.5)*47+(pt[0]-2)*7.1,y=1009-pt[1]*11;
      if(prev)rule(...prev,x,y,-20,5.3,gold);
      prev=[x,y];
    }
  }
  for(const s of [-1,1]){
    for(const t of [-1,1]){
      pin(s*161,986+t*42,-21,3.6,gold);
      rect(s*76,986+t*39,-20,139,1.4,brass);
    }
    print(s*153,986,-20,[[0,10],[5,0],[0,-10],[-5,0]],gold);
  }
  function cover(id,k){
    const bg=[ink,rust,jade][id],golden=[gold,paper,0xf9c15c][id];
    // The coloured back is a folded jacket round a stack of paper.
    slab(0,0,-6,106,197,12,crease,1);
    slab(0,0,-4.8,105,196,10,paper);
    for(const z of [-9,-6,-3])slab(0,98,z,102,1.5,1,crease);
    slab(0,0,.65,106,198,1.3,paper);
    rect(0,4,1.5,98,180,bg);
    rect(-46,4,1.7,2,179,crease);
    rect(0,78,1.7,68,1.8,golden);rect(0,72,1.7,50,1,golden);
    const z=1.9;
    if(id===0){
      // Moonlit stone portico.
      dot(13,42,z,16,gold,28);
      print(0,24,2.1,[[-40,0],[0,24],[40,0]],paper);
      print(0,28,2.25,[[-26,0],[0,14],[26,0]],bg);
      rect(0,19,2.1,72,5,golden);
      for(let j=-2;j<=2;j++){
        rect(j*13,-4,2.1,6,39,paper);rect(j*13,13,2.25,10,5,golden);
      }
      for(let j=0;j<3;j++)rect(0,-25-5*j,2.1,64+7*j,3,paper);
    }else if(id===1){
      // A bellied two-handled amphora in black figure.
      dot(1,15,z,39,0xe18c43,28);
      for(const s of [-1,1]){
        dot(s*21,26,2.08,12,ink);dot(s*21,26,2.23,8,0xe18c43);
      }
      const side=[[17,52],[16,47],[10,44],[11,28],[25,20],[26,10],[19,-12],[7,-26],[7,-30],[14,-34],[14,-37]];
      print(0,0,2.38,[...side,...side.slice().reverse().map(([x,y])=>[-x,y])],ink);
      for(const y of [6,11,15])rect(0,y,2.52,47,1.7,0xe18c43);
    }else{
      // Paired eyespots on a specimen moth.
      for(const s of [-1,1]){
        print(0,12,z,[[1,2],[s*18,29],[s*43,40],[s*39,10],[s*18,-2],[s*29,-6],
          [s*25,-24],[s*12,-38],[s*5,-13]].map(([x,y])=>[x===1?s:x,y]),paper);
        dot(s*24,30,2.09,10,ink);dot(s*24,30,2.24,6,gold);
        dot(s*15,-3,2.10,6,rust);rule(s*2,32,s*9,48,2.33,2,golden);
      }
      rect(0,13,2.52,5,49,ink);dot(0,34,2.67,4,brass);
    }
    for(let j=0;j<2;j++)rect(0,-46-j*5,1.8,66-j*14,1.5,golden);
    for(let j=0;j<=k;j++)dot((j-k*.5)*6,86,1.8,1.7,paper,8);
  }
  for(let i=0;i<3;i++){
    const y=210+247*i;
    piece='shelf';
    slab(0,y,-6,390,23,170,oak,3);
    slab(0,y-10,76,390,10,12,bronze,2);
    slab(0,y+4,80,390,14,11,walnut);
    for(const s of [-1,1]){
      slab(s*186,y+42,-4,15,75,158,walnut,3);
      slab(s*186,y+73,-4,16,6,162,veneer,2);
      pin(s*186,y+58,75,7,brass);
    }
    for(let j=-1;j<=1;j++){
      piece='guide '+i+':'+(j+1);
      // Bottom edge sits inside the rebated shelf. The projecting
      // lip and brass rod keep its jacket behind the front edge.
      frame=new T.Matrix4().makeRotationX(-.29).setPosition(j*114,y+106,10);
      slab(0,0,-24,108,196,25,walnut);
      cover((j+1+2*i)%3,i);frame=null;
    }
    piece='rail';
    slab(0,y+17,66,352,22,14,walnut,2);
    slab(0,y+27,67,353,4,14,brass);
    rod([-187,y+49,56],[187,y+49,56],4,gold,12);
    for(const s of [-1,1]){
      slab(s*57,y+28,55,5,45,5,brass);
      rod([s*57-6,y+49,56],[s*57+6,y+49,56],6,bronze,12);
    }
  }
  const geometry=new T.BufferGeometry();
  for(const [name,buf] of Object.entries({position,normal,color}))
    geometry.setAttribute(name,new T.Float32BufferAttribute(buf,3));
  geometry.setIndex(index);geometry.computeBoundingBox();geometry.computeBoundingSphere();
  const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,metalness:.18,roughness:.54}));
  mesh.name='N28 Lobby brochure stand';mesh.userData.parts=parts;
  mesh.castShadow=mesh.receiveShadow=true;return mesh;
}

// The rack tips away from the westbound guard. Its two east shoes
// stay on a single hinge until the upper stops reach the floor.
export const duration=33,pivot=.222,slot=7;
export function pose(mesh,home,age){
  const u=T.MathUtils.clamp(age/duration,0,1);
  const angle=u*(.34+.66*u)*half;
  mesh.position.set(home.x+pivot*(1-Math.cos(angle)),home.y+pivot*Math.sin(angle),home.z);
  mesh.rotation.set(0,0,-angle);mesh.updateWorldMatrix(true,false);
  return {u,angle};
}
export function when({session,b},alpha=0){
  const e=session.story.find(e=>e.type==='bump'&&e.what==='N28');
  return e?Math.max(0,b.steps-1-e.t*hz+alpha):null;
}
export function instead(q,mesh,inspect){
  const {pool:{api},things}=q,copy=api.copyAt('N28'),age=when(q);
  if(!copy.shown||copy.kind!=='clatter'||copy.room!=='lobby'||mesh.parent||
    (age===null)!==(copy.turn[2]===0))throw Error('Not the expected N28 draw');
  try{
    api.showCopy('N28',false);
    if(api.copyAt('N28').shown)throw Error('Pinned Lobby stand');
    things.group.add(mesh);
    return inspect({...q,mesh,stock:copy,age,...pose(mesh,copy.home,age??0)});
  }finally{
    mesh.removeFromParent();
    api.showCopy('N28',true);
  }
}
