// R691. One variable: how long to stay in H12 after the phone alert.
// node tools/lib/bellwire-check.mjs [recording] [original sprint]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz,per,dt,rules} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {observe} from './valve-glance-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {matchPlay} from './lattice-check.mjs';
import {witness} from './diorama-check.mjs';
import {sensor} from './crossing-check.mjs';
import {landmarks,point,close} from './crossing-play.mjs';
import {shift} from './tree-xr-device.mjs';
import {edge,draw,beat} from './tent-out-inputs.mjs';
import {arc} from './phone-route.mjs';
import {tilt} from './phone-replay.mjs';
import {XR} from '../../src/xr/numbers.js';
import {current,candidate} from './sill-build.mjs';
import {tent} from './awning-route.mjs';
import {contacts,common,delayAt,order,from,count,isolate,prefix,job} from './bellwire-route.mjs';
import {control,open} from './bellwire-run.mjs';
import {plans,schedule} from './bellwire-live.mjs';
import {travel,play,outcomes} from './bellwire-play.mjs';
import {eyes} from './bellwire-eyes.mjs';
const eq=assert.deepStrictEqual;
const awake=t=>t>=rules.wakes[1]?['statue','lamp']:t>=rules.wakes[0]?['statue']:[];
const at=(v,k)=>v.log.find(r=>r.game.steps===k);
const view=(v,k)=>v.shots.find(s=>s.step===k).frames[0].rgb;
const near=(a,b,id,e=2e-7)=>close(point(a,b),0,id,e);
const fields=r=>[r.i,r.controls,r.t,r.game,r.player,r.actors,r.phase,r.cur,r.raw,r.pulses,r.result,r.alerts];
export const programs='2f207677502d0f6b23d7872eadbe8d7d591abc7d452eebc2cff502aef5f85202';

// Omission draws change the picture count, not the night. Check every
// recorded input, rule call, camera refresh and shared live picture.
export function same(v,b){
  const n=(from-1)/per+1,first=v.log.slice(0,count);
  eq([b.mode,b.final.t,first.at(-1).game.steps,first.at(-1).t],['run',307,from,271.75]);
  eq(hash(first.map(r=>r.controls)),prefix);
  const before=hash(first.map(fields)),rules=hash(v.beats.slice(0,n));
  eq(before,hash(b.log.slice(0,count).map(fields)));
  eq(rules,hash(b.beats.slice(0,n)));
  eq(v.cameras.map(c=>[c.step,c.hash,c.lit]),b.cameras.map(c=>[c.step,c.hash,c.lit]));
  const marks=[...common,...v.mode==='now'?[]:[18211,18346,18421]];
  eq(v.shots.filter(s=>s.step<=Math.min(18421,delayAt[v.mode])).map(s=>s.step),marks);
  eq(marks.map(k=>view(v,k)),marks.map(k=>view(b,k)));
  return {packets:count,calls:n,before,rules,marks,views:hash(marks.map(k=>view(v,k)))};
}

