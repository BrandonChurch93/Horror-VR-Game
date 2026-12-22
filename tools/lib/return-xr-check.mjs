// R581: compare the whole WebXR replay with the controller-only driver.
// node tools/lib/return-xr-check.mjs PREFIX [rush|wait]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {candidate} from './court-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {hash,dt,hz,per,rules,map} from './listener-walk.mjs';
import {lenses} from './court-xr-check.mjs';
import {grips} from './scaffold-xr-check.mjs';
import {load} from './return-xr-live.mjs';
import {itinerary,play,modes,visits} from './return-xr-route.mjs';
import {near,gap,named,initial,history,packets,walk,alternatives} from './return-xr-trace.mjs';
import {drawing,inspectEyes,looking,sight,patrol} from './return-xr-sight.mjs';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual;
const W=XR.way.inside,H=map.hides.find(h=>h.code==='H11');
const mm=x=>Math.round(1000*x);
const leave='Left grip on the edge, pushed open: get out';

// Check the actual hand in world space as well as the observed input.
// Releasing after the threshold does not cancel the one queued action.
export function door(v,p){
  const get=k=>named(v,p,k),take=get('grip-out'),L=p.labels,actions=[];
  const start=543+p.wait,free=start+.75,origin=[-W.aside,rules.hand.eye-W.under,-W.far];
  eq([origin,W.push],[[-.15,1.32,-.35],.15]);
  const seq=[['reach-out',0],['grip-out',0],['push-one',50],['push-two',100],
    ['push-short',149],['hold-short',149],['push-away',151],['open-out',151]];
  for(const [k,depth] of seq){
    const r=get(k),c=r.cur,closed=k!=='reach-out',spent=depth>W.push*1000;
    eq([c.code,c.open,c.kind,c.mode,c.need,r.bar,r.inner],['H11',true,'shut','out',W.push,null,c.handle],k);
    eq([r.game.phase,r.player.hidden,r.torch.on,r.game.tablet,r.controls.left.buttons[1]],
      ['hidden','H11',false,false,+closed],k);
    eq([r.gloves,r.fit.leftShown,r.fit.rightShown],['gloves',true,true],k);
    eq([r.pulses,c.spent,c.held],[5+Number(spent),spent,closed],k);
    eq([r.controls.left.buttons[0],r.controls.right.buttons[0],r.controls.right.buttons[1]],[0,0,0],k);
    eq(r.lines,[leave],k);
    eq(c.rest,[H.x+W.aside,rules.hand.eye-W.under,H.y+W.far],k+' inside edge');
    near(gap(r.raw,[origin[0],origin[1],origin[2]-depth/1000]),0,1e-6,k+' grip');
    near(gap(take.hand,r.hand),depth/1000,1e-6,k+' world travel');
    near(c.d,Math.min(depth/1000,W.push),1e-6,k+' edge');
    near(gap(c.rest,c.handle),c.d,1e-6,k+' slide');
    near(gap(c.handle,r.hand),Math.max(0,depth/1000-W.push),1e-6,k+' fingertip');
    actions.push({name:k,step:r.game.steps,travel:gap(take.hand,r.hand)*1000,edge:1000*c.d,
      gap:1000*gap(c.handle,r.hand),held:c.held,pulses:r.pulses,inside:r.inside.map(e=>e.whole)});
  }
  const pulse={code:'H11',mode:'out',kind:'shut',open:true,step:L['push-away']-1};
  for(const k of ['push-away','open-out','let-go-out','leave-free'])eq(get(k).last,pulse,k);
  eq([get('let-go-out').controls.left.buttons[1],get('let-go-out').cur.held],[0,false]);
  eq(v.beats.slice(initial).filter(b=>b.input.leave).map(b=>b.witness.t),[start]);
  eq(v.beats.slice(initial).filter(b=>b.events.some(e=>e.type==='unhide')).map(b=>b.witness.t),[free]);
  for(const b of v.beats.slice(initial))eq(b.input.hide,-1);
  const transit=v.log.slice(get('open-out').i,get('outside-box').i+1);
  for(const r of transit){
    const g=r.game,s=Math.max(0,Math.min(45,g.steps-hz*start));
    eq([g.phase,g.x,g.pace,g.torch,g.tablet,r.pulses],
      [s===0?'hidden':g.steps>hz*free?'free':'exiting',H.x,'still',false,false,6]);
    near(g.z,H.y+(H.ey-H.y)*s/45,1e-12,'exit '+g.steps);
  }
  eq([get('leave-start').t,get('leave-free').t,get('outside-box').t],[start,free,free+dt]);
  const out=get('outside-box'),fade=XR.dark.cut*hz;
  eq([out.game.x,out.game.z,out.player.hidden,out.cur.mode,out.cur.code,fade],[H.ex,H.ey,null,'in','H11',18]);
  // The hand releases before the slide. Free movement resumes while
  // the cut still has 17/18 left, and the next whole beat has 2/18.
  const veil=[];
  for(const r of v.log.slice(get('leave-start').i,get('side-box').i+1)){
    const k=r.game.steps,left=fade-Math.max(0,k-free*hz);
    near(r.veil.cut,Math.max(0,left/fade),1e-14,'fade '+k);
    veil.push([k,r.veil.cut]);
  }
  eq(get('side-box').veil.cut,0);
  return {actions,release:start,free,transit:transit.map(r=>[r.game.steps,r.t,r.game.phase,r.game.z,r.veil.cut]),
    veil,from:[out.game.x,out.game.z,out.game.yaw]};
}

