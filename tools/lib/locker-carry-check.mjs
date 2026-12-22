// R595. Read the controller, the carried object, the actual door requests
// and the night's response separately. The view goes dark on entry: it
// cannot tell us on its own whether the object kept moving or was heard.
// node tools/lib/locker-carry-check.mjs LEFT RIGHT [OLD_THROW THROW OUTSIDE]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {load} from './cover-audit.mjs';
import {common,transition,rules,near,angle,same} from './hiding-first.mjs';
import {hands,opposite,plan} from './cover-plan.mjs';
import {observe} from './locker-gap-live.mjs';
import {design,script} from './locker-carry-live.mjs';
import {program} from './cover-sample.mjs';
import {sha,hash} from './listener-walk.mjs';
import {unpack} from './van-xr-pixels.mjs';

const eq=assert.deepEqual,round=v=>+v.toFixed(5),gameRules=JSON.parse(readFileSync('config/rules.json'));
const before={game:'d70c37a91a4fbaaad08e9a291e220a14e017d4e3',tree:'c701a0101e1e74a7d668eaac812c81ec9f63361f',
  asset:'assets/index-BYUcu2ws.js',js:'c2cd767c886479eceea1671791429e863f57fd225729b33db8104a4d279fae8c',
  html:'af90232e13c4e82a50fdba979bb7c49102d310ee4d0fe530b68a9f796a306e8a',files:130,
  manifest:'072e5cfe1ceaf26398e5886f94ed6c9b4969330244bc9b97923037b8041a8dbc'};
const after={game:'17746868d24a2a05cd4ab08765e1429b439e9e01',tree:'13c4212750522bc626f5cfc764f6d38604ff9679',
  asset:'assets/index-CGlKRK6u.js',js:'01bace74e3a5a9139d74e9eaf89dc08968e4e3f6d1f2a8f1286324e88b404678',
  html:'2bf58d381fcf59c6699cbda462bdd4fc83fd57fbeaf8aea2b021c760e3afa2ac',files:130,
  manifest:'9e9a97fd5a8693b46eb3c349bb7e748e19793c7d4c380340a5aa83d9b6465a92'};
const inputs=f=>[f.n,f.sticks,f.pos,f.pad,f.triggerValue,f.trace,f.head,f.beam,f.light];
const at=f=>[f.x,f.z],distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));

function sample(f,hand,offset,take){
  const lost=f.missing==='source',ray=f.missing==='ray';
  eq(f.pad,{connected:!lost,sources:lost?[opposite(hand)]:hands,squeeze:lost?null:f.squeeze,
    physical:lost?0:f.squeeze,same:!lost,visibility:'visible'});
  eq(f.triggerValue,lost?null:f.trigger);
  eq([f.hands,f.shown],[lost||ray?1:2,!lost&&!ray]);
  if(lost)eq(f.trace,{grip:[],ray:[]});
  else{
    eq([f.trace.grip.length,f.trace.ray.length],[1,1]);
    same(f.trace.grip[0],f.pos.map((x,i)=>x+offset[i]));
    if(ray)eq(f.trace.ray,[null]);else same(f.trace.ray[0],f.pos);
  }
  same(f.sticks.flat(),[0,-f.forward,f.steer,0]);
  eq([f.draws.omit,f.draws.error,f.draws.canvas>0,f.draws.skipped>0],[!take,0,take,!take]);
}

// Check travel by the distance the two speeds and step count allow.
// Do not accept a placement near either the shelf or the locker.
function approach(v,log,c){
  const {shelf,goal,times:t,walk,sneak,turn}=c;
  const {desk,offer,take,across}=Object.fromEntries(log.map(f=>[f.key,f]));
  eq([v.initial.i,v.initial.code,v.initial.kind,v.initial.canThrow,v.initial.air],[30,'N31','shatter',true,false]);
  eq([v.begin.at,v.first.player.holding,v.begin.light],[[23,37.4],null,opposite(c.hand)]);
  eq([desk.step,desk.torch,offer.thing.offer,offer.canTake,offer.squeeze,take.squeeze,take.take],
    [t.fade+1,true,30,true,0,1,true]);
  assert(offer.prompt.includes('pick up mugs')&&take.prompt.includes('throw mugs'));
  eq([take.step,take.thing.holding,take.thing.moved],[offer.step+1,30,true]);
  assert(distance([offer.gripWorld[0],offer.gripWorld[2]],shelf)<.35);
  near(distance(at(offer),shelf),distance(v.begin.at,shelf)-119*sneak/t.hz);
  assert(distance(at(across),goal)<=walk/(2*t.hz)+.0001);
  let last=v.begin.at,look=v.begin.look,quiet=0,walking=0;
  for(const f of log){
    const speed=f.forward===1?walk:f.forward===.5?sneak:0;
    const pace=speed===0?'still':speed===sneak?'sneak':'walk';
    eq([f.phase,f.pace],['free',pace]);
    angle(f.look,look-f.n*turn*f.steer/t.hz);
    near(distance(at(f),last),speed*f.n/t.hz);
    if(f.forward){
      eq([f.steer,f.thing.holding],[0,speed===sneak?-1:30]);
      if(speed===sneak)quiet+=f.n;else walking+=f.n;
    }
    last=at(f);look=f.look;
    if(f===across)break;
  }
  eq([quiet,walking],[119,Math.round(distance(at(offer),goal)*t.hz/walk)]);
  return {quiet,walking,pick:take.step,atShelf:at(offer).map(round),atLocker:at(across).map(round)};
}

