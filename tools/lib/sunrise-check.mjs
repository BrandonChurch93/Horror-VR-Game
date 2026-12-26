// R708. GAME_ROOT=out/work/trial555 DIORAMA=out/work/diorama532
// node tools/lib/sunrise-check.mjs beat|hold|all
// Test the view actually sent to the device. The saved component test
// authenticates the two textures, never supplies the new player's pixels.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Matrix4} from 'three';
import sharp from 'sharp';
import {hash,sha,hz,per,rules,map} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {WORDS} from '../../src/game/input.js';
import {program,gaze} from './sunrise-head.mjs';
import {early,nights} from './sunrise-run.mjs';
import {current,candidate,delivery} from './sunrise-build.mjs';
import {play,outcome} from './daylight-latch.mjs';
import {ages,words,start,finish} from './daylight-live.mjs';
import {control,frames,sameRace,pixels,footprint,lettering} from './daylight-check.mjs';
import {narrow,saved,which,checkInset} from './daylight-panel.mjs';
import {chain} from './tent-xr-check.mjs';
import {displays} from './daybreak-check.mjs';
import {program as sprint} from './breakaway-run.mjs';
import {report} from './breakaway-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {witness} from './diorama-check.mjs';
import {awakeAt} from './recess-check.mjs';
import {matchPlay} from './lattice-check.mjs';
import {landmarks} from './crossing-play.mjs';
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const close=(x,y,e=1e-5)=>assert(Number.isFinite(x)&&Math.abs(x-y)<e,x+' vs '+y);
const d=rules.stage.dawn,doorEnd=hz*d.doors,titleAge=hz*(d.doors+d.words);
const detail={
  beat:{text:'6 AM. The chain drops from the front doors.',
    line:'Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.',
    prefix:'f3dbd51648dd14a716cda0bd9c9716f3d9483281612f09f58a9df2eaecfc082a',size:1284},
  hold:{text:'6 AM. The doors stay chained: something is still broken.',
    line:'Night 1: 6 AM came with 2 of 3 faults fixed. Still broken: a window bangs in the wind. The doors stayed chained.',
    prefix:'c1a2a77a0d5789c248422e3435751b952ba0d1401234b238647ae2376a3b56b5',size:1018}
};
const last=[2,10,per];
export function clocks(v,p){
  const {mode}=v,m=detail[mode],win=mode==='beat';
  const stats=displays(v,p,current,{seed:9,count:m.size,tape:m.prefix});
  const {log,interruption:h,final:f}=v,prior=log[h.i-1],end=log[h.i];
  const {jobs,jobsFixed,reason,caughtBy,endT,faultsAtEnd}=h.result;
  eq([h.step,h.phase,h.t,endT,h.result.win,reason,caughtBy,jobs,jobsFixed,faultsAtEnd],
    [43186,'dawn',rules.night-rules.dt,h.t,win,win?'dawn':'jobs left broken',null,
      ['J6','J2','J8'],win?3:2,win?[]:['J8']]);
  eq([prior.game.steps,prior.nightClock,prior.phase,prior.result,prior.player.room,prior.player.hidden],
    [43185,'5:59 AM','night',null,win?'lobby':'paintings',win?null:'H19']);
  eq([end.controls.n,end.screen,end.phase,end.reports.length],[1,null,'dawn',1]);
  if(win){close(prior.game.x,30);close(prior.game.z,38.5);}
  else{
    eq([prior.game.phase,prior.fit.body.hideEye,end.fit.body.hideEye,end.fit.body.lift],['hidden',1.62,null,0]);
    assert(prior.fit.body.lift!==end.fit.body.lift);
  }
  const title=['Horror VR Game',m.line,WORDS.headset.start,
    'You are the night guard. Fix what breaks, stay away from what wakes, and be here at 6 AM.',
    ...WORDS.headset.help,'Grey-box stand-ins: nothing here is final.'];
  const history=[{night:1,seed:9,win,reason,caughtBy,endT,clock:'6:00 AM',jobs,jobsFixed,
    order:v.first.order,shut:v.first.hides.shut,line:m.line}];
  const portals=[];
  for(const r of log.slice(h.i,-2)){
    const k=r.clock-h.clock,home=k>=titleAge,active=!home&&k>=words,id=mode+' +'+k;
    eq([r.result,r.reports,r.t,r.nightClock,r.game,r.player,r.actors,r.alerts,r.catch,r.caught,r.prompt],
      [h.result,history,endT,'6:00 AM',end.game,end.player,end.actors,end.alerts,null,null,null],id);
    eq([r.phase,r.isTitle,r.summaryLine,r.screen,r.title,r.closing],
      [home?'title':'dawn',home,home?m.line:'',home?'title':active?'words':null,home?title:active?[m.text]:[],active?m.text:''],id);
    const cut=!win&&k===0?1:k===0||k===titleAge?Math.max(0,1-r.controls.n/(hz*XR.dark.cut)):0;
    const fade=home?0:.85*Math.min(1,Math.max(0,(k/hz-d.doors)/.6));
    eq([r.veil.cut,r.veil.dark,r.veil.edge].map(round),[cut,Math.max(cut,fade),0].map(round),id);
    portals.push([k,r.phase,r.screen,round(r.veil.dark)]);
  }
  const [show,wait,press,release]=log.slice(-4);
  eq([show.titleSteps,wait.titleSteps,wait.clock-show.clock,wait.veil.dark],[1,hz+1,hz,0]);
  eq([wait,press,release].map(r=>[r.phase,r.controls.left.buttons[0],r.controls.n,r.game.steps,r.clock-wait.clock]),
    [['title',0,hz,h.step,0],['night',1,0,0,0],['night',0,per,per,per]]);
  for(const r of [press,release]){
    eq([r.night,r.seed,r.player.room,r.reports,r.game.phase,r.game.tablet,r.result,r.alerts,r.isTitle,r.catch,r.caught],
      [2,10,'office',history,'free',false,null,[],false,null,null]);
    close(r.game.x,map.start.x);close(r.game.z,map.start.y);
    close(r.veil.dark,1-r.game.steps/(hz*XR.dark.cut));
    chain(r,0);
  }
  eq([f.phase,f.step,f.t,f.result,f.player,f.creatures,f.faults,f.brain],['night',1,0,null,release.player,release.actors,[],null]);
  eq(v.nextBeats.map(b=>[b.step,b.witness.t,b.jobs]),[[0,0,[]]]);
  const next=[f.night,f.seed,release.game.steps];eq(next,last);
  return {stats,portals,line:m.line,next};
}

