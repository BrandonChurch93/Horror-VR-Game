// Independent checks on local visits. The Node model predicts body
// positions and callbacks, but does not decide the expiry times, the action
// at a dead switch, or what it should say. Those are checked separately.
import assert from 'node:assert/strict';
import {missing,worker} from './static-night-package.mjs';
import {original} from './comfort-release.mjs';
import {bundled} from './packed-bank-observe.mjs';
import {digest,sha,atBody,size,small} from './locker-night.mjs';
import {routes,seeds,plan as forecast} from './breaker-plan.mjs';
import {world} from './tablet-watch-plan.mjs';

const eq=assert.deepEqual,copy=v=>JSON.parse(JSON.stringify(v)),sort=a=>a.slice().sort();
const near=(a,b,t=1e-9)=>assert(Number.isFinite(a)&&Math.abs(a-b)<t,a+' vs '+b);
const hex={tripped:'#301010',hot:'#fff2c0',rest:'#ff8a20',ready:'#3dff7a'};
// Keep the old error reproducible. A valid repair must say both things:
// the light is already out, but a press will still change the switch.
const missed='E: light off',explained='Power out · E: switch off';
const dead='E: light switch (the breaker is out)';
const stamps={
  timer:['ea110f7e080fe71751959fb57986c2e6d8f7425f42e3b1b49fa4bde75ec79d74',
    'bdf8c83b52d6971eb27e81aa60d6705fa8fe6add11cf545a1dc39cead157d7ba'],
  outage:['971f7bf901b7d59aadd1092293a90bb30437970878c6296a82bb41ae5e0eb2dc',
    '82d0725ccfefcb03727a06091a2a85aff832e86a45aac0e54a5eec763119c562'],
  idle:['062f577421fda03543f809028cba6c87b7eeeb64af25bd09095e7830917824f9',
    'ae61a891c71b025626d884bec4b05a4a3f96d1251efc9b829d879f67ef4e2142']
};
export function packageCheck(r,site){
  const {game,js,manifest,asset:entry}=site.site.release,legacy=game===original.game;
  const query={mode:'live',tier:'quest',seed:seeds[r.which]};
  eq([r.complete,r.game,r.plan.which,r.query,r.script,r.info,r.fresh,r.manifest,site.summary.manifest],
    [true,game,r.which,query,js,{...query,commit:game.slice(0,7)},{cookies:[],origins:[]},manifest,manifest]);
  eq([r.problems,r.console,r.blocked,r.trace.loss,r.trace.phases],[[],[],[],0,['title','night']]);
  eq(r.workers,['/'+(legacy?worker:bundled)]);
  eq(r.failed,legacy?[['/'+missing,'net::ERR_ABORTED']]:[]);
  const keys=r.requests.map(v=>v.key);
  // The only varying name on the repaired worker builds is the entry.
  // Its exact name and bytes are independently pinned by inspectBuild.
  if(legacy)eq(digest(sort(keys)),'57adc43a5db593533dc043e3b021fac027d0e979122ddf4b61bda99736d0cc88');
  else eq(digest(sort(keys.map(k=>k===entry?'_entry':k))),'9790c6a9880781350bc80616c4300455880a264046de434a37664b8052c8be3f');
  eq(keys[0],'index.html');eq(keys.filter(k=>k===entry).length,1);
  eq(r.requests.filter(q=>q.status!==200).map(q=>q.key),legacy?[missing]:[]);
  const server=[];
  for(const q of r.requests){
    const url=q.key==='index.html'?'/?'+new URLSearchParams(query):'/'+q.key;
    const file=q.key===missing?{type:'text/plain',b:Buffer.alloc(0)}:site.files.get(q.key);
    assert(file);
    eq([q.url,q.method,q.status,q.n,q.hash,q.type,q.rejected],
      [url,'GET',q.key===missing?404:200,file.b.length,sha(file.b),file.type,null],q.key);
    server.push([url,q.status]);
  }
  eq(sort(r.records),sort(server));
  return {requests:keys.length,missing:legacy?missing:null,manifest};
}
function compare(a,b,where){
  const {pose:u,...observed}=a,{pose:v,...expected}=b;
  eq([u[0],...u.slice(5)],[v[0],...v.slice(5)],where);
  for(let k=1;k<=4;k++)near(u[k],v[k]);
  eq(observed,copy(expected),where);
}
export function journey(r,plan,rules){
  const {which,base,trace:{keys,beats}}=r,stops=routes[which],seed=seeds[which];
  eq(r.plan,plan.head);
  // The callback precedes the body's prompt refresh. Only the *previous*
  // update can have left the new words in it. Match the original signed
  // trace after reversing precisely this one permitted text difference.
  const baseline=plan.beats.map((b,i)=>{
    const last=plan.beats[i-1];
    if(b.prompt!==explained)return b;
    assert(last?.dark&&last.latch&&!last.lit);
    eq(last.focus,['switch',13]);
    return {...b,prompt:missed};
  });
  eq(digest(plan.beats),plan.head.beats);
  eq([plan.head.stops,digest(baseline)],stamps[which]);
  eq([rules.dt,rules.player.walk,rules.hand.eye,rules.hand.use],[.25,2,1.62,1.3]);
  assert(Number.isSafeInteger(base)&&base>=0);
  const key=(type,value,phase,locked,steps,y=0)=>({type,value,phase,locked,steps,y,repeat:false,trusted:true});
  // Enter's release may fall on either side of pointer lock. Every key or
  // mouse event in the actual walks has to be locked and trusted.
  assert(typeof keys[1].locked==='boolean');
  eq(keys,[key('keydown','Enter','title',false,base),key('keyup','Enter','night',keys[1].locked,base),
    ...stops.flatMap(s=>s.events.map(([type,v,y])=>key(type,v,'night',true,base+s.body,y)))]);
  eq(r.frames.map(f=>f.name),stops.map(s=>s.name));eq(beats.length,stops.at(-1).rule);
  const path=[];
  for(const [i,v] of beats.entries()){
    const {seed:used,brain,speed,locked,steps,...measured}=v;
    eq([used,brain,speed,locked,steps,v.rule,v.t,v.pose[0],v.room],
      [seed,false,1,true,base+15*i,i+1,i*rules.dt,15*i,'office']);
    compare(measured,plan.beats[i],'callback '+(i+1));path.push(v.pose);
  }
  let wide=false,lastMs=-1;
  for(const [i,{a,b,name,jpg}] of r.frames.entries()){
    const {rule,photo}=stops[i],p=plan.frames[i];
    if(i&&rule-stops[i-1].rule>8)wide=false;
    if(photo)wide=true;
    const {width,height}=wide?size:small;
    eq([a.phase,a.seed,a.rule,a.time,a.night,a.brain,a.speed,a.locked,a.clock.steps],
      ['night',seed,rule,rule?(rule-1)*rules.dt:0,1,false,1,true,base+atBody(rule)],name);
    // The start record can precede the very first held night draw. Its
    // last draw can still be the title's. Never use it as a photograph.
    if(i===0){
      eq([rule,photo,name],[0,false,'start']);
      assert(Number.isFinite(a.clock.alpha)&&a.clock.alpha>=0&&a.clock.alpha<1);
    }else eq(a.clock.alpha,0,name+' must be held');
    eq(a.viewport,[width,height,width,height]);
    eq([a.player.room,a.player.hidden,a.player.holding,a.player.fixing,a.player.crouch,a.player.tablet,
      a.player.eye,a.order,a.tablet,a.said],['office',null,null,null,false,false,rules.hand.eye,plan.head.order,false,'']);
    eq(a.faults.map(j=>[j.code,j.brokeAt,j.fixedAt]),p.faults);eq(a.dark,p.dark);
    if(rule){
      compare(a.point,p,name);path.push(a.point.pose);
      eq([a.player.x,a.player.z,a.player.flashlight,a.prompt,a.events,a.sounds],
        [...p.pose.slice(1,3).map(v=>+v.toFixed(3)),p.flash,p.prompt,beats[rule-1].events,beats[rule-1].sounds],name);
    }else eq(a.point,null);
    if(a.prompt){
      eq(a.dom.length,1);
      const d=a.dom[0];
      eq([d.text,d.visible],[a.prompt,true]);
      if(photo)assert(d.inside&&d.rect[2]>0&&d.rect[3]>0);
    }else eq(a.dom,[]);
    assert(a.ms>=lastMs);eq([!!b,!!jpg],[photo,photo]);
    if(b){
      const held=o=>{const {clock:{pictures,...clock},ms,...other}=o;return {clock,...other};};
      eq(held(b),held(a),name+' moved while photographing');
      assert(b.ms>=a.ms&&b.clock.pictures>=a.clock.pictures);
    }
    lastMs=(b??a).ms;
  }
  path.sort((a,b)=>a[0]-b[0]);
  let metres=0;
  for(let i=1;i<path.length;i++){
    const [a,x,z]=path[i-1],[b,X,Z]=path[i];assert(b>a);
    const d=Math.hypot(x-X,z-Z);
    near(d,a>=atBody(2)&&b<=atBody(6)?(b-a)*rules.player.walk/60:0);
    metres+=d;
  }
  const last=path.at(-1),distance=Math.hypot(last[1]-25.8,last[2]-38.5);
  near(metres,2);assert(distance<=rules.hand.use);
  return {keys:keys.length,callbacks:beats.length,stops:r.frames.length,positions:path.length,
    through:last[0],metres:+metres.toFixed(6),distance:+distance.toFixed(6),photos:r.frames.filter(f=>f.jpg).length,
    route:digest(path),firstWake:beats.find(b=>b.awake.length)?.t??null,firstFault:beats.at(-1).faults};
}

