// R568. Run from the precise original or replacement game root.
// node PATH/tree-xr-gap-verify.mjs original|trial CENTER VISIT REV
// The script can live outside an isolated checkout. Never import the
// original input reader to "confirm" the proposed game's response.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,sha,dt,hz,per,rules} from './listener-walk.mjs';
import {candidate,load} from './tree-xr-gap-live.mjs';
import {load as retained,cue} from './tree-xr-cue-live.mjs';
import {checkNight} from './tree-xr-gap-check.mjs';
import {beam} from './tree-xr-dawn-trace.mjs';
import {shift} from './tree-xr-device.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {network} from './tree-xr-valve-live.mjs';

const eq=assert.deepEqual,r=x=>+x.toFixed(6);
const last=rules.night*hz-per+1;
const anchor='90e4c1460fa01c6adea9d3fa7d349db2cbeffcc18a5e844ac114c1522c6c90af';
const json=q=>JSON.parse(JSON.stringify(q));
eq([dt,hz,per,last],[.25,60,15,43186]);
const pose=shift('left');
const chosen=[962,963,964,979,980,981,994,995,996,997,1004,1016,1109,1119];

// Compare every field not affected by the left controller or the repair.
// The clock starts when the XR device reaches the title, not at a fixed
// wall time. Allow different photo schedules, proved separately.
function stable(x,i,start){
  const {clock,label,count,tracking,draws,...u}=x;
  if([963,980,996].includes(i)){
    for(const k of ['controls','raw','hand','drawn','grasp'])delete u[k];
    u.intent={...u.intent,hand:null};
    const {inRig,lowest,...fit}=u.fit;
    u.fit={...fit,rightRig:inRig.right,rightLow:lowest.right};
  }
  if(i===997)delete u.swing; // release was one packet later
  if(i>=963){
    u.alerts=u.alerts.map(q=>q.code==='J11'?{...q,worked:0,fixedAt:-1}:q);
    u.player={...u.player,fixing:null};u.game={...u.game,prompt:null};
    // On these two ticks the uninterrupted control finishes between the
    // two interrupted runs. Only a still-broken recorder can own focus.
    if(i===994||i===995){
      eq(x.game.focus,x.alerts[2].fixedAt<0?{kind:'job',i:10}:null,'release at '+i);
      u.game.focus=null;
    }
    u.intent={...u.intent,use:null};
    delete u.recorder;
    u.buttons=u.buttons.filter(q=>q.code!=='J11');
    u.signals=u.signals.filter(q=>q.code!=='J11');
    delete u.out;
    if(i<=996)for(const k of ['lines','prompt','board','inside'])delete u[k];
  }
  return {instant:clock-start,...u};
}
function checkedPad(x,expected,i){
  const id='controls '+i,gap=i===963||i===980,reads=1+Math.max(0,i-1109);
  const {loss,...literal}=expected;
  eq(loss,gap?{side:'left',kind:'grip'}:undefined,id);
  eq(x.tracking,{gap,grip:reads,ray:reads,masked:Number(gap)},id);
  eq(x.controls,json(literal),id);
  const left=literal.left;
  eq(left.rot,[0,0,0,1]);
  eq(x.raw,gap?left.pos:left.pos.map((v,k)=>Math.fround(v+pose[k])),id+' grip');
  eq([x.pads,x.present,x.source,x.seen,x.views,x.tier,x.light,x.wish.hands],
    [['left','right'],true,'VR sticks and hands','visible',2,'quest','right',2],id);
}
function repair(x,f,at){
  const id='Restart '+f.i,q=x.recorder,j=x.alerts[2],b=q.buttons[0];
  eq([x.game.steps,x.t,x.game.tablet,r(x.game.yaw),x.game.torch,x.actors[0].lit],
    [f.k,f.t,f.table,f.angle,f.torch,f.lit],id+' pose');
  eq([q.pressed,q.use,q.broken,q.real,q.drawn,q.parts.length,q.parts[0],b.body],
    [f.pressed,f.use,f.broken,true,false,1,b,'recorder_restart@J11'],id+' press');
  eq([r(b.fromRest??0),r(b.value),x.grasp.tip.map(r),x.buttons.at(-1).value],
    [f.depth,f.value,f.tip,b.value],id+' geometry');
  eq([x.signals.find(t=>t.code==='J11').set,x.intent.use,x.player.fixing,!!x.out],
    [f.lamp,f.use,f.use?'J11':null,f.blind],id+' effect');
  eq([j.code,j.fixedAt,j.worked,j.secs,q.share],['J11',f.broken?-1:at,f.worked,8,f.worked/8],id+' work');
  if(f.i<=996){
    eq(x.game.focus,f.broken?{kind:'job',i:10}:null,id+' focus');
    const prompt=f.broken?'Hold the recorder button until the timer ends ('+(8-f.worked).toFixed(1)+' s)':null;
    eq([x.prompt,x.game.prompt,x.lines],[prompt,prompt??'',prompt?[prompt]:[]],id+' readout');
    if(prompt)eq(x.inside.map(e=>e.whole&&e.ahead),[true,true],id+' edge');
    else eq([x.inside,x.board],[null,null],id);
  }
}
function camera(x){
  eq([x.i,x.t,x.game.steps,x.game.tablet,x.onGlove,x.feed.drawn,x.out,x.prompt],
    [1004,626.25,37590,true,true,6,false,null],'restored');
  const q=x.tabletWords;
  eq([q.camera,q.name,q.sheet,q.noPicture,q.jobs],[1,'Lobby','Nothing broken right now.',null,[]],'restored feed');
  eq(x.boardState.eyes.map(e=>e.front&&e.worst>0&&e.worst<1),[true,true]);
}
function packetRun(v,p,old,ref,fixed){
  const {log,shots}=v,{rows,payload:{photos,allow,tail,age}}=p;
  eq([log.length,rows.length,tail.length,age],[1120,1110,10,15]);
  for(const k of ['device','version','card','iwer','query','eye','before','first'])eq(v[k],old[k],k);
  const start=log[2].clock,base=old.log[2].clock;
  let step=-hz,shown=0,skipped=0,offscreen=0,drawn=0;
  const list=[];
  for(const [i,x] of log.entries()){
    const ext=i>=rows.length?tail[i-rows.length]:null;
    const a=ext?{...rows.at(-1),n:last+ext[0]-step}:rows[i];
    const label=ext?ext[1]:(photos[i]??''),skip=!ext&&!allow.includes(i);
    checkedPad(x,a,i);step+=a.n;
    if(!ext)eq(p.timeline[i].k,Math.max(0,step),'clock '+i);
    eq([x.i,x.label,x.count,x.clock,x.game.steps],[ext?null:i,label,log[0].count+i,start+step,
      Math.min(last,Math.max(0,step))],'XR '+i);
    eq(stable(x,i,start),stable(old.log[i],i,base),'path '+i);
    const d=x.draws;
    eq([d.omit,d.canvas>0,d.skipped>0],[skip,!skip,skip],'draw '+i);
    shown+=d.canvas;skipped+=d.skipped;offscreen+=d.other;drawn+=Number(!skip);
    if(label){assert(!skip);list.push([i,label,x.clock,x.game.steps,1]);}
    if(i>=962&&i<rows.length)repair(x,ref.frames[i-962],fixed);
    if(i>1109)eq(x.alerts,log[1109].alerts);
  }
  eq(shots.map(s=>[s.index,s.label,s.clock,s.step,s.frames.length]),list);
  eq(list.map(s=>s[0]),chosen);
  eq([step-last,log[1109].phase,log.at(-1).phase,v.interruption.i,v.interruption.step],
    [450,'dawn','title',1109,last]);
  eq(v.interruption.result,v.final.result);
  eq(v.final,{...old.final,faults:log[1109].alerts});
  eq([v.final.result.win,v.final.result.jobsFixed,v.final.result.hides,v.final.result.bumps],[true,3,1,0]);
  eq(log.at(-1).reports,old.log.at(-1).reports);assert(log.at(-1).title[1].includes('all 3 faults fixed'));
  camera(log[1004]);
  return {drawn,shown,skipped,offscreen,steps:last,samples:list.length,controls:hash(log.map(q=>q.controls)),
    raw:hash(log.map(q=>q.raw)),path:hash(log.map((q,i)=>stable(q,i,start))),marks:chosen.map(i=>{
      const a=log[i];return [i,a.t,a.tracking.masked,a.recorder.pressed,a.alerts[2].worked,a.out,a.prompt];})};
}

