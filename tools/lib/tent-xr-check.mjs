// R488. One changed departure time, not a new start from the panel.
// node tools/lib/tent-xr-check.mjs GAME R487_RESET VISIT REPORT write|read
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {XR} from '../../src/xr/numbers.js';
import {clockText} from '../../src/game/session.js';
import {WORDS} from '../../src/game/input.js';
import {hz,per,dt,map,nav,rules,sim} from './listener-walk.mjs';
import {sha,digest} from './locker-night.mjs';
import {breakerGame,inspectBuild} from './comfort-release.mjs';
import {query,walk,eye} from './plant-xr-steps.mjs';
import {point,near,gap,network} from './plant-xr-replay.mjs';
import {runPads,sample as at,span,stereo} from './second-xr-replay.mjs';
import {edge} from './second-xr-check.mjs';
import {leave,keypad} from './reset-xr-check.mjs';
import {local,receipt} from './inset-saved.mjs';

const eq=assert.deepEqual,round=x=>+x.toFixed(6);
const unpack=b=>JSON.parse(gunzipSync(b));
const stamp=r=>({step:r.game.steps,t:r.t}),feet=r=>[r.game.x,r.game.z];
const pad=({head,left,right})=>({head,left,right});
const key=({n,label,...r})=>({n,label,...pad(r)});
const zero=[0,0,0,0,0,0,0],ids=['statue','lamp','listener'];
const panel=map.jobs.find(j=>j.code==='J6'),tent=map.hides.find(h=>h.code==='H12');
const hide=nav.hides.findIndex(h=>h.code===tent.code);
const pins={record:'aa9d3f0ea3582c9a7bacfa9754874ca045886cee5e8feed7a6768a91c92317a1',
  samples:1013,controls:'9571d44acf5ccaa5763b75c9ecd8c0e3bd83dcf6bd0cba4d94e734defc0b06e6'};

export function load(game,old,dir){
  local(old,dir);
  const {site,files,summary}=inspectBuild(game);
  try{
    const saved=read(join(old,'visit.json.gz'));eq(sha(saved),pins.record);
    const bytes=read(join(dir,'visit.json.gz')),copy=read(join(dir,'observations.json.gz')),v=unpack(bytes);
    eq(digest(unpack(copy)),digest({...v,shots:v.shots.map(({image,...s})=>s)}));
    eq([v.summary,summary.game,v.script,v.query,v.plan,v.eye,v.mode,v.iwer],
      [summary,breakerGame.game,breakerGame.js,query,digest(walk()),eye/2,'tent',sha(read('node_modules/iwer/build/iwer.min.js'))]);
    return {v,prior:unpack(saved),proof:{record:sha(bytes),observed:sha(copy),served:network(v,files)}};
  }finally{site.clean();}
}

export function opening(v,prior){
  eq(v.opening,pins);eq([prior.mode,prior.opening.samples],['reset',799]);
  for(const k of ['summary','script','version','card','device','iwer','query','plan','eye','before','first','light','menu','offset'])
    eq(v[k],prior[k],k);
  eq([v.device,v.before,v.first.seed,v.first.brain,v.light],['Meta Quest 3',{phase:'title',night:0},32,null,'right']);
  const rows=v.rows.slice(0,pins.samples),last=rows.at(-1);
  eq([last.label,last.game.steps,last.t,last.rule,last.player.room,last.game.phase,last.pulses],
    ['reset-done',37145,619,2477,panel.room,'free',4]);
  eq(last.faults.map(j=>[j.code,j.fixedAt]),[['J1',46],['J12',376],['J6',618.75]]);
  eq(digest(rows.map(key)),pins.controls);
  // Photographs consume extra held pictures in the control, but not
  // elapsed steps. Compare all recorded fields other than those two
  // absolute counters, then compare the clock relative to title.
  const relative=({count,clock,...r},base)=>({...r,clock:clock-base});
  for(const [i,r] of rows.entries())
    eq(relative(r,rows[0].clock),relative(prior.rows[i],prior.rows[0].clock),'opening '+i+' '+r.label);
  const beats=v.beats.slice(0,last.rule);
  eq(digest(beats),digest(prior.beats.slice(0,last.rule)));
  assert(v.shots.every(s=>s.index>=pins.samples));
  return {...pins,...stamp(last),ticks:beats.length,rules:digest(beats)};
}

function distances(beats){
  assert(beats.length);
  return ids.map((id,i)=>{
    let closest=null,previous=null,travel=0;
    for(const b of beats){
      const c=b.awake[i];eq(c.id,id);assert(c.direct>=0);
      near(c.direct,gap([b.x,b.z],c.pos));
      if(!closest||closest.direct>c.direct)
        closest={t:b.t,step:b.step+1,mode:c.mode,direct:c.direct,path:c.path,pos:c.pos};
      if(previous)travel+=gap(previous,c.pos);
      previous=c.pos;
    }
    return {id,closest,travel:round(travel)};
  });
}

