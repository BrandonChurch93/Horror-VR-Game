// R795. Run from the title every time. Nothing here writes to the
// simulated guard, pursuers, game clock, hiding places or alarm list.
// node tools/lib/bastion-check.mjs routes|grips|chase|turn|timing|hands|switch
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {hash,hz,per,rules,map,sim} from './listener-walk.mjs';
import {clearLine} from './backtrack-check.mjs';
import {distance} from './sally-route.mjs';
import {play} from './torchpass-play.mjs';
import {other} from './torchpass-input.mjs';
import {fixtures,seal} from './warder-room.mjs';
import {escape,box,grip} from './bastion-input.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const near=(x,y,why)=>assert(Math.abs(x-y)<1e-6,why+' '+x+' vs '+y);
const {lamp:L,listener:E,player,catchR}=rules;
const clear='Nothing broken right now.',job='Cameras (Security office)',noPic=['No picture.','The camera server is down.'];
const before=[[1800,'wake','listener'],[1800,'break','J3'],[3375,'hide','H23'],[3795,'unhide',null],
  [7485,'fixed','J3'],[9780,'hide','H10'],[16200,'wake','lamp'],[17115,'break','J6'],[17325,'unhide',null]];
const used=[[3298,'H23','in'],[3739,'H23','out'],[9705,'H10','in'],[17275,'H10','out']];
const changed=[[3301,'entering'],[3376,'hidden'],[3751,'exiting'],[3796,'free'],
  [9706,'entering'],[9781,'hidden'],[17281,'exiting'],[17326,'free']];
const radius={run:E.hearRun,walk:E.hearWalk,sneak:E.hearSneak};
const entrySteps=Math.ceil(player.hideEnter*hz/per)*per;
eq([hz,per,entrySteps,XR.way.pull,catchR,L.seeFlash,L.glow,L.seeTablet,L.lampR,L.search],
  [60,15,75,.2,1,30,8,14,4.5,10]);
const plans={
  dark:{},walk:{speed:'walk'},sneak:{speed:'sneak'},later:{prior:'later'},
  short:{attempt:'short'},open:{attempt:'open'},again:{attempt:'retry'},down:{show:false},
  lit:{burn:-1},miss:{burn:-1,attempt:'short'},late:{burn:160},
  ahead:{burn:-1,delay:12},look:{burn:-1,delay:12,glance:true},
  early:{burn:79},next:{burn:80},long:{burn:94},longer:{burn:95}
};
export function input(key,hand='right',action='same'){
  assert(Object.hasOwn(plans,key),key);
  return {...escape({...plans[key],hand,action}),key};
}
export function timing(p){
  const fire=p.mark.ready+1,off=p.burn>0?fire+p.burn:Infinity;
  const use=p.contacts.at(-1).kind==='full'?p.contacts.at(-1).pull:Infinity;
  const enter=Math.ceil(use/per)*per+1;
  return {use,enter,hidden:enter+entrySteps,fire:p.burn?fire:Infinity,off};
}
const loc=c=>[c.px,c.py];
const remember=({node,px,py,tgt,budget})=>({node,px,py,tgt,budget});
const direct=(c,p)=>Math.hypot(c.px-p.px,c.py-p.py);
const lit=(t,k)=>k>=t.fire&&k<t.off;
const reading=(p,k)=>p.show&&k>=p.mark.up&&k<p.mark.down;

