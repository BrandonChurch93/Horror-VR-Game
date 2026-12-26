// R710: texture-free geometry fixture. Use one registry per Node process.
// Real GLB loading, material batches and instance writes. Not a render.
import ok from 'node:assert/strict';
import {execFileSync as exec} from 'node:child_process';
import {register} from 'node:module';
import {readFileSync as read} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {TextureLoader,Texture} from 'three';
import {ownThings} from '../../src/game/own.js';
import {map} from './listener-walk.mjs';
import {digest,models,registry,parent} from './vessel-check.mjs';
const eq=ok.deepStrictEqual;
const old=()=>JSON.parse(exec('git',['show',parent+':data/props.json']));
const names=['shatter','shatter_broken','mugs','mugs_broken','case_door','case_key'];
const json=pathToFileURL(resolve('data/props.json')).href;
export async function fixture(root,revised){
  const index=revised?registry(root):old();
  const ids=revised?[...names,...models]:names;
  const subset=Object.fromEntries(ids.map(id=>[id,index[id]]));
  const rooms=JSON.parse(read('data/rooms.json'));
  // JSON is bundled by Vite in the browser. Point that same import at the
  // chosen input in this standalone, one-registry-per-process test.
  register('data:text/javascript,'+encodeURIComponent(
    'let path,src; export function initialize(o){path=o.path;src=o.src;}'+
    'export async function load(u,c,next){if(u===path)return {shortCircuit:true,format:"module",source:src};'+
    'return next(u,u.endsWith(".json")?{...c,importAttributes:{type:"json"}}:c)}'),
    {data:{path:json,src:'export default '+JSON.stringify(index)+';'}});
  const api=Object.assign({},...await Promise.all(['world/props','world/copies','game/things','xr/fix','xr/way','xr/hide','xr/hands']
    .map(k=>import('../../src/'+k+'.js'))));
  const base='https://fixture.invalid/',todo=new Map(ids.map(id=>[base+index[id].file,id]));
  const proto=TextureLoader.prototype,load=proto.loadAsync,{fetch,ProgressEvent}=globalThis;
  let props;
  try{
    proto.loadAsync=async()=>new Texture();
    globalThis.ProgressEvent??=class{constructor(type,o){Object.assign(this,o);}};
    globalThis.fetch=async req=>{
      const id=todo.get(req.url);ok(id,req.url);todo.delete(req.url);
      const rec=index[id],buf=read(join(models.includes(id)?root:'.','public',rec.file));
      eq(digest(buf),rec.sha256);return new Response(buf);
    };
    props=await api.loadProps(subset,base);
    eq([todo.size,props.standIns],[0,[]]);
  }finally{proto.loadAsync=load;globalThis.fetch=fetch;globalThis.ProgressEvent=ProgressEvent;}
  // copies is a sibling of the ordinary props, attached on scene.add.
  const meshes=props.copies.children;
  // N19 is a bust on its own pedestal, not a pot. Its unbroken state
  // is a separate body, so there is no N19 instance to look up.
  const loaded=new Set(api.copies().map(c=>c.code));
  const keys=map.noise.filter(n=>n.kind==='shatter'&&loaded.has(n.code)).map(n=>n.code);
  eq(keys,['N3','N4','N10','N20','N21','N22','N23','N26','N31']);
  const slots=keys.flatMap(code=>[code,code+'/broken']).map(code=>{
    const {kind}=api.copyAt(code),p=index[kind],k=p.place.findIndex(q=>q.code===code);
    const both=meshes.filter(m=>m.userData.prop===kind);
    ok(k>=0);eq(both.length,models.includes(kind)?2:1);
    for(const mesh of both)eq(mesh.count,p.place.length);
    return {code,kind,k,both,loc:p.place[k]};
  });
  function instrument(notify){
    function buildThings(opts){
      const finished=['antiq'],own=ownThings(rooms,finished,opts.map,opts.rules.stage.switchAt);
      eq(own.refused,[]);
      eq(own.by.get('J7').move.map(m=>m.name),['case_door@J7','case_key@J7']);
      const g=api.buildThings({...opts,own,finished});
      return {...g,show(...args){g.show(...args);notify(opts.body,g,slots,api);}};
    }
    return {props,api:{...api,buildThings}};
  }
  return {instrument,index};
}
