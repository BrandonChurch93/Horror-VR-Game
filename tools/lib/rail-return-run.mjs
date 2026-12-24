// The control, software regression and managed runs share the controller
// programmes. Only compare image bytes on the same device and renderer.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {game,delivery} from './rail-return-id.mjs';
import {compile} from './rail-return-build.mjs';
import {sha,hash} from './listener-walk.mjs';
import {driver} from './valve-glance-live.mjs';
import {receipt} from './service-build.mjs';
import {stage,compare} from './valve-glance-stage.mjs';
import {control} from './valve-glance-check.mjs';
import {verify} from './valve-glance-cloud.mjs';
import {measure} from './valve-glance-pixels.mjs';
const eq=assert.deepStrictEqual;
export function identity(w){
  const s=JSON.parse(read(join(w,'trial494.package')));
  eq([s.game,s.tree,s.files],[game,delivery.expectedTree,135]);
  return s;
}
async function build(root){
  const b=await compile(root);
  eq(b.summary,identity(join(root,'..')));
  eq([sha(b.iwer),hash(receipt(b).rows)],[driver,b.summary.manifest]);
  return b;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);
  const dir=p=>join(w,p),trial=dir('trial494'),local=dir('rail494-a'),dest=dir('rail494-stage');
  sharp.cache(false);sharp.concurrency(1);
  if(op==='software'){
    assert(args.length>0);
    await compare(trial,local,args,build);
  }else if(op==='return'){
    eq(args,[]);
    const back=dir('rail494-return');
    await compare(trial,back,['return'],build);
    await control([[back,['return']]],identity(w));
  }else if(op==='check'){
    eq(args,['rail','closed']);
    await control([[local,args]],identity(w));
  }else if(op==='stage'){
    eq(args,[]);
    await stage(trial,dest,dir('glance492-stage'),build);
    for(const name of ['tests.json','iwer.js']){
      assert(read(join(dest,name)).equals(read(dir('glance492-stage/'+name))));
    }
  }else{
    eq([op,...args],['verify']);
    const {receipt,totals,views}=await verify(dest,dir('rail494-cloud'),measure,identity(w),'rail494');
    eq([totals.shots,totals.logs,totals.drift,totals.packets,totals.callbacks],[138,13,0,3435,5094]);
    console.log('Candidate readings',receipt,hash(views));
  }
}
