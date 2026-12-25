// R700. DIORAMA=out/work/diorama532 node tools/lib/parting-check.mjs controls|visits|all
// The two negative controls are engine runs, not extra stereo visits.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,hz,per,rules,nav,sim,world} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {shift} from './tree-xr-device.mjs';
import {engine} from './dock-throw-replay.mjs';
import {continueNight} from './transom-gallery.mjs';
import {landmarks,close} from './crossing-play.mjs';
import {matchPlay} from './lattice-check.mjs';
import {witness} from './diorama-check.mjs';
import {awakeAt} from './recess-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {observe} from './valve-glance-check.mjs';
import {candidate,current} from './aperture-build.mjs';
import {times,order,contacts,plan,size,stop,prefix,motion} from './parting-route.mjs';
import {program,read} from './parting-run.mjs';
const eq=assert.deepStrictEqual,door=nav.hides[18];
const jobs=[['J6',111.75],['J2',296.75],['J8',528]];
const early=['f06758b49662f80e112d57b106aece71240d767fbe1db0d0de3a0424465235de',
  'b0baeebfeda7b54a39739da1a53dacd82bb6a7795d0d5a03a69cb8d6b6e64e8d'];
// The body and rules digests come from the uninstrumented rehearsal,
// BEFORE splitting any idle packet for a photograph. A changed event,
// collision or simulation step will not match this record.
const seals={
  631:['9888a888e3ffb9782d3fc95efd7c814434d6a449f49091e960e9defdb9527e8d',
    '4d5bde6c24585de8bcddbc203311847fac683bf72f60bd016d168cd4c0387e9a'],
  635:['0bdb2e3fc21894fc1bd9f33969bbac800c904c2a515acf5048d70f9928329a98',
    '13c54b6d6115e38be2a061f8d2feef2a82d57060ad7e47774c3ba075a1501265'],
  640:['666bd9c4a9ec17ccbac7431b7251a51baa1a5ac0270d28205d3ab621d59525ba',
    'c0f3b3d59061cd23f5f5e4769c0bbec10f28e1371badef5c4208875a7587346e'],
  645:['5f5dd0b070077c28597d833fb1290f311809a1df25c5371f707af0a740ccd1f5',
    'f9602a9d1c354b96fbb60d203274877bb911623824474867738a20818b5ed68a'],
  short:['6ce80250286a10078e817e1bf3ce2c7219c4d87c67def3b9317527b9479967b9',
    'd6e2385654a9d3a22ac960304eee519db722f9dba275b35952eb6672170b4b52'],
  open:['6ce80250286a10078e817e1bf3ce2c7219c4d87c67def3b9317527b9479967b9',
    'd6e2385654a9d3a22ac960304eee519db722f9dba275b35952eb6672170b4b52']
};
const start=p=>p.timeline.find(x=>x.k===p.labels.waitInside).i;
const forward=p=>p.rows.slice(start(p)+1);
const after=(p,k)=>p.timeline.find(q=>q.k===k).i;
const round=x=>+x.toFixed(6);
function controlsOnly(){
  // Compare entire physical rows, not just the final heading or request.
  const byTime=[631,635,640,645].map(t=>plan(t,151,true,'run'));
  const slide=forward(byTime[0]);
  eq(hash(slide),motion);
  for(const p of byTime){
    eq(forward(p),slide);eq(hash(p.rows.slice(0,size)),prefix);
    const base=byTime[0];
    for(const q of p.rows.slice(size,start(p)+1)){
      eq({...q,n:1},{...base.rows[size],n:1});
    }
    eq(p.labels.waitInside,1+p.opts.t*hz);
    eq(p.labels.grip151,p.opts.t*hz+29);
  }
  const full=byTime[1],short=plan(635,149,true,'run'),open=plan(635,151,false,'run');
  const shortAt=[],openAt=[];
  for(const [i,a] of full.rows.entries()){
    const b=structuredClone(short.rows[i]),c=structuredClone(open.rows[i]),k=full.timeline[i].k;
    if(a.left.pos[0]!==b.left.pos[0]){
      shortAt.push(k);b.left.pos[0]=a.left.pos[0];
    }
    if(a.left.buttons[1]!==c.left.buttons[1]){
      eq([a.left.buttons[1],c.left.buttons[1]],[1,0]);
      openAt.push(k);c.left.buttons[1]=1;
    }
    eq(b,a,'wrong finger or grip '+i);eq(c,a,'wrong open hand '+i);
  }
  eq(openAt,Array.from({length:8},(_,i)=>full.labels.grip0+i));
  eq(shortAt[0],full.labels.grip151);
  close(full.rows[after(full,shortAt[0])].left.pos[0]-
    short.rows[after(short,shortAt[0])].left.pos[0],-.002,'requested slide',1e-7);
  return [short,open,byTime.at(-1)];
}

