// R787. A reversible face for the east wall dryer. The two baked metal
// boxes stay in place. No grey-box copy, extra lamp, timer or noise.
import assert from 'node:assert/strict';
import * as T from 'three';
import {form} from './treadle-bin.mjs';
import {hz} from './listener-walk.mjs';
import {unit} from './draught-route.mjs';

const ink=0x142125,enamel=0x1b4b4d,raised=0x36716c,edge=0x81a49a;
const brass=0xc69b57,gilt=0xf2d18c,bronze=0x674629,iron=0x353d3e,steel=0x9ba799;
const turn=2*Math.PI,open=T.MathUtils.degToRad(68);
export const slats=[-64,-32,0,32,64];

// Local +Z looks out into the room, +X runs south. World placement
// comes from the original iron front and not the centre of the sensor.
function casing({add,bar,pin}){
  bar('back',ink,0,0,1,246,250,2);
  bar('housing',enamel,0,0,3.5,242,246,3);
  bar('well',ink,0,0,6,174,166,2);
  for(const side of [-1,1]){
    bar('rail',bronze,0,119*side,7,232,4,4);
    bar('bead',gilt,0,119*side,9.5,230,2,1);
    bar('rail',brass,117*side,0,7,4,234,4);
    bar('bead',gilt,117*side,0,9.5,2,234,1);
    // Channel walls, recess and trim. The shutters sit behind the rim.
    bar('cheek',iron,90*side,0,25.5,6,166,41);
    bar('cheek',enamel,0,86*side,25.5,186,6,41);
    bar('bead',brass,0,86*side,47,186,4,2);
    bar('bead',brass,90*side,0,47,4,166,2);
    for(let j=0;j<3;j++){
      const x=(98+6*j)*side,h=176-j*17;
      bar('reed',raised,x,0,8,4,h,6);
      bar('glint',edge,x,0,11.5,1.8,h-2,1);
    }
    for(const y of slats)
      pin('journal',bronze,[82.5*side,y,33],[87*side,y,33],2,8);
    for(const s of [-1,1]){
      const x=105*side,y=103*s;
      pin('mount',bronze,[x,y,5],[x,y,7.5],6.5);
      pin('cap',brass,[x,y,7.5],[x,y,10],4.8);
      bar('cut',ink,x,y,10.35,6,1.4,.7,0,.54*side);
      for(let j=0;j<3;j++)bar('wing',j===1?brass:raised,(47-j*4)*side,(97+5*j)*s,6.2,70-8*j,2,2.4);
    }
  }
  // A polished sensor lens sits below the intake, above the original
  // nozzle. No red or green paint: those signal repair status elsewhere.
  pin('badge',bronze,[0,102,5],[0,102,9],12,24);
  pin('badge',brass,[0,102,9],[0,102,10],10,24);
  for(const x of [-4,0,4])bar('flute',ink,x,102,10.5,1.8,12-Math.abs(x),1);
  pin('socket',steel,[0,-102,5],[0,-102,8],11,24);
  pin('sensor',ink,[0,-102,8],[0,-102,10],9,24);
  pin('lens',raised,[0,-102,10],[0,-102,11],5,16);
  pin('catchlight',edge,[-2,-100,11],[-2,-100,11.6],1.25,8);
  // Rolled throat of the outlet fitted to the smaller iron box.
  bar('shoe',bronze,0,-181,-80,106,2,88);
  bar('outlet',ink,0,-182.5,-80,98,1,78);
  for(let i=-3;i<=3;i++)bar('fin',steel,13*i,-184,-80,2,2,70);
  // The spindle starts at the bottom of the well, not at the wall.
  pin('axle',iron,[0,0,7],[0,0,10],7);
  for(const r of [73,77])add(new T.TorusGeometry(r,1,6,48).translate(0,0,8),bronze,'rib');
}

function wheel({add,pin}){
  // Swept blades with an upturned gold lip. One uninterrupted polygon
  // extruded per vane, with separate indexed faces and flat edges.
  function blade(piece,c,path,z,depth,angle){
    const g=new T.ExtrudeGeometry(new T.Shape(path.map(p=>new T.Vector2(...p))),{depth,bevelEnabled:false});
    g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i));
    add(g.translate(0,0,z).rotateZ(angle),c,piece);
  }
  for(let i=0;i<5;i++){
    const a=turn*i/5;
    blade('blade',i%2?steel:brass,[[10,-6],[34,-15],[57,-27],[66,-22],[68,-7],[65,8],[57,12],[31,7],[10,5]],11,3,a);
    blade('fold',gilt,[[32,3],[57,7],[64,3],[64,7],[57,11],[32,6]],14,1.5,a);
  }
  pin('hub',bronze,[0,0,10],[0,0,16],15,24);
  pin('boss',gilt,[0,0,16],[0,0,17.5],10,16);
  pin('nut',iron,[0,0,17.5],[0,0,18.5],5,6);
}

