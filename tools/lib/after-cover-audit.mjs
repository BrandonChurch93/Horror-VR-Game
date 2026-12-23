// R626. Night 425 from the title. Distinguish what the player did,
// what the rules credited, what the cabinet drew and what the tablet said.
// node tools/lib/after-cover-audit.mjs out/work/PREFIX sneak sprint [glare held]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,hz,dt,per,rules,map} from './listener-walk.mjs';
import {build,load,original,visits} from './after-cover-live.mjs';
import {prefix,tape,start} from './after-cover-route.mjs';
import {card} from './locker-gap-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {engine} from './dock-throw-replay.mjs';
import {runBetween} from './trolley-pass-play.mjs';
import {traceLever} from './trolley-stride-replay.mjs';
import {packets,tracking,screenAt,follow,replay,bearings,signals,rejectChanges} from './between-audit.mjs';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,h9=map.hides[8];
const gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const close=(a,b,t,id)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t,id+': '+a+' vs '+b);
const at=(v,p,label)=>v.log[p.timeline.find(t=>t.label===label).i];
export const targets={
  glare:[18886,314.75,'lamp','idle',null],
  sprint:[20251,337.5,'listener','travel',null],
  sneak:[22597,376.5,null,null,371.25],
  held:[21477,357.75,null,null,352.75]
};

// Only a falling X edge followed by another press lowers the slab.
// Test the two active rows by code AND actual text; J6 must move up
// only if it was below another fault, never disappear with J1.
export function tablet(v,p){
  const L=p.labels,pressed=[],pages=[],expected=[],nights=[];
  const full=[['J6','Motion sensor','Armour hall'],['J1','Breaker','Plant room']];
  for(const name of p.who?['first']:['first','second']){
    expected.push(L[name+'Up'],L[name+'Down']);
    eq(L[name+'Down']-L[name+'Up'],2*hz);
  }
  for(const r of v.log.slice(2)){
    const k=r.game.steps,{up,visible}=screenAt(p,k),{shown,eyes}=r.boardState;
    if(r.controls.left.buttons[4])pressed.push(k);
    eq([r.game.tablet,r.tabletState,shown,!!eyes,!!r.page],[up,visible,up?0:-1,visible,visible],'tablet display '+k);
    if(!visible)continue;
    const first=k<=L.firstDown,list=full.slice(0,first?2:1);
    const {words,tiles,face,feed,onGlove}=r.page,clock=clockText(r.t,rules.night);
    eq([r.player.hidden,r.game.cam,onGlove],[first?'H9':null,0,true]);
    const jobs=list.map(([code,n,room],i)=>({code,words:n+' ('+room+')',row:i+2}));
    const sheet='Broken: '+list.map(([code,,room])=>map.jobs.find(j=>j.code===code).what+' ('+room+')').join('; ');
    const lines=[clock+'    Camera 1 of 9: Lobby',...jobs.map(({words},i)=>(i?'        ':'Broken: ')+words)];
    eq(words,up?{clock,camera:1,cameras:9,name:'Lobby',sheet,lines,jobs,noPicture:null}:null,'tablet message '+k);
    eq(tiles.map(t=>[t.cam,t.number,t.name,t.shown]),map.cams.map((c,i)=>[i,i+1,c.name,up&&i===0]));
    assert(face.strip&&face.tiles&&feed.drawn>0&&feed.calls>0&&feed.triangles>0);
    eq(feed.across,map.cam_fov);eq(eyes.map(e=>e.front),[true,true]);
    pages.push({k,t:r.t,hidden:r.player.hidden,lines:words?.lines??null,feed,eyes,whole:eyes.every(e=>e.worst<=1)});
  }
  eq(pressed,expected);
  for(const b of v.beats)if(b.input.tablet)nights.push(b.step);
  eq(nights,v.beats.filter(b=>screenAt(p,b.step).up).map(b=>b.step));
  eq(nights.length,p.who?8:16);
  for(const k of [L.firstRead,...(p.who?[]:[L.secondRead])]){
    const a=pages.find(q=>q.k===k);
    assert(a.whole&&a.lines&&a.eyes.every(e=>e.worst>0));
    const photo=v.shots.find(s=>s.step===k);
    eq([photo.display.liveTablet,photo.display.identical,photo.frames.length],[true,null,1]);
  }
  return {pressed,nights,pages};
}

