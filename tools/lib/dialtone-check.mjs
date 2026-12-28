// R796. The third repair on seed 19, from the title. No state edits.
// node tools/lib/dialtone-check.mjs routes|grips|button|hands|switch|edge|chase|survey
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {hz,per,hash,map,rules,sim,world} from './listener-walk.mjs';
import {other} from './torchpass-input.mjs';
import {play} from './torchpass-play.mjs';
import {fixtures,seal} from './dialtone-room.mjs';
import {start,record} from './dialtone-input.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const near=(a,b,label)=>assert(Math.abs(a-b)<1e-6,label+': '+a+' vs '+b);
const H=map.hides[10],J=map.jobs.find(j=>j.code==='J11');
const doors=['D15','D20'].map(id=>map.doors.find(d=>d.code===id));
const before=[[1800,'wake','listener'],[1800,'break','J3'],[3375,'hide','H23'],[3795,'unhide',null],
  [7485,'fixed','J3'],[9780,'hide','H10'],[16200,'wake','lamp'],[17115,'break','J6'],
  [17325,'unhide',null],[20535,'fixed','J6']];
const calls=[[3298,'H23','in'],[3739,'H23','out'],[9705,'H10','in'],[17275,'H10','out'],[21134,'H11','in']];
const changes=[[3301,'entering'],[3376,'hidden'],[3751,'exiting'],[3796,'free'],[9706,'entering'],
  [9781,'hidden'],[17281,'exiting'],[17326,'free'],[21136,'entering'],[21211,'hidden']];
const plans={
  run:{},walk:{pace:'walk'},sneak:{pace:'sneak'},dark:{prior:'dark'},
  short:{exit:'short'},open:{exit:'open'},shallow:{press:'short'},
  early:{press:'early'},retry:{press:'retry'},later:{delay:1440},escape:{delay:2400},
  before:{delay:3465},stone:{delay:3480},turn:{delay:3480,back:'statue'},
  noise:{delay:4545},rear:{delay:4545,back:'listener'}
};
export function input(key,hand='right',action='same'){
  assert(Object.hasOwn(plans,key),key);
  return {...record({...plans[key],hand,action}),key};
}
export const id=p=>[p.key,p.hand,p.action].join(':');
const offset=p=>p.out==='right'?.00795964:0;
const fixed=p=>p.prior==='early'&&p.exit==='full'&&['retry','full'].includes(p.press)&&p.delay<3480;
const actorsById=['statue','lamp','listener'];
const heardUnlit=Array.from({length:11},(_,i)=>32850+i*per);
const lit=game=>game.things.tellLight().tells.find(v=>v.code==='J11').set;
const go=(p,k)=>p.exit==='full'&&k>=p.times.push;
const work=(p,k)=>p.presses.some(a=>k>=a.start&&k<=a.end&&a.mm>=1000*XR.fix.in);
const reading=(m,k)=>!!m.up&&k>=m.up&&k<m.down;
const job='Cameras (Security office)',clear='Nothing broken right now.';
const warning=['No picture.','The camera server is down.'];

// Read the measured push on the real grip, not just its request flag.
function edge({b,state:{way:w},row,k},p,log){
  const m=p.times,g=w.cur;
  eq(w.pulses,5+Number(go(p,k)),'pulses '+k);
  const at=[m.reach,m.grip,m.short,m.still,m.push,m.release].indexOf(k);
  if(at<0)return;
  const held=p.exit!=='open'&&at>=1&&at<=4,spent=go(p,k)&&at===4;
  const mm=at<2?0:at<4||p.exit==='short'?149:151;
  const x=p.out==='left'?1.05:.75;
  eq([g.code,g.mode,g.kind,g.open,g.need,g.held,g.spent,g.rest,row[p.out].buttons[1]],
    ['H11','out','shut',true,XR.way.inside.push,held,spent,[x,1.32,14.25],+held]);
  near(b.hand[0],x-offset(p),'grip x');near(b.hand[2]-g.rest[2],mm/1000,'push');
  near(g.way[2],1,'normal');
  if(at<5)near(g.d,held?Math.min(mm/1000,g.need):0,'edge');
  eq([w.last.code,w.last.mode,w.last.step],['H11',go(p,k)?'out':'in',go(p,k)?m.push-1:21133]);
  log.push([k,mm,round(b.hand[0]),round(g.d*1000),held,spent,w.pulses]);
}

