// R507. No browser. Keep the close-up rail control independent from the
// product: OMIT has a different program and a different game.
// node tools/lib/tablet-guard-read.mjs MODE ORIGINAL NEW [R505_EARLY | OMIT]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {verify} from './case-finish-check.mjs';
import {load} from './tablet-motion-store.mjs';
import {pictures,readCase} from './tablet-motion-read.mjs';
import {camera} from './tablet-motion-camera.mjs';
import {readControl,wheel,refusal} from './tablet-motion-control.mjs';
import {shot,exposures} from './tablet-motion-pixels.mjs';
import {verify as interrupted} from './tablet-guard-throw.mjs';
import {pins,target} from './tablet-guard-target.mjs';
import {sealed,served,samePlan,sameState,shutters,pairs} from './tablet-guard-check.mjs';

const eq=assert.deepEqual;
const summarize=p=>({proof:p,signature:hash(p)});
const ids=run=>[run.visit,run.obs];
export async function original(mode,dir,extra){
  assert(['early','left','right','rail'].includes(mode));
  eq(!!extra,['early','rail'].includes(mode));
  const base=mode==='early'?await readCase(mode,extra,dir):await readControl(mode,dir);
  sealed(base,mode);
  if(mode!=='rail')return {base,ref:base};
  const proof=await camera(dir,extra);
  eq(proof.signature,'9f1cfa91870e19e183034ec486a74527469aff59a92ad76f2710679c41d833d0');
  const ref=await load(extra);
  sealed(ref,'omit');
  eq(proof.visit,ref.visit);eq(proof.reference,base.visit);
  return {base,ref,control:proof};
}
function direct(mode,run,base){
  const {v,pixels}=run;
  if(mode==='early'){
    const timing=verify(v,true);eq(timing,verify(base.v,true));
    const q=pictures(run);
    eq(q.boardPasses,[]);eq(q.rows,base.rows);
    eq(timing.charge.done,122);
    return {rows:q.rows,timing:{locked:timing.charge.done,ticks:v.beats.length,
      end:v.log.at(-1).game.steps,drawn:q.ranges.drawn,up:q.ranges.up,whole:q.ranges.whole}};
  }
  const byName=Object.fromEntries(v.log.map(r=>[r.label,r]));
  const timing=mode==='rail'?refusal(v,byName):wheel(v,byName);
  eq(timing,base.timing);
  const clock=exposures(v);
  const rows=v.shots.map((s,i)=>({...shot(v,pixels,i,v.log[s.index],clock),label:s.label}));
  for(const [i,r] of rows.entries()){
    // A new shutter on the first held draw need no longer cause a
    // difference in pixels. Demand the same geometry and all of the same
    // direct prompt, warning, button, timer and list measurements.
    const {moving,...rest}=r,{moving:was,...expected}=base.rows[i];
    eq(rest,expected,'direct picture '+r.k);
    if(moving!==was)assert(mode==='rail'&&moving&&[152,298].includes(r.k));
  }
  return {rows,timing};
}
function overlap(mode,rows){
  const steps={
    early:[7203,7204,7205],left:[242,243],right:[242,243],rail:[163,186,187]
  }[mode];
  return steps.map(k=>{
    const row=rows.find(r=>r.k===k);
    const count=name=>row.eyes.map(e=>{
      const c=e[name];return c?[c.picture,c.strip,c.tiles,c.changed]:null;
    });
    return {k,drawn:row.drawn,up:row.up,...(mode==='rail'?{notice:count('notice')}:
      {action:count('action'),seconds:count('seconds')})};
  });
}
export function compare(mode,run,orig){
  const {base,ref,control}=orig,v=run.v,b=base.v;
  const assets=served(v,b);
  samePlan(v,b,mode);
  const state=sameState(v,b),camera=shutters(v,b,ref.v);
  const images=pairs(run,base,ref,camera);
  const {timing,rows}=direct(mode,run,base);
  if(control){
    // Compare the actual differing sample counts against the independent
    // exclusion experiment, not just a count of mesh draw calls.
    const list=xs=>xs.map(r=>[r.step,r.mode,r.at,...r.eyes.map(e=>e.count)]);
    eq(list(images.changes),list(control.changed));
    eq(images.all,control.pairs);
    eq(images.moving.map(r=>r[0]),[39,43,112,152,254,298]);
    eq(images.held.map(r=>r[0]),[39,43,112,254]);
    // All four refreshes matter, even where the incoming images were
    // already clear. Only 152 and 298 change the old moving/held pair.
    eq(images.refreshed,[[63,55,63],[83,75,83],[152,112,152],[298,254,298]]);
  }else eq(images.changes,[]);
  eq(rows.filter(r=>!r.moving).map(r=>r.k),[]);
  const report={mode,game:target.game,source:ids(base),control:control?.signature??null,
    current:ids(run),inputs:pins[mode].inputs,assets,...state,packets:v.log.length,
    events:(v.events??v.beats).length,samples:rows.length,camera,images,timing,
    direct:hash(rows),overlap:overlap(mode,rows)};
  return {rows,...summarize(report)};
}
export async function guarded(mode,dir,dest,extra){
  const orig=await original(mode,dir,extra),run=await load(dest);
  return {...run,...compare(mode,run,orig)};
}
export function exception(v,rail){
  const assets=served(v,rail);
  const state=interrupted(v),last=rail.shots.find(s=>s.step===38);
  const prior=last.frames.at(-1).draw;
  eq([v.before.world,v.before.pos,v.before.words],[prior.board.world,
    prior.board.world.slice(12,15),prior.prompt]);
  eq(v.from,rail.log.slice(0,3).map(r=>[r.label,r.game.steps,r.prompt,r.until]));
  assert(Number.isInteger(v.before.ink)&&v.before.ink>0);
  return {mode:'throw',game:target.game,assets,state,inputs:[v.commands,v.program]};
}
export async function thrown(dir,dest){
  const rail=await load(dir);sealed(rail,'rail');
  const raw=read(dest+'/exception.json'),v=JSON.parse(raw);
  return {v,...summarize({...exception(v,rail.v),source:ids(rail),current:sha(raw)})};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),[mode,dir,dest,extra]=args;
  eq(args.length,['early','rail'].includes(mode)?4:3);
  const {proof,signature}=mode==='throw'?await thrown(dir,dest):await guarded(mode,dir,dest,extra);
  console.log('Guard',JSON.stringify({proof,signature}));
}