const J=map.jobs.find(j=>j.code==='J11'),clear='Nothing broken right now.';
const fault=532.25,start=594.5,done=602.5,paid=t=>Math.max(0,Math.min(J.secs,t-start));
const old=[{code:'J3',room:'workshop',brokeAt:30,fixedAt:222.75,worked:5,secs:5,loud:false},
  {code:'J6',room:'armour',brokeAt:285.25,fixedAt:343.5,worked:4,secs:4,loud:false}];

// The fingertip is measured from the cap AT REST. Don't infer contact
// from a lit lamp, or treat the 2 mm spring travel as the press depth.
function finger(v,p,ref){
  const get=k=>named(v,p,k),miss=get('short-j11'),held=[],work=[];
  eq([XR.fix.in,J.room,J.secs,J.loud,miss.t],[.006,'office',8,false,start]);
  const samples=v.log.slice(get('end-desk').i);
  if(ref)eq(samples.length,ref.panel.length);
  for(const [i,r] of samples.entries()){
    const {panel:q,hand,grips,signal}=r.recorder,b=q.parts[0],t=r.t,id='recorder '+r.i;
    const j=r.alerts[2],blind=t<done;
    eq([q.real,q.drawn,b.body,b.kind,b.back],[true,false,'recorder_restart@J11','button',true],id);
    eq(grips.map(g=>[g.body,g.value]),[[b.body,b.value]],id+' binding');
    eq([t,j.worked,q.broken,signal.set==='#30d060'],[r.t,paid(t),blind,!blind],id+' boot');
    const record=[r.game.steps,t,hand?.tip,b.fromRest,b.value,q.pressed,q.use,j.worked,q.broken,signal.set];
    if(ref){
      const f=ref.panel[i];
      eq(record,[f.k,f.t,f.tip,f.depth,f.value,f.pressed,f.use,f.worked,f.broken,f.signal],id+' drivers');
      eq(f.blind,blind,id+' outage');
    }
    work.push(record);
  }
  for(let i=0;i<=32;i++){
    const r=i?get('work-j11-'+i):miss,{panel:q,hand}=r.recorder,part=q.parts[0];
    const touch=i>0&&i<32,t=start+i*dt;
    eq([r.game.steps,r.t,r.game.tablet,r.game.pace,q.pressed,q.use,q.broken,r.alerts[2].worked],
      [miss.game.steps+i*per,t,false,'still',touch?0:-1,touch,i<32,i*dt],i+' work');
    for(const side of ['left','right']){
      eq(r.controls[side].buttons,Array(7).fill(0));eq(r.controls[side].axes.slice(2),[0,0]);
    }
    eq(hand.tip.map(mm),[25400,1250,i?36192:36195],i+' tip');
    near(part.fromRest,36.2-hand.tip[2],1e-9,i+' depth');
    eq(mm(part.fromRest),i?8:5);
    if(i===0||i===16||i===31)assert(r.prompt?.includes(['8.0','4.0','0.3'][i===0?0:i===16?1:2]+' s'));
    if(i===32)eq(r.prompt,null);
    held.push([r.game.steps,t,mm(part.fromRest),part.value,q.use,paid(t),r.prompt,r.inside?.map(e=>e.whole)]);
  }
  const release=get('release-j11');
  eq([release.recorder.panel.parts[0].value,release.recorder.panel.use,release.prompt],[0,false,null]);
  return {count:samples.length,contact:hash(work),held,travel:Math.max(...held.map(r=>-1000*r[3])),
    start:held[1][1],short:miss.t,fixed:held.at(-1)[1],signal:release.recorder.signal.set};
}

