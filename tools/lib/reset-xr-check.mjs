// R487. Follow a third fault from the stall to the actual wall panel.
// Controller inputs are the only history the live page receives.
// node tools/lib/reset-xr-check.mjs GAME R486_WATCH VISIT REPORT write|read
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {XR} from '../../src/xr/numbers.js';
import {clockText} from '../../src/game/session.js';
import {WORDS,FIX_BY_HAND} from '../../src/game/input.js';
import {hz,per,dt,map,rules} from './listener-walk.mjs';
import {sha,digest} from './locker-night.mjs';
import {breakerGame,inspectBuild} from './comfort-release.mjs';
import {query,walk,eye} from './plant-xr-steps.mjs';
import {point,near,gap,network} from './plant-xr-replay.mjs';
import {runPads,sample as at,span,stereo} from './second-xr-replay.mjs';
import {exit,reach} from './second-xr-check.mjs';
import {local,receipt} from './inset-saved.mjs';

const eq=assert.deepEqual,round=x=>+x.toFixed(6);
const key=({n,label,head,left,right})=>({n,label,head,left,right});
const stamp=r=>({step:r.game.steps,t:r.t}),feet=r=>[r.game.x,r.game.z];
const panel=map.jobs.find(j=>j.code==='J6'),tent=map.hides.find(h=>h.code==='H12');
const keys=['1','5','9','enter'],zero=[0,0,0,0,0,0,0];
const pins={record:'2338d3fdc5ad947d0f2a58a1f5804d4f920ed0c0130de25144eeaeceb392aeff',
  samples:799,controls:'4dba842db99214785d22054b5008190caca7ed6d5b17142bd3ff8b1e8013b3a9'};
const unpack=b=>JSON.parse(gunzipSync(b));
// The route passes through the Lobby twice and exits two hides.
const laterAt=(v,label)=>at({rows:v.rows.slice(pins.samples)},label);

export function load(game,old,dir){
  local(old,dir);
  const {site,files,summary}=inspectBuild(game);
  try{
    const saved=read(join(old,'visit.json.gz'));eq(sha(saved),pins.record);
    const bytes=read(join(dir,'visit.json.gz')),copy=read(join(dir,'observations.json.gz')),v=unpack(bytes);
    eq(digest(unpack(copy)),digest({...v,shots:v.shots.map(({image,...s})=>s)}));
    eq([v.summary,summary.game,v.script,v.query,v.plan,v.eye,v.mode,v.iwer],
      [summary,breakerGame.game,breakerGame.js,query,digest(walk()),eye/2,'reset',sha(read('node_modules/iwer/build/iwer.min.js'))]);
    return {v,prior:unpack(saved),proof:{record:sha(bytes),observed:sha(copy),served:network(v,files)}};
  }finally{site.clean();}
}
export function opening(v,prior){
  eq(v.opening,pins);eq(prior.mode,'watch');eq(prior.rows.length,pins.samples);
  for(const k of ['summary','script','version','card','device','iwer','query','plan','eye','before','first','light','menu','offset'])
    eq(v[k],prior[k],k);
  eq([v.device,v.before,v.first.seed,v.first.brain,v.light],['Meta Quest 3',{phase:'title',night:0},32,null,'right']);
  const rows=v.rows.slice(0,pins.samples),last=rows.at(-1);
  eq(digest(rows.map(key)),pins.controls);
  // Holding a draw for the R486 masks changes the absolute count, not
  // the steps, pads, game, poses, job sensors or clocks at the endpoints.
  for(const [i,r] of rows.entries()){
    const strip=({count,clock,caught,reports,...p})=>{assert(!caught&&!reports?.length);return p;};
    const q=prior.rows[i],observed=strip(r),control=strip(q);
    // R486 assigned this label after the draw. R487 knew it before
    // the draw so it also queried the screen. Check every extra field.
    if(r.label==='alert-now'){
      eq([i,r.words,r.said,r.tablet,r.tabletWords,r.tabletEyes,r.attached],[789,q.lines,'',false,null,null,true]);
      for(const k of ['words','said','tablet','tabletWords','tabletEyes','attached']){
        assert(!Object.hasOwn(control,k));delete observed[k];
      }
    }
    eq(observed,control,'opening '+i+' '+r.label);
    eq(r.clock-rows[0].clock,q.clock-prior.rows[0].clock);
  }
  eq([last.label,last.game.steps,last.t,last.player.hidden,last.game.cam,last.game.tablet,last.game.torch,
    last.faults.map(f=>[f.code,f.fixedAt])],['ready',31385,523,'H23',2,false,false,[['J1',46],['J12',376],['J6',-1]]]);
  eq(last.rule,prior.beats.length);
  eq(digest(v.beats.slice(0,last.rule)),digest(prior.beats));
  assert(v.shots.every(s=>s.index>=pins.samples));
  return {...pins,...stamp(last),rules:digest(prior.beats),ticks:last.rule};
}

