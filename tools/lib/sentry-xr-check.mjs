// R580: compare the whole WebXR replay with the controller-only driver.
// node tools/lib/sentry-xr-check.mjs PREFIX [wall|dash]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {candidate} from './court-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {hash,dt,hz,rules,map} from './listener-walk.mjs';
import {lenses} from './court-xr-check.mjs';
import {grips} from './scaffold-xr-check.mjs';
import {load} from './sentry-xr-live.mjs';
import {itinerary,play,modes,visits} from './sentry-xr-route.mjs';
import {near,gap,named,initial,history,packets,walk,alternatives} from './sentry-xr-trace.mjs';
import {drawing,inspectEyes,looking,sight,patrol} from './sentry-xr-sight.mjs';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual;
const W=XR.way,H=map.hides.find(h=>h.code==='H11');
const enter='Left grip on the edge, pulled open: hide in here (Sentry box)';
const leave='Left grip on the edge, pushed open: get out';
const mark=[.9,1.05,14.5],pivot=[1.26,1.05,14.5],width=2*W.aside;
const edge=d=>[pivot[0]-Math.sqrt(width**2-d**2),pivot[1],pivot[2]+d];

// Solve the circle independently from the controller's depth. Use a
// second triangle (corner, geometric centre, hinge) for the shown panel.
// Merely setting the way object's "open" field does not prove a swing.
export function door(v,p){
  const get=name=>named(v,p,name),L=p.labels,rows=[],entering=[],meet=[],calls=[];
  eq([width,W.pull,W.back,W.grip,W.inside.push,H.x,H.y,H.entry],[.36,.2,.4,.14,.15,.9,13.9,'quiet']);
  const inside=[H.x+W.inside.aside,rules.hand.eye-W.inside.under,H.y+W.inside.far];
  const series=[
    ['reach',0,0],['close',0,1],['quarter',50,1],['half',100,1],
    ['loose',100,0],['fall',50,0],['rest',0,0],['again',0,1],
    ['first',50,1],['swing',100,1],['swing-more',150,1],
    ['under',199,1],['hold',199,1],['before',199,1],
    ['pulse',201,1],['spent',201,1],['let-go',201,0],['at-rule',0,0]];
  let depth=0,error=0,shortest=Infinity;
  for(const [word,mm,pressed] of series){
    const name=word+'-h11',r=get(name),g=r.game,c=r.cur,hand=r.hand;
    const active=r.controls.left.buttons[1],amount=mm/1000;
    const use=g.steps>=L['pulse-h11'],on=use&&!!pressed;
    const k=g.steps;
    eq([g.phase,g.pace,g.crouch,r.player.hidden,g.torch,g.tablet,r.fit.leftShown,r.fit.rightShown],
      ['free','still',false,null,false,false,true,true],name+' at rest');
    eq([active,r.controls.right.buttons[1],r.controls.left.buttons[0],r.controls.right.buttons[0]],
      [pressed,0,0,0],name+' grip not trigger');
    const expected=edge(amount);
    if(p.late)expected[2]+=g.z-(23.35-500/hz);
    near(gap(hand,expected),0,2e-6,name+' grip in room');
    const miss=gap(hand,mark);
    shortest=Math.min(shortest,miss);
    if(p.late){
      eq([c,r.bar,r.panel,r.near,r.prompt,r.pulses,r.last],[null,null,null,false,null,4,get('after-pad').last],name);
      assert(miss>W.seen);
      rows.push([word,k,pressed,mm,miss]);continue;
    }
    eq([c.code,c.mode,c.kind,c.open,c.given,c.rest,c.way,c.need,c.held,c.spent,r.prompt,r.pulses],
      ['H11','in','shut',true,true,mark,[0,0,1],W.pull,!!pressed,on,enter,4+Number(use)],name+' leaf');
    if(use)eq(r.last,{code:'H11',mode:'in',kind:'shut',open:true,step:L['pulse-h11']-1});
    if(pressed)depth=Math.min(W.pull,amount);
    else depth=Math.max(0,depth-r.controls.n/hz*W.pull/W.back);
    near(c.d,depth,2e-6,name+' depth');
    const end=edge(c.d),m=pivot.map((a,i)=>(a+end[i])/2);
    const e=Math.max(gap(r.bar,end),gap(c.handle,end),gap(r.panel.at,m),Math.abs(gap(pivot,r.bar)-width));
    near(e,0,1e-12,name+' fixed post');error=Math.max(error,e);
    const angle=Math.asin(c.d/width)*180/Math.PI;
    near(180+r.panel.turn,angle,1e-9,name+' leaf angle');
    eq([r.panel.wide,r.inner,r.near],[width,null,word!=='at-rule'],name);
    rows.push([word,k,pressed,mm,c.d*1000,angle,gap(hand,r.bar),c.held,c.spent,r.pulses]);
  }
  for(const b of v.beats.slice(initial)){
    const {t}=b.witness;
    if(b.input.hide!==-1)calls.push([t,b.input.hide,b.step]);
    eq(b.input.leave,false);
    if(b.events.some(e=>e.type==='hide'))meet.push([t,b.events.filter(e=>e.type==='hide'),b.sounds.filter(e=>e.what==='in hiding')]);
  }
  eq(calls,p.late?[]:[[352.75,10,21165]]);
  eq(meet,p.late?[]:[[354,[{type:'hide',hide:'H11',forced:false}],[{what:'in hiding',spot:'H11',noisy:false}]]]);
  const open=v.log.slice(p.cut).filter(r=>r.phase==='night'&&r.cur?.code==='H11'&&r.cur.mode==='in');
  if(p.late){
    eq(open,[]);
    for(const r of v.log.slice(p.cut).filter(r=>r.phase==='night')){
      eq([r.player.hidden,r.game.phase,r.pulses],[null,'free',4]);
    }
    return {rows,calls,meet,shortest};
  }
  const at=get('at-rule-h11'),k0=at.game.steps,duration=rules.player.hideEnter*hz;
  eq([k0,duration,L['pulse-h11'],L['inside-h11'],L.slit],[21165,72,21154,21241,21260]);
  for(const r of v.log.slice(at.i)){
    const g=r.game,part=Math.min(1,(g.steps-k0)/duration),id='entry '+g.steps;
    const phase=g.steps===k0?'free':g.steps<L['inside-h11']?'entering':'hidden';
    const x=at.game.x+part*(H.x-at.game.x),z=at.game.z+part*(H.y-at.game.z);
    eq([g.phase,g.pace,r.pulses,g.torch,r.controls.left.buttons[1]],[phase,'still',5,false,0],id);
    near(gap([g.x,g.z],[x,z]),0,1e-12,id);
    if(phase==='entering'){
      eq([r.bar,r.panel,r.inner,r.veil.cut],[null,null,null,1],id);
      entering.push([g.steps,r.t,g.x,g.z,r.veil.cut]);
    }
    if(phase==='hidden'){
      eq([r.player.hidden,r.prompt,r.hide.on,r.bar,r.panel],['H11',leave,true,null,null],id+' hidden');
      if(g.steps===L['inside-h11'])eq(r.cur,null,id+' first step');
      else{
        eq([r.cur.code,r.cur.kind,r.cur.mode,r.cur.need,r.cur.held,r.cur.d,r.veil.cut],
          ['H11','shut','out',W.inside.push,false,0,0],id+' exit');
        near(gap(r.inner,inside),0,1e-10,id+' inside handle');
      }
    }
  }
  return {rows,calls,meet,shortest,pivot,width,error,entering,inside,firstShown:open[0].game.steps,
    hide:get('slit').hide,through:v.log.at(-1).t};
}