// The button is a measured mesh in the office. A red signal, timer
// text, measured travel and the rules' paid quarters must all agree.
function panel({game,vr,state:s,pool,row,k,b},p,a){
  const m=p.times,pressed=work(p,k);
  const mm=p.presses.find(t=>t.start<=k&&k<=t.end)?.mm??(k===m.touch?5:-30);
  const h=s.fix.pieces.J11,t=h.parts[0],n=game.session.night,j=n.jobs[2];
  const dead=a.paid<J.secs,lamp=lit(game),tip=s.fix.hand.tip;
  eq([h.real,h.drawn,t.body,t.back,h.broken,h.pressed,h.use,vr.source.last.use],
    [true,false,'recorder_restart@J11',true,dead,pressed?0:-1,pressed,pressed],'button '+k);
  eq([j.code,j.prog,j.fixedAt,n.F.nocam],['J11',a.paid,dead?-1:m.finish/hz,dead]);
  // When the guard is looking back at the Statue the physical tip
  // still reaches the cap. The focus-dependent sensor is then stale,
  // so do not mistake its old sample for a successful button push.
  const facing=dead&&p.back!=='statue';
  eq(b.focus?.o.code==='J11',facing);
  eq(b.prompt,facing?'Hold the recorder button until the timer ends ('+(J.secs-a.paid).toFixed(1)+' s)':'','timer '+k);
  if(dead)assert(['#ff2a1a','#400000'].includes(lamp));else eq(lamp,'#30d060');
  for(const side of ['left','right']){
    const pad=row[side];eq([pad.buttons.some(Boolean),pad.axes.slice(2).some(Boolean)],[false,false]);
  }
  near(tip[0],J.wx+offset(p),'tip x');near(tip[1],1.25,'tip y');near(tip[2],J.wy-mm/1000,'tip z');
  // The ring belongs to the nearby, unfinished button, not to gaze.
  // It remains enabled behind the turned head without giving any time.
  eq(t.ring,dead,'recorder ring '+k);
  if(facing){near(t.fromRest,mm/1000,'depth');near(t.side,offset(p),'side');}
  else if(dead){eq([p.back,pressed,h.use,j.prog],['statue',false,false,0]);}
  const v=pool.api.propBody(t.body).position;
  near(v.x,J.wx,'mesh x');near(v.y,1.25,'mesh y');near(v.z,36.18+t.value,'spring');
  if(pressed)a.used++;
  if([m.hover,m.touch,m.touch+1,m.touch+16,m.almost,m.lift,m.finish,m.off].includes(k))
    a.samples.push([k,mm,pressed,a.paid,lamp,round(-1000*t.value),...tip.map(round)]);
}