// The edge is a take. A fresh squeeze IS the request. Do not credit
// the later completion of the 18 cm hand motion for starting the exit.
export function exit(v,p,ref){
  const L=p.labels,get=name=>at(v,p,name);
  const reach=get('reachOut'),take=get('takeOut'),held=get('heldOut'),back=get('backOut');
  const point=reach.cur.rest,events=v.beats.filter(b=>b.input.leave).map(b=>b.step);
  eq([h9.code,h9.kind,h9.posture],['H9','under','crouch']);
  for(const [r,on] of [[reach,0],[take,1]]){
    const c=r.cur;
    eq([c.code,c.mode,c.kind,c.open,c.held,c.rest,c.handle,r.pulses,r.controls.left.buttons[1]],
      ['H9','out','take',true,!!on,point,point,1+on,on]);
    eq([r.game.phase,r.player.hidden,r.prompt,r.fit.leftShown,r.head.y],
      ['hidden','H9','Left grip on the edge: get out',true,1]);
    close(gap(r.hand,point),0,2e-6,'edge alignment');
  }
  const changes=ref.summary.changes,out=Math.ceil(L.takeOut/per)*per;
  eq(events,[out]);eq(changes,[[16846,280.75,'entering'],[16921,282,'hidden'],
    [out+1,out/hz,'exiting'],[out+46,out/hz+.75,'free']]);
  eq(back.last,{code:'H9',mode:'out',kind:'take',open:true,step:L.takeOut-1});
  eq([back.game.phase,back.veil.cut,back.veil.dark,held.pulses],['exiting',1,1,2]);
  const poses=v.log.slice(reach.i,held.i+1).map(r=>[r.game.steps,r.controls.left.buttons[1],r.controls.left.pos]);
  eq(poses.length,8);eq(poses[0][2],poses[1][2]);
  for(let i=1;i<poses.length;i++){
    const [k,closed,pos]=poses[i];
    eq([k,closed,...pos.slice(0,2)],[L.takeOut+3*(i-1),1,...poses[0][2].slice(0,2)]);
    close(poses[0][2][2]-pos[2],.03*(i-1),1e-7,'left push');
  }
  let lane=null;
  if(p.mode!=='glare'){
    const leave=get('out'),rise=get('rise'),step=get('lane'),stop=get('after');
    eq([leave.game.phase,leave.player.hidden,leave.game.x,leave.game.z,leave.veil.dark],
      ['free',null,h9.ex,h9.ey,0]);
    eq([step.game.pace,step.veil.dark,stop.game.pace],['walk',0,'still']);
    lane=gap([rise.game.x,rise.game.z],[step.game.x,step.game.z]);close(lane,1,1e-9,'first metre');
  }else{
    const last=v.log[v.interruption.i-1];
    eq([last.game.steps,last.game.phase,last.player.hidden],[p.contact-1,'free',null]);
    assert(p.contact<L.rise);
  }
  const moving=ref.steps.slice(L.settled,L.corner9);
  const speeds=Object.fromEntries(['still','sneak','walk','run'].map(k=>[k,moving.filter(r=>r[4]===k).length]));
  if(p.mode==='glare')eq(moving.length,0);
  else if(p.pace==='run')eq(speeds,{still:0,sneak:0,walk:1,run:moving.length-1});
  else eq(speeds,{still:0,sneak:moving.length,walk:0,run:0});
  return {point,poses,events,lane,speeds};
}

