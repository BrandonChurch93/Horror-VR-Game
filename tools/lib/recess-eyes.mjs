// R696. Live pixels only for the player views. The stopped comparisons
// account for the grip, the stand-in and the hide mask separately.
// node tools/lib/recess-eyes.mjs [out/work/recess543]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {Box3,Matrix4,Ray,Vector3} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {sha,hash,hz} from './listener-walk.mjs';
import {feeds,plane} from './tablet-motion-pixels.mjs';
import {readTablet} from './crossing-check.mjs';
import {checkAt} from './awning-route.mjs';
import {from} from './bolt-route.mjs';
import {fault} from './wick-exit.mjs';
import {phone,strip,difference} from './awning-eyes.mjs';
import {ink} from './shrine-eyes.mjs';
import {direction} from './hasp-eyes.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {contrast} from './xr-booth-meter.mjs';
import {endAge} from './daybreak-live.mjs';
import {order,schedule} from './recess-live.mjs';
import {split,check} from './recess-route.mjs';
import {open,report} from './recess-run.mjs';

const eq=assert.deepStrictEqual,n=640,sides=[0,1],round=x=>+x.toFixed(6);
const clear='Nothing broken right now.';
// strip.overlap measures the words of the exit prompt, not the exit
// grip. Match the second line's unchanged pixels to the idle grey and
// the projected inner box independently. No grip-only omission exists
// on this particular shot, so this is not a count of lost letters.
export function repairLine(o,e){
  const {s,r,b}=o,a=strip(o,e),eye=s.draw.eyes[e],edge=r.edge;
  eq([a.whole,edge.code,edge.mode,edge.kind,edge.held,edge.spent,r.inner],
    [true,'H19','out','soft',false,false,edge.handle]);
  const {long,thick}=XR.way.bar,camera=new Matrix4().fromArray(eye.view);
  const shape=new Box3().setFromCenterAndSize(new Vector3(...r.inner),new Vector3(thick,long,thick));
  const world=camera.clone().multiply(new Matrix4().fromArray(eye.proj).invert());
  const ray=new Ray(new Vector3().setFromMatrixPosition(camera)),hit=new Vector3();
  const {inside,box:[l,t,right,bottom]}=plane(eye,s.draw.faces.strip,n);
  let projected=0,matched=0;
  for(let y=Math.floor(t);y<Math.ceil(bottom);y++)for(let x=Math.floor(l);x<Math.ceil(right);x++){
    const uv=inside(x,y);if(!uv||Math.floor(4*uv[1])!==1)continue;
    ray.direction.set(2*(x+.5)/n-1,1-2*(y+.5)/n,.5).applyMatrix4(world).sub(ray.origin).normalize();
    if(!ray.intersectBox(shape,hit))continue;
    projected++;
    const j=3*((2*y+e)*n+x);
    if([b.live,b.noTablet,b.bare].every(rgb=>rgb.readUIntBE(j,3)===0x8a8f96))matched++;
  }
  return {...a,grip:{projected,matched}};
}
export function tablet(v,p){
  // Do not count the Office after starting the second night as a
  // continuation of the old display or a new photograph of the screen.
  const take=v.interruption.i,log=v.log.slice(0,take);
  const first={...v,log,shots:v.shots.filter(s=>s.index<take)};
  const pairs=p.windows,expected=pairs.flatMap(([a,b])=>[a,b-1]),passes=[];
  const opened=log.filter(r=>r.controls.left.buttons[4]).map(r=>r.game.steps);
  eq(opened,pairs.flat());
  const after=log.filter(r=>r.game.steps>split);
  if(p.caught){
    // Lost before the planned X press. No photographed LCD on this
    // path. Still check all eight earlier exposures on the actual rig.
    assert(after.every(r=>!r.game.tablet&&!r.tablet&&!r.tabletWords));
    eq(first.shots.filter(s=>s.draw.drawn),[]);
    const times=feeds({...first,cams:v.cameras},passes);
    eq(times,expected);eq(times.length,8);
    return {times,passes,strips:[]};
  }
  const notice=k=>k<checkAt?'Broken: Motion sensor (Armour hall)':k<from?phone:
    k<fault||k>=check?clear:'Broken: Window (Paintings)';
  const shown=check+hz-1;
  const lcd=readTablet(first,pairs,expected,notice,passes,[shown]);
  eq(lcd.times.slice(-2),[check,shown]);
  const r=after.find(t=>t.game.steps===shown);
  eq([r.game.phase,r.player.hidden,r.tabletWords.jobs,r.tabletWords.sheet,r.outage],
    ['hidden','H19',[],clear,false]);
  eq(lcd.strips,[[shown,r.t,9,[r.nightClock+'    Camera 1 of 9: Lobby',clear]]]);
  return {...lcd,passes};
}

