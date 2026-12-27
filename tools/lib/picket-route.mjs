// R772. One continuous seed-19 night from title. Replay the inputs, not
// camera or body transforms. No AI hooks or clock seeks. Each expectation
// is an observation to check AFTER the corresponding input has run.
// node tools/lib/picket-route.mjs both all
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {hz,per,hash,map,rules,sim} from './listener-walk.mjs';
import {load} from './sabre-route.mjs';
import {visit} from './shoulder-route.mjs';
import {panel} from './pew-tablet.mjs';
import {distance} from './sally-route.mjs';
import {record,start,second} from './picket-input.mjs';
export {load};

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const near=(x,y)=>assert(Math.abs(x-y)<1e-7,x+' vs '+y);
const diff=(x,y)=>Math.atan2(Math.sin(x-y),Math.cos(x-y));
const spot=10,H=map.hides[spot],seed=19,L='listener',S='statue';
const door={delay:336,pause:4},pad={delay:337,pause:3},slow={pace:'walk'};
const miss={...slow,grip:'short'},turn={...miss,mode:'turn'};
// Inputs, Listener hunt and contact, give-up, Statue hunt and contact.
// The paired door/pad runs spend exactly the same time at rest, but
// move one 60 Hz input step of this wait from the door to the keypad.
const cases={
  rush:[{},21375,21435],
  glance:[{mode:'chase'},21375,21435],
  door:[door,21795,21990],
  later:[{delay:336,pause:5},21795,21990],
  pad:[pad,21810,null,22635],
  watch:[{...pad,mode:'watch'},21810,null,22635],
  wait:[{delay:340},21810,null,22635],
  walk:[slow],
  sneak:[{pace:'sneak'}],
  retry:[{...slow,grip:'retry'}],
  short:[miss,null,null,null,31830,32085],
  turn:[turn,null,null,null,31830,32085],
  open:[{...turn,grip:'open'},null,null,null,31830,32085],
  down:[{...turn,read:false}],
  wood:[{...miss,read:false}]
};
export const routes=Object.keys(cases);
const before=[[1800,'wake',L],[1800,'break','J3'],[3090,'hunt',L],[3345,'hide','H21'],[3855,'giveup',L],
  [4815,'unhide',null],[8040,'fixed','J3'],[9345,'hunt',L],[9990,'hide','H10'],[10230,'giveup',L],
  [16200,'wake','lamp'],[17115,'break','J6'],[17325,'unhide',null],[20190,'hunt',L],[21015,'fixed','J6'],[21075,'giveup',L]];
const clear='Nothing broken right now.',broken='Cameras (Security office)',alert=['No picture.','The camera server is down.'];
const enterSteps=Math.ceil(rules.player.hideEnter*hz/per)*per;
eq([H.code,H.x,H.y,hz,per,enterSteps],['H11',.9,13.9,60,15,75]);

function timing(p){
  const use=p.grip==='retry'?p.marks.repull:p.grip==='full'?p.marks.pull:Infinity;
  const enter=Math.ceil(use/per)*per+1;
  return {use,enter,hidden:enter+enterSteps};
}

// Check BOTH the public tablet report and the production canvas calls.
// Do not substitute a copy of the old camera frame for the outage card.
function checkTablet({b,session,tablet},pages){
  const k=b.steps,w=tablet.words(),g=tablet.group;
  if(!b.tablet){eq(w,null);return;}
  const dead=k>31935,clock=k>31920?'4:26 AM':'4:25 AM';
  const [,screen,strip,card,tiles]=g.children;
  const ink=m=>m.material.map.image.getContext('2d'),lines=m=>ink(m).lines.map(r=>r[0]);
  eq([g.visible,screen.visible,card.visible,session.night.F.nocam],[true,!dead,dead,dead]);
  eq([w.camera,w.name,w.clock,w.noPicture],[3,'Armour hall',clock,dead?alert:null]);
  eq(w.lines,[clock+'    Camera 3 of 9: Armour hall',dead?'Broken: '+broken:clear]);
  eq(w.sheet,dead?'Broken: The cameras drop out (Security office)':clear);
  eq(w.jobs,dead?[{code:'J11',words:broken,row:2}]:[]);
  eq(lines(strip),w.lines);if(dead)eq(lines(card),alert);
  eq(lines(tiles).map(Number),[1,2,3,4,5,6,7,8,9]);eq(ink(tiles).tiles,[3]);
  eq(tablet.tiles().filter(t=>t.shown).map(t=>t.number),[3]);
  const stamp=strip.material.map.version;
  if(pages.at(-1)?.[1]!==stamp)pages.push([k,stamp,w.clock,w.lines[1],w.noPicture,hash([ink(strip).lines,dead?ink(card).lines:null,ink(tiles).lines])]);
}

