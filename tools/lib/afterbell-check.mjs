// R793. Start a fresh seed 19 night for every line. A requested action
// isn't a successful one: follow the grip, rule, body and tablet separately.
// node tools/lib/afterbell-check.mjs lanes|hunts|grips
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,per} from './listener-walk.mjs';
import {fixtures} from './torchpass-game.mjs';
import {other} from './torchpass-input.mjs';
import {play} from './torchpass-play.mjs';
import {route,panel} from './afterbell-input.mjs';

const eq=assert.deepStrictEqual,round=v=>+v.toFixed(6);
const opening=[[1800,'wake','listener'],[1800,'break','J3'],[3375,'hide','H23'],
  [3795,'unhide',null],[7485,'fixed','J3']];
const init=[[3301,'entering'],[3376,'hidden'],[3751,'exiting'],[3796,'free']];
const cleared='Nothing broken right now.',alarm='Broken: Motion sensor (Armour hall)';
const caught={burst:8985,brake:8940,ahead:8940};
const hidden={quiet:9781,sprint:8536,walk:8956,stay:9781};
const screens=[['title',0],['night',0]];
const signs=h=>h==='left'?[1,1]:[-1,-1];
const fixed=r=>[r.steps,r.path,r.gaze,r.actors,r.rules,r.seal,r.tablet,r.catch];

export async function run(f,p,observe){
  const {hand,out,action,key,after:m}=p,stock=action==='same',light=other(out);
  const end=caught[key],cover=hidden[key],exit=!!cover&&key!=='stay';
  const poses=[],input=[],table=[],at=[],steps=[],legs=p.legs.filter(l=>l.start>panel);
  const grips=new Map(),wing=new Set([m.firstGrip,m.firstPull,m.firstOpen,m.secondGrip,m.secondPull,
    m.secondOpen,m.probeGrip,m.probeOut,m.probeOpen,m.pushGrip,m.pushUnder,m.pushOut,m.pushOpen]);
  let close=Infinity,nearest,last,furthest=0;
  const r=await play(f[stock?'stock':'trial'],p,{each:({game,b,k})=>{
    if(k<panel)return;
    const c=game.session.creature(2,0),d=Math.hypot(b.x-c.x,b.z-c.z);
    const point=[k,b.phase,b.pace,round(b.x),round(b.z),c.mode,round(c.x),round(c.z),round(d)];
    if(k===panel)eq(point.slice(1,5),['free','still',40.2,1]);
    if(last)furthest=Math.max(furthest,Math.hypot(b.x-last[0],b.z-last[1]));
    last=[b.x,b.z];
    if(b.phase==='free'&&d<close){close=d;nearest=point;}
    if([m.view,8820,8880,8940,8956,17116,17326,m.west,m.stride,m.end].includes(k))
      poses.push([...point,b.yaw]);
    for(const l of legs)if(k>=l.start&&k<=l.end)eq(b.pace,l.speed);
    steps.push(point);
  },watch:ctx=>{
    const {k,game,phase,b,state:s,row}=ctx;
    if(phase==='night'&&k>=panel){
      const g=s.way.cur,t=game.tablet.words();
      eq([s.settings.light,s.settings.mirrored,s.settings.open,b.holding],[light,signs(out),false,-1]);
      if(k>panel)input.push(row);
      if(wing.has(k)){
        assert(!grips.has(k));
        grips.set(k,[b.phase,g.mode,g.held,g.spent,round(g.d*1000),s.way.pulses,b.prompt]);
      }
      if(t&&table.at(-1)?.[1]!==t.lines[1])table.push([k,t.lines[1],t.clock,t.camera]);
      if([m.up,17115,17116,m.read,m.down,m.lower].includes(k))
        at.push([k,t?.lines[1]??null,t?.clock??null,s.hide.on,b.tablet,b.phase]);
    }
    if(observe)observe(ctx);
  }});
  eq([r.seed,r.hand,r.out,r.drift,r.wait,p.prefix.steps],[19,hand,out,0,300,panel]);
  eq(r.settings,stock?[]:[[3388,hand,1,1,'kept']]);
  eq(r.writes,stock?[]:[[3448,{light:hand}]]);
  eq(r.ticks,Array.from({length:20},(_,i)=>[7155+(i+1+(i>=12?2:0))*per,(i+1)/4]));
  eq(r.events.slice(0,5),opening);
  eq(r.jobs,[['J3',30,124.75,5],...end?[]:[['J6',285.25,-1,0]]]);
  eq(r.calls,[[3298,'H23','in'],[3739,'H23','out'],...cover?[[m.secondPull,'H10','in']]:[],
    ...exit?[[17275,'H10','out']]:[]]);
  eq(r.changes,[...init,...cover?[[cover-75,'entering'],[cover,'hidden']]:[],
    ...exit?[[17281,'exiting'],[17326,'free']]:[]]);
  eq(r.reads[0],[7533,1,'1:02 AM',cleared,null]);
  eq([steps.length,r.stop],[r.stop-panel+1,end?end+1:m.end]);
  assert(furthest<=4/hz+1e-7,'discontinuous body');
  if(end){
    eq([r.first,r.events.slice(5)],[[8790,'hunt',4.13131,['run']],[[8790,'hunt','listener'],[end,'caught','listener']]]);
    eq([grips.size,at,table],[0,[],[]]);
    eq(r.screens,[...screens,['caught',end+1],['title',end+1]]);
    eq(r.tail,[0,1,6,16,24,84,85,179].map(age=>[age,2,+(age>=85),age>=85]));
    eq(r.finish,['caught','free',-1,key==='burst'?48.933333:44.483333,11.666667,false,false]);
  }else{
    eq([r.screens,r.tail,r.first,r.heard],[screens,[],null,0]);
    eq(r.events.slice(5),[...cover?[[cover-1,'hide','H10']]:[],[16200,'wake','lamp'],[17115,'break','J6'],
      ...exit?[[17325,'unhide',null]]:[]]);
    eq(table,[[17057,cleared,'2:22 AM',1],[17116,alarm,'2:22 AM',1]]);
    eq(at,[17057,17115,17116,17177,17178,17202].map(k=>[k,k>=17178?null:k<17116?cleared:alarm,
      k>=17178?null:k<17177?'2:22 AM':'2:23 AM',!!cover,k<17178,cover?'hidden':'free']));
    eq(grips.size,wing.size);
    const check=(k,inside,held,spent,mm,pulses)=>{
      const direction=inside?'pushed open: get out':'pulled open: hide in here (Riser cupboard)';
      // Float32 pose, within one micron. Never round a grip request,
      // its spent flag, its rule step or the actual change of state.
      const got=grips.get(k),reading=got[4];assert(Math.abs(reading-mm)<.001);
      eq(got,[inside?'hidden':'free',inside?'out':'in',held,spent,reading,pulses,
        (out==='left'?'Left':'Right')+' grip on the edge, '+direction]);
    };
    for(const k of [m.firstGrip,m.secondGrip])check(k,false,true,false,0,2);
    check(m.firstPull,false,true,false,199,2);
    check(m.secondPull,false,true,!!cover,cover?200:199,cover?3:2);
    if(cover){
      check(m.probeGrip,true,true,false,0,3);
      check(m.probeOut,true,true,false,149,3);
      check(m.pushGrip,true,exit,false,0,3);
      check(m.pushUnder,true,exit,false,exit?149:0,3);
      check(m.pushOut,true,exit,exit,exit?150:0,exit?4:3);
    }else check(m.pushOut,false,false,false,0,2);
    eq(r.finish,exit?['night','free',-1,43.95,11.65,false,false]:cover?
      ['night','hidden',9,48.95,12.5,false,false]:['night','free',-1,48.933333,11.666667,false,false]);
    if(exit){
      eq([m.west,m.stride,m.end],[17505,17580,17640]);
      const walk=steps.filter(t=>t[0]>m.west&&t[0]<=m.stride);
      eq(walk.length,75);
      for(const [i,t] of walk.entries())eq(t.slice(1,5),['free','run',round(48.95-4*(i+1)/hz),11.65]);
      for(const t of steps.slice(-hz))eq(t.slice(1,5),['free','still',43.95,11.65]);
    }
  }
  const trace={command:hash(input),path:hash(steps),poses,grips:[...grips],nearest,at,max:round(furthest)};
  return {r,trace};
}