function physical(p,ref){
  const {summary:s,frames,steps,beats,events}=ref;
  const {t,mm,grab,exit,free}=p.opts,L=p.labels;
  const key=!grab?'open':mm===149?'short':t,go=grab&&mm===151;
  eq([s.body,s.rules],seals[key],String(key)+' differs from unsplit rehearsal');
  eq([s.body,s.rules,s.steps,s.calls,s.tape],[hash(steps),hash(beats),p.last,Math.ceil(p.last/per),hash(p.rows)]);
  eq([hash(steps.slice(0,stop)),hash(beats.filter(b=>b.step<stop))],early);
  eq(frames.length,p.rows.length-2);
  const at=k=>frames.find(r=>r.k===k);
  const pull=[0,25,50,75,100,125,149,151].map(mmIn=>{
    const k=L['grip'+mmIn],r=at(k),pulse=go&&mmIn===151;
    eq([r.phase,r.cur.code,r.cur.mode,r.pulses],['hidden','H19','out',pulse?8:7]);
    close(r.cur.d,grab?Math.min(mm,mmIn,150)/1000:0,'travel '+k,1e-7);
    return [k,round(1000*r.cur.d),r.pulses];
  });
  eq(s.uses.filter(([k])=>k>stop),go?[[L.grip151,'hidden']]:[]);
  eq(s.changes.filter(([k])=>k>stop),go?[[exit,t+.5,'exiting'],[free,t+1.25,'free']]:[]);
  const stride=rules.player.run/hz;
  let moved=0;
  for(let k=stop;k<=p.last;k++){
    const [x,z,,,pace,phase,,torch,tablet,use]=steps[k-1];
    const n=go?Math.min(90,Math.max(0,k-free)):0;
    const moving=go&&k>free&&k<=free+90;
    eq([phase,torch,tablet,!!use],[!go||k<exit?'hidden':k<free?'exiting':'free',false,false,go&&k===L.grip151]);
    close(x,door.ex+n*stride,'east '+k,2e-7);
    const f=go?Math.min(1,Math.max(0,(k-exit+1)/(free-exit))):0;
    close(z,door.y+(door.ey-door.y)*f,'inside to aisle '+k,2e-7);
    if(moving){eq(pace,'run');moved++;}
  }
  eq(moved,go&&p.last>free?90:0);
  const here=events.filter(e=>e.step>=stop),end=s.result;
  // These histories start at the tablet drop, not at the reach. The
  // guard's awareness event while hidden is not a hunter detection.
  const seq=[{step:36300,t:605,type:'aware',who:'statue',d:16,mr:16,seen:false,sting:false}];
  if(go)seq.push({step:free-1,t:t+1.25,type:'unhide'});
  if(go&&t<=635)seq.push({step:free-1,t:t+1.25,type:'hunt',who:'statue'},
    {step:p.last-1,t:(p.last-1)/hz,type:'caught',who:'statue'});
  eq(here,seq);
  if(go&&t<=635){
    eq([end.caughtBy,end.tCatch,end.catchWhile,end.jobsFixed,end.win],['statue',s.t,t===631?'hide':'idle',3,false]);
  }else eq(end,null);
  // When hidden, "direct" is distance to the approach point, not
  // the drawn eyes (and not a distance to the cloth or the handle).
  const nearest=beats.filter(b=>b.step>=stop).reduce((a,b)=>a.actors[0].direct<=b.actors[0].direct?a:b);
  return {t,mm,grab,pull,body:s.body,rules:s.rules,events:here,steps:s.steps,end:s.t,
    last:steps.at(-1).slice(0,2).map(round),phase:steps.at(-1)[5],moved,metres:moved*stride,
    closest:[nearest.t,round(nearest.actors[0].direct)],caught:end?.catchWhile??null};
}
function grasp(log,p){
  const W=XR.way.inside,offset=shift('left');
  const rest=[door.x-W.aside,rules.hand.eye-W.under,door.y-W.far],result=[];
  const align=(a,b,id)=>a.forEach((x,i)=>close(x,b[i],id+' axis '+i,2e-7));
  // At this entrance the guard faces north when hidden. The headset is
  // pitched but the left grip reports in rig space, not head space.
  for(const d of [0,25,50,75,100,125,149,151]){
    const k=p.labels['grip'+d],r=log[after(p,k)],c=r.cur,paid=d===151;
    const {left}=r.controls;
    eq([r.controls.n,left.buttons[1],left.rot,r.game.hidden,r.hide.on,r.hide.i],
      [1,1,[0,0,0,1],18,true,18]);
    eq([c.code,c.mode,c.kind,c.need,c.open,c.held,c.spent,r.intent.use,r.pulses],
      ['H19','out','soft',W.push,true,true,paid,paid,paid?8:7]);
    eq(r.raw,left.pos.map((n,i)=>Math.fround(n+offset[i])));
    const at=[r.game.x+r.raw[0],r.raw[1],r.game.z+r.raw[2]];
    align(at,[rest[0]-d/1000,rest[1],rest[2]],'reach '+k);
    align(at,r.intent.hand,'hand '+k);align(at,r.grasp.grip,'grip '+k);
    align(c.rest,rest,'rest '+k);align(c.way,[-1,0,0],'axis '+k);
    align(c.handle,[rest[0]-c.d,rest[1],rest[2]],'slide '+k);
    align(c.handle,r.inner,'drawn edge '+k);
    result.push([k,d,round(1000*c.d),r.pulses]);
  }
  const released=log[after(p,p.labels.releaseGrip)];
  eq([released.cur.held,released.cur.spent,released.pulses],[false,false,8]);
  return result;
}