// The controller fixture draws to a renderer stub. Count draw requests
// and check both paths through the actual tablet. No pixel claim here.
function tablet({game,k,b},p,a){
  const tab=game.tablet,m=p.times,w=tab.words(),n=game.session.night;
  const previous=k<start,on=previous||reading(m,k);
  const dead=previous?k>31935:!fixed(p)||k<=m.finish;
  eq([b.tablet,!!w,n.F.nocam],[on,on,dead]);
  if(!previous&&k===start)eq(tab.cost.drawn,56);
  const visible=tab.tiles().filter(t=>t.shown).map(t=>t.number);
  if(!on){eq([tab.shown,visible],[-1,[]]);return;}
  const cam=previous||k<m.change?3:4,name=map.cams[cam-1].name;
  const minutes=Math.floor((k-1)*360/(hz*rules.night));
  const clock=Math.floor(minutes/60)+':'+String(minutes%60).padStart(2,'0')+' AM';
  const [,screen,,card]=tab.group.children,show=previous||!dead;
  eq([tab.group.visible,screen.visible,card.visible],[true,!dead,dead]);
  eq([b.cam,w.camera,w.name,w.clock,w.cameras,w.noPicture],[cam-1,cam,name,clock,9,dead?warning:null]);
  eq(w.lines,[clock+'    Camera '+cam+' of 9: '+name,dead?'Broken: '+job:clear]);
  eq(w.sheet,dead?'Broken: The cameras drop out (Security office)':clear);
  eq(w.jobs,dead?[{code:'J11',words:job,row:2}]:[]);
  eq(tab.tiles().map(t=>t.number),[1,2,3,4,5,6,7,8,9]);
  eq([tab.shown,visible],[show?cam-1:-1,show?[cam]:[]]);
  if(!previous){
    a.reads++;
    const count=tab.cost.drawn-a.last;
    if(count){eq(count,1);a.requests.push([k,cam]);a.last++;}
    eq(lit(game)==='#30d060',!dead);
  }
  if(previous||[m.up,m.camera3,m.change,m.camera4].includes(k))
    a.pages.push([k,cam,clock,w.lines[1],dead,tab.cost.drawn]);
}

function expected(p){
  const m=p.times,events=[...before];
  if(p.prior==='early')events.push([20865,'hunt','lamp']);
  events.push([21210,'hide','H11']);
  if(p.prior==='early')events.push([21675,'giveup','lamp']);
  events.push([30600,'wake','statue'],[31935,'break','J11']);
  if(p.exit==='full')events.push([m.free-1,'unhide',null]);
  // Omitting the short beam on the earlier approach to H11 also
  // changes the later patrol. This is not a second safe sprint.
  if(p.prior==='dark')events.push([32850,'hunt','listener'],[33000,'caught','listener']);
  if(p.delay===2400)events.push([35220,'hunt','statue']);
  if(p.delay===3480)events.push([36105,'hunt','statue'],[36600,'caught','statue']);
  if(p.delay===4545)events.push([37335,'hunt','listener'],[37560,'caught','listener']);
  if(fixed(p))events.push([m.finish,'fixed','J11']);
  if(p.delay===2400)events.push([36240,'giveup','statue']);
  return events;
}
const remember=c=>({x:c.px,z:c.py,node:c.node});
function beat(s,k,old,p,a){
  const n=s.night,g=n.P,[stone,,ear]=n.C,h=s.inputs.at(-1),m=p.times;
  const exit=p.exit==='full',turned=exit&&k>=m.free-1;
  const due=work(p,k);
  eq([n.t*hz,s.inputs.length,g.own,g.hidden,h.flash,h.tablet,h.hide,h.leave,h.fix,h.sw],
    [k,k/per+1,true,turned?-1:10,false,reading(m,k),-1,exit&&k===m.out-1,due?2:-1,-1],'rule '+k);
  eq([h.bumps,h.throws,h.lures,n.F.strobe,n.F.haze,n.F.mask,n.F.pa],[[],[],[],false,false,false,false]);
  if(due){a.ticks.push(k);a.paid+=per/hz;}
  eq([n.jobs[2].prog,n.F.nocam],[a.paid,a.paid<J.secs]);
  const dist=Math.hypot(g.px-old.x,g.py-old.z),line=sim.los(old.node,g.node);
  const moon=world.MOON[g.node]===1,limit=moon||g.tablet?rules.statue.seeLit:rules.statue.seeDark;
  eq(stone.sees,turned&&dist<=limit&&line,'sight '+k);
  const heard=ear.heardAt===n.t;
  if(heard)eq(n.sounds.filter(q=>q.self).map(q=>q.what),['run']);
  const row=[k,round(g.px),round(g.py),g.hidden,h.pace,h.fix,round(dist),line,moon,limit,
    stone.sees,stone.mode,stone.lit,round(stone.eP),round(stone.dP),heard,ear.mode,round(ear.eP),round(ear.dP)];
  if([36105,36105-15,36105+15,35220,37335].includes(k)||n.done||p.prior==='dark'&&heard)a.turns.push(row);
  a.beats.push(row);
}