export function linger(v){
  eq(v.delay,30);
  const start=at(v,'reset-done'),wait=span(v,'reset-done','back-to-hall').slice(1,-1);
  eq(wait.length,v.delay);
  point(feet(start),[panel.x,panel.y]);
  for(const [i,r] of wait.entries()){
    eq([r.label,r.n,r.t,r.phase,r.game.steps,r.rule,pad(r)],['linger-'+(i+1),hz,start.t+i+1,'night',
      start.game.steps+(i+1)*hz,start.rule+(i+1)/dt,pad(start)]);
    eq([r.game.phase,r.game.pace,r.game.speed,r.game.torch,r.game.tablet,r.game.focus,r.pulses,r.intent.use,
      r.strobe,r.pad.broken,r.pad.use,r.faults,r.player.hidden,r.shell,r.result],
      ['free','still',0,false,false,null,4,false,false,false,false,start.faults,null,false,null]);
    eq(r.rig,start.rig);point(feet(r),feet(start));
  }
  const end=wait.at(-1),ticks=v.beats.slice(start.rule,end.rule);
  eq(ticks.length,v.delay/dt);
  for(const [i,b] of ticks.entries()){
    eq([b.t,b.prev,b.room,b.hidden,b.input.pace,b.input.flash,b.input.tablet,b.input.fix,b.input.hide,b.input.leave],
      [start.t+(i+1)*dt,'free',panel.room,-1,'still',false,false,-1,-1,false]);
    point([b.x,b.z],feet(start));
    assert(!b.sounds.some(s=>['steps','fixing','fault','scream'].includes(s.what)));
  }
  const actors=distances(v.beats.slice(start.rule-1,end.rule));
  for(const a of actors)assert(a.travel>0,a.id+' never moved during the wait');
  return {start:stamp(start),end:stamp(end),steps:end.game.steps-start.game.steps,
    ticks:ticks.length,seconds:v.delay,actors};
}

// Only the 30 neutral seconds may intervene. Compare the input batches
// right up to the one which straddled the old loss. Compare the actual
// floor under the guard at the old catch, not the new end of that batch.
export function departure(v,prior,floor){
  const old=span(prior,'back-to-hall','helmets'),now=span(v,'back-to-hall','helmets');
  const shift=v.delay*hz,before=old.at(-1),after=now.at(-1);
  eq([before.phase,before.t,before.catch.steps,prior.final.result.caughtBy,old.length],
    ['caught',626,13,'statue',now.length]);
  for(const [i,r] of now.entries()){
    const q=old[i];
    let label=q.label;
    if(label.startsWith('stride-'))label='stride-'+(q.game.steps+shift);
    if(!label&&i===now.length-2)label='gauntlet';
    eq(key(r),{...key(q),label},'departure '+i);
    eq([r.phase,r.game.phase,r.pulses,r.player.hidden,r.game.tablet,r.game.torch,r.intent.use,r.left.buttons[1]],
      ['night','free',4,null,false,false,false,0]);
    if(i<now.length-1){
      eq([r.game.steps,r.t,r.game.pace],[q.game.steps+shift,q.t+v.delay,q.game.pace]);
      point(feet(r),feet(q));
    }
  }
  eq(now.filter(r=>r.left.buttons[3]).map(r=>r.label),['flight-click']);
  const same=floor.find(p=>p.step===before.game.steps+shift);assert(same);
  eq([same.pace,same.t,after.game.steps-same.step],['walk',before.t+v.delay,before.catch.steps]);
  point([same.x,same.z],feet(before));point(feet(after),[tent.ex,tent.ey]);
  const start=at(v,'linger-30'),lanes=[],moves={run:0,walk:0};
  let prev=start;
  for(const [label,x,z,pace] of [['flight',8.5,panel.y,'run'],['past-case',8.5,27.9,'run'],
    ['line-up',8.5,tent.ey,'walk'],['helmets',tent.ex,tent.ey,'walk']]){
    const end=at(v,label),[a,b]=feet(prev),metres=gap([a,b],[x,z]);
    const steps=Math.round(hz*metres/rules.player[pace]),from=end.game.steps-steps;
    assert(from>=prev.game.steps);near(steps*rules.player[pace]/hz,metres);
    const piece=floor.filter(p=>p.step>prev.game.steps&&p.step<=end.game.steps);
    eq(piece.length,end.game.steps-prev.game.steps);
    for(const [i,f] of piece.entries()){
      const w=Math.max(0,f.step-from)/steps;
      eq([f.step,f.pace],[prev.game.steps+1+i,w?pace:'still']);
      point([f.x,f.z],[a+(x-a)*w,b+(z-b)*w]);
    }
    moves[pace]+=steps;point(feet(end),[x,z]);
    lanes.push({label,first:from+1,...stamp(end),pace,steps,metres:round(metres),x,z});
    prev=end;
  }
  const guard=at(v,'gauntlet');
  eq([guard.game.prompt,guard.prompt,guard.edge],
    ['Left grip: pick up a gauntlet (Table of helmets)',guard.game.prompt,null]);
  eq([after.game.focus,after.game.prompt,after.prompt,after.game.holding],
    [{kind:'hide',i:hide},'Left grip on the edge, drawn aside: hide in here ('+tent.name+')',after.game.prompt,-1]);
  const beforeRules=prior.beats.filter(b=>b.t>619),nowRules=v.beats.filter(b=>b.t>start.t&&b.t<=same.t);
  eq(beforeRules.length,nowRules.length);
  for(const [i,b] of nowRules.entries()){
    const c=beforeRules[i];eq([b.t,b.step,b.input],[c.t+v.delay,c.step+shift,c.input]);
  }
  const oldEnd=beforeRules.at(-1),newEnd=nowRules.at(-1);
  eq(oldEnd.events,[{type:'caught',who:'statue'}]);
  assert(!nowRules.some(b=>b.events.some(e=>['hunt','caught'].includes(e.type))));
  return {batches:now.length,ticks:nowRules.length,lanes,moves,old:stamp(before),same,
    oldSeparation:oldEnd.awake[0].direct,newSeparation:newEnd.awake[0].direct,
    closest:distances(nowRules),extra:after.game.steps-same.step,remaining:round(gap(feet(before),feet(after))),
    handoff:[guard,after].map(r=>({...stamp(r),prompt:r.prompt}))};
}

