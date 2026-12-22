// R583. Use the compiled game's unmodified control tape for every step.
// node tools/lib/locker-cue-check.mjs PRIOR_PREFIX CURRENT_PREFIX
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hash} from './listener-walk.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {lenses} from './court-xr-check.mjs';
import {grips} from './scaffold-xr-check.mjs';
import {itinerary,play,modes,visits} from './vigil-xr-route.mjs';
import {packets,history,walk,alternatives} from './vigil-xr-trace.mjs';
import {drawing,looking,patrol} from './vigil-xr-sight.mjs';
import {door,ending} from './vigil-xr-locker.mjs';
import {watch,stationary} from './vigil-xr-check.mjs';
import {baseline,load,candidate,checks,layers} from './locker-cue-live.mjs';
import {inspectPixels} from './locker-cue-pixels.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,rad=Math.PI/180,round=x=>+x.toFixed(6);
const entry='Left grip on the edge, pulled open: hide in here (Office locker)';
const range=(lo,hi)=>Array.from({length:hi-lo+1},(_,i)=>lo+i);

// Test the raw counters FIRST. Remove just the counted cost of the
// draw-only controls in the separate input and ordinary-photos checks.
export function schedule(raw,p){
  const log=[],shots=[],extra=[],locker=raw.mode==='locker';
  let cursor=0,cost=0,next=raw.log[0].count,gloves,actorCount;
  const idled=drawing(raw,p);
  for(const [i,r] of raw.log.entries()){
    eq(r.count,next++,'display counter '+i);
    log.push({...r,count:r.count-cost});
    const s=raw.shots[cursor];
    if(!s||s.index!==i)continue;
    assert(!s.label.startsWith('check-'));cursor++;
    eq([s.step,s.clock],[r.game.steps,r.clock]);
    for(const f of s.frames)eq(f.frame,next++,s.label+' frame');
    shots.push({...s,frames:s.frames.map(f=>({...f,frame:f.frame-cost}))});
    if(!locker||!checks.includes(i))continue;
    eq([s.parts,s.frames.map(f=>f.mask),r.cur.code,r.edgeShown],[11,[false,true,false],'H22',true]);
    const check=raw.shots[cursor++];assert(check,'missing draw group');
    eq([check.index,check.label,check.clock,check.step,check.frames.map(f=>f.omit)],
      [i,'check-'+s.label,s.clock,s.step,layers],'draw group '+i);
    for(const f of check.frames){
      const id=check.label+' '+f.omit,omit=key=>f.omit.includes(key);
      eq([f.frame,f.draws.omit,f.draws.skipped,f.draws.other,f.draws.error],
        [next++,false,0,0,0],id+' draw');cost++;
      eq([f.rig,f.head,f.torch,f.veil,f.hide,f.catch,f.edge,f.words,f.hands,f.grip,f.panel,f.feed],
        [r.rig,r.head,r.torch,r.veil,r.hide,r.catch,r.edge,r.lines,r.hand,r.bar,r.panel,r.recorder.feed],id+' pose');
      eq(f.layers,['text','handle'].map(k=>omit(k)?2**31:1),id+' layer');
      if(omit('hands')){
        gloves??=f.handParts;
        assert(Number.isSafeInteger(gloves)&&gloves>0,id+' no gloves');
      }
      if(omit('actors')){
        actorCount??=f.actorParts;
        eq([actorCount.length,actorCount[0]],[3,s.parts]);
        assert(actorCount.every(c=>Number.isSafeInteger(c)&&c>0),id+' no actors');
      }
      eq([f.handParts,f.actorParts],[omit('hands')?gloves:0,omit('actors')?actorCount:[]],id+' masks');
      if(f.omit==='restored')eq([f.gl,f.draws,f.image.rgb],[s.frames[0].gl,s.frames[0].draws,s.frames[0].image.rgb],id);
    }
    extra.push(check);
  }
  eq(cursor,raw.shots.length);eq(extra.map(s=>s.index),locker?checks:[]);
  eq(cost,locker?64:0);
  const v={...raw,log,shots},timing=packets(v,p);
  eq(idled.photos,timing.draws+cost);
  eq(next-raw.log[0].count,log.length+timing.draws+cost);
  return {v,extra,timing,draws:{...idled,cost,gloves,actorCount,displays:log.length}};
}

