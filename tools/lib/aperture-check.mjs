// R699. Both visits use the same inputs AND the same stopped redraws.
// DIORAMA=out/work/diorama532 node tools/lib/aperture-check.mjs [game root]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {feeds} from './tablet-motion-pixels.mjs';
import {prior,replay} from './recess-check.mjs';
import {anchors} from './valance-check.mjs';
import {candidate} from './aperture-build.mjs';
import {order,schedule,panel,lift,sealed} from './bezel-live.mjs';
import {pair,programs} from './aperture-run.mjs';

const eq=assert.deepStrictEqual;
export const covered=lift.slice(2,6);
// Check each complete shutter sequence. Do not ignore refreshes at the
// two intermediate stops or accept a changed feed on the last frame.
function camera(v,p){
  const passes=[],log=v.log.slice(0,v.interruption.i);
  const times=feeds({...v,log,cams:v.cameras},passes);
  const middle=lift.slice(2,4);
  eq(times,p.windows.flatMap(([a,b])=>a===33001?[a,...middle,b-1]:[a,b-1]));
  eq(log.filter(r=>r.controls.left.buttons[4]).map(r=>r.game.steps),p.windows.flat());
  const rows=v.shots.filter(s=>lift.includes(s.step));
  eq(rows.map(s=>s.step),p.caught?[]:lift);
  let up=0,prior=null;
  for(const [i,s] of rows.entries()){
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
      [rows[0].index+i,'night','H19',held,up>0,up>0,up>0?prior:[],times.filter(t=>t<=k).length-1]);
  }
  return {times,passes,hash:hash(v.cameras),local:v.cameras.filter(c=>lift.includes(c.step)).map(c=>[c.step,c.lit,c.hash])};
}
export function shutter(a,b,p){
  const saved=camera(a,p),live=camera(b,p);
  eq(saved,live,'camera contents, calls or cadence differ');
  eq(a.cameras,b.cameras);
  return live;
}
// Same two startup states as skylip-check and sill-check, now with the
// gallery observer fields. hands.load() does not block the title. Derive
// the complete ready state from the CONTROL, not from the proposed game.
// An unrelated change to either title packet must fail even when present
// on both builds. Do not modify, drop or substitute any recorded packet.
const initial={
  blocks:'6a6d44b1a1903a95078e17841151860b86fd691c5b053494bfc683c3e2b24bc4',
  gloves:'f123abebd9564dd4c1f610a84ed06987e888a8f8debd0898bced70d54f1fdf96'
};
function opening(a,b){
  const [first,next]=a.log;
  for(const v of [a,b]){
    const [f,g,h]=v.log;
    eq([f.i,f.phase,f.game.steps,f.night,g.i,g.phase,g.game.steps,g.gloves,h.phase,h.game.steps,h.night],
      [0,'title',0,0,1,'title',0,'gloves','night',0,1]);
    assert(v.shots.every(o=>o.index>1));
    eq(hash(g),'8b3216de24d57fb703f63b93534c3b910236d4bdc978c41373c04a269eb5e403');
    assert(Object.hasOwn(initial,f.gloves));
    eq(hash(f),initial[f.gloves]);
    eq(f.draws,{omit:false,canvas:f.gloves==='gloves'?62:64,other:9,skipped:0,error:0});
    if(f.gloves==='gloves')eq([f.drawn,f.fit.lowest,f.fit.curls],[g.drawn,g.fit.lowest,g.fit.curls]);
  }
  const expected=first.gloves===b.log[0].gloves?first:{
    ...first,drawn:next.drawn,gloves:next.gloves,draws:{...first.draws,canvas:62},
    fit:{...first.fit,lowest:next.fit.lowest,curls:next.fit.curls}
  };
  eq(expected,b.log[0],'unexpected first title packet');
  eq(a.log[1],b.log[1]);
  return expected;
}
export function compare(a,b){
  const mode=b.mode,p=schedule(mode),run=mode==='run';
  for(const v of [a,b])eq([v.mode,v.commands,v.program,v.card,v.eye,v.log.length,v.device],
    [mode,sealed[mode],programs[mode],a.card,640,p.rows.length+p.ages.length,'Meta Quest 3']);
  const history=v=>({play:hash(v.log),ai:hash(v.beats),next:hash(v.nextBeats),stop:hash(v.interruption),
    count:hash(v.log.map(r=>[r.i,r.count,r.draws]))});
  const expected=opening(a,b);
  const measured=history(b),original=history(a);
  const title=[a,b].map(v=>[v.log[0].gloves,v.log[0].draws.canvas,hash(v.log[0])]);
  const suffix=hash(a.log.slice(1));
  eq(suffix,hash(b.log.slice(1)),'changed packet after first title draw');
  const predicted=expected===a.log[0]?original:history({...a,log:[expected,...a.log.slice(1)]});
  eq(measured,predicted,mode+' changed inputs, draws, poses or night');
  const turns=anchors(b,'after');eq(turns,anchors(a,'after'));
  const camera=shutter(a,b,p),changed=[];
  eq(a.shots.length,b.shots.length);
  let layers=0;
  for(const [i,prev] of a.shots.entries()){
    const now=b.shots[i],k=now.step;
    const layout=({depth,frames,...s})=>[s,frames.map(f=>[f.mode,f.frame,f.draws])];
    eq(hash(layout(now)),hash(layout(prev)),'moved scene or changed draws at '+k);
    if(lift.includes(k)){
      eq(prev.depth.test,false);
      eq(now.depth,{...prev.depth,test:now.draw.drawn});
      for(const row of [prev,now])eq(row.frames.find(f=>f.mode==='oldGrip').rgb,
        prev.frames[0].rgb,'old depth did not restore original view '+k);
    }else eq(now.depth,prev.depth);
    const diff=[];
    for(const [j,f] of prev.frames.entries()){
      const g=now.frames[j];layers++;
      if(g.rgb!==f.rgb)diff.push(g.mode);
      else eq(g.gl,f.gl);
    }
    const want=['live','held','bare',...(k===panel?['noRow']:[]),'again'];
    eq(diff,covered.includes(k)?want:[],'unexpected layer change '+mode+':'+k);
    if(diff.length)changed.push([k,diff]);
  }
  eq([a.shots.length,layers],run?[33,157]:[48,252]);
  eq(changed.map(x=>x[0]),run?[]:covered);
  return {history:measured,control:original,title,suffix,turns,original:a.shots.length,layers,changed,camera};
}
export async function check(root='out/work/trial546',log=false,sets=null){
  const {before,after}=sets??await pair(),base=prior(),{api}=await engine(),site=await candidate(root),checks={};
  try{
    for(const mode of order){
      const {v}=after.result[mode],p=schedule(mode),control=before.result[mode].v;
      const motion=compare(control,v),q=await replay(v,p,api,site,base);
      eq(q.net,{requests:126,distinct:125});eq(q.clipped,[7281]);
      eq(motion.layers,q.ending.frames);
      checks[mode]={...q,motion};
      if(log)console.log('Route',JSON.stringify(checks[mode]));
    }
    eq(checks.run.shared,checks.sneak.shared);
    eq(checks.run.journey.metres,checks.sneak.journey.metres);
    eq(checks.run.pull.map(q=>q.slice(1)),checks.sneak.pull.map(q=>q.slice(1)));
  }finally{site.site.clean();}
  return {control:before.store,store:after.store,checks};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root,...extra]=process.argv.slice(2);eq(extra,[]);
  sharp.concurrency(1);sharp.cache(false);
  const proof=await check(root,true);
  console.log('Replayed',hash(proof),hash(proof.control),hash(proof.store));
}
