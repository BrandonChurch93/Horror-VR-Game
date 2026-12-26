// R740. Reuse the QA helpers without modifying the pinned R739
// evidence or exposing a new interface in the game. Only these two
// test modules receive named exports, in memory, as in tambour-visit.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {register} from 'node:module';
import {sha} from './listener-walk.mjs';

const available={
  room:['24dfd3f8db848a205c9edb8afa4c31c4c7f32d85e86ad8ecffea72b8e3771d87','room,inputs'],
  depth:['8327b1f317aa40cf9d9e85eb28ced6264396dc4b0105e645d9959593fb409f4c','batches,creature,ray']
};
export async function fixture(name){
  assert(Object.hasOwn(available,name));
  const [pin,symbols]=available[name],url=new URL('./backtrack-'+name+'.mjs?postern',import.meta.url);
  const code=read(url,'utf8');assert.equal(sha(code),pin);
  const loader='let q;export function initialize(x){q=x}export async function load(u,c,n){return u===q.url?{format:"module",shortCircuit:true,source:q.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(loader),{data:{url:url.href,code:code+'\nexport {'+symbols+'};'}});
  return import(url.href);
}