function gripAt(q,p,t,log){
  const {b,row}=q,k=b.steps,w=q.way.state(),g=w.cur;
  eq(w.pulses,4+Number(k>=t.use),'pulses at '+k);
  for(const prefix of ['','re']){
    const j=['contact','grip','under','pull','release'].findIndex(s=>p.marks[prefix+s]===k);
    if(j<0)continue;
    const held=p.grip!=='open'&&j>0&&j<4,accepted=k===t.use;
    const travel=j<2?0:j===3&&(p.grip==='full'||p.grip==='open'||prefix==='re')?.201:.199;
    eq(row[p.hand].buttons[1],+held);
    if(accepted)eq([w.last.code,w.last.mode,w.last.step],['H11','in',k-1]);
    if(b.phase==='free'){
      eq([g.code,g.kind,g.mode,g.open,g.given,g.need,g.held,g.spent],['H11','shut','in',true,true,.2,held,accepted]);
      eq(g.rest,[.9,1.05,14.5]);eq(g.way,[0,0,1]);
      near(b.hand[2]-g.rest[2],travel);
      if(j<4)near(g.d,held?Math.min(travel,g.need):0);
      if(j<2)near(Math.hypot(...g.rest.map((v,i)=>v-b.hand[i])),0);
    }else eq([j,b.phase],[4,'entering']);
    log.push([prefix+j,k,round(travel*1000),g?round(g.d*1000):null,held,accepted,w.pulses]);
  }
}

// The hearing radius is a path length BEFORE the Listener moves.
// The contact radius and hidden-state tests use its UPDATED position.
function sample(n,old,k,a){
  const c=n.C[2],v=n.C[0],j=n.P,e=n.sounds[0],heard=c.heardAt===n.t;
  eq(n.t*hz,k);assert(!n.F.mask&&!n.F.pa&&n.sounds.length<=1);
  if(e){
    const foot=!!e.self,d=foot?distance(old,j):sim.dist(old.node,e.node);
    if(foot)eq(e.r,rules.listener['hear'+e.what[0].toUpperCase()+e.what.slice(1)]);
    else eq([e.hide,e.r,e.loud,j.hidden],[spot,rules.listener.hearSneak,false,spot]);
    eq(heard,d<=e.r,'hearing at '+k);
    if(heard)eq([c.heardHide,e.byPlayer],[e.hide,true]);
    a.sounds.push([k,foot?e.what:H.code,round(d),e.r,heard]);
  }else eq(heard,false);
  const age=n.t-c.heardAt,active=['hunt','search'].includes(c.mode)&&age<=rules.listener.memory;
  const touch=active&&(j.hidden>=0?c.dP<=1.2&&c.heardHide===j.hidden:
    j.entering>0?c.dP<=rules.listener.touch:c.eP<=rules.listener.touch&&c.dP<=rules.listener.touch+1.2);
  eq(touch,!!(n.done&&n.result.caughtBy===L),'contact at '+k);
  const stone=!v.lit&&v.sees&&j.hidden<0&&j.entering<=0&&v.eP<=rules.catchR&&v.dP<=rules.catchR+1.2;
  eq(stone,!!(n.done&&n.result.caughtBy===S),'Statue at '+k);
  if(a.modes.at(-1)?.[1]!==c.mode||a.modes.at(-1)?.[2]!==v.mode)a.modes.push([k,c.mode,v.mode]);
  if(touch||e?.hide===spot||k>=21975&&k<=22050)
    a.contact.push([k,c.mode,round(c.dP),round(c.eP),round(age),c.heardHide,j.hidden,touch]);
  if([31815,31830,31935,32010,32085].includes(k))
    a.stone.push([k,v.mode,!!j.tablet,!!n.playerLit(),v.sees,round(v.dP),round(v.eP),stone]);
}

