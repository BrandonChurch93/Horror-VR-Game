// R650. A controlled two-package test. The renderer never sees the repo.
import assert from 'node:assert/strict';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {game,delivery} from './rail-stride-id.mjs';
import {compile,compare as match,oldManifest} from './rail-stride-build.mjs';
import {identity as prior} from './rail-focus-run.mjs';
import {packageOf} from './lobby-chase-run.mjs';
import {driver,sides} from './valve-glance-live.mjs';
import {stage,compare} from './valve-glance-stage.mjs';
import {control} from './valve-glance-check.mjs';
import {verify} from './valve-glance-cloud.mjs';
import {measure as stationary} from './valve-glance-pixels.mjs';
import {measure as moving} from './lobby-chase-pixels.mjs';
import {plans,pairs,schedule,order} from './rail-stride-live.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const programs='5a1ddcb5ff89988cd67adadefdb16baf4854c45b8bbc89e0f35c429a9e766305';
export const softwareCases=['warn:2634:2637:2640:2641:2642:2645:2648:2651:2654:2657:2660:2663:2756:2761',
  'slide','pivot','mirror'];
export function identity(w){
  const b=JSON.parse(read(join(w,'trial497.package')));
  eq([b.game,b.tree,b.files,prior(w).manifest],[game,delivery.expectedTree,135,oldManifest]);
  assert.notEqual(b.manifest,oldManifest);
  return b;
}
async function build(root){
  const b=await compile(root);eq(b.summary,identity(join(root,'..')));
  eq(sha(b.iwer),driver);
  return b;
}
export function software(w,which,m){
  assert(pairs.includes(m)&&['base','live'].includes(which));
  const dir=join(w,'stride497-'+which);
  const v=JSON.parse(gunzipSync(read(join(dir,m+'-visit.json.gz'))));
  eq(v.summary,which==='base'?prior(w):identity(w));
  eq(v.program,schedule(m,{marks:v.shots.map(s=>s.step)}).program);
  return v;
}
export async function cloud(w){
  const stage=join(w,'stride497-stage');
  eq(sha(read(join(stage,'tests.json'))),programs);
  const measure=(p,...args)=>(sides.includes(p.mode)?stationary:moving)(p,...args);
  const result=await verify(stage,join(w,'stride497-cloud'),measure,identity(w),'stride497',prior(w));
  const {visits,totals}=result;
  eq(Object.keys(visits),order);
  const tests=Object.values(plans().cases);
  eq([totals.logs,totals.drift,totals.packets,totals.shots],
    [tests.length,0,tests.reduce((s,x)=>s+x.packets,0),tests.reduce((s,x)=>s+x.marks.length,0)]);
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,w,...args]=process.argv.slice(2);eq(args,[]);
  sharp.concurrency(1);sharp.cache(false);
  const dir=p=>join(w,p),root=dir('trial497'),prev=dir('focus495-stage'),dest=dir('stride497-stage');
  const base=dir('stride497-base'),live=dir('stride497-live');
  if(op==='base')await compare(prev,base,softwareCases,packageOf,schedule);
  else if(op==='software')await compare(root,live,softwareCases,build,schedule);
  else if(op==='check'||op==='stock'){
    for(const [name,path,installed] of [['base',base,prior(w)],...op==='check'?[['live',live,identity(w)]]:[]]){
      await control([[path,pairs]],installed,schedule);
      for(const m of pairs){
        const v=software(w,name,m);
        const [mode,...at]=softwareCases.find(t=>t.split(':')[0]===m).split(':');
        const p=schedule(mode,at.length?{marks:at.map(Number)}:{});
        eq([v.commands,v.program,v.shots.map(t=>t.step)],[p.commands,p.program,p.marks]);
        for(const s of v.shots){
          const r=v.log[s.index],g=r.game;
          console.log('Pose',name,m,s.step,g.focus?.i,g.z.toFixed(4),r.head.yaw.toFixed(2),r.prompt,
            r.board?(r.board.yaw*180/Math.PI).toFixed(3):null,r.inside?.map(e=>e.whole),r.message[2]);
        }
      }
    }
  }else if(op==='stage'){
    eq(sha(JSON.stringify(plans())+'\n'),programs);
    eq(packageOf(prev).summary,prior(w));
    await stage(root,dest,prev,async root=>{
      const b=await build(root);
      console.log('Unchanged 133 files',await match(dir('trial495'),b));
      return b;
    },prior(w),plans);
    eq(sha(read(join(dest,'tests.json'))),programs);
  }else{
    eq(op,'verify');
    const {receipt,views}=await cloud(w);
    console.log('Candidate readings',receipt,hash(views));
  }
}
