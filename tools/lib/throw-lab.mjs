// Lead 944. Read the checked-out game, including the actual copy meshes and
// the corridor's cart. No edits to the input source, body, rules or renderer.
import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {Box3,MeshStandardMaterial,Matrix4} from 'three';
import {lab,plan,foot} from './noise-route.mjs';
import {near,distance} from './xr-shelter-stick.mjs';
import {sha,digest} from './locker-night.mjs';
import {codes,choose,add} from './throw-line.mjs';

const eq=assert.deepEqual;
const active=['shatter','shatter_broken','clatter','clang'];
async function kind(id,record,bytes){
  const file=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
  const parts=[],box=new Box3();
  file.scene.traverse(t=>{
    if(!t.isMesh)return;
    t.updateWorldMatrix(true,false);
    const [,piece,surface]=t.name.split('__');
    const geo=t.geometry.clone().applyMatrix4(t.matrixWorld);geo.computeBoundingBox();
    assert(piece&&surface&&geo.index);box.union(geo.boundingBox);
    const uv=geo.getAttribute('uv');for(let j=0;j<uv.count;j++)uv.setY(j,1-uv.getY(j));
    parts.push({piece,surface,geo});
  });
  assert(parts.length);
  [...box.min.toArray(),...box.max.toArray()].forEach((v,i)=>near(v,record.box.flat()[i],.00006));
  return {id,record,parts};
}
export async function setup(dir,release=null){
  const m=await lab(dir,release),{site}=m.pkg,{hand}=m.data.rules;
  const props=JSON.parse(site.read('data/props.json')),room=JSON.parse(site.read('data/rooms.json')).corridor;
  const targets=m.cases.filter(f=>f.how==='throw');eq(targets.map(f=>f.code),codes);
  const routes=new Map(targets.map(f=>[f.code,plan(m,f)]));
  const files=['numbers','way','hands','input','body','fix','hide'].map(n=>'src/xr/'+n+'.js')
    .concat('src/world/copies.js','src/game/things.js','src/world/rooms.js');
  const sources=Object.fromEntries([...files,'src/xr/index.js','src/game/input.js','src/game/game.js',
    'src/game/body.js','src/game/session.js','src/audio/bank.js','src/audio/table.js','src/audio/cues/world.js',
    'tools/xrtest.mjs','src/sim/night.js','config/rules.json','data/map.json','data/rooms.json','data/props.json'].map(f=>[f,sha(site.read(f))]));
  const bytes=k=>{
    const b=site.read('public/'+k);eq(b,site.read('dist/'+k));sources['public/'+k]=sha(b);return b;
  };
  if(release?.solid){
    const triangles=release.solid.file.endsWith('.bin');
    const source=triangles?'data/solid.bin':'data/solid.u8',b=site.read(source);
    eq(sha(b),release.solid.sha);
    eq(m.pkg.files.get(release.solid.file).b,b);
    sources[source]=sha(b);
    const header=site.read('data/solid.json'),head=JSON.parse(header);
    eq([head.sha256,head.bytes],[sha(b),b.length]);
    sources['data/solid.json']=sha(header);
    sources['src/game/solid.js']=sha(site.read('src/game/solid.js'));
    if(triangles){
      eq(m.data.solid.head,head);eq(m.data.solid.bytes,new Uint8Array(b));
      eq(Object.keys(head.things).sort(),[...codes].sort());
    }else{
      eq(b.length,2*m.data.nav.NX*m.data.nav.NY);
      m.data.solid={head,cols:new Uint8Array(b)};
    }
  }
  const server=await createServer({root:site.root,configFile:false,appType:'custom',publicDir:false,
    server:{middlewareMode:true,watch:null,hmr:false},optimizeDeps:{noDiscovery:true}});
  try{
    const words=await site.load('src/game/input.js'),{makeBank}=await site.load('src/audio/bank.js');
    const {PLAY}=await site.load('src/audio/table.js'),bank=makeBank();
    for(const code of codes)assert(bank.has('land.'+code));
    const [{XR},{makeWay},{makeHands},{makeInput,makeSource},{makeBody:makeRig},{makeFix},{makeHide},
      {makeCopies,copyAt},{buildThings},{loadRooms,shapes}]=await Promise.all(files.map(p=>server.ssrLoadModule('/'+p)));
    const initial=XR.hands.light;
    eq([m.hz,m.period,hand.gravity,hand.throw,hand.throwMax,initial,XR.swing.over,XR.swing.gain,XR.turn.mode],
       [60,15,9.81,9,14,'right',.06,1,'smooth']);
    // Geometry only. The two-eye checks use the real page, its own materials
    // and its own light. Node 20 needs a ProgressEvent for FileLoader.
    const kinds=await Promise.all(active.map(id=>kind(id,props[id],bytes(props[id].file))));
    const copies=await makeCopies(kinds,{surface:()=>new MeshStandardMaterial()});
    const shim=!globalThis.ProgressEvent;
    if(shim)globalThis.ProgressEvent=class extends Event{};
    try{
      const file='data:model/gltf-binary;base64,'+bytes(room.file).toString('base64');
      await loadRooms({corridor:{...room,file}},'',{plain:true,baked:false});
    }finally{if(shim)delete globalThis.ProgressEvent;}
    assert(shapes().some(t=>t.room==='corridor'&&t.shape==='cart'&&t.shown));
    const api={XR,makeWay,makeHands,makeInput,makeSource,makeRig,makeFix,makeHide,
      copyAt,buildThings,shapes,words,PLAY,bank};
    const inventory=targets.map(f=>{
      const height=f.code==='N12'?m.body.makers[f.i].tall:props[f.kind].box[1][1];
      const a=routes.get(f.code),paths={};
      for(const method of ['xr','mouse'])for(const kind of ['open','wall',...method==='xr'?['drop']:[]]){
        const k=method+'-'+kind;paths[k]=choose(m,a.p,height,method,kind);
      }
      const item={...f,height,model:f.code==='N12'?'box':f.kind,paths};
      routes.set(f.code,{...a,item});return item;
    });
    return {m,api,props,copies,routes,identity:{...m.pin,sources,inventory:digest(inventory)},
      close:async()=>{XR.hands.light=initial;await server.close();site.clean();}};
  }catch(e){await server.close();throw e;}
}