export async function run(f,p,observe){
  const {times:m,hand,out,action,pace}=p,exit=p.exit==='full',stock=action==='same';
  const events=expected(p),caught=events.find(e=>e[1]==='caught'),end=caught?caught[0]+1:m.end;
  const a={grips:[],samples:[],used:0,paid:0,ticks:[],pages:[],requests:[],last:56,reads:0,
    turns:[],beats:[],passes:[],contact:null};
  let prev,old,metres=0,steps=0;
  const feet=[],poses=[],actors=[],tail=[],samples=[],raw=[];
  eq([m.wait,m.grip,m.push,m.out,m.free],[32105,32136,32164,32176,32221].map(k=>k+p.delay));
  const r=await play(f[stock?'stock':'trial'],p,{each:({game,b,k})=>{
    if(k<start)return;
    const s=game.session,n=s.night;
    if(k===start||k%per===1){
      if(old){
        beat(s,k-1,old,p,a);
        samples.push([n.P.node,n.P.hop,n.P.px,n.P.py]);
      }
      old=remember(n.C[0]);
    }
    const phase=!exit||k<m.out?'hidden':k<m.free?'exiting':'free';
    const leg=p.travel.find(l=>k>=l.start&&k<=l.end);
    eq([b.phase,b.hidden,b.pace,b.torch,b.holding,b.tablet,b.cam],
      [phase,phase==='free'?-1:10,leg?pace:'still',false,-1,reading(m,k),k>=m.change?3:2],'body '+k);
    if(phase!=='free'){
      const u=phase==='hidden'?0:(k-m.out+1)/(m.free-m.out);
      near(b.x,H.x,'box x');near(b.z,H.y+u*(H.ey-H.y),'box z');
    }else{
      const d=Math.hypot(b.x-prev[0],b.z-prev[1]);
      near(d,leg?rules.player[pace]/hz:0,'stride '+k);metres+=d;
      if(leg){
        const u=(k-leg.start+1)/(leg.end-leg.start+1);steps++;
        near(b.x,leg.x+u*(leg.u-leg.x),'leg x');near(b.z,leg.z+u*(leg.v-leg.z),'leg z');
        const door=doors[a.passes.length];
        if(door&&(door.wall==='h'?b.z>=door.y-1e-7:b.x>=door.x-1e-7)){
          assert(Math.abs(door.wall==='h'?b.x-door.x:b.z-door.y)<door.w/2);
          a.passes.push([door.code,k,round(b.x),round(b.z)]);
        }
      }
    }
    if(n.done){
      const q=n.result;
      assert(caught,'Unexpected '+q.reason+' by '+q.caughtBy+' on '+id(p)+' at '+(k-1));
      const i=actorsById.indexOf(caught[2]),c=n.C[i],d=i===2?rules.listener.touch:rules.catchR;
      assert(c&&c.id===caught[2]);eq([k-1,b.phase,n.P.hidden<0&&n.P.entering<=0],[caught[0],'free',true]);
      eq([q.reason,q.tCatch,q.caughtBy,q.jobsFixed,q.faultsAtEnd,q.catchWhile],
        ['caught',(k-1)/hz,caught[2],2,['J11'],i===2?'travel':'idle']);
      assert(c.eP<=d&&c.dP<=d+1.2);
      if(i===2){
        assert(['chase','goto','search','hunt','open'].includes(c.mode));
        assert(n.t-c.heardAt>=0&&n.t-c.heardAt<=rules.listener.memory);
      }else assert(c.sees&&(i===1||!c.lit));
      a.contact=[k-1,q.caughtBy,q.catchWhile,round(c.eP),round(c.dP)];
    }
    actors.push(n.C.map((_,i)=>{const c=s.creature(i,0);return [round(c.x),round(c.z),c.mode];}));
    prev=[b.x,b.z];raw.push(prev);feet.push([round(b.x),round(b.z),b.pace,phase]);poses.push([round(b.yaw),round(b.pitch)]);
  },watch:ctx=>{
    const {game,state:s,phase,age,k}=ctx;
    if(phase==='night'&&[31935,31936].includes(k))tablet(ctx,p,a);
    if(k<start)return;
    if(phase==='night'){
      eq([s.settings.light,s.settings.open],[other(out),false]);
      edge(ctx,p,a.grips);tablet(ctx,p,a);
      if(k>=m.hover&&k<=m.off)panel(ctx,p,a);
      if(k===start)eq([s.hide.on,s.hide.i,!!s.hide.corner,s.veil.dark,game.session.night.hideOpen[10]],[true,10,true,0,1]);
      if(k===m.end)eq(game.tablet.group.visible,false);
    }else{
      assert(caught,'Unexpected catch frame on '+id(p));
      eq([phase,s.catch.who,s.hide.on,game.caught().black],['caught',actorsById.indexOf(caught[2]),false,age>=85]);
      if(age>=18&&age<85)eq(s.veil.dark,0);
      tail.push([age,round(s.veil.dark)]);
    }
    observe?.(ctx);
  }});
  const paid=fixed(p)?J.secs:p.press==='early'?7.75:0;
  eq([r.seed,r.assets,r.drift,r.stop,feet.length,tail.length],[19,seal,0,end,end-start+1,caught?180:0]);
  eq(r.events,events);eq(r.calls,[...calls,...exit?[[m.push,'H11','out']]:[]]);
  eq(r.changes,[...changes,...exit?[[m.out,'exiting'],[m.free,'free']]:[]]);
  eq(r.settings,stock?[]:[[3388,hand,1,1,'kept']]);eq(r.writes,stock?[]:[[3448,{light:hand}]]);
  eq(r.screens,[['title',0],['night',0],...caught?[['caught',end],['title',end]]:[]]);
  eq(r.jobs,[['J3',30,124.75,5],['J6',285.25,342.25,4],['J11',532.25,fixed(p)?m.finish/hz:-1,paid]]);
  const unlit=p.prior==='dark';
  eq(r.heard,unlit?heardUnlit.length:p.delay===4545?16:0);
  if(unlit){
    eq(a.beats.filter(row=>row[15]).map(row=>row[0]),heardUnlit);
    eq(a.beats.at(-1).slice(0,6),[33000,25.166667,37.45,-1,'run',-1]);
    eq(a.beats.at(-1).slice(15),[true,'search',.116667,.116667]);
    eq([a.samples,a.ticks,a.contact],[[],[],[33000,'listener','travel',.116667,.116667]]);
  }
  eq([a.paid,a.ticks.length,a.used],[paid,paid*hz/per,paid*hz]);
  eq(a.grips.length,6);eq(a.grips.filter(g=>g[5]).length,+exit);
  eq(a.reads,!caught&&exit?m.down-m.up:0);
  eq(a.pages.slice(0,2).map(v=>v.slice(0,5)),[[31935,3,'4:26 AM',clear,false],[31936,3,'4:26 AM','Broken: '+job,true]]);
  eq(a.requests.map(v=>v[1]),fixed(p)?[...Array(11).fill(3),...Array(11).fill(4)]:[]);
  if(fixed(p))eq([a.requests[0][0],a.requests[11][0],a.last],[m.up,m.change,78]);
  eq(a.passes.map(v=>v[0]),exit?['D15','D20']:[]);
  // The rules sample x=25.166667 at 33000. The body takes one more
  // ordinary 4/60 m stride before the game shows the caught screen.
  const length=exit?2852-(unlit?48:p.delay===4545?44:0):0;
  eq([steps,round(metres)],[length/rules.player[pace],round(length/hz)]);
  eq(r.finish,[caught?'caught':'night',exit?'free':'hidden',exit?-1:10,unlit?25.233333:exit?25.3:.9,
    exit?(unlit||p.delay===4545?37.45:36.716667):13.9,false,false]);
  const trace={...a,beats:hash(a.beats),feet:hash(feet),poses:hash(poses),actors:hash(actors),
    steps,metres:round(metres),tail:hash(tail)};
  return {r,trace,compare:{raw,samples,beats:a.beats}};
}