// Time of the job, feet and lamp, time of the words, and time of the
// actual camera render can all differ. Check each separately.
export function screen(v,p,ref){
  const L=p.labels,up=L['screen-j11'],change=L['switch-j11'],down=L['close-j11'];
  const opened=[],changed=[],calls=[],pages=[],feed=[],work=[],fixed=[];
  for(const b of v.beats.slice(initial)){
    const t=b.witness.t,broken=t<done,id='camera callback '+t;
    const on=b.step>=up&&b.step<down,acting=t>start&&t<=done;
    eq([b.input.tablet,b.climate.tablet,b.input.flash,b.input.fix,b.sensor.strobe],
      [on,on,false,acting?2:-1,false],id+' hand');
    if(acting)work.push(t);
    if(on)calls.push(t);
    eq(b.jobs,[['J3',222.75],['J6',343.5],['J11',broken?-1:done]],id+' jobs');
    const q=b.recorder,j=q.job;
    eq([q.blind,j.code,j.brokeAt,j.fixedAt,j.prog,j.secs,q.office],[broken,'J11',fault,broken?-1:done,paid(t),8,1],id);
    eq(b.sounds.filter(s=>s.what==='fault'),broken?[{what:'fault',job:J.code,x:J.x,z:J.y}]:[],id+' alarm');
    for(const e of b.events)if(e.type==='fixed')fixed.push([t,e.job]);
  }
  eq(work,p.late?[]:Array.from({length:32},(_,i)=>start+dt*(i+1)));
  eq(fixed,p.late?[]:[[done,'J11']]);
  const at=v.log[p.cut-1].climate.drawn;
  for(const r of v.log.slice(p.cut)){
    if(r.phase!=='night')continue;
    const g=r.game,c=r.climate,k=g.steps,t=r.t,s=r.boardState,on=k>=up&&k<down;
    const cam=k<change?3:4,name=map.cams[cam].name,id='screen '+k,q=r.recorder.feed;
    eq(r.alerts,[...old,{code:J.code,room:J.room,brokeAt:fault,fixedAt:t<done?-1:done,worked:paid(t),secs:J.secs,loud:false}],id);
    eq([r.game.torch,r.torch.on,r.sensor.strobe,g.cam,g.tablet,r.player.tablet,c.onHand,s.shown,c.drawn],
      [false,false,false,cam,on,v.beats[t/dt].input.tablet,true,on?cam:-1,q.drawn],id);
    if(r.controls.left.buttons[4])opened.push(k);
    if(r.controls.left.buttons[5])changed.push(k);
    if(k<up)eq(q.drawn,at,id+' no stale refresh');
    if(!on){eq(c.words,null,id+' down');continue;}
    const clock=clockText(t,rules.night);
    eq(c.words,{clock,camera:cam+1,cameras:9,name,sheet:clear,
      lines:[clock+'    Camera '+(cam+1)+' of 9: '+name,clear],jobs:[],noPicture:null},id+' words');
    eq(r.sensor.clock,clock,id+' clock');eq(c.eyes,s.eyes);eq(c.eyes.map(e=>e.front),[true,true]);
    assert(c.eyes.every(e=>k===up?e.worst>1:e.worst>0&&e.worst<1),id+' bounds');
    assert(q.calls>0&&q.triangles>0,id+' real render');
    if(k===up||k===change){
      assert(q.drawn>v.log[r.i-1].climate.drawn,id+' new picture');
      feed.push([k,cam+1,name,q.drawn,q.calls,q.triangles]);
    }
    pages.push({k,t,clock,cam:cam+1,shown:s.shown,drawn:q.drawn,corners:c.eyes.map(e=>e.worst),lines:c.words.lines});
  }
  eq([opened,changed],p.late?[[],[]]:[[up,down],[change]]);
  if(p.late)eq([v.interruption.result.caughtBy,v.interruption.result.jobsFixed,v.interruption.result.faultsAtEnd],['statue',2,['J11']]);
  else{
    eq(feed.map(r=>r[1]),[4,5]);eq(feed[0][3],at+1);
    eq([v.final.phase,v.log.at(-1).game.steps,v.log.at(-1).t],['night',36388,606.25]);
  }
  return {opened,changed,calls,feed,pages,work,fixed,at,h22:v.beats.at(-1).recorder.office,
    button:p.late?null:finger(v,p,ref)};
}