const lighting=['light','lightout','click','snuff'];
const audible=['light on','light off','dead switch','breaker pops','light put out'];
const kind=e=>e.type==='light'?'on':e.type==='lightout'?e.by==='hand'?'off':'pop':
  e.type==='click'?e.why:'snuff';
const cue={on:'light on',off:'light off',pop:'breaker pops',resting:'dead switch',breaker:'dead switch'};
export function timing(r,rules){
  const {which,trace:{beats}}=r,timer=which==='timer',events=[],actions=[],early=[];
  const idle=which==='idle',release=idle?35:27.25;
  const {hold,cool}=rules.lights;
  eq([hold,cool,rules.dt],[25,45,.25]);
  // Derive user actions from the key record, not the reported deadlines.
  const presses=r.trace.keys.filter(k=>k.type==='keydown'&&k.value==='KeyE');
  const fire=presses.map(k=>{
    const f=r.frames.find(f=>f.a.clock.steps===k.steps);
    assert(f);eq(f.a.point.focus,['switch',13]);return f.a.rule+1;
  });
  const onAt=timer?1.75:10,cut=onAt+hold,reuse=cut+cool;
  const expected=timer?[[onAt,'on'],[cut,'pop'],[cut+.5,'resting'],[reuse-.25,'resting'],
    [reuse,'on'],[reuse+.25,'off'],[reuse+.5,'resting']]:
    idle?[[10,'on'],[35,'pop']]:[[10,'on'],[27.25,'off'],[27.5,'breaker']];
  for(const [i,b] of beats.entries()){
    eq([b.rule,b.t,b.sw],[i+1,i*rules.dt,fire.includes(i+1)?13:-1]);
    const tripped=!timer&&b.t>=27,raw=timer?(b.t>=onAt&&b.t<cut)||b.t===reuse:b.t>=onAt&&b.t<release;
    const end=timer&&b.t>=reuse?reuse+hold:b.t>=onAt?cut:0;
    const next=timer?(b.t>=reuse+.25?reuse+.25+cool:b.t>=cut?reuse:0):b.t>=release?release+cool:0;
    eq([b.latch,b.lit,b.dark,b.until,b.cool],[raw,raw&&!tripped,tripped,end,next],'electrical state at '+b.t);
    const logs=b.events.filter(e=>lighting.includes(e.type)),sounds=b.sounds.filter(e=>audible.includes(e.what));
    if(b.sw!==-1)actions.push(b.t);
    if(logs.length){
      eq(logs.length,1);const e=logs[0],k=kind(e);
      eq(e.room,'office');eq(b.sw,k==='pop'?-1:13);
      const sound={what:cue[k],room:'office'};
      if(e.type==='click')sound.why=e.why;
      eq(sounds,[sound]);events.push([b.t,k]);
      if(k==='resting'&&b.t<reuse)early.push(b.t-cut);
    }else eq(sounds,[]);
  }
  eq(events,expected);eq(actions,expected.filter(([,k])=>k!=='pop').map(([t])=>t));
  eq(beats.filter(b=>b.events.some(e=>e.type==='break')).map(b=>[b.t,b.events.find(e=>e.type==='break').job]),
    timer?[[35.75,'J4']]:[[27,'J1']]);
  const views=[],notices=[],held=[];
  for(const {name,a,b} of r.frames){
    const v=a.point,t=a.time,l=!!v?.lit,rest=!!v&&!v.latch&&t<v.cool;
    eq([a.lit,a.resting,a.dark],[l?['office']:[],rest?['office']:[],!!v?.dark]);
    const state=l?'hot':a.dark?'tripped':rest?'rest':'ready';
    if(!a.rule)continue;
    eq([a.band.visible,a.band.glow,a.band.rgb],[true,1,hex[state]],name);
    [25.8,1.30,38.5].forEach((x,i)=>near(a.band.centre[i],x,1e-5));
    if(a.dark){
      eq(v.focus,['switch',13]);eq(a.dom.length,1);
      const d=a.dom[0];
      eq([a.prompt,d.text,v.prompt,d.visible,d.inside,a.said],[v.prompt,v.prompt,v.prompt,true,true,'']);
      assert(d.rect[2]>0&&d.rect[3]>0);
      if(v.latch)assert([missed,explained].includes(d.text),'incorrect outage action: '+name);
      else eq(d.text,dead);
    }
    if(idle&&t>=27){
      // The visible element is sampled at *every* tick, not inferred
      // from the two boundary pictures. Check its location as well.
      eq(v.focus,['switch',13]);eq(a.dom.length,1);
      const d=a.dom[0];
      eq([d.visible,d.inside,d.text,a.said,a.dark,l,v.sw],[true,true,a.prompt,'',true,false,-1]);
      assert(d.rect[2]>0&&d.rect[3]>0);
      held.push({rule:a.rule,t,text:d.text,latch:v.latch,cool:v.cool});
    }
    if(!b)continue;
    const command={hot:'E: light off',ready:'E: light on',rest:'E: light switch (the breaker is resting)',
      tripped:'E: light switch (the breaker is out)'}[state];
    const facing=!!v.focus;
    if(facing)eq(v.focus,['switch',13]);
    if(a.dark&&facing&&v.latch){
      // Off is a real action, but by itself it tells us nothing about the
      // loss of power. Do not require a dead-switch cue for a live latch.
      if(a.prompt!==explained)
        notices.push({name,t,latched:true,shown:a.prompt,missing:'outage explanation'});
    }else eq(a.prompt,facing?command:'',name);
    views.push({name,t,rule:a.rule,state,facing,power:!a.dark,lit:l,latched:v.latch,words:a.prompt,band:a.band.rgb});
  }
  const result={events,views,notices,actions};
  if(timer){
    eq(early,[.5,44.75]);
    result.elapsed={on:events[1][0]-events[0][0],lastRefusal:early.at(-1),rest:events[4][0]-events[1][0]};
    eq(result.elapsed,{on:hold,lastRefusal:cool-rules.dt,rest:cool});
  }else if(idle){
    eq(held.length,34);
    for(const [i,h] of held.entries()){
      eq([h.rule,h.t,h.latch,h.cool],[109+i,27+i*rules.dt,i<32,i<32?0:80]);
      eq(h.text,i<32?held[0].text:'E: light switch (the breaker is out)');
    }
    const first=held.findIndex(h=>h.text===(h.latch?explained:dead));
    assert(first>=0);
    result.wait={samples:held.length,firstNotice:held[first].t,withoutNotice:first,
      seconds:held[first].t-held[0].t,coolUntil:held.at(-1).cool,trace:digest(held)};
  }else{
    result.power=beats.filter(b=>b.t>=26.75).map(b=>[b.t,b.latch,b.lit,b.dark,b.sw,b.cool]);
    eq(result.power,[[26.75,true,true,false,-1,0],[27,true,false,true,-1,0],
      [27.25,false,false,true,13,72.25],[27.5,false,false,true,13,72.25]]);
  }
  return result;
}