export function leave(v){
  const rows=span(v,'ready','wait-60'),begin=rows[0],end=rows.at(-1);
  eq(rows.length,61);
  for(const [i,r] of rows.slice(1).entries()){
    eq([r.n,r.game.steps,r.t,r.head,r.left,r.right,r.pulses,r.player.hidden,r.game.phase,r.shell,
      r.faults,r.game.tablet,r.game.torch,r.strobe,r.result],[hz,begin.game.steps+(i+1)*hz,begin.t+i+1,
      begin.head,begin.left,begin.right,3,'H23','hidden',true,begin.faults,false,false,true,null]);
  }
  const ticks=v.beats.filter(b=>b.step>=begin.game.steps&&b.step<end.game.steps);
  eq(ticks.length,60/dt);
  for(const b of ticks)eq([b.hidden,b.prev,b.input.pace,b.input.fix,b.input.leave,b.input.flash,b.input.tablet],
    [22,'hidden','still',-1,false,false,false]);
  const door=exit(v,'push');
  eq([door.code,door.steps,door.discontinuity,door.moves.at(-2).edge,door.need],['H23',45,0,149,150]);
  return {start:stamp(begin),end:stamp(end),seconds:end.t-begin.t,ticks:ticks.length,door};
}

// Recreate every 60 Hz move, not just the positions once a second.
// Group steps by pace; disallow jumps between a turn and the next lane.
export function motion(v){
  const floor=[],entries=[];
  const a=runPads(v,{reset:true,walk:true,cameras:true,floorStep:p=>floor.push(p),entryStep:p=>entries.push(p)});
  const lanes=[
    ['aisle-out',36.5,37.5,'sneak'],['lobby',33.9,37.5,'run'],['settee',27.5,37.5,'run'],
    ['desk',27.5,32.5,'run'],['arch',20.1,32.5,'run'],['casts',17.5,32.5,'run'],
    ['skirt-plinth',17.5,33.3,'run'],['court',8.5,33.3,'run'],['armour',8.5,30,'sneak'],
    ['horse',8.5,panel.y,'sneak'],['panel',panel.x,panel.y,'sneak'],
    ['flight',8.5,panel.y,'run'],['past-case',8.5,27.9,'run'],['line-up',8.5,tent.ey,'walk'],
    // The last requested second contains 47 walking steps and 13
    // steps of catch animation. The latter cannot count as travel.
    ['helmets',tent.ex-13*rules.player.walk/hz,tent.ey,'walk']];
  const path=[],counts={run:0,walk:0,sneak:0};
  let from=floor[0],i=1;
  eq(from.step,at(v,'free').game.steps);
  for(const [label,x,z,pace] of lanes){
    const end=laterAt(v,label),dist=Math.hypot(x-from.x,z-from.z);
    const steps=Math.round(hz*dist/rules.player[pace]);
    assert(steps>0);near(steps*rules.player[pace]/hz,dist);
    const start=end.game.steps-steps;
    assert(start>=from.step);
    for(let j=from.step+1;j<=end.game.steps;j++){
      const f=floor[i++],k=Math.max(0,j-start)/steps;
      eq([f.step,f.pace],[j,k?pace:'still'],label);
      point([f.x,f.z],[from.x+k*(x-from.x),from.z+k*(z-from.z)]);
    }
    point(feet(end),[x,z]);counts[pace]+=steps;
    path.push({label,...stamp(end),start:start+1,pace,steps,metres:round(dist),x,z});
    from=floor[i-1];
  }
  eq([i,floor.length,floor.at(-1).step],[2491,2491,at(v,'helmets').game.steps]);
  const later=v.rows.slice(pins.samples);
  eq(later.filter(r=>r.left.buttons[3]).map(r=>r.label),['lobby-click','flight-click']);
  for(const r of later){
    eq(r.right.buttons,zero);eq([r.left.buttons[0],r.left.buttons[5],r.game.crouch,r.game.torch],[0,0,false,false]);
    assert(!r.piece.use&&!r.tap.use);
  }
  eq(later.filter(r=>r.left.buttons[4]||r.game.tablet).map(r=>r.label),[]);
  eq(later.filter(r=>r.intent.use&&!r.pad.use).map(r=>r.label),['push-request']);
  eq(a.events.filter(e=>e.type==='break').map(e=>[e.job,e.t]),[['J1',27],['J12',288.25],['J6',520.75]]);
  eq(a.events.filter(e=>e.type==='fixed').map(e=>e.job),['J1','J12','J6']);
  eq(a.events.filter(e=>e.type==='hide').map(e=>e.hide),['H7','H23']);
  eq(entries.map(p=>p.code),['H7','H23']);
  const hunts=a.events.filter(e=>['hunt','giveup','found','caught'].includes(e.type));
  eq(hunts.map(e=>[e.t,e.type,e.who]),[[587.75,'hunt','statue'],[607.75,'giveup','statue'],
    [624,'hunt','statue'],[626,'caught','statue']]);
  const cues=v.beats.flatMap(b=>b.sounds.filter(s=>['hunt starts','hunt ends'].includes(s.what)).map(s=>
    [b.t,s.what==='hunt starts'?'hunt':'giveup',s.who]));
  eq(cues,hunts.filter(e=>e.type==='hunt'||e.type==='giveup').map(e=>[e.t,e.type,e.who]));
  const close=v.beats.filter(b=>b.step+1>=floor[0].step&&b.step+1<=floor.at(-1).step);
  const closest=Object.fromEntries(v.final.creatures.map(({id})=>{
    const by=close.map(b=>({step:b.step+1,t:b.t,room:b.room,...b.awake.find(c=>c.id===id)}));
    assert(by.every(p=>p.id===id&&p.direct>0));
    return [id,by.reduce((q,p)=>q.direct<=p.direct?q:p)];
  }));
  const metres=Object.fromEntries(Object.entries(counts).map(([k,n])=>[k,round(n*rules.player[k]/hz)]));
  const total=round(a.sneakMetres+a.runMetres+a.walkMetres);
  return {steps:a.steps,ticks:a.ticks,t:a.t,rooms:a.rooms,path,counts,metres,free:floor.length,allMetres:total,
    allSteps:{run:a.ran,walk:a.walked,sneak:a.sneaked},events:a.events,hunts,entries,closest,
    sightings:a.sightings,lines:a.lines,input:a.input,poses:a.poses,controls:digest(v.rows.map(key)),track:digest(floor)};
}

