// R606. Continue from the same successful J1 inputs, not a saved spawn.
// node tools/lib/trolley-gap-check.mjs ONE GAP
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,map,rules,per} from './listener-walk.mjs';
import {candidate} from './passage-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {rawGrips,shift} from './tree-xr-device.mjs';
import {XR} from '../../src/xr/numbers.js';
import {bearings} from './trolley-pass-check.mjs';
import {engine} from './dock-throw-replay.mjs';
import {tape,from,edge} from './trolley-cover.mjs';
import {plan,followGap} from './trolley-gap.mjs';
import {schedules,saved} from './trolley-stride-live.mjs';
import {reference} from './trolley-stride-replay.mjs';
import {compare,packets,tracking,cabinet,leave,sight,warnings} from './trolley-stride-check.mjs';
import {check as inspectEyes} from './trolley-stride-eyes.mjs';
import {clockText} from '../../src/game/session.js';

const eq=assert.deepStrictEqual,clear='Nothing broken right now.';
const at=(v,k)=>v.log.find(r=>r.game.steps===k);
const change=(a,i,b)=>a.map((q,j)=>j===i?{...q,...b}:q);
const distance=(a,b)=>Math.hypot(...a.map((q,i)=>q-b[i]));

// The only changes before the new walk are which writes into the
// on-screen buffer are saved, the added page observation, the absolute
// XR origin and the picture counter (extra stopped redraws).
export function throughRepair(v,one){
  eq([one.mode,one.commands,one.log.length,one.log.at(-1).game.steps],['one',tape,450,from]);
  eq([v.query,v.first,v.before,v.summary,v.script],[one.query,one.first,one.before,one.summary,one.script]);
  eq(v.beats.slice(0,one.beats.length),one.beats);
  const state=({clock,count,draws,page,...a})=>a;
  let canvas=0,other=0;
  for(const [i,r] of one.log.entries()){
    const q=v.log[i],id='repair prefix '+i;
    eq(r.controls,q.controls,id);
    eq(r.clock-one.log[2].clock,q.clock-v.log[2].clock,id+' clock');
    eq(q.page,null);
    if(!i){
      for(const t of [q,r]){
        eq([t.phase,t.game.steps,t.pulses,t.drawn.drawn],['title',0,0,t.gloves]);
        assert(['blocks','gloves'].includes(t.gloves));eq(t.draws.canvas,t.gloves==='blocks'?64:62);
      }
      continue;
    }
    eq(state(q),state(r),id);
    const draws=({draws:d})=>[d.canvas+d.skipped,d.other];
    eq(draws(q),draws(r),id+' render commands');
    canvas+=draws(r)[0];other+=draws(r)[1];
  }
  const end=x=>x.shots.find(q=>q.label==='step-'+from);
  const a=end(one),b=end(v);
  eq([a.display.identical,b.display.identical],[true,true]);
  eq(a.display.gl,b.display.gl);eq(a.frames.map(f=>f.image),b.frames.map(f=>f.image),'repair RGB');
  return {packets:one.log.length,callbacks:one.beats.length,canvas,other,live:a.frames[0].image.rgb,
    steps:from,commands:hash(v.log.slice(0,450).map(q=>q.controls))};
}