function range(b,e){
  let peak=0,lit=0,bright=0;
  for(let y=0;y<n;y++){
    const j=3*n*(2*y+e);
    for(let i=j;i<j+3*n;i+=3){
      const m=Math.max(b[i],b[i+1],b[i+2]);
      peak=Math.max(peak,m);lit+=+(m>0);bright+=+(m>=128);
    }
  }
  return [peak,lit,bright];
}
// A net pixel count can hide simultaneous gains and losses. Compare
// individual changed pixels on each side of the stopped mask test.
function lining(b,e,head,body){
  const {live,pursuer,unlined:a,unlinedEmpty:c}=b;
  const q=compareEye(a,c,n,e,head),diff=(x,y,j)=>x[j]!==y[j]||x[j+1]!==y[j+1]||x[j+2]!==y[j+2];
  let gained=0,lost=0,common=0;
  for(let y=0;y<n;y++)for(let j=3*n*(2*y+e),stop=j+3*n;j<stop;j+=3){
    const old=diff(live,pursuer,j),now=diff(a,c,j);
    if(old&&now)common++;
    else if(old)lost++;else if(now)gained++;
  }
  eq([body.changed,q.changed],[common+lost,common+gained]);
  return {changed:q.changed,strong:q.strong,head:q.headStrong,common,gained,lost};
}
function actor({s,r,b},p){
  const fig=r.figures[s.actor];
  eq([fig.name,s.actor,r.actors[s.actor].id],[p.caught?'listener':'statue',p.enemy,fig.name]);
  const grid=contrast(b.live,b.pursuer,n);
  const eyes=sides.map(e=>{
    const head=s.head[e],body=compareEye(b.live,b.pursuer,n,e,head);
    const diff=difference(b.live,b.pursuer,e);
    eq([diff.pixels,diff.box],[body.changed,body.box]);
    assert(body.changed>=body.strong&&body.projected>=body.inside&&body.inside>=body.headStrong);
    const {changed,strong,projected,headStrong,box}=body;
    const opening=b.unlined?lining(b,e,head,body):null;
    return {changed,strong,projected,headStrong,box,blocks:grid[e].changed,
      delta:grid[e].meanDifference,clears:grid[e].clears,opening};
  });
  return {who:fig.name,mode:r.actors[s.actor].mode,at:fig.at.map(round),
    angle:direction(r.head,fig),eyes};
}
export function sample(o,p){
  const {s,r,b}=o,k=s.step,age=s.age??0,id=[p.mode,k,age].join(':');
  eq([s.index,r.game.steps,s.draw.mode,s.frames[0].mode,s.frames[0].frame,s.clock,r.views],
    [r.i,k,'moving','live',r.count,r.clock,2],id);
  eq(s.frames.map(f=>[f.mode,f.rgb]),Object.entries(b).map(([key,v])=>[key,sha(v)]),id);
  const compare=r.night===1&&(r.phase==='night'||r.phase==='caught'&&!r.caught.black);
  if(compare)assert(b.live.equals(b.held)&&b.held.equals(b.again),id+' not restored');
  else eq(Object.keys(b),['live']);
  eq([!!b.pursuer,!!s.head,!!b.clear,!!b.unlined,!!b.unlinedEmpty],
    [compare&&!s.draw.drawn,compare&&!s.draw.drawn,s.draw.drawn,
      p.recess.opening.includes(k),p.recess.opening.includes(k)],id);
  const tone=sides.map(e=>range(b.live,e));
  const cut=!!r.caught?.black||r.veil.dark===1&&r.screen!=='title';
  if(cut)eq(tone,[[0,0,0],[0,0,0]],id+' expected black');
  if(r.screen==='title')assert(tone.every(a=>a[2]>0),id+' no title');
  const body=b.pursuer?actor(o,p):null;
  const text=b.bare?sides.map(e=>ink(b,e,n)):null;
  const edge=p.recess.grip.includes(k);
  eq([!!b.edgeOnlyOut,!!b.glovesOut],[edge,edge],id);
  let handle=null,lcd=null;
  if(edge){
    eq([s.hands,r.cur.code,r.cur.held,r.edge.handle,r.cur.spent],
      [2,'H19',true,r.bar,k===p.opts.slide]);
    eq(s.edgeWorld.slice(12,15).map(round),r.bar.map(round));
    handle={mm:round(r.cur.d*1000),grip:sides.map(e=>difference(b.live,b.edgeOnlyOut,e)),
      hands:sides.map(e=>difference(b.live,b.glovesOut,e))};
  }
  if(s.draw.drawn){
    eq([p.caught,k,r.game.tablet,r.player.hidden,s.draw.strip[1]],[false,33060,true,'H19',clear]);
    lcd=sides.map(e=>repairLine(o,e));
  }
  return {k,age,t:r.t,phase:r.phase,cover:r.game.phase,room:r.player.room,screen:r.screen,
    dark:round(r.veil.dark),cut,night:r.night,clock:r.nightClock,live:s.frames[0].rgb,
    lens:hash(s.draw.eyes),tone,text,body,handle,lcd};
}