// Measure the controller centre, the clamped soft edge, and the actual
// displayed bar separately. There must be exactly one leave request.
export function flap(v,p,depart=delayAt[v.mode]){
  const d=p.opts.depart,take=d+31,pulse=d+50,free=d+105,poses=[];
  eq([d,beat.draw,draw,p.flap],[depart,18,.16,[d+30,take,pulse-1,pulse]]);
  const first=at(v,take),offset=shift('left');
  for(const r of v.log.slice(count-1)){
    const k=r.game.steps,c=r.cur,id=v.mode+' exit '+k;
    eq(r.pulses,k<pulse?3:4,id);
    if(k>=pulse)eq(r.last,{code:'H12',mode:'out',kind:'soft',open:true,step:pulse-1},id);
    if(k<d+30||k>d+57)continue;
    const hand=r.controls.left,actual=first.raw[0]-r.raw[0],distance=draw*Math.min(1,Math.max(0,k-d-33)/beat.draw);
    eq([r.game.phase,r.hide.on,c.code,c.mode,c.kind,c.need,c.open,r.near,r.prompt],
      ['hidden',true,edge.code,'out','soft',edge.need,true,true,'Left grip on the edge, drawn aside: get out'],id);
    eq([hand.rot,r.raw],[[0,0,0,1],hand.pos.map((x,j)=>Math.fround(x+offset[j]))],id);
    eq([hand.buttons[1],c.held,c.spent,r.intent.use],[+(k>=take),k>=take,k>=pulse,k===pulse],id);
    near(c.rest,edge.rest,id);near(c.way,edge.way,id);
    close(actual,distance,id+' travelled',1e-6);
    // The hand need only be near the edge to grip it. The fabric is
    // driven by the grip's distance from rest, not from that first pose.
    close(r.game.yaw,90,id+' facing');
    near([r.game.x,r.game.z],[tent.x,tent.y],id+' still at tent');
    const grip=[r.game.x+r.raw[2],r.raw[1],r.game.z-r.raw[0]];
    near(r.intent.hand,grip,id+' world grip');
    const along=(grip[0]-edge.rest[0])*edge.way[0]+(grip[2]-edge.rest[2])*edge.way[2];
    close(c.d,Math.min(edge.need,Math.max(0,along)),id+' clamped');
    eq(along>=edge.need-1e-9,k>=pulse,id+' crossed');
    near(c.handle,[edge.rest[0],edge.rest[1],edge.rest[2]+c.d],id);
    near(r.inner,c.handle,id+' bar');
    if(p.flap.includes(k))eq(v.shots.find(s=>s.step===k).partPose.slice(12,15),r.inner,id);
    poses.push([k,actual,c.d,r.pulses]);
  }
  eq(poses.map(a=>a[0]),[30,31,33,...Array.from({length:18},(_,i)=>34+i),57].map(x=>x+d));
  const release=at(v,d+60),away=at(v,d+61),out=at(v,free);
  eq([release.game.phase,release.controls.left.buttons[1],release.cur.held,release.cur.spent,
      away.controls.left.buttons[1],away.game.phase,away.cur,
      out.game.hidden,out.game.phase,out.player.hidden,out.hide.on],
    ['exiting',0,false,false,0,'exiting',null,-1,'free',null,false]);
  eq(v.beats.filter(b=>b.input.leave).map(b=>b.step),[5295,d+59]);
  return {take,pulse,free,before:poses.find(x=>x[0]===pulse-1),after:poses.find(x=>x[0]===pulse),
    poses:hash(poses),veil:[d+60,free].map(k=>at(v,k).veil.dark)};
}

// 'Worked' is a rule count. The 60 Hz spring animation and the text,
// rounded to tenths, are not that count. Contact can still pay a tick.
const paid=k=>Math.max(0,Math.floor((k-17805)/per));
export function activity(v){
  const id=v.mode,d=delayAt[id],last=contacts[id]-1,[enemy,,,hunt]=outcomes[id];
  const early=sensor({...v,beats:v.beats.filter(b=>b.step<16170)});
  const history=v.beats.filter(b=>b.step>=16170),alerts=[],actions=[],sight=[],caught=[];
  const who=id==='now'?1:0,approach=[];
  eq([history[0].step,history.at(-1).step],[16170,last]);
  for(const b of history){
    const k=b.step,w=b.witness,c=w.cast[who],n=id==='now'?paid(k):0,inside=k<d+104;
    eq([b.jobs,b.progress,b.sensor,b.input.fix],
      [[['J6',111.75],['J2',-1]],[['J6',4],['J2',n*dt]],{strobe:false,box:0,tent:1},n?1:-1],id+' work '+k);
    eq([w.hidden,b.input.flash,b.input.tablet,w.cast[2].awake],
      [inside?11:-1,false,k>=16230&&k<=16275,false],id+' cover '+k);
    if(b.input.tablet)alerts.push(k);
    if(n)actions.push([k,w.t,n,n*dt]);
    if(k>from&&inside)eq(w.cast.slice(0,2).map(q=>[q.sees,q.knows]),[[false,-1],[false,-1]]);
    if(!inside&&c.sees){
      sight.push(w.t);
      if(c.direct<=rules.catchR&&c.path<=rules.catchR+1.2&&(who===1||!w.freeze))caught.push(k);
    }
    if(w.t>=hunt-dt)approach.push([w.t,c.mode,c.sees,c.direct,c.path,w.freeze,w.pace]);
  }
  eq(alerts,[16230,16245,16260,16275]);
  eq(caught,[last]);
  eq([sight[0],sight.at(-1)],[hunt,last/hz]);
  eq(actions.length,id==='now'?9:0);
  const news=history.flatMap(b=>b.events.map(e=>[b.witness.t,e.type,e.who??e.job??e.what??null]));
  eq(news,[[269.5,'break','J2'],[270,'wake','lamp'],...id==='now'?
    [[273.5,'unhide',null],[287.25,'aware','lamp'],[293.75,'bump','N9']]:
    [[276.75,'aware','statue'],[(d+104)/hz,'unhide',null],...id==='clear'?[[342,'aware','statue']]:[]],
    [hunt,'hunt',enemy],[last/hz,'caught',enemy]]);
  return {early,news,alerts,actions,sight,approach};
}

