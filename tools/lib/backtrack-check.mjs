// R739. Compare ordinary Touch Plus replays with the installed XR loop.
// Same exit, nine endings. No saved session, fast travel or forced event.
// node tools/lib/backtrack-check.mjs [sprint walk quiet shallow late read down glance linger]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {dt,per,hz,nav,rules,world,hash} from './listener-walk.mjs';
import {guardAt,separation,hiddenReach} from './listener-geometry.mjs';
import {onLink} from './scaffold-xr-check.mjs';
import {faces,front,names} from './trolley-keys.mjs';
import {route,routes,base,first,prefix,keys} from './backtrack-route.mjs';
import {play} from './backtrack-play.mjs';
import {stage,visit} from './backtrack-room.mjs';

const eq=assert.deepStrictEqual,{player:P,lamp:L,listener:E,catchR}=rules;
const round=v=>+v.toFixed(6),mm=v=>Math.round(v*1000);
const near=(a,b,why)=>assert(Number.isFinite(a)&&Math.abs(a-b)<1e-6,why+': '+a+' vs '+b);
const at=(v,t)=>v.beats[t/dt],frame=(v,label)=>v.frames.find(f=>f.label==='back-'+label);
const starts=293,light=JSON.parse(readFileSync('config/showcase.json')).look.bake.level;
const alarm='Broken: Motion sensor (Armour hall)',clear='Nothing broken right now.';
eq([L.lampR,L.seeTablet,catchR,E.touch,E.memory,E.hearRun,E.hearWalk,E.hearSneak,light,front,names],
  [4.5,14,1,.8,2.5,20,9,2.5,3,.032,keys]);
// Body steps including contact, last rule time, who, repair time, new hunts.
const outcomes={
  sprint:[19312,321.75,null,318.25,[]],
  walk:[18766,312.75,'lamp',-1,[312.25]],
  quiet:[19141,319,'listener',-1,[318.5]],
  shallow:[19312,321.75,null,-1,[]],
  late:[18391,306.5,'lamp',-1,[306]],
  read:[19591,326.5,'lamp',320.25,[305,322]],
  down:[20152,335.75,null,320.25,[305]],
  glance:[20152,335.75,null,320.25,[305]],
  linger:[19591,326.5,'lamp',320.25,[305,322]]
};
eq(Object.keys(outcomes),Object.keys(routes));

// Do not use night.js's grid walk, the node sight cache or a sample
// stride. Split the complete segment at every grid line; test a point
// strictly inside each nonzero interval. A corner alone has no width.
export function clearLine([x,z],[u,v]){
  const {NX,res}=nav,dx=u-x,dz=v-z,cuts=[0,1];
  if(!dx&&!dz)return true;
  for(const [a,d] of [[x,dx],[z,dz]])if(d){
    const lo=Math.min(a,a+d),hi=Math.max(a,a+d);
    for(let i=Math.floor(lo/res)+1;i*res<hi;i++)cuts.push((i*res-a)/d);
  }
  cuts.sort((a,b)=>a-b);
  for(let i=1;i<cuts.length;i++){
    if(cuts[i]-cuts[i-1]<=1e-12)continue;
    const t=(cuts[i]+cuts[i-1])*.5,j=Math.floor((z+dz*t)/res)*NX+Math.floor((x+dx*t)/res);
    assert(j>=0&&j<world.sight.length);
    if(world.sight[j])return false;
  }
  return true;
}