// A soft grip uses travel, unlike the take-and-release trolley edge.
// Keep the first request, rule boundary and drawable frames separate.
export function secondGrip(v,p,ref){
  const L=p.labels,h=map.hides[6],a=at(v,L.reachEdge),b=at(v,L.takeEdge);
  eq([h.code,a.cur.code,a.cur.kind,a.cur.rest,a.cur.way,a.cur.need,a.near],
    ['H7','H7','soft',edge.rest,edge.way,edge.need,true],'boiler target');
  // The planner placed the upright controller ray at the edge, not the
  // grip centre. Check the two transforms independently of way.near.
  const world=(r,[x,y,z])=>{
    const theta=r.game.yaw*Math.PI/180,c=Math.cos(theta),s=Math.sin(theta);
    return [r.game.x+x*c+z*s,y,r.game.z+z*c-x*s];
  };
  const rayMiss=distance(world(a,a.controls.left.pos),edge.rest),miss=distance(a.hand,edge.rest);
  assert(rayMiss<2e-7,'controller origin missed the edge');
  const offset=shift('left');
  assert(Math.abs(miss-Math.hypot(...offset))<2e-7&&miss<XR.way.grip,'grip centre offset');
  eq([a.hand,b.hand,b.near],[a.hand,a.hand,true]);
  eq([a.cur.held,b.cur.held,a.pulses,b.pulses,a.controls.left.buttons[1],b.controls.left.buttons[1]],
    [false,true,2,2,0,1],'fresh left grip');
  const rows=[],phases=[],prompts=[];
  for(const r of v.log.slice(450)){
    const {game:g,cur:c}=r,k=g.steps;
    eq([g.torch,g.cam,g.room??r.player.room,r.breaker.dark,r.breaker.panel.held],
      [false,0,'plant',false,false],'plant display '+k);
    if(phases.at(-1)?.[1]!==g.phase)phases.push([k,g.phase,g.hidden]);
    if(prompts.at(-1)?.[1]!==r.prompt)prompts.push([k,r.prompt]);
    eq(r.pulses,k<L.drawnEdge?2:3,'single draw request '+k);
    if(k>=L.reachEdge&&k<=L.drawnEdge){
      eq([c.code,c.kind,c.rest,c.way,c.need,c.held],['H7','soft',edge.rest,edge.way,edge.need,k>L.reachEdge]);
      const pad=r.controls.left;
      eq(pad.rot,[0,0,0,1]);
      const expected=world(r,pad.pos.map((q,i)=>Math.fround(q+offset[i])));
      assert(distance(r.hand,expected)<2e-7,'grip transform '+k);
      const d=r.hand.reduce((sum,x,i)=>sum+(x-edge.rest[i])*edge.way[i],0);
      const travel=c.held?Math.max(0,Math.min(c.need,d)):0;
      assert(Math.abs(c.d-travel)<2e-7&&distance(r.hand,edge.rest.map((x,i)=>x+travel*edge.way[i]))<XR.way.hold,'edge travel '+k);
      eq(c.spent,k===L.drawnEdge,'spent grip '+k);
      rows.push([k,d,c.d,c.spent,r.pulses]);
    }
    if(g.phase==='hidden')eq([r.player.hidden,g.hidden,r.pulses],['H7',6,3]);
  }
  eq(rows.length,8);
  assert(rows.at(-2)[1]<edge.need&&rows.at(-1)[1]>=edge.need);
  eq(ref.summary.uses.filter(u=>u[0]>from),[[7788,'free']]);
  eq(ref.summary.changes.filter(u=>u[0]>from).map(([k,,s])=>[k,s]),[[7801,'entering'],[7876,'hidden']]);
  eq(phases.map(([k,s])=>[k,s]),[[p.timeline[450].k,'free'],[7807,'entering'],[7882,'hidden']]);
  const steps=ref.steps.slice(from),walking=steps.filter(x=>x[4]==='sneak');
  eq(walking.length,336);
  const movement=steps.reduce((sum,q,i)=>sum+distance(q.slice(0,2),ref.steps[from+i-1].slice(0,2)),0);
  const beats=v.beats.filter(q=>q.step>=from),seen=beats.flatMap(q=>q.track.filter(c=>c.awake&&
    (c.sees||c.heard===q.witness.t)).map(c=>[q.witness.t,c.id,c.mode]));
  eq(seen,[]);
  const events=ref.events.filter(e=>e.step>=from);
  const hide=events.find(q=>q.type==='hide'),prev=v.beats[hide.step/per-1];
  eq([hide.step,hide.hide,hide.forced],[7875,'H7',prev.track.some(c=>c.awake&&c.path<=20)]);
  const tail=v.log.at(-1);
  eq([tail.game.steps,tail.game.phase,tail.player.hidden,tail.game.tablet,tail.tabletState,v.final.result],
    [8369,'hidden','H7',false,false,null]);
  return {rayMiss,miss,offset,reach:XR.way.grip,rows,phases,prompts,events,movement,walking:walking.length,seen,
    last:[tail.t,tail.game.x,tail.game.z],pulses:ref.summary.uses.filter(u=>u[0]>from)};
}