// Check what the rules consume, every quarter second. The actor
// positions for sensing are from BEFORE the move. The ones for contact
// are AFTER it. Neither is the moving mesh shown between those poses.
function beat(s,k,old,p,t,log){
  const n=s.night,g=n.P,[stone,l,e]=n.C,[ol,oe]=old,h=s.inputs.at(-1);
  eq([n.t*hz,s.inputs.length,g.own,h.flash,g.flash,h.tablet,g.tablet,h.hide,h.leave,h.fix,h.sw],
    [k,k/per+1,true,lit(t,k),lit(t,k),reading(p,k),reading(p,k),k===t.enter-1?10:-1,false,-1,-1],'input '+k);
  eq([h.bumps,h.throws,h.lures,n.F.strobe,n.F.mask,n.F.haze,n.F.pa],[[],[],[],false,false,false,false]);
  eq([g.hidden,g.entering>0],[k>=t.hidden-1?10:-1,k>=t.enter-1&&k<t.hidden-1]);
  for(const c of [l,e]){
    near(distance(c,g),c.dP,'path '+k);near(direct(c,g),c.eP,'direct '+k);
  }
  const d=direct(ol,g),path=distance(ol,g),line=clearLine(loc(ol),loc(g));
  const sees=g.hidden<0&&(line&&(d<=L.lampR||h.flash&&d<=L.seeFlash||h.tablet&&d<=L.seeTablet)||h.flash&&path<=L.glow);
  eq([l.sees,l.mode==='chase',l.knowsHide],[sees,sees,-1],'Lamplighter '+k);
  if(sees)eq(l.last,g.node);
  if(g.hidden>=0&&h.tablet)assert(d>L.seeTablet||!sim.los(ol.node,g.node));
  const event=n.sounds[0];
  assert(n.sounds.length<=1);
  if(event){
    const foot=!!event.self,r=foot?radius[h.pace]:E.hearSneak;
    const range=foot?distance(oe,g):sim.dist(oe.node,event.node);
    eq([event.r,event.hide,event.byPlayer,e.heardAt===n.t],[r,foot?-1:10,true,range<=r]);
    if(foot)eq(event.what,h.pace);else eq(k,t.hidden-1);
    log.sounds.push([k,foot?h.pace:'H11',round(range),r,range<=r]);
  }else assert(e.heardAt!==n.t);
  const contact=sees&&(g.entering>0?l.dP<=catchR+.5:l.eP<=catchR&&l.dP<=catchR+1.2);
  eq(n.done?n.result.caughtBy:null,contact?'lamp':null,'contact '+k);
  const at=[k,l.mode,sees,g.flash,g.tablet,g.hidden,g.entering>0,line,round(d),round(path),
    round(l.eP),round(l.dP),stone.mode,e.mode,contact];
  if(!log.beats.length||log.beats.at(-1).slice(1,7).join()!==at.slice(1,7).join()||contact)log.turns.push(at);
  log.beats.push(at);
}

function checkGrip({state:{way:w},k,b,row},p,t,log){
  eq(w.pulses,4+Number(k>=t.use),'pulses '+k);
  for(const c of p.contacts){
    const j=[c.contact,c.squeeze,c.under,c.pull,c.release].indexOf(k);
    if(j<0)continue;
    const held=c.kind!=='open'&&j>0&&j<4,fired=k===t.use;
    const travel=j<2?0:j===3&&c.kind!=='short'?.201:.199;
    eq(row[p.out].buttons[1],+held);
    if(fired)eq([w.last.code,w.last.mode,w.last.step],['H11','in',k-1]);
    const g=w.cur;
    if(b.phase==='free'){
      eq([g.code,g.kind,g.mode,g.open,g.given,g.need,g.held,g.spent,g.way,g.rest],
        ['H11','shut','in',true,true,XR.way.pull,held,fired,[0,0,1],grip]);
      near(b.hand[2]-grip[2],travel,'glove '+k);near(b.hand[1],grip[1],'height');
      if(j<2)near(b.hand[0]-grip[0],p.out==='right'?.00796:0,'offset');
      if(j<4)near(g.d,held?Math.min(travel,g.need):0,'edge '+k);
      assert(b.prompt.includes('Sentry box'));
    }else eq([j,b.phase],[4,'entering']);
    log.push([k,c.kind,round(travel*1000),held,fired,g?round(g.d*1000):null,w.pulses]);
  }
}

function board({game,b,k},p,table){
  const tab=game.tablet,w=tab.words(),m=p.mark;
  eq([!!w,b.tablet],[reading(p,k),reading(p,k)]);
  if(!w)return;
  const cam=p.prior==='later'||k>=m.third?3:k>=m.second?2:1;
  const minutes=Math.floor((k-1)*360/(hz*rules.night)),clock=Math.floor(minutes/60)+':'+String(minutes%60).padStart(2,'0')+' AM';
  const dead=k>31935,[,screen,,card]=tab.group.children,name=map.cams[cam-1].name;
  eq([tab.group.visible,screen.visible,card.visible,game.session.night.F.nocam],[true,!dead,dead,dead]);
  eq([b.cam,w.camera,w.clock,w.name,w.noPicture],[cam-1,cam,clock,name,dead?noPic:null]);
  eq(w.lines,[clock+'    Camera '+cam+' of 9: '+name,dead?'Broken: '+job:clear]);
  eq(w.sheet,dead?'Broken: The cameras drop out (Security office)':clear);
  eq(w.jobs,dead?[{code:'J11',row:2,words:job}]:[]);
  const v=[cam,clock,w.lines[1],dead];
  if(table.at(-1)?.slice(1).join()!==v.join())table.push([k,...v]);
}

