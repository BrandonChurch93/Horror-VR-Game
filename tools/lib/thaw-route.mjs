// R769. From title to the Lobby coats to the Workshop. These are
// recordings for the two physical pads, not changes to a running game.
// node tools/lib/thaw-route.mjs both all
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {map,rules,hash,hz,per} from './listener-walk.mjs';
import {ownThings} from '../../src/game/own.js';
import {XR} from '../../src/xr/numbers.js';
import {prepare} from './tins-route.mjs';
import {visit} from './shoulder-route.mjs';
import {distance} from './sally-route.mjs';
import {panel} from './pew-tablet.mjs';
import {seed} from './pamphlet-input.mjs';
import {start,journey} from './thaw-input.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const near=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' vs '+b);
const seq=(k,n,by=1)=>Array.from({length:n},(_,j)=>k+j*by);
const quiet={wait:960,pace:'sneak'},back={...quiet,look:true};
const corridor=lead=>({...back,burst:'table',lead});
// Pad variation, new hunt, catch, repair, unfinished seconds of work.
// Every run starts from title. The three close starts straddle one
// rules sample; there isn't a single safe distance from the corner.
const cases={
  rush:[{},3870,3870],
  early:[{pace:'sneak'},3885,3900],
  runSix:[{wait:360,look:true},4230,4335],
  walkSix:[{wait:360,pace:'walk'},4395,4530],
  sneakSix:[{wait:360,pace:'sneak'},4620,4620],
  sprint:[{wait:960},4830,4905],
  walk:[{wait:960,pace:'walk',look:true},6495,6780,null,1.25],
  quiet:[quiet,null,null,8700],
  behind:[back,null,null,8700],
  short:[{...quiet,push:'short'}],
  open:[{...quiet,push:'open'}],
  retry:[{...back,push:'retry'},null,null,8745],
  still:[{...quiet,dial:'still'},null,null,null,3.25],
  skip:[{...quiet,dial:'skip'},null,null,null,3],
  split:[{...quiet,dial:'split'},null,null,8775],
  omit:[{...quiet,read:false},null,null,8700],
  arch:[{...back,burst:'hall'},5625,5775],
  bone:[{...back,burst:'aisle'},6030,6195],
  hall:[{...back,burst:'corridor'},6705,6825],
  dash:[{...back,burst:'table'},null,null,8040],
  ahead:[{...quiet,burst:'table'},null,null,8040],
  three:[corridor(45),7275,7635,null,1],
  two:[corridor(30),null,null,7950],
  before:[corridor(29),null,null,7950],
  middle:[corridor(28),7335,7695,null,1.25],
  after:[corridor(27),null,null,7950]
};
export const routes=Object.keys(cases);
export async function load(){
  const pool=await prepare('N29',true,{workshop:true});
  eq([pool.assets.length,hash(pool.assets)],[23,'841220988d1f4bfd8edf70f2ba26e53f2bbd73b1c9715178372c4f809eb4e3a8']);
  const rooms=JSON.parse(readFileSync('data/rooms.json'));
  pool.own=ownThings(Object.fromEntries(pool.room.ids.map(k=>[k,rooms[k]])),pool.room.ids,map,rules.stage.switchAt);
  eq(pool.own.by.get('J3').move.map(g=>[g.kind,g.name,g.from,g.to]),
    [['slide','climate_reset@J3',0,-.01],['turn','climate_dial@J3',-90,0]]);
  return pool;
}

function slide({b,way,row},p,log){
  const m=p.marks,k=b.steps,sign=p.hand==='left'?1:-1;
  const first=p.push==='retry'&&k<=m.firstRelease,key=first?'first':'coat';
  const times=['Grip','Under','Slide','Release'].map(x=>m[key+x]);
  const at=times.indexOf(k);
  if(at<0&&k!==m.again&&k!==m.edge)return;
  const w=way.state(),g=w.cur,closed=at>=0&&at<3&&p.push!=='open';
  const short=first||p.push==='short',took=!short&&p.push!=='open'&&at>=2;
  const d=at<1?0:at===2&&!short?.151:.149;
  eq([g.code,g.kind,g.mode,g.open,g.need,g.held,g.spent,w.pulses,row[p.hand].buttons[1]],
     ['H21','soft','out',true,.15,closed,took&&closed,1+Number(took),+closed]);
  eq(g.rest.map(round),[33.05,1.32,round(35.85+sign*.15)]);
  near(b.hand[0],33.05);near(b.hand[1],1.32);near(b.hand[2],g.rest[2]+sign*d);
  if(at!==3)near(g.d,closed?Math.min(.15,d):0);
  if(took)eq([w.last.mode,w.last.step],['out',m.coatSlide-1]);
  log.push([k,round(d*1000),round(g.d*1000),g.held,g.spent,w.pulses]);
}