// Countersteering preserves the six-place foot and actor paths, not
// every six-place distance. Pin the exact discrepancies and require
// the same decisions, route and contact, including the rule ticks.
function compare(a,b,group){
  for(const k of ['feet','actors','contact','passes'])eq(a.t[k],b.t[k],group+' '+k);
  eq(a.r.events,b.r.events);assert.notEqual(a.t.poses,b.t.poses);
  const x=a.compare,y=b.compare,delta=[];
  for(const k of ['raw','samples','beats'])eq(x[k].length,y[k].length);
  const gap=Math.max(...x.raw.map(([u,v],i)=>Math.hypot(u-y.raw[i][0],v-y.raw[i][1])));
  assert(gap<1e-6);
  for(const [i,v] of x.beats.entries()){
    const changed=v.flatMap((s,j)=>s===y.beats[i][j]?[]:[[j,s,y.beats[i][j]]]);
    if(changed.length)delta.push([v[0],changed,x.samples[i],y.samples[i]]);
  }
  const report={gap,steps:x.raw.length,ticks:x.beats.length,delta,signatures:[a.t.beats,b.t.beats]};
  console.log('Differences',group,JSON.stringify(report));
  const expected={
    edge:[[36225,13],[36300,17],[36345,13],[36360,14],[36405,13],[36540,17]],
    chase:[[37320,17],[37365,14],[37380,6],[37425,13],[37440,17]]
  };
  eq(delta.flatMap(([k,d])=>d.map(([j])=>[k,j])),expected[group]);
  for(const [k,changed,left,right] of delta){
    eq(left[0],right[0]);eq(left[1].slice(0,2),right[1].slice(0,2));
    for(const [j,v,w] of changed){
      // Only distance fields; even a single differing sight or hearing
      // flag (or a change in which step rounded differently) must fail.
      assert([6,13,14,17].includes(j)&&Math.abs(v-w)<=1.000001e-6,group+' '+k+' column '+j);
    }
  }
  eq(delta.length===0,a.t.beats===b.t.beats);
  console.log('Countersteer',group,a.t.feet,a.t.actors,hash(report));
}