// Don't confuse what a hunter detects with the player's eye buffers.
// Check the sight test on the last exit rule BEFORE moving the Statue.
// The human rule point stays at the hide's entry node until next tick.
function discovery(v,p){
  const {free}=p.opts,t=v.beats.findIndex(b=>b.step===free-1);
  assert(t>0);
  const b=v.beats[t],w=b.witness,old=v.beats[t-1].witness,node=w.guardNode,origin=old.cast[0].node;
  eq([old.hidden,old.guardNode,old.sees,old.knows,w.hidden,node,w.freeze,b.phase],
    [18,door.node,false,-1,-1,door.node,false,'exiting']);
  const distance=Math.hypot(old.at[0]-world.X[node],old.at[1]-world.Y[node]);
  close(distance,old.direct,'distance at release');
  const range=w.lit?rules.statue.seeLit:rules.statue.seeDark,los=sim.los(origin,node);
  eq(w.sees,distance<=range&&los);
  eq([w.sees,w.cast[0].mode],[p.mode!=='clear',p.mode==='clear'?'patrol':'chase']);
  const expose=v.beats.slice(t).map(({witness:g,caught})=>{
    const hit=!g.freeze&&g.sees&&g.direct<=rules.catchR&&g.dist<=rules.catchR+1.2;
    eq(hit,caught!==null,'contact '+g.t);
    return [g.t,round(g.direct),round(g.dist),g.sees,g.pace,hit];
  });
  return {t:w.t,origin,node,distance:round(distance),lit:w.lit,los,range,sees:w.sees,
    post:round(w.direct),atExit:old.at.map(round),expose};
}
export async function controls(api){
  const results=[];
  for(const p of controlsOnly()){
    const q=physical(p,await continueNight(api,p));
    console.log('Control',JSON.stringify(q));results.push(q);
  }
  eq(results[0].body,results[1].body);eq(results[0].rules,results[1].rules);
  return results;
}
export async function verify(mode,v,p,api,site,expected=current){
  eq([p.mode,p.opts.t,p.last,p.caught],[mode,times[mode],contacts[mode]??38626,mode!=='clear']);
  eq(site.summary,expected);
  const stats=observe(v,p,expected),net=network(v,site);
  const original=await continueNight(api,plan(times[mode],151,true,'run'));
  const ref=await continueNight(api,p),detail=physical(p,ref);
  eq(original.steps,ref.steps,'body step changed on split');
  eq(original.beats,ref.beats,'night changed on split');
  eq(original.events,ref.events,'event changed on split');
  const {errors,events,clipped}=matchPlay(v,{...p,points:landmarks('clear')},ref,awakeAt);
  const actors=witness(v,ref);
  eq(events,ref.events);eq(v.beats.length,ref.beats.length);
  const {free,exit}=p.opts;
  const now=v.log.slice(0,p.rows.length),at=k=>now[after(p,k)];
  for(const r of now.slice(size-1)){
    eq(r.alerts.map(a=>[a.code,a.fixedAt]),jobs);
    eq([r.game.tablet,r.tablet,r.game.torch,r.pulses],[false,false,false,r.game.steps<p.labels.grip151?7:8]);
  }
  eq([at(exit).game.phase,at(free-1).game.phase,at(free).game.phase],['exiting','exiting','free']);
  for(const b of v.beats.filter(b=>b.step>=stop))eq([b.jobs,b.witness.gallery],[jobs,1]);
  const sight=discovery(v,p),hand=grasp(now,p);
  if(p.caught){
    const end=ref.summary.result,report=v.interruption.result;
    // Compare every public field with the corresponding field in the
    // larger engine result. catchWhile is a rule witness, not UI text.
    const fields=['win','reason','caughtBy','endT','jobs','faultsAtEnd','jobsFixed',
      'hides','lightsOn','bumps','chases','closeCalls'];
    eq(report,Object.fromEntries(fields.map(key=>[key,end[key]])));
    eq([v.final.phase,v.final.result,report.jobs,report.faultsAtEnd,report.endT],
      ['caught',report,jobs.map(j=>j[0]),[],end.tCatch]);
    for(const r of v.log.slice(v.interruption.i)){
      eq([r.result,r.game.steps,r.t,r.rule],[report,p.last,end.tCatch,v.log.at(-1).rule]);
    }
    eq([v.interruption.step,v.beats.at(-1).caught,v.log.at(-1).caught.black],[p.last,end.catchWhile,true]);
    eq(v.log.filter(r=>r.caught?.black).map(r=>r.catch.steps),[85]);
  }else eq([v.interruption,v.final.phase,v.final.result],[null,'night',null]);
  return {mode,stats,net,detail,sight,hand,errors,actors,clipped,commands:p.commands,program:p.program,
    jobs,ruleTicks:v.beats.length,signals:v.cameras.map(c=>c.step),end:v.final.phase};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op='all',...modes]=process.argv.slice(2);
  assert(['all','controls','visits'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const {api}=await engine();
  if(op!=='visits')await controls(api);
  if(op!=='controls'){
    const site=await candidate();
    try{
      for(const mode of modes.length?modes:order){
        const {v}=await read(mode);
        console.log('Visit',JSON.stringify(await verify(mode,v,program(mode),api,site)));
      }
    }finally{site.site.clean();}
  }
}