export function motion(v,prior){
  const floor=[],entries=[],facts=[];
  const a=runPads(v,{reset:true,tent:true,walk:true,cameras:true,from:prior.opening.samples,
    entryStep:e=>entries.push(e),floorStep:f=>floor.push(f),knowledgeStep:k=>facts.push(k)});
  eq(facts.length,v.beats.length-at(v,'reset-done').rule);
  eq(facts.length,v.knowledge.length);
  for(const [i,f] of facts.entries())eq(f,v.knowledge[i],'knowledge at '+f.t);
  const breaks=a.events.filter(e=>e.type==='break').map(e=>[e.job,e.t]);
  eq(breaks,[['J1',27],['J12',288.25],['J6',520.75]]);
  eq(a.events.filter(e=>e.type==='fixed').map(e=>[e.job,e.t]),v.final.faults.map(j=>[j.code,j.fixedAt]));
  eq(a.events.filter(e=>e.type==='hide').map(e=>e.hide),entries.map(e=>e.code));
  const hunts=a.events.filter(e=>['hunt','giveup','found','caught'].includes(e.type));
  const cues=v.beats.flatMap(b=>b.sounds.filter(s=>['hunt starts','hunt ends'].includes(s.what))
    .map(s=>[b.t,s.what==='hunt starts'?'hunt':'giveup',s.who]));
  eq(cues,hunts.filter(e=>e.type==='hunt'||e.type==='giveup').map(e=>[e.t,e.type,e.who]));
  const tail=v.rows.slice(pins.samples);
  eq(tail.filter(r=>r.intent.use).map(r=>r.label),['flap-request']);
  eq(tail.filter(r=>r.left.buttons[4]).map(r=>r.label),['safe-list-raise','safe-list-lower']);
  for(const r of tail){
    eq([r.right.buttons,r.left.buttons[0],r.left.buttons[5],r.game.crouch,r.game.torch,r.game.holding],
      [zero,0,0,false,false,-1]);
    assert(!r.piece.use&&!r.tap.use&&!r.pad.use);
  }
  const flight=departure(v,prior,floor);
  return {steps:a.steps,ticks:a.ticks,t:a.t,rooms:a.rooms,events:a.events,hunts,entries,flight,
    knowledge:{ticks:facts.length,hash:digest(facts)},sightings:a.sightings,lines:a.lines,
    metres:round(a.runMetres+a.walkMetres+a.sneakMetres),counts:{run:a.ran,walk:a.walked,sneak:a.sneaked},
    input:a.input,poses:a.poses,controls:digest(v.rows.map(key)),track:digest(floor)};
}