// Survey candidate departures separately at rule rate. Start every
// night from scratch and compare the unshifted event list to real XR.
async function survey(f){
  const p=input('run'),m=p.times;
  let inputs,cfg;
  const {r}=await run(f,p,({k,game})=>{
    if(k===m.end){inputs=structuredClone(game.session.inputs);cfg=structuredClone(game.session.cfg);}
  });
  const at=Math.ceil(start/per),still=inputs[at-1],out=[];
  eq([still.pace,still.flash,still.tablet,still.leave,still.hide,still.fix],['still',false,false,false,-1,-1]);
  for(let i=0;i<=360;i++){
    const n=sim.openNight(cfg,null,r.seed,{tell:true}),events=[],min=[Infinity,Infinity,Infinity];
    for(let j=0;j<inputs.length+i&&!n.done;j++){
      n.tick(j<at?inputs[j]:j<at+i?still:inputs[j-i]);
      if(j*per>=start+i*per)n.C.forEach((c,h)=>{min[h]=Math.min(min[h],c.eP);});
      for(const e of n.told)if(e.type!=='aware')events.push([j*per,e.type,e.who??e.job??e.what??e.hide??null]);
    }
    if(!i)eq(events,r.events);
    out.push([i*per,i*per/hz,n.done?n.result.caughtBy:'free',n.done?n.result.catchWhile:'-',
      n.jobs[2].prog,events.slice(16),min.map(x=>+x.toFixed(4))]);
  }
  eq(hash(out),'bb051f48bc10ae6e1f1294c964eb798c5c19a7a5a998d482bf206026cd04b1ef');
  const edges=out.filter((v,i)=>!i||v[2]!==out[i-1][2]);
  console.log('Survey',out.length,hash(out),JSON.stringify(edges),hash(r),hash(inputs));
  // Separate rule-only comparison. Omit the short beam on the way
  // INTO the box. Never change the live session or its history. Check
  // this prediction against fresh controller runs starting at title.
  const quiet=sim.openNight(cfg,null,r.seed,{tell:true}),log=[],changed=[],heard=[];
  for(let i=0;i<inputs.length&&!quiet.done;i++){
    const k=i*per,h=inputs[i],drop=k>=20861&&k<20940;
    if(drop){eq(h.flash,true);changed.push(k);}
    quiet.tick(drop?{...h,flash:false}:h);
    if(k>=start&&quiet.C[2].heardAt===quiet.t)heard.push(k);
    for(const e of quiet.told)if(e.type!=='aware')log.push([k,e.type,e.who??e.job??e.what??e.hide??null]);
  }
  eq(changed,[20865,20880,20895,20910,20925]);
  const observation={changed,log,heard,end:quiet.result,player:[quiet.P.px,quiet.P.py],
    gap:quiet.C.map(c=>[c.id,c.eP,c.dP,c.mode,c.sees]),paid:quiet.jobs[2].prog};
  checkUnlit(observation);console.log('Unlit',JSON.stringify(observation));
}