// Each mutation lives only until its assertion fires. Require a real
// assertion failure, not a missing property or an unrelated exception.
function rejects(v,p,photos,ref){
  const list=[],get=k=>named(v,p,k);
  const bad=(name,check,obj,key,wrong)=>{
    const old=obj[key];assert.notDeepEqual(old,wrong,name);
    obj[key]=wrong;
    try{assert.throws(check,{name:'AssertionError'},name);}
    finally{obj[key]=old;}
    list.push(name);
  };
  const handle=()=>door(v,p),camera=()=>screen(v,p),watch=()=>patrol(v,p),images=()=>sight(v,p,photos);
  const rest=get('last-h11'),move=get('side-box'),short=get('hold-short'),push=get('push-away');
  bad('restart instead of sentry continuation',()=>history(v,p,ref),rest.game,'x',0);
  bad('missing packet step',()=>packets(v,p),move.game,'steps',move.game.steps-1);
  bad('missed view draw',()=>drawing(v,p),move.draws,'omit',true);
  bad('one shifted lens',()=>lenses(v),move.head,'eyesApart',.069);
  bad('wrong hand pose',()=>grips(v,p),short.raw,0,2);
  bad('stale shown actor',()=>looking(v,p,ref),move.figures[0].at,0,-1);
  bad('trigger shortcut',handle,short.controls.left.buttons,0,1);
  bad('opened too early',handle,short,'pulses',6);
  bad('missed threshold',handle,push.cur,'spent',false);
  bad('uncapped handle',handle,push.cur,'d',.151);
  bad('second pulse while held',handle,get('open-out'),'pulses',7);
  bad('stuck latch',handle,get('let-go-out').cur,'held',true);
  bad('exit input dropped',handle,v.beats[(543+p.wait)/dt].input,'leave',false);
  bad('instant change of position',handle,get('leave-mid').game,'z',H.ey);
  bad('dropped veil',handle,get('outside-box').veil,'cut',0);
  bad('lost hiding option',watch,v.beats[initial].sentry,0,0);
  bad('unavailable office locker',camera,v.beats.at(-1).recorder,'office',0);
  const step=v.beats.slice(initial).find(b=>b.input.pace==='run');
  bad('silent running step',watch,step.witness.sound[0],'r',0);
  bad('false hearing',watch,step.witness,'heard',-1);
  bad('invented detection',watch,v.beats[initial].recorder,'sees',true);
  bad('flashlight on',camera,move.torch,'on',true);
  bad('unpaid repair',camera,v.beats[initial].jobs[2],1,fault);
  bad('lost outage',camera,v.beats[initial].recorder,'blind',false);
  const e=photos[0].eyes[1];
  bad('right eye missing',images,e.grid,'eye','left');
  bad('wrong contrast decision',images,e.grid,'clears',!e.grid.clears);
  if(p.late){
    bad('lost last known node',watch,v.beats[545/dt].track[0],5,-1);
    bad('hunt counted twice',watch,v.beats[545/dt],'events',[{type:'hunt',who:'statue'}]);
    bad('contact not reported',watch,v.beats.at(-1),'caught',null);
    bad('outstanding fault lost',camera,v.interruption.result,'faultsAtEnd',[]);
    bad('contact used for warning',images,v.interruption,'step',32730);
    bad('missing head on approach',images,photos.find(q=>q.step===32701).eyes[0],'headStrong',0);
    bad('invented lunge contrast',images,photos.find(q=>q.catchStep===36).eyes[1].grid,'clears',true);
  }else{
    const miss=get('short-j11'),half=get('work-j11-16'),last=get('work-j11-32');
    const page=get('check-court'),next=get('check-next'),button=half.recorder.panel;
    bad('credited short press',camera,miss.alerts[2],'worked',dt);
    bad('grip instead of open hand',camera,half.controls.left.buttons,1,1);
    bad('button not bound to model',camera,button,'real',false);
    bad('wrong switch',camera,button.parts[0],'body','hoist');
    bad('hand misses the cap',camera,half.recorder.hand.tip,2,36.21);
    bad('press measured from moving cap',camera,button.parts[0],'fromRest',.006);
    bad('released too early',camera,button,'use',false);
    bad('work outside repair',camera,v.beats[start/dt].input,'fix',2);
    bad('early green',camera,half.recorder.signal,'set','#30d060');
    bad('timer still showing',camera,last,'prompt',miss.prompt);
    bad('recorder still blind',camera,v.beats[done/dt].recorder,'blind',true);
    bad('tablet visible before rules',camera,get('screen-j11').player,'tablet',true);
    bad('stale fault message',camera,page.climate.words,'noPicture',['No picture.']);
    bad('old camera identity',camera,next.boardState,'shown',3);
    bad('empty render',camera,next.recorder.feed,'triangles',0);
    bad('frozen feed',camera,get('switch-j11').recorder.feed,'drawn',page.recorder.feed.drawn);
    const a=photos.find(f=>f.name==='check-court'),b=photos.find(f=>f.name==='check-next');
    bad('camera refresh counted as sight',images,b,'eyes',a.eyes);
    bad('camera refresh hidden',images,b,'feed',[10,10,10,10]);
    bad('camera 4 incorrectly discarded',images,a,'eyes',null);
    bad('wrong switched picture',images,b.refresh.regions[1],'pixels',0);
    bad('false pursuit',watch,v.beats.at(-1).track[0],2,'chase');
  }
  return list;
}

