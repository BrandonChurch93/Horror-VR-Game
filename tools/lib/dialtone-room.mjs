// R796. Load the same seven rooms as warder-room and the Sculpture
// court in a single pass. Register all three jobs with the actual props.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {register} from 'node:module';
import * as T from 'three';
import {ownThings} from '../../src/game/own.js';
import {map,rules,sha,hash} from './listener-walk.mjs';
import {base} from './crosshand-game.mjs';
import {stage} from './tambour-visit.mjs';
import {variant} from './torchpass-game.mjs';
import {keys} from './sally-input.mjs';

const eq=assert.deepStrictEqual,json=f=>JSON.parse(read('data/'+f+'.json'));
export const seal='ccc42fcec007dc3e354d868ab1a4567a43404b8c0d6f69a0b876ce1fb6af61d1';
async function load(){
  const api=Object.assign({},...await Promise.all(['world/props','world/copies','world/rooms','world/hands']
    .map(p=>import('../../src/'+p+'.js'))));
  const hands=await api.loadHands();
  assert(hands.left.mesh.isSkinnedMesh&&hands.right.mesh.isSkinnedMesh);
  const {office,lobby,hall,corridor,workshop,rest,armour,sculpture}=json('rooms');
  const rooms={office,lobby,hall,corridor,workshop,rest,armour,sculpture};
  const items=Object.fromEntries(Object.entries(json('props'))
    .filter(([k,p])=>k==='torch'||p.place.some(v=>Object.hasOwn(rooms,v.room))));
  const assets=[...Object.values(rooms),...Object.values(items)].map(p=>[p.file,p.sha256]);
  const files=new Map([...Object.values(rooms),...Object.values(items)].map(p=>[base+p.file,p]));
  eq([files.size,assets.length,hash(assets)],[38,38,seal]);
  assert(files.delete(base+items.torch.file)); // Placement stays in the manifest; the lamp is built in memory.
  const {fetch,ProgressEvent}=globalThis,proto=T.TextureLoader.prototype,old=proto.loadAsync;
  try{
    globalThis.fetch=async req=>{
      const p=files.get(req.url);assert(p&&files.delete(req.url),req.url);
      const b=read('public/'+p.file);eq([b.length,sha(b)],[p.bytes,p.sha256]);return new Response(b);
    };
    globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o);}};
    proto.loadAsync=async()=>new T.Texture();
    const room=await api.loadRooms(rooms,base,{plain:true,baked:false}),props=await api.loadProps(items,base);
    eq([files.size,props.standIns,room.ids.slice().sort()],[0,[],Object.keys(rooms).sort()]);
    const own=ownThings(rooms,room.ids,map,rules.stage.switchAt);
    eq([own.waiting,own.refused],[[],[]]);
    eq(own.by.get('J3').move.map(m=>m.name),['climate_reset@J3','climate_dial@J3']);
    eq(own.by.get('J6').move.map(m=>m.name),keys.map(k=>k+'@J6'));
    eq(own.by.get('J11').move.map(m=>m.name),['recorder_restart@J11']);
    for(const k of [...keys.map(k=>k+'@J6'),'recorder_restart@J11','recorder_lamp@J11'])assert(api.propBody(k));
    return {api,room,props,hands,own,assets};
  }finally{globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;proto.loadAsync=old;}
}
export async function fixtures(switching=false){
  const f=await stage(),pool=await load(),stock={...f,pool};
  if(!switching)return {stock};
  // The hand-switch trial stays isolated from the installed source.
  const {source,urls}=variant(),data=Object.fromEntries(Object.keys(urls).map(k=>[urls[k],source[k]]));
  const loader='let m;export function initialize(x){m=x}export function load(u,c,n){'+
    'return Object.hasOwn(m,u)?{format:"module",shortCircuit:true,source:m[u]}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(loader),{data});
  const {installXR}=await import(urls.index);
  assert(installXR!==f.lib.installXR);eq((await import('../../src/xr/index.js')).installXR,f.lib.installXR);
  return {stock,trial:{...stock,lib:{...f.lib,installXR}}};
}