function checkEdge({a,by,r,t,mode,carry,base,requests,events}){
  const enter=mode==='in',at=k=>by[mode+'-'+k],trial=enter?a.entry:a.exit;
  const ready=at('ready'),begin=at('begin'),half=at('half'),gap=at('gap'),back=at('returned'),closed=at('closed');
  const d=enter?r.need:r.push,point=travel=>ready.edge.rest.map((x,i)=>x+ready.edge.way[i]*travel);
  const normal=!carry||a.id==='intact',control=Number(carry),phase=enter?'free':'hidden';
  eq([trial.kind,trial.base,trial.continued,ready.phase],[a.id,base,normal,phase]);
  eq([ready.squeeze,ready.trigger,begin.edge.held,half.edge.held],[control,0,true,true]);
  eq([begin.step,half.step,back.step,closed.step],[1,2,3,4].map(k=>ready.step+k));
  assert(ready.prompt.startsWith((r.hand==='left'?'Left':'Right')+(carry?' trigger':' grip')));
  for(const f of [begin,half,back,closed])eq([f.squeeze,f.trigger,f.button,f.edge.mode],[1,control,true,mode]);
  near(begin.edge.d,0);near(half.edge.d,d/2);same(half.hand,point(d/2));same(back.hand,point(d+.002));
  if(carry){
    eq([gap.step,gap.n,gap.missing,gap.squeeze,gap.trigger,gap.pulses],[half.step,0,normal?null:a.id,1,1,base]);
    same(gap.pos,half.pos);same(gap.thing.at,half.thing.at);
    eq(gap.thing.holding,30);
  }else eq(gap,undefined);
  eq([half.pulses,back.pulses,closed.pulses],[base,base+Number(normal),base+Number(normal)]);
  eq([back.use,closed.use,back.edge.held],[normal,false,normal]);
  if(!normal){
    const cancel=at('cancel'),fresh=at('fresh');
    eq([back.phase,closed.phase,cancel.phase,cancel.n,cancel.trigger,cancel.squeeze,cancel.pulses],
      [phase,phase,phase,2*t.period,0,1,base]);
    eq([fresh.trigger,fresh.squeeze,fresh.edge.held,fresh.pulses],[1,1,true,base]);
    assert(closed.edge.d<back.edge.d&&back.edge.d<half.edge.d);
    near(cancel.edge.d,0);near(fresh.edge.d,0);same(fresh.hand,ready.hand);same(at('finish').hand,back.hand);
  }else eq([at('cancel'),at('fresh'),at('finish')],[undefined,undefined,undefined]);
  const sent=normal?back:at('finish');
  eq([sent.trigger,sent.squeeze],[control,1]);
  eq(a.log.filter(f=>f.key.startsWith(mode+'-')&&f.use&&f.n).map(f=>f.key),[sent.key]);
  transition({mode,r,by,t,trial,sent,requests,events});
  return {mode,kind:a.id,retry:!normal,requested:sent.step-1,confirmed:trial.finish-1,
    afterGap:round(back.edge.d),keep:at('clear').thing.holding};
}

