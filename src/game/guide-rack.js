// Lobby guide rack. The case faces the north aisle. Dimensions in mm;
// one indexed mesh, including covers, lettering, map and sprung edging.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {floorLit} from '../core/play.js';
import {GUIDE_STAND} from '../core/guide-stand.js';

const V=(...p)=>new T.Vector3(...p),up=V(0,1,0);
const width=2000*GUIDE_STAND.halfMap,depth=1000*GUIDE_STAND.lip;
const back=376,pleat=7,cap=5,level=590;
const duration=33,pivot=GUIDE_STAND.foot,compression=1000*GUIDE_STAND.give;
const angleAt=age=>{
  const u=age/duration;
  return u*(.34+.66*u)*Math.PI/2;
};
const glyphs={
  G:[[4,.7],[3.2,0],[.9,0],[0,.8],[0,3.2],[.9,4],[4,4],[4,2.2],[2.1,2.2]],
  U:[[0,0],[0,3.2],[1,4],[3,4],[4,3.2],[4,0]],
  I:[[.5,0],[3.5,0],null,[2,0],[2,4],null,[.5,4],[3.5,4]],
  D:[[0,0],[2.7,0],[4,1],[4,3],[2.7,4],[0,4],[0,0]],
  E:[[4,0],[0,0],[0,4],[4,4],null,[0,2],[3.1,2]],
  S:[[4,0],[.8,0],[0,.6],[0,1.5],[.8,2],[3.2,2],[4,2.5],[4,3.4],[3.2,4],[0,4]]
};

function batchOfParts(){
  const parts=[],position=[],normal=[],color=[],ix=[];
  const v=V(),t=V();
  function add(piece,geom,tint,frame){
    if(frame)geom.applyMatrix4(frame);
    const {position:P,normal:N}=geom.attributes,rgb=new T.Color(tint);
    const start=position.length/3,first=ix.length;
    for(let j=0;j<P.count;j++){
      v.fromBufferAttribute(P,j);t.fromBufferAttribute(N,j);
      position.push(v.x*.001,v.y*.001,v.z*.001);normal.push(t.x,t.y,t.z);color.push(rgb.r,rgb.g,rgb.b);
    }
    for(let j=0;j<(geom.index?.count??P.count);j++)ix.push(start+(geom.index?.getX(j)??j));
    parts.push({piece,tint,start,end:position.length/3,first,count:ix.length-first});
    geom.dispose();
  }
  function slab(k,x,y,z,w,h,d,t,r=0,frame){
    const g=r?new RoundedBoxGeometry(w,h,d,1,r):new T.BoxGeometry(w,h,d);
    add(k,g.translate(x,y,z),t,frame);
  }
  function rod(k,u,w,r,c){
    const a=V(...u),b=V(...w),m=a.clone().lerp(b,.5);
    const q=new T.Quaternion().setFromUnitVectors(up,b.clone().sub(a).normalize());
    add(k,new T.CylinderGeometry(r,r,a.distanceTo(b),12).applyQuaternion(q).translate(m.x,m.y,m.z),c);
  }
  function finish(){
    const geometry=new T.BufferGeometry();
    for(const [k,a] of Object.entries({position,normal,color}))geometry.setAttribute(k,new T.Float32BufferAttribute(a,3));
    geometry.setIndex(ix);
    return {geometry,parts};
  }
  return {slab,rod,add,finish, count:()=>position.length/3};
}

