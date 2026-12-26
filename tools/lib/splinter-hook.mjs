// R711. Install only in a clean test process, BEFORE listener-walk,
// dock-handoff, the model recipe or any game module has been imported.
// Keep the canonical URLs so relative imports and shared state are real.
import {register} from 'node:module';
import {readFileSync as read,realpathSync} from 'node:fs';
import {resolve as absolute,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import ok from 'node:assert/strict';

const url=p=>pathToFileURL(absolute(p)).href;
const clients=['vessel-load','vessel-raster'].map(x=>new URL('./'+x+'.mjs',import.meta.url).href);
const refs=['src/game/body.js','src/game/things.js','src/world/copies.js','src/world/splinter.js'];
const [,,copies,motion]=refs.map(url);
let modules;
export function initialize(data){modules=data;}
export async function resolve(id,ctx,next){
  if(id==='./splinter.js'&&ctx.parentURL===copies)return {shortCircuit:true,url:motion};
  if(id==='./vessel-check.mjs'&&clients.includes(ctx.parentURL))
    return {shortCircuit:true,url:new URL('./splinter-check.mjs',import.meta.url).href};
  return next(id,ctx);
}
export async function load(id,ctx,next){
  if(modules.has(id))return {shortCircuit:true,format:'module',source:modules.get(id)};
  return next(id,ctx);
}
let bound=false;
export async function setup(root){
  ok(!bound);bound=true;
  root=absolute(root);ok.equal(realpathSync(root),root);
  const data=new Map(refs.map(p=>{
    const f=join(root,p);ok.equal(realpathSync(f),f);
    return [url(p),read(f,'utf8')];
  }));
  register(import.meta.url,{data});
  const {trial,code}=await import('./splinter-stage.mjs');
  ok.deepStrictEqual(code,refs);trial(root);
}