// Do not infer a threshold crossing from a rounded number in a table.
// The measured wall of cloth narrows; its far hem must stay put.
export function flap(v){
  const slide=edge(v,'flap',false),{hand,way}=slide;
  const {aside,pull}=XR.way,limit=pull*1000;
  eq([slide.code,slide.need,slide.way,limit],['H12',200,[0,0,-1],200]);
  const touch=at(v,'flap-contact'),grip=at(v,'flap-grip');
  const rows=span(v,'tent','flap-request');
  const mark=[0,0,0,40,80,120,160,199,202];
  eq(rows.map(r=>r.label),['tent','flap-contact','flap-grip','flap-40','flap-80','flap-120',
    'flap-160','flap-short','flap-request']);
  const geometry=rows.map((r,i)=>{
    const {panel:p,bar,inner}=r.cloth;
    assert(p&&bar&&inner===null);
    const actual=1000*(hand[2]-r.grip[2]),visible=1000*r.edge.d;
    if(i>0){
      near(actual,mark[i],.0001);
      point(r.grip.slice(0,2),hand.slice(0,2),1e-7);
    }
    near(visible,Math.min(mark[i],limit),.0001);
    if(r===rows.at(-2))assert(actual<limit&&visible<limit&&!r.edge.spent&&!r.intent.use);
    if(r===rows.at(-1))assert(actual>limit&&visible===limit&&r.edge.spent&&r.intent.use);
    point(bar,r.edge.handle);point(bar,hand.map((x,j)=>x+way[j]*r.edge.d));
    near(p.turn,90);near(p.wide,2*aside-r.edge.d);
    point(p.at,[hand[0],hand[1],bar[2]-p.wide/2]);
    near(p.at[2]-p.wide/2,hand[2]-2*aside);
    return {...stamp(r),label:r.label,grip:i?actual:null,visible,width:1000*p.wide,centre:p.at,bar};
  });
  eq([touch.left.buttons,grip.left.buttons[1],touch.edge.held,grip.edge.held],[zero,1,false,true]);
  eq(v.rows.filter(r=>r.pulses===5&&r.intent.use).map(r=>r.label),['flap-request']);
  eq(v.beats.filter(b=>b.input.hide>=0).map(b=>nav.hides[b.input.hide].code),['H7','H23','H12']);
  return {...slide,geometry,contact:stamp(touch),grip:stamp(grip)};
}

export function entry(v,run){
  const {hideEnter}=rules.player,k=Math.ceil(hideEnter/dt);
  const rows=span(v,'flap-accepted','enter-tent-'+k);
  eq(rows.length,k+1);
  const start=rows[0],inside=rows.at(-1),clear=at(v,'shelter'),travel=tent.x-tent.ex;
  for(const [i,r] of rows.entries()){
    const hidden=i===k,steps=i*per+1,f=Math.min(1,steps/(hz*hideEnter));
    eq([r.label,r.n,r.game.steps,r.game.phase,r.player.hidden,r.player.gettingIn,r.pulses,r.intent.use,
      r.left.buttons,r.shell,r.game.torch,r.game.tablet,r.game.hidden],
      [i?'enter-tent-'+i:'flap-accepted',i?per:1,start.game.steps+steps-1,hidden?'hidden':'entering',
        hidden?tent.code:null,!hidden,5,false,zero,hidden,false,false,hide]);
    point(feet(r),[tent.ex+f*travel,tent.ey]);
    if(!hidden)eq([r.veil.cut,r.veil.dark,r.drawn,r.cloth],[1,1,null,{panel:null,bar:null,inner:null}]);
  }
  eq([inside.game.steps-start.game.steps,inside.t-start.t,clear.game.steps-inside.game.steps],
    [k*per,k*dt,2*per]);
  near(inside.veil.cut,1-per/(hz*XR.dark.cut));eq([clear.veil.dark,clear.veil.cut],[0,0]);
  const {entries}=run;eq(entries.map(q=>q.code),['H7','H23','H12']);
  const e=entries.at(-1),b=v.beats.find(b=>b.t===e.at);
  eq([e.step,e.at,e.awake,e.stall],[inside.game.steps,inside.t,true,nav.hides[hide].node]);
  const radius=e.lit?rules.statue.seeLit:rules.statue.seeDark;
  const distance=sim.eu(e.actor,e.stall),line=sim.los(e.actor,e.stall),statue=distance<=radius&&line;
  // finishEnter uses the Statue's node and the Lamplighter's previous
  // sight decision BEFORE they move. The Listener's hearing is separate.
  const pre=v.knowledge.find(q=>q.t===e.at-dt),post=v.knowledge.find(q=>q.t===e.at);
  eq([pre.actors[0][5],pre.actors[1][4],post.step],[e.actor,e.lampSaw,e.step]);
  const saw=b.events.filter(x=>x.type==='found'&&x.how==='saw you get in');
  eq(saw.map(x=>x.who),['statue','lamp'].filter((_,i)=>[statue,e.lampSaw][i]));
  const enter=b.events.filter(e=>e.type==='hide');
  eq(enter.map(e=>e.hide),[tent.code]);
  eq(b.sounds.filter(s=>s.what==='in hiding'),[{what:'in hiding',spot:tent.code,noisy:false}]);
  eq(b.sounds.filter(s=>s.what==='cloth'),[{what:'cloth',why:'hide'}]);
  const witness={...e,radius,metres:round(distance),inRange:distance<=radius,clear:line,statueSaw:statue,
    listenerHeard:post.actors[2][2]===hide&&post.actors[2][3]===e.at,seenBy:saw.map(q=>q.who)};
  return {start:stamp(start),inside:stamp(inside),clear:stamp(clear),steps:k*per,seconds:k*dt,
    metres:round(travel),obscured:rows.filter(r=>r.veil.cut===1).map(r=>r.label),witness,forced:enter[0].forced};
}