// Check what was drawn and where, not just the body flag. The hidden copy
// has zero scale. The held mesh is an empty carrier except for the cart box.
export function inspect(lab,r,s,things){
  const {api:{copyAt,shapes},props,copies}=lab,{i,code,kind,height}=r.item;
  const b=s.body.state,o=s.body.makers[i],cart=code==='N12',hand=things.hand(),held=b.holding===i;
  const point=o.moved?foot(o):[o.x,things.on(i).stands,o.z];
  const mat=new Matrix4(),pos=t=>[t.elements[12],t.elements[13],t.elements[14]];
  const centre=add(point,[0,height/2,0]),carrier=things.group.getObjectByName('held thing');
  const at=(mesh,k,p)=>{
    mesh.getMatrixAt(k,mat);const on=Math.abs(mat.determinant())>1e-10;
    eq(on,!!p,code+' '+mesh.name+' instance '+k);
    if(on){assert(mesh.visible);near(distance(pos(mat),p),0,.000006);}
  };
  near(o.tall,height);eq(things.as(i),cart?'shape':'copy');
  eq(things.drawn(i),o.broken?'broken':held?'in the hand':o.moved?'where it landed':'standing');
  eq([!!hand,carrier.visible],[held,held]);
  if(held){
    eq(hand.carries,cart?null:code);near(distance(hand.at,centre),0);
    at(carrier,0,cart?[0,0,0]:null);
  }
  at(things.boxes.makers,i,cart&&!held?centre:null);
  const copy=(id,key,on)=>{
    const c=copyAt(key),k=props[id].place.findIndex(v=>v.code===key);
    eq([c.kind,c.shown],[id,on]);assert(k>=0);
    if(on)near(distance(c.at,point),0);
    const meshes=copies.children.filter(q=>q.userData.prop===id);assert(meshes.length);
    for(const mesh of meshes)at(mesh,k,on?point:null);
  };
  copy(kind,code,!cart&&!o.broken);
  if(kind==='shatter')copy('shatter_broken',code+'/broken',o.broken);
  if(cart)assert(shapes().some(v=>v.room==='corridor'&&v.shape==='cart'&&v.shown));
  return {point,drawn:things.drawn(i),model:o.broken?'shatter_broken':r.item.model,hand};
}

export function observe(lab,s,r){
  const {api:{PLAY,bank}}=lab,events=[],voices=[],calls=[],f=r.f,b=s.body.state;
  s.onStep((sounds,told)=>{
    const step=b.steps+1,t=s.night.t,objects=sounds.filter(q=>q.thing||q.what==='lure');
    const land=told.filter(q=>q.type==='thrown'),loud=s.night.sounds.filter(q=>q.what==='thrown');
    calls.push([step,t,b.x,b.z,sounds.filter(q=>q.what==='steps')]);
    if(!objects.length){eq(land,[]);eq(loud,[]);return;}
    eq(objects.map(q=>[q.what,q.thing]),[['landed',f.code]]);
    eq(land.map(q=>q.what),[f.code]);eq(loud.map(q=>q.r),[f.radius]);
    const e=objects[0],at={x:e.x,z:e.z};
    eq([land[0].x,land[0].y],[e.x,e.z]);eq([e.kind,e.name],[f.kind,f.what]);
    const c={when:t,e:{has:k=>bank.has(k),shot:(key,info)=>voices.push({step,key,...info})}};
    PLAY[e.what](c,e);eq(voices.at(-1),{step,key:'land.'+f.code,at,when:t,level:1});
    events.push({step,t,object:e,rule:land[0],loud:loud[0]});
  });
  return {events,voices,calls};
}
