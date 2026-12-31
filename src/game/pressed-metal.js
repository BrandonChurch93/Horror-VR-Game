// Pressed-metal hardware. Each rigid group is one indexed mesh,
// modelled in millimetres around its own hinge or spindle.
import * as T from 'three';
import { floorLit } from '../core/play.js';

const pi=Math.PI,Y=new T.Vector3(0,1,0),V=(...a)=>new T.Vector3(...a);

export function finish(roughness,metalness){
  const material=new T.MeshStandardMaterial({vertexColors:true,roughness,metalness});
  floorLit(material);
  return material;
}

// Baked room meshes batch many exhibits. Only replace a whole island:
// if a triangle crosses the outline, or the count changed, leave the
// original index intact. Positions are in museum coordinates, in metres.
export function clearIsland(g, f, bottom, triangles) {
  const p = g?.attributes?.position, index = g?.index;
  if (!p || !index || g.groups.length) return false;
  const inside = i => p.getX(i) >= f.x0 - .001 && p.getX(i) <= f.x1 + .001 &&
    p.getZ(i) >= f.y0 - .001 && p.getZ(i) <= f.y1 + .001 &&
    p.getY(i) >= bottom - .001 && p.getY(i) <= f.h + .001;
  const keep = [];
  for (let j = 0; j < index.count; j += 3) {
    const a = index.getX(j), b = index.getX(j+1), c = index.getX(j+2);
    const count = Number(inside(a)) + Number(inside(b)) + Number(inside(c));
    if (!count) keep.push(a,b,c);
    else if (count !== 3) return false;
  }
  if (index.count - keep.length !== triangles*3) return false;
  g.setIndex(keep);
  return true;
}

// Names and element ranges survive the merge so a check can point to
// the actual face that touches a tile rather than a guessed cylinder.
export function form(name,material,origin,make){
  const pos=[],nor=[],rgb=[],ix=[],parts=[];
  function add(g,tint,piece){
    const {position:p,normal:n,color:paint}=g.attributes,k=g.index;
    const c=new T.Color(tint),start=pos.length/3,first=ix.length;
    for(let j=0;j<p.count;j++){
      pos.push((p.getX(j)-origin[0])/1000,(p.getY(j)-origin[1])/1000,(p.getZ(j)-origin[2])/1000);
      nor.push(n.getX(j),n.getY(j),n.getZ(j));
      if (paint) rgb.push(c.r*paint.getX(j),c.g*paint.getY(j),c.b*paint.getZ(j));
      else rgb.push(c.r,c.g,c.b);
    }
    for(let j=0;j<k.count;j++)ix.push(start+k.getX(j));
    parts.push({piece,tint,start,end:pos.length/3,first,count:ix.length-first});g.dispose();
  }
  function bar(id,c,x,y,z,w,h,d,yaw=0,lean=0){
    add(new T.BoxGeometry(w,h,d).rotateZ(lean).translate(x,y,z).rotateY(yaw),c,id);
  }
  function pin(id,c,a,b,r,n=12){
    const u=V(...a),v=V(...b).sub(u),mid=u.addScaledVector(v,.5);
    const g=new T.CylinderGeometry(r,r,v.length(),n);
    add(g.applyQuaternion(new T.Quaternion().setFromUnitVectors(Y,v.normalize())).translate(...mid.toArray()),c,id);
  }
  // One band per fold in the sheet. The reverse run forms the inside
  // of the rolled edge. Hard normals between bands, smooth around them.
  function sheet(id,...rows){
    const n=48;
    for(let i=1;i<rows.length;i++){
      const [r,y]=rows[i-1],[R,H,c]=rows[i],p=[],m=[],k=[],l=Math.hypot(R-r,H-y);
      for(let j=0;j<n;j++){
        const x=Math.sin(2*pi*j/n),z=Math.cos(2*pi*j/n);
        p.push(x*r,y,z*r,x*R,H,z*R);
        for(let v=0;v<2;v++)m.push(x*(H-y)/l,(r-R)/l,z*(H-y)/l);
        const a=2*j,b=2*((j+1)%n);
        k.push(a,b,a+1,b,b+1,a+1);
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(p,3));
      g.setAttribute('normal',new T.Float32BufferAttribute(m,3));g.setIndex(k);add(g,c,id);
    }
  }
  make({bar,pin,sheet,add});
  const g=new T.BufferGeometry();
  for(const [key,v] of Object.entries({position:pos,normal:nor,color:rgb}))
    g.setAttribute(key,new T.Float32BufferAttribute(v,3));
  g.setIndex(ix);g.computeBoundingBox();g.computeBoundingSphere();
  const mesh=new T.Mesh(g,material);mesh.name=name;
  mesh.position.fromArray(origin).multiplyScalar(.001);mesh.userData.parts=parts;
  mesh.castShadow=mesh.receiveShadow=true;return mesh;
}
