// Cross-check the four *saved* visits. Prefix names e.g. out/work/pipe423
// refer to pipe423-alarm, pipe423-quiet, pipe423-flee and pipe423-late.
// Append --return for the fifth visit and the exit-to-repair comparison.
// Recompiles the game in memory; never starts a browser or changes a visit.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {BODY_HZ as hz,BODY_PER_RULE as period} from '../../src/core/time.js';
import {digest} from './locker-night.mjs';
import {compile} from './stride-live.mjs';
import {planFor,pin} from './pipe-window-live.mjs';
import {inspect} from './pipe-window-read.mjs';
import {rules} from './pipe-window-replay.mjs';

const eq=assert.deepEqual;
const at=(v,tag)=>v.z.frames.find(f=>f.tag===tag);
const feet=({pose:[x,z],listener:{at:[a,b]}})=>Math.hypot(a-x,b-z);
function view(f){
  const {at:p,camera:c,drawn,inside,behind,vertices,shown}=f.view;
  // dot with the player's right side and forward direction, not with
  // the level axes. Use the actual interpolated scene and camera poses.
  const dx=p[0]-c[12],dy=p[1]-c[13],dz=p[2]-c[14];
  const right=c[0]*dx+c[1]*dy+c[2]*dz,front=-c[8]*dx-c[9]*dy-c[10]*dz;
  const angle=Math.atan2(right,front)*180/Math.PI;
  return {t:f.t,k:f.k,room:f.player.room,angle,front,right,shown,vertices,behind,inside,drawn,
    black:f.black,changed:f.test?.delta.count??null,light:f.light};
}

// The fifth visit must be an exact continuation at play speed, not a
// respawn at the wheel. Ignore only the capture-dependent audio counters
// when comparing the two browser traces. Compare the complete rules and
// body traces independently of the two photo schedules in the Node replay.
function continuation(flee,back){
  const {r,result:t,z}=back,old=flee.result,head=flee.r;
  const {sound:s,summary:end}=t;
  eq([t.tier,t.version,t.card,z.query,z.script],[old.tier,old.version,old.card,flee.z.query,flee.z.script]);
  const count=head.poses.length,n=head.beats.length;
  eq([count,n,head.finish.t],[3724,249,62]);
  eq(r.poses.slice(0,count),head.poses);
  eq(r.beats.slice(0,n),head.beats);
  eq(r.inputs.filter(q=>q[0]<count),head.inputs);
  eq(z.log.keys.filter(q=>q.k<count),flee.z.log.keys);
  const body=({starts,dropped,late,...b})=>b;
  eq(z.log.beats.slice(0,n).map(body),flee.z.log.beats.map(body));
  const sameViews={};
  for(const tag of ['pipe','offer','watch','after']){
    const a=at(flee,tag),b=at(back,tag);
    for(const k of ['pose','t','k','prompt','bodyPhase','torch','water','light','strip'])eq(a[k],b[k],tag+' '+k);
    sameViews[tag]=a.rgb===b.rgb;
  }
  eq(r.uses.map(u=>[u.k,u.bodyPhase,u.focus??null]),[[2518,'free','H15'],[6124,'hidden',null],[9268,'free','J4']]);
  const exit=at(back,'exit'),out=at(back,'out'),torch=at(back,'torch');
  eq([exit.prompt,exit.t,exit.light],['E: get out',102,false]);
  eq([out.bodyPhase,out.t,out.light,torch.light],['free',103,false,true]);
  eq(r.inputs.filter(([,op,code])=>op==='keydown'&&code==='KeyF'),[[6200,'keydown','KeyF']]);
  const after=r.poses.slice(out.k,9268);
  const moving=after.filter((a,i)=>i&&(a.pose[0]!==after[i-1].pose[0]||a.pose[1]!==after[i-1].pose[1]));
  assert(moving.length>0);
  eq([...new Set(moving.map(b=>b.pace))],['sneak']);
  const valve=at(back,'valve'),held=at(back,'held'),fixed=at(back,'fixed'),clear=at(back,'clear');
  eq([valve.focus,valve.player.room,held.focus],['J4','storage','J4']);
  eq([valve.water,held.water,fixed.water,clear.water],[['storage','corridor'],['storage','corridor'],[],[]]);
  eq([fixed.t,clear.strip.lines.at(-1)],[160.5,'Nothing broken right now.']);
  eq([end.through,end.t,end.hidden,end.fixed,end.phase,end.over,end.water],[10846,180.75,43.25,160.5,'free',false,[]]);
  eq(end.event.filter(([,op])=>['hide','unhide','fixed','giveup'].includes(op)).map(q=>q.slice(0,2)),
    [[43.25,'hide'],[53.75,'giveup'],[103,'unhide'],[160.5,'fixed'],[178.75,'giveup']]);
  eq([s.music[0].at,s.music[0].targets,s.music[0].pcm],[39,old.sound.music[0].targets,old.sound.music[0].pcm]);
  eq([s.alarm,s.fix,s.fixed,s.scream].map(group=>group.map(q=>q[0])),[[26],[154.75],[160.5],[]]);
  const times=[...s.music.map(m=>m.at),...[...s.alarm,...s.sting,...s.fix,...s.fixed].map(q=>q[0])];
  return {poses:count,rules:n,matchedKeys:flee.z.log.keys.length,sameViews,
    fromExit:moving.length,giveups:end.event.filter(q=>q[1]==='giveup').map(q=>q[0]),end,
    sounds:times,otherLossesAtCues:s.losses.filter(([t])=>times.includes(t))};
}

