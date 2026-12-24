// R648. One new install, one old install, four identical XR routes on
// each, and the unedited 13 title-to-rail or title-to-valve programs.
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {game,delivery} from './rail-focus-id.mjs';
import {compile,oldManifest,compare as match} from './rail-focus-build.mjs';
import {identity as baseline} from './rail-return-run.mjs';
import {driver,sides,plans} from './valve-glance-live.mjs';
import {stage,compare} from './valve-glance-stage.mjs';
import {control} from './valve-glance-check.mjs';
import {verify} from './valve-glance-cloud.mjs';
import {measure} from './valve-glance-pixels.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const programs='f542b53842e4a5701c5d51880def43e34d459cd82351275688ffa8e87805e652';
export function identity(w){
  const summary=JSON.parse(read(join(w,'trial495.package')));
  eq([summary.game,summary.tree,summary.files],[game,delivery.expectedTree,135]);
  eq(baseline(w).manifest,oldManifest);
  return summary;
}
async function build(root){
  const b=await compile(root);
  eq(b.summary,identity(join(root,'..')));eq(sha(b.iwer),driver);
  return b;
}
export async function cloud(w){
  const stage=join(w,'focus495-stage');
  eq(sha(read(join(stage,'tests.json'))),programs);
  return verify(stage,join(w,'focus495-cloud'),measure,identity(w),'focus495',baseline(w));
}
export function software(w,which,mode){
  const path=join(w,'focus495-'+which,mode+'-visit.json.gz');
  const x=JSON.parse(gunzipSync(read(path)));
  eq(x.summary,which==='base'?baseline(w):identity(w));assert(x.card.includes('SwiftShader'));
  return x;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2),d=i=>join(w,i);
  eq(args,[]);sharp.cache(false);sharp.concurrency(1);
  const root=d('trial495'),prev=d('rail494-stage'),dest=d('focus495-stage'),live=d('focus495-live');
  if(op==='software'){
    const modes=sides.map(m=>m+(m.startsWith('dry')?':500:509:':':543:')+'572:579:721:722');
    await compare(root,live,modes,build);
  }else if(op==='check'){
    for(const [name,path,id] of [['base',d('focus495-base'),baseline(w)],['live',live,identity(w)]]){
      const rows=await control([[path,sides]],id);
      for(const item of rows)eq([item.steps,item.callbacks,item.packets,item.maxDrift],[722,49,59,0]);
      for(const m of sides){
        const v=software(w,name,m);
        console.log('Views',name,m,JSON.stringify(v.shots.map(s=>{
          const r=v.log[s.index];
          // At expiry there must be neither a prompt nor a drawable board.
          eq([r.prompt===null,r.board===null,r.inside===null],Array(3).fill(s.step===722));
          return [s.step,r.game.focus?.i,r.prompt,r.inside?.map(x=>x.whole)??null];
        })));
      }
    }
  }else if(op==='stage'){
    const spec=plans(true);eq(sha(JSON.stringify(spec)+'\n'),programs);
    const previous=JSON.parse(read(join(prev,'tests.json')));
    eq(plans(),previous);
    for(const [key,p] of Object.entries(previous.cases))eq(spec.cases[key],p);
    await stage(root,dest,prev,async root=>{
      const b=await build(root);
      console.log('Unchanged 133 files',await match(d('trial494'),b));
      return b;
    },baseline(w));
    eq(sha(read(join(dest,'tests.json'))),programs);
  }else{
    eq(op,'verify');
    const {receipt,totals,views}=await cloud(w);
    eq([totals.logs,totals.drift,totals.packets,totals.callbacks,totals.shots],[21,0,3435+8*59,5094+8*49,138+8*29]);
    console.log('Candidate readings',receipt,hash(views));
  }
}