export function cover(v){
  const from=at(v,'enter-tent-5'),until=at(v,'before-dawn'),safe=at(v,'safe-list');
  const rows=span(v,from.label,until.label),line='Left grip on the edge, drawn aside: get out';
  const shots=[],rays=ids.map(()=>[0,0]);
  for(const [i,r] of rows.entries()){
    eq([r.phase,r.shell,r.player.hidden,r.player.room,r.game.phase,r.game.hidden,r.game.speed,r.game.torch,
      r.pulses,r.intent.use,r.game.tablet,r.player.gettingOut,r.game.cam],
      ['night',true,tent.code,tent.room,'hidden',hide,0,false,5,false,
        r.label==='safe-list-raise'||r===safe,false,2],r.label);
    point(feet(r),[tent.x,tent.y]);point([r.rig.x,r.rig.z],[tent.x,tent.y]);
    if(i)eq([r.veil.dark,r.veil.cut],[0,0]);
    if(r.hide)eq([r.hide.on,r.hide.i,r.hide.byBand],[true,hide,true]);
    if(i){
      eq([r.drawn.code,r.drawn.mode,r.drawn.held,r.drawn.spent,r.drawn.d,r.cloth.panel,r.cloth.bar],
        [tent.code,'out',false,false,0,null,null]);
      point(r.drawn.handle,r.cloth.inner);
      eq(r.game.prompt,line);
    }
    if(r.label?.startsWith('gap-'))shots.push({label:r.label,...stamp(r),rays:r.rays});
    for(const [j,e] of r.rays.entries())if(e){
      assert(e.length===2&&e.every(x=>Number.isInteger(x)&&x>=0&&x<=64*64));
      e.forEach((n,k)=>rays[j][k]+=+(n>0));
    }
  }
  const hidden=v.beats.filter(b=>b.t>=from.t);
  const facts=v.knowledge.filter(q=>q.t>=from.t);
  eq(hidden.length,facts.length);
  const threats=ids.map((id,i)=>{
    const closest=hidden.map(b=>({...b.awake[i],t:b.t})).reduce((a,b)=>a.path<=b.path?a:b);
    return {id,closest,rays:rays[i],knows:facts.filter(q=>q.actors[i][1]===hide).map(q=>q.t),
      heard:facts.filter(q=>q.actors[i][2]===hide&&q.actors[i][3]===q.t).map(q=>q.t)};
  });
  for(const b of hidden){
    eq([b.hidden,b.input.flash,b.input.leave,b.input.fix,b.input.hide,b.input.pace],
      [hide,false,false,-1,-1,'still']);
    assert(!b.sounds.some(s=>['steps','scream','out of hiding','fault','fixing'].includes(s.what)));
  }
  const list=span(v,'safe-list-raise','safe-list-down');
  eq(list.map(r=>[r.n,r.left.buttons[4],r.game.tablet]),[[1,1,true],[2*per,0,true],[1,1,false],[2*per,0,false]]);
  const clock=clockText(safe.t,rules.night),name=map.cams[2].name,none='Nothing broken right now.';
  eq(safe.tabletWords,{clock,camera:3,cameras:map.cams.length,name,sheet:none,jobs:[],noPicture:null,
    lines:[clock+'    Camera 3 of '+map.cams.length+': '+name,none]});
  eq([safe.tablet,safe.attached,safe.tabletEyes.length,safe.player.tablet,list.at(-1).player.tablet],
    [true,true,2,true,false]);
  for(const q of safe.tabletEyes)assert(q.front&&q.worst>0&&q.worst<1);
  const up=hidden.filter(b=>b.input.tablet);
  eq(up.length,2);
  for(const b of up)assert(b.step>=list[0].game.steps&&b.step<list[2].game.steps);
  eq([until.game.steps,until.phase,until.clockText,until.result,until.reports],
    [rules.night*hz-per,'night','5:59 AM',null,[]]);
  return {inside:stamp(from),last:stamp(until),line,observations:rows.length,ticks:hidden.length,
    untilEnd:hidden.at(-1).t-from.t,threats,shots,tablet:{...stamp(safe),...safe.tabletWords,eyes:safe.tabletEyes,
      raised:stamp(list[0]),down:stamp(list.at(-1)),on:up.map(b=>b.t)}};
}