function crossing(q,prev,doors){
  const {b,things}=q;
  for(const [code,x,z,kind] of [['D16',30,30,'arch'],['D11',30,13,'door'],['D3',36,10,'door']]){
    if(!(prev>z+1e-8&&b.z<=z+1e-8))continue;
    const d=map.doors.find(d=>d.code===code);
    eq([d.x,d.y,d.kind,b.phase],[x,z,kind,'free']);near(b.x,x);
    const leaf=things.leaves().find(d=>d.code===code);
    if(kind==='arch')eq(leaf,undefined);
    else{
      eq([leaf.x,leaf.shown,leaf.push,leaf.degrees],[x,true,0,[180,180]]);
      assert(leaf.hinges[0]<b.x&&b.x<leaf.hinges[1]);
    }
    doors.push([code,b.steps,round(b.x),round(b.z),leaf?.degrees??null]);
  }
}

function paper({b,tablet,session:s},p){
  const w=tablet.words(),k=b.steps;
  if(!b.tablet){eq(w,null);return;}
  const broken=s.night.jobs[0].fixedAt<0;
  const message=broken?'Broken: Climate alarm (Workshop)':'Nothing broken right now.';
  eq([tablet.group.visible,w.camera,w.cameras,w.name,w.clock],[true,1,9,'Lobby',s.clock]);
  eq(w.lines,[s.clock+'    Camera 1 of 9: Lobby',message]);
  eq(w.noPicture,broken?['No picture.','The cameras see only haze.']:null);
  eq(w.jobs,broken?[{code:'J3',words:'Climate alarm (Workshop)',row:2}]:[]);
  if(k===p.marks.alarmRead)eq([w.clock,b.phase],['12:31 AM','hidden']);
  return [k,w.clock,message,w.noPicture];
}

// The button belongs to the fingertip; the dial to the grip and wrist.
// Read the actual moving bodies as well as the rule clock and prompt.
function climate({b,session:s,things,fix,pool,row},p,work,brush){
  const k=b.steps,m=p.marks,n=s.night,j=n.jobs[0],ok=j.fixedAt>=0;
  const state=fix.state(),f=state.pieces.J3,[button,dial]=f.parts;
  const lamp=things.tellLight().tells.find(v=>v.code==='J3');
  const color=ok?'#30d060':n.t*2%1<.5?'#ff2a1a':'#400000';
  eq([f.real,f.told,f.drawn,f.broken,f.turn,n.F.haze,lamp.set,lamp.colour],
    [true,true,false,!ok,ok?-1:j.prog>=3?1:0,!ok,color,color]);
  eq([button.kind,button.body,button.back,button.to,dial.kind,dial.body,dial.back,dial.to],
    ['button','climate_reset@J3',true,.6,'knob','climate_dial@J3',false,1]);
  const held=k>=m.take&&k<=m.turned&&p.dial!=='skip'&&!(k>=m.off&&k<m.retake);
  const press=k>=m.press&&k<m.lift;
  // On the open left wrist's return the fingertip brushes the old
  // button twice. Keep that real contact separate from *paid* work.
  const grazed=p.hand==='left'&&p.dial==='skip'&&[10,11].includes(k-m.release);
  eq([f.pressed,dial.held,row[p.hand].buttons[1]],[press||grazed?0:-1,held,+held]);
  if(grazed){
    eq([f.turn,f.use,j.prog,dial.takes,dial.lets],[1,false,3,0,0]);
    assert(button.side<=XR.fix.press&&button.fromRest>=XR.fix.in&&button.fromRest<=XR.fix.through);
    brush.push([k,round(button.side),round(button.fromRest),f.pressed,f.use,j.prog]);
  }
  if(press){
    near(button.fromRest,.020);near(state.hand.tip[2],.33);
    assert(button.measured&&f.use);eq(dial.value,-90);
  }
  const cap=pool.api.propBody(button.body),knob=pool.api.propBody(dial.body);
  near(cap.position.z,.32+button.value);
  near(knob.quaternion.z,Math.sin(dial.value*Math.PI/360));
  near(knob.quaternion.w,Math.cos(dial.value*Math.PI/360));
  assert(button.value>=-.0100001&&button.value<=1e-7&&dial.value>=-90.000001&&dial.value<=1e-6);
  if(k===m.hover)eq([b.prompt,j.prog,button.value,dial.value],['Hold the reset, then turn the dial back (5.0 s)',0,0,-90]);
  if(k===m.lift)eq([j.prog,b.prompt],[3,'Turn the dial until the light is green (2.0 s)']);
  if(k===m.take)eq([button.value,j.prog,dial.takes,dial.lets],[0,3,+held,0]);
  if(k===m.half&&held)near(dial.turned,p.dial==='still'?0:-45);
  if(k>=m.off&&k<m.retake)eq([j.prog,dial.held,dial.lets],[4,false,1]);
  if(k===m.retake){near(dial.from,.5);eq([dial.takes,dial.lets,j.prog],[2,1,4]);}
  if(k===m.turned&&held)near(dial.turned,p.dial==='still'?0:p.dial==='split'?-45:-90);
  if(k===m.release)eq([dial.takes,dial.lets],[p.dial==='skip'?0:p.dial==='split'?2:1,dial.takes]);
  if(ok){near(dial.value,0);eq([b.prompt,j.prog],['',5]);}
  work.push([k,j.prog,f.turn,f.use,dial.held,round(button.value),round(dial.value),round(dial.turned),color]);
}