export async function run(f,p,observe){
  const {mark:m,hand,out,action,travel:legs}=p,t=timing(p),stock=action==='same';
  const feet=[],raw=[],gaze=[],actors=[],table=[],grips=[],triggers=[],cover=[],tail=[],nearby=[null,null,null];
  const log={beats:[],turns:[],sounds:[]};
  let old,prev,metres=0,reads=0,contact=null;
  const r=await play(f[stock?'stock':'trial'],p,{each:({game,b,k})=>{
    if(k<m.start)return;
    const s=game.session,n=s.night;
    if(k===m.start||k%per===1){
      if(old)beat(s,k-1,old,p,t,log);
      old=n.C.slice(1).map(remember);
    }
    const phase=k<t.enter?'free':k<t.hidden?'entering':'hidden';
    const leg=legs.find(l=>k>=l.start&&k<=l.end);
    eq([b.phase,b.hidden,b.pace,b.torch,b.tablet,b.holding],[phase,phase==='free'?-1:10,leg?p.speed:'still',lit(t,k),reading(p,k),-1],'body '+k);
    if(k===m.start){
      eq([round(b.x),round(b.z),n.hideOpen[10],n.hideOpen[11],n.jobs[1].prog,n.F.strobe],[.95,23.3,1,0,4,false]);
      near(Math.sin(b.yaw),-1,'heading');
    }else if(phase==='free'){
      const d=Math.hypot(b.x-prev[0],b.z-prev[1]);
      near(d,leg?player[p.speed]/hz:0,'stride '+k);metres+=d;
    }else{
      const {u,v}=legs.at(-1),a=Math.min(1,(k-t.enter+1)/(player.hideEnter*hz));
      near(b.x,u+(box.x-u)*a,'enter x');near(b.z,v+(box.y-v)*a,'enter z');
    }
    if(b.tablet)reads++;
    if(n.done){
      const q=n.result;
      eq([q.reason,q.jobsFixed,q.faultsAtEnd,q.tCatch,q.caughtBy],['caught',2,[],(k-1)/hz,'lamp']);
      contact=[k-1,q.catchWhile];
    }
    actors.push(n.C.map(({awake},i)=>{
      const c=s.creature(i,0),d=Math.hypot(c.x-b.x,c.z-b.z);
      if(awake&&(!nearby[i]||nearby[i][0]>d))nearby[i]=[d,k,c.mode,round(c.x),round(c.z)];
      return [round(c.x),round(c.z),c.mode];
    }));
    prev=[b.x,b.z];raw.push(prev);feet.push([k,round(b.x),round(b.z),b.pace,phase]);gaze.push([round(b.yaw),round(b.pitch)]);
  },watch:ctx=>{
    const {k,b,state:s,row,age,phase,game}=ctx;
    if(k<m.start)return;
    if(phase==='night'){
      eq([s.settings.light,s.settings.open],[other(out),false]);
      if(row[other(out)].buttons[0])triggers.push(k);
      checkGrip(ctx,p,t,grips);board(ctx,p,table);
      if(b.phase==='hidden'){
        eq([s.hide.on,s.hide.i,!!s.hide.corner],[true,10,true]);
        if(!cover.length||k===m.listen||k===m.end||k===31936)cover.push([k,b.hidden,s.veil.dark,b.tablet]);
      }
    }else{
      eq([phase,s.catch.who,s.hide.on,game.caught().black],['caught',1,false,age>=85]);
      if(age>=18&&age<85)eq(s.veil.dark,0);
      tail.push([age,round(s.veil.dark)]);
    }
    observe?.(ctx);
  }});
  const end=contact?.[0]??null,fixed=p.prior==='later'?23250:20535,held=t.hidden<=r.stop;
  eq([r.seed,r.assets,r.wait,r.drift,r.heard,r.stop,feet.length],[19,seal,300,0,0,end?end+1:m.end,r.stop-m.start+1]);
  near(metres,160*player.run/hz,'distance');eq(feet.filter(v=>v[3]===p.speed).length,m.stop-m.leave);
  eq(r.settings,stock?[]:[[3388,hand,1,1,'kept']]);eq(r.writes,stock?[]:[[3448,{light:hand}]]);
  eq(r.calls,[...used,...t.use<=r.stop?[[t.use,'H11','in']]:[]]);
  eq(r.changes,[...changed,...[[t.enter,'entering'],[t.hidden,'hidden']].filter(([k])=>k<=r.stop)]);
  eq(r.screens,[['title',0],['night',0],...end?[['caught',r.stop],['title',r.stop]]:[]]);
  eq(r.jobs,[['J3',30,124.75,5],['J6',285.25,fixed/hz,4],...end?[]:[['J11',532.25,-1,0]]]);
  const events=[...before,[fixed,'fixed','J6']];
  if(p.burn)events.push([Math.ceil(t.fire/per)*per,'hunt','lamp']);
  if(held)events.push([t.hidden-1,'hide','H11']);
  if(end)events.push([end,'caught','lamp']);
  else{
    if(p.burn){
      const step=log.beats.find(v=>v[1]==='search');
      assert(step);events.push([step[0]+L.search*hz,'giveup','lamp']);
    }
    events.push([30600,'wake','statue'],[31935,'break','J11']);
  }
  eq(r.events,events.sort((a,b)=>a[0]-b[0]));
  eq(grips.filter(g=>g[4]).map(g=>g[0]),r.calls.slice(used.length).map(c=>c[0]));
  eq(triggers,[t.fire,t.off].filter(k=>k<r.stop));eq(tail.length,end?180:0);
  eq(log.sounds.filter(row=>row[4]),[]);
  eq(log.sounds.filter(row=>row[1]==='H11').length,+held);
  if(end)eq([contact[1],tail[0][1],tail[18][1],tail[85][1]],[t.enter<=r.stop?'getting in':'idle',+(t.enter<=r.stop),0,1]);
  if(held)eq(cover.at(-1),[m.end,10,0,false]);
  eq(reads,!end&&p.show?m.down-m.up:0);
  if(reads){
    eq(table.at(-1),[31936,3,'4:26 AM','Broken: '+job,true]);
    eq([...new Set(table.map(t=>t[1]))],p.prior==='later'?[3]:[1,2,3]);
  }
  for(const v of nearby)if(v)v[0]=round(v[0]);
  const trace={metres:round(metres),steps:m.stop-m.leave,feet:hash(feet),gaze:hash(gaze),actors:hash(actors),
    beats:hash(log.beats),sounds:hash(log.sounds),turns:log.turns,noise:log.sounds.filter(v=>v[1]==='H11'),
    grips,triggers,contact,cover,reads,table,nearby,tail:hash(tail)};
  return {r,trace,feet,gaze,actors,log,raw};
}

