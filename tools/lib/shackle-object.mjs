// R742. Standalone prop for a later A/B draw. No Node imports, timers,
// file access or edits to the game scene. Use the in-memory recipe from
// shackle-mesh.mjs. One coloured mesh for the chain and brasswork, one
// for the two stationary collars, one for the two sliding steel pins.
import * as T from 'three';

export const finishes={
  steel:0x9cabb4,iron:0x748390,bow:0xb3bfca,pin:0xd5c6ac,
  bronze:0x975f2c,brass:0xc49148,edge:0xdcb26b,plate:0xb47b39,key:0x191713
};

export function makeChain(data){
  const {origin,door,seat,travel,begin,end,withdraw,stroke}=data;
  const group=new T.Group();
  group.name='Front doors • trial';
  const mat=new T.MeshStandardMaterial({vertexColors:true,metalness:.64,roughness:.38});
  function mesh(name){
    const {xyz,ix,col}=data[name];
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    g.setAttribute('color',new T.Float32BufferAttribute(col,3));
    g.setIndex(ix);g.computeVertexNormals();g.computeBoundingSphere();
    const obj=new T.Mesh(g,mat);obj.name=name;group.add(obj);
    return obj;
  }
  const metal=mesh('metal'),plates=mesh('plates'),pins=mesh('pins');
  plates.position.fromArray(door);pins.position.copy(plates.position);
  // age is in simulation steps since dawn. Outside a winning ending use
  // pose(0,false), including the title and another night. No integration
  // state: a seek or a repeated frame has exactly the same result.
  function pose(age,won){
    const t=won?T.MathUtils.clamp((age-begin)/(end-begin),0,1):0;
    const q=won?T.MathUtils.smoothstep(age,begin-withdraw,begin):0;
    const e=t*t;
    metal.rotation.x=e*Math.PI/2;
    metal.position.set(origin[0],origin[1]+(seat-origin[1])*e,origin[2]-travel*e);
    pins.scale.z=1-stroke*q;
    group.updateMatrixWorld(true);
  }
  pose(0,false);
  function dispose(){
    group.removeFromParent();
    for(const child of group.children)child.geometry.dispose();
    mat.dispose();
  }
  return {group,metal,plates,pins,pose,dispose};
}
