// R786. Test fitting for the middle stall, never an edit to its bake.
// A: a raised, twin slide on a hinged door. B: a lower, extensible
// latch, letting the door just crack open before entry. C: the same
// latch on a longer post, clear of the ray fallback. No hand override.
import assert from 'node:assert/strict';
import * as T from 'three';
import {XR} from '../../src/xr/numbers.js';
import {grip} from './bin-route.mjs';
import {map} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,W=XR.way;
const bay=map.furn.find(o=>o.id==='stalls');
eq([bay.room,bay.x0,bay.x1,bay.y0],['rest',34.6,38.4,38.4]);
eq([W.aside,W.pull,W.leaf.thick,W.bar.thick,W.bar.long],[.18,.2,.02,.035,.24]);
// Same 720 mm between stiles and 150..1950 mm height as rest.py.
// Put the back ahead of the closed relief for this isolated study.
export const width=.72,high=1.8,rise=1.05;
export const pivot=[(bay.x0+bay.x1-width)/2,grip[1],bay.y0-.015];
export const radius=grip[0]-pivot[0],proud=.152;
export const target=[grip[0],grip[1],pivot[2]-proud];
export const extension=.038,forward=[target[0],target[1],target[2]-extension];
export const advance=grip[2]-target[2];
export const reach=d=>2*W.aside-Math.sqrt((2*W.aside)**2-d*d);
export const stroke=Math.sqrt(radius**2+2*W.pull*proud+W.pull**2)-radius;
assert(stroke>0&&radius+stroke+.05<width);

// Hold the original outward rule. There is no lateral travel at rest;
// the guide accepts only the sector between straight and the old arc.
// On release the stored fraction returns with the door spring.
export function fraction(c,d,hand){
  const range=reach(d);
  return range<1e-10?0:T.MathUtils.clamp((c.rest[0]-hand[0])/range,0,1);
}