// Reconstruct the board's anchors, including the two half-metre steps
// after turning. The head is not locked to the board between placements.
export function placement(v,turn){
  const W=XR.words.prompt,rows=[],anchors=[],cut=[];
  const active=v.log.filter(r=>r.cur?.mode==='in'&&r.cur.code==='H22'&&r.prompt);
  eq(active.map(r=>r.i),v.mode==='locker'?range(1081,1111):[]);
  let at=null;
  for(const r of active){
    const {game:g,fit:{body:h},board:b,inside:eyes}=r,id='locker '+r.i;
    eq([r.phase,r.player.room,g.phase,g.focus,g.holding,g.tablet,r.screen,r.hide.on,r.cur.open,
      g.prompt,r.prompt,r.lines,r.edgeShown],[ 'night','office','free',{kind:'hide',i:21},-1,false,null,false,
      true,entry,entry,[entry],true],id+' prompt');
    if(!at||Math.abs(h.look-at.look)>turn||Math.hypot(h.hx-at.hx,h.hz-at.hz)>W.walkAway){
      at=h;anchors.push([r.i,round(h.look)]);
    }
    const a=at.look*rad;
    eq([b.wall,b.wide,b.high,b.fits,b.small,eyes.length],[null,W.width,W.height,true,.778688,2],id+' size');
    eq([b.x,b.y,b.z,b.yaw].map(round),
      [at.hx-W.far*Math.sin(a),at.eye+W.up,at.hz-W.far*Math.cos(a),a].map(round),id+' position');
    const margin=eyes.map(e=>{
      const {across:[l,u],down:[t,k]}=e;
      assert(e.ahead&&l<u&&t<k,id+' corners');
      const m=round(Math.min(l,t,1-u,1-k));eq(e.whole,m>0,id+' whole');
      if(turn===22)assert(m>0,id+' outside an eye');
      return m;
    });
    if(margin.some(x=>x<=0))cut.push(r.i);
    rows.push({i:r.i,step:g.steps,look:round(h.look),yaw:round(b.yaw/rad),
      lag:round(h.look-b.yaw/rad),margin,across:eyes.map(e=>e.across)});
  }
  if(!rows.length)return {anchors,rows,cut};
  eq(anchors,[[1081,465],...(turn===22?[[1083,495],[1085,525]]:[[1084,510]]),[1087,540],[1088,540]]);
  eq(cut,turn===22?[]:[1083,1086]);
  const worst=[0,1].map(e=>Math.min(...rows.map(r=>r.margin[e])));
  return {anchors,count:rows.length,cut,worst,lag:Math.max(...rows.map(r=>r.lag)),
    rows:rows.filter(r=>r.i<1089||checks.includes(r.i)||r.i===1111)};
}

