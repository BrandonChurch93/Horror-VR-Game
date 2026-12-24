// R672. Reconstruct the two moving eye buffers independently of the
// route and first pixel reader. Compare hardware and software CONTROL
// traces, never RGB across renderers. All image comparisons are T4/T4.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {evidence} from './shrine-guards.mjs';
import {count} from './lattice-guards.mjs';
import {bearings} from './fuse-guards.mjs';
const eq=assert.deepStrictEqual,n=640,rev='33f1b91360ae041a4860302f910ad46532788985';
const modes=['probe','sprint','wait','check','lit','miss'];
const hash=a=>createHash('sha256').update(JSON.stringify(a)).digest('hex');
// Submillimetre residuals can round to either sign of zero.
const round=x=>Math.round(x*1000)+0;
const end={wait:7366,check:7366,lit:7366,miss:7381};
const trace=v=>v.log.filter(r=>r.game.steps>0&&!r.catch?.steps);

// V8's trigonometric calculations can differ in the final bits across
// hosts. Compare the complete shape, all discrete states and all raw
// inputs exactly. Allow only sub-picounit absolute drift in the derived
// numeric observations, retaining the maximum rather than rounding.
function compare(a,b,where,err){
  if(a===b)return;
  if(typeof a==='number'&&typeof b==='number'){
    const delta=Math.abs(a-b);
    assert(delta<=2**-40,where+': '+a+' vs '+b);
    err.peak=Math.max(err.peak,delta);err.differences++;
    return;
  }
  if(!a||!b||typeof a!=='object'||typeof b!=='object')return eq(a,b,where);
  eq(Array.isArray(a),Array.isArray(b),where);
  eq(Object.keys(a),Object.keys(b),where);
  for(const key of Object.keys(a))compare(a[key],b[key],where+'.'+key,err);
}
function real(v){
  const m=v.mode,rows=trace(v),log=rows.filter(r=>r.game.steps>7043);
  const soft=JSON.parse(gunzipSync(readFileSync('out/work/chiller519-control/'+m+'-visit.json.gz')));
  assert(soft.card.includes('SwiftShader'));eq([soft.summary,soft.first],[v.summary,v.first]);
  const take=r=>[r.game.steps,r.t,r.controls,r.head,r.hand,r.cur,r.intent,r.game,r.player,r.actors,r.alerts];
  // The software session can already be drawing the title before
  // capture starts. Do not subtract any time from a live night.
  const relative=u=>trace(u).map(r=>[r.i,r.game.steps,r.t,r.clock-u.log[0].clock,r.controls]);
  const hit=u=>u.interruption&&{...u.interruption,clock:u.interruption.clock-u.log[0].clock};
  for(const u of [v,soft])eq([u.log[0].phase,u.log[0].game.steps],['title',0]);
  eq(soft.commands,v.commands);eq(hash(relative(soft)),hash(relative(v)),m+' controller clock');
  const err={peak:0,differences:0};
  compare(trace(soft).map(take),rows.map(take),m+'.motion',err);
  compare(soft.beats,v.beats,m+'.rules',err);
  compare(hit(soft),hit(v),m+'.catch',err);
  console.log('Playback',m,soft.log[0].clock,v.log[0].clock,err.differences,err.peak);
  const press=(side,button)=>log.filter(r=>r.controls[side].buttons[button]).map(r=>r.game.steps);
  const tablet=['check','lit','miss'].includes(m),grip=m!=='miss';
  const early=m==='sprint',first=early?7268:7345;
  eq(press('right',0),m==='lit'?[]:[7074]);
  eq(press('left',3),m==='sprint'?[7044]:[7121]);
  eq(press('left',4),tablet?[7089,7120]:[]);
  eq(press('left',1),grip?Array.from({length:12},(_,i)=>first+i):[]);
  const restore=rows.find(r=>r.alerts[0]?.fixedAt===116.75),a=rows.find(r=>r.game.steps===7043);
  eq([restore.game.steps,a.lever.held,a.lever.takes,a.lever.lets,a.alerts[0].worked],[7006,false,1,1,3]);
  const attempts=v.beats.filter(b=>b.input.hide>=0).map(b=>[b.step,b.input.hide]);
  eq(attempts,[[4440,19],...grip?[[early?7290:7365,6]]:[]]);
  const states=[];
  for(const r of log){
    if(states.at(-1)?.[1]!==r.game.phase)states.push([r.game.steps,r.game.phase,r.player.hidden]);
    if(r.game.steps<first||r.game.steps>first+11)continue;
    const j=r.game.steps-first,mm=[0,20,40,60,80,100,120,140,160,180,199,201][j];
    eq([r.cur.code,r.cur.held,r.cur.spent,r.intent.use,r.pulses],
      ['H7',grip,grip&&j===11,grip&&j===11,grip&&j===11?3:2]);
    eq([round(53.78-r.hand[0]),round(53.78-r.cur.handle[0])],[mm,grip?Math.min(mm,200):0]);
  }
  // These are packet endpoints. The first hand withdrawal on a
  // delayed start spans five steps, not the sprint's one-step click.
  eq(states,[[m==='sprint'?7044:7048,'free',null],...grip?[[early?7291:7366,'entering',null]]:[],...end[m]?[]:[[7366,'hidden','H7']]]);
  const w=v.beats.at(-1).witness;
  const last=v.log.at(-1);
  if(end[m]){
    const hit=v.interruption;
    eq([hit.step,hit.t,hit.result.caughtBy,hit.result.jobsFixed,hit.result.hides,last.catch.steps,
        last.caught.black,w.mode],[end[m],(end[m]-1)/60,'lamp',1,1,85,true,'chase']);
  }else eq([last.phase,w.t,w.mode,w.knows,last.player.hidden],['night',132.5,'patrol',-1,'H7']);
  return [m,rows.length,v.beats.length,hash(rows.map(take)),hash(v.beats),states,w.t,w.mode,w.direct,w.dist];
}

