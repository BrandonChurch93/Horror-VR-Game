// R783. N30 only. Geometry is authored in mm, facing -Z. Both the
// star and the five axles are independent of the seat's swivel.
// Nothing here writes to a body, a sound event or a creature.
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {BODY_HZ as hz} from '../../src/core/time.js';

const V=(...p)=>new T.Vector3(...p),Y=V(0,1,0),pi=Math.PI;
const black=0x161a1e,iron=0x32424c,steel=0x75868a,chrome=0xb9c4bc;
const bronze=0x875326,brass=0xc88c42,gilt=0xedbd6e,ebony=0x2b1b1b;
const oak=0x653928,edge=0x965737,hide=0x712c29,saddle=0x913d32;
const cord=0xb67346,shade=0x491f21,ink=0x12323c;
export const slot=9,sides=24,radius=.034,stroke=8,duration=2*hz;
const pitch=2*pi/sides,chord=2*radius*Math.sin(pitch/2);
// Rear rubber bump stops just touch the 80 mm body at the tested
// 449 mm pass. Measure against the final Float32 buffers as well.
const stopZ=(409-26-205*.5)/Math.cos(pi/6);

// One indexed colour buffer per rigid part. Keep ranges to make it
// possible to inspect an actual wheel, seam or stop in the test views.
function sculpt(title,material,build){
  const position=[],normal=[],color=[],index=[],parts=[];
  function add(g,tint,piece){
    const {position:P,normal:N}=g.attributes,c=new T.Color(tint),start=position.length/3,first=index.length;
    for(let i=0;i<P.count;i++){
      position.push(.001*P.getX(i),.001*P.getY(i),.001*P.getZ(i));
      normal.push(N.getX(i),N.getY(i),N.getZ(i));color.push(c.r,c.g,c.b);
    }
    for(let i=0;i<(g.index?.count??P.count);i++)index.push(start+(g.index?.getX(i)??i));
    parts.push({piece,tint,start,end:position.length/3,first,count:index.length-first});
    g.dispose();
  }
  function block(name,c,x,y,z,w,h,d,r=0){
    const g=r?new RoundedBoxGeometry(w,h,d,1,Math.min(r,.46*Math.min(w,h,d))):new T.BoxGeometry(w,h,d);
    add(g.translate(x,y,z),c,name);
  }
  function shaft(name,c,a,b,r,n=12,top=r){
    const d=V(...b).sub(V(...a)),m=V(...a).addScaledVector(d,.5);
    const q=new T.Quaternion().setFromUnitVectors(Y,d.clone().normalize());
    add(new T.CylinderGeometry(top,r,d.length(),n).applyQuaternion(q).translate(m.x,m.y,m.z),c,name);
  }
  function tube(name,c,pts,r,steps=14,n=8){
    const path=new T.CatmullRomCurve3(pts.map(a=>V(...a)));
    add(new T.TubeGeometry(path,steps,r,n),c,name);
  }
  // Upholstery as a series of sewn, rounded panels. Each row describes
  // one horizontal contour; tops can rise toward the middle. Curved
  // surfaces share normals at the corners, not at the flat end caps.
  function panel(name,c,origin,rows,back=false){
    const pos=[],idx=[],n=16,point=(x,y,z)=>{
      const [X,H,Z]=origin;pos.push(X+x,H+(back?z:y),Z+(back?-y:z));
    };
    for(const [j,[y,w,d,r]] of rows.entries()){
      for(let k=0;k<n;k++){
        const a=(Math.floor(k/4)+(k%4)/3)*pi/2;
        point((k<4||k>=12?1:-1)*(w/2-r)+r*Math.cos(a),y,(k<8?1:-1)*(d/2-r)+r*Math.sin(a));
        if(j){
          const i=j*n+k,t=j*n+(k+1)%n;
          idx.push(i-n,i,t,t,t-n,i-n);
        }
      }
    }
    for(const j of [0,rows.length-1]){
      const off=pos.length/3;
      pos.push(...pos.slice(j*n*3,(j+1)*n*3));
      for(let k=1;k<n-1;k++)if(j)idx.push(off,off+k+1,off+k);
      else idx.push(off,off+k,off+k+1);
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setIndex(idx);g.computeVertexNormals();add(g,c,name);
  }
  build({add,block,shaft,tube,panel});
  const g=new T.BufferGeometry();
  for(const [key,data] of Object.entries({position,normal,color}))g.setAttribute(key,new T.Float32BufferAttribute(data,3));
  g.setIndex(index);g.computeBoundingBox();g.computeBoundingSphere();
  const mesh=new T.Mesh(g,material);
  mesh.name=title;mesh.userData.parts=parts;mesh.castShadow=mesh.receiveShadow=true;return mesh;
}

function seat({shaft,block,tube,panel}){
  // Saddle casting, straps and the height lever on one side only.
  shaft('bearing',iron,[0,330,0],[0,393,0],51,16,79);
  shaft('bearing',brass,[0,348,0],[0,358,0],63,16);
  block('pan',black,0,398,6,362,38,334,12);
  shaft('lever',steel,[75,400,-26],[245,366,-97],7,10);
  shaft('lever',ebony,[229,369,-91],[279,359,-112],13,10,19);
  panel('apron',oak,[0,390,0],[[9,426,448,61],[22,480,485,67],[47,487,499,72],[55,470,489,70]]);
  panel('inlay',brass,[0,390,0],[[30,487,497,71],[34,488,498,71]]);
  panel('seat',hide,[0,437,-4],[[0,465,476,64],[10,502,502,72],[33,505,507,73],
    [54,499,503,73],[70,453,463,66],[79,368,358,65],[81,277,247,64]]);
  panel('welt',cord,[0,437,-4],[[36,507,509,74],[40,507,509,74]]);
  // Taper at the waist. Visible gap between back and seat.
  panel('shell',oak,[0,813,259],[[-40,391,448,67],[-33,436,481,74],[-8,448,494,79],[4,427,478,73]],true);
  panel('inlay',edge,[0,813,259],[[-25,446,490,77],[-19,447,491,78]],true);
  panel('bolster',shade,[0,813,245],[[-18,419,468,61],[0,443,487,73],[26,433,478,70],[39,394,448,53]],true);
  panel('welt',cord,[0,813,245],[[9,444,488,71],[13,444,488,71]],true);
  // Seven raised, individually crowned channels with recessed seams.
  for(let j=-3;j<=3;j++){
    const d=444-8*Math.abs(j)-20*Number(Math.abs(j)===3),rise=12*(j/3)**2;
    panel('fluting',Math.abs(j)===3?hide:j%2?saddle:0x87372e,[j*57,816,221],[
      [0,57,d,23],[23+rise,57,d-2,23],[35+rise,51,d-10,22],[41+rise,28,d-36,12]],true);
    for(const h of [689,885]){
      shaft('buttons',shade,[j*57,h,182-rise],[j*57,h,177-rise],7,10);
      shaft('buttons',bronze,[j*57,h,178-rise],[j*57,h,175-rise],4,8);
    }
  }
  for(const s of [-1,1]){
    // Paired bent-steel supports disappearing into the seat pan.
    tube('spine',steel,[[132*s,410,136],[143*s,406,244],[146*s,445,291],[149*s,615,309],[151*s,735,307]],15,12);
    block('strap',iron,151*s,664,302,52,165,19,5);
    for(const h of [607,717])shaft('rivet',brass,[151*s,h,309],[151*s,h,315],8);
    tube('bow',bronze,[[165*s,421,-91],[269*s,435,-107],[283*s,502,-127],
      [279*s,608,-117],[266*s,662,-66],[265*s,665,103],[215*s,679,231]],13,20);
    block('rest',oak,272*s,678,21,76,32,346,12);
    block('rest',brass,272*s,690,21,70,10,334,4);
    panel('elbow',hide,[272*s,693,21],[[0,70,330,31],[13,81,350,37],[29,80,347,36],[36,53,317,24]]);
    for(const h of [-100,-44,12,68,124])shaft('tack',gilt,[307*s,704,h],[313*s,704,h],3,8);
    // Molded rubber on the two rear corners, not the caster envelope.
    for(const h of [772,909]){
      shaft('bracket',bronze,[182*s,h,278],[205*s,h,stopZ],14);
      shaft('collar',brass,[205*s,h-6,stopZ],[205*s,h+6,stopZ],23,24);
    }
    // Let the ribs stand proud of the rubber, not fight it for depth.
    shaft('bumper',black,[s*205,777,stopZ],[s*205,904,stopZ],24,24);
    for(const h of [785,799,882,896])shaft('rib',iron,[s*205,h-2,stopZ],[s*205,h+2,stopZ],26,24);
  }
  // Push rail and an enamel night-watch badge, both visible from
  // spawn. The keyhole and rays are actual raised geometry.
  shaft('rail',brass,[-205,908,stopZ],[205,908,stopZ],11,12);
  shaft('rail',ebony,[-127,908,stopZ],[127,908,stopZ],16,14);
  for(const s of [-1,1])shaft('rail',gilt,[125*s,908,stopZ],[133*s,908,stopZ],17,14);
  const med=(c,r,z,d,n=24)=>shaft('badge',c,[0,789,z],[0,789,z+d],r,n);
  med(bronze,72,296,10);med(brass,66,305,4);med(ink,59,308,4);
  for(let j=0;j<16;j++){
    const a=j*pi/8,x=Math.sin(a),y=Math.cos(a);
    shaft('rays',gilt,[36*x,789+36*y,312],[51*x,789+51*y,312],j%4?1.6:3,6);
  }
  med(gilt,30,311,4);shaft('keyhole',ink,[0,798,314],[0,798,317],10);
  shaft('keyhole',ink,[0,770,316],[0,797,316],7,8,3);
  for(const s of [-1,1]){
    shaft('brass line',brass,[83*s,788,299],[170*s,788,299],2.6,6);
    shaft('brass line',brass,[83*s,779,299],[143*s,779,299],1.4,6);
  }
}

function base({shaft,block,add},centres){
  const column=(a,b,r,c,t=r,n=16)=>shaft('spine',c,[0,a,0],[0,b,0],r,n,t);
  column(87,124,60,iron,74);column(116,141,74,black,61);
  column(133,150,63,brass,59);column(146,258,53,iron,44);
  column(252,271,47,brass,45);column(270,350,32,chrome);
  for(let i=0;i<5;i++){
    const a=(i+.13)*2*pi/5,x=306*Math.sin(a),z=306*Math.cos(a);
    centres.push([x,34,z]);
    // Flat-topped, tapering radial feet with a ridge down the centre.
    const g=new T.BoxGeometry(1,1,1),p=g.attributes.position;
    for(let j=0;j<p.count;j++){
      const u=p.getZ(j)+.5;
      p.setXYZ(j,p.getX(j)*(72-30*u),128-40*u+p.getY(j)*(42-16*u),42+u*279);
    }
    g.computeVertexNormals();add(g.rotateY(a),iron,'shoe');
    shaft('ridge',steel,[.225*x,145,.225*z],[.97*x,104,.97*z],5,8,3);
    shaft('cap',brass,[x,77,z],[x,106,z],19,12,16);
    shaft('pin',black,[x,72,z],[x,81,z],13);
    for(const s of [-1,1]){
      block('fork',steel,x+20*s,50,z,6,46,17,2);
      shaft('axle',bronze,[x+13*s,34,z],[x+25*s,34,z],7,10);
    }
    block('fork',iron,x,73,z,46,8,23,2);
  }
}
function roller({shaft}){
  const disk=(a,b,r,c,t=r,n=sides)=>shaft('wheel',c,[a,0,0],[b,0,0],r,n,t);
  disk(-11,11,34,black);
  for(const s of [-1,1]){
    disk(11*s,14*s,34,black,30);disk(13*s,14.5*s,23,bronze,22);
    disk(14*s,15*s,17,iron,15,12);
    shaft('stud',gilt,[14.5*s,11,0],[15.5*s,11,0],2.5,6);
  }
}
export function chair(){
  const root=new T.Group(),centres=[];
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.57,metalness:.16});
  const upper=sculpt('N30 saddle',material,seat);
  const feet=sculpt('N30 star',material,t=>base(t,centres));
  const wheel=sculpt('N30 tyre',material,roller);
  const wheels=centres.map(([x,y,z],j)=>{
    const m=j?wheel.clone():wheel;
    m.name='N30 caster '+(j+1);m.position.set(.001*x,.001*y,.001*z);return m;
  });
  root.name='Office chair on wheels';root.add(feet,upper,...wheels);
  return {root,feet,upper,wheels};
}