function compareLook(a,b){
  eq(a.r.stop,b.r.stop);eq(a.r.events,b.r.events);eq(a.r.calls,b.r.calls);
  eq(a.r.changes,b.r.changes);eq(a.actors,b.actors);
  assert.notEqual(a.trace.gaze,b.trace.gaze);
  eq(a.raw.length,b.raw.length);eq(a.log.beats.length,b.log.beats.length);
  // Do not assume that equal strings at six places prove equal paths
  // (or the reverse at a rounding boundary). Check every unrounded XY.
  let gap=0,when=null;
  for(const [i,[x,z]] of a.raw.entries()){
    const [u,v]=b.raw[i],d=Math.hypot(x-u,z-v),k=a.feet[i][0];
    eq([k,...a.feet[i].slice(3)],[b.feet[i][0],...b.feet[i].slice(3)]);
    if(d>gap){gap=d;when=k;}
  }
  assert(gap<1e-6,'position difference in metres '+gap);
  for(const [i,x] of a.log.beats.entries()){
    const y=b.log.beats[i];
    eq([...x.slice(0,8),...x.slice(12)],[...y.slice(0,8),...y.slice(12)]);
    for(let j=8;j<12;j++)assert(Math.abs(x[j]-y[j])<2e-6);
  }
  eq(a.trace.contact,[21150,'getting in']);eq(b.trace.contact,a.trace.contact);
  console.log('Look',JSON.stringify({gap,when,steps:a.raw.length,actors:a.trace.actors,calls:a.r.calls.slice(4)}));
}

function compareSwitch(a,b){
  // Same two controllers, grips and head, even on the losing tape
  // beyond the catch. Only the second light trigger can differ.
  eq(a.p.rows.length,b.p.rows.length);eq(a.p.out,'right');
  const changes=[];
  let k=0;
  for(const [i,row] of a.p.rows.entries()){
    const next=b.p.rows[i];if(i>=2)k+=row.n;
    if(row.left.buttons[0]===next.left.buttons[0])eq(row,next);
    else{
      const copy=structuredClone(row);
      changes.push([k,row.left.buttons[0],next.left.buttons[0]]);
      copy.left.buttons[0]=next.left.buttons[0];eq(copy,next);
    }
  }
  eq(changes,[[20940,1,0],[20941,0,1]]);
  eq(a.raw.slice(0,b.raw.length),b.raw);eq(a.gaze.slice(0,b.gaze.length),b.gaze);
  eq(a.trace.grips,b.trace.grips);eq(a.r.calls,b.r.calls);
  eq(a.trace.contact,null);eq(b.trace.contact,[21135,'getting in']);
  const sample=(trial,k)=>trial.log.beats.find(row=>row[0]===k);
  for(const trial of [a,b])eq(sample(trial,20925).slice(1,4),['chase',true,true]);
  eq(sample(a,20940).slice(1,4),['goto',false,false]);
  eq(sample(b,20940).slice(1,4),['chase',true,true]);
  eq(sample(b,20955).slice(1,4),['goto',false,false]);
  eq(sample(a,21090).slice(1,4),['search',false,false]);
  eq(sample(b,21090).slice(1,4),['chase',true,false]);
  eq(a.r.changes.at(-1),[21211,'hidden']);
  console.log('Trigger',JSON.stringify({changes,steps:b.raw.length,common:hash(b.raw),
    senses:[20940,20955,21090,21135].map(k=>[sample(a,k),sample(b,k)])}));
}