// Count what differs in each eye with the instruction absent, not
// just the white lettering. No inference of which individual mesh
// changed: glove and hiding-place edge can move together.
function changed(a,b){
  return [0,1].map(e=>{
    let total=0,strong=0;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=3*((2*y+e)*n+x),j=a[i]-b[i],k=a[i+1]-b[i+1],l=a[i+2]-b[i+2];
      total+=+(j!==0||k!==0||l!==0);
      strong+=+(Math.abs(j+k+l)>9);
    }
    return [total,strong];
  });
}

export async function check(){
  sharp.cache(false);sharp.concurrency(1);
  const {visit,decode,book,finish}=evidence(519,'chiller',rev,modes);
  const seen=[],control=[],cuts=[],sight=[],held=new Map(),grip=[],visits={};
  let frames=0;
  for(const [i,mode] of modes.entries()){
    const v=visits[mode]=visit(i);
    eq([v.first.seed,v.first.night],[12,1]);
    if(i)control.push(real(v));
    for(const s of v.shots){
      const q=book.views[seen.length],r=v.log[s.index],k=s.step,id=[mode,k,s.age??0];
      eq([q.m,q.k,q.age,q.t,q.phase,q.live,q.cover,q.room,q.root,q.mode,q.actor],
        [...id,r.t,r.phase,s.frames[0].rgb,r.game.phase,r.player.room,s.source.root,r.actors[1].mode,r.actors[1]]);
      const images=await decode(mode,s);frames+=images.size;
      for(const same of ['held','again'])assert(images.get(same).equals(images.get('live')));
      const row=[id,...[0,1].map(e=>count(images,e,s,q,false))];
      seen.push(row);
      const bears=bearings(s,row);
      if(row.slice(1).every(x=>!x[5]))cuts.push(id);
      if(!i)continue;
      if(q.pace==='run'||q.cover!=='free'||q.phase==='caught'||k>=7344)
        sight.push([id,...bears]);
      if(!['check','miss'].includes(mode)||![7355,7356].includes(k))continue;
      const bare=images.get('bare');assert(bare);
      if(mode==='check')held.set(k,{bare,s,r});
      else{
        const a=held.get(k);
        eq([r.hand,r.grasp,r.actors,r.head,r.t,r.prompt,s.draw.eyes,s.source],
          [a.r.hand,a.r.grasp,a.r.actors,a.r.head,a.r.t,a.r.prompt,a.s.draw.eyes,a.s.source]);
        const difference=changed(a.bare,bare);
        grip.push([k,round(a.r.cur.d),round(r.cur.d),...difference]);
      }
    }
  }
  eq([seen.length,book.views.length,grip.length],[74,74,2]);
  const files=finish(frames);
  const {wait,check,lit,miss,sprint}=visits,exposed=[];
  for(const [i,b] of wait.beats.entries()){
    const c=check.beats[i];
    eq(b.witness.guard,c.witness.guard);
    if(b.witness.sees!==c.witness.sees)exposed.push([b.witness.t,b.witness.sees,c.witness.sees]);
  }
  eq(exposed,[]);
  eq(wait.beats.map(b=>b.witness),check.beats.map(b=>b.witness));
  const when=(v,t)=>v.beats.find(b=>b.witness.t===t);
  for(const t of [118.25,118.5]){
    eq([when(wait,t).input.tablet,when(check,t).input.tablet],[false,true]);
    eq(when(wait,t).witness.sees,true);
  }
  // Compare detection with the torch on, then distinguish memory
  // from physical line of sight when the guard rounds the chiller.
  for(const t of [120,120.25,120.5]){
    const a=when(check,t),b=when(lit,t);
    eq([a.input.flash,b.input.flash,a.witness.sees,b.witness.sees],[false,true,false,true]);
    eq(a.witness.guard,b.witness.guard);
  }
  for(const [t,expected] of [[118,'goto'],[119.5,'search'],[129.5,'patrol']]){
    const a=when(sprint,t).witness;
    eq([a.mode,a.sees,a.knows],[expected,false,-1]);
  }
  // Compare the actual post-lift controller stream. Each branch can
  // differ in one named button only, never a hand pose or stick.
  const tracked=trace(check);
  for(const [v,hand,index] of [[wait,'left',4],[lit,'right',0],[miss,'left',1]]){
    const rows=trace(v);
    // Do not compare post-contact poses to an ended run.
    eq(rows.at(-1).game.steps,end[v.mode]);
    assert(rows.length>=tracked.length);
    for(const [i,r] of rows.slice(0,tracked.length).entries()){
      const a=structuredClone(r.controls),c=tracked[i].controls;
      a[hand].buttons[index]=c[hand].buttons[index];
      eq(a,c,v.mode+' packet '+r.i);
    }
  }
  const course=(v,k)=>trace(v).filter(r=>r.game.steps>k).map(r=>
    [r.controls.n,r.controls.left.axes,r.controls.right.axes,r.game.x,r.game.z,r.game.yaw,r.game.pace]);
  const later=course(check,7120),run=course(sprint,7043).slice(0,later.length);
  eq(run.length,later.length);
  const length=rows=>rows.reduce((n,a)=>n+a[0],0);
  eq([length(run),length(later)],[7289-7043,7366-7120]);
  const error=[0,0,0];
  for(const [i,a] of run.entries()){
    const b=later[i];
    eq([a.slice(0,3),a[6]],[b.slice(0,3),b[6]]);
    // At the closing packet the later grip has begun the slide.
    // Compare the still-free miss instead, then check actual entry
    // against the earlier route's first entering pose independently.
    const peer=i===run.length-1?course(miss,7120)[i]:b;
    for(const j of [0,1,2])error[j]=Math.max(error[j],Math.abs(a[3+j]-peer[3+j]));
  }
  const slide=v=>trace(v).filter(r=>r.game.steps>7043).find(r=>r.game.phase==='entering').game;
  const a=slide(sprint),b=slide(check);
  eq([a.steps,b.steps],[7291,7366]);
  assert(Math.hypot(a.x-b.x,a.z-b.z)<1e-7);
  for(const v of [sprint,wait,check,lit]){
    const g=slide(v),from=trace(v).filter(r=>r.game.steps<g.steps).at(-1).game;
    const h=JSON.parse(readFileSync('data/map.json')).hides[6];
    const time=JSON.parse(readFileSync('config/rules.json')).player.hideEnter;
    eq([from.phase,h.code],['free','H7']);
    assert(Math.abs(Math.hypot(g.x-from.x,g.z-from.z)*60*time-Math.hypot(h.x-from.x,h.y-from.z))<1e-10);
  }
  assert(error[0]<1e-7&&error[1]<1e-7&&error[2]<1e-5);
  console.log('Run drift, metres X/Z and degrees',error);
  console.log('Bearings',JSON.stringify(sight));
  console.log('Outcomes',JSON.stringify({control,cuts,grip,exposed,run:run.length}));
  console.log('Independent eyes',seen.length,frames,files,hash({seen,control,cuts,grip,exposed,run,sight}));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await check();