// Sense using the previous link and the current feet. Test contact
// using the new link instead. Neither operation uses reported distance.
function contacts(v){
  const mode=v.p.path,rows=[],changes=[],heard=[],touch=[],hunts=[],sight=[];
  let last=at(v,starts-dt).actors[2].heard,worst=0,prev=null;
  eq(last,265);
  for(let i=starts/dt;i<v.beats.length;i++){
    const b=v.beats[i],{t,guard,actors:a,input,noise,pace,tablet}=b,old=v.beats[i-1].actors;
    eq([t,b.step,b.phase,b.hidden,b.own,b.muffled,b.water,b.haze,b.flash,input.sw,input.bumps,input.throws,input.lures],
      [i*dt,t*hz,'free',-1,true,false,false,false,false,-1,[],[],[]]);
    eq(a.map(c=>[c.id,c.awake]),[['statue',false],['lamp',true],['listener',true]]);
    eq([input.x,input.y,input.tablet,input.flash],[...guard,tablet,false]);
    const feet=guardAt(...guard);eq(feet[0],b.node);
    const measure=j=>{
      const before=separation(onLink({...old[j],t:t-dt}),feet),after=separation(onLink({...a[j],t}),feet);
      worst=Math.max(worst,Math.abs(after.direct-a[j].direct),Math.abs(after.path-a[j].path));
      assert(worst<2**-37,'range at '+t);
      return [before,after];
    };
    const [l,m]=measure(1),[e,n]=measure(2);
    const line=clearLine(old[1].at,guard),seen=line&&(l.direct<=L.lampR||tablet&&l.direct<=L.seeTablet);
    eq([a[1].seen,a[1].mode==='chase'],[seen,seen],mode+' sight at '+t);
    if(seen)eq(a[1].last,b.node);
    const radius={still:0,run:E.hearRun,walk:E.hearWalk,sneak:E.hearSneak}[pace];assert(Number.isFinite(radius));
    eq(noise,radius?[{node:b.node,r:radius,loud:pace==='run',byPlayer:true,hide:-1,what:pace,self:true}]:[]);
    if(radius&&e.path<=radius){last=t;heard.push([t,pace,round(e.path),radius]);}
    eq([a[2].heard,a[2].heardHide],[last,-1],mode+' hearing at '+t);
    const fresh=['hunt','search'].includes(a[2].mode)&&t-last<=E.memory;
    const byLamp=seen&&m.direct<=catchR&&m.path<=catchR+hiddenReach;
    const byEar=fresh&&n.direct<=E.touch&&n.path<=E.touch+hiddenReach;
    const who=byLamp?'lamp':byEar?'listener':null;
    eq(b.events.filter(x=>x.type==='caught').map(x=>x.who),who?[who]:[],mode+' touch at '+t);
    if(who){
      const [a,b]=byLamp?[l,m]:[e,n];
      touch.push([t,who,...guard.map(round),...[a.direct,a.path,b.direct,b.path].map(round)]);
    }
    for(const ev of b.events)if(ev.type==='hunt')hunts.push([t,ev.who]);
    const pair=[a[1].mode,a[2].mode].join('/');
    if(prev!==pair){changes.push([t,pair]);prev=pair;}
    if(t>=321.75&&t<=322.25)sight.push([t,round(l.direct),line,tablet,seen,round(m.direct)]);
    rows.push([t,...[l.direct,l.path,m.direct,m.path,e.direct,e.path,n.direct,n.path].map(round),line,seen,last,who]);
  }
  const [,,who,,when]=outcomes[mode];
  eq(hunts,when.map(t=>[t,mode==='quiet'?'listener':'lamp']));
  eq(touch.length,Number(!!who));eq(heard.length>0,mode==='quiet');
  if(mode==='quiet')eq(heard[0][0],318.5);
  if(v.p.options.peek){
    const on=mode!=='down',long=mode==='linger'||mode==='read';
    eq(sight[0],[321.75,14.004184,true,on,false,13.700037]);
    eq(sight[1].slice(0,5),[322,13.700037,true,long,long]);
    eq(at(v,317).events.filter(e=>e.type==='giveup').map(e=>e.who),['lamp']);
  }
  return {callbacks:rows.length,heard,hunts,changes,touch,sight,worst,digest:hash(rows)};
}

