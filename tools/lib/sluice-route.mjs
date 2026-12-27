// R758. The original title, controller hands, throw, booth, J8 and
// confessional all run before this leg. No jump to a checkpoint.
// node tools/lib/sluice-route.mjs both all
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {map,hash,hz,per,rules} from './listener-walk.mjs';
import {second,jobsAt} from './pew-input.mjs';
import {panel} from './pew-tablet.mjs';
import {museum,windowAt} from './strips-route.mjs';
import {visit} from './shoulder-route.mjs';
import {back,lookBack,centre,arc,radius} from './sluice-input.mjs';

const eq=assert.deepStrictEqual;
const close=(x,y)=>assert(Math.abs(x-y)<1e-7,x+' vs '+y);
const round=x=>+x.toFixed(6);
const clean=o=>JSON.parse(JSON.stringify(o));
const prefixes={
  left:'39a7a57a84fca87b9059ff8ca296ada22ad2748a2516cd62871088ab811f4df2',
  right:'a44febf180b3a5e306a22a2e570ae710497e872b99e3fccb6a9193f6f7b1c7bc'
};
const bends={run:[516,0,7,17805,17910],late:[407,180,2,17925,17940],
  brake:[392,2676,166,17970,20505],sneak:[0,4620,192,19155,22065]};
// Pace, hunt, caught, first successful squeeze, repair rule count.
const cases={
  run:['run',17760,17910,null,null],
  late:['late',17760,17940,null,null],
  brake:['brake',20430,20505,null,null],
  look:['brake',20430,20505,null,null],
  sneak:['sneak',22425,null,22094,22440],
  inside:['sneak',22425,null,22094,22440],
  miss:['sneak',null,null,null,null],
  retake:['sneak',22425,null,22103,22455]
};
export const routes=Object.keys(cases);
const drive=(hand,key)=>key==='look'?lookBack(hand):back(hand,{pace:cases[key][0],
  miss:['miss','inside','retake'].includes(key),inside:key==='inside',retake:key==='retake'});
const doors=['D17','D12','D2'].map(code=>map.doors.find(d=>d.code===code));
eq(doors.map(d=>[d.wall,d.a,d.b]),[['h','paintings','antiq'],['h','antiq','corridor'],['h','corridor','storage']]);
const series=(first,n,step=1)=>Array.from({length:n},(_,i)=>first+i*step);

// Prove the two pairs differ from the miss only at the single
// sample claimed. The hand swap happens later, in the input reader.
function compareTapes(hand){
  const a=drive(hand,'miss'),proof={miss:a.commands};
  for(const key of ['inside','retake']){
    const b=drive(hand,key),m=b.marks,when=key==='inside'?m.take:m.contact-1;
    const i=b.prefix.rows+when-m.start-1,r=b.rows[i],s=a.rows[i];
    eq(b.rows.slice(2,i+1).reduce((v,t)=>v+t.n,0),when);
    eq([r.n,s.n],[1,1]);proof[key]=b.commands;
    assert(b.commands!==a.commands);
    if(key==='inside'){
      close(Math.hypot(...r.left.pos.map((x,j)=>x-s.left.pos[j])),.002);
      r.left.pos=s.left.pos;
    }else{
      eq([r.left.buttons[1],s.left.buttons[1]],[0,1]);r.left.buttons[1]=1;
    }
    eq(hash(b.rows),a.commands);
  }
  return proof;
}

function checkTablet(t,m,caught,done){
  const fault='Broken: Burst pipe (Storage)',clear='Nothing broken right now.';
  eq([t.reads.length,t.visible.length,t.pages.length],caught?[200,216,10]:[261,293,12]);
  eq(t.reads[199],[17129,'hidden',19,8,'2:22 AM',['2:22 AM    Camera 8 of 9: Storage',fault],
    'Broken: A pipe bursts (Storage)']);
  if(caught)return null;
  eq([m.raise,m.lower,m.end],[22523,22584,22609]);
  eq(t.visible.slice(216),series(m.raise,77));
  const last=t.pages.slice(10);
  eq(last.map(a=>a.slice(0,3)),[[22523,12,8],[22561,13,8]]);
  for(const [i,x] of t.reads.slice(200).entries()){
    const k=m.raise+i,clock=k<22561?'3:07 AM':'3:08 AM';
    const lines=[clock+'    Camera 8 of 9: Storage',done?clear:fault];
    eq(x,[k,'free',-1,8,clock,lines,done?clear:'Broken: A pipe bursts (Storage)']);
    eq(last[+(k>=22561)][3],lines);
  }
  for(const page of last)eq(page[5],done?[]:[{code:'J4',words:'Burst pipe (Storage)',row:2}]);
  return {pages:last.map(a=>[a[0],...a[3]]),reads:t.reads.length-200,tablet:hash(t)};
}