// Verify each callback against both a second run of the real rules from
// controller inputs and the uninterrupted browser night. Keep the float
// bounds of R564; JSON equality for all effects, actions and sound cues.
function callback(x,o,q,p,index,i){
  const id='rules '+i;
  const aim=i?beam(q.input,p.rows[index].right.rot):{};
  const input={...q.input,...aim};let err=0;
  for(const k of ['fx','fy','fup','x','y']){
    if(Object.is(x.input[k],input[k]))continue;
    const d=Math.abs(input[k]-x.input[k]);
    assert(d<=((k==='x'||k==='y')?2**-46:3e-11),id+' '+k);
    err=Math.max(err,d);input[k]=x.input[k];
  }
  const expected={...o,events:json(q.events),sounds:json(q.sounds),input:json(input)};
  const s=x.security;
  eq([x.step,x.witness.t,s.t,s.lit,!!s.blind],[per*i,dt*i,q.t,q.lit,!!q.out],id+' clock and light');
  eq(s.at.map(r),q.loc.map(r),id+' Statue');
  expected.security={...o.security,blind:!!q.out};
  if(q.t>=533.25){
    expected.jobs=[...o.jobs.slice(0,2),['J11',q.done]];
    expected.progress=[...o.progress.slice(0,2),['J11',q.work]];
  }
  eq(x,expected,id);
  return err;
}
function rulesRun(v,p,old,ref){
  eq([v.beats.length,ref.beats.length,old.beats.length],[2880,2880,2880]);
  let index=3,worst=0;
  for(const [i,x] of v.beats.entries()){
    while(p.timeline[index].k<x.step)index++;
    worst=Math.max(worst,callback(x,old.beats[i],ref.beats[i],p,index,i));
  }
  const paid=v.beats.filter(b=>b.input.fix===2).map(b=>b.security.t);
  const lit=v.beats.filter(b=>b.security.t>=609.25&&b.security.lit);
  eq([paid.length,lit.length,new Set(lit.map(b=>b.security.at.join())).size],[32,443,1]);
  return {beats:v.beats.length,paid,lit:lit.length,worst,digest:hash(v.beats)};
}
function frame(f,x){
  eq([f.mask,f.refresh,f.glError,f.frame,f.draws,f.rig,f.head,f.torch,f.veil,f.hide,f.catch,f.edge,f.words,f.feed],
    [false,false,0,x.count,x.draws,x.rig,x.head,x.torch,x.veil,x.hide,x.catch,x.edge,x.lines,x.feed],x.label);
  eq(f.gl.map(g=>g.eye),['left','right']);
  assert(f.gl.every(g=>g.mean>0&&g.lit>0)&&!x.draws.omit&&x.draws.canvas>0&&!x.draws.skipped);
}
async function pictures(v,dir){
  const files=new Set(['visit.json.gz','observations.json.gz']),rgb={};
  const get=name=>{
    const file=join(dir,name);eq(realpathSync(file),resolve(file));assert(!files.has(name));files.add(name);
    return read(file);
  };
  for(const shot of v.shots){
    const x=v.log[shot.index];frame(shot.frames[0],x);
    const [data]=await unpack(shot,get,v.eye);
    rgb[shot.label]=sha(data);
  }
  eq(readdirSync(dir).sort(),[...files].sort());return rgb;
}
function faults(v,p,old,ref,at){
  const names=[],row=i=>structuredClone(v.log[i]);
  const reject=(name,test)=>{assert.throws(test,assert.AssertionError,name);names.push(name);};
  for(const [name,k,val] of [['false grip','masked',0],['no ray','ray',0],['extra read','grip',2]]){
    const q=row(963);q.tracking[k]=val;reject(name,()=>checkedPad(q,p.rows[963],963));
  }
  const moved=row(963);moved.raw=row(962).raw;
  reject('different pose',()=>checkedPad(moved,p.rows[963],963));
  for(const [name,i,mutate] of [
    ['early press',963,q=>q.alerts[2].worked+=.25],['lost history',980,q=>q.alerts[2].worked=0],
    ['resume missed',981,q=>q.recorder.pressed=-1],['signal ahead',980,q=>q.signals.at(-1).set='#30d060'],
    ['wrong timer',979,q=>q.prompt='8 s'],['blank feed',1004,q=>q.out=true],
    ['wrong focus',995,q=>q.game.focus=q.game.focus?null:{kind:'job',i:10}]]){
    const q=row(i);mutate(q);reject(name,()=>repair(q,ref.frames[i-962],at));
  }
  const dead=row(1004);dead.tabletWords.noPicture='Off';reject('no picture',()=>camera(dead));
  const f=structuredClone(v.shots[1].frames[0]);f.glError=1280;reject('GL',()=>frame(f,v.log[963]));
  const i=2485,b=structuredClone(v.beats[i]);b.events.push({type:'fixed',job:'J11'});
  reject('early event',()=>callback(b,old.beats[i],ref.beats[i],p,979,i));
  return names;
}
export async function verify(mode,center,dir,rev){
  assert(['original','trial'].includes(mode));const trial=mode==='trial';eq(rev===cue.game,!trial);
  const control=retained(center,'center');eq(control.visit,anchor);
  const {v,plan:p,visit,observations}=load(dir,rev);
  const here=name=>import(pathToFileURL(resolve('tools/lib/'+name+'.mjs')).href);
  const build=await candidate(rev);
  try{
    const net=network(v,build),{engine}=await here('dock-throw-replay'),{play}=await here('tree-xr-gap');
    const {api}=await engine(),ref=await play(api,p);
    const {camera:fixed}=checkNight(ref,trial);eq(fixed,trial?625.25:624.75);
    const packets=packetRun(v,p,control.v,ref,fixed),rules=rulesRun(v,p,control.v,ref);
    const rgb=await pictures(v,dir),bad=faults(v,p,control.v,ref,fixed);
    return {trial,rev,visit,observations,anchor,commands:p.commands,net,version:v.version,card:v.card,
      replay:ref.body,callback:hash(ref.beats),packets,rules,fixed,rgb,bad};
  }finally{build.site.clean();}
}
export function compare(a,b){
  eq([a.trial,b.trial],[false,true]);
  for(const k of ['anchor','commands','net','version','card','bad'])eq(a[k],b[k],k);
  for(const k of ['steps','samples','controls','raw','path'])eq(a.packets[k],b.packets[k],k);
  eq(Object.keys(a.rgb),Object.keys(b.rgb));
  const changed=Object.keys(a.rgb).filter(k=>a.rgb[k]!==b.rgb[k]);
  eq(changed,['hover','contact','half','missing','back','early','remaining']);
  eq([a.fixed,b.fixed,a.rules.paid[0],b.rules.paid[0]],[624.75,625.25,617,617.25]);
  return {original:hash(a),trial:hash(b),changed,unchanged:Object.keys(b.rgb).filter(k=>!changed.includes(k))};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,4);
  const result=await verify(...args);console.log(JSON.stringify(result));
  console.log('Verified complete XR tracking loss',hash(result));
}