export async function inspect(prefix,names=visits){
  assert(names.length&&names.every(m=>visits.includes(m))&&new Set(names).size===names.length);
  const build=await candidate(),results=[],models={};
  try{
    const {api}=await engine();
    for(const mode of names.length===visits.length?modes:names)models[mode]=await play(api,itinerary(mode));
    const choices=names.length===visits.length?alternatives(models):null;
    for(const mode of names){
      const folder=prefix+'-'+mode,{v,plan:p,visit,observations}=load(folder,mode),ref=models[mode];
      eq(p,ref.plan);
      const net=network(v,build),timing=packets(v,p),draws=drawing(v,p),hands=grips(v,p),view=lenses(v);
      const route=history(v,p,ref),cover=door(v,p),{line,...travel}=walk(ref,p);
      const danger=patrol(v,p),panel=screen(v,p,ref),roots=looking(v,p,ref);
      const photos=await inspectEyes(v,p,folder),warning=sight(v,p,photos);
      const negative=rejects(v,p,photos,ref);
      results.push({mode,visit,observations,tape:p.commands,program:v.program,version:v.version,card:v.card,
        net,timing,draws,hands,view,route,cover,travel,danger,panel,roots,warning,negative,photos});
    }
    return {build:build.summary,choices,results};
  }finally{build.site.clean();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [prefix,...names]=process.argv.slice(2);assert(prefix);
  const report=await inspect(prefix,names.length?names:visits);
  console.log(JSON.stringify(report));console.log('Verified Return XR',hash(report));
}
