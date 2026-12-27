// R753. The Workshop's stack of paint tins, not the generic tray of
// rods. Model about its original floor point in mm. A single indexed
// mesh: even the painted marks are geometry, no extra image or font.
import * as T from 'three';

const V=(...a)=>new T.Vector3(...a),PI=Math.PI;
const black=0x1e2930,iron=0x455660,zinc=0x939e9e,edge=0xc8cdc6,brass=0xc98c50;
const paper=0xeee0bf,cream=0xffefcd,ink=0x25363a,wood=0x804526;

export function tins(){
  const position=[],normal=[],color=[],index=[],parts=[];
  const p=V(),n=V(),up=V(0,1,0);
  let piece='foot';
  function add(g,tint,metal=false){
    const {position:P,normal:N}=g.attributes,c=new T.Color(tint);
    const start=position.length/3,first=index.length;
    for(let j=0;j<P.count;j++){
      p.fromBufferAttribute(P,j).multiplyScalar(.001);n.fromBufferAttribute(N,j);
      position.push(p.x,p.y,p.z);normal.push(n.x,n.y,n.z);color.push(c.r,c.g,c.b);
    }
    for(let j=0;j<(g.index?.count??P.count);j++)index.push(start+(g.index?.getX(j)??j));
    parts.push({piece,metal,tint,start,end:position.length/3,first,count:index.length-first});
    g.dispose();
  }
  const lathe=(path,tint,metal=true,sides=36)=>
    add(new T.LatheGeometry(path.map(([x,y])=>new T.Vector2(x,y)),sides),tint,metal);
  const disc=(r,a,b,c,metal=true)=>add(new T.CylinderGeometry(r,r,b-a,36).translate(0,(a+b)/2,0),c,metal);
  const block=(w,h,d,x,y,z,c)=>add(new T.BoxGeometry(w,h,d).translate(x,y,z),c,true);
  function rod(a,b,r,c,metal=true,k=10){
    const v=V(...b).sub(V(...a)),m=V(...a).addScaledVector(v,.5);
    const g=new T.CylinderGeometry(r,r,v.length(),k);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,v.normalize()));
    add(g.translate(m.x,m.y,m.z),c,metal);
  }
  // Pressed shoe and central divider. The top tin sits in the lower
  // one's lid, not suspended over the cavity inside the rolled edge.
  disc(83,0,5,black);
  lathe([[80,0],[85,0],[89,3],[89,7],[88,8],[84,8],[83,4]],iron);
  block(190,6,26,0,5,0,iron);
  for(const s of [-1,1]){
    const base=s===1?118:8,face=s===1?0xab3c28:0x14636b;
    const paint=s===1?0xe76438:0x38aca6,dark=s===1?0x752e21:0x12434b;
    const kind=s===1?'oxide':'verdigris',set=x=>piece=kind+' '+x;
    set('can');
    const profile=(a,c,metal=true)=>lathe(a.map(([r,h])=>[r,h+base]),c,metal);
    disc(83,base,base+4,iron);
    profile([[81,0],[85,0],[87,1.1],[88,3],[87,5],[84,6],[84,8]],zinc);
    profile([[84,5],[84.9,9],[84.9,98],[83,100],[83,103]],face,false);
    // Raised beads and a folded double seam around a recessed lid.
    for(const y of [11,94])
      profile([[84.8,y-1],[85.7,y],[85.7,y+1],[84.8,y+2]],dark,false);
    profile([[83,98],[86,99],[88,101],[88,104],[87,105],[84,106],[84,108],
      [86,109],[86,111],[84,112],[80,112],[77,110],[77,106],[73,104]],edge);
    disc(77,base+100,base+104,iron);
    profile([[75,104],[74,106],[71,107],[69,106],[69,104]],zinc);
    disc(68,base+104,base+105.4,zinc);
    disc(56,base+105,base+106,edge);
    disc(30,base+106,base+106.7,paint,false);
    // Print on the curved paper, on both faces. A profile row is
    // [height, half angle, offset]. Not a card facing the camera.
    function slip(angle,r,rows,c,k=12){
      const g=new T.BufferGeometry(),xyz=[],nor=[],ix=[];
      for(const [y,w,shift=0] of rows)for(let j=0;j<=k;j++){
        const a=angle+shift+w*(2*j/k-1),x=Math.sin(a),z=Math.cos(a);
        xyz.push(x*r,base+y,z*r);nor.push(x,0,z);
      }
      for(let i=1;i<rows.length;i++)for(let j=0;j<k;j++){
        const a=(i-1)*(k+1)+j,b=a+k+1;ix.push(a,a+1,b,b,a+1,b+1);
      }
      g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
      g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(ix);add(g,c);
    }
    for(const a of [0,PI]){
      set('wrapper');
      const wrap=(r,rows,c,k)=>slip(a+s*.086,r,rows,c,k);
      wrap(85.5,[[16,1.035],[20,1.095],[84,1.095],[89,1.035]],paper,28);
      wrap(86,[[19,1],[21,1.045],[26,1.045]],ink,28);
      wrap(86,[[78,1.045],[84,1.045],[86,1]],ink,28);
      for(const j of [-1,1]){
        for(const h of [36,40,44,64,68])
          wrap(86.2,[[h,h===40?.185:.132,.73*j],[h+1.75,h===40?.185:.132,.73*j]],dark,6);
        wrap(86.3,[[49,.18,.71*j],[56,.18,.77*j]],paint,6);
        wrap(86.4,[[27,.05,j*.945],[77,.05,j*.945]],face,3);
      }
      set('stamp');
      // A drop over three reflected brush strokes on a lozenge.
      wrap(86.5,[[22,.035],[51,.437],[55,.437],[84,.035]],brass);
      wrap(87,[[25,.02],[52,.394],[54,.394],[81,.02]],ink);
      wrap(87.5,[[41,.03],[44,.116],[49,.154],[54,.15],[62,.098],[73,.009]],paint,8);
      wrap(87.9,[[46,.01,-.062],[50,.023,-.098],[55,.012,-.106]],cream,3);
      for(let j=0;j<3;j++)wrap(87.8,[[32+3*j,.052+.032*j],[33.6+3*j,.052+.032*j]],paper,5);
      set('spill');
      // A stain crossing the seam and two broken runs over the print.
      const drip=(offset,h,w)=>{
        const z=a+s*offset;
        slip(z,88.7,[[h,.008],[h+2,w*.72],[h+5,w*.83],[h+10,w*.48],
          [84,w*.64],[94,w],[99,w*1.8],[104,w*2.1],[108,w*1.6],[111,w*1.7]],paint,6);
      };
      drip(.52,64-s*7,.053);drip(.665,72+s,.036);
      slip(a+s*.36,88.6,[[82,.01],[86,.024],[99,.057],[104,.12],[111,.11]],paint,5);
    }
    set('ear');
    for(const j of [-1,1]){
      rod([j*82,base+75,0],[j*91,base+75,0],14,zinc,true,16);
      rod([j*89,base+75,0],[j*94,base+75,0],8,black,true,12);
    }
  }
  // External yoke holds the pair together when thrown. The moving
  // grip and both tins remain a single object as in the night rules.
  for(const s of [-1,1]){
    piece='yoke';
    block(5,195,22,93*s,100,0,iron);
    for(const z of [-10,10])block(5,185,2,94*s,100,z,zinc);
    for(const y of [12,83,119,193]){
      rod([s*94,y,0],[s*98,y,0],y===193?12:7,black,true,14);
      rod([s*98,y,0],[s*101,y,0],y===193?9:5,brass,true,14);
      block(1,2,7,s*101,y,0,ink);
    }
    piece='bail';
    const wire=[[99,194],[104,214],[104,274],[102,286],[94,303],[82,315],[65,323.7],[47,323.7]];
    for(let j=1;j<wire.length;j++){
      const v=i=>[s*wire[i][0],wire[i][1],0],a=v(j-1),b=v(j);
      rod(a,b,4.6,zinc);add(new T.SphereGeometry(4.61,10,6).translate(...b),zinc,true);
    }
    piece='ferrule';
    for(const [lo,hi,r,c] of [[46,53,12,iron],[51,56,13,brass],[56,58,11,zinc]])
      rod([s*lo,323.7,0],[s*hi,323.7,0],r,c,true,20);
  }
  piece='handle';
  const path=[[-47,10],[-44,14],[-40,14],[-37,12],[-34,12],[0,13.5],
    [34,12],[37,12],[40,14],[44,14],[47,10]];
  add(new T.LatheGeometry(path.map(([x,r])=>new T.Vector2(r,-x)).reverse(),20)
    .rotateZ(PI/2).translate(0,323.7,0),wood);
  for(let j=-3;j<=3;j++){
    const r=13.8-Math.abs(j)*.37;
    rod([j*8-1,323.7,0],[j*8+1,323.7,0],r,0x482c22,false,20);
  }
  const geometry=new T.BufferGeometry();
  for(const [k,a] of Object.entries({position,normal,color}))geometry.setAttribute(k,new T.Float32BufferAttribute(a,3));
  geometry.setIndex(index);geometry.computeBoundingBox();geometry.computeBoundingSphere();
  const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,metalness:.24,roughness:.46}));
  mesh.name='N7 paint tins';mesh.userData.parts=parts;
  mesh.castShadow=mesh.receiveShadow=true;
  return mesh;
}

// After the game has updated the held anchor, substitute the drawing
// in the N7 slot only. Return ownership before the next simulation
// sample, even if a test ends with one glove still holding the tins.
export function mount({pool,things,i,o}){
  if(o.code!=='N7'||o.tall!==.3377||things.as(i)!=='copy')throw new Error('Not the Workshop copy');
  const {api}=pool,mesh=tins();let replaced=false,detached=false;
  mesh.visible=false;things.group.add(mesh);
  function rest(){
    if(replaced)api.showCopy('N7',true);
    replaced=false;mesh.visible=false;
  }
  function sync(){
    if(detached)throw new Error('Detached tins');
    rest();
    const copy=api.copyAt('N7');
    if(!copy.shown||o.broken)return;
    const [y,x,z]=copy.turn;
    mesh.position.fromArray(copy.at);mesh.rotation.set(x,y,z,'YXZ');
    api.showCopy('N7',false);
    if(api.copyAt('N7').shown)throw new Error('N7 visibility is pinned');
    replaced=true;mesh.visible=true;
  }
  function remove(){
    if(detached)return;
    rest();mesh.removeFromParent();mesh.geometry.dispose();mesh.material.dispose();detached=true;
  }
  return {mesh,sync,rest,remove};
}