// Roll a polygon exactly on its lowest edge or vertex. The pivot stays
// still on the floor until the next edge touches, even between frames.
// Restrained wheels settle before the spring-loaded saddle returns.
export function pose(model,home,age){
  const {root,upper,wheels}=model;
  const pulse=(peak,end)=>{
    if(age<=0||age>=end)return 0;
    return age<peak?1-(1-age/peak)**2:1-T.MathUtils.smootherstep(age,peak,end);
  };
  const turn=T.MathUtils.degToRad(47)*pulse(.46*hz,duration);
  const roll=stroke*pitch*pulse(.32*hz,1.47*hz);
  const support=Math.round(roll/pitch),delta=roll-support*pitch;
  const distance=support*chord+radius*Math.sin(delta),lift=radius*(Math.cos(delta)-1);
  root.position.set(home.x,home.y+lift,home.z-distance);
  upper.rotation.y=home.rot+turn;
  for(const w of wheels)w.rotation.x=-roll;
  root.updateWorldMatrix(true,true);
  return {turn,roll,distance,lift,support};
}
export function when({session,b},alpha=0){
  const last=session.story.findLast(e=>e.type==='bump'&&e.what==='N30');
  return last?Math.max(0,b.steps-1-last.t*hz+alpha):null;
}
export function instead(q,model,inspect){
  const {pool:{api},things}=q,stock=api.copyAt('N30'),age=when(q);
  if(!stock.shown||stock.kind!=='clatter'||stock.room!=='office'||model.root.parent||
    (age===null)!==(stock.turn[2]===0))throw Error('Unexpected office chair placement');
  try{
    api.showCopy('N30',false);
    if(api.copyAt('N30').shown)throw Error('N30 did not clear');
    things.group.add(model.root);
    return inspect({...q,model,stock,age,...pose(model,stock.home,age??0)});
  }finally{
    model.root.removeFromParent();api.showCopy('N30',true);
  }
}