// The slab is still visible for a short time *after* X lowers it.
// Reading the game toggle alone gives the wrong result at that display.
export function page(v,p){
  const L=p.labels,pressed=[],pages=[];
  for(const r of v.log.slice(450)){
    const k=r.game.steps,up=k>=L.tabletUp&&k<=L.readingTablet,lower=k===L.tabletDown;
    if(r.controls.left.buttons[4])pressed.push(k);
    const {shown,eyes}=r.boardState;
    eq([r.game.tablet,r.tabletState,shown,!!eyes,!!r.page],[up,up||lower,up?0:-1,up||lower,up||lower]);
    if(!up&&!lower)continue;
    const {words,tiles,face,feed,onGlove}=r.page;
    eq([r.player.hidden,r.game.cam,onGlove],['H7',0,true]);
    const clock=clockText(r.t,rules.night);
    eq(words,up?{clock,camera:1,cameras:9,name:'Lobby',sheet:clear,
      lines:[clock+'    Camera 1 of 9: Lobby',clear],jobs:[],noPicture:null}:null,'tablet message '+k);
    eq(tiles.map(t=>[t.cam,t.number,t.name,t.shown]),map.cams.map((c,i)=>[i,i+1,c.name,up&&i===0]),'tiles '+k);
    assert(face.strip&&face.tiles&&feed.drawn>0&&feed.calls>0&&feed.triangles>0);
    eq(feed.across,map.cam_fov);
    eq(eyes.map(e=>e.front),[true,true]);
    if(up&&k>L.tabletUp)assert(eyes.every(e=>e.worst>0&&e.worst<1),'raised outside eyes '+k);
    pages.push({k,t:r.t,lines:words?.lines??null,feed,eyes,whole:eyes.every(e=>e.worst<=1)});
  }
  eq(pressed,[8008,8129]);eq(pages.map(a=>a.k),[8008,8068,8128,8129]);
  const rulesUp=v.beats.filter(q=>q.input.tablet).map(q=>q.step);
  eq(rulesUp,[8010,8025,8040,8055,8070,8085,8100,8115]);
  return {pressed,rulesUp,pages};
}

export async function verify(first,dir){
  const {api}=await engine(),p=await plan(),item=saved(dir,p),{v,visit,observations}=item;
  const prev=saved(first,(await schedules()).one),build=await candidate();
  let net;
  try{network(prev.v,build);net=network(v,build);}finally{build.site.clean();}
  const timing=packets(v,p),grips=rawGrips(v,p),head=tracking(v),prefix=throughRepair(v,prev.v);
  const ref=await reference(api,p,followGap),route=compare(v,p,ref),lever=cabinet(v,p,ref);
  const out=leave(v,p),dark=sight(v),cues=warnings(v),roots=bearings(v,p,ref);
  const hand=secondGrip(v,p,ref),tablet=page(v,p);
  const edit=(i,q)=>({...v,log:change(v.log,i,q)});
  const grab=at(v,7792),r=at(v,8128),x=r.page;
  const reach=at(v,p.labels.reachEdge);
  assert.throws(()=>secondGrip(edit(reach.i,{hand:edge.rest}),p,ref),/grip centre offset/);
  assert.throws(()=>secondGrip(edit(grab.i,{hand:grab.hand.map(x=>x+.001)}),p,ref),/grip transform/);
  assert.throws(()=>throughRepair(edit(448,{prompt:'wrong'}),prev.v),/repair prefix/);
  assert.throws(()=>secondGrip(edit(grab.i,{pulses:2}),p,ref),/single draw request/);
  assert.throws(()=>page(edit(r.i,{page:{...x,words:{...x.words,sheet:'wrong'}}}),p),/tablet message/);
  assert.throws(()=>page(edit(r.i,{page:{...x,tiles:x.tiles.slice(1)}}),p),/tiles/);
  assert.throws(()=>page(edit(r.i,{boardState:{...r.boardState,eyes:change(r.boardState.eyes,1,{worst:1.1})}}),p),
    /raised outside eyes/);
  const {summary,views}=await inspectEyes(item,dir);
  eq(views[0].liveRGB,prefix.live);eq(views.length,20);
  return {visit,observations,program:v.program,one:prev.visit,tape:v.commands,net,timing,grips,head,prefix,route,
    lever,out,dark,cues,roots,hand,tablet,summary,views,body:ref.summary.body,rules:ref.summary.rules};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [one,dir,...extra]=process.argv.slice(2);eq(extra,[]);assert(one&&dir);
  const r=await verify(one,dir);
  for(const q of r.views)console.log('Player pair gap',JSON.stringify(q));
  console.log('Boiler visit',JSON.stringify({...r,views:undefined}));
  console.log('Boiler proof',hash(r));
}
