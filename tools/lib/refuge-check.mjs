// R657. A replay must pay for the whole repair before it can try H4.
// Compare every callback and body step with the installed mechanics.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {apparatus} from './tree-xr-pipe.mjs';
import {replay as wheel} from './valve-glance-check.mjs';
import {game} from './impact-id.mjs';
import {hash,hz,per,rules} from './listener-walk.mjs';
import {shutter} from './flood-check.mjs';
import {repaired} from './refuge-route.mjs';
import {managed,order,plans} from './refuge-live.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const dist=w=>Math.hypot(...w.guard.map((x,i)=>x-w.at[i]));
const reach=[28.4,1.05,2.3],inside=[28.55,1.32,1.85];
const gap=(a,b)=>Math.hypot(...a.map((x,j)=>x-b[j]));
const fade=hz*XR.dark.cut,finish=8581+per*Math.ceil(rules.player.hideEnter*hz/per);
eq([hz,per,rules.dt,XR.way.grip,fade,finish],[60,15,.25,.14,18,8656]);
const positions={
  sprint:[8086,'free',8085,134.5],early:[8611,'entering',8610,143],
  hide:[9436,'hidden',9165,125.25],palm:[9436,'free',9150,125.25]
};
function validate(v,p){
  const {summary:s,steps,beats,frames}=v,m=p.mode;
  const end=frames.at(-1);
  eq(s.hides.shut.filter(x=>['H3','H4'].includes(x)),['H3']);
  assert(s.hides.open.includes('H4'));
  eq(s.wakes,[['listener',30],['statue',270],['lamp',510]]);
  eq([p.last,s.steps,frames.length,p.query.seed],[end.k,end.k,p.rows.length-2,1180]);
  eq([v.log.filter(r=>r.free.held).length,v.log.at(-1).job,v.log.at(-1).worked],[24,125.25,6]);
  eq([v.publicResult?.caughtBy??null,p.caught],[p.caught?'listener':null,m==='sprint'||m==='early']);
  if(m==='probe'){
    eq([p.last,end.tablet,beats.at(-1).mode],[7637,true,'hunt']);return {m,k:end.k};
  }
  eq([hash(p.rows.slice(0,335)),hash(steps.slice(0,7833)),hash(beats.slice(0,523))],
    [repaired,'ccdab46d6858c1bf7bb10579a1437aebaa3b4517fd4bd76e2182596f93e22f4f',
     '13092868b9d78c14d787d77968efbed1f892bb0749b93dbeed3a27ac25f4e69c'],m+' through valve');
  const [k,state,nearest,heard]=positions[m],enter=m==='hide'||m==='early';
  const last=beats.at(-1),tail=beats.slice(523),closest=tail.reduce((a,b)=>dist(a)<dist(b)?a:b);
  eq([s.steps,end.phase,closest.step,last.heard],[k,state,nearest,heard],m);
  const modes=beats.slice(522).flatMap((b,i,t)=>!i||b.mode!==t[i-1].mode?[[b.step,b.mode]]:[]);
  eq(modes,[[7830,'hunt'],...m==='sprint'?[[8085,'search']]:
    [[8145,'search'],m==='early'?[8325,'hunt']:[8745,'patrol']]],m);
  const changes=s.changes.slice(4).map(([k,,state])=>[k,state]);
  eq(changes,[...enter?[[8581,'entering']]:[],...m==='hide'?[[finish,'hidden']]:[]],m);
  eq(s.uses.filter(([k])=>k>7833),enter?[[m==='early'?8579:8580,'free']]:[],m+' use');
  eq(tail.filter(b=>b.input.hide>=0).map(b=>[b.step,b.input.hide]),enter?[[8580,3]]:[]);
  eq(tail.flatMap(b=>b.events.map(q=>[b.step,q.type])),p.caught?[[k-1,'caught']]:
    [...m==='hide'?[[8655,'hide']]:[],[8745,'giveup']],m+' events');
  const switchAt=steps.findIndex((a,i)=>i>=7833&&['walk','run'].includes(a[4]))+1;
  eq(switchAt,m==='sprint'?7858:m==='early'?8324:8326);
  // Input-only motion right up to the entry. The in-game automatic
  // slide is a different rate from walking. Check it rather than drop it.
  let length=0,max=0,slide=0;
  for(let i=7833;i<steps.length;i++){
    const [x,y,,,pace,phase]=steps[i],prev=steps[i-1];
    const delta=Math.hypot(x-prev[0],y-prev[1]);
    if(phase==='free'){
      assert(delta<=(pace==='still'?0:rules.player[pace])/hz+1e-7,m+' gap at '+(i+1));
      length+=delta;max=Math.max(max,delta);
    }else if(phase==='entering'){
      assert(delta<rules.player.walk/hz&&enter);slide+=delta;
    }else eq([phase,delta,m],['hidden',0,'hide']);
  }
  return {m,k,state,switchAt,t:s.t,modes,changes,length:round(length),max:round(max),slide:round(slide),
    gap:round(dist(closest)),nearest,heard,body:s.body,rules:s.rules};
}

