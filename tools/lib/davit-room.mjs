// R717. Negative tests, NOT extra nights. Change the head pose in
// the XR transform only, at fixed simulation ages following contact.
// Check both the real van triangles and the actual near-plane rectangle.
// node tools/lib/davit-room.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3,Euler,Box3} from 'three';
import {map,rules,hash,hz} from './listener-walk.mjs';
import {round} from './creature-geometry.mjs';
import {motion,geometry} from './quay-arc.mjs';
import {dock} from './amber-eyes.mjs';
import {pair} from './quay-run.mjs';
import {hit} from './outrigger-room.mjs';
import {mouth} from './davit-contact.mjs';
import {distances} from './parallax-depth.mjs';
import {bend,joined} from './davit-arc.mjs';
import {vanShade} from './quay-source.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,C=rules.stage.catch,van=map.furn.find(x=>x.id==='van');
const V=()=>new Vector3(),M=()=>new Matrix4();
const frame=(pitch,yaw,at)=>M().makeRotationFromEuler(new Euler(pitch,yaw,0,'YXZ')).setPosition(...at);
const rotate=(a,b,k)=>a+k*Math.atan2(Math.sin(b-a),Math.cos(b-a));
const radians=d=>d*Math.PI/180;

const record=f=>({...f,box:new Box3().setFromPoints(f.tri)});
function clip(eye,near,side){
  // This emulator has a symmetric 90 degree projection. Verify it
  // against the captured lenses instead of assuming another Quest FOV.
  const vertices=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([x,y])=>
    new Vector3(x*near,y*near,-near).applyMatrix4(eye));
  return [[0,1,2],[0,2,3]].map(t=>record({tri:t.map(i=>vertices[i]),name:side}));
}
export const inputs=[
  ['fixed'],...[-45,-25,-10,10,25,45].map(d=>['yaw '+d,d]),
  ...[-30,-15,-5,5,15,30,45].map(d=>['pitch '+d,0,d]),
  ...[.01,.02,.04,.06,.08,.1,.15,.2].map(d=>['forward '+d,0,0,0,0,-d]),
  ['back',0,0,0,0,.1],['dip',0,0,0,-.1,0],
  ['left',0,0,-.1],['right',0,0,.1],
  ['turn and dip',25,-15,0,-.05,-.05],['turn and lean',-25,15,.05,0,-.05]
];
function trial(a,saved,trace,surfaces,near,half,proj,[name,dyaw=0,dpitch=0,dx=0,dy=0,dz=0],inspect){
  const rows=[],from=trace.shownFrom;
  const face=Math.atan2(trace.flat[0]-from[0],trace.flat[2]-from[1]);
  const shift=new Vector3(dx,dy,dz),target=V().fromArray(trace.target).add(shift).toArray();
  const look=trace.yaw+radians(dyaw),tilt=trace.pitch+radians(dpitch);
  for(const q of saved){
    if(!q.k)continue; // first packet retained as captured, not re-aimed
    const t=Math.min(1,q.k/hz/C.turn),yaw=rotate(face,look,t),pitch=tilt*t;
    a.at(q.pose);
    const r=a.r.root;
    const old=frame(q.pitch,q.yaw,trace.target),next=frame(pitch,yaw,target);
    // Undo only the XR drawing transform and apply the hypothetical one.
    // Neither game.lunge nor any rule step is run with the perturbed eyes.
    if(name!=='fixed'){
      r.updateMatrix();
      next.multiply(old.invert()).multiply(r.matrix).decompose(r.position,r.quaternion,V());
      r.updateWorldMatrix(true,true);
    }else assert(next.elements.every((n,j)=>Math.abs(n-old.elements[j])<1e-12));
    const mid=V().fromArray(q.mid).add(shift),head=frame(tilt,look,mid.toArray());
    const eyes=[-half,half].map(d=>head.clone().multiply(M().makeTranslation(d,0,0)));
    const views=eyes.map(m=>({transform:{position:V().setFromMatrixPosition(m)}}));
    const shade=vanShade(van,{views},{x:0,y:0,z:0,yaw:0},XR);
    const restore=bend(a,{...q,yaw,pitch},{...trace,target});
    const {list,low,nearest}=geometry(a,mid,eyes.map(m=>({view:m.elements})));
    joined(a);
    const crossed=mouth(list);
    const lenses=eyes.flatMap((m,j)=>clip(m,near,j?'right':'left'));
    const hits={},clear=nearest.map(p=>[round(p.distance),p.part]);
    let sill=Infinity,floor=Infinity;
    for(const f of list){
      const z=Math.min(...f.tri.map(p=>p.z))-van.y1,y=Math.min(...f.tri.map(p=>p.y));
      sill=Math.min(sill,z);floor=Math.min(floor,y);
      if(z<0||y<0){
        const h=hit(f,surfaces);if(h)hits[h[1]]??=h;
      }
      if(nearest[1].distance<=Math.sqrt(3)*near||nearest[2].distance<=Math.sqrt(3)*near){
        const h=hit(f,lenses);if(h)hits[h[1]]??=h;
      }
    }
    // A positive sill bound on the actor AND on both eyes separates
    // the van from every viewing segment. Additionally rasterize the
    // moving rig at reduced resolution to catch a hidden mouth or lamp.
    const projected=eyes.map(m=>{
      const f=distances({view:m.elements,proj},list,null,96),layers=['head','maw','jaw','bulb','stalk','upper neck'];
      const counts=new Uint32Array(f.names.length);
      for(let i=0;i<f.owner.length;i++)counts[f.owner[i]]++;
      return layers.map(k=>counts[f.names.indexOf(k)]??0);
    });
    const guards=views.map(v=>round(v.transform.position.z-van.y1));
    if(inspect)inspect({name,k:q.k,eyes,proj,list,projected,near});
    rows.push({k:q.k,clear,crossed,projected,guards,shade:round(shade),floor:round(floor),sill:round(sill),bulb:round(low),
      below:nearest[0].distance<C.clear,hits});
    restore();
  }
  eq(rows.length,84);
  const first={},tallies={};
  for(const row of rows)for(const [part,witness] of Object.entries(row.hits)){
    first[part]??=[row.k,...witness];tallies[part]=(tallies[part]??0)+1;
  }
  const minima=[0,1,2].map(j=>rows.map(q=>[...q.clear[j],q.k]).sort((x,y)=>x[0]-y[0])[0]);
  const bad=rows.filter(x=>x.below);
  const cross=rows.filter(q=>Object.keys(q.crossed).length);
  const display=[0,1].map(i=>['head','maw','jaw','bulb'].map((part,j)=>{
    const on=rows.filter(q=>q.projected[i][j]>0).map(q=>q.k);
    return [part,on[0]??null,on.at(-1)??null,on.length,Math.min(...rows.slice(-60).map(q=>q.projected[i][j]))];
  }));
  const result={name,crossings:cross.length,firstCross:cross[0]??null,display,
    guard:Math.min(...rows.flatMap(x=>x.guards)),delta:[dyaw,dpitch,dx,dy,dz],count:rows.length,minima,
    shade:Math.max(...rows.map(x=>x.shade)),floor:Math.min(...rows.map(x=>x.floor)),
    sill:Math.min(...rows.map(x=>x.sill)),bulb:Math.min(...rows.map(x=>x.bulb)),
    below:bad.length,firstBelow:bad[0]?.k??null,first,tallies,digest:hash(rows)};
  return result;
}
export async function room(verbose=false,inspect=null){
  const {after}=await pair(process.env.QUAY??'out/work/quay562');
  const {s}=after.result.light.observations.find(o=>o.s.step===3466&&o.s.age===1);
  const [l,r]=s.draw.eyes;eq(l.proj,r.proj);
  const p=l.proj;eq([p[0],p[5],p[8],p[9],p[11]],[1,1,0,0,-1]);
  const near=p[14]/(p[10]-1);
  const half=V().fromArray(l.view,12).distanceTo(V().fromArray(r.view,12))/2;
  const {a,saved,trace}=await motion(),{faces,digest}=await dock();
  const surfaces=faces.filter(f=>['van','dock_floor'].includes(f.name)).map(record);
  const rows=inputs.map(input=>{
    const result=trial(a,saved,trace,surfaces,near,half,p,input,inspect);
    if(verbose)console.log('Pose',JSON.stringify(result));
    return result;
  });
  eq(new Set(rows.map(r=>r.name)).size,inputs.length);
  const names=fn=>rows.filter(fn).map(r=>r.name);
  const summary={near:round(near),ipd:round(half*2),cases:rows.length,poses:rows.reduce((n,r)=>n+r.count,0),
    digest,van:names(r=>r.first.van),floor:names(r=>r.first.dock_floor),plane:names(r=>r.first.left||r.first.right),
    clearance:names(r=>r.below),self:names(r=>r.crossings),
    obscured:names(r=>r.display.some(eye=>eye.some(group=>!group[4]))),
    separation:names(r=>Math.min(r.sill,r.floor,r.bulb,r.guard)<=0),
    min:['floor','sill','bulb','guard'].map(k=>Math.min(...rows.map(r=>r[k]))),
    nearest:[0,1,2].map(j=>Math.min(...rows.map(r=>r.minima[j][0]))),shade:names(r=>r.shade),trace:hash(rows)};
  return {summary,rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {summary}=await room(true);console.log('Room',hash(summary),JSON.stringify(summary));
  eq([summary.cases,summary.poses],[28,2352]);
  for(const key of ['van','floor','plane','clearance','self','separation','shade','obscured'])eq(summary[key],[],key);
}