// Match the actual GLB's handle and the controller pose, not the
// approximate geometry used when planning. Count ONLY rule payments.
export function cabinet(v,p,ref){
  const {frames,actions,poses,atDisplay,steps}=ref,L=p.labels,atFix=targets[p.mode][4];
  const part='breaker_lever@J1',ticks=[],samples=[],entries=[];
  let work=0,error=0;
  function measure(a,b,key){
    if(Object.is(a,b))return;
    if(typeof a==='number'&&typeof b==='number'&&/\.(grip|tip)\.\d$|\.(far|under|off)$/.test(key)){
      close(a,b,2**-37,key);error=Math.max(error,Math.abs(a-b));return;
    }
    if(!a||!b||typeof a!=='object'||typeof b!=='object')return eq(a,b,key);
    eq(Array.isArray(a),Array.isArray(b),key);eq(Object.keys(a).sort(),Object.keys(b).sort(),key);
    for(const k of Object.keys(a))measure(a[k],b[k],key+'.'+k);
  }
  for(const a of actions)eq(steps[a.k-1][9],a.use,'work request '+a.k);
  for(const b of v.beats){
    const {dark,job}=b.breaker,k=b.step,t=b.witness.t;
    const broken=t>=282.5,fixed=atFix!==null&&t>=atFix;
    if(b.input.fix>=0){
      // fix indexes this night's job list. Here J6 broke first.
      eq([b.input.fix,b.alarms[b.input.fix]?.[0]],[1,'J1']);
      work+=dt;ticks.push([k,t,work]);
    }
    const alarms=t>=26.25?[['J6',26.25,-1,0]]:[];
    if(broken)alarms.push(['J1',282.5,fixed?atFix:-1,work]);
    eq(b.alarms,alarms,'repair order '+k);eq(b.jobs,alarms.map(([key,,time])=>[key,time]));
    eq([!!job,dark],[broken,broken&&!fixed],'outage '+k);
    if(job)eq([job.code,job.secs,job.fixedAt,job.prog],['J1',3,fixed?atFix:-1,work]);
  }
  for(const [i,f] of frames.entries()){
    const r=v.log[f.i],k=f.k,id=p.mode+' cabinet '+k;
    const {panel,hand,grips,dark,clock}=r.breaker;
    const actual=k?v.beats[Math.ceil(k/per)-1].breaker:{dark:false,fixing:-1,exiting:0};
    eq(actual,atDisplay[i],id+' rule at display');
    eq([dark,clock],[actual.dark,clockText(r.t,rules.night)],id+' power');
    eq([panel.body,panel.real,panel.drawn,panel.told,panel.kind,grips.length],
      [part,true,false,true,'lever',1],id+' installed');
    measure({k,panel,hand,grips},poses[i],id);
    eq([grips[0].body,grips[0].at,grips[0].progress,panel.broken],
      [part,panel.handle,panel.local,dark],id+' handle');
    if(k<L.corner9||r.phase!=='night')continue;
    if(!entries.length||entries.at(-1)[1]!==panel.held)entries.push([k,panel.held,panel.takes,panel.lets]);
    if(panel.held){
      eq([r.controls.left.buttons[1],r.fit.leftShown],[1,true],id+' left hand');
      close(gap(hand.grip,r.hand),0,2e-7,id+' placement');
    }
    if(p.marks.includes(k))samples.push({k,t:r.t,held:panel.held,use:panel.use,dark,
      handle:panel.handle,hand:hand.grip,local:panel.local,target:panel.target,prompt:r.prompt});
  }
  const fixed=ref.events.filter(e=>e.type==='fixed'),used=actions.filter(a=>a.use);
  if(!atFix){
    eq([entries,ticks,fixed,used,v.interruption.result.jobsFixed],[[],[],[],[],0]);
  }else{
    eq(fixed,[{step:atFix*hz,t:atFix,type:'fixed',job:'J1'}]);
    eq(work,3);eq(ticks.length,12);eq(ticks.at(-1),[atFix*hz,atFix,3]);
    const a=actions.filter(a=>a.closed);eq(a.length,1);
    eq([a[0].k,a[0].grab,a[0].held,a[0].use,a[0].takes],[L.reachLever+1,true,true,true,1]);
    assert(a[0].far<XR.fix.grip);
    const end=at(v,p,'doneLever').breaker;
    eq([end.panel.held,end.panel.lets,end.panel.broken,end.panel.local,end.dark],[false,1,false,1,false]);
    // The extra sprint finishes one rule tick later than the
    // unmounted scout. Require an actual photo on EACH side; a sample
    // 7 steps after the tick does not measure the first bright frame.
    const before=samples.filter(x=>x.k<=atFix*hz).at(-1),after=samples.find(x=>x.k>atFix*hz);
    eq([before.k,before.dark,after.k,after.dark],p.mode==='held'?
      [21151,true,21172,false]:[22275,true,22276,false]);
  }
  return {part,work,atFix,ticks,entries,poses:poses.length,error,samples,hash:hash([poses,actions,atDisplay]),
    active:used.length?[used[0].k,used.at(-1).k,used.length]:[]};
}

