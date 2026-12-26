// Use --import only on the R713 test process. The older tests still
// require their original byte-identical stage when run normally. Select
// the new manifest reader here; no test logic or game import changes.
import {register} from 'node:module';
import {isMainThread} from 'node:worker_threads';
if(isMainThread)register(import.meta.url);
const local=name=>new URL('./'+name+'.mjs',import.meta.url).href;
const clients=new Set(['splinter-check','splinter-hook','splinter-build'].map(local));
export async function resolve(id,ctx,next){
  if(id==='./splinter-stage.mjs'&&clients.has(ctx.parentURL))
    return {shortCircuit:true,url:local('terracotta-stage')};
  return next(id,ctx);
}