// Check the room data separately from the XR hit test. The origin of
// each of the little keys is behind its front surface. The visible
// ring follows the key whose share of the count is current, NOT the
// key that happens to be furthest down in an interpolated picture.
const reset=JSON.parse(read('data/rooms/armour.json')).own_things.find(q=>q.code==='J6');
const props=JSON.parse(read('data/props.json'));
const active=r=>r.faults[2].fixedAt<0;
const who=r=>r.faults[2].worked;
const degrees=x=>x*180/Math.PI;
const mm=x=>Math.round(x*1000);
function caps(r){
  const {pad}=r,broken=active(r),amount=who(r)/panel.secs;
  const turn=broken?Math.floor(amount*keys.length):-1;
  eq([pad.real,pad.told,pad.drawn,pad.broken,pad.target,pad.turn,pad.parts.length,r.strobe],
    [true,true,false,broken,amount,turn,4,broken],r.label);
  const pushes=[];
  for(const [i,p] of pad.parts.entries()){
    const m=reset.move[i],prop=props[m.body],[q]=prop.place;
    eq([q.rot,q.code,q.room,m.body,m.axis,m.kind,m.from,m.to],
      [90,'J6','armour','reset_key_'+keys[i],'z','slide',0,-.002]);
    const role=!broken?'rest':i===turn?'now':i<turn?'done':'wait';
    eq([p.kind,p.to,p.role,p.body,p.back,p.measured,p.ring],
      ['button',(i+1)/4,role,m.body+'@J6',true,true,i===turn],r.label);
    point(p.looks,[1,0,0]);
    const [a,b]=prop.box;
    near(p.lift,b[2]-m.grip[2]);near(p.across,Math.hypot(b[0],b[1]));
    assert(p.local>=0&&p.local<=1);
    near(p.value,p.local*m.to);near(p.push,-p.value);
    point(p.face,[q.x+b[2]+p.value,q.y,q.z]);
    if(broken){
      eq([r.game.focus,r.player.room,r.game.tablet,r.game.phase,r.game.pace],
        [{kind:'job',i:5},panel.room,false,'free','still']);
      const expected=FIX_BY_HAND(panel.fix,panel.secs-who(r));
      eq([r.prompt,r.lines,r.game.prompt],[expected,[expected],expected]);
    }else eq([r.prompt,r.game.focus],[null,null]);
    pushes.push(round(p.push*1000));
  }
  return pushes;
}
export function keypad(v){
  const ring=at(v,'ring'),done=at(v,'reset-done'),r0=at(v,'panel');
  const trials=span(v,'ring','reset-done');
  const work=v.beats.filter(b=>b.input.fix===2);
  eq([panel.code,panel.secs,keys.length,XR.fix.in,work.length],['J6',4,4,.006,panel.secs/dt]);
  eq([who(r0),who(ring),ring.pad.turn,done.pad.turn,who(done)],[0,0,0,-1,4]);
  eq([ring.n,ring.game.steps-r0.game.steps,r0.player.room,ring.game.torch],[per,per,'armour',false]);
  point(feet(r0),[panel.x,panel.y]);near(Math.cos((ring.rig.yaw-90)*Math.PI/180),1);
  const sequence=[],changes=[],probes=[],faces=[];
  let last=null;
  for(const r of trials){
    point(feet(r),[panel.x,panel.y]);
    near(r.game.speed,0);
    eq([r.left.buttons,r.right.buttons,r.wish.grab,r.wish.use,r.intent.use,r.pulses,r.torch.on],
      [zero,zero,false,false,r.pad.use,4,false],r.label);
    for(const s of [r.left,r.right])point(s.axes.slice(2),[0,0]);
    const push=caps(r);
    if(last!==r.pad.turn)changes.push({key:keys[r.pad.turn]??'clear',...stamp(r),worked:who(r),push});
    last=r.pad.turn;
    if(active(r)){
      eq(r.inside.length,2);
      for(const e of r.inside){
        assert(e.ahead&&e.whole);
        for(const [a,b] of [e.across,e.down])assert(a>=0&&a<b&&b<=1);
      }
      probes.push({label:r.label,...stamp(r),text:r.prompt,eyes:r.inside});
    }
    faces.push([r.game.steps,r.pad.parts.map(p=>[p.face,p.role,p.local,p.ring,p.depth,p.side])]);
  }
  eq(changes.map(s=>[s.key,s.worked]),[...keys,'clear'].map((k,i)=>[k,i]));
  const tags=['ring'];
  for(const [i,id] of keys.entries()){
    const part=span(v,'hover-'+id,'release-'+id),[hover,touch,press,...rest]=part,end=rest.pop();
    const held=[press,...rest],first=work[i*4],finish=work[i*4+3];
    const labels=['hover-'+id,'touch-'+id,'press-'+id,...Array.from({length:4},(_,k)=>'key-'+id+'-'+(k+1)),'release-'+id];
    eq(part.map(r=>r.label),labels);tags.push(...labels);
    eq([hover.n,touch.n,press.n,end.n],[4,1,1,4]);
    for(const r of part){
      const p=r.pad.parts[i],down=held.includes(r);
      eq([r.pad.pressed,r.pad.use,r.intent.use],[down?i:-1,down,down],r.label);
      if(r===end&&!active(r))continue; // no job in focus: last depths are stale
      const depth=r===hover||r===end?-.022:r===touch?.005:.010;
      near(p.depth,depth);near(p.side,0);
      const prev=trials[trials.indexOf(r)-1].pad.parts[i];
      point(r.tip,prev.face.map((x,j)=>x-depth*prev.looks[j]));
    }
    eq([who(hover),who(touch),who(press),who(end),touch.pad.turn,press.pad.turn,active(end)],
      [i,i,i,i+1,i,i,i!==keys.length-1]);
    eq(first.step,Math.ceil(press.game.steps/per)*per);
    for(const [j,r] of rest.entries()){
      const b=work[i*4+j],a=b.input;
      eq([r.game.steps,b.t,b.step,b.prev,b.room,a.pace,a.tablet,a.flash,b.jobs[2].prog,who(r),
        r.pad.turn,r.player.fixing],[b.step+1,r.t,first.step+j*per,'free','armour','still',false,false,
        i+(j+1)*dt,i+(j+1)*dt,j===3?(i===3?-1:i+1):i,i===3&&j===3?null:'J6'],r.label);
      point([b.x,b.z],[panel.x,panel.y]);
    }
    const travel=part.map(r=>round(1000*r.pad.parts[i].push));
    assert(Math.max(...travel)>0);
    sequence.push({key:id,hover:stamp(hover),short:stamp(touch),press:stamp(press),first:first.t,
      completed:finish.t,release:stamp(end),depths:[hover,touch,press].map(r=>round(r.pad.parts[i].depth*1000)),
      pressTip:press.tip,travel,reach:reach(held),ticks:rest.map(stamp)});
  }
  tags.push('reset-done');eq(trials.map(r=>r.label),tags);
  const job=done.faults[2],alarms=[],repairs=[],working=[],clears=[];
  for(const b of v.beats){
    for(const s of b.sounds)if(s.job==='J6'){
      if(s.what==='fault starts')alarms.push(b.t);
      else if(s.what==='fault')repairs.push(b.t);
      else if(s.what==='fixing'){eq(s.loud,false);working.push(b.t);}
      else if(s.what==='fault fixed')clears.push(b.t);
      else assert.fail('extra J6 signal');
    }
  }
  eq(alarms,[job.brokeAt]);eq(clears,[job.fixedAt]);eq(job.fixedAt,work.at(-1).t);
  eq(repairs,Array.from({length:(job.fixedAt-job.brokeAt)/dt},(_,i)=>job.brokeAt+i*dt));
  eq(working,work.slice(0,-1).map(b=>b.t));
  const clear=at(v,'key-enter-4');
  for(const r of v.rows.slice(pins.samples))eq([r.strobe,r.pad.broken],[r.t<job.fixedAt,r.t<job.fixedAt]);
  return {alarm:job.brokeAt,arrival:stamp(r0),stationary:stamp(ring),line:ring.prompt,
    threshold:mm(XR.fix.in),sequence,changes,work:work.length*dt,elapsed:job.fixedAt-ring.t,
    fixed:stamp(clear),released:stamp(done),job,litFor:job.fixedAt-job.brokeAt,
    signals:{alarm:alarms,active:repairs.length,working:working.length,fixed:clears},
    reach:reach(trials.slice(1,-1)),prompts:probes.length,bounds:digest(probes),faces:digest(faces)};
}