function movement(v){
  const {p,steps}=v,mode=p.path,pace={},presses=[];
  eq(hash(p.rows.slice(0,prefix)),base);
  eq(v.uses,[[7831,'H13','in'],[8819,'H13','out'],[16555,'H10','in'],[17281,'H10','out']]);
  eq(v.changes.slice(4),[[16561,276,'entering',9],[16636,277.25,'hidden',9],
    [17296,288.25,'exiting',9],[17341,289,'free',-1]]);
  eq(v.frames.find(f=>f.label==='riser-alarm').words.lines.at(-1),alarm);
  eq(at(v,222.75).events,[{type:'fixed',job:'J3'}]);
  eq(hash(v.repair),'1ffa360d5cff48f5f5db1df80e0957f4add8da940be312fdcbf0468d5aff798e');
  let max=0,walked=0;
  for(let i=first;i<steps.length;i++){
    const [x,z,,,speed,phase,hide,torch,,use]=steps[i],prev=steps[i-1];
    const d=Math.hypot(x-prev[0],z-prev[1]),rate=speed==='still'?0:P[speed];
    eq([phase,hide,torch],['free',-1,false]);
    assert(d<=rate/hz+1e-6,'jump on '+mode+' '+(i+1));
    walked+=d;max=Math.max(max,d);pace[speed]=(pace[speed]??0)+1;
    if(use)presses.push(i+1);
  }
  const reached=steps.length>=p.tail.stop;
  const points=[['west',51.95,11.65,'still']];
  if(reached)points.push(['north-door',8.55,11.65,'run'],['cross-door',8.55,13.65,'run'],
    ['horse',8.55,18.25,'run'],['cannon',5.95,18.25,'run'],['align',5.95,23.35,'sneak'],['stop',.95,23.35,'still']);
  for(const [name,x,z,s] of points){
    const f=frame(v,name);near(f.x,x,name);near(f.z,z,name);eq(f.pace,s);
  }
  if(reached){
    near(walked,43.4+11.7+2.6+5,'route');
    eq(frame(v,'stop').focus,'J6');eq(presses.length,mode==='shallow'?181:242);
  }else eq(presses,[]);
  if(p.options.peek){
    const a=frame(v,'tablet-off'),b=frame(v,'turn-9');
    eq([a.k,b.k,a.x,a.z,a.tablet,b.tablet],[19372,19462,b.x,b.z,false,false]);
    near((a.look-b.look)*180/Math.PI,135,'look back');
  }
  return {max:round(max),walked:round(walked),pace,presses:presses.length,at:steps.at(-1).slice(0,2).map(round),
    milestones:points.map(([label])=>[label,frame(v,label).k])};
}
function buttons(v){
  const {panel,p}=v,mode=p.path,slight=mode==='shallow',delay=(p.options.delay??0)/hz;
  const done=outcomes[mode][3],slice=v.beats.filter(b=>b.t>=starts);
  const work=slice.filter(b=>b.input.fix!==-1);eq(work.map(b=>b.input.fix),work.map(()=>1));
  const covered=work.map(b=>b.t),cues=what=>slice.filter(b=>b.sounds.some(q=>q.what===what&&q.job==='J6')).map(b=>b.t);
  eq(cues('fault fixed'),done<0?[]:[done]);
  eq(cues('fixing'),covered.filter(t=>t!==done));
  eq(slice.at(-1).jobs,[['J3',222.75],['J6',done]]);
  if(!panel.length){eq(covered,[]);assert(v.report&&v.steps.length<p.tail.stop);return null;}
  const frames=new Map(v.frames.map(f=>[f.k,f])),by=new Map(panel.map(r=>[r.k,r]));
  eq(by.size,panel.length);
  const order=[],payments=[],peaks=keys.map(()=>0),phrases=[],signals=new Set();
  for(const a of panel){
    const {k,t,q,work,fixed,strobe,lamp,signal}=a,f=frames.get(k),ok=done>=0&&t>=done;
    const turn=ok?-1:Math.floor(work);
    eq([q.real,q.adopted,q.told,q.drawn,q.broken,q.turn,strobe,fixed],
      [true,false,true,false,!ok,turn,!ok,ok?done:-1]);
    eq(lamp,!ok&&t%1.2<.6?90:0);
    eq(signal,ok?'#30d060':t*2%1<.5?'#ff2a1a':'#400000');signals.add(signal);
    const prompt=ok?'':'Hold the ringed key: '+(turn+1)+' of 4 ('+(4-work).toFixed(1)+' s)';
    eq(f.prompt,prompt,mode+' instructions '+k);
    if(prompt!==phrases.at(-1))phrases.push(prompt);
    eq(q.parts.length,4);
    for(const [i,r] of q.parts.entries()){
      const [x,y,z]=faces[i],u=r.value;
      eq([r.body,r.back,r.kind,r.measured,r.to,r.ring],[keys[i]+'@J6',true,'button',true,(i+1)/4,i===turn]);
      assert(u>=-.002&&u<=0);near(u,-.002*r.local,'slide');peaks[i]=Math.max(peaks[i],-u);
      for(const [what,left,right] of [['cap',a.caps[i],[x-front+u,y,z]],['face',r.face,[x+u,y,z]],['out',r.looks,[1,0,0]]])
        left.forEach((n,j)=>near(n,right[j],what+' at '+k));
    }
    if(f.tablet){
      const {camera,cameras,name,sheet,lines,noPicture,jobs}=f.words;
      eq([camera,cameras,name,lines.at(-1),noPicture,jobs.map(o=>o.code)],
        [1,9,'Lobby',ok?clear:alarm,null,ok?[]:['J6']]);
      if(ok)eq(sheet,clear);
    }
  }
  for(const [i,key] of keys.entries()){
    const get=(tag,n='')=>by.get(p.tail[tag+'-'+key+n]);
    const h=get('hover'),s=get('short'),a=get('touch'),z=get('lift');
    const miss=slight&&i===3;
    eq([h.q.turn,s.q.turn,h.q.pressed,s.q.pressed,z.q.pressed,h.work,s.work,a.work,z.work],
      [i,i,-1,-1,-1,i,i,i,miss?i:i+1]);
    for(const [r,depth] of [[h,-22],[s,5],[a,miss?5:10]]){
      const [x,y,z]=faces[i];
      [x-depth/1000,y,z].forEach((e,j)=>near(r.tip[j],e,'finger on '+key));
      eq(mm(r.q.parts[i].fromRest),depth);
    }
    eq([a.q.pressed,a.q.use],[miss?-1:i,!miss]);
    for(let j=0;j<4;j++){
      const t=313.75+delay+i*1.25+j*dt,r=get('hold','-'+(j+1));
      eq([r.t,r.q.pressed,r.q.use,r.work],[t,miss?-1:i,!miss,miss?3:i+(j+1)*dt]);
      if(!miss)payments.push(t);
    }
    assert(miss?peaks[i]===0:peaks[i]>0);
    order.push([key,a.k,a.q.pressed,z.work]);
  }
  eq(covered,payments);eq(phrases.length,slight?13:17);
  eq(panel.at(-1).q.parts.map(t=>Math.abs(t.value)),[0,0,0,0]);
  const read=frame(v,'read-1');
  eq(!!read.words,mode!=='down');
  return {rows:panel.length,order,peaksMM:peaks.map(v=>round(v*1000)),covered,signals:[...signals],
    prompt:phrases.at(-1),sheet:read.words?.lines??null,digest:hash(panel)};
}