export async function trace(pool,hand,key,show){
  assert(routes.includes(key));
  const [opts,hunt=null,caught=null,fixed=null,part=0]=cases[key],p=journey(hand,opts),m=p.marks;
  const end=caught?caught+1:m.end,leave=['full','retry'].includes(p.push),exit=m.go-45;
  const tablet=panel().tablet,reads=[],hold=[],work=[],doors=[],feet=[],poses=[],ears=[],sound=[],ticks=[];
  const travel={},brush=[];let prev,last,old,closest,max=0,metres=0,done=0,prevZ=Infinity;
  function each(q){
    const {b,session:s}=q,k=b.steps;if(k<start)return;
    const n=s.night,c=n.C[2],a=s.creature(2,0),j=n.jobs[0];
    if(k===start)eq([c.mode,c.heardAt,b.hidden,j.code,j.brokeAt,j.prog],['search',52,20,'J3',30,0]);
    const phase=!leave||k<exit?'hidden':k<m.go?'exiting':'free';
    const leg=leave&&p.legs.find(t=>k>=t.start&&k<=t.end);
    eq([b.phase,b.hidden,b.pace,b.holding,b.torch],[phase,phase==='free'?-1:20,leg?leg.speed:'still',-1,false]);
    if(phase==='hidden'){near(b.x,33.4);near(b.z,35.85);}
    if(phase==='exiting'){near(b.x,33.4-(k-exit+1)/45);near(b.z,35.85);}
    if(k===m.go&&leave){near(b.x,32.4);near(b.z,35.85);}
    if(leg){
      const t=(k-leg.start+1)/(leg.end-leg.start+1);
      max=Math.max(max,Math.hypot(leg.x+(leg.u-leg.x)*t-b.x,leg.z+(leg.v-leg.z)*t-b.z));
      assert(max<1e-7,leg.name+' step '+k+' drift '+max);
      travel[b.pace]=(travel[b.pace]??0)+1;
    }
    if(k>m.go&&leave){
      const d=Math.hypot(b.x-prev[0],b.z-prev[1]);
      near(d,leg?rules.player[b.pace]/hz:0);metres+=d;
    }
    prev=[b.x,b.z];
    if(k>=m.go){
      const d=Math.hypot(a.x-b.x,a.z-b.z);
      if(!closest||d<closest[0])closest=[d,k,a.mode];
      feet.push([round(b.x),round(b.z),b.pace]);poses.push([b.yaw,b.pitch]);
      ears.push([a.x,a.z,a.mode,c.heardAt,c.dP,c.eP]);
    }
    if(k%per===1){
      if(leave&&k>m.go&&k<=m.stop){
        const ev=n.sounds.filter(e=>e.self);
        if(ev.length){
          eq(ev.length,1);const e=ev[0],r=distance(old,n.P);
          eq(e.r,rules.listener['hear'+e.what[0].toUpperCase()+e.what.slice(1)]);
          eq(c.heardAt===n.t,r<=e.r);
          sound.push([k-1,e.what,round(r),e.r,c.heardAt===n.t]);
        }
      }
      old={node:c.node,tgt:c.tgt,budget:c.budget,px:c.px,py:c.py};
    }
    if(j.prog!==done){eq(j.prog,done+.25);eq(k%per,1);ticks.push(k-1);done=j.prog;}
    const read=paper(q,p);if(read)reads.push(read);
    if(k===end)eq(n.jobs.map(j=>[j.code,j.fixedAt,j.prog]),[['J3',fixed?fixed/hz:-1,fixed?5:part]]);
  }
  function see(q){
    const {b,session:s}=q,k=b.steps;if(k<start)return;
    slide(q,p,hold);
    if(leave&&k>m.go)crossing(q,prevZ,doors);
    prevZ=b.z;
    if(leave&&k>=m.hover)climate(q,p,work,brush);
    if(k===end){
      eq([!!s.over,b.tablet,tablet.group.visible],[!!caught,false,false]);
      last=[k,b.phase,round(b.x),round(b.z),b.prompt];
      if(leave&&!caught)eq(last.slice(1,4),['free',40.2,1]);
      if(!leave)eq(last.slice(1,4),['hidden',33.4,35.85]);
    }
    show?.(q,p,key);
  }
  const r=await visit(pool,p,hand,see,each,{seed,tablet});
  eq([r.seed,r.steps,r.grabs,r.throws,r.holding],[19,end,[],[],-1]);
  eq(r.changes,[[3271,'entering'],[3346,'hidden'],...(leave?[[exit,'exiting'],[m.go,'free']]:[])]);
  eq(r.uses.filter(k=>k<m.hover),leave?[3262,m.coatSlide]:[3262]);
  eq(hold.length,p.push==='retry'?10:5);
  eq(brush.map(v=>v[0]),hand==='left'&&key==='skip'?[8712,8713]:[]);
  if(leave&&end>=m.stop)eq(doors.map(d=>d[0]),['D16','D11','D3']);
  const events=r.beats.flatMap(b=>b.told.filter(t=>t.type!=='aware').map(t=>[b.step,t.type,t.who??t.job??t.hide??null]));
  const expected=[[1800,'wake','listener'],[1800,'break','J3'],[3090,'hunt','listener'],[3345,'hide','H21']];
  if(leave)expected.push([m.go-1,'unhide',null]);
  expected.push([3855,'giveup','listener']);
  if(hunt)expected.push([hunt,'hunt','listener']);
  if(caught)expected.push([caught,'caught','listener']);
  if(fixed)expected.push([fixed,'fixed','J3']);
  eq(events,expected.sort(([a],[b])=>a-b));
  if(caught){
    eq([r.result.reason,r.result.caughtBy,r.result.endT,r.result.faultsAtEnd],['caught','listener',caught/hz,['J3']]);
    eq(r.beats.at(-1).sounds.slice(-2).map(s=>s.what),['scream','catch hit']);
  }else eq(r.result,null);
  const paid=seq(m.hover+per,12,per);
  if(p.dial==='split')paid.push(...[1,2,3,4,9,10,12,13].map(i=>m.dial+i*per));
  else paid.push(...seq(m.dial+per,p.dial==='turn'?8:p.dial==='still'?1:0,per));
  eq(ticks,leave?paid.filter(k=>k<end):[]);
  const cues=name=>r.beats.filter(b=>b.sounds.some(s=>s.job==='J3'&&s.what===name)).map(b=>b.step);
  eq(cues('fixing'),ticks.filter(k=>k!==fixed));eq(cues('fault fixed'),fixed?[fixed]:[]);
  eq(reads.map(v=>v[0]),p.read?[...seq(m.alarmUp,31),...(caught?[]:seq(m.resultUp,31))]:[]);
  const compact=reads.filter(v=>[m.alarmRead,m.resultRead].includes(v[0]));
  const runs=sound.filter(v=>v[1]==='run').sort((a,b)=>a[2]-b[2]);
  const stride=p.legs.find(l=>l.speed==='run'&&l.start<=end&&leave);
  const sprint=stride?[stride.start,round(stride.x),round(stride.z)]:null;
  const gate=p.lead?sound.filter(v=>v[0]>=7320&&v[0]<=7350):[];
  if(p.lead){
    eq(sprint,[7446-4*p.lead,round(36-p.lead*rules.player.run/hz),11.65]);
    eq(gate.map(a=>a[0]),[7320,7335,7350]);
    eq(round(metres),55.45);
  }
  return {hand,key,steps:end,frames:r.frames,prefix:p.prefix,exit:leave?exit:null,free:leave?m.go:null,hold,
    last,doors,travel,metres:round(metres),driftMm:round(max*1000),closest:[round(closest[0]),...closest.slice(1)],
    sprint,gate,
    events,first:sound.find(v=>v[4])??null,minRun:runs[0]??null,samples:hash(sound),caught,fixed,ticks,done,
    work:hash(work),brush,reads:compact,pages:hash(reads),input:p.commands,pad:r.inputs,body:r.body,rules:r.rules,
    display:r.display,path:hash(feet),gaze:hash(poses),actor:hash(ears),proof:hash(r)};
}
function pairs(run){
  for(const [a,b] of [['quiet','behind'],['dash','ahead'],['quiet','omit'],['short','open']]){
    for(const f of ['steps','path','actor','events','ticks','first','doors','samples','work'])eq(run[a][f],run[b][f],a+' '+b+' '+f);
    if(['behind','ahead'].includes(b))assert(run[a].gaze!==run[b].gaze);
  }
  eq(run.omit.reads,[]);assert(run.quiet.pages!==run.omit.pages);
  for(const key of ['quiet','behind','dash','ahead','split','retry'])eq(run[key].first,null);
  assert(run.dash.minRun[2]>rules.listener.hearRun);
  eq(run.dash.metres,run.quiet.metres);eq(run.quiet.fixed-run.dash.fixed,11*hz);
  for(const key of ['sprint','walk','arch','bone','hall'])assert(run[key].first[4]);
  for(const key of ['two','before','after'])eq(run[key].first,null);
  eq(run.three.first,[7275,'run',19.80851,20,true]);
  eq(run.two.minRun,[7335,'run',20.309165,20,false]);
  const {before,middle,after}=run;
  eq([before.gate[0],after.gate[0]],[middle.gate[0],middle.gate[0]]);
  eq(before.gate[1],[7335,'run',20.040207,20,false]);
  eq(middle.gate[1],[7335,'run',19.9017,20,true]);
  eq(middle.first,middle.gate[1]);
  eq(after.gate[1][1],'sneak');eq(after.gate[1][4],false);
  eq(after.minRun,[7350,'run',20.907607,20,false]);
  eq([middle.sprint[0]-before.sprint[0],after.sprint[0]-middle.sprint[0]],[4,4]);
  eq([before.fixed,after.fixed],[7950,7950]);
  eq([before.doors[1],after.doors[1]],[middle.doors[1],middle.doors[1]]);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which='both',...keys]=process.argv.slice(2),all=!keys.length||keys[0]==='all';
  const pool=await load(),answers=[];
  for(const hand of which==='both'?['left','right']:[which]){
    const run={};
    for(const key of all?routes:keys){
      console.log('Start',hand,key);
      const a=run[key]=await trace(pool,hand,key);
      answers.push(a);console.log('Route',hand,key,hash(a),JSON.stringify(a));
    }
    if(all)pairs(run);
  }
  if(which==='both')for(const a of answers.filter(o=>o.hand==='left')){
    const b=answers.find(o=>o.hand==='right'&&o.key===a.key);
    for(const f of ['steps','frames','exit','free','hold','doors','travel','metres','driftMm','closest','events','first','minRun',
      'sprint','gate','samples','caught','fixed','ticks','done','work','reads','pages','path','actor','gaze','rules'])eq(a[f],b[f],a.key+' '+f);
    assert(a.pad!==b.pad);
  }
  console.log('Routes',answers.length,hash(answers),'assets',hash(pool.assets));
}