export async function trace(pool,hand,key,show,posture='still'){
  assert(Object.hasOwn(cases,key),key);
  const [opts,hunt=null,ear=null,give=null,chase=null,statue=null]=cases[key];
  const p=record(hand,{...opts,posture}),m=p.marks,t=timing(p),caught=ear??statue,end=caught?caught+1:m.end;
  if(posture!=='still')eq([key,t.hidden],['watch',21991]);
  const page=panel(),{tablet}=page,pages=[],checks=[],handLog=[],travel={},path=[],eyes=[],cast=[],nearby=[null,null];
  const a={modes:[],sounds:[],contact:[],stone:[]};
  let old,prev,heading,metres=0,drift=0,atCatch=null,last,reads=0;
  function each(q){
    const {b,session:s}=q,k=b.steps,n=s.night,c=n.C[2];
    if(k>=8118&&k<=start)page.log(q);
    if(k>=start-per&&k%per===1){
      if(k>start)sample(n,old,k-1,a);
      old={node:c.node,tgt:c.tgt,budget:c.budget,px:c.px,py:c.py};
    }
    if(k<start)return;
    const leg=p.legs.find(l=>l.start<=k&&k<=l.end);
    const phase=k<t.enter?'free':k<t.hidden?'entering':'hidden';
    eq([b.phase,b.hidden,b.pace,b.torch,b.holding,b.cam],[phase,phase==='free'?-1:spot,leg?p.pace:'still',false,-1,2],key+' '+k);
    if(k===start){
      eq([c.mode,c.heardAt,n.hideOpen[10],n.hideOpen[11],q.way.state().pulses],['patrol',340.25,1,0,4]);
      near(b.x,.95);near(b.z,23.3);near(b.yaw,5*Math.PI/2);
      eq(page.record().pages.at(-1).slice(2,4),[3,['2:56 AM    Camera 3 of 9: Armour hall',clear]]);
    }
    const row=p.rows[q.at],rig=b.yaw-2*Math.atan2(row.head[4],row.head[6]);
    if(k>start&&phase==='free'){
      near(diff(rig,heading),-row.right.axes[2]*XR.turn.smooth*Math.PI/(180*hz));
      const d=Math.hypot(b.x-prev[0],b.z-prev[1]);
      near(d,leg?rules.player[p.pace]/hz:0);metres+=d;
    }
    if(leg){
      const u=(k-leg.start+1)/(leg.end-leg.start+1);
      drift=Math.max(drift,Math.hypot(b.x-leg.x-u*(leg.u-leg.x),b.z-leg.z-u*(leg.v-leg.z)));
      assert(drift<1e-7,leg.name+' '+k);travel[b.pace]=(travel[b.pace]??0)+1;
    }
    if(k>=t.enter){
      const f=Math.min(1,(k-t.enter+1)/(rules.player.hideEnter*hz)),{u,v}=p.legs.at(-1);
      near(b.x,u+(H.x-u)*f);near(b.z,v+(H.y-v)*f);
    }
    if(k===m.listen)near(diff(b.yaw,phase==='hidden'||p.mode==='turn'?Math.PI:0),0);
    eq(b.tablet,p.read&&k>=m.up&&k<m.down);
    if(b.tablet)reads++;checkTablet(q,pages);
    const positions=[2,0].map((i,j)=>{
      const actor=s.creature(i,0),d=Math.hypot(b.x-actor.x,b.z-actor.z);
      if((i===2?k<30600:k>=30601)&&(!nearby[j]||d<nearby[j][0]))
        nearby[j]=[d,k,actor.mode,round(actor.x),round(actor.z)];
      return [actor.x,actor.z,actor.mode];
    });
    if(n.done)atCatch=n.result.catchWhile;
    path.push([round(b.x),round(b.z),b.pace,phase]);eyes.push([b.yaw,b.pitch]);
    cast.push([...positions,c.heardAt,c.heardHide]);prev=[b.x,b.z];heading=rig;
  }
  function see(q){
    const {b,session:s,fix,things}=q,k=b.steps,n=s.night;
    if([8041,17116,17326,21016,21141,start].includes(k)){
      const lights=things.tellLight().tells;
      for(const code of k>=21016?['J3','J6']:['J3']){
        eq([lights.find(u=>u.code===code).set,fix.state().pieces[code].broken],['#30d060',false]);
      }
      if(k===17116)eq([b.phase,b.hidden,b.tablet,n.F.strobe],['hidden',9,true,true]);
      if(k===21141)eq([b.tablet,b.cam,n.F.strobe],[true,2,false]);
      checks.push(k);
    }
    if(k<start)return;
    gripAt(q,p,t,handLog);
    if(k===end){
      eq([!!s.over,b.tablet,tablet.group.visible],[!!caught,false,false]);
      eq(n.jobs.map(j=>[j.code,j.fixedAt,j.brokeAt]),[['J3',134,30],['J6',350.25,285.25],...(end>31935?[['J11',-1,532.25]]:[])]);
      last=[k,b.phase,b.hidden,round(b.x),round(b.z),q.way.state().pulses];
    }
    show?.(q,p,key,t);
  }
  const r=await visit(pool,p,hand,see,each,{seed,second,tablet});
  eq(checks,[8041,17116,17326,21016,21141,start]);eq(path.length,end-start+1);
  eq([r.seed,r.steps,r.grabs,r.throws,r.holding],[seed,end,[],[],-1]);
  const changes=[[t.enter,'entering'],[t.hidden,'hidden']].filter(([k])=>k<=end);
  eq(r.changes,[[3271,'entering'],[3346,'hidden'],[4771,'exiting'],[4816,'free'],
    [9916,'entering'],[9991,'hidden'],[17281,'exiting'],[17326,'free'],...changes]);
  const uses=t.use<=end?[t.use]:[];
  eq(r.uses.filter(k=>k>start),uses);eq(handLog.filter(v=>v[5]).map(v=>v[1]),uses);
  const events=r.beats.flatMap(b=>b.told.filter(e=>e.type!=='aware').map(e=>[b.step,e.type,e.who??e.job??e.hide??null]));
  const expected=[...before];
  if(hunt)expected.push([hunt,'hunt',L]);
  if(t.hidden<=end)expected.push([t.hidden-1,'hide',H.code]);
  if(ear)expected.push([ear,'caught',L]);
  if(give)expected.push([give,'giveup',L]);
  if(end>30600)expected.push([30600,'wake',S]);
  if(chase)expected.push([chase,'hunt',S]);
  if(end>31935)expected.push([31935,'break','J11']);
  if(statue)expected.push([statue,'caught',S]);
  eq(events,expected);
  if(caught){
    eq([r.result.reason,r.result.caughtBy,r.result.endT,r.result.jobsFixed,r.result.faultsAtEnd],
      ['caught',ear?L:S,caught/hz,2,statue?['J11']:[]]);
    eq(r.beats.at(-1).sounds.slice(-2).map(s=>s.what),['scream','catch hit']);
  }else eq(r.result,null);
  const heard=a.sounds.filter(c=>c[4]),lifted=p.read&&end>m.up;
  eq(heard[0]?.[0]??null,hunt);eq(reads,lifted?m.down-m.up:0);
  eq(pages.map(v=>v[0]),lifted?[31825,31921,31936]:[]);
  return {hand,key,steps:end,frames:r.frames,travel,metres:round(metres),drift:round(drift),last,handLog,changes,uses,
    events:events.slice(before.length),caught,atCatch,reads,pages,first:heard[0]??null,final:heard.at(-1)??null,
    hearing:a.sounds.filter(v=>v[1]===H.code||v[0]>=21780&&v[0]<=21810),modes:a.modes,contact:a.contact,stone:a.stone,
    closest:nearby.map(v=>v&&[round(v[0]),...v.slice(1)]),path:hash(path),cast:hash(cast),eyes:hash(eyes),
    sample:hash(a.sounds),prefix:p.prefix,input:p.commands,pad:r.inputs,rules:r.rules,proof:hash(r)};
}

