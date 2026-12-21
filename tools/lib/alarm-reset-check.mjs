// R517. node tools/lib/alarm-reset-check.mjs [--samples] OLD_H OLD_R H R M
// Full mode decodes every frame. In split mode every producer has already
// done so. Check their exact stdout, the whole inventory, and re-decode
// the specified pairs here. No browser is started or re-recorded.
import assert from 'node:assert/strict';
import {lstatSync,realpathSync,readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {sha,hash} from './listener-walk.mjs';
import {compile} from './stride-live.mjs';
import {target as base} from './tablet-guard-target.mjs';
import {target} from './alarm-reset-target.mjs';
import {program,transport,visitPlan} from './alarm-reset-live.mjs';
import {samples,receipts} from './alarm-reset-pins.mjs';
import {readVisit,stereo} from './alarm-evidence.mjs';
import {inventory} from './alarm-samples.mjs';
import {paired} from './alarm-check.mjs';
import {original} from './alarm-pixels.mjs';
import {eye} from './alarm-route.mjs';
import {pair,mirrored} from './alarm-reset-cues.mjs';

const eq=assert.deepEqual;
export const order=['old-hold','old-retake','hold','retake','mirror'];
function remote(dir,id){
  const f=dir+'.evidence';eq(realpathSync(f),resolve(f));
  const s=lstatSync(f);assert(s.isFile()&&s.size>0&&s.size<10000);
  const b=read(f);eq(sha(b),receipts[id],id+' producer');
  assert(/^EVIDENCE \{[^\n]+\}\n$/.test(String(b)));
  return JSON.parse(String(b).slice(9));
}
async function visit(build,part,id,dir){
  const mode=id.replace(/^old-/,''),old=id!==mode,p=visitPlan(mode);
  const names=part?samples[mode]:p.photos;
  eq(names,p.photos.filter(k=>names.includes(k)));
  const local={...p,photos:names},record=readVisit(dir,local);
  const {v,files:here}=record,proof=part?remote(dir,id):null,files=proof?.files??here;
  const cmd=program(p),pkg=old?base:target;
  eq([v.summary,v.script,v.mode,v.commands,v.program],[pkg,pkg.js,mode,...cmd]);
  eq([v.errors,v.failed,v.blocked,v.stop],[[],[],[],null]);
  for(const [k,h] of Object.entries(here))eq(files[k],h,id+' '+k);
  const all=inventory(v,p,files);
  const shots=v.shots.filter(s=>names.includes(s.label));
  const decoded=await stereo({...record,v:{...v,shots}},local);
  eq(decoded.draws,names.length);if(!part)eq(all,decoded);
  let network;
  if(old){
    // R516's package is no longer the game in this checkout. Independently
    // pin the request set from its own transport check (lead 1028).
    const seen=new Map();
    for(const q of v.requests){
      if(seen.has(q.key)){eq(seen.get(q.key),q);assert(q.key.endsWith('.u8'));}
      seen.set(q.key,q);
    }
    network={distinct:seen.size,total:v.requests.length,files:hash([...seen].sort())};
    eq(network,{distinct:120,total:121,files:'fa5d9ce3cc395f0e97bfbcd33a1e3535c99d77ed3269e49a9f1cf9a0cedf8e3c'});
    if(proof)eq(proof,{files,program:cmd,eyes:all});
  }else{
    network=transport(v,p,build);
    if(proof)eq(proof,{mode,program:cmd,network,files,eyes:all});
  }
  const evidence={id,visit:files['visit.json.gz'],observations:files['observations.json.gz'],program:cmd,
    network,all,decoded,local:names,files:hash(Object.entries(files).sort()),producer:part?receipts[id]:null};
  return {...record,p,evidence};
}
export async function load(dirs,part){
  eq(dirs.length,order.length);eq(new Set(dirs.map(f=>realpathSync(f))).size,order.length);
  const build=await compile(target.game,target.tree),records={};
  try{
    for(const [i,id] of order.entries())records[id]=await visit(build,part,id,dirs[i]);
    return records;
  }finally{build.site.clean();}
}

// Compare every pixel, including the original unlit floor, glove and key
// ring. Accept a change only inside the union of the *measured* old/new
// prompt bounds in that eye. Use outward rounding for fractional edges.
function areas(a,b,e){
  const {across:[l,r],down:[t,d]}=a.r.inside[e];
  const {across:[u,v],down:[w,h]}=b.r.inside[e];
  const x0=Math.floor(eye*Math.min(l,u)),x1=Math.ceil(eye*Math.max(r,v));
  const y0=Math.floor(eye*Math.min(t,w)),y1=Math.ceil(eye*Math.max(d,h));
  assert(x0>0&&x1<eye&&y0>0&&y1<280,'panel excluded');
  let pixels=0,left=eye,right=-1,top=eye,bottom=-1;
  for(let y=0;y<eye;y++)for(let x=0;x<eye;x++){
    const j=3*((2*y+e)*eye+x);
    if(a.px[j]===b.px[j]&&a.px[j+1]===b.px[j+1]&&a.px[j+2]===b.px[j+2])continue;
    assert(x>=x0&&x<=x1&&y>=y0&&y<=y1,'unexpected pixel '+e+' '+x+' '+y);
    pixels++;left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);
  }
  assert(pixels>0);return {pixels,bounds:[left,top,right,bottom],allowed:[x0,y0,x1,y1]};
}
export async function differences(a,b){
  const changed=[],decoded=[];
  eq(a.evidence.local,b.evidence.local);
  eq([a.v.version,a.v.device,a.v.iwer,a.v.query,a.v.card],[b.v.version,b.v.device,b.v.iwer,b.v.query,b.v.card]);
  for(const [i,s] of a.v.shots.entries()){
    const k=s.label,q=b.v.shots[i],expected=b.v.log[q.index].panel.turn===1;
    eq([s.index,s.step,s.label,s.clock],[q.index,q.step,q.label,q.clock]);
    const was=s.frames[0],now=q.frames[0];
    eq(now.image.rgb!==was.image.rgb,expected,k+' RGB');
    for(const e of [0,1])eq(now.gl[e].hash!==was.gl[e].hash,expected,k+' eye '+e);
    if(expected)changed.push(k);else eq(s,q,'unchanged stereo '+k);
    if(!a.evidence.local.includes(k))continue;
    const old=await original(a,k),next=await original(b,k);
    eq(old.px.equals(next.px),!expected,k);
    decoded.push({k,step:s.step,eyes:expected?[0,1].map(e=>areas(old,next,e)):[]});
  }
  eq(changed.length,b.v.mode==='hold'?7:10);
  eq(decoded.map(d=>d.k),a.evidence.local);
  return {mode:b.v.mode,changed,unchanged:b.v.shots.length-changed.length,decoded};
}
export async function audit(dirs,part,fine=false){
  const records=await load(dirs,part),{hold,retake,mirror}=records;
  const prefix=paired(hold.v,retake.v),old=paired(records['old-hold'].v,records['old-retake'].v);eq(prefix,old);
  const verified=[],pixels=[];
  for(const run of [hold,retake]){
    const before=records['old-'+run.v.mode];
    verified.push(await pair(before,run,fine));
    pixels.push(await differences(before,run));
  }
  const swap=mirrored(retake,mirror);
  eq(swap.rules,verified[1].rules);
  const evidence=order.map(k=>records[k].evidence);
  const summary={game:target.game,tree:target.tree,previous:base.game,prefix,evidence,verified,swap,pixels};
  return {records,summary,seal:hash(summary)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),part=args[0]==='--samples';if(part)args.shift();
  const {summary,seal}=await audit(args,part,true);
  console.log('Audit',JSON.stringify(summary));console.log('Seal',seal);
}