const lobby=map.rooms.find(r=>r.id==='lobby').rects.reduce((a,b)=>a[3]>b[3]?a:b);
const doors=[(lobby[0]+lobby[2])/2,lobby[3]-map.wall-.06];
const dawn=rules.stage.dawn,limit=hz*(dawn.doors+dawn.words);
// Check the actual Float32 instance matrices. No chain-group transform
// was exported by the headset. Derive each column independently, with
// the alternating local twist applied *before* the global X rotation.
export function chain(r,age){
  const m=r.links;eq(m.length,160);
  const fraction=Math.min(1,Math.max(0,(age/(hz*dawn.doors)-.3)/.4))**2;
  const [x,z]=doors,y=1.15-1.1*fraction,rx=1.3*fraction,c=Math.cos(rx),s=Math.sin(rx);
  for(let i=0;i<=9;i++){
    const lock=i===9,rz=lock?0:.6*(i%2),a=Math.cos(rz),b=Math.sin(rz);
    const w=.16,h=lock?.2:.07,d=lock?.09:.07,dy=lock?-.3:-.18*Math.sin(i*Math.PI/8);
    const expect=[w*a,w*b*c,w*b*s,0,-h*b,h*a*c,h*a*s,0,0,-d*s,d*c,0,
      x+(lock?0:.17*(i-4)),y+dy*c,z+dy*s,1];
    point(m.slice(16*i,16*i+16),expect.map(Math.fround),1e-6);
  }
  return {age,label:r.label,first:round(m[13]),lock:round(m[157]),angle:round(rx),hash:digest(m)};
}
export function ending(v){
  const start=at(v,'start'),last=at(v,'before-dawn'),end=at(v,'end-night'),done=at(v,'report');
  const {player,result}=v.final,ticks=rules.night/dt,step=(ticks-1)*per+1,t=rules.night-dt;
  const clock=clockText(rules.night,rules.night),office=[map.start.x,map.start.y];
  eq([v.stop,v.beats.length,v.beats.at(-1).step,v.final.t,v.final.step,v.final.clock,
    v.final.over,v.final.night,v.final.phase,v.final.caught,v.final.brain],
    [null,ticks,step-1,t,ticks-1,clock,true,1,'title',null,null]);
  eq([result.reason,result.win,result.caughtBy,result.jobs,result.jobsFixed,result.faultsAtEnd,result.hides,result.endT],
    ['dawn',true,null,['J1','J12','J6'],rules.jobs.count,[],3,t]);
  eq([player.hidden,player.room,player.tablet,player.flashlight,player.pace],[tent.code,tent.room,false,false,'still']);
  eq([last.rule,last.game.steps,last.t,last.clockText,last.phase,last.result,last.shell],
    [ticks-1,step-1,t-dt,clockText(t-dt,rules.night),'night',null,true]);
  const cue=v.beats.flatMap(b=>b.sounds.filter(s=>['dawn','doors unchain','scream','catch hit'].includes(s.what))
    .map(s=>[b.t,s]));
  eq(cue,[[t,{what:'dawn',chain:true}]]);
  // Screen listeners run inside the step, before the presentation
  // clock increments. A frozen guard is not walking to the Lobby.
  eq(v.phases.map(q=>[q.phase,q.t]),[['title',null],['night',0],['dawn',t],['title',t]]);
  eq(v.phases.slice(1).map(q=>q.step-start.clock),[0,step-1,step+limit-1]);
  const jobCount=rules.jobs.count;
  const line='Night 1: you made it to 6 AM with all '+jobCount+' faults fixed. The chain dropped from the front doors.';
  const words='6 AM. The chain drops from the front doors.';
  const report={night:1,seed:query.seed,win:true,reason:'dawn',caughtBy:null,endT:t,clock,jobs:result.jobs,
    jobsFixed:jobCount,order:v.first.order,shut:v.first.hides.shut,line};
  const tail=v.rows.slice(v.rows.indexOf(end)),board=[],links=[chain(last,0)];
  eq(tail.map(r=>r.label),['end-night','doors','falling','chain','dawn-words','readout','closing-1','closing-2',
    'last-dawn','returned','report']);
  const ages=[0,hz,hz*1.5,hz*2,hz*3,hz*4,hz*5,hz*6,limit-1,limit,limit+hz];
  for(const [i,r] of tail.entries()){
    const age=ages[i],title=age>=limit,seconds=age/hz,closing=!title&&seconds>dawn.doors*.35;
    eq([r.phase,r.clock-start.clock,r.n,r.asked,r.game,r.rule,r.t,r.player,r.actors,r.faults,r.clockText,
      r.result,r.reports,r.shell,r.title,r.closing,r.prompt,r.catch,r.caught,r.pulses],
      [title?'title':'dawn',step+age,i?age-ages[i-1]:1,step,end.game,ticks-1,t,player,v.final.creatures,
        v.final.faults,clock,result,[report],false,title,closing?words:'',null,null,null,5],r.label);
    eq([r.present,r.eyes,r.wish.hands,r.source,r.seen,r.left.buttons,r.right.buttons],
      [true,2,2,'VR sticks and hands','visible',zero,zero]);
    point([r.rig.x,r.rig.z,r.rig.yaw],[...(title?office:[doors[0],doors[1]-4.2]),180]);
    point(feet(r),[tent.x,tent.y]);eq([r.game.phase,r.game.hidden],['hidden',hide]);
    if(title){
      eq([r.summaryLine,r.board.screen,r.board.screenLines],[line,'title',['Horror VR Game',line,WORDS.headset.start,
        'You are the night guard. Fix what breaks, stay away from what wakes, and be here at 6 AM.',
        ...WORDS.headset.help,'Grey-box stand-ins: nothing here is final.']]);
    }else{
      eq([r.summaryLine,r.board.screen,r.board.screenLines],['',closing?'words':null,closing?[words]:[]]);
    }
    const black=title?0:.85*Math.min(1,Math.max(0,(seconds-dawn.doors)/.6));
    // At dawn the hiding lift is released: a height change holds
    // black for that whole draw. On return to the title only the
    // camera changes, so one step of fade has already elapsed.
    near(r.veil.cut,age===0?1:age===limit?1-1/(hz*XR.dark.cut):0);
    near(r.veil.dark,Math.max(black,r.veil.cut));
    links.push(chain(r,title?0:age));
    board.push({age,label:r.label,phase:r.phase,screen:r.board.screen,dark:r.veil.dark,cut:r.veil.cut,
      camera:[r.rig.x,r.rig.z]});
  }
  eq([links[0].hash,links[2].hash,links.at(-1).hash],[links[1].hash,links[1].hash,links[1].hash]);
  eq(new Set(links.map(q=>q.hash)).size,4);
  eq([links[1].first,links.find(q=>q.label==='dawn-words').first],[1.15,.05]);
  eq(done.veil.dark,0);
  return {step,ticks,t,clock,cue,result,report,guard:player,words,board,links,
    presentation:limit,returned:at(v,'returned').clock-end.clock,last:done.clock-end.clock};
}