// One independent CPU replay of the complete input tape. Check the
// rule callbacks, all three pursuers, every body packet and both hands.
export async function replay(v,p){
  const {mode}=v,ref=await play(mode),{summary:s}=ref;
  if(mode==='hold')outcome(mode,ref);
  eq([s.tape,s.steps,s.calls,ref.frames.length,s.body,s.rules],
    [hash(p.rows),p.last,v.beats.length,p.rows.length-2,hash(ref.steps),hash(ref.beats)]);
  const one={...v,log:v.log.slice(0,p.rows.length)};
  const {errors,clipped}=matchPlay(one,{...p,points:landmarks('clear')},ref,awakeAt);
  const actors=witness(one,ref);
  for(const [k,value] of Object.entries(v.interruption.result))eq(value,s.result[k],mode+' '+k);
  const win=mode==='beat',cue=v.beats.at(-1).sounds.filter(q=>q.what==='dawn');
  eq(cue,[{what:'dawn',chain:win}]);
  const grip=[31676,31681,31712].map(k=>{
    const r=one.log.find(r=>r.game.steps===k),q=ref.window.find(o=>o.k===k);
    eq(r.windowSignal,q.signal);
    eq(r.windowPart.parts.map(t=>t.body),['window_leaf@J8','window_latch@J8']);
    return [k,r.controls.left.buttons[1],q.worked,q.fixed,q.signal.set];
  });
  eq(grip.map(x=>x[1]),[1,win?1:0,0]);
  if(!win){
    for(const q of grip)eq(q.slice(2,4),[2.75,-1]);
    for(const r of one.log.slice(1017))eq([r.game.phase,r.player.hidden,r.game.steps>=33081],['hidden','H19',true]);
  }
  return {steps:s.steps,rules:s.calls,body:s.body,events:s.rules,actors,errors,clipped,grip,cue};
}