export function guard(v,p,releaseSheets=false){
  const m=p.mode,tail=v.beats.filter(b=>b.step>7833);
  const pos=k=>v.log.find(r=>r.game.steps===k);
  const first=v.first.hides;
  assert(first.shut.includes('H3')&&first.open.includes('H4'));eq(v.final.hides,first);
  for(const b of v.beats){
    eq(b.storageOpen,[0,1],m+' availability');
    if(b.step>=7515)eq([b.jobs,b.progress,b.wet,b.awake],[[['J4',125.25]],[['J4',6]],[],['listener']]);
  }
  for(const [k,line,jobs] of [[4729,'Broken: Burst pipe (Storage)',1],[7637,'Nothing broken right now.',0]]){
    const r=pos(k);
    eq([r.onGlove,r.tabletWords.lines[1],r.tabletWords.jobs.length,r.tabletWords.camera,r.water],
      [true,line,jobs,1,jobs?['storage','corridor']:[]]);
  }
  const {times}=shutter(v,{report:true,cleared:true});
  const completed=pos(7637);eq([completed.actors[2].mode,completed.alerts[0].fixedAt],['hunt',125.25]);
  if(m==='probe')return {times};
  eq([pos(7833).actors[2].mode,pos(7833).water,pos(7833).t],['hunt',[],130.5]);
  const actual=tail.map(b=>b.witness),near=actual.reduce((a,b)=>dist(a)<dist(b)?a:b);
  eq([near.t*hz,actual.at(-1).heard],positions[m].slice(2));
  const from=v.log.filter(r=>r.game.steps>=7833);
  for(const r of from){
    eq([r.game.tablet,r.water,r.sheetGrip],[false,[],reach]);
    assert(!r.alerts.some(j=>j.fixedAt<0));
  }
  let missed=null,took=null;
  if(m!=='sprint'){
    const k=m==='early'?8579:8580,close=m!=='palm';
    const [miss,shift,held,release,take]=[k-16,k-7,k-2,k-1,k].map(pos);
    eq([miss,shift,held,release,take].map(q=>q.controls.left.buttons[1]),[1,1,1,0,+close]);
    eq([miss,shift,held,release,take].map(q=>q.near),[false,true,true,true,true]);
    for(const q of [miss,shift,held,release,take]){
      const accepted=q===take&&close;
      eq([q.game.focus,q.bar,q.cur.mode,q.cur.kind,q.cur.need,q.cur.d,q.cur.way,q.cur.held,q.cur.spent,q.pulses],
         [{kind:'hide',i:3},reach,'in','take',0,0,null,accepted,accepted,accepted?3:2]);
      eq(q.controls.left.pos,miss.controls.left.pos);
      eq(q.prompt,'Left grip on the edge: hide in here (Among the sheeted figures)');
    }
    missed=gap(miss.grasp.grip,reach);took=gap(take.grasp.grip,reach);
    assert(missed>XR.way.grip&&took<XR.way.grip);
    assert(Math.abs(shift.game.x-miss.game.x-9*rules.player.sneak/hz)<1e-6);
    if(close)eq(take.last,{code:'H4',mode:'in',kind:'take',open:true,step:k-1});
    eq(pos(8581).game.phase,close?'entering':'free');
  }
  const last=from.at(-1),caught=from.filter(r=>r.phase==='caught');
  eq(caught.map(q=>q.catch.steps),p.caught?[0,...p.ages]:[]);
  const entry=from.filter(q=>q.phase==='night'&&q.game.phase==='entering');
  if(m==='early'||m==='hide'){
    eq([entry[0].game.steps,entry.at(-1).game.steps],[8581,m==='early'?8606:8655]);
    for(const q of entry)eq([q.veil.cut,q.veil.dark,q.game.hidden,q.hide.on],[1,1,3,false]);
  }else eq(entry.length,0);
  for(const q of caught){
    eq([q.game,q.player,q.actors,q.t,q.reports],[last.game,last.player,last.actors,last.t,last.reports]);
    const black=q.catch.steps>Math.round((rules.stage.catch.turn+rules.stage.catch.face)*hz);
    // R657 used the last slide picture. R658 preserves the tiny lift
    // at the first slide picture but does not renew it during the slide.
    const start=entry.at(releaseSheets?0:-1);
    if(start&&releaseSheets){
      assert(start.fit.body.lift!==v.log[start.i-1].fit.body.lift);
      eq([q.game.hidden,q.caught.who,q.rig.y,q.rig.yaw,q.fit.body.lift],
         [3,'listener',start.rig.y,start.rig.yaw,start.fit.body.lift]);
    }
    const cut=start?Math.max(0,1-(q.clock-start.clock)/fade):0;
    eq([q.caught.black,q.hide.on,q.fit.body.dark,q.veil.edge,!!q.catch.aim],
       [black,false,0,0,!black],m+' catch '+q.catch.steps);
    assert(Math.abs(q.veil.cut-cut)<1e-10&&Math.abs(q.veil.dark-(black?1:cut))<1e-10);
    eq([q.reports.length,q.result.jobs,q.result.faultsAtEnd,q.result.win],[1,['J4'],[],false]);
  }
  if(m==='early')eq([tail.at(-1).caught,last.player.gettingIn,last.game.hidden],['getting in',true,3]);
  if(m==='hide'){
    eq([pos(8655).game.phase,pos(8655).veil.cut,pos(8656).game.torch,pos(8657).game.torch],
       ['entering',1,true,false]);
    for(const r of from.filter(r=>r.game.steps>=finish)){
      eq([r.game.phase,r.game.hidden,r.hide.on,r.hide.i,r.pulses],['hidden',3,true,3,3]);
      assert(Math.abs(r.veil.cut-Math.max(0,1-(r.game.steps-finish+1)/fade))<1e-10);
    }
    eq([last.prompt,last.cur.mode,last.cur.kind,last.cur.held,last.veil.dark],
       ['Left grip on the edge: get out','out','take',false,0]);assert(gap(last.inner,inside)<1e-7);
  }
  if(m==='palm')eq([last.game.phase,last.game.hidden,last.pulses,last.game.torch],['free',-1,2,true]);
  return {times,miss:missed&&round(missed),aligned:took&&round(took),state:last.game.phase,
    nearest:[near.t,round(dist(near))],end:last.t,ages:caught.map(q=>q.catch.steps)};
}

export async function replay(v,p,e,expected){
  eq(expected.game,game);
  const stats=await wheel(v,p,e,expected);
  eq([stats.earned,stats.fixed,stats.held],[6,125.25,24]);
  return {...stats,...guard(v,p)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  plans();
  const e=await engine(),results=[],runs={};
  for(const m of order){
    const p=managed(m),v=runs[m]=(await apparatus(e))(p),result=validate(v,p);
    results.push(result);console.log('Visit',JSON.stringify(result));
  }
  eq(runs.hide.steps.slice(0,8323),runs.early.steps.slice(0,8323));
  eq(runs.hide.steps.slice(0,8579),runs.palm.steps.slice(0,8579));
  eq(runs.hide.beats.slice(0,572),runs.palm.beats.slice(0,572));
  console.log('Rules and grips',results.length,hash(results));
}