export function handset(v,ref){
  const samples=[],asked=v.log.filter(r=>r.game.steps>=17752&&r.phase==='night'&&v.mode==='now');
  if(v.mode!=='now'){
    eq(ref.receiver,[]);eq(v.log.filter(r=>r.phone?.held),[]);return null;
  }
  eq(asked.map(r=>r.game.steps),ref.receiver.slice(0,-1).map(r=>r.k));
  for(const [i,r] of asked.entries()){
    const k=r.game.steps,u=ref.receiver[i],q=r.phone,held=k>=17807;
    const ticks=paid(k-1),work=ticks*dt,j=r.alerts[1],name='phone_handset@J2';
    const text=tilt+' ('+(job.secs-work).toFixed(1)+' s)',id='receiver '+k;
    eq([r.game.phase,r.player.room,r.game.focus,r.game.torch,r.prompt,r.game.prompt],
      ['free','staff',{kind:'job',i:1},false,text,text],id);
    eq([j.code,j.fixedAt,j.secs,j.worked,u.worked,u.t,r.player.fixing],
      ['J2',-1,job.secs,work,work,r.t,ticks?'J2':null],id);
    const colour=r.t*2%1<.5?'#ff2a1a':'#400000';
    eq(r.signal,{code:'J2',colour,set:colour},id);
    eq(r.signal,u.signal,id);
    eq([q.real,q.adopted,q.told,q.drawn,q.body,q.kind,q.parts.length,q.parts[0].kind,q.sweep,q.back],
      [true,true,true,false,name,'handset',1,'handle',45,true],id);
    eq([r.controls.left.buttons[1],q.takes,q.lets,q.broken,q.held,q.use,r.intent.use,u.held,u.use],
      [+held,+held,0,true,held,held,held,held,held],id);
    const amount=ticks?(work-dt+((k-1)%per)/hz)/(job.secs-dt):0;
    close(q.local,amount,id+' spring');close(q.angle,amount*45,id+' angle');
    close(q.angle,u.angle,id+' independent pose');
    eq([q.share,q.target,q.value,q.way.length],[work/job.secs,work/job.secs,q.angle,17],id);
    // The spring angle is not the work target. A valid hold follows
    // the arc and may not trail the target by more than the slack.
    const F=XR.fix;
    eq(q.goal,q.target,id+' grip target');
    if(k===17807)assert(q.far<=F.grip,id+' first squeeze');
    if(held){
      assert(q.off<=F.hold,id+' left the arc');
      assert(q.ahead>=-F.slack,id+' fell behind the target');
    }
    eq(q.use,q.held&&q.ahead>=-F.slack,id+' valid work');
    near(q.about,[42.476,1.2,2.2],id);near(q.axis,[0,0,-1],id);
    near(q.handle,arc(amount),id+' arc');near(r.grasp.grip,u.grip,id+' grip');
    eq(r.hook.length,1);
    const [g]=r.hook;
    eq(g,{code:'J2',body:name,kind:'turn',back:true,at:g.at,value:q.angle,progress:q.local,lo:0,hi:1,inTurn:true},id);
    near(g.at,q.handle,id+' mesh');
    if(k>=17806)near(r.grasp.grip,arc(k<17836?0:Math.ceil((k-17806)/per)/16),id+' tracked centre',1e-6);
    const shot=v.shots.find(s=>s.step===k);
    if(shot)near(shot.partPose,u.pose,id+' world transform');
    samples.push([k,r.t,ticks,q.angle,held,text,r.inside.map(x=>x.whole)]);
  }
  const hit=at(v,contacts.now),j=hit.alerts[1],u=ref.receiver.at(-1);
  eq([samples.at(-1).slice(0,3),hit.t,j.worked,u.worked,j.fixedAt],
    [[17940,298.75,8],299,9*dt,9*dt,-1]);
  return {samples,final:[u.k,u.t,u.worked,j.fixedAt],trace:hash(ref.receiver)};
}