export async function verify(group){
  const f=await fixtures(),log=[];
  async function one(key,hand='left',action='switch'){
    const p=route(hand,key,action),{r,trace:t}=await run(f,p);
    const id=[key,hand,action].join(':');
    const row=[id,hash(r),p.inputs,hash(t),t.nearest,r.events.slice(5),r.stop,r.finish,t.max];
    log.push(row);console.log('Replay',JSON.stringify(row));return {p,r,t};
  }
  if(group==='lanes'){
    for(const key of ['quiet','sprint']){
      let first;
      for(const h of ['left','right']){
        const a=await one(key,h),b=await one(key,other(h),'same');
        eq(a.p.out,b.p.out);eq(a.t,b.t);eq(fixed(a.r),fixed(b.r));
        assert.notEqual(a.r.inputs,b.r.inputs);
        if(first)eq(fixed(first),fixed(a.r));else first=a.r;
        console.log('Control',key,a.p.out,hash(fixed(a.r)),a.t.command);
      }
    }
    await one('walk');
  }else if(group==='hunts'){
    const a=await one('brake'),b=await one('ahead'),c=await one('burst'),d=await one('brake','right','same');
    eq([a.t.path,a.r.actors,a.r.events,a.r.finish],[b.t.path,b.r.actors,b.r.events,b.r.finish]);
    assert.notEqual(a.r.gaze,b.r.gaze);
    for(const k of [8820,8880,8940]){
      const yaw=q=>q.t.poses.find(t=>t[0]===k).at(-1);
      assert(Math.abs(yaw(b)-yaw(a)-Math.PI)<1e-6);
    }
    eq(fixed(a.r),fixed(d.r));eq(a.t,d.t);
    eq(a.r.first,c.r.first);eq(c.r.stop-a.r.stop,45);
    console.log('Same chase',a.t.path,a.r.actors,JSON.stringify(a.t.poses));
  }else if(group==='grips'){
    for(const k of ['short','stay']){
      const a=await one(k),b=await one(k,'right');
      eq(fixed(a.r),fixed(b.r));eq(a.t.path,b.t.path);
      console.log('Grips',k,JSON.stringify(a.t.grips.map(([k,p])=>[k,...p.slice(0,6)])));
    }
  }else assert.fail('lanes, hunts or grips');
  console.log('Verified',group,log.length,hash(log));return log;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [group,...rest]=process.argv.slice(2);eq(rest,[]);await verify(group);
}
