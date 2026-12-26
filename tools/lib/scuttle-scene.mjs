// R744. A non-installed H10 catch test. Use the same display cadence,
// hands, two cameras, depth rules and original replay as R738.
import assert from 'node:assert/strict';
import {register} from 'node:module';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Vector3,Box3,Matrix4,Ray,Triangle} from 'three';
import {hash,sha,map,hz,rules} from './listener-walk.mjs';
import {stage,visit,roomHash} from './riser-room.mjs';
import {route} from './riser-route.mjs';
import {play} from './riser-play.mjs';
import {test} from './riser-check.mjs';

const eq=assert.deepStrictEqual;
export const V=(...a)=>new Vector3(...a),M=()=>new Matrix4();
export const round=n=>+n.toFixed(6),xyz=v=>v.toArray().map(round);
export const parts=['body','head','jaw','ear0','ear1','front0','front1','rear0','rear1'];
export const props=['hand: left','hand: right','torch'];
const H=map.furn.find(q=>q.id==='cupboard_e');
export const {x0:west,x1:east,y0:front,y1:back,h:top}=H,mid=(west+east)/2;
eq([west,east,front,back,top,mid,hz,rules.stage.catch.clear],[48.5,49.4,12.2,12.85,2.1,48.95,60,.11]);

// Export existing private, read-only helpers under a new URL. Pin
// both modules and leave the installed sources and controls alone.
async function expose(path,digest,names){
  const u=new URL('./riser-'+path+'.mjs?scuttle',import.meta.url);
  const s=readFileSync(u,'utf8');eq(sha(s),digest);
  const load='let x;export function initialize(d){x=d}export function load(u,c,n){return u===x.url?{format:"module",shortCircuit:true,source:x.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(load),{data:{url:u.href,code:s+'\nexport {'+names+'};'}});
  return import(u.href);
}
export const tools=()=>expose('depth','8794d4f03f03e4cd26b17a7359693333958910aadad497dc4b924218a8ed9931','batches,snapshot,readEye');
export const paint=()=>expose('stills','60ff6ed145d464563b4df0f53d1caf3a31372d153179a5b8fc1282a850c8ddb8','eyePixels,together,palette');
const metal='corridor_metal';
const near=(a,b)=>Math.abs(a-b)<.00001;
const box=tri=>new Box3().setFromPoints(tri);
export const batch=(name,faces)=>({name,faces,box:box(faces.flatMap(f=>f.tri))});
function press({tri:t}){
  const flat=(axis,a)=>t.every(p=>near(p[axis],a));
  if(!t.every(p=>p.x>=west-1e-5&&p.x<=east+1e-5&&p.z>=front-1e-5&&p.z<=back+1e-5&&
    p.y>=-1e-5&&p.y<=top+1e-5))return;
  if(flat('x',west))return 'west';
  if(flat('x',east))return 'east';
  if(flat('y',top))return 'top';
  if(flat('z',back))return 'back';
  if(t.every(p=>p.z<front+.01001)){
    if(t.every(p=>p.x<=mid+1e-5))return 'left';
    if(t.every(p=>p.x>=mid-1e-5))return 'right';
    assert.fail('straddles the groove');
  }
}
export function cupboard(q){
  const found=q.world.filter(a=>a.name===metal);eq(found.length,1);
  const [shell]=found;eq([shell.g.index.count,shell.faces.length],[4398,1466]);
  const groups={west:[],east:[],back:[],top:[],left:[],right:[],other:[]};
  const id=[];
  for(const [i,f] of shell.faces.entries()){
    const k=press(f)??'other';groups[k].push(f);
    if(k!=='other')id.push([i,k]);
  }
  const {other,...set}=groups;
  eq(Object.values(set).slice(0,4).map(a=>a.length),[2,2,2,2]);
  eq(set.left.length,set.right.length);assert(set.left.length>100);
  const rest=batch(metal,other);
  return {shell,set,rest,id:hash(id)};
}
const floor=V(0,1,0);
export function swing(c,angle){
  assert(angle>=0&&angle<=Math.PI/2);
  const {set}=c;
  const move=(x,a,fs)=>{
    if(!a)return fs;
    const at=V(x,0,front),w=M().makeRotationAxis(floor,a);
    return fs.map(f=>({...f,tri:f.tri.map(p=>p.clone().sub(at).applyMatrix4(w).add(at))}));
  };
  return {...set,left:move(west,-angle,set.left),right:move(east,angle,set.right)};
}
export function trial(q,c,actor,doors){
  // The original cupboard is single-sided. Give its cavity a lining
  // using the reverse of each fixed sheet; don't render through it.
  const pieces=Object.entries(doors).map(([k,fs])=>batch(metal,['left','right'].includes(k)?fs:
    fs.concat(fs.map(f=>({...f,tri:[...f.tri].reverse()})))));
  const world=q.world.flatMap(o=>o===c.shell?[c.rest,...pieces]:[o]);
  assert(world.includes(c.rest)&&!world.includes(c.shell));
  return {...q,world,actor};
}