// Focus belongs to the frozen body. It is not a displayed prompt,
// a hand on the cloth, or evidence that the guard got inside.
export function approach(v){
  const start=at(v,'line-up'),hit=at(v,'helmets'),p=span(v,'line-up','helmets'),mid=p[1];
  const hand=JSON.parse(read('data/rooms/armour.json')).own_things.find(o=>o.code===tent.code).grip;
  eq([tent.code,tent.kind,tent.entry,tent.room],['H12','soft','quiet','armour']);
  eq(p.map(r=>r.label),['line-up','','helmets']);
  const stride=rules.player.walk/hz,planned=Math.round((tent.ex-start.game.x)/stride);
  const walked=hit.game.steps-start.game.steps,left=planned-walked;
  eq([planned,walked,left,mid.n,hit.n,hit.catch.steps],[120,107,13,hz,hz,left]);
  for(const r of [mid,hit]){
    eq([r.wish.pace,r.intent.pace,r.game.pace,r.game.phase,r.player.hidden,r.player.gettingIn,
      r.pulses,r.left.buttons,r.intent.use,r.intent.grab,r.shell],
      ['walk','walk','walk','free',null,false,4,zero,false,false,false]);
    point(r.left.axes.slice(2),[0,-1]);
    const x=start.game.x+(r.game.steps-start.game.steps)*stride;
    point(feet(r),[x,tent.ey]);point([r.game.shownX,r.game.shownZ],[x-stride,tent.ey]);
  }
  eq([mid.phase,mid.edge,mid.game.prompt],['night',null,'Left grip: pick up a gauntlet (Table of helmets)']);
  const line='Left grip on the edge, drawn aside: hide in here ('+tent.name+')';
  eq([hit.phase,hit.game.focus,hit.game.prompt,hit.drawn,hit.prompt,hit.words],
    ['caught',{kind:'hide',i:map.hides.indexOf(tent)},line,null,null,[]]);
  eq(hit.edge,{code:tent.code,mode:'in',kind:'soft',open:true,given:true,upright:false,rest:hand,way:[0,0,-1],
    need:XR.way.pull,d:0,handle:hand,held:false,spent:false});
  assert(v.first.hides.open.includes(tent.code));
  const free=span(v,'free','helmets');
  for(const r of free)eq([r.left.buttons[1],r.pulses,r.player.hidden,r.player.gettingIn,r.game.tablet],
    [0,4,null,false,false]);
  assert(!v.beats.some(b=>b.input.hide===map.hides.indexOf(tent)));
  const hunt=v.beats.filter(b=>b.t>=624);
  eq(hunt.length,1+2/dt);
  const chase=hunt.map((b,j)=>{
    const c=b.awake.find(c=>c.id==='statue');
    eq([b.t,c.mode,b.input.pace,b.input.flash,b.hidden],[624+j*dt,'chase',j<2?'run':'walk',false,-1]);
    near(c.direct,gap([b.x,b.z],c.pos));
    return {t:b.t,step:b.step+1,pos:[b.x,b.z].map(round),statue:c.pos.map(round),metres:round(c.direct)};
  });
  for(let j=1;j<chase.length;j++)assert(chase[j].metres<chase[j-1].metres);
  const caught=hunt.at(-1);
  point([caught.x,caught.z],[hit.game.shownX,hit.game.shownZ]);
  eq(caught.events,[{type:'caught',who:'statue'}]);
  return {code:tent.code,entry:null,planned,walked,left,mid:stamp(mid),at:stamp(hit),line,hand,
    guard:feet(hit).map(round),target:[tent.ex,tent.ey],short:round(left*stride),
    gripGap:round(gap(hit.grip,hand)),chase};
}

