// R678: no recorded active J7 frame has a tablet up. In a separate
// geometry check, pose the actual holder and tablet on the same left grip.
// Cast each letter centre through each recorded eye. Never drive the game.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {execFileSync as exec} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import * as THREE from 'three';
import {readInk,crop} from './valve-glance-pixels.mjs';
import {hash} from './listener-walk.mjs';
import {points} from './vitrine-live.mjs';
import {open} from './vitrine-run.mjs';
import {game} from './vitrine-id.mjs';
import {game as previous} from './casket-id.mjs';
import {fixture} from './vitrine-source.mjs';

const eq=assert.deepStrictEqual,radians=Math.PI/180;
const src=p=>read('src/'+p+'.js','utf8');
const section=(s,a,b)=>{
  const i=s.indexOf(a),j=s.indexOf(b,i);assert(i>=0&&j>i,a);return s.slice(i,j);
};
const tablet=src('game/tablet'),hands=src('xr/hands');
const rules=JSON.parse(read('config/rules.json'));
// Use the actual constructors and positioning code, including the per-eye
// fit and off-axis correction. Hand space is the floor; eye space is world.
const place=new Function('THREE','XR','rules','rig','head','L','up',[
  'const group=(()=>{'+section(tablet,'const feed = rules.stage.feed','// The picture keeps')+'return group;})();',
  'const game={tablet:{group}},s={floor:null},inSheets=false;',
  section(hands,'const holder = new THREE.Group()', '// The box each hand'),
  'const want=holder;holder.add(group);',
  section(hands,'if (want === holder && head)', '// a thing held: the game'),
  section(tablet,'group.visible = up > 0;', 'if (!on)'),
  'rig.updateMatrixWorld(true);return game;'
].join('\n'));
const page={createElement:()=>({getContext:()=>({measureText:s=>({width:11*s.length}),
  clearRect(){},strokeText(){},fillText(){}})})};