function shutter({bar,pin}){
  bar('vane',enamel,0,0,0,165,27,2);
  bar('crease',raised,0,11,1.75,163,4,1.5);
  bar('roll',brass,0,-12,2,165,3,2);
  bar('rim',gilt,0,-12,3.5,163,1.5,1);
  pin('curl',bronze,[-82.5,0,-1.6],[82.5,0,-1.6],1.6,8);
}

export function fan(){
  const root=new T.Group(),material=new T.MeshStandardMaterial({vertexColors:true,roughness:.48,metalness:.29});
  root.name='N32 shuttered hand dryer';
  function make(name,build){
    const mesh=form(name,material,[0,0,0],build);
    mesh.name='N32 '+name;root.add(mesh);return mesh;
  }
  const fixed=make('escutcheon',casing),rotor=make('wheel',wheel),first=make('shutter',shutter);
  const leaves=slats.map((y,i)=>{
    const m=i?first.clone():first;m.name='N32 shutter '+i;
    m.position.set(0,y/1000,.033);if(i)root.add(m);return m;
  });
  return {root,rotor,fixed,leaves,meshes:[fixed,rotor,...leaves],dispose(){
    for(const m of [fixed,rotor,first])m.geometry.dispose();material.dispose();
  }};
}

// Existing knock.N32 amplitude: 300 ms rise, 600 ms tail, 3.4 s total.
// Integrate that envelope, not a per-frame increment. Three full turns
// return the wheel to exactly the same pose at rest. The 6 s rule
// cooldown is independent; don't spin a silent fan through it.
export const motor={up:.3,down:.6,seconds:3.4,turns:3};
export function phase(age){
  const {up,down,seconds:n,turns}=motor;
  if(age===null||age<=0||age>=n*hz)return {angle:0,vent:0};
  const t=age/hz,x=Math.min(1,t/up,(n-t)/down),total=n-(up+down)/2;
  const travel=t<up?t*t/(2*up):t>n-down?total-(n-t)**2/(2*down):t-up/2;
  return {angle:-turn*turns*travel/total,vent:-open*x*x*(3-2*x)};
}
export function pose(m,age){
  const p=phase(age);m.rotor.rotation.z=p.angle;
  for(const leaf of m.leaves)leaf.rotation.x=p.vent;
  // The root uses an explicit local matrix. Refresh it on attachment,
  // after a reparent and on removal, even before the first scene pass.
  m.root.updateWorldMatrix(true,true,true);return p;
}

export function attach(m,metal,bounds){
  assert(!m.root.parent&&metal.name==='rest_metal');
  metal.updateWorldMatrix(true,false);
  const [x,y,z,,Y,Z]=bounds[0];
  const face=new T.Matrix4().makeRotationY(-Math.PI/2).setPosition(x/1000,(Y+y)/2000,(z+Z)/2000);
  m.root.matrixAutoUpdate=false;
  m.root.matrix.copy(metal.matrixWorld).invert().multiply(face);
  metal.add(m.root);pose(m,null);
}

// Listen to the actual game event once per night. No writes to the
// body, source, cooldown, room buffers or session's queue of noise.
export function fit(m,bounds,{pool,b}){
  const metal=pool.room.group.getObjectByName('rest_metal');
  const children=[...metal.children],starts=[];
  let unsubscribe,age=null;
  attach(m,metal,bounds);
  return {m,starts,get age(){return age;},
    connect(session){
      assert(!unsubscribe&&b.steps===0);
      unsubscribe=session.onStep((sounds,_events,s)=>{
        for(const a of sounds)if(a.what==='knocked'&&a.thing===unit.code){
          assert(a.kind==='auto'&&b.steps===s.night.t*hz);starts.push(b.steps);
        }
      });
    },
    rest(){},
    sync(){age=starts.length?b.steps-1-starts.at(-1):null;pose(m,age);},
    remove(){
      unsubscribe?.();m.root.removeFromParent();pose(m,null);
      assert(children.length===metal.children.length&&children.every((q,i)=>metal.children[i]===q));
    }};
}