export function ending(v){
  const end=at(v,'helmets'),body=end.game.steps,before=v.rows[v.rows.indexOf(end)-1],start=at(v,'start');
  const {player,result}=v.final,n=v.beats.length,t=(n-1)*dt,clock=clockText(t,rules.night);
  eq([body,body-1,n,t,clock],[(n-1)*per+1,v.beats.at(-1).step,2505,626,'5:13 AM']);
  eq([before.phase,before.t,before.result,before.reports],['night',625,null,[]]);
  eq([v.final.over,v.final.phase,v.final.night,v.final.brain,v.final.caught,v.final.clock,v.final.step,v.final.t],
    [true,'title',1,null,null,clock,n-1,t]);
  eq([result.win,result.reason,result.endT,result.caughtBy,result.jobsFixed,result.faultsAtEnd,result.jobs,result.hides,result.chases],
    [false,'caught',t,'statue',3,[],['J1','J12','J6'],2,[2,0,0]]);
  eq([player.hidden,player.room,player.pace,player.flashlight,player.tablet],[null,'armour','walk',false,false]);
  eq(v.stop,{reason:'night ended during helmets',phase:'caught',step:body,t,result,player});
  const cue=v.beats.flatMap(b=>b.sounds.filter(s=>['scream','catch hit','dawn'].includes(s.what)).map(s=>[b.t,s]));
  eq(cue,[[t,{what:'scream',who:'statue'}],[t,{what:'catch hit',who:'statue',after:.82}]]);
  const line='Night 1: The Statue caught you at '+clock+', with 3 of '+rules.jobs.count+' faults fixed.';
  const item={night:1,seed:query.seed,win:false,reason:'caught',caughtBy:'statue',endT:t,clock,jobs:result.jobs,jobsFixed:3,
    order:v.first.order,shut:v.first.hides.shut,line,atCatch:{flashlight:false,cover:null}};
  const office=[map.start.x,map.start.y],c=rules.stage.catch,until=(c.turn+c.face+c.black)*hz;
  const tail=v.rows.slice(v.rows.indexOf(end)),board=[];
  eq(tail.map(r=>r.label),['helmets','lunge-18','lunge-36','lunge-60','lunge-84','black-0','black-1','report']);
  const ages=[13,18,36,60,84,144,204,264];
  for(const [i,r] of tail.entries()){
    const age=ages[i],since=age/hz,title=age>=until,black=!title&&since>c.turn+c.face;
    const span=i?age-ages[i-1]:body-before.game.steps+age;
    eq([r.phase,r.clock-start.clock,r.n,r.asked,r.game,r.rule,r.t,r.player,r.actors,r.faults,r.clockText,
      r.result,r.reports,r.shell,r.title,r.closing,r.prompt,r.veil.cut,r.veil.dark],
      [title?'title':'caught',body+age,span,body,end.game,n-1,t,player,v.final.creatures,v.final.faults,
        clock,result,[item],false,title,'',null,0,+black],r.label);
    eq([r.present,r.eyes,r.wish.hands,r.source,r.seen,r.left.buttons,r.right.buttons],
      [true,2,2,'VR sticks and hands','visible',zero,zero]);
    point([r.rig.x,r.rig.z],title?office:feet(end));
    near(r.rig.yaw,title?180:-90);
    if(title){
      eq([r.catch,r.caught,r.summaryLine,r.board.screen,r.board.screenLines],
        [null,null,line,'title',['Horror VR Game',line,
          'Your flashlight was off.\nAim at its chest to freeze it.\nIn play: Right trigger toggles the flashlight.',
          WORDS.headset.retry,WORDS.headset.next,WORDS.headset.settings]]);
    }else{
      eq([r.board.screen,r.board.screenLines,r.summaryLine],[null,[],'']);
      const x=(since-.5*c.turn)/(c.face*c.gutter/c.flickers),slot=Math.floor(x),p=x-slot;
      const beam=slot<0||slot>=c.flickers||p<c.lit;
      const k=slot<0?0:slot>=c.flickers?1:(slot+(beam?0:(p-c.lit)/(1-c.lit)))/c.flickers;
      eq([r.caught.who,r.caught.name,r.caught.beam,r.torch.on,r.caught.black,r.caught.k,r.caught.since,
        r.catch.steps,r.catch.who,r.game.torch],
        ['statue','The Statue',beam,beam,black,+k.toFixed(3),+since.toFixed(3),age,0,false],r.label);
      if(black)eq(r.catch.aim,null);
      else{
        assert(r.catch.shown);point(r.catch.aim.head,r.catch.head);
        near(Math.cos(r.catch.aim.yaw-r.rig.yaw*Math.PI/180),1);near(r.catch.aim.pitch,0);
      }
    }
    board.push({label:r.label,age,phase:r.phase,place:[r.rig.x,r.rig.z],beam:r.caught?.beam??null,black,screen:r.board.screen});
  }
  eq(at(v,'lunge-60').catch.head,at(v,'lunge-84').catch.head);
  return {ticks:n,gameSteps:body,t,clock,from:stamp(before),result,guard:player,report:item,
    cue,office,board,firstTitle:board.find(q=>q.phase==='title').age,knownDuration:until,lastTitle:board.at(-1).age};
}