// Independent control on the pressed visit. Predict when the prompt
// would change without E using the keyboard body in Node. Only the
// separate idle browser visit provides screen evidence of the wait.
export async function handsOff(site,original){
  const data={...await world(site),release:site.release},{dt,lights:{hold,cool}}=data.rules;
  const a=original.frames.find(v=>v.dark),on=original.beats.find(v=>v.lit);
  eq([a.t,a.rule,on.t,a.latch,a.lit],[27,109,10,true,false]);
  const tail=(on.t+hold-a.t)/dt;
  assert(Number.isInteger(tail)&&tail>0);
  const path=routes.outage.filter(v=>v.rule<a.rule).concat(Array.from({length:tail+2},(_,i)=>({
    rule:a.rule+i,body:atBody(a.rule+i),name:'wait'+i,photo:false,events:[]
  })));
  const later=forecast(data,'outage',seeds.outage,path);
  eq(later.beats.slice(0,a.rule),original.beats.slice(0,a.rule));
  const rows=later.frames.filter(f=>f.rule>=a.rule);
  eq(rows.length,tail+2);eq(rows[0],a);
  for(const [i,f] of rows.entries()){
    const before=i<tail;
    eq([f.t,f.rule,f.pose.slice(1),f.focus,f.sw,f.faults,f.latch,f.lit,f.dark,f.until,f.cool],
      [a.t+i*dt,a.rule+i,a.pose.slice(1),['switch',13],-1,a.faults,before,false,true,on.t+hold,before?0:on.t+hold+cool]);
    eq(later.beats[f.rule-1].events.filter(e=>lighting.includes(e.type)),i===tail?[{type:'lightout',room:'office'}]:[]);
    if(before){eq(f.prompt,a.prompt);assert([missed,explained].includes(f.prompt));}
    else eq(f.prompt,dead);
  }
  const first=rows.find(f=>f.prompt===(f.latch?explained:dead));
  assert(first);
  return {onlyInNode:true,trace:digest(later.beats),start:a.t,on:on.t,shutoff:rows[tail].t,
    firstNotice:first.t,wait:first.t-a.t,withoutNotice:rows.indexOf(first),coolUntil:rows.at(-1).cool};
}