async function code(rev,test=rev===game?fixture():{}){
  const file=s=>test[s]??exec('git',['show',(rev===game?previous:rev)+':src/'+s+'.js'],{encoding:'utf8'});
  const words=file('xr/words'),index=file('xr/index');
  eq(file('game/tablet'),tablet);eq(file('xr/hands'),hands);
  const options=(await import('data:text/javascript;base64,'+Buffer.from(file('xr/numbers')).toString('base64'))).XR;
  const make=new Function('THREE','XR','document',words.slice(words.indexOf('const PX'))
    .replace('export function makeWords','function makeWords')+'\nreturn makeWords;');
  const dock=new Function('THREE','XR','G','session','renderer',
    section(index,'const _dk = new THREE.Vector3()', '// Is the whole tablet')+'return tabletDock();');
  return {options,make:make(THREE,options,page),dock};
}
const mat=a=>new THREE.Matrix4().fromArray(a);
export {code,tabletAt,hits,pose,mat};
const unit=new THREE.Matrix4();
function tabletAt(r,eyes,up,{dock,options}){
  const rig=new THREE.Group(),a=r.rig;
  rig.position.set(a.x,a.y,a.z);rig.rotation.y=a.yaw*radians;
  const [x,y,z,...rot]=r.controls.head;
  const game=place(THREE,options,rules,rig,{x,y,z,q:new THREE.Quaternion(...rot)},{grip:r.raw},up);
  const point=rig.localToWorld(new THREE.Vector3(...r.raw));
  assert(point.distanceTo(new THREE.Vector3(...r.hand))<1e-5);
  const cameras=eyes.map(q=>({matrix:mat(q.view),projectionMatrix:mat(q.proj)}));
  const d=dock(THREE,options,game,{rig:{matrixWorld:unit}},{xr:{getCamera:()=>({cameras})}});
  if(!up){eq(d,null);return null;}
  eq([d.slab.length,d.moving.length],[8,8]);
  const slab=game.tablet.group.children[0],{width,height,depth}=slab.geometry.parameters;
  // Include the foreground picture and tiles, not just the backing box.
  const box=new THREE.Box3(new THREE.Vector3(-width/2,-height/2,-depth/2),
    new THREE.Vector3(width/2,height/2,depth/2+.01));
  return {d,box,toLocal:slab.matrixWorld.clone().invert()};
}
// Test even intersections further along the ray: the material always
// draws last, regardless of depth or the apparent order of the two.
function hits(eye,board,data,t){
  const origin=new THREE.Vector3().setFromMatrixPosition(mat(eye.view)).applyMatrix4(t.toLocal);
  const ray=new THREE.Ray(origin,new THREE.Vector3()),p=new THREE.Vector3(),out=new THREE.Vector3();
  const m=t.toLocal.clone().multiply(mat(board.world));
  let count=0;
  for(const {pts} of data.rows)for(const [x,y] of pts){
    p.set(((x+.5)/data.w-.5)*board.size[0],(.5-(y+.5)/data.h)*board.size[1],0).applyMatrix4(m);
    ray.direction.subVectors(p,origin).normalize();
    if(ray.intersectBox(t.box,out))count++;
  }
  return count;
}
// The undocked ordinary position is still kept underneath the case
// anchor. Seed it from the unmodified control, not from a moved picture.
function pose(r,s,t,{make,options}){
  const {board:b,eyes}=s.draw,w=make({scene:new THREE.Scene()});
  const args={screen:null,head:[r.game.x,r.head.y,r.game.z],yaw:r.game.yaw*radians,pitch:r.game.pitch*radians,
    prompt:{lines:[{text:r.prompt}]},about:'J7',at:null};
  const a=w.boards.small;
  w.frame(args);mat(b.world).decompose(a.mesh.position,a.mesh.quaternion,a.mesh.scale);
  a.yaw=r.board.yaw;
  const far=options.words.prompt.far;
  a.at=[r.board.x+Math.sin(a.yaw)*far,r.board.z+Math.cos(a.yaw)*far];
  // Raise from the active position. Arm only if the production code
  // accepts the held shelf. A visible slab always has priority over it.
  const initial={head:t.d.head,whole:t.d.whole};
  w.frame({...args,caseView:initial});
  const before=w.where().prompt;
  w.dockAt(t.d);w.frame(args);a.mesh.updateMatrixWorld();
  eq(eyes.length,2);
  const board={world:a.mesh.matrixWorld.toArray(),size:b.size,docked:!!a.docked};
  w.dockAt(null);w.frame({...args,caseView:initial});eq(w.where().prompt,before);
  w.frame(args);a.mesh.updateMatrixWorld();
  assert(a.mesh.matrixWorld.toArray().every((u,i)=>Math.abs(u-b.world[i])<1e-6),'restore ordinary '+s.step);
  return board;
}
export async function probe(id){
  const old=open('old'),current=id==='old'?old:open(id);
  eq(old.record.summary.game,previous);eq(current.record.summary.game,id==='old'?previous:game);
  const codes=await Promise.all([previous,game].map(rev=>code(rev)));
  const rows=[],bad=[];
  for(const [m,marks] of Object.entries(points)){
    const v=old.visits[m],u=current.visits[m];
    for(const k of marks){
      const s=v.shots.find(f=>f.step===k),other=u.shots.find(f=>f.step===k);
      const r=v.log[s.index],q=u.log[other.index],ink=await readInk(s);
      eq([s.draw.eyes,s.letters,r.raw,r.rig,r.hand,r.game,r.controls],[other.draw.eyes,other.letters,q.raw,q.rig,q.hand,q.game,q.controls]);
      eq([r.tablet,s.draw.drawn,r.game.focus],[false,false,{kind:'job',i:6}]);assert(ink.light>0);
      for(const c of codes)tabletAt(r,s.draw.eyes,0,c);
      for(const up of [.25,.5,.75,1]){
        const tests=codes.map(c=>{
          const t=tabletAt(r,s.draw.eyes,up,c),b=pose(r,s,t,c);
          const counts=s.draw.eyes.map(e=>[hits(e,b,ink,t),crop({...s.draw,board:b},e,640,ink).out]);
          return {b,counts,slab:t.d.slab,moving:t.d.moving,head:t.d.head};
        });
        eq(tests[0],tests[1],m+' '+k+' up '+up);
        const {b,counts}=tests[1];
        if(counts.flat().some(Boolean))bad.push([m,k,up,b.docked,counts]);
        rows.push([m,k,up,b.docked,counts,hash(tests[1]),ink.light]);
      }
    }
  }
  eq(rows.length,44);
  console.log('Tablet geometry',id,rows.length,rows.filter(q=>q[3]).length,bad.length,hash(rows),JSON.stringify(bad));
  console.log('Tested letter centres',2*rows.reduce((s,r)=>s+r[6],0));
  eq(bad,[]);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [arg,...rest]=process.argv.slice(2);eq(rest,[]);assert(['fresh','old'].includes(arg));await probe(arg);
}