export async function measure(group,before){
  const {v,observations,store}=group,{mode}=v,win=mode==='beat';
  const p=program(mode),m=detail[mode],h=v.interruption;
  eq(hash(before.store),control);eq(v.summary,current);
  const flow=clocks(v,p),same=win?sameRace(v,before.v):null;
  eq(observations.filter(o=>o.s.age!==undefined).map(o=>o.s.age),ages);
  for(const o of observations)frames(o);
  const lab=saved(narrow);eq(sha(read(narrow)),'27901872481ee35555f6c095bfde51cafcdada1d88926cf4adbb4c54b3477cbd');
  eq([lab.ids,lab.control,lab.visit],[delivery.blobs,control,before.visit]);
  const proto=lab.layouts.compact[win?'fall':'locked'];
  const texture=which(group,words).s.display.texture,ink=await lettering(texture);
  // The two-repair canvas was originally measured in the lab, not in
  // a live loss. Its complete RGBA PNG must agree with that signed copy.
  const {backing,...face}=proto.ink;eq(ink,face);ink.backing=backing;
  if(win)await checkInset(texture,which(before,words).s.display.texture,ink);
  eq(ink,proto.ink);
  const rows=[],first=chain(v.log[h.i-1],0);
  const dawn=observations.filter(o=>o.r.phase==='dawn');
  for(const {s,r,b} of dawn){
    const k=s.age??0,active=k>=words,t=s.display,{yaw,down}=gaze(mode,k);
    close(r.head.pitch,-down);close(yaw? r.head.yaw:Math.abs(r.head.yaw),180-yaw);
    close(r.head.y,1.62);close(r.head.roll,0);close(r.rig.yaw,180);
    eq([s.chain.matrices,s.chain.count,s.chain.world],[r.links,337,new Matrix4().toArray()]);
    const link=chain(r,win?k:0);
    if(!win)eq(link.hash,first.hash);
    const [x,y,z]=r.links.slice(156,159),a=r.head;
    const lockPitch=Math.atan2(a.y-y,Math.hypot(x-a.x,z-a.z))*180/Math.PI;
    if(win&&k>=96&&k<=finish)close(lockPitch,down);
    eq([t.visible,t.key,t.lines],[active,r.screen,active?[m.text]:[]]);
    if(active){
      eq(sha(t.texture),sha(texture));eq([t.at.fits,t.at.wide,t.at.high,t.at.small],[true,1.6,.9,1]);
      eq(t.world.slice(12,15),[t.at.x,t.at.y,t.at.z]);
      close(t.at.x,30);close(t.at.y,a.y+.125);close(t.at.z,r.rig.z+2);
    }else eq([t.texture,t.world],[null,null]);
    if(win&&k<=90){
      const old=before.observations.find(o=>o.r.phase==='dawn'&&(o.s.age??0)===k);
      eq(s.draw.eyes,old.s.draw.eyes);
      for(const layer of ['emptyDoors',active?'noBoard':'live'])eq(sha(b[layer]),sha(old.b[layer]),mode+' '+k+' '+layer);
    }
    let eyes=[];
    if(r.veil.dark===1){
      eq([mode,k,t.visible],['hold',0,false]);
      assert(!b.live.some(Boolean)&&b.live.equals(b.emptyDoors));
    }else eyes=s.draw.eyes.map((lens,e)=>{
      const q=pixels(b,e,active?[footprint(lens,t.world,ink)]:[]);
      eq([q.shared,q.absent,q.dim,q.extra,q.signal,q.kept],[0,0,0,0,q.base,1],mode+' +'+k+' eye '+e);
      if(active){
        const {board,text,gap}=q.fit[0];
        assert(q.face>0&&board>0&&text>0&&gap>0,JSON.stringify([mode,k,e,q]));
        if(k<=doorEnd)assert(q.letters>0);
      }else eq(q.face,0);
      return q;
    });
    rows.push({k,down,yaw,lockPitch:round(lockPitch),dark:round(r.veil.dark),first:link.first,lock:link.lock,eyes});
  }
  const at=k=>rows.find(q=>q.k===k);
  eq([at(start).first,at(finish).first],[1.15,win?.05:1.15]);
  if(win){
    assert(at(start+1).first<1.15&&at(finish-1).first>.05);
    eq(at(words).eyes.map(q=>q.area),[903,898]);
  }else assert(rows.every(r=>r.first===1.15));
  const active=rows.filter(q=>q.k>=words),eyes=active.flatMap(r=>r.eyes);
  eq([rows.length,active.length,eyes.length],[26,21,42]);
  const min=Object.fromEntries(['board','text','gap'].map(k=>[k,Math.min(...eyes.map(q=>q.fit[0][k]))]));
  const titles=observations.filter(o=>o.r.phase==='title');
  eq(titles.map(o=>o.s.age),[titleAge,titleAge+hz]);
  for(const {s,r} of titles){
    const t=s.display;
    eq([t.visible,t.key,t.lines,t.lines[1],t.at.fits],[true,'title',r.title,m.line,true]);
    close(t.at.y,r.head.y-.05);close(t.at.wide,2.88);close(t.at.high,1.62);
    chain(r,0);
  }
  if(win)for(const [i,o] of observations.slice(-4).entries()){
    const prior=before.observations.at(i-4);
    eq([o.s.display,sha(o.b.live)],[prior.s.display,sha(prior.b.live)]);
  }
  return {mode,visit:group.visit,archive:hash(store),flow,same,ink,rows,min,eyes:eyes.length,
    clear:active.filter(r=>r.dark===0).length*2,shared:eyes.reduce((n,e)=>n+e.shared,0),
    area:eyes.reduce((n,e)=>n+e.area,0),title:sha(titles.at(-1).s.display.texture)};
}
export async function check(mode){
  assert(['beat','hold','all'].includes(mode));
  const both=mode==='all',data=await nights(both?'hold':mode),site=await candidate(process.env.GAME_ROOT||process.cwd());
  const result={};
  try{
    if(both){
      const {store,v,visit}=await early();
      const play=report(v,sprint('rush'),current);
      eq(play.next,last);
      result.rush={archive:hash(store),visit,net:network(v,site),play};
      console.log('Catch',hash(result.rush),JSON.stringify(result.rush));
    }
    for(const group of both?[data.beat,data.group]:[data.group]){
      const {v}=group,id=v.mode,p=program(id);
      const net=network(v,site),stats=await measure(group,data.before);
      console.log('View',id,hash(stats),JSON.stringify(stats));
      const run=await replay(v,p);
      result[id]={net,run,stats};
      console.log('Played',id,hash(result[id]),JSON.stringify({net,run,margin:stats.min,eyes:stats.eyes,clear:stats.clear,
        area:stats.area,shared:stats.shared,next:stats.flow.next}));
    }
    console.log('Checked',mode,hash(result));return result;
  }finally{site.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);await check(process.argv[2]??'all');
}