function casework(batch){
  const walnut=0x55342a,oak=0x8e5230,veneer=0xab6939,ebony=0x311f1f;
  const brass=0xc58f49,gold=0xecc176,bronze=0x85552e,patina=0x265057;
  const paper=0xece2bf,crease=0xb3986b,ink=0x132534,rust=0xab382d,jade=0x146060;
  let piece='shoes',frame=null;
  function add(g,tint){
    if(frame)g.applyMatrix4(frame);
    batch.add(piece,g.rotateY(Math.PI),tint);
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
}

// Printable coordinates: across, up the sloping page, above its face.
// Looking south from the aisle, east is on the reader's left.
function shelf(batch,map,maker){
  const bronze=0x85613d,oak=0x673927,brass=0xd8a24f,gold=0xf5ce76;
  const ink=0x112f39,paper=0xf2e5be,line=0x987348,red=0xba4030,teal=0x2d7770;
  const leather=0x9b3526,stitch=0xffcd78;
  const {slab,rod,add}=batch,a=.35,s=Math.sin(a),c=Math.cos(a);
  const page=new T.Matrix4().makeBasis(V(-1,0,0),V(0,s,c),V(0,c,-s)).setPosition(0,599,-370);
  const sheet=(k,x,y,z,w,h,d,t,r)=>slab(k,x,y,z,w,h,d,t,r,page);
  for(const j of [-1,1]){
    slab('map mount',j*57,702,-92,21,31,20,bronze,2);
    rod('map mount',[j*57,702,-91],[j*57,702,-106],5.5,gold);
    rod('map strut',[j*57,699,-94],[j*68,582,-373],5,bronze);
    rod('map strut',[j*57,692,-94],[j*68,578,-373],2.6,brass);
    sheet('binding',j*77,145,-1.5,6,290,13,bronze,1.8);
    sheet('binding',j*77,145,5.2,4,288,1.6,gold);
  }
  sheet('map board',0,145,-5,153,290,10,oak,2);
  sheet('map board',0,145,.3,149,285,1,ink);
  slab('binding',0,589,-372,156,20,9,bronze,2);
  slab('binding',0,599,-371,158,2.5,8,brass);
  sheet('paper',.4,143,1.8,140,245,2,line);
  sheet('paper',-.45,144,3.1,139,244,1,paper);
  sheet('paper',.35,145,4.03,139,244,.86,paper);
  const field=(x,y,w,h,t,z=4.7,k='map print')=>add(k,new T.PlaneGeometry(w,h).translate(x,y,z),t,page);
  const dot=(x,y,r,t,z=4.85,k='map print')=>add(k,new T.CircleGeometry(r,20).translate(x,y,z),t,page);
  function stroke(x,y,X,Y,t,z,r,k='map print'){
    add(k,new T.PlaneGeometry(Math.hypot(X-x,Y-y)+r*.35,r)
      .rotateZ(Math.atan2(Y-y,X-x)).translate((x+X)*.5,(y+Y)*.5,z),t,page);
  }
  function polygon(points,t,z){
    const g=new T.ShapeGeometry(new T.Shape(points.map(([x,y])=>new T.Vector2(x,y))));
    add('map print',g.translate(0,0,z),t,page);
  }
  // Emblem of the night museum. Cut by hand instead of importing a font.
  field(0,222,130,79,ink);dot(-31,231,20,gold);
  dot(-25.5,237,18,ink,5);
  for(const [x,y] of [[-53,245],[-42,204],[-23,236],[-13,248],[-55,219]]){
    field(x,y,.8,4.2,paper,5.2);field(x,y,3,.8,paper,5.2);
  }
  polygon([[-4,235],[26,251],[56,235]],brass,5);
  polygon([[8,238],[26,247],[44,238]],ink,5.15);
  field(26,231,54,4,paper,5);
  for(let i=-2;i<=2;i++){
    field(26+i*10,216,5,22,paper,5);field(26+i*10,226,7.5,2,gold,5.1);
  }
  for(let j=0;j<3;j++)field(26,202-4*j,48+6*j,2,gold,5);
  for(const [i,points] of [
    [[0,0],[0,1],[.5,.47],[1,1],[1,0]],
    [[0,0],[.5,1],[1,0],null,[.2,.38],[.8,.38]],
    [[0,0],[0,1],[.8,1],[1,.85],[1,.65],[.8,.5],[0,.5]]
  ].entries()){
    let prev;
    for(const pt of points){
      if(!pt){prev=null;continue;}
      const v=[(i-1)*19+(pt[0]-.5)*11,161+pt[1]*14];
      if(prev)stroke(...prev,...v,ink,4.85,2.4);prev=v;
    }
  }
  for(const j of [-1,1])for(let i=0;i<2;i++)field(47*j,166+i*4,26,1.3,line);
  // The actual room rectangles and doorways of the playable floor.
  // Conventional north up. Red and cream locate this rack, not a live player.
  const north=150,scale=2.1,x=u=>(u-30)*scale,y=v=>north-v*scale;
  field(0,y(20),128,86,ink);
  for(const r of map.rooms)for(const [u,v,U,B] of r.rects){
    const dye=r.id==='lobby'?red:r.id==='hall'?brass:r.wing==='back'?0x829797:teal;
    field(x((u+U)*.5),y((v+B)*.5),(U-u)*scale-1.75,(B-v)*scale-1.75,dye,4.85,'room '+r.id);
  }
  field(0,y(35),14,2,red,4.98);
  for(const d of map.doors){
    const hor=d.wall==='h';
    field(x(d.x),y(d.y),hor?d.w*scale:2.6,hor?2.6:d.w*scale,paper,5,'map door');
  }
  dot(x(maker.x),y(maker.z),3.2,paper,5.15);dot(x(maker.x),y(maker.z),1.8,ink,5.3);
  // Compass rose and ink keys. The last fold is tucked behind two clips.
  for(let i=0;i<8;i++){
    const b=i*Math.PI/4,p=V(Math.cos(b),Math.sin(b),0),r=i%2?9:15;
    polygon([[0,45],[r*p.x,45+r*p.y],[-4*p.y,45+4*p.x]],i%2?brass:ink,5+i*.02);
  }
  dot(0,45,3,red,5.3);
  for(const j of [-1,1]){
    for(let i=0;i<3;i++){
      field(j*40,39+i*6,37-i*4,1.35,i===2?red:line);
    }
    sheet('map clip',j*54,23,4.7,13,21,2.5,brass,.9);
    dot(j*54,24,3.1,bronze,6.1,'map clip');dot(j*54,24,1.55,gold,6.2,'map clip');
  }
  for(const z of [65,154,181])field(0,z,137,.5,line,5.47,'crease');
}

// Only the last section of the vertex buffers ever changes. Keep a
// template of one unbent fold and the resting Zs of the leather binding.
function edge(batch){
  const {slab,add}=batch,first=batch.count();
  const leather=0x9b3526,stitch=0xffcd78,gold=0xf5ce76,brass=0xd8a24f;
  const fold=new T.BoxGeometry(157,1,pleat);
  const {position:P,normal:N}=fold.attributes;
  for(let i=0;i<8;i++)add('pleats',fold,i%4>=2?0x225752:0x183437);
  const binding=batch.count();
  slab('hem',0,level,-depth+cap/2,width,9,cap,leather);
  for(const j of [-1,1]){
    slab('binding return',0,level+j*6.5,-depth+2.8,161,4,4.4,leather);
    slab('piping',0,level+j*9.25,-depth+2.55,161,1.5,4.9,gold);
    for(let i=-11;i<=11;i++)slab('thread',i*6.5,level+j*6.5,-depth+.43,3,.75,.5,stitch);
    slab('piping',j*79,level+j*6.5,-depth+2.2,3,4,4,brass);
  }
  const {geometry,parts}=batch.finish();
  const {position,normal}=geometry.attributes;
  const rest=position.array.slice(3*binding);
  let shown=-1;
  function flex(mm){
    if(shown===mm)return;
    shown=mm;
    const run=(depth-cap-back-mm)/4,rise=Math.sqrt(pleat**2-run**2);
    let v=first;
    for(let i=0;i<4;i++)for(const side of [-1,1]){
      const c=run/pleat,s=side*(i%2?-1:1)*rise/pleat;
      const y=level+side*(1+rise/2),z=-back-run*(i+.5);
      for(let j=0;j<P.count;j++,v++){
        position.setY(v,.001*(y+c*P.getY(j)-s*P.getZ(j)));
        position.setZ(v,.001*(z+s*P.getY(j)+c*P.getZ(j)));
        normal.setY(v,c*N.getY(j)-s*N.getZ(j));
        normal.setZ(v,s*N.getY(j)+c*N.getZ(j));
      }
    }
    for(;v<position.count;v++)position.setZ(v,rest[(v-binding)*3+2]+mm*.001);
    for(const a of [position,normal]){
      a.clearUpdateRanges();
      a.addUpdateRange(first*3,((a===position?position.count:binding)-first)*3);
      a.needsUpdate=true;
    }
  }
  flex(0);
  geometry.computeBoundingBox();
  geometry.computeBoundingSphere();
  return {geometry,parts,flex};
}

export function buildGuideRack(parent,maker,map,bodyRadius){
  const batch=batchOfParts();
  casework(batch);
  shelf(batch,map,maker);
  const {geometry,parts,flex}=edge(batch);
  const material=new T.MeshStandardMaterial({vertexColors:true,metalness:.18,roughness:.54});
  floorLit(material);
  const rack=new T.Mesh(geometry,material);
  rack.name='N28 Lobby guide rack';
  rack.castShadow=rack.receiveShadow=true;
  rack.userData.room='lobby';
  rack.userData.parts=parts;
  parent.add(rack);
  let age,previous,press,priorPress,force,release,shown,travel;
  function reset(){
    age=previous=press=priorPress=force=0;
    release=6;
    shown=-1;
    show();
  }
  function step(b,knocks){
    previous=age;
    priorPress=press;
    if(knocks[maker.i]>0&&age<duration)age++;
    // Project the two ends of the map hem onto the moving east hinge.
    // This gives even a quiet brush some give, but never emits a sound.
    const z=maker.z-b.z;
    if(z>=.001*(depth-compression)&&z<=.001*depth+bodyRadius){
      const a=angleAt(age),c=Math.cos(a),s=Math.sin(a);
      const x=maker.x+pivot*(1-c)+.001*level*s;
      if(Math.abs(b.x-x)<=.0005*(width*c+9*s)+bodyRadius){
        press=force=T.MathUtils.clamp(depth+(bodyRadius-z)*1000,0,compression);
        release=0;
        return;
      }
    }
    if(release<6)press=force*(1-T.MathUtils.smoothstep(++release,0,6));
  }
  function show(alpha=1){
    const t=T.MathUtils.lerp(previous,age,alpha);
    if(t!==shown){
      shown=t;
      const a=angleAt(t);
      rack.position.set(maker.x+pivot*(1-Math.cos(a)),pivot*Math.sin(a),maker.z);
      rack.rotation.z=-a;
    }
    travel=T.MathUtils.lerp(priorPress,press,alpha);
    flex(travel);
  }
  reset();
  return {reset,step,show,tall:geometry.boundingBox.max.y,
    state:()=>({x:rack.position.x,y:rack.position.y,z:rack.position.z,tilt:-rack.rotation.z,travelMm:travel})};
}