export const id=p=>[p.key,p.hand,p.action].join(':');
const signature=r=>[r.steps,r.path,r.gaze,r.actors,r.rules,r.seal,r.tablet,r.catch];
export async function verify(group){
  const f=await fixtures(group==='switch'),list=[];
  async function one(key,hand,action){
    const p=input(key,hand,action),q=await run(f,p),{r,trace:t}=q;
    const v=[id(p),hash(r),p.inputs,hash(t),r.stop,r.finish,r.events.slice(before.length),r.calls.slice(4),t.contact,
      t.metres,t.steps,t.feet,t.gaze,t.actors,t.nearby,t.reads];
    console.log('Replay',JSON.stringify(v));list.push(v);
    console.log('Steps',id(p),JSON.stringify([t.turns,t.triggers,t.noise,t.grips,t.cover,t.table]));
    return {...q,p};
  }
  if(group==='routes'){
    const a=await one('dark'),b=await one('walk'),c=await one('sneak'),d=await one('later');
    eq([a,b,c,d].map(q=>q.r.changes.at(-1)),[21211,21376,21691,23926].map(k=>[k,'hidden']));
    eq([a,b,c].map(q=>q.trace.steps),[160,320,640]);
    eq(a.trace.table,b.trace.table);eq(b.trace.table,c.trace.table);
  }else if(group==='grips'){
    const a=await one('short'),b=await one('open'),c=await one('again'),d=await one('down');
    eq(a.trace.feet,b.trace.feet);eq(a.trace.actors,b.trace.actors);
    eq([a.r.finish[1],b.r.finish[1],c.r.changes.at(-1),d.trace.table],['free','free',[21301,'hidden'],[]]);
  }else if(group==='chase'){
    const a=await one('lit'),b=await one('miss'),c=await one('late');
    eq(a.trace.feet,c.trace.feet);eq(a.trace.gaze,c.trace.gaze);
    eq([a,b,c].map(q=>q.trace.contact),[[21135,'getting in'],[21150,'idle'],[21135,'getting in']]);
  }else if(group==='turn'){
    const a=await one('ahead'),b=await one('look');
    compareLook(a,b);
  }else if(group==='timing'){
    const a=await one('early'),b=await one('next');compareSwitch(a,b);
    for(const key of ['long','longer']){
      const c=await one(key);eq(c.trace.contact,b.trace.contact);
      eq(c.raw,b.raw);eq(c.gaze,b.gaze);eq(c.trace.grips,b.trace.grips);
    }
  }else if(group==='hands'||group==='switch'){
    for(const name of ['dark','lit']){
      const a=await one(name),b=await one(name,'left',group==='switch'?'switch':'same');
      eq(signature(a.r),signature(b.r));
      if(group==='hands'){
        // The two controller poses have different offsets. Preserve
        // both measured distances just before the threshold, and
        // require every other value (including firing) to match.
        eq([a.p.out,b.p.out],['right','left']);
        const {grips:rg,...right}=a.trace,{grips:lg,...left}=b.trace;
        eq(right,left);
        eq(rg[2],[21133,'full',199,true,false,198.999943,4]);
        eq(lg[2],[21133,'full',199,true,false,199.000003,4]);
        eq(rg.filter((_,i)=>i!==2),lg.filter((_,i)=>i!==2));
        eq(rg[3],[21134,'full',201,true,true,200,5]);
        console.log('Pre-pull mm',name,rg[2][5],lg[2][5]);
      }else eq(a.trace,b.trace);
      assert.notEqual(a.p.inputs,b.p.inputs);
      console.log('Matched',name,hash(signature(a.r)));
    }
  }else assert.fail('routes, grips, chase, turn, timing, hands or switch');
  console.log('Verified',group,list.length,hash(list));return list;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which,...rest]=process.argv.slice(2);eq(rest,[]);await verify(which);
}