async function alternatives(api,p,ref){
  // A fresh GLB per branch: a previously lifted model left in the
  // registry isn't at its starting pose and isn't in this new scene.
  const run=o=>traceLever(api,tape(p.pace,{watch:p.watch,wait:p.wait,...o}),runBetween);
  const brief=x=>({tape:x.summary.tape,steps:x.summary.steps,body:x.summary.body,rules:x.summary.rules,
    changes:x.summary.changes,events:x.events.filter(e=>e.step>=start),phase:x.steps.at(-1)[5]});
  const L=p.labels,tests={};
  if(p.mode==='glare'){
    const off=await run({show:false});
    eq(off.steps.slice(0,start),ref.steps.slice(0,start));
    // Suppress only the two early X presses. If the player survives,
    // the later read at the breaker is still part of the same route.
    const source=original(p.mode);
    eq(off.plan.rows.map((q,i)=>[q,source.rows[i],source.timeline[i].k])
      .filter(([a,b])=>hash(a)!==hash(b)).map(([a,b,k])=>{
        const want=structuredClone(b);want.left.buttons[4]=0;eq(a,want);return k;
      }),[L.firstUp,L.firstDown]);
    eq(off.beats.filter(b=>b.input.tablet).map(b=>b.step),
       off.beats.filter(b=>b.step>=L.secondUp&&b.step<L.secondDown).map(b=>b.step));
    assert(off.beats.some(b=>b.input.tablet));eq(off.summary.result,null);
    eq(off.events.filter(e=>e.type==='found'&&e.step>=start),[]);
    eq(off.events.filter(e=>e.type==='fixed').map(e=>[e.job,e.t]),[['J1',331.75]]);
    tests.tabletDown=brief(off);
  }else if(!p.who){
    const still=await run({exit:false});
    eq(still.steps.slice(0,L.takeOut-1),ref.steps.slice(0,L.takeOut-1));
    eq(still.summary.changes,ref.summary.changes.slice(0,2));
    eq(still.summary.uses,[[p.slide,'free']]);
    assert(still.steps.slice(L.takeOut-1).every(r=>r[5]==='hidden'&&r[6]===8));
    tests.openExit=brief(still);
    const hand=await run({lift:false});
    eq(hand.steps.slice(0,L.reachLever),ref.steps.slice(0,L.reachLever));
    eq(hand.events.filter(e=>e.type==='fixed'),[]);assert(!hand.beats.some(b=>b.input.fix!==-1));
    eq(hand.summary.uses,[[p.slide,'free'],[L.takeOut,'hidden']]);
    tests.openLever=brief(hand);
  }
  return tests;
}

