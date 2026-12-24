// R675. Verify the installed bytes and every input before each visit.
// No new game build, deployment, saved state, or managed receipt here.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha} from './listener-walk.mjs';
import {identity,programs as earlier} from './chiller-run.mjs';
import {programs as recorder} from './hasp-run.mjs';
import {openPackage} from './shroud-run.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {capture,verify} from './spill-software.mjs';
import {plans,order,managed,schedule,tests} from './effigy-live.mjs';
const eq=assert.deepStrictEqual;
const read=p=>{eq(fs.realpathSync(p),resolve(p));return fs.readFileSync(p);};
export const programs='972b6e57775b13211990fcf89a6ba97e6aab2a029984df88768909dfebe730f6';
export const visit={name:'effigy522',plans,order,managed,programs};
export async function inspect(w,measure=null){
  const {replay,pairs}=await import('./effigy-check.mjs');
  return verify(w,measure,{...visit,replay,pairs});
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const prev=join(w,'chiller519-stage'),dest=join(w,'effigy522-stage'),small=join(w,'effigy522-control');
  const expected=identity(w),build=x=>openPackage(x,expected);
  eq(sha(read(join(prev,'tests.json'))),earlier);
  eq(sha(read(join(w,'hasp521-stage','tests.json'))),recorder);
  const test=plans();eq(sha(JSON.stringify(test)+'\n'),programs);
  const control=(m,o)=>schedule(m,{...o,eye:144});
  if(op==='stage'){
    await stage(prev,dest,prev,build,null,()=>test);
    eq(sha(read(join(dest,'tests.json'))),programs);
    eq(build(dest).summary,expected);
    eq(JSON.parse(read(join(dest,'site.json'))),{game:JSON.parse(read(join(prev,'site.json'))).game});
  }else if(op==='software'){
    await compare(dest,small,tests,build,control);
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay,pairs}=await import('./effigy-check.mjs');
    const visits={};
    await software([[small,expected]],tests,control,async(v,...args)=>{
      assert(!visits[v.mode]);visits[v.mode]=v;
      return replay(v,...args);
    });
    eq(Object.keys(visits),order.slice(1));console.log('Control pairs',JSON.stringify(pairs(visits)));
  }else if(['capture','checkpoints','resume'].includes(op))await capture(op,visit);
  else{eq(op,'verify');await inspect(w);}
}