function difference(a,b,n){
  const changed=[0,0],peak=[0,0];
  for(let i=0;i<a.length;i+=3){
    const side=+(i/3%(2*n)>=n);
    let d=0;
    for(let j=i;j<i+3;j++)d=Math.max(d,Math.abs(a[j]-b[j]));
    changed[side]+=+(d>0);peak[side]=Math.max(peak[side],d);
  }
  return {changed,peak};
}
export async function pictures(v,dir){
  const fixed=['back-to-hall','turn-east','flight','past-case','gauntlet','helmets','tent',
    'flap-contact','flap-grip','flap-80','flap-short','flap-request','flap-accepted',
    'enter-tent-1','enter-tent-3','enter-tent-5','shelter','safe-list','last-second',
    'end-night','doors','falling','chain','dawn-words','readout','report'];
  const rows=v.rows.slice(pins.samples),named=rows.filter(r=>r.label.startsWith('stride-'));
  for(const r of named)eq([r.label,r.n,r.game.pace],['stride-'+r.game.steps,per,'run']);
  const gaps=rows.filter(r=>r.label.startsWith('gap-'));
  assert(gaps.length<=3);
  for(const r of gaps){
    const j=(r.game.steps-at(v,'shelter').game.steps)/hz;
    eq([r.label,j%3,r.game.phase],['gap-'+j,0,'hidden']);assert(r.rays.some(e=>e?.some(Boolean)));
  }
  const want=[...fixed,...named.map(r=>r.label),...gaps.map(r=>r.label)];
  eq(v.shots.map(s=>s.label).sort(),want.slice().sort());
  eq(readdirSync(dir).sort(),['observations.json.gz','visit.json.gz',...want.map(s=>s+'.webp')].sort());
  const photos=[],seen=new Map(),repeats=[],rgb=new Map();
  let index=pins.samples-1;
  for(const s of v.shots){
    const r=v.rows[s.index];assert(s.index>index);index=s.index;
    eq(r,at({rows},s.label));
    eq([s.step,s.frame,s.rig,s.veil,s.hide.on,s.pad,s.edge,s.torch],
      [r.game.steps,r.count+1,r.rig,r.veil,r.shell,r.pad.parts,r.drawn,r.torch],s.label);
    if(r.hide)eq(s.hide,r.hide);
    else eq([s.label.startsWith('gap-'),s.hide.i,s.hide.byBand],[true,hide,true]);
    if(v.rows[index+1])eq(v.rows[index+1].count,s.frame+1);
    const pitch=360/Math.PI*Math.atan2(r.head[3],r.head[6]);
    point([s.head.x,s.head.y,s.head.z,s.head.pitch,s.head.roll,s.head.eyesApart],
      [r.rig.x,r.rig.y+r.head[1],r.rig.z,pitch,0,.063]);
    near(Math.cos((s.head.yaw-r.rig.yaw)*Math.PI/180),1);
    if(r.label==='flap-accepted'){
      // The turn to face out of the tent settles the rig at the
      // current step, not the preceding interpolated position.
      eq([r.phase,r.game.phase,r.game.steps],['night','entering',at(v,'flap-request').game.steps+2]);
      point([r.game.shownX,r.game.shownZ],[tent.ex,tent.ey]);
      point([s.head.x,s.head.z],[r.game.x,r.game.z]);
      near(s.head.x-tent.ex,(tent.x-tent.ex)/(rules.player.hideEnter*hz));
      near(s.head.yaw,90);
    }else if(r.phase==='night')point([s.head.x,s.head.z],[r.game.shownX,r.game.shownZ]);
    const black=['flap-accepted','enter-tent-1','enter-tent-3','end-night'].includes(r.label);
    eq([r.veil.dark===1,r.veil.cut===1],[black,black],r.label);
    assert(/^[0-9a-f]{64}$/.test(s.image.raw));
    const bytes=read(join(dir,s.label+'.webp')),data=await stereo(bytes,v.eye,s,black);
    if(!black){
      for(const [j,hash] of data.eyes.entries()){
        if(seen.has(hash))repeats.push([seen.get(hash),r.label,j]);
        seen.set(hash,r.label);
      }
      rgb.set(s.label,await sharp(bytes).removeAlpha().raw().toBuffer());
    }
    photos.push({label:r.label,index,step:s.step,t:r.t,phase:r.phase,pose:r.game.phase,room:r.player.room,
      place:[s.head.x,s.head.z],yaw:s.head.yaw,clock:r.clockText,torch:r.game.torch,
      prompt:r.prompt,black,strobe:r.strobe,...data});
  }
  // Count changed pixels in actual eyes. The unmodified scene has many
  // moving parts: do not attribute changes to the grip or chain alone.
  const changes=[];
  for(const series of [['gauntlet','helmets'],['flap-contact','flap-grip','flap-80','flap-short','flap-request'],
    ['enter-tent-5','shelter','safe-list','last-second'],['doors','falling','chain','dawn-words','readout','report']])
    for(let j=1;j<series.length;j++){
      const from=series[j-1],to=series[j];
      changes.push({from,to,...difference(rgb.get(from),rgb.get(to),v.eye)});
    }
  return {n:v.eye,pairs:photos.length,black:photos.filter(f=>f.black).map(f=>f.label),strides:named.length,
    repeats,changes,photos,combined:digest(photos)};
}

