// R810. Ten rooms for the route east along the corridor, then north
// through Staff to Plant. Keep the sealed R796 fixture unchanged.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import * as T from 'three';
import {ownThings} from '../src/game/own.js';
import {base} from './lib/crosshand-game.mjs';
import {stage} from './lib/tambour-visit.mjs';
import {map,rules,hash,sha} from './lib/listener-walk.mjs';
const eq=assert.deepStrictEqual,json=k=>JSON.parse(read('data/'+k+'.json'));
export const seal='46d87bb238b9762867555b167b6ecca3edc63dc676bd68017993f847bb323adc';
export async function fixtures(){
  const f=await stage(),api=Object.assign({},...await Promise.all(['props','copies','rooms','hands']
    .map(k=>import('../src/world/'+k+'.js'))));
  const hands=await api.loadHands(),table=json('rooms');
  assert(hands.left.mesh.isSkinnedMesh&&hands.right.mesh.isSkinnedMesh);
  const ids=['office','lobby','hall','corridor','workshop','rest','armour','sculpture','staff','plant'];
  const rooms=Object.fromEntries(ids.map(k=>[k,table[k]]));
  const items=Object.fromEntries(Object.entries(json('props')).filter(([k,p])=>
    k==='torch'||p.place.some(v=>ids.includes(v.room))));
  const list=[...Object.values(rooms),...Object.values(items)];
  const assets=list.map(p=>[p.file,p.sha256]),files=new Map(list.map(p=>[base+p.file,p]));
  eq([files.size,assets.length,hash(assets)],[42,42,seal]);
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
    eq([files.size,props.standIns,room.ids.slice().sort()],[0,[],ids.slice().sort()]);
    const own=ownThings(rooms,room.ids,map,rules.stage.switchAt);
    eq([own.waiting,own.refused],[[],[]]);
    const name='breaker_lever@J1',lever=api.propBody(name);
    eq(own.by.get('J1').move.map(m=>m.name),[name]);assert(lever.parent===props.group);
    return {stock:{...f,pool:{api,room,props,hands,own,assets,lever}}};
  }finally{
    globalThis.fetch=fetch;proto.loadAsync=old;
    if(ProgressEvent===undefined)delete globalThis.ProgressEvent;else globalThis.ProgressEvent=ProgressEvent;
  }
}
