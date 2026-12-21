// R553. Reconstruct the worn glove on the captured free controller,
// using the game's loadHands and curl. No mesh edits or new drawing.
// node tools/lib/tree-xr-surfaces.mjs MODE DIRECTORY [MODE DIRECTORY ...]
// node tools/lib/tree-xr-surfaces.mjs --approach left|right DIRECTORY
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {register} from 'node:module';
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {XR} from '../../src/xr/numbers.js';
import {buildCreatures} from '../../src/creatures/standins.js';
import {contact,faces,controls as geometryControls} from './repair-grasp-geometry.mjs';
import {hash,sha,map,rules} from './listener-walk.mjs';
import {saved,row,controls,gesture} from './tree-xr-check.mjs';
import {examine} from './van-xr-pixels.mjs';
import {optics} from './xr-edge-read.mjs';

const eq=assert.deepEqual,rad=Math.PI/180,axis=new T.Vector3(0,1,0);
const {bar,leaf}=XR.way;
const handFacts=JSON.parse(read('data/hands.json')),hall=JSON.parse(read('data/rooms.json')).hall;
const tree=map.furn.find(m=>m.id==='trunk');
const v=a=>new T.Vector3(...a),box=new T.BoxGeometry(1,1,1);
function glb(rec){
  const bytes=read('public/'+rec.file);
  eq([bytes.length,sha(bytes)],[rec.bytes,rec.sha256]);return bytes;
}
async function models(){
  // As in dock-throw-replay, skip textures only in this geometry test.
  // Supply the production GLBs at a dummy origin. Any other fetch fails.
  register('data:text/javascript,'+encodeURIComponent('export async function load(u,c,next){return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'));
  const {loadHands,handsSet}=await import('../../src/world/hands.js');
  const base='https://fixture.invalid/',todo=new Map(['left','right'].map(k=>[base+handFacts[k].file,handFacts[k]]));
  const {fetch,ProgressEvent}=globalThis,proto=T.TextureLoader.prototype,load=proto.loadAsync;
  try{
    globalThis.fetch=async req=>{
      const fact=todo.get(req.url);assert(fact,req.url);todo.delete(req.url);
      return new Response(glb(fact));
    };
    globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o);}};
    proto.loadAsync=async()=>new T.Texture();
    handsSet({base});
    const {left}=await loadHands();eq(todo.size,0);
    const scene=(await new GLTFLoader().parseAsync(Uint8Array.from(glb(hall)).buffer,'')).scene;
    scene.updateMatrixWorld(true);
    const wood=scene.getObjectByName('hall_wood');
    eq(wood.geometry.index.count/3,4384);
    return {left,wood:triangles(wood)};
  }finally{
    globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;proto.loadAsync=load;
  }
}
function vertices(m){
  return Array.from({length:m.geometry.attributes.position.count},(_,i)=>
    m.getVertexPosition(i,new T.Vector3()).applyMatrix4(m.matrixWorld));
}
function triangles(m,pts=vertices(m)){
  return faces({points:pts.map(p=>p.toArray()),index:Array.from(m.geometry.index.array),name:m.name});
}
function part(name,position,size,yaw=0){
  const mesh=new T.Mesh(box);mesh.name=name;mesh.position.fromArray(position);
  mesh.scale.fromArray(size);mesh.rotation.y=yaw*rad;mesh.updateMatrixWorld(true);
  const fs=triangles(mesh);mesh.material.dispose();return fs;
}
// Independently test the reconstructed skeleton placement against the
// browser's readout of the end of the actual drawn index finger.
function fingertip(mesh,pts){
  const bones=mesh.skeleton.bones,n=bones.findIndex(b=>b.name==='index3');assert(n>=0);
  const {skinIndex,skinWeight}=mesh.geometry.attributes;
  const b=new T.Vector3().setFromMatrixPosition(bones[n].matrixWorld);
  const axis=b.clone().sub(new T.Vector3().setFromMatrixPosition(bones[n].parent.matrixWorld)).normalize();
  const close=[];
  for(const [i,p] of pts.entries()){
    let w=0;
    for(let j=0;j<4;j++)if(skinIndex.getComponent(i,j)===n)w+=skinWeight.getComponent(i,j);
    if(w>.9)close.push({p,t:p.clone().sub(b).dot(axis)});
  }
  const end=Math.max(...close.map(c=>c.t));
  const cap=close.filter(c=>end-c.t<.004);assert(cap.length>0);
  return cap.reduce((a,c)=>a.add(c.p),new T.Vector3()).multiplyScalar(1/cap.length);
}
function pose(left,r,hand){
  const {mesh,group,curl}=left;
  eq([r.gloves,r.drawn.drawn,r.fit.leftShown,r.light],['gloves','gloves',true,hand==='left'?'right':'left']);
  // "left" is the use role in XR, reflected for a right-handed grip.
  group.position.fromArray(r.hand);
  group.quaternion.setFromAxisAngle(axis,r.rig.yaw*rad).multiply(new T.Quaternion(...r.controls[hand].rot));
  group.scale.set(hand==='left'?1:-1,1,1);
  curl(...r.fit.curls.left);group.updateMatrixWorld(true);mesh.skeleton.update();
  const pts=vertices(mesh),finger=fingertip(mesh,pts),errorMm=1000*finger.distanceTo(v(r.drawn.end));
  assert(errorMm<.001,'index does not match the drawn glove: '+errorMm+' mm');
  const surface=triangles(mesh,pts);eq(surface.length,handFacts.left.triangles);
  return {surface,errorMm};
}
const compact=({gapMm,pairs,nearest,witness})=>({gapMm,pairs,nearest,witness});
function distances(site,r,hand){
  const {surface,errorMm}=pose(site.left,r,hand),p=r.panel;
  const cloth=part('cloth',p.at,[p.wide,leaf.tall,leaf.thick],p.turn);
  const grip=part('bar',r.bar,[bar.thick,bar.long,bar.thick]);
  const centre=v(r.hand),radius=.7;
  // Bound rather than eyeball the cut. Every omitted wood triangle
  // is farther than any minimum reported here, including the panel.
  const local=site.wood.filter(f=>f.box.distanceToPoint(centre)<=radius);
  assert(local.length>0&&local.length<site.wood.length);
  const isTrunk=p=>Math.hypot(p.x-tree.cx,p.z-tree.cy)<=tree.r+.0001&&p.y<tree.h;
  assert(local.every(f=>f.p.every(isTrunk)));
  const bark=subject=>{
    const radiusOf=Math.max(...subject.flatMap(f=>f.p.map(p=>centre.distanceTo(p))));
    const result=compact(contact(subject,local));
    assert(result.gapMm/1000+radiusOf<radius);
    return result;
  };
  return {step:r.game.steps,hand,travelMm:1000*r.cur.d,centre:r.hand,curls:r.fit.curls.left,
    triangles:surface.length,nearby:local.length,errorMm,bark:bark(surface),cloth:bark(cloth),bar:bark(grip),
    handCloth:compact(contact(surface,cloth)),handBar:compact(contact(surface,grip))};
}
export async function check(items){
  geometryControls();
  const site=await models(),result=[];
  for(const [mode,dir] of items){
    const {v,plan:p,visit}=saved(dir,mode);controls(v,p);gesture(v,p);
    const rows=v.log.slice(row(v,p,'hover').i,row(v,p,'slide').i+1);
    const poses=rows.map(r=>distances(site,r,p.hand));
    assert(poses.length>=12&&poses.every(r=>r.step>=2504&&r.step<=p.slide));
    result.push({mode,visit,poses});
  }
  return {hall:hall.sha256,glove:handFacts.left.sha256,tree,result};
}
// Conservative horizontal extent of the ideal head for every ordinary
// walk/hunt pose. This rig translates the torso only vertically, turns
// the root only in yaw, and does not scale up before a catch. Rotating
// the torso and neck cannot lengthen either offset. screen() rounds the
// drawn root to centimetres, so add half a centimetre in the z test.
function reachZ(){
  eq(sha(read('src/creatures/standins.js')),'4a66b80a21b79867a356f7d1e815d659d1df12641fcf1f03baae52f98caeacfc');
  eq(sha(read('src/game/game.js')),'21556dcbcd17546633033c56d407ae76a7a3904954caadd86cae5449e37224e3');
  const {root,body,neck,head}=buildCreatures(map,rules).rigs[2];
  assert(head.parent===neck&&neck.parent===body&&body.parent===root);
  for(const joint of [root,body,neck])eq(joint.scale.toArray(),[1,1,1]);
  eq([root.name,body.position.x,body.position.z,head.geometry.type],['listener',0,0,'SphereGeometry']);
  const radius=Math.max(...head.scale.toArray().map(Math.abs))*head.geometry.parameters.radius;
  return neck.position.length()+head.position.length()+radius+.005;
}
// Separate question from glove fit: with level eyes on the retreat, did
// a north display or its backing wall stand across the projected head?
// Use the shot's actual pixel centres and camera midpoint, not the next
// physical player position or the monster's next rules position.
export async function approach(mode,dir){
  assert(['left','right'].includes(mode));
  const {v:visit,plan,visit:sum}=saved(dir,mode);controls(visit,plan);
  const n=visit.eye,{ipd,tan}=optics(),bound=reachZ();
  eq([n,ipd],[640,.063]);
  const shots=await examine(visit,dir);
  const door=map.doors.find(d=>d.code==='D11'),display=map.furn.find(f=>f.id==='diorama_w');
  const {scene}=await new GLTFLoader().parseAsync(Uint8Array.from(glb(hall)).buffer,'');
  scene.updateMatrixWorld(true);
  const walls=['hall_wood','hall_plaster'].map(id=>scene.getObjectByName(id));
  for(const m of walls){
    assert(m.isMesh&&!m.material.transparent);m.material.side=T.FrontSide;
  }
  const rows=[];
  for(const k of ['warning','look-back','past-pier']){
    const r=row(visit,plan,k),s=visit.shots.find(q=>q.index===r.i),f=shots.find(q=>q.label===s.label);
    const h=s.frames[0].head;
    eq([h,r.game.tablet,h.pitch,h.roll,f.drawn,f.phase,f.cut,r.veil.dark,r.veil.edge],
      [r.head,false,0,0,true,'night',0,0,0]);
    assert(h.z>display.y1&&display.y0>door.y&&f.at[2]<h.z);
    assert(Math.abs(h.eyesApart-ipd)<2e-9&&Math.abs(h.yaw)<.001);
    const cast=s.head.map((ranges,e)=>{
      const a=h.yaw*rad;
      const from=new T.Vector3((e-.5)*h.eyesApart,0,0).applyAxisAngle(axis,a).add(new T.Vector3(h.x,h.y,h.z));
      const ray=new T.Raycaster(),hit={},z=[],cross=[],before=[];
      for(const [start,length] of ranges)for(let i=start;i<start+length;i++){
        const x=i%n,y=Math.floor(i/n);assert(y>=0&&y<n);
        const dir=new T.Vector3(((x+.5)*2/n-1)*tan,(1-(y+.5)*2/n)*tan,-1).normalize().applyAxisAngle(axis,a);
        assert(dir.z<0);ray.set(from,dir);
        cross.push(from.x+dir.x*(door.y-from.z)/dir.z);
        // Test only the opaque Great Hall band, not glass or corridor.
        const p=ray.intersectObjects(walls,false).find(q=>q.point.z>=door.y-.0001&&q.point.z<=display.y1+.0001);
        if(p){
          const id=p.object.name;hit[id]=(hit[id]??0)+1;z.push(p.point.z);
          if(p.point.z>f.at[2]+bound)before.push(i);
        }
      }
      const view=f.eyes[e];eq(cross.length,view.projected);assert(cross.length);
      if(k!=='past-pier'){
        assert(Math.max(...cross)<door.x-door.w/2);
        eq([before.length,view.changed],[cross.length,0],k+' eye '+e);
      }else{
        // Negative control: the rays now continue through the opening.
        assert(Math.min(...cross)>door.x-door.w/2&&Math.max(...cross)<door.x+door.w/2);
        eq(z.length,0);assert(view.changed>0&&view.inside>0);
      }
      const range=xs=>xs.length?[Math.min(...xs),Math.max(...xs)]:null;
      return {rays:cross.length,before:before.length,hit,z:range(z),cross:range(cross),
        clearBy:z.length?Math.min(...z)-f.at[2]-bound:null,changed:view.changed,inHead:view.inside};
    });
    rows.push({k,step:f.step,t:f.t,at:f.at,cast});
  }
  return {mode,visit:sum,hall:hall.sha256,bound,door:[door.x-door.w/2,door.x+door.w/2],rows};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),items=[];
  const sight=args[0]==='--approach';
  if(sight)args.shift();
  assert(args.length&&args.length%2===0);while(args.length)items.push(args.splice(0,2));
  let proof;
  if(sight){proof=[];for(const item of items)proof.push(await approach(...item));}
  else proof=await check(items);
  console.log(JSON.stringify(proof));
  console.log(sight?'Tree sightlines':'Verified tree surfaces',hash(proof));
}