export async function pictures(v,dir){
  const manual=['push-offer','push-short','push-request','push-accepted','last-out','free','outside',
    'toward-lobby','lobby','desk','arch','casts','court','armour','horse','panel','ring',
    ...keys.flatMap(id=>['press-'+id,'key-'+id+'-2']),'reset-done','back-to-hall','turn-east',
    'flight','past-case','helmets','lunge-18','lunge-36','lunge-60','lunge-84','report'];
  const named=v.rows.filter(r=>r.label.startsWith('stride-')&&r.game.steps>31385);
  for(const r of named)eq([r.label,r.n,r.game.pace],['stride-'+r.game.steps,per,'run']);
  const want=[...named.map(r=>r.label),...manual];
  eq(v.shots.map(s=>s.label).sort(),want.slice().sort());
  eq(readdirSync(dir).sort(),['observations.json.gz','visit.json.gz',...want.map(s=>s+'.webp')].sort());
  const photos=[];
  let index=pins.samples-1;
  for(const s of v.shots){
    const r=v.rows[s.index];assert(s.index>index);index=s.index;
    eq(r,laterAt(v,s.label));
    eq([s.step,s.frame,s.rig,s.veil,s.hide,s.pad,s.edge,s.torch],
      [r.game.steps,r.count+1,r.rig,r.veil,r.hide,r.pad.parts,r.drawn,r.torch],s.label);
    if(v.rows[index+1])eq(v.rows[index+1].count,s.frame+1);
    const pitch=degrees(2*Math.atan2(r.head[3],r.head[6]));
    point([s.head.x,s.head.y,s.head.z,s.head.pitch,s.head.roll,s.head.eyesApart],
      [r.rig.x,r.rig.y+r.head[1],r.rig.z,pitch,0,.063]);
    near(Math.cos((s.head.yaw-r.rig.yaw)*Math.PI/180),1);
    if(r.phase==='night')point([s.head.x,s.head.z],[r.game.shownX,r.game.shownZ]);
    const black=['push-accepted','last-out'].includes(r.label);
    eq([r.veil.dark===1,r.veil.cut===1],[black,black]);
    assert(/^[0-9a-f]{64}$/.test(s.image.raw));
    const measured=await stereo(read(join(dir,s.label+'.webp')),v.eye,s,black);
    photos.push({label:r.label,index,step:s.step,t:r.t,phase:r.phase,pose:r.game.phase,room:r.player.room,
      place:[s.head.x,s.head.z],yaw:s.head.yaw,clock:r.clockText,torch:r.game.torch,
      prompt:r.prompt,black,strobe:r.strobe,...measured});
  }
  const light=photos.filter(f=>!f.black);
  // The stand-in holds its lit pose. These are two genuinely equal
  // pairs 24 steps apart, not two distinct views to show the player.
  const full=light.find(f=>f.label==='lunge-60'),hold=light.find(f=>f.label==='lunge-84');
  eq([full.rgb,full.eyes],[hold.rgb,hold.eyes]);
  // Do not infer visibility from a moving joint. Measure only the
  // change in the actual two views, without assigning it to an object.
  const ids=new Map(),same=[];
  for(const f of light)for(const [j,id] of f.eyes.entries()){
    if(ids.has(id))same.push([ids.get(id),f.label,j]);
    ids.set(id,f.label);
  }
  eq(same,[['helmets','lunge-18',0],['lunge-60','lunge-84',0],['lunge-60','lunge-84',1]]);
  const changes=[];
  let last=null;
  for(const f of light.filter(f=>f.phase==='caught')){
    const rgb=await sharp(read(join(dir,f.label+'.webp'))).removeAlpha().raw().toBuffer();
    if(last){
      const changed=[0,0],peak=[0,0];
      for(let i=0;i<rgb.length;i+=3){
        const side=+(i/3%(v.eye*2)>=v.eye);
        let delta=0;
        for(let j=i;j<i+3;j++)delta=Math.max(delta,Math.abs(rgb[j]-last[j]));
        changed[side]+=+(delta>0);peak[side]=Math.max(peak[side],delta);
      }
      changes.push({to:f.label,changed,peak});
    }
    last=rgb;
  }
  eq(changes.map(p=>p.changed),[[0,2],[44859,44855],[101371,100479],[0,0]]);
  eq(photos.length-light.length,2);
  return {n:v.eye,pairs:photos.length,black:photos.length-light.length,strides:named.length,changes,
    photos,combined:digest(photos)};
}
export async function inspect(game,old,dir){
  const {v,prior,proof}=load(game,old,dir);
  const match=opening(v,prior),run=motion(v),stall=leave(v),sensor=keypad(v),cover=approach(v),end=ending(v);
  const pixels=await pictures(v,dir);
  eq(run.steps,end.gameSteps);
  eq(run.events.filter(e=>e.type==='fixed').map(e=>[e.job,e.t]),v.final.faults.map(j=>[j.code,j.fixedAt]));
  eq([run.events.at(-1).type,run.events.at(-1).t,cover.at.step,cover.entry],['caught',end.t,end.gameSteps,null]);
  const r={game:v.summary,browser:v.version,renderer:v.card,script:v.script,iwer:v.iwer,device:v.device,query:v.query,
    plan:v.plan,reset:{...proof,batches:v.rows.length,match,run,stall,sensor,cover,end,pixels}};
  eq(r,JSON.parse(JSON.stringify(r)));
  return r;
}
if(process.argv[1]&&fileURLToPath(import.meta.url)===resolve(process.argv[1])){
  const [game,old,dir,path,action,...rest]=process.argv.slice(2);eq(rest,[]);
  const audit=await inspect(game,old,dir);
  const {batches,run,sensor,cover,end,pixels}=audit.reset;
  console.log('Reset XR replay',batches,run.steps,run.ticks,run.allMetres,run.rooms.join(' '));
  console.log('Reset XR hands',sensor.sequence.map(p=>[p.key,p.completed]),sensor.fixed,'caught',cover.at);
  console.log('Reset XR report',end.t,end.clock,end.report.line,pixels.pairs,'stereo',pixels.black,'black');
  receipt(action,path,audit,'Reset VR audit');
}
