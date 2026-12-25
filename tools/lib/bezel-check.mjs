// R698. Compare full input and rule histories at the original packet
// indices. Inspect five extra already-existing packets, never a new tick.
// Reproduce a REJECTED experiment, not a successful installation.
// DIORAMA=out/work/diorama532 node tools/lib/bezel-check.mjs out/work/bezel545 out/work/trial545
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {feeds} from './tablet-motion-pixels.mjs';
import {prior,replay} from './recess-check.mjs';
import {anchors} from './valance-check.mjs';
import {candidate} from './bezel-build.mjs';
import {order,schedule,panel,lift,sealed} from './bezel-live.mjs';
import {folder,pair} from './bezel-run.mjs';

const eq=assert.deepStrictEqual;
const pulses=lift.slice(2,4);
const take=({step,feed,size,view,proj,lit,hash})=>[step,feed,size,view,proj,lit,hash];
const moving=v=>hash(v.log.map(({count,draws,...state})=>state));
// The camera limiter is in pictures, not game steps. Stopped comparisons
// can make two more ticks eligible for a Camera 1 refresh. Reconstruct
// these from the actual render ordinals and compare their content too.
export function shutter(a,b,p,rejected=false){
  const passes=[],log=b.log.slice(0,b.interruption.i);
  const times=feeds({...b,log,cams:b.cameras},passes);
  const extra=p.caught?[]:pulses;
  eq(times,p.windows.flatMap(([start,end])=>start===33001?[start,...extra,end-1]:[start,end-1]));
  const common=b.cameras.filter(c=>!extra.includes(c.step));
  const unchanged=()=>eq(common.map(take),a.cameras.map(take),'changed original feed');
  if(!p.caught&&rejected){
    assert.throws(unchanged,/changed original feed/);
    eq(common.slice(0,-1).map(take),a.cameras.slice(0,-1).map(take));
    const older=take(a.cameras.at(-1)),newer=take(common.at(-1));
    eq(older.slice(0,-2),newer.slice(0,-2));
    eq(older.slice(1),take(common.at(-2)).slice(1));
    eq(common.at(-2).step,33001);
    eq(newer.at(-2),older.at(-2)-1);
    assert.notEqual(newer.at(-1),older.at(-1));
  }else unchanged();
  const fresh=b.cameras.filter(c=>extra.includes(c.step));
  eq(fresh.map(c=>c.step),extra);
  if(!p.caught){
    const end=a.cameras.at(-1);eq(end.step,panel);
    for(const c of fresh)eq(take(c).slice(1),take(rejected?common.at(-1):end).slice(1),'different Lobby pixels');
    const at=b.shots.filter(s=>lift.includes(s.step));eq(at.map(x=>x.step),lift);
    let up=0,prior=null;
    for(const [i,s] of at.entries()){
      const r=log[s.index],k=r.game.steps,held=k>=33001&&k<33061;
      for(let j=0;j<r.controls.n;j++){
        up+=((held?1:0)-up)*.25;
        if(!held&&up<.01)up=0;
      }
      if(held){
        prior=[r.nightClock+'    Camera 1 of 9: Lobby','Nothing broken right now.'];
        eq([r.tabletWords.lines,r.tabletWords.jobs,r.game.cam,r.onGlove],[prior,[],0,true]);
      }else eq(r.tabletWords,null);
      eq([s.index,r.phase,r.player.hidden,r.game.tablet,r.tablet,s.draw.drawn,s.draw.strip,s.draw.camera],
        [at[0].index+i,'night','H19',held,up>0,up>0,up>0?prior:[],times.filter(t=>t<=k).length-1]);
    }
  }
  const last=v=>v.cameras.slice(-2).map(({step,lit,hash})=>[step,lit,hash]);
  return {times,extra,passes,control:last(a),observed:last(b),original:hash(common.map(take)),added:fresh.map(c=>[c.step,c.hash])};
}
export function compare(a,b,rejected=false){
  const mode=b.mode,p=schedule(mode),run=mode==='run';
  eq([a.mode,a.commands,b.commands,b.program,b.card,b.eye,b.log.length,b.device],
    [mode,sealed[mode],sealed[mode],p.program,a.card,a.eye,a.log.length,a.device]);
  const history=v=>({play:moving(v),ai:hash(v.beats),next:hash(v.nextBeats),stop:hash(v.interruption)});
  const measured=history(b);eq(measured,history(a),mode+' changed inputs, poses or night');
  const turns=anchors(b,'after');eq(turns,anchors(a,'after'));
  const photos=new Map(b.shots.map(s=>[s.index,s])),old=new Set(),changed=[];
  eq(photos.size,b.shots.length);
  let layers=0;
  for(const prev of a.shots){
    const now=photos.get(prev.index);assert(now,'missing original exposure '+prev.index);
    old.add(prev.index);
    const same=({step,age,actor,head,draw,letters,innerWorld,print})=>
      [step,age,actor,head,draw.eyes,draw.faces,draw.prompt,draw.strip,draw.tiles,letters,
        step===panel?innerWorld:null,print];
    eq(hash(same(prev)),hash(same(now)),'moved image at '+prev.index);
    const after=new Map(now.frames.map(f=>[f.mode,f.rgb]));
    for(const f of prev.frames){
      layers++;
      assert(after.has(f.mode));
      if(after.get(f.mode)!==f.rgb)changed.push([prev.step,f.mode]);
    }
    if(prev.step===panel){
      if(rejected)assert.notEqual(after.get('oldGrip'),prev.frames[0].rgb);
      else eq(after.get('oldGrip'),prev.frames[0].rgb,'old depth did not restore the old view');
    }
  }
  const expected=rejected?['live','held','bare','noInner','noRow','noInnerRow','again']:['live','held','bare','noRow','again'];
  eq(changed,run?[]:expected.map(f=>[panel,f]));
  const more=b.shots.filter(s=>!old.has(s.index)).map(s=>s.step);
  eq(more,run?[]:lift.filter(k=>k!==panel&&k!==33081));
  eq([a.shots.length,layers],run?[33,157]:[43,200]);
  const camera=shutter(a,b,p,rejected);
  return {history:measured,turns,original:old.size,layers,changed,more,camera};
}
// The normal comparison and camera assertions must BOTH still fail.
// Additionally inventory the extent of each failure and replay the
// complete route. This report cannot be used as an acceptance check.
export function failure(a,b){
  const p=schedule(b.mode);
  assert(!p.caught);
  assert.throws(()=>compare(a,b),/old depth did not restore the old view/);
  assert.throws(()=>shutter(a,b,p),/changed original feed/);
  return compare(a,b,true);
}
export async function check(dir=folder,root='out/work/trial545',log=false,sets=null){
  const {before,after}=sets??await pair(dir),base=prior(),{api}=await engine(),site=await candidate(root),checks={};
  try{
    for(const mode of order){
      const {v}=after.result[mode],p=schedule(mode);
      const control=before.result[mode].v;
      const motion=p.caught?compare(control,v):failure(control,v),q=await replay(v,p,api,site,base);
      eq(q.net,{requests:126,distinct:125});eq(q.clipped,[7281]);
      const layers=v.shots.reduce((m,s)=>m+s.frames.length,0);eq(layers,q.ending.frames);
      checks[mode]={...q,motion,layers};
      if(log)console.log('Route',JSON.stringify(checks[mode]));
    }
    eq(checks.run.shared,checks.sneak.shared);
    eq(checks.run.journey.metres,checks.sneak.journey.metres);
    eq(checks.run.pull.map(q=>q.slice(1)),checks.sneak.pull.map(q=>q.slice(1)));
  }finally{site.site.clean();}
  return {store:after.store,checks};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,root,...extra]=process.argv.slice(2);eq(extra,[]);
  sharp.concurrency(1);sharp.cache(false);
  const proof=await check(dir,root,true);
  console.log('Rejected',hash(proof),hash(proof.store));
}