// Splitting a packet repeats the exact same input but gives the
// renderer an extra chance to update the position of the lever. On
// sneak the split after the final payment removes one redundant use
// bit. It is NOT paid. Never ignore a movement or a rules difference.
function compareSchedule(ref,source,p){
  const {uses,body,tape,...rest}=ref.summary;
  const {uses:uncut,body:originalBody,tape:originalTape,...originalRest}=source.summary;
  eq([rest,tape,originalTape],[originalRest,p.commands,p.original]);
  for(const k of ['events','offers','beats'])eq(ref[k],source[k],k+' with and without samples');
  const diff=[];
  eq(ref.steps.length,source.steps.length);
  for(const [i,row] of ref.steps.entries()){
    const other=source.steps[i];
    eq(row.slice(0,9),other.slice(0,9),'body '+(i+1));
    if(row[9]!==other[9])diff.push([i+1,row[9],other[9]]);
  }
  eq(diff,p.mode==='sneak'?[[22276,false,true]]:[]);
  if(diff.length){
    const k=diff[0][0];
    eq(uncut,[...uses,[k,'free']]);
    eq(ref.events.find(e=>e.type==='fixed'),{step:k-1,t:(k-1)/hz,type:'fixed',job:'J1'});
    eq([ref.frames.some(f=>f.k===k-1),source.frames.some(f=>f.k===k-1)],[true,false]);
    assert(!ref.beats.some(q=>q.step>=k&&q.input.fix>=0));
  }else eq([body,uses],[originalBody,uncut]);
  return {body,originalBody,diff};
}

export async function audit(item,api,b){
  const {p,v,visit,observations}=item,L=p.labels,[steps,time,who,activity]=targets[p.mode];
  eq([v.card,v.version],[card,'159.0.8154.6']);
  const net=network(v,b);eq(net,{requests:123,distinct:122});
  const timing=packets(v,p),profile=rawGrips(v,p),head=tracking(v,p);
  const base=original(p.mode);
  eq([base.commands,hash(v.log.slice(0,361).map(x=>x.controls))],[p.original,prefix]);
  const ref=await traceLever(api,p.source,follow),source=await traceLever(api,base,follow);
  const schedule=compareSchedule(ref,source,p);
  const route=replay(v,p,ref),sound=signals(v),roots=bearings(v,p,ref);
  eq([sound.count,sound.hash],[source.beats.reduce((n,q)=>n+q.sounds.length,0),hash(source.beats.flatMap(q=>q.sounds))]);
  const hit=v.interruption;
  eq([route.steps,route.through,v.beats.at(-1).caught,hit?.result.caughtBy??null],[steps,time,activity,who]);
  const device=tablet(v,p),way=exit(v,p,ref),lever=cabinet(v,p,ref);
  const tests=rejectChanges(v,p,ref);
  const change=(k,f)=>({...v,log:v.log.map(r=>r.game.steps===k?f(r):r)});
  const fake=change(L.firstRead,r=>({...r,page:{...r.page,words:{...r.page.words,jobs:[]}}}));
  assert.throws(()=>tablet(fake,p),/tablet message/);
  const page=v.shots.find(q=>q.step===L.firstRead);
  const redraw={...v,shots:v.shots.map(s=>s===page?{...s,display:{...s.display,identical:true}}:s)};
  assert.throws(()=>packets(redraw,p),/original tablet/);
  tests.push('false all-clear','false tablet redraw');
  if(!who){
    const fault=change(L.doneLever,r=>({...r,breaker:{...r.breaker,dark:true}}));
    assert.throws(()=>cabinet(fault,p,ref),/power/);tests.push('false outage');
  }
  const controls=await alternatives(api,p,ref);
  const alarms=v.beats.at(-1).alarms,story=ref.events.filter(q=>q.step>=start);
  const contact=hit?[hit.step,hit.t,hit.result.caughtBy,activity]:null;
  return {mode:p.mode,visit,observations,commands:p.commands,program:v.program,original:p.original,net,
    schedule,timing,profile,head,route,sound,roots,contact,way,device,lever,alarms,story,tests,controls};
}
export async function checks(prefix,keys){
  assert(keys.length);const b=await build(),{api}=await engine(),list=[];
  try{
    for(const k of keys){
      const item=load(prefix+'-'+k,k),a=await audit(item,api,b);
      console.log('Audit',JSON.stringify(a));list.push(a);
    }
    console.log('Checked',keys,hash(list));
  }finally{b.site.clean();}
  return list;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [base,...keys]=process.argv.slice(2);assert(base);await checks(base,keys.length?keys:visits);
}
