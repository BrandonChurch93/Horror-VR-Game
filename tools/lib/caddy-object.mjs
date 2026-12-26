// R746. One throwable, separate from the cart. The silhouette is actual
// geometry, including the two cut-away triggers and the markings. No
// texture fetch, clock or game input. Dimensions here are in mm.
import * as T from 'three';
import {grasp} from './caddy-grip.mjs';

const V=(...a)=>new T.Vector3(...a);
const blue=0x166a79,cyan=0x65cccb,amber=0xdb7137,honey=0xffbd68,ivory=0xeee6cc;
const enamel=0x253743,slate=0x475965,rubber=0x1a222c,steel=0x899ba1,edge=0xb9c5c3;
export const centre=.30;
export function caddy(){
  const vertex=[],normal=[],rgb=[],index=[],parts=[];
  const M=new T.Matrix4(),P=V(),N=V();
  let piece;
  function merge(geom,colour,x,y,z,rz=0,ry=0,rx=0){
    M.makeRotationFromEuler(new T.Euler(rx,ry,rz,'YXZ'));M.setPosition(x,y,z);
    const c=new T.Color(colour),{position:p,normal:n}=geom.attributes;
    const start=vertex.length/3,first=index.length;
    for(let j=0;j<p.count;j++){
      P.fromBufferAttribute(p,j).applyMatrix4(M).multiplyScalar(.001);
      N.fromBufferAttribute(n,j).transformDirection(M);
      vertex.push(P.x,P.y,P.z);normal.push(N.x,N.y,N.z);rgb.push(c.r,c.g,c.b);
    }
    for(let j=0;j<(geom.index?.count??p.count);j++)index.push(start+(geom.index?.getX(j)??j));
    parts.push({piece,colour,start,end:vertex.length/3,first,count:index.length-first});
    geom.dispose();
  }
  function post(r0,r1,a,b,colour,sides=12){
    const v=V(...b).sub(V(...a)),m=v.clone().multiplyScalar(.5).add(V(...a));
    const g=new T.CylinderGeometry(r1,r0,v.length(),sides);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),v.normalize()));
    merge(g,colour,m.x,m.y,m.z);
  }
  const boss=(x,lo,hi,r,c,s=16,z=0)=>post(r,r,[x,lo,z],[x,hi,z],c,s);
  const extrude=(coords,w,b)=>{
    const shape=new T.Shape(coords.map(([x,y])=>new T.Vector2(x,y)));
    const g=new T.ExtrudeGeometry(shape,{depth:w-2*b,steps:1,bevelEnabled:b>0,bevelSegments:1,
      bevelSize:b,bevelThickness:b,curveSegments:2});
    return g.translate(0,0,b-w/2);
  };
  function rim(w,d,h,y,b,colour){
    const x=w/2-b,z=d/2-b,k=13;
    merge(extrude([[-x+k,-z],[x-k,-z],[x,-z+k],[x,z-k],[x-k,z],[-x+k,z],[-x,z-k],[-x,-z+k]],
      h,b),colour,0,y,0,0,0,-Math.PI/2);
  }
  piece='shoe';
  rim(233,101,6,3,1.8,rubber);
  rim(239,105,18,14,2.6,enamel);
  rim(242,109,6,23,1.5,steel);
  rim(233,99,3,26,.8,rubber);
  for(const s of [-1,1]){
    post(4,4,[-109,39,s*49],[109,39,s*49],edge);
    for(const x of [-106,0,106]){
      post(4,4,[x,17,s*49],[x,40,s*49],steel);
      post(3,3,[x,14,s*52],[x,14,s*54],edge,8);
    }
  }
  for(const x of [-109,109])post(4,4,[x,39,-49],[x,39,49],edge);
  piece='spine';
  post(15,9,[0,25,0],[0,245,0],slate,16);
  for(const s of [-1,1]){
    post(6,5,[s*75,28,0],[0,98,0],steel);
    post(4,4,[0,168,s*6],[0,49,s*43],steel,10);
  }
  boss(0,168,174,13,steel);boss(0,238,245,17,steel);
  piece='grip';
  boss(0,244,354,13.4,rubber,20);
  for(let j=0;j<11;j++)boss(0,250+j*9.5,254+j*9.5,14.25,enamel,20);
  for(const h of [243,351]){
    boss(0,h,h+5,17.4,slate);boss(0,h+2,h+4,17.6,honey);
  }
  boss(0,356,358,14,steel);boss(0,358,359,9,rubber);

  for(const s of [-1,1]){
    const x=67*s,body=s<0?blue:amber,trim=s<0?cyan:honey;
    const set=name=>piece=(s<0?'wash':'wax')+' '+name;
    set('body');
    // Rounded heel, two raised ribs, straight label field, pulled
    // shoulder and narrow waist. Each profile section shares its ring.
    const path=[[28,27],[36,27],[40,30],[42,36],[42,43],[40,46],[40,49],[42,52],
      [42,126],[43,128],[43,133],[41,136],[39,142],[32,151],[23,157],
      [18,163],[17,170],[17,175],[19,178],[19,181],[16,183],[16,187]];
    merge(new T.LatheGeometry(path.map(([r,y])=>new T.Vector2(r,y)),24),body,x,0,0);
    boss(x,26,29,32,body,24);boss(x,46.3,48,41,trim,24);
    boss(x,129,132,43.2,trim,24);
    set('decal');
    // A slip and its print wrap the barrel, not a billboard. The
    // heights and angular widths describe each horizontal strip.
    function wrap(r,strips,col,angle=0){
      const g=new T.BufferGeometry(),pts=[],norm=[],ix=[];
      const count=12;
      for(const [y,w,offset=0] of strips){
        for(let j=0;j<=count;j++){
          const a=angle+offset+(j/count*2-1)*w;
          const sn=Math.sin(a),cs=Math.cos(a);
          pts.push(sn*r,y,cs*r);norm.push(sn,0,cs);
        }
      }
      for(let j=1;j<strips.length;j++)for(let k=0;k<count;k++){
        const a=(j-1)*(count+1)+k,b=a+count+1;ix.push(a,a+1,b,b,a+1,b+1);
      }
      g.setAttribute('position',new T.Float32BufferAttribute(pts,3));
      g.setAttribute('normal',new T.Float32BufferAttribute(norm,3));g.setIndex(ix);
      merge(g,col,x,0,0);
    }
    for(const a of [0,Math.PI]){
      wrap(42.55,[[57,.82],[62,.96],[117,.96],[122,.82]],ivory,a);
      wrap(43,[[61,.69],[65,.69]],trim,a);
      wrap(43,[[110,.92],[119,.78]],enamel,a);
      for(let i=-2;i<3;i++)wrap(43.4,[[111,.067,i*.255-.045],[118,.067,i*.255+.045]],trim,a);
      if(s<0){
        wrap(43,[[72,.065],[74,.19],[80,.30],[85,.30],[91,.239],[105,.015]],blue,a);
        wrap(43.5,[[76,.04,.12],[80,.048,.19],[85,.035,.21]],cyan,a);
      }else{
        wrap(43,[[69,.015],[82,.117],[88,.43],[93,.117],[106,.015]],amber,a);
        wrap(43,[[92,.013,.375],[98,.17,.375],[104,.013,.375]],amber,a);
      }
    }
    // Embossed fill lines face out, so the two bottles are not clones.
    for(let j=0;j<7;j++)wrap(42.5,[[65+8*j,j%2?.08:.18],[66.4+8*j,j%2?.08:.18]],trim,s*Math.PI/2);
    set('cap');
    boss(x,182,186,21,ivory);boss(x,185,200,21,enamel,20);
    for(let j=0;j<16;j++){
      const a=j*Math.PI/8;
      merge(new T.BoxGeometry(2,12,2.8),slate,x+20.8*Math.sin(a),192,20.8*Math.cos(a),0,a);
    }
    boss(x,199,202,20,trim);boss(x,201,214,14,ivory);
    set('pump');
    const slab=(path,width,bevel,c,z=0)=>merge(extrude(path.map(([u,y])=>[u*s,y]),width,bevel),c,x,0,z);
    slab([[-31,217],[-21,212],[-14,204],[11,204],[23,217],[45,218],[45,235],
      [4,236],[-13,234],[-26,230],[-33,224]],29,2.5,ivory);
    slab([[-27,225],[-10,230],[11,231],[35,231],[36,234],[3,234],[-13,232]],30,.6,trim);
    slab([[-18,218],[-3,214],[5,218],[8,224],[-11,224]],30.6,.6,body);
    post(10,10,[x+s*43,226,0],[x+s*50,226,0],enamel);
    merge(extrude([[-8,-11],[8,-11],[11,-8],[11,8],[8,11],[-8,11],[-11,8],[-11,-8]],13,1.2),
      body,x+s*54,226,0,0,s*Math.PI/2);
    post(6.2,6.2,[x+s*60,226,0],[x+s*62,226,0],ivory);
    post(3,3,[x+s*62,226,0],[x+s*62.8,226,0],rubber);
    set('trigger');
    slab([[16,219],[25,219],[30,208],[31,191],[40,177],[39,173],[34,174],[25,187],[21,205]],12,1.4,body);
    slab([[26,201],[30,201],[32,191],[39,179],[37,177],[29,189]],12.8,.6,trim);
    post(4.3,4.3,[x+s*18,219,-15.5],[x+s*18,219,15.5],slate);
  }
  const g=new T.BufferGeometry();
  for(const [key,a] of [['position',vertex],['normal',normal],['color',rgb]]){
    g.setAttribute(key,new T.Float32BufferAttribute(a,3));
  }
  g.setIndex(index);g.computeBoundingBox();g.computeBoundingSphere();
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness:.44,metalness:.12});
  const mesh=new T.Mesh(g,material);
  mesh.name='N12 • spray bottles';mesh.castShadow=mesh.receiveShadow=true;
  mesh.userData.parts=parts;
  return mesh;
}