// There are three distinct records: the label chosen on the tablet,
// the most recent live feed, and what the enemies know about its light.
const outage=532.25,job='Cameras (Security office)',clear='Nothing broken right now.';
const dead=['No picture.','The camera server is down.'];
export function screen(v,p){
  const L=p.labels,up=L['screen-h11'],down=L['lower-h11'];
  const opened=[],changed=[],alerts=[],calls=[],pages=[],feed=[];
  const ys=p.late?[]:['hall-switch','armour-switch','court-switch'].map(n=>L[n]);
  const J=map.jobs.find(j=>j.code==='J11');
  const used=[{code:'J3',room:'workshop',brokeAt:30,fixedAt:222.75,worked:5,secs:5,loud:false},
    {code:'J6',room:'armour',brokeAt:285.25,fixedAt:343.5,worked:4,secs:4,loud:false}];
  const fault={code:J.code,room:J.room,brokeAt:outage,fixedAt:-1,worked:0,secs:J.secs,loud:J.loud};
  eq([J.room,J.secs,J.loud,map.cams.length],['office',8,false,9]);
  for(const b of v.beats.slice(initial)){
    const t=b.witness.t,broken=t>=outage,id='camera callback '+t;
    const upNow=b.step>=up&&b.step<down;
    eq([b.input.tablet,b.climate.tablet,b.input.flash,b.input.fix,b.sensor.strobe],[upNow,upNow,false,-1,false],id);
    if(upNow)calls.push(t);
    eq(b.jobs,broken?[['J3',222.75],['J6',343.5],['J11',-1]]:[['J3',222.75],['J6',343.5]],id+' jobs');
    const cue={job:J.code,x:J.x,z:J.y};
    eq(b.sounds.filter(s=>s.what==='fault'),broken?[{what:'fault',...cue}]:[],id+' alarm');
    eq(b.sounds.filter(s=>s.what==='fault starts'),t===outage?[{what:'fault starts',...cue}]:[],id+' start');
    if(b.events.some(e=>e.type==='break'))alerts.push([t,b.events.find(e=>e.type==='break').job]);
  }
  eq(alerts,[[outage,J.code]]);
  let latest=-1,lastDrawn=null;
  for(const r of v.log.slice(p.cut)){
    if(r.phase!=='night')continue;
    const g=r.game,c=r.climate,k=g.steps,t=r.t,s=r.boardState;
    const broken=t>=outage,on=k>=up&&k<down,id='tablet '+k;
    const cam=ys.filter(i=>k>=i).length,name=map.cams[cam].name;
    eq(r.alerts,broken?[...used,fault]:used,id+' faults');
    eq([r.game.torch,r.torch.on,r.sensor.strobe,g.cam,g.tablet,r.player.tablet,c.onHand],
      [false,false,false,cam,on,v.beats[t/dt].input.tablet,true],id);
    if(r.controls.left.buttons[4])opened.push(k);
    if(r.controls.left.buttons[5])changed.push(k);
    if(!on)latest=-1;
    else if(!broken)latest=cam;
    eq(s.shown,latest,id+' last feed');
    if(on&&!broken)lastDrawn=c.drawn;
    if(broken&&lastDrawn!==null)eq(c.drawn,lastDrawn,id+' no stale redraw');
    if(!on){eq(c.words,null,id+' down');continue;}
    const clock=clockText(t,rules.night);
    eq(c.words,{clock,camera:cam+1,cameras:9,name,sheet:broken?'Broken: The cameras drop out (Security office)':clear,
      lines:[clock+'    Camera '+(cam+1)+' of 9: '+name,broken?'Broken: '+job:clear],
      jobs:broken?[{code:J.code,words:job,row:2}]:[],noPicture:broken?dead:null},id+' words');
    eq(r.sensor.clock,clock,id+' clock');eq(c.eyes,s.eyes);eq(c.eyes.map(e=>e.front),[true,true]);
    assert(c.eyes.every(e=>k===up?e.worst>1:e.worst>0&&e.worst<1),id+' eye bounds');
    if(!broken)assert(c.drawn>0);
    if(!feed.length||feed.at(-1)[1]!==cam+1||feed.at(-1)[2]!==broken)feed.push([k,cam+1,broken]);
    pages.push({k,t,clock,cam:cam+1,shown:s.shown,drawn:c.drawn,broken,corners:c.eyes.map(e=>e.worst),
      lines:c.words.lines,card:c.words.noPicture});
  }
  eq([opened,changed],[[up,down],ys]);
  eq(feed,p.late?[[32402,1,true]]:[[31742,1,false],[31803,2,false],[31834,3,false],[31936,3,true],[31967,4,true]]);
  if(p.late)eq([v.interruption.result.caughtBy,v.interruption.result.faultsAtEnd],['statue',['J11']]);
  else eq([L['live-last'],L['lost-feed'],L['court-feed'],down],[31935,31936,32027,32028]);
  return {opened,changed,alerts,calls,feed,pages};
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
  const rest=get('after-pad'),north=get('face-box'),lift=get('screen-h11');
  const page=get(p.late?'page-h11':'lost-feed');
  bad('new start after keypad',()=>history(v,p,ref),rest.game,'x',0);
  bad('missing packet step',()=>packets(v,p),north.game,'steps',north.game.steps-1);
  bad('missed view draw',()=>drawing(v,p),north.draws,'omit',true);
  bad('one shifted lens',()=>lenses(v),north.head,'eyesApart',.069);
  bad('wrong hand pose',()=>grips(v,p),get('close-h11').raw,0,2);
  bad('stale shown actor',()=>looking(v,p,ref),north.figures[0].at,0,0);
  bad('trigger used for entry',handle,get('close-h11').controls.left.buttons,0,1);
  bad('second hide request',handle,v.beats[initial].input,'hide',10);
  bad('changed hiding options',watch,v.beats[initial].sentry,0,0);
  const steps=v.beats.slice(initial).find(b=>b.input.pace!=='still');
  bad('silent running step',watch,steps.witness.sound[0],'r',0);
  bad('false hearing',watch,steps.witness,'heard',-1);
  bad('stale repair',camera,page.climate.words.jobs[0],'code','J6');
  bad('lost outage',camera,page.climate.words,'noPicture',null);
  bad('flashlight during alert',camera,lift.torch,'on',true);
  bad('instant tablet exposure',camera,lift.player,'tablet',true);
  bad('unpaid repair',camera,v.beats[outage/dt].jobs[2],1,outage);
  const e=photos[0].eyes[1];
  bad('right eye missing',images,e.grid,'eye','left');
  bad('wrong contrast decision',images,e.grid,'clears',!e.grid.clears);
  if(p.late){
    bad('gripped from across room',handle,get('again-h11'),'near',true);
    bad('early wake',watch,v.beats[510/dt].track[0],1,true);
    bad('lost last known node',watch,v.beats[541.25/dt].track[0],5,0);
    bad('hunt counted twice',watch,v.beats[544/dt],'events',[{type:'hunt',who:'statue'}]);
    bad('contact not reported',watch,v.beats.at(-1),'caught',null);
    bad('outstanding fault lost',camera,v.interruption.result,'faultsAtEnd',[]);
    bad('contact used for warning',images,v.interruption,'step',32760);
    bad('missing head on approach',images,photos.find(q=>q.step===32613).eyes[0],'headStrong',0);
    bad('invented lunge contrast',images,photos.find(q=>q.catchStep===18).eyes[1].grid,'clears',true);
  }else{
    bad('early entry',handle,get('before-h11'),'pulses',5);
    bad('unlatched at threshold',handle,get('pulse-h11').cur,'spent',false);
    bad('double use while held',handle,get('spent-h11'),'pulses',6);
    bad('straight handle instead of arc',handle,get('half-h11').bar,0,mark[0]);
    bad('full width changed',handle,get('again-h11').panel,'wide',.32);
    bad('tilted door leaf',handle,get('half-h11').panel,'turn',-160);
    bad('door left ajar',handle,get('rest-h11').cur,'d',.1);
    bad('skipped slide',handle,get('between-h11').game,'z',H.y);
    bad('dropped entry cut',handle,get('between-h11').veil,'cut',0);
    bad('absent exit edge',handle,get('slit').inner,0,0);
    bad('screen repaired on switch',camera,get('court-feed').climate.words,'jobs',[]);
    bad('old feed identity changed',camera,get('court-feed').boardState,'shown',3);
    bad('rendered during outage',camera,get('lost-feed').climate,'drawn',0);
    bad('false chase',watch,v.beats[540/dt].track[0],2,'chase');
    bad('camera refresh as warning',images,photos.find(q=>q.step===31894),'eyes',photos[0].eyes);
    bad('lost slit warning',images,photos.find(q=>q.step===32281).eyes[0],'headStrong',0);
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
      const danger=patrol(v,p),panel=screen(v,p),roots=looking(v,p,ref);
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
  console.log(JSON.stringify(report));console.log('Verified Sentry XR',hash(report));
}