const match=(a,b,fields)=>{for(const f of fields)eq(a[f],b[f],a.key+' vs '+b.key+' '+f);};
export function pairs(set){
  eq(Object.keys(set),routes);
  for(const [x,y] of [['rush','glance'],['pad','watch'],['short','turn'],['wood','down']]){
    const a=set[x],b=set[y];
    match(a,b,['steps','travel','metres','changes','uses','events','sample','contact','stone','path','cast','pages','atCatch']);
    for(const f of ['input','pad','eyes'])assert.notEqual(a[f],b[f],x+' vs '+y+' '+f);
  }
  const {door,later,pad,wait,walk,retry,turn,open,down}=set;
  match(door,pad,['handLog','uses','changes','travel','metres']);
  match(pad,wait,['handLog','uses','changes','travel','metres','events','contact']);
  eq([door.atCatch,later.atCatch,pad.caught],['hidden','getting in',null]);
  eq([door.hearing.at(-1)[4],pad.hearing.at(-1)[4]],[true,false]);
  eq([walk.uses,retry.uses,turn.uses,open.uses],[[21735],[21816],[],[]]);
  match(turn,open,['events','sample','cast','path','eyes','stone','pages']);
  eq([turn.stone[1].slice(0,5),down.stone[1].slice(0,5)],
    [[31830,'chase',true,true,true],[31830,'patrol',false,false,false]]);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [which='both',...want]=process.argv.slice(2),pool=await load(),out=[];
  const all=!want.length||want[0]==='all',keys=all?routes:want;
  for(const hand of which==='both'?['left','right']:[which]){
    const set={};
    for(const key of keys){
      const r=set[key]=await trace(pool,hand,key);
      console.log('Route',hand,key,JSON.stringify(r));out.push(r);
    }
    if(all)pairs(set);
  }
  if(which==='both')for(const [i,a] of out.slice(0,keys.length).entries()){
    const b=out[i+keys.length];
    match(a,b,Object.keys(a).filter(f=>!['hand','prefix','input','pad','proof'].includes(f)));
    assert.notEqual(a.pad,b.pad);
  }
  console.log('Routes',out.length,hash(out),'assets',hash(pool.assets));
}