// The guard can be still or busy when the throw reaches the ground.
// Derive height from the release, not from the broken flag, and compare
// all three coordinates of the two flights to the outside control.
function arc(v,log,t,old){
  const index=log.findIndex(f=>f.release);
  assert(index>0);
  const release=log[index],arm=release.thrown,{throwMax,gravity}=gameRules.hand;
  eq([release.key,release.squeeze,release.thing.holding,arm.thing,arm.from,arm.foot],
    ['release',0,-1,30,release.hand,release.foot]);
  assert(arm.speed>0&&arm.foot[1]>0&&arm.dir[1]>0&&Math.hypot(...arm.dir)>0);
  const vy=arm.dir[1]*Math.min(arm.speed,throwMax)/Math.hypot(...arm.dir);
  const curve=[];let paused=0,land=null,step=release.step-1,k=0;
  for(const f of log.slice(index)){
    if(!f.n){eq(f.step,step);continue;}
    eq([f.n,f.step,f.thrown],[1,++step,arm]);
    const p=f.thing;
    if(!land&&old&&f.phase!=='free'){
      eq(p.at,curve.at(-1));paused++;
    }else if(!land){
      k++;curve.push(p.at);
    }
    const y=arm.foot[1]+vy*k/t.hz-gravity*k*(k+1)/(2*t.hz*t.hz);
    near(p.at[1],Math.max(y,0));
    eq([p.air,p.broken,p.moved,p.holding,f.drawn],[y>0,y<=0,true,-1,y>0?'where it landed':'broken']);
    if(y<=0&&!land)land=f;
    if(land)eq(p.at,land.thing.at);
  }
  assert(land&&curve.length>1);
  const atRule=Math.ceil(land.step/t.period)*t.period;
  const impacts=v.events.filter(e=>e.input.throws.length);
  eq(impacts.map(q=>q.step),[atRule]);
  const [x,_,z]=land.thing.at;
  eq(impacts[0].input.throws,[{i:30,x,y:z}]);
  const entry={type:'thrown',what:'N31',x:+x.toFixed(2),y:+z.toFixed(2)};
  eq(v.events.flatMap(q=>q.ev.filter(e=>e.type==='thrown').map(e=>[q.step,e])),[[atRule,entry]]);
  const noise=v.events.flatMap(q=>q.noise.filter(e=>e.what==='thrown').map(e=>[q.step,e]));
  eq(noise.length,1);
  const [when,e]=noise[0];
  eq([when,e.byPlayer,e.loud,e.hide,e.r],[atRule,false,true,-1,gameRules.noise.room]);
  const heard=v.events.flatMap(q=>q.sounds.filter(e=>e.what==='landed').map(e=>[q.step,e]));
  eq(heard,[[atRule,{what:'landed',thing:'N31',kind:'shatter',name:v.initial.name,x:entry.x,z:entry.y}]]);
  const entering=v.config.suite==='toss'&&!old;
  eq([land.phase,impacts[0].phase,paused>0],[entering?'entering':'free',entering?'entering':'free',old]);
  return {release:release.step,speed:round(arm.speed),launch:hash(arm),curve:hash(curve),steps:k,paused,
    break:land.step,phase:land.phase,packet:atRule,seconds:impacts[0].t,node:e.node,entry};
}