function compareRow(newer,older,delta,draws,move){
  const {clock,count,board,inside,...a}=newer;
  const {clock:c,count:n,board:b,inside:e,...z}=older;
  const id='record '+older.i+' at '+older.game.steps;
  eq([clock-c,count-n],[delta,draws],id+' clock');
  eq(a,z,id+' game');
  if(move){
    assert.notDeepEqual(board,b,id+' no movement');assert.notDeepEqual(inside,e,id+' same projection');
  }else eq([board,inside],[b,e],id+' board');
}
export function unchanged(v,p,base){
  const old=base.v;
  for(const key of ['mode','query','commands','device','card','version','iwer','eye','before','first','final'])
    eq(v[key],old[key],key);
  eq([v.version,/SwiftShader/.test(v.card)],['159.0.8154.6',true]);
  eq(p.rows,base.plan.rows);eq(p.timeline,base.plan.timeline);
  eq(v.log.length,old.log.length);eq(v.beats.length,old.beats.length);
  const delta=v.log[2].clock-old.log[2].clock,offset=v.log[0].count-old.log[0].count;
  eq(v.interruption,{...old.interruption,clock:old.interruption.clock+delta});
  const moved=[],added=v.mode==='locker'?[1084,1085]:[];
  let cost=offset;
  for(const [i,r] of v.log.entries()){
    const move=v.mode==='locker'&&i>=1083&&i<=1086;
    compareRow(r,old.log[i],delta,cost,move);
    if(move)moved.push(r.game.steps);
    if(added.includes(i))cost+=3;
  }
  for(const [i,b] of v.beats.entries())eq(b,old.beats[i],'rule '+i);
  const before=placement(old,35),now=placement(v,22);
  return {moved,delta,offset,before,now,controls:hash(v.log.map(r=>r.controls)),
    callbacks:hash(v.beats),exclusions:old.log.filter(r=>r.inside?.some(e=>!e.whole)&&!before.cut.includes(r.i))
      .map(r=>[r.i,r.game.steps,r.prompt])};
}
function negative(v,p,raw,base){
  const list=[];
  function reject(label,run){
    assert.throws(run,{name:'AssertionError'},label);list.push(label);
  }
  function change(i,fn){const log=v.log.slice();log[i]=structuredClone(log[i]);fn(log[i]);return {...v,log};}
  const end=v.log.length-1;
  reject('report',()=>packets(change(end,r=>r.reports=[]),p));
  reject('counter',()=>packets(change(p.cut,r=>r.count++),p));
  if(v.mode==='stay'){
    reject('standing guard',()=>stationary(change(p.cut,r=>r.game.x++),p));
    reject('hunt',()=>stationary(change(end,r=>r.reports[0].clock='5:40 AM'),p));
    return list;
  }
  reject('old location',()=>placement(base.v,22));
  for(const e of [0,1])reject('eye '+e,()=>placement(change(1083,r=>r.inside[e].whole=false),22));
  reject('wrong words',()=>placement(change(1083,r=>r.prompt='Wait'),22));
  reject('smaller type',()=>placement(change(1085,r=>r.board.small*=.8),22));
  reject('extra use',()=>door(change(1096,r=>r.cur.held=true),p));
  reject('second pull',()=>door(change(1108,r=>r.pulses++),p));
  reject('wrong hand',()=>compareRow(change(1083,r=>r.hand[0]++).log[1083],v.log[1083],0,0,false));
  reject('slot moved',()=>compareRow(change(1087,r=>r.board.x++).log[1087],v.log[1087],0,0,false));
  const photos=raw.shots.slice(),j=photos.findIndex(s=>s.label.startsWith('check-'));
  photos[j]=structuredClone(photos[j]);photos[j].frames[0].layers[0]=1;
  reject('wrong layer',()=>schedule({...raw,shots:photos},p));
  reject('missing frame',()=>schedule({...raw,shots:raw.shots.filter((s,i)=>i!==j)},p));
  return list;
}

export async function verify(prior,prefix){
  const build=await candidate(),results=[],models={};
  try{
    const {api}=await engine();
    for(const mode of modes)models[mode]=await play(api,itinerary(mode));
    const choices=alternatives(models);
    for(const mode of visits){
      const src=prior+'-'+mode,dir=prefix+'-'+mode,base=baseline(src,mode);
      const {v:raw,plan:p,visit,observations}=load(dir,mode),ref=models[mode];
      const net=network(raw,build),{v,extra,timing,draws}=schedule(raw,p);
      const state=unchanged(v,p,base);eq(ref.plan,base.plan);
      const hands=grips(v,p),view=lenses(v),route=history(v,p,ref),{line,...travel}=walk(ref,p);
      const danger=patrol(v,p),roots=looking(v,p,ref);
      const stay=mode==='stay',cover=stay?null:door(v,p);
      const panel=stay?stationary(v,p):watch(v,p),dawn=stay?null:ending(v,p);
      const pixels=await inspectPixels(v,p,extra,dir,base,src);
      const tests=negative(v,p,raw,base);
      eq(route.clipped,[]);eq(route.callbacks,state.callbacks);eq(timing.controls,state.controls);
      results.push({mode,visit,observations,old:base.visit,tape:p.commands,program:v.program,card:v.card,
        version:v.version,net,timing,draws,state,hands,view,route,travel,cover,danger,roots,panel,dawn,pixels,tests});
    }
    return {build:build.summary,choices,results};
  }finally{build.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prior,prefix,...args]=process.argv.slice(2);
  assert(prior&&prefix);eq(args,[]);
  const report=await verify(prior,prefix);
  console.log(JSON.stringify(report));console.log('Verified Locker Cue',hash(report));
}
