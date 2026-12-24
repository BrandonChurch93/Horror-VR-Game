// R665: repeat the original R664 programs byte for byte against the new game.
// Compare to the existing recording, never resubmit the old client.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {identity as prior} from './folio-run.mjs';
import {game,delivery,manifest} from './stoop-id.mjs';
import {compile,oldManifest} from './stoop-build.mjs';
import {driver} from './valve-glance-live.mjs';
import {programs} from './parallax-run.mjs';
export {programs};
import {openPackage} from './shroud-run.mjs';
import {compare,stage} from './valve-glance-stage.mjs';
import {order,plans,schedule,sample} from './parallax-live.mjs';
const eq=assert.deepStrictEqual;
const read=f=>{eq(fs.realpathSync(f),resolve(f));return fs.readFileSync(f);};
export {manifest};
export function identity(w){
  const p=JSON.parse(read(join(w,'trial512.package')));
  eq([p.game,p.tree,p.files,p.manifest,prior(w).manifest],[game,delivery.expectedTree,135,manifest,oldManifest]);
  return p;
}
async function build(root){
  const b=await compile(root);
  eq(b.summary,identity(join(root,'..')));eq(sha(b.iwer),driver);
  return b;
}
export const packageOf=root=>openPackage(root,identity(join(root,'..')));
export async function cloud(w,measure){
  const dir=x=>join(w,'stoop512-'+x),raw=read(join(dir('stage'),'tests.json'));
  eq(sha(raw),programs);
  const {verify}=await import('./valve-glance-cloud.mjs');
  const out=await verify(dir('stage'),dir('cloud'),measure,identity(w),'stoop512');
  eq(Object.keys(out.visits),order);
  const {packets,shots,logs,drift}=out.totals,all=Object.values(JSON.parse(raw).cases);
  eq([logs,packets,shots,drift],[all.length,all.reduce((n,p)=>n+p.packets,0),all.reduce((n,p)=>n+p.marks.length,0),0]);
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq([w,args],['out/work',[]]);
  sharp.cache(false);sharp.concurrency(1);
  const root=join(w,'trial512'),prev=join(w,'parallax511-stage'),dest=join(w,'stoop512-stage'),soft=join(w,'stoop512-control');
  eq(sha(read(join(prev,'tests.json'))),programs);
  eq(JSON.parse(read(join(prev,'site.json'))).game.summary,prior(w));
  if(op==='software')await compare(root,soft,[sample],build,schedule);
  else if(op==='stage'){
    const test=plans();
    eq(sha(JSON.stringify(test)+'\n'),programs);
    await stage(root,dest,prev,build,null,()=>test);
    eq(sha(read(join(dest,'tests.json'))),programs);
    eq(packageOf(dest).summary,identity(w));
    assert(read(join(dest,'tests.json')).equals(read(join(prev,'tests.json'))));
    const assets=d=>{
      const {game:a}=JSON.parse(read(join(d,'site.json')));
      return a.rows.filter(([path])=>path!=='index.html'&&path!==a.summary.asset);
    };
    eq(assets(dest).length,133);eq(assets(dest),assets(prev));
  }else if(op==='check'){
    const {software}=await import('./coat-check.mjs'),{replay}=await import('./stoop-check.mjs');
    await software([[soft,identity(w)]],[sample],schedule,replay);
  }else{
    eq(op,'verify');
    const {receipt,stats,totals}=await cloud(w);
    console.log('Stoop readings',receipt,hash(stats),JSON.stringify(totals));
  }
}