// The fallen box is centred halfway up its former width. Rest the
// new silhouette on that same surface, using the actual vertex minimum
// rather than its bounding box, which includes empty corners.
export function support(mesh,rotation){
  const v=V(),a=mesh.geometry.attributes.position;
  let bottom=Infinity;
  for(let j=0;j<a.count;j++)bottom=Math.min(bottom,v.fromBufferAttribute(a,j).applyQuaternion(rotation).y);
  return -bottom;
}

// Attach only to a fixture containing the real, distinct room and fallen
// cart. sync after hands.frame. Never change 'held thing' visibility or
// position: the hands and the next throw both read that anchor.
export function mount(setup,{fit=true}={}){
  const {things,held,box,b,o,i,down}=setup;
  if(o.code!=='N12'||o.tall!==centre||!held.isInstancedMesh||!box.isInstancedMesh)
    throw new Error('Not the N12 shape fixture');
  const mesh=caddy(),hidden=new T.Matrix4().makeScale(0,0,0),tmp=new T.Matrix4(),size=V(),p=V();
  const rot=new T.Quaternion(),flat=new T.Quaternion(),upright=new T.Quaternion();
  let side=false,high=0,last='',lift=0,closed=false;
  const replace=(source,k)=>{
    const saved=new T.Matrix4();let owns=false;
    function put(m){source.setMatrixAt(k,m);source.instanceMatrix.needsUpdate=true;}
    return {
      hide(){
        source.getMatrixAt(k,tmp);
        if(!tmp.equals(hidden)){saved.copy(tmp);owns=true;put(hidden);}
        if(!owns)throw new Error('N12 anchor missing');
        return saved;
      },
      release(){
        if(!owns)return;
        source.getMatrixAt(k,tmp);
        if(tmp.equals(hidden))put(saved);
        owns=false;
      },
      forget(){owns=false;}
    };
  };
  const slot=replace(box,i),hand=replace(held,0);
  const pose=fit?grasp(setup,mesh):null;
  things.group.add(mesh);mesh.visible=false;
  function sync(){
    if(closed)throw new Error('Detached caddy');
    pose?.rest();
    const state=things.drawn(i);
    if(things.as(i)!=='shape'||o.broken){
      mesh.visible=false;hand.release();slot.release();last='';return;
    }
    mesh.visible=true;
    if(b.holding===i){
      // The original code already cleared the stand. The model is hung
      // from the grip. On the side pickup the wrist rolls upright as
      // the hand rises, then stays vertical even when lowered again.
      slot.forget();hand.hide();
      if(last==='fallen'){side=true;high=held.position.y+centre/2;}
      mesh.position.copy(held.position);mesh.position.y-=centre/2;
      mesh.quaternion.copy(held.quaternion);
      if(side){
        high=Math.max(high,held.position.y+centre/2);
        const t=T.MathUtils.smoothstep(high,.90,1.34);
        mesh.quaternion.slerpQuaternions(flat,upright,t);
        mesh.position.y+=centre;
        mesh.position.sub(p.set(0,centre,0).applyQuaternion(mesh.quaternion));
        if(t>=1)side=false;
      }
    }else{
      hand.release();side=false;
      const m=slot.hide();
      m.decompose(mesh.position,rot,size);mesh.quaternion.copy(rot);
      if(state==='fallen'&&down.visible){
        if(last!=='fallen'||!flat.equals(rot)){
          flat.copy(rot);lift=support(mesh,rot);
        }
        mesh.position.sub(p.set(0,centre/2,0).applyQuaternion(rot));
        mesh.position.y+=lift-size.x/2;
      }else mesh.position.y-=size.y/2;
    }
    last=state;pose?.fit();
  }
  function remove(){
    if(closed)return;
    pose?.rest();slot.release();hand.release();mesh.removeFromParent();
    mesh.geometry.dispose();mesh.material.dispose();closed=true;
  }
  return {mesh,sync,remove,rest:pose?.rest};
}