export function test(v){
  const {steps,beats,p,report}=v,mode=p.path,[count,end,who,fixed]=outcomes[mode];
  eq([steps.length,beats.length,beats.at(-1).t,v.end,report?.caughtBy??null],
    [count,Math.ceil(count/per),end,who?'caught':'night',who]);
  // jobs lists all faults that occurred, not just completed repairs.
  if(who){
    const n=fixed<0?1:2;
    eq([report.jobs,report.jobsFixed,report.win,report.reason,report.endT,count],
      [['J3','J6'],n,false,'caught',end,end*hz+1]);
    assert(report.line.endsWith('with '+n+' of 3 faults fixed.'));
  }
  return {mode,commands:p.commands,body:hash(steps),rules:hash(beats),session:v.state,
    steps:count,ticks:beats.length,result:report?.endT??null,end,who,fixed,
    motion:movement(v),patrol:contacts(v),panel:buttons(v)};
}

export function compare(all){
  const {sprint:a,shallow:b,glance:c,linger:d,down:e,read:f}=all;
  const common=(v,n)=>[v.steps.slice(0,n),v.beats.slice(0,Math.ceil(n/per))];
  const same=common(a,17696);
  for(const v of Object.values(all)){
    eq(common(v,17696),same);
    eq(v.p.rows.slice(0,prefix+12),a.p.rows.slice(0,prefix+12));
  }
  const fingers=structuredClone(a.p.rows),changed=[];
  for(const {i,k,label} of a.p.timeline)if(/^back-(touch|hold)-reset_key_enter/.test(label)){
    fingers[i].left.pos=b.p.rows[i].left.pos;changed.push(k);
  }
  eq(fingers,b.p.rows);eq(changed.length,5);
  eq(common(a,changed[0]-1),common(b,changed[0]-1));
  // Identical poses, stick turn and packet lengths. Only the two X
  // samples swap. The camera closes before or after a single rules tick.
  const released=v=>v.p.rows.map((r,i)=>{
    if(i<prefix)return r;
    const s=structuredClone(r);s.left.buttons[4]=0;return s;
  });
  const edges=v=>v.p.timeline.filter(r=>r.i>=prefix&&v.p.rows[r.i].left.buttons[4]).map(r=>r.k);
  for(const v of [c,d,f])eq(released(v),e.p.rows);
  eq([c,d,e,f].map(edges),[[19251,19320],[19251,19321],[],[19251,19372]]);
  eq(common(c,19319),common(d,19319));
  eq(c.steps.slice(19320,d.steps.length),d.steps.slice(19320));
  eq([at(c,322).tablet,at(d,322).tablet],[false,true]);
  eq(c.beats.filter(b=>b.t>=322).map(b=>b.actors),e.beats.filter(b=>b.t>=322).map(b=>b.actors));
  // After the shorter look the creature loses the light sooner, but
  // heads for the same last sighting. Do not equate that with seeing.
  const lost=[];
  for(let i=322/dt;i<d.beats.length;i++){
    const {actors,t}=d.beats[i],control=f.beats[i].actors;
    if(t>322&&t<323){
      eq([actors[1].seen,actors[1].mode,control[1].seen,control[1].mode],[false,'goto',true,'chase']);
      const restored=[actors[0],{...actors[1],seen:true,mode:'chase'},actors[2]];
      eq(restored,control);lost.push(t);
    }else eq(actors,control);
  }
  eq(lost,[322.25,322.5,322.75]);
  eq([d.report,f.report],[f.report,d.report]);
  return {identicalTo:17696,common:hash(same),changed,edges:[c,d,e,f].map(edges),
    before:hash(common(c,19319)),after:hash(d.steps.slice(19320)),lost};
}

export async function run(selected=Object.keys(routes)){
  const f=await stage(),all={},summary=[];
  for(const mode of selected){
    const v=await play(f.lib,route(mode)),proof=test(v);all[mode]=v;
    const r=await visit(f,v),vr=hash(r);
    eq([r.commands,r.steps,r.rules,r.body,r.events,r.seal,r.result],
      [proof.commands,proof.steps,proof.ticks,proof.body,proof.rules,proof.session,proof.result]);
    if(proof.who)eq(r.age.map(a=>[a[0],a[1]]),[0,1,6,18,42,84,85].map(t=>[t,+(t>=85)]));
    summary.push({proof,vr,restart:r.second});
    console.log('Backtrack',mode,vr,JSON.stringify(proof));
  }
  const joint=summary.length===Object.keys(routes).length?compare(all):null;
  console.log('Compared',hash({summary,joint}),JSON.stringify(joint));
  return {summary,joint};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);await run(args.length?args:undefined);
}