// Baselines for this exact recording, not targets for later art. A
// combined eye count could pass if one lens lost the entire threat.
export function sight(seen,p){
  const visible=p.caught?[12,22,27,42,72,84].map(age=>[p.last,age]):
    [37891,37921,37936,37951,37981,38026].map(k=>[k,0]);
  const key=q=>[q.k,q.age],actors=seen.filter(q=>q.body);
  const grips=seen.filter(q=>q.handle),screens=seen.filter(q=>q.lcd);
  eq(grips.map(q=>q.k),p.recess.grip);
  eq(screens.map(q=>q.k),p.caught?[]:[check+hz-1]);
  for(const e of sides){
    eq(actors.filter(q=>q.body.eyes[e].changed>0).map(key),visible);
    eq(actors.filter(q=>q.body.eyes[e].headStrong>0&&q.body.eyes[e].clears).map(key),visible);
    for(const q of grips){
      assert(q.handle.grip[e].pixels>0&&q.handle.hands[e].pixels>0);
      assert(q.text[e].bright>0&&q.text[e].overlap===0);
    }
    for(const {lcd} of screens){
      const a=lcd[e];
      assert(a.whole&&a.tilesWhole&&a.changed>0&&a.lit>0&&!a.overlap);
      // Known obstruction in the R696 baseline, not a success criterion
      // for the next game build. Check each lens without pooling them.
      eq([a.grip.projected,a.grip.matched,a.samples-a.changed],e?[310,305,305]:[333,327,327]);
      eq(a.buttons.length,9);assert(a.buttons.every(n=>n>0));
      eq(a.blocked,Array(9).fill(0));
    }
  }
  return visible;
}
export function inspect({v,observations},p,log=false,expected=undefined){
  const result=report(v,p,expected),screen=tablet(v,p);
  const seen=observations.map(o=>sample(o,p)),at=(k,age=0)=>{
    const row=seen.filter(a=>a.k===k&&a.age===age);eq(row.length,1);return row[0];
  };
  const end=p.last,limit=endAge[p.phase],wait=at(end,limit+hz),release=at(15,limit+hz+15);
  eq([at(end-1).phase,at(end).phase,wait.screen,wait.dark,at(0,limit+hz).night,release.night,
    release.room],['night',p.phase,'title',0,2,2,'office']);
  assert(wait.tone.every(a=>a[2]>0)&&release.tone.every(a=>a[1]>0));
  if(p.caught){
    eq([0,1,6,12,22,27,42,72,84,85,145,179].map(a=>at(end,a).cut),
      [false,false,false,false,false,false,false,false,false,true,true,true]);
  }else{
    eq([at(end-1).clock,at(end).clock,at(end).cut,at(end,180).screen],
      ['5:59 AM','6:00 AM',true,'words']);
    for(const age of [60,90,120,180,210,240])assert(at(end,age).tone.every(a=>a[1]>0));
  }
  const raw=seen.filter(q=>q.body),through=raw.filter(q=>q.body.eyes.every(x=>x.changed));
  eq(through.map(q=>[q.k,q.age]),sight(seen,p));
  const samples=raw.map(({k,age,t,body:{angle,eyes}})=>
    [k,age,t,angle.degrees,angle.metres,...eyes.map(a=>[a.changed,a.strong,a.projected,a.headStrong,a.blocks,a.clears])]);
  const grips=seen.filter(q=>q.handle).map(o=>[o.k,o.handle,o.text]);
  const open=raw.filter(q=>q.body.eyes[0].opening).map(o=>[o.k,...o.body.eyes.map(a=>a.opening)]);
  const findings={mode:p.mode,shots:seen.length,hash:hash(seen),screen,grips,open,samples,
    both:through.map(q=>[q.k,q.age]),tablet:seen.filter(o=>o.lcd).map(o=>o.lcd),
    cuts:seen.filter(q=>q.cut).map(q=>[q.k,q.age]),title:wait.tone,
    line:result.line,office:release.tone,next:result.next};
  if(log)console.log('Eyes',JSON.stringify(findings));
  return {seen,findings};
}
export async function audit(dir,log=false){
  const {result,store}=await open(dir),proof={};
  for(const m of order)proof[m]=inspect(result[m],schedule(m),log);
  const anchors=m=>proof[m].seen.slice(0,3).map(a=>[a.k,a.live,a.lens]);
  eq(anchors('run'),anchors('sneak'));
  eq(proof.run.findings.screen.times,proof.sneak.findings.screen.times.slice(0,8));
  return {store,proof};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const a=await audit(process.argv[2],true);
  console.log('Views',hash(a),hash(a.store));
}