// The independent survey and the full controller replays must agree.
export function checkUnlit({changed,log,heard,end,player,gap,paid}){
  eq(changed,[20865,20880,20895,20910,20925]);
  eq(log,expected({times:{free:32221},exit:'full',prior:'dark',delay:0,press:'full'}));
  eq(heard,heardUnlit);eq(player.map(round),[25.166667,37.45]);
  const [who,e,d,mode]=gap[2];
  eq([who,round(e),round(d),mode,paid],['listener',.116667,.116667,'search',0]);
  eq([end.caughtBy,end.tCatch*hz,end.catchWhile,end.catchMode,end.jobsFixed,end.faultsAtEnd],
    ['listener',33000,'travel','search',2,['J11']]);
}

const groups={routes:['run','walk','sneak','later','escape'],grips:['short','open'],
  button:['shallow','early','retry'],hands:['run','dark'],switch:['run','dark'],
  edge:['before','stone','turn'],chase:['noise','rear']};
export async function verify(group){
  const f=await fixtures(group==='switch');
  if(group==='survey')return survey(f);
  assert(Object.hasOwn(groups,group),group);
  const list=[],runs={};
  async function one(key,hand,action){
    const p=input(key,hand,action),{r,trace:t,compare}=await run(f,p);
    const row=[id(p),hash(r),p.inputs,hash(t),r.stop,r.finish,r.events.slice(15),r.calls.slice(5),
      t.contact,t.metres,t.steps,t.feet,t.poses,t.actors,t.paid,t.last,t.passes,r.heard];
    list.push(row);console.log('Replay',JSON.stringify(row));
    console.log('Steps',id(p),JSON.stringify([t.grips,t.samples,t.pages,t.turns]));
    return {r,t,p,compare};
  }
  for(const name of groups[group]){
    const a=runs[name]=await one(name);
    if(group==='hands'||group==='switch'){
      const b=await one(name,'left',group==='switch'?'switch':'same');
      const sig=({r,t})=>[r.steps,r.path,r.gaze,r.actors,r.rules,r.seal,r.tablet,t.feet,t.actors,t.pages,t.ticks];
      eq(sig(a),sig(b));assert.notEqual(a.r.inputs,b.r.inputs);
      if(group==='switch')eq(a.t,b.t);
      else eq([a.p.out,b.p.out],['right','left']);
      console.log('Matched',name,hash(sig(a)));
    }
  }
  if(group==='grips')eq(runs.short.r.seal,runs.open.r.seal);
  if(group==='button')eq([runs.shallow.t.paid,runs.early.t.paid,runs.retry.t.paid],[0,7.75,8]);
  if(group==='routes')eq(Object.values(runs).map(q=>q.r.jobs[2][2]*hz),[33600,34320,35745,35040,36000]);
  if(group==='edge'||group==='chase'){
    const [a,b]=Object.values(runs).slice(-2);
    compare(a,b,group);
  }
  console.log('Verified',group,list.length,hash(list));return list;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which,...rest]=process.argv.slice(2);eq(rest,[]);await verify(which);
}