export async function check(prefix,withReturn=false){
  const pkg=await compile(pin.game,pin.tree),visits={};
  try{
    for(const n of ['alarm','quiet','flee','late'])
      visits[n]=await inspect(planFor(n),prefix+'-'+n,pkg);
    if(withReturn)visits.return=await inspect(planFor('return'),prefix+'-return',pkg);
  }finally{pkg.site.clean();}
  const {alarm,quiet,flee,late}=visits;
  const split=2355;
  for(const v of [quiet,flee,late]){
    const {result:t,z,r}=v;
    eq(t.version,alarm.result.version);eq(t.card,alarm.result.card);
    eq([t.tier,z.query,z.script],['quest',alarm.z.query,alarm.z.script]);
    eq([t.summary.music,t.sound.music[0]?.at],[39,39]);
    eq(t.sound.music[0].pcm,quiet.result.sound.music[0].pcm);
    eq(t.sound.music[0].targets,quiet.result.sound.music[0].targets);
    eq(t.sound.sting.map(a=>a[0]),[t.summary.sting]);
    const {sound}=t;
    eq(sound.losses.reduce((n,[,lost])=>n+lost,0),sound.drops);
    eq(sound.lateAt.length,sound.late);
    const protectedAt=new Set([sound.music[0].at,...[sound.alarm,sound.sting,sound.fix,sound.fixed,
      sound.scream].flat().map(([time])=>time)]);
    eq(sound.losses.filter(([time])=>protectedAt.has(time)),[],t.name+' loss on a key cue');
    eq([at(v,'pipe').strip,at(v,'pipe').water],[at(alarm,'pipe').strip,['storage','corridor']]);
    const prefix=r=>r.inputs.filter(row=>row[0]<split);
    eq(prefix(r),prefix(quiet.r));
    eq(r.poses.slice(0,split),quiet.r.poses.slice(0,split));
    eq(r.beats.slice(0,split/period),quiet.r.beats.slice(0,split/period));
    eq(t.photos.first,quiet.result.photos.first);
    eq([r.uses.length,t.uses.length],[1,1]);
    const e=r.uses[0],f=z.frames.find(x=>x.k===e.k);
    eq(f.dom.text,e.bodyPrompt);eq(f.dom.visible,true);eq(f.dom.inside,true);
    eq(f.black,0);eq(f.focus,t.name==='quiet'?'J4':'H15');
  }
  eq(flee.result.photos.split,late.result.photos.split);
  const get=(v,key)=>v.r.inputs.find(([,op,code])=>op==='keydown'&&code===key)[0];
  eq([get(flee,'ShiftLeft'),get(late,'ShiftLeft'),get(quiet,'KeyZ')],[2355,2370,2370]);
  eq([get(quiet,'KeyE'),get(flee,'KeyE'),get(late,'KeyE')],[4728,2518,2552]);
  const q=quiet.result.summary,e=flee.result.summary,l=late.result.summary;
  eq([q.fixed,q.water,q.over,q.t,q.sting],[85,[],false,105.25,79.25]);
  eq(quiet.result.sound.fixed.map(a=>a[0]),[q.fixed]);
  eq(quiet.result.sound.fix.map(a=>a[0]),[79.25]);
  eq(late.result.sound.scream.map(a=>a[0]),[l.t]);
  eq([e.hidden,e.over,e.t,e.fixed,e.sting],[43.25,false,62,-1,39.5]);
  eq([l.hidden,l.over,l.t,l.caught,l.fixed,l.sting],[null,true,43.75,'listener',-1,39.75]);
  eq([at(quiet,'last').t,at(quiet,'fixed').t,at(quiet,'fixed').water],[84.75,85,[]]);
  eq(at(quiet,'clear').strip.lines.at(-1),'Nothing broken right now.');
  eq([at(flee,'same').phase,at(flee,'same').t,at(late,'caught').phase,at(late,'caught').t],
     ['night',43.75,'caught',43.75]);
  eq(at(flee,'after').prompt,'E: get out');
  assert(late.z.log.beats.at(-1).entering>0);
  const pass=quiet.z.log.beats.filter(b=>b.t>=q.fixed).reduce((a,b)=>feet(a)<feet(b)?a:b);
  assert(feet(pass)<rules.listener.touch&&pass.t-pass.listener.heard>rules.listener.memory);
  const last=late.z.log.beats.at(-1);
  assert(last.t-last.listener.heard<=rules.listener.memory);
  const rows=Object.values(visits).map(({result:t,z})=>{
    const m=t.sound.music[0],shots=z.frames.filter(f=>f.picture);
    const music=m?{at:m.at,levels:m.targets,tau:m.tau,pcm:m.pcm}:null;
    const aware=z.log.beats.find(b=>b.told.some(q=>q.type==='aware'&&q.who==='listener'));
    const loss=z.log.beats.find(b=>b.told.some(q=>q.type==='giveup'&&q.who==='listener'));
    return {name:t.name,visit:t.proof,plan:t.plan,requests:t.requests,keys:t.keys,steps:t.rules,
      pictures:shots.length,draws:t.draws,echoes:Object.keys(t.masks).length,
      audio:t.sound.count,late:t.sound.late,lateAt:t.sound.lateAt,drops:t.sound.drops,
      losses:t.sound.losses,music,sting:t.summary.sting,
      aware:aware?.t??null,gaveUp:loss?.t??null,uses:t.uses,end:t.summary.t,over:t.summary.over,
      camera:Object.fromEntries(shots.map(f=>[f.tag,view(f)]))};
  });
  const core={pin,version:alarm.result.version,card:alarm.result.card,rows,
    identicalThrough:split,splitSeconds:split/hz,pass:{at:pass.t,heard:pass.listener.heard,
      metres:feet(pass),memory:rules.listener.memory,touch:rules.listener.touch},
    catch:{at:last.t,heard:last.listener.heard,entering:last.entering}};
  if(withReturn)core.continuation=continuation(flee,visits.return);
  return {core,visits};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const all=process.argv[3]==='--return';
  assert.equal(process.argv.length,all?4:3);
  const {core}=await check(process.argv[2],all);
  console.log('PIPE WINDOW',digest(core),JSON.stringify(core));
}