export function ending(v,ref){
  const s=ref.summary,hit=v.interruption,last=v.log.at(-1),id=v.mode,[enemy,what]=outcomes[id];
  eq([hit.step,hit.t,hit.result.caughtBy,hit.result.faultsAtEnd,hit.result.jobsFixed,s.result.catchWhile],
    [contacts[id],s.t,enemy,['J2'],1,what]);
  for(const [key,value] of Object.entries(hit.result))eq(value,s.result[key],key);
  eq(v.log.slice(hit.i).map(r=>r.catch.steps),[0,1,6,12,22,42,84,85]);
  eq(v.log.filter(r=>r.caught?.black).map(r=>r.catch.steps),[85]);
  for(const r of v.log.slice(hit.i))eq([r.game.steps,r.t,r.rule,r.result,r.reports,r.caught.who,r.game.phase],
    [hit.step,hit.t,last.rule,hit.result,last.reports,enemy,'free']);
  return {step:hit.step,t:hit.t,room:last.player.room,what,enemy,black:last.caught.black};
}
export function one(a,p,ref,site,b){
  const {v,visit}=a,stats=observe(v,p,current),net=network(v,site),original=same(v,b.v);
  const body=travel(ref),match=matchPlay(v,{...p,points:landmarks('clear')},ref,awake);
  eq(match.orders,[[4200,70,15],[7740,129,11]]);
  const actors=witness(v,ref),exit=flap(v,p),events=activity(v),phone=handset(v,ref),end=ending(v,ref);
  const pixels=eyes(a,p);
  return {visit,...stats,net,original,body,actors,exit,events,phone,end,pixels,lamp:match.motions,
    errors:match.errors,clipped:match.clipped,beats:hash(v.beats),inputs:p.commands,observer:p.program};
}
export function paired(result){
  const changes=isolate(),{now:{v:a},later:{v:b},clear:{v:c}}=result;
  const shared=b.beats.filter(q=>q.step<=18420);
  eq(hash(shared),hash(c.beats.slice(0,shared.length)));
  const compare=[];
  for(const v of [b,c]){
    const d=delayAt[v.mode];
    const offset=v.log.filter(r=>r.game.steps>d&&r.phase==='night');
    const path=offset.map(r=>[r.game.steps-d,r.game.x,r.game.z,r.game.yaw,r.game.pace,r.game.phase,r.pulses]);
    const common=path.filter(([t])=>at(a,from+t));
    assert(common.length>0);
    for(const [t,...values] of common){
      const {game:g,pulses}=at(a,from+t);
      eq(values,[g.x,g.z,g.yaw,g.pace,g.phase,pulses],v.mode+' aligned step '+t);
    }
    compare.push([v.mode,common.length,common.at(-1)[0],hash(common)]);
  }
  return {changes,compare,waitCalls:shared.length,wait:hash(shared)};
}
export async function proof(archive,site,b,log=false){
  const {api}=await engine(),report={},seal=sha(JSON.stringify(plans())+'\n');
  eq(seal,programs);
  for(const k of order){
    const p=schedule(k),ref=await play(api,p);
    report[k]=one(archive.result[k],p,ref,site,b);
    if(log)console.log('Play',k,JSON.stringify(report[k]));
  }
  const compare=paired(archive.result);
  const totals=Object.values(report).reduce((a,r)=>a.map((x,i)=>x+
    [r.packets,r.steps,r.body.calls,r.shots,r.frames,r.pixels.lcd.times.length,r.net.requests][i]),Array(7).fill(0));
  if(log)console.log('Paired',JSON.stringify(compare));
  return {current,seal,receipt:hash(archive.store),report,compare,totals};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,prior,...more]=process.argv.slice(2);eq(more,[]);
  const base=await control(prior),archive=await open(dir,base),site=await candidate();
  try{
    const audit=await proof(archive,site,base,true);
    console.log('Bellwire',...audit.totals,audit.receipt,hash(audit));
  }finally{site.site.clean();}
}