// Rotate the leaf 4 degrees over the full pull; the telescoping bolt
// takes the rest of the draw. Solve the slider's lateral and normal
// displacement in the leaf frame, not in the glove or eye frame.
export const crack=4*Math.PI/180,rail=[.526,.592];
export function fittings(group,bar,panel,design){
  assert(['twin','latch','long'].includes(design));
  const twin=design==='twin',length=proud+(design==='long'?extension:0);
  const oak=new T.Group(),slider=new T.Group();
  oak.name='H23 fittings';slider.name='H23 carriage';
  oak.add(slider);group.add(oak);oak.visible=false;
  oak.position.set(...pivot);
  const stock=bar.geometry,cloth=panel.material,round=new T.CylinderGeometry(.5,.5,1,24);
  const block=new T.BoxGeometry(1,1,1),shaft=new T.CylinderGeometry(.5,.5,1,16);
  const bronze=0xb78b51,brass=0xe1b46c,steel=0x5e6266,iron=0x34393b;
  const wood=0x6d4937,field=0x553a32;
  const materials=new Map();
  function mat(color){
    if(!materials.has(color)){
      const metal=![wood,field].includes(color);
      materials.set(color,new T.MeshStandardMaterial({color,roughness:metal?.38:.78,metalness:metal?.69:0}));
    }
    return materials.get(color);
  }
  const pieces=[];
  function add(parent,id,shape,color,x,y,z,w,h,d){
    const m=new T.Mesh(shape,mat(color));
    m.name='H23 '+id;m.position.set(x,y,z);m.scale.set(w,h,d);
    parent.add(m);pieces.push(m);return m;
  }
  function boss(parent,id,color,x,y,from,to,diameter){
    assert(to>from);
    add(parent,id,shaft,color,x,y,-(from+to)/2,diameter,to-from,diameter).rotation.x=-Math.PI/2;
  }
  // Rebated facing and a restrained stepped edge. The slide stays
  // entirely on the broad latch stile, not over the recessed fields.
  const mid=rise-pivot[1],car=new T.Group(),tip=new T.Group();
  car.name='H23 sleeve';tip.name='H23 nose';
  if(!twin)slider.add(car,tip);
  for(const side of [-1,1]){
    const c=mid+side*.445;
    add(oak,'field',block,field,.267,c,-.011,.399,.683,.002);
    for(const s of [-1,1]){
      add(oak,'bead',block,wood,.267+s*.206,c,-.014,.013,.709,.008);
      add(oak,'bead',block,wood,.267,c+s*.348,-.014,.399,.013,.008);
      add(oak,'fillet',block,bronze,.267+s*.198,c,-.013,.003,.684,.002);
      add(oak,'fillet',block,bronze,.267,c+s*.340,-.013,.399,.003,.002);
    }
    // No upper bracket or cap in the open throat. Keep the entire
    // 240 mm grip, including the closed top of the cylinder.
    if(!twin&&side===1)continue;
    const y=side*.105,centre=twin?radius+stroke/2:(rail[0]+rail[1])/2;
    const run=twin?stroke:rail[1]-rail[0];
    add(oak,'plate',block,bronze,centre,y,-.013,run+.091,.048,.006);
    add(oak,'slot',block,iron,centre,y,-.017,run+.046,.022,.002);
    for(const s of [-1,1]){
      const x=centre+s*(run/2+.034);
      boss(oak,'screw',brass,x,y,.016,.018,.011);
      add(oak,'notch',block,iron,x,y,-.0183,.008,.0017,.0006).rotation.z=side*s*.56;
      add(oak,'lip',block,brass,centre,y+.015*s,-.017,run+.05,.002,.002);
    }
    boss(slider,'shoe',steel,0,y,.018,.027,.040);
    boss(slider,'washer',brass,0,y,.027,.034,.032);
    const nose=twin?slider:tip;
    if(!twin){
      // Three nested sections, 103 mm of common length at rest.
      boss(slider,'tube',bronze,0,y,.034,.137,.029);
      boss(slider,'band',brass,0,y,.125,.132,.032);
      boss(car,'slide',steel,0,y,.034,.137,.023);
      boss(car,'seam',brass,0,y,.129,.137,.025);
    }
    boss(nose,'post',bronze,0,y,.034,length,twin?.020:.017);
    boss(nose,'ferrule',steel,0,y,twin?length-.032:length-.015,length-.014,.026);
    add(nose,'collar',shaft,bronze,0,y,-length,.042,.028,.042);
    add(nose,'cap',shaft,brass,0,side*.12,-length,.033,.005,.033);
    for(const y0 of [.087,.091]){
      add(nose,'ring',shaft,brass,0,side*y0,-length,.037,.002,.037);
    }
  }
  function reset(){
    oak.visible=false;bar.geometry=stock;panel.material=cloth;
  }
  // For x east and v toward the player from the hinge, choose the
  // solution with positive slide radius r, not the negative root.
  // (x,v) = (r cos a - L sin a, r sin a + L cos a). The socket stays
  // on the outside of the panel at constant normal offset L.
  function place(p){
    const x=p[0]-pivot[0],v=pivot[2]-p[2];
    let a,r;
    if(twin){
      r=Math.sqrt(x*x+v*v-proud*proud);
      a=Math.atan2(v,x)-Math.atan2(proud,r);
      assert(r>=radius-1e-9&&r<=radius+stroke+1e-9&&a>=-1e-9&&a<Math.PI/2);
    }else{
      a=crack*(v-length)/W.pull;
      r=x*Math.cos(a)+v*Math.sin(a);
      const draw=v*Math.cos(a)-x*Math.sin(a)-length;
      assert(r>=rail[0]&&r<=rail[1]&&draw>=-1e-9&&draw<=.18);
      car.position.z=-draw/2;tip.position.z=-draw;
    }
    oak.visible=true;oak.rotation.y=a;slider.position.x=r;
    panel.position.set(pivot[0]+.5*width*Math.cos(a),rise,pivot[2]-.5*width*Math.sin(a));
    panel.scale.set(width,high,W.leaf.thick);panel.rotation.set(0,a,0);panel.material=mat(wood);
    bar.geometry=round;bar.rotation.y=a;
  }
  return {reset,place,oak,slider,pieces};
}