export async function inspect(c,config,old=false){
  const {v,part,visit}=c,{rows,hand,photos,times:t,eye,suite}=config,carry=suite==='carry';
  common(v,config,old?before:after);
  eq([v.program,v.hook,v.base],[sha(script()),sha(observe.toString()),sha(program(config))]);
  eq([config.seed,config.eye,config.item],[1,640,'N31']);
  const all=v.visits.flatMap(a=>a.log),route=approach(v,all,config);
  const frames=new Map(),pictures=[],requests=[],events=[],actions=[];
  let step=0,count=v.begin.frame,base=0,held=0;
  const releases=all.filter(f=>f.release&&f.n);
  eq(all.filter(f=>f.take&&f.n).map(f=>f.step),[route.pick]);
  eq(releases.length,carry?0:1);
  for(const [i,r] of rows.entries()){
    const a=v.visits[i],by=Object.fromEntries(a.log.map(f=>[f.key,f]));
    eq([a.code,a.hand,Object.keys(by).length],['H22',hand,a.log.length]);
    eq(by['at-door'].focus,{kind:'hide',i:r.i});angle(by['at-door'].look,r.look);
    for(const f of a.log){
      const label=a.id+'-'+f.key;
      assert(!frames.has(label));frames.set(label,f);
      assert(Number.isInteger(f.n)&&f.n>=0&&f.n<=t.hz&&f.t<t.wake);
      step+=f.n;
      eq([f.step,f.asked,f.frame],[step,step,++count]);
      sample(f,hand,v.begin.offset,photos.includes(label));
      if(f.missing)assert(carry&&f.key.endsWith('-gap'));
      const carrying=step>=route.pick&&(carry||step<releases[0].step);
      eq(f.thing.holding,carrying?30:-1);
      if(carry||carrying||step<route.pick)eq([f.thing.air,f.thing.broken,f.thrown],[false,false,null]);
      if(carrying){
        held++;
        eq([f.squeeze,f.button,f.thing.moved,f.drawn,f.model?.carries],[1,true,true,'in the hand','N31']);
        if(f.shown){
          same(f.held,f.gripWorld);
          same(f.model.at,[f.held[0],f.held[1]-f.tall/2,f.held[2]]);
        }else{
          eq([f.held,f.gripWorld],[null,null]);assert(f.missing);
          same(f.model.at,by[f.key.replace('-gap','-half')].model.at);
        }
      }else eq([f.model,f.held],[null,null]);
    }
    if(suite!=='outside')for(const mode of ['in','out']){
      actions.push(checkEdge({a,by,r,t,mode,carry,base,requests,events}));base++;
    }
  }
  eq([all.at(-1).pulses,v.final.player.holding,all.filter(f=>f.use&&f.n).length],[base,carry?'N31':null,base]);
  const flight=carry?null:arc(v,all,t,old);
  if(flight)events.push([flight.packet,flight.entry]);
  const cleaned=flight?{...v,events:v.events.map(q=>({...q,input:{...q.input,throws:[]}}))}:v;
  rules(cleaned,t,step,requests,events.sort((a,b)=>a[0]-b[0]));
  if(carry){
    eq(v.events.flatMap(q=>q.noise.filter(e=>e.what==='thrown')),[]);
    eq(v.events.flatMap(q=>q.sounds.filter(e=>['knocked','landed'].includes(e.what))),[]);
    for(const q of v.events)eq([q.item.holding,q.item.air,q.item.broken],[q.step>=route.pick?30:-1,false,false]);
    eq(actions.filter(a=>a.retry).length,4);
  }
  for(const s of v.shots){
    const f=frames.get(s.label),[pic]=s.frames;
    eq([s.frames.length,s.step,pic.frame,pic.rig],[1,f.step,f.frame,f.rig]);
    const [data]=await unpack(s,part,eye);assert(data.some(a=>a>0));
    pictures.push({label:s.label,step:s.step,rgb:sha(data),whole:f.bounds.map(r=>r.whole)});
  }
  c.complete();
  return {visit,hand,suite,old,route,step,samples:frames.size,held,rules:v.events.length,replies:v.requests.length,
    controls:hash(all.map(inputs)),movement:hash(all.map(f=>[f.step,f.x,f.z,f.look,f.phase,f.spot,f.use])),
    actions,flight,pictures};
}

export async function compare(dirs){
  assert([1,2,5].includes(dirs.length));
  const p=await plan(),runs=[],records=dirs.map(load);
  for(const [i,c] of records.entries()){
    const cfg=design(p,i===1?'right':'left',i<2?'carry':i===4?'outside':'toss');
    runs.push(await inspect(c,cfg,i===2));
  }
  if(runs.length>=2){
    const [l,r]=runs;
    eq([l.route,l.movement,l.actions],[r.route,r.movement,r.actions]);
  }
  if(runs.length===5){
    const [,,old,now,control]=runs;
    eq([old.controls,old.movement,old.actions],[now.controls,now.movement,now.actions]);
    const starts=records.slice(2).map(c=>{const l=c.v.visits[0].log;return hash(l.slice(0,1+l.findIndex(f=>f.key==='flight')).map(inputs));});
    eq(new Set(starts).size,1);
    const fields=f=>[f.launch,f.release,f.curve,f.steps,f.entry,f.node];
    eq(fields(old.flight),fields(now.flight));eq(now.flight,{...control.flight,phase:'entering'});
    eq(old.flight.break-now.flight.break,old.flight.paused);
    assert(old.flight.packet>now.flight.packet);
    const prefix=old.pictures.filter(pic=>pic.step<now.flight.break);
    assert(prefix.length>=4);eq(prefix,now.pictures.slice(0,prefix.length));
    const assets=v=>v.requests.filter(q=>q.key!=='index.html'&&q.key!==v.summary.asset).map(q=>q.key+' '+q.hash).sort();
    eq(assets(records[2].v),assets(records[3].v));
  }
  return {runs,hash:hash(runs)};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const {runs,hash}=await compare(process.argv.slice(2));
  for(const {actions,pictures,...r} of runs){
    console.log('Run',JSON.stringify(r));
    for(const a of actions)console.log('Action',JSON.stringify({hand:r.hand,suite:r.suite,old:r.old,...a}));
    for(const p of pictures)console.log('Picture',JSON.stringify({hand:r.hand,suite:r.suite,old:r.old,...p}));
  }
  console.log('Carry evidence',hash);
  process.exit(0);
}