export async function inspect(game,old,dir){
  const {v,prior,proof}=load(game,old,dir);
  const match=opening(v,prior),stall=leave(v),sensor=keypad(v),wait=linger(v);
  const run=motion(v,prior),slide=flap(v),door=entry(v,run),shelter=cover(v),end=ending(v);
  const pixels=await pictures(v,dir);
  eq([run.steps,run.ticks,run.t],[end.step,end.ticks,end.t]);
  eq(slide.accepted,{...door.start,rule:at(v,'flap-accepted').rule});eq(door.inside,shelter.inside);
  eq([sensor.released,wait.start],[{step:match.step,t:match.t},sensor.released]);
  const r={game:v.summary,browser:v.version,renderer:v.card,script:v.script,iwer:v.iwer,device:v.device,query:v.query,
    plan:v.plan,tent:{...proof,batches:v.rows.length,match,stall,sensor,wait,run,slide,door,shelter,end,pixels}};
  eq(r,JSON.parse(JSON.stringify(r)));
  return r;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===resolve(process.argv[1])){
  const [game,old,dir,path,action,...extra]=process.argv.slice(2);eq(extra,[]);
  const audit=await inspect(game,old,dir);
  const {batches,run,wait,door,end,pixels}=audit.tent;
  console.log('Tent XR replay',batches,run.steps,run.ticks,run.metres,run.rooms.join(' '));
  console.log('Tent XR shift',wait.seconds,run.flight.extra,'entry',door.inside,'seen by',door.witness.seenBy);
  console.log('Tent XR report',end.t,end.clock,end.report.line,pixels.pairs,'stereo',pixels.black.length,'black');
  receipt(action,path,audit,'Tent VR audit');
}