// Two-sided triangle intersections. Segment hits alone miss coplanar
// contacts; use face normals, all edge pairs and in-plane edge normals.
const envelopes=new WeakMap(),axis=V(),d=V(),ray=new Ray(),hit=V();
function shape(f){
  if(!envelopes.has(f)){
    const t=f.tri,edges=t.map((a,i)=>t[(i+1)%3].clone().sub(a));
    envelopes.set(f,{box:box(t),t,edges,n:V().crossVectors(edges[0],edges[1])});
  }
  return envelopes.get(f);
}
function apart(a,b,u){
  const n=u.length();if(n<1e-15)return false;
  const i=u.dot(a[0]),j=u.dot(a[1]),k=u.dot(a[2]),x=u.dot(b[0]),y=u.dot(b[1]),z=u.dot(b[2]);
  return Math.max(i,j,k)<Math.min(x,y,z)-1e-10*n||Math.max(x,y,z)<Math.min(i,j,k)-1e-10*n;
}
function cuts(a,b){
  if(!a.box.intersectsBox(b.box)||apart(a.t,b.t,a.n)||apart(a.t,b.t,b.n))return false;
  for(const e of a.edges){
    if(apart(a.t,b.t,axis.crossVectors(e,a.n)))return false;
    for(const f of b.edges)if(apart(a.t,b.t,axis.crossVectors(e,f)))return false;
  }
  for(const f of b.edges)if(apart(a.t,b.t,axis.crossVectors(f,b.n)))return false;
  return true;
}
// A second check and an actual point on both surfaces for a proper crossing.
function witness(a,b){
  for(const [s,t] of [[a,b],[b,a]])for(let j=0;j<3;j++){
    const p=s.t[j],len=d.copy(s.edges[j]).length();
    if(!len)continue;
    ray.set(p,d.normalize());
    if(ray.intersectTriangle(...t.t,false,hit)&&hit.distanceTo(p)<=len+1e-8){
      for(const f of [s,t])assert(new Triangle(...f.t).closestPointToPoint(hit,V()).distanceTo(hit)<1e-6);
      return xyz(hit);
    }
  }
  return null;
}
export function crossing(a,b){
  if(!a.box.intersectsBox(b.box))return;
  for(const [i,f] of a.faces.entries()){
    const s=shape(f);if(!s.box.intersectsBox(b.box))continue;
    for(const [j,g] of b.faces.entries()){
      const r=shape(g);
      if(cuts(s,r))return {i,j,point:witness(s,r)};
    }
  }
}
export const obstacle=set=>Object.entries(set).map(([name,faces])=>batch(name,faces));
export const bounds=o=>[xyz(o.box.min),xyz(o.box.max)];
export function points(q){
  const eyes=q.lenses.map(l=>V().setFromMatrixPosition(M().fromArray(l.view)));
  return [...eyes,eyes[0].clone().lerp(eyes[1],.5)];
}
export async function replay(observe,mode='clean'){
  const f=await stage(),{batches,snapshot,readEye}=await tools(),b=batches();
  const v=await play(f.lib,route(mode)),control=test(v);
  let c;
  const vr=await visit(f,v,ctx=>{
    const {k,age:t,rig}=ctx;
    if(mode==='clean'&&(k<16043||t!==null&&t>85))return;
    if(mode!=='clean'&&!ctx.label&&t!==0)return;
    const q=snapshot(ctx,b);
    c??=cupboard(q);
    assert(q.world.includes(c.shell));
    const original=()=>hash([q.lenses,rig.root.matrixWorld.elements,...q.actor.map(a=>a.world.elements),
      ...ctx.cameras.map(o=>o.matrixWorld.elements),...ctx.cameras.map(o=>o.projectionMatrix.elements)]);
    const before=original();
    observe(ctx,q,c,readEye);eq(original(),before);
    const after=snapshot(ctx,b);
    eq(after.lenses,q.lenses);eq(after.actor.map(a=>a.world.elements),q.actor.map(a=>a.world.elements));
  });
  eq([vr.body,vr.events,vr.seal],[control.body,control.rules,control.session]);
  return {game:hash(control),vr:hash(vr),body:vr.body,events:vr.events,cut:vr.cut,roomHash,selection:c.id};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const first={},all={};let steel;
  const result=await replay(({k,age,state},q,c)=>{
    const t=age??k-16066,gear=q.world.filter(o=>props.includes(o.name));
    if(!steel){
      steel=obstacle(c.set);
      console.log('Selection',c.id,JSON.stringify(steel.map(o=>[o.name,o.faces.length,bounds(o)])));
      const area=new Box3(V(46.2,0,10.8),V(49.6,2.35,13));
      for(const o of q.world){
        if(!o.box.intersectsBox(area)||props.includes(o.name))continue;
        const near=(o===c.shell?c.rest:o).faces.filter(f=>box(f.tri).intersectsBox(area));
        if(near.length)console.log('Room',o.name,near.length,JSON.stringify(bounds(batch(o.name,near))));
      }
    }
    if([-23,-1,0,8,17,84].includes(t))
      console.log('Pose',t,state.veil.dark,JSON.stringify([points(q).map(xyz),...gear.map(o=>[o.name,bounds(o)])]));
    for(const a of [...q.actor,...gear])for(const b of steel){
      const r=crossing(a,b);
      if(r){
        const id=a.name+'/'+b.name;
        first[id]??=[t,r];(all[id]??=[]).push(t);
      }
    }
  });
  for(const [name,a] of Object.entries(first))console.log('Contact',name,JSON.stringify(a),all[name].length,all[name].at(-1));
  console.log('Replay',hash(result),JSON.stringify(result));
}