export async function trace(pool,hand,key,show){
  assert(routes.includes(key));
  const [pace,hunt,caught,take,fixed]=cases[key],p=drive(hand,key),m=p.marks;
  eq([p.prefix.commands,p.prefix.rows,p.prefix.last],[prefixes[hand],4426,17215]);
  eq([m.reach,m.press,m.under,m.push,m.release,m.free],[17239,17240,17252,17253,17254,17311]);
  if(!caught)eq([m.standValve,m.take,m.contact,m.half,m.turned],[22057,22094,22103,22283,22463]);
  const {tablet,log,record}=panel(),side=hand==='left'?-1:1;
  const path=[],actor=[],gaze=[],after=[],push=[],cross=[],valve=[],counts={run:0,sneak:0};
  let max=0,at=null,prior=null,final,green=null;
  function step(q){
    log(q);
    const {b,session:s}=q,k=b.steps;if(k<m.free)return;
    eq([b.phase,b.torch,b.holding],['free',false,-1]);
    const l=p.legs.find(v=>k>=v.start&&k<=v.end);
    eq(b.pace,l?.speed??'still');
    if(l){
      counts[l.speed]++;
      const a=(k-l.start+1)/(l.end-l.start+1),x=l.x+(l.u-l.x)*a,z=l.z+(l.v-l.z)*a;
      const delta=Math.hypot(x-b.x,z-b.z);
      if(delta>max){max=delta;at=k;}
      if(key==='look'&&k>p.start){
        const u=p.samples[k-p.start-1];eq(k,u.k);close(u.x,b.x);close(u.z,b.z);
        close(b.yaw,u.angle);close(b.pitch,u.pitch);
        if(k>m.crates)assert(delta<1e-7);
        else assert(delta<.002);
      }else assert(delta<1e-7);
    }
    if(prior){
      close(Math.hypot(b.x-prior[0],b.z-prior[1]),l?rules.player[l.speed]/hz:0);
      for(const d of doors)if(prior[1]>d.y&&b.z<=d.y&&Math.abs(b.x-d.x)<d.w/2)
        cross.push([k,d.code,round(b.x),round(b.z)]);
    }
    prior=[b.x,b.z];
    const a=s.creature(2,0);
    actor.push([k,a.x,a.z,a.mode,s.night.C[2].heardAt]);
    path.push([k,b.x,b.z,b.pace]);gaze.push([b.yaw,b.pitch]);
    if(k>m.crates)after.push([k,round(b.x),round(b.z),a.x,a.z,a.mode]);
  }
  function see(q){
    const {b,session:s,way,fix,things,row}=q,k=b.steps;if(k<m.start)return;
    if(k===m.start){
      eq(s.night.jobTimes,jobsAt);
      const v=windowAt(q);
      eq([b.phase,b.hidden,b.cam,b.tablet,tablet.group.visible,v.fixed,v.worked,v.signal.set],
        ['hidden',19,7,false,false,99,3,'#30d060']);
    }
    if([m.reach,m.press,m.under,m.push,m.release].includes(k)){
      const w=way.state(),c=w.cur,mm=k<=m.press?0:k===m.under?149:151;
      eq([b.phase,c.code,c.mode,c.held,c.spent,w.pulses],
        ['hidden','H20','out',k>=m.press&&k<=m.push,k===m.push,k<m.push?3:4]);
      assert(b.prompt.startsWith(side<0?'Left grip':'Right grip'));
      close(b.hand[0],58.85-mm/1000);close(b.hand[1],1.32);close(b.hand[2],32.2-side*.15);
      if(k<m.release)close(c.d,Math.min(mm/1000,.15));
      close(w.inner[0],58.85-c.d);
      push.push([k,mm,round(c.d*1000),w.pulses]);
    }
    if(k>=m.standValve){
      close(b.x,centre[0]);close(b.z,.9);
      const f=fix.state().pieces.J4,g=f.left,t=things.tellLight().tells.find(x=>x.code==='J4');
      const j=s.night.jobs.find(v=>v.code==='J4'),done=!!fixed&&k>fixed,on=!!take&&k>=take&&!done;
      const wheel=pool.api.propBody(f.body);
      eq([f.kind,f.real,f.adopted,f.drawn,f.body,f.centre,f.axis,f.sweep],
        ['wheel',true,true,false,'valve_wheel@J4',centre,[0,0,1],arc]);
      assert(wheel.parent===pool.props.group);close(f.r,radius);
      close(wheel.rotation.z,-f.angle*Math.PI/180);
      eq([f.broken,g.held,f.use,g.takes,g.lets,f.right.takes,j.fixedAt],
        [!done,on,on,+(!!take&&k>=take),+done,0,done?fixed/hz:-1]);
      if(k===m.take)close(g.far,key==='inside'?.099:p.miss?.101:0);
      if(k>=m.contact&&k<=m.turned){
        const theta=(90*side+arc*(k-m.contact)/(m.turned-m.contact))*Math.PI/180;
        close(b.hand[0],centre[0]+radius*Math.sin(theta));close(b.hand[1],centre[1]+radius*Math.cos(theta));
        close(b.hand[2],centre[2]);eq(row[hand].buttons[1],1);
      }
      if(k===m.half)close(g.travel,take?60:0);
      if(!take){close(f.angle,-arc);eq(j.prog,0);}
      if(done){green??=k;eq([t.set,j.prog,f.fixedSeen.step],['#30d060',6,fixed+1]);close(f.angle,0);}
      else assert(['#ff2a1a','#400000'].includes(t.set));
      if([m.take,m.contact,m.half,fixed,fixed+1,m.turned,m.raise].includes(k))
        valve.push([k,round(g.far*1000),g.held,round(f.angle),j.prog,t.set]);
    }
    final=[k,b.phase,b.tablet,tablet.group.visible,s.night.jobs.map(j=>[j.code,j.prog,j.fixedAt])];
    show?.(q,p,key);
  }
  const r=await visit(pool,p,hand,see,step,{second,tablet});
  eq([r.seed,r.grabs,r.throws.map(t=>t.step),r.landings.map(t=>t[0])],[1,[1021],[3580],[3614]]);
  eq(r.changes,[[4216,'entering'],[4291,'hidden'],[4591,'exiting'],[4636,'free'],
    [6931,'entering'],[7006,'hidden'],[17266,'exiting'],[17311,'free']]);
  eq(r.steps,caught?caught+1:m.end);eq(path.length,r.steps-m.free+1);eq(push.length,5);
  eq(r.uses.filter(k=>k>=m.start),[m.push,...(take?series(take,fixed-take+1):[])]);
  const beats=r.beats.filter(b=>b.step>=m.start);
  const get=fn=>beats.flatMap(b=>b.sounds.filter(fn).map(()=>b.step));
  const wet=get(s=>s.what==='steps'&&s.wet),work=get(s=>s.what==='fixing'&&s.loud&&s.job==='J4');
  eq([counts.run,counts.sneak,wet.length,wet[0],wet.at(-1)],bends[pace]);
  eq(work,fixed?series(fixed-23*per,24,per):[]);
  eq(cross.map(a=>a[1]),doors.slice(0,['run','late'].includes(pace)?2:3).map(d=>d.code));
  const events=beats.flatMap(b=>b.told.filter(t=>t.type!=='aware').map(t=>[b.step,t.type,t.who??t.job??null]));
  eq(events,[[17310,'unhide',null],...(hunt?[[hunt,'hunt','listener']]:[]),
    ...(caught?[[caught,'caught','listener']]:fixed?[[fixed,'fixed','J4']]:[])]);
  eq(final,[r.steps,'free',false,false,[['J8',3,99],['J4',fixed?6:0,fixed?fixed/hz:-1]]]);
  eq(green,fixed?fixed+1:null);
  if(caught){
    eq([r.result.reason,r.result.caughtBy,r.result.endT],['caught','listener',caught/hz]);
    // The result lists ALL jobs that broke, not just completed ones.
    eq([r.result.jobs,r.result.jobsFixed,r.result.faultsAtEnd],[['J8','J4'],1,['J4']]);
    eq(beats.at(-1).sounds.slice(-2).map(s=>s.what),['scream','catch hit']);
  }else eq(r.result,null);
  const board=checkTablet(record(),m,caught,!!fixed);
  return clean({hand,key,steps:r.steps,frames:r.frames,push,counts,cross,wet:[wet.length,wet[0],wet.at(-1)],
    work:[work.length,work[0],work.at(-1)],events,caught,take,fixed,green,valve,board,
    driftMM:round(max*1000),at:max>1e-7?at:null,after:hash(after),path:hash(path),actor:hash(actor),gaze:hash(gaze),
    input:p.commands,pad:r.inputs,plain:p.normal,body:r.body,rules:r.rules,display:r.display,final:r.final});
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [which='both',name='all',...extra]=process.argv.slice(2);eq(extra,[]);
  const pool=await museum({storage:true}),answers=[];
  eq(pool.assets.length,22);
  for(const hand of which==='both'?['left','right']:[which]){
    const proofs=compareTapes(hand),run={};
    for(const key of name==='all'?routes:[name]){
      const v=run[key]=await trace(pool,hand,key);
      if(proofs[key])eq(v.input,proofs[key]);
      console.log('Route',hand,key,hash(v),JSON.stringify(v));answers.push(v);
    }
    if(name==='all'){
      eq(run.look.plain,run.brake.input);assert(run.look.gaze!==run.brake.gaze);
      for(const k of ['after','actor','cross','events','counts','wet'])eq(run.look[k],run.brake[k]);
      for(const key of ['miss','inside','retake'])eq(run[key].path,run.sneak.path);
      eq(run.sneak.board,run.inside.board);eq(run.sneak.board,run.retake.board);
      assert(run.sneak.board.tablet!==run.miss.board.tablet);
    }
  }
  if(which==='both')for(const x of answers.filter(v=>v.hand==='left')){
    const y=answers.find(v=>v.hand==='right'&&v.key===x.key);
    for(const k of ['steps','frames','push','counts','cross','events','wet','work','take','fixed','green',
      'board','actor','after','path','gaze','rules'])eq(x[k],y[k],x.key+' '+k);
    assert(x.pad!==y.pad);
  }
  console.log('Routes',hash(answers),'assets',hash(pool.assets));
}
