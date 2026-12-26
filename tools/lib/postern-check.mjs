// R740. The player must actually outrun the Lamplighter. Start at the
// title, never move a creature, never load a saved game or call hide().
// node tools/lib/postern-check.mjs [early late walk wheel rim around gaze short check]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {map,world,nav,hz,per,dt,rules,hash} from './listener-walk.mjs';
import {guardAt,separation,hiddenReach} from './listener-geometry.mjs';
import {onLink} from './scaffold-xr-check.mjs';
import {clearLine} from './backtrack-check.mjs';
import {route,routes,fork,count,grip} from './postern-route.mjs';
import {play} from './postern-play.mjs';
import {stage,visit} from './postern-room.mjs';

const eq=assert.deepStrictEqual,round=n=>+n.toFixed(6);
const near=(a,b,note)=>assert(Math.abs(a-b)<1e-6,note+' '+a+' vs '+b);
const gap=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const at=(v,t)=>v.beats[t/dt],frame=(v,label)=>v.frames.find(f=>f.label==='box-'+label);
const {lamp:L,statue:S,player:P,listener:E,catchR}=rules,W=XR.way,H=nav.hides[10];
eq([H.code,H.node,H.entry,P.hideEnter,W.pull,W.aside,W.back,W.inside.push,L.lampR,L.seeTablet,
  S.seeDark,S.seeLit,catchR,hiddenReach],[ 'H11',2865,'quiet',1.2,.2,.18,.4,.15,4.5,14,8,30,1,1.2 ]);
// Last rules time, attacker or scheduled stop, completed entry, lamp reacquisition.
const result={
  early:[537,null,329,null],late:[325.25,'lamp',null,324.75],walk:[325.75,'lamp',null,325],
  wheel:[326,'lamp',null,325.5],rim:[326.25,'lamp',null,325.5],
  around:[537,null,333.25,null],gaze:[537,null,333.25,null],
  short:[537,'statue',null,null],check:[336.25,'lamp',333.25,null]
};
eq(Object.keys(result),Object.keys(routes));
const first=322,drop=532.25,done=[['J3',222.75],['J6',320.25]];
const cameras=map.jobs.find(j=>j.code==='J11');
eq([cameras.room,cameras.secs,cameras.loud,map.cams.length],['office',8,false,9]);

// A free guard is seen by the lamp along the exact continuous segment.
// The Statue and the tablet through cover use a different question:
// do the samples on a segment between navigation nodes cross a wall?
function nodeSight(a,b){
  if(a===b)return true;
  const x=world.X[a],z=world.Y[a],u=world.X[b]-x,v=world.Y[b]-z;
  const pieces=Math.max(2,Math.ceil(Math.hypot(u,v)/.1));
  for(let i=1;i<pieces;i++){
    const col=Math.floor((x+u*(i/pieces))/nav.res),row=Math.floor((z+v*(i/pieces))/nav.res);
    if(world.sight[row*nav.NX+col])return false;
  }
  return true;
}
function encounters(v){
  const mode=v.p.path,[end,who,inside,again]=result[mode],rows=[],seen=[],discover=[],touch=[],changes=[];
  let worst=0,last=-1,minimum=null,prior='';
  const expected=mode==='early'?[]:[[322,'lamp']];
  if(mode==='short')expected.push([532.75,'statue']);
  const hunts=[];
  for(let i=first/dt;i<v.beats.length;i++){
    const b=v.beats[i],{actors:a,guard,t,input,tablet,hidden,pace}=b,prev=v.beats[i-1].actors;
    const asleep=t<510,covered=inside!==null&&t>=inside,enter=inside!==null&&t>=inside-1.25&&!covered;
    const tag=mode+' '+t;
    eq([t,b.step,b.own,b.water,b.haze,b.muffled,b.flash,input.flash,input.fix,input.sw,input.bumps,input.throws,input.lures],
      [i*dt,t*hz,true,false,false,false,false,false,-1,-1,[],[],[]],tag);
    eq([input.x,input.y,input.tablet,input.leave,b.entering>0,hidden],[...guard,tablet,false,enter,covered?10:-1],tag);
    eq(a.map(c=>[c.id,c.awake]),[['statue',!asleep],['lamp',true],['listener',true]]);
    // The rules assume the entry node immediately; the camera and body
    // still make the full trip. Do not measure the rules to the camera.
    const feet=guardAt(...guard,enter||covered?10:-1);
    eq(feet[0],b.node,tag+' feet');
    const pair=j=>{
      const pre=separation(onLink({...prev[j],t:t-dt}),feet);
      const post=separation(onLink({...a[j],t}),feet);
      worst=Math.max(worst,Math.abs(post.direct-a[j].direct),Math.abs(post.path-a[j].path));
      assert(worst<2**-37,tag+' distance '+j+' '+worst);
      return [pre,post];
    };
    const [lamp,m]=pair(1),[ear]=pair(2);
    const line=covered?nodeSight(prev[1].node,b.node):clearLine(prev[1].at,feet.slice(1,3));
    const look=!covered&&line&&lamp.direct<=(tablet?L.seeTablet:L.lampR);
    const found=covered&&last<0&&tablet&&line&&lamp.direct<=L.seeTablet;
    if(found){last=10;discover.push([t,round(lamp.direct),round(lamp.path)]);}
    eq([a[1].seen,a[1].knows,a[1].mode==='chase',a[1].mode==='open'],[look,last,look,last>=0],tag+' lamp');
    eq(b.events.filter(e=>e.type==='found'),found?[{type:'found',who:'lamp',hide:H.code}]:[],tag+' discovery');
    if(look||last>=0)eq(a[1].last,b.node);
    if(t<344&&(!minimum||m.direct<minimum[1]))minimum=[t,m.direct,m.path,...guard];
    const radius={run:E.hearRun,walk:E.hearWalk,still:0}[pace];assert(Number.isFinite(radius));
    const step={node:b.node,r:radius,loud:pace==='run',byPlayer:true,hide:-1,what:pace,self:true};
    const noise=t===inside?[{node:H.node,r:E.hearSneak,loud:false,byPlayer:true,hide:10}]:radius?[step]:[];
    eq(b.noise,noise,tag+' noise');
    for(const s of noise)assert(ear.path>s.r,tag+' hearing');
    eq([a[2].heard,a[2].heardHide],[265,-1]);
    let statue=null,stone=false;
    if(!asleep){
      const [s,u]=pair(0),lit=tablet||!!nav.moon[b.node],ray=nodeSight(prev[0].node,b.node);
      const sees=!covered&&s.direct<=(lit?S.seeLit:S.seeDark)&&ray;
      eq([a[0].seen,a[0].knows],[sees,-1],tag+' statue');
      if(sees!==prev[0].seen)seen.push([t,sees,lit,round(s.direct),ray]);
      stone=sees&&u.direct<=catchR&&u.path<=catchR+hiddenReach;
      statue=[s.direct,s.path,u.direct,u.path,ray,sees];
    }
    const catches=covered?last===10&&m.path<=hiddenReach:
      enter?look&&m.path<=catchR+.5:look&&m.direct<=catchR&&m.path<=catchR+hiddenReach;
    const hit=stone?'statue':catches?'lamp':null;
    eq(b.events.filter(e=>e.type==='caught'),hit?[{type:'caught',who:hit}]:[],tag+' contact');
    for(const e of b.events)if(e.type==='hunt')hunts.push([t,e.who]);
    if(hit){
      const ab=stone?statue.slice(0,4):[lamp.direct,lamp.path,m.direct,m.path];
      touch.push([t,hit,covered,...ab.map(round)]);
    }
    const key=a[1].mode;
    if(prior!==key){prior=key;changes.push([t,key]);}
    rows.push([t,tablet,enter,covered,lamp.direct,lamp.path,m.direct,m.path,line,look,last,ear.path,statue]);
  }
  eq(hunts,expected);eq(discover.map(x=>x[0]),mode==='check'?[333.75]:[]);
  eq(seen.map(x=>x.slice(0,3)),mode==='short'?[[532.75,true,true],[534,false,false],[535,true,false]]:[]);
  eq(touch.map(x=>x.slice(0,3)),who?[[end,who,mode==='check']]:[]);
  eq(changes,mode==='early'?[[322,'patrol']]:[[322,'chase'],[322.25,'goto'],
    ...again?[[again,'chase']]:[[327,'search'],mode==='check'?[333.75,'open']:[337,'patrol']]]);
  if(mode==='check'){
    const before=at(v,336).actors[1];assert(before.direct<hiddenReach&&before.path>hiddenReach);
    eq([round(before.direct),round(before.path)],[1.16025,1.3353]);
  }
  if(v.p.options.lane===576)eq(round(at(v,324.75).actors[1].direct),4.633983);
  eq(rows[0].slice(0,2),[322,mode!=='early']);eq(round(rows[0][4]),13.700037);
  return {callbacks:rows.length,changes,minimum:minimum.map(round),touch,discover,hunts,seen,worst,digest:hash(rows)};
}

function walk(v){
  const {steps,p}=v,{path,move:m}=p,[,,hidden]=result[path];
  const start=steps[fork-1],rate=p.options.pace??'run',pace={},presses=[];
  near(start[0],.95,'start x');near(start[1],23.35,'start z');near(start[2],2*Math.PI,'north');
  let distance=0,max=0,into=0;
  for(let i=fork;i<steps.length;i++){
    const k=i+1,s=steps[i],prev=steps[i-1],d=gap(s.slice(0,2),prev.slice(0,2));
    const phase=!hidden||k<m.entry?'free':k<m.inside?'entering':'hidden';
    const speed=k<=m.west?rate:'still';
    eq(s.slice(4,8),[speed,phase,phase==='free'?-1:10,false],path+' motion '+k);
    if(s[9])presses.push(k);
    pace[speed]=(pace[speed]??0)+1;
    if(phase==='free'){
      assert(d<=(P[speed]??0)/hz+1e-6,path+' jump '+k);
      distance+=d;max=Math.max(max,d);
    }else{
      const q=steps[m.before-1],t=Math.min(1,(k-m.before)/(P.hideEnter*hz));
      near(s[0],q[0]+(H.x-q[0])*t,'entry x');near(s[1],q[1]+(H.y-q[1])*t,'entry z');into+=d;
    }
  }
  eq(presses,hidden?[m.full]:[]);
  eq(v.spots,[['H11',10,true],['H12',11,false]]);
  eq(v.uses,[[7831,'H13','in'],[8819,'H13','out'],[16555,'H10','in'],[17281,'H10','out'],
    ...hidden?[[m.full,'H11','in']]:[]]);
  eq(v.changes.slice(8),hidden?[[m.entry,hidden-1.25,'entering',10],[m.inside,hidden,'hidden',10]]:[]);
  const pivot=frame(v,'east'),lane=(p.options.lane??72)/hz;
  near(pivot.x,.95+lane,'east');near(pivot.z,23.35,'turn');
  if(steps.length>=m.west){
    near(distance,2*lane+500/hz,'route length');
    near(frame(v,'west').x,.95,'west');near(frame(v,'west').z,23.35-500/hz,'west');
  }
  return {lane:round(lane),pace,distance:round(distance),max:round(max),into:round(into),presses};
}
function hinge(v){
  const {p,beats}=v,m=p.move,[,,hidden]=result[p.path],short=!!p.options.short;
  const contacts=v.contacts.filter(c=>c.k>fork),calls=beats.filter(b=>b.t>=first&&b.input.hide!==-1);
  eq(calls.map(b=>[b.step,b.input.hide]),hidden?[[m.before,10]]:[]);
  const meetings=beats.filter(b=>b.t>=first&&b.events.some(e=>e.type==='hide'));
  eq(meetings.map(b=>[b.t,b.events,b.sounds.filter(x=>x.what==='in hiding')]),
    hidden?[[hidden,[{type:'hide',hide:H.code,forced:true}],[{what:'in hiding',spot:H.code,noisy:false}]]]:[]);
  if(!hidden&&!short){eq(contacts,[]);return null;}
  const width=W.aside*2,post=[grip[0]+width,grip[1],grip[2]];
  const edge=d=>[post[0]-Math.sqrt(width**2-d**2),post[1],post[2]+d];
  eq(contacts.map(c=>c.k),Array.from({length:m.release-m.grip+1},(_,i)=>m.grip+i));
  const travel=[];
  for(const [label,mm] of [['grip',0],['quarter',50],['half',100],['swing',150],['short',199],['hold',199],
    ['full',short?199:201],['spent',short?199:201],['release',short?199:201]]){
    const f=frame(v,label),c=contacts.find(a=>a.k===f.k),{cur:r,panel,bar,k}=f;
    const held=k<m.release,accepted=!short&&k>=m.full;
    eq([f.near,f.prompt,r.code,r.mode,r.kind,r.open,r.rest,r.need,r.held,r.spent,f.pulses],
      [true,'Left grip on the edge, pulled open: hide in here (Sentry box)','H11','in','shut',true,grip,W.pull,
        held,held&&accepted,4+Number(accepted)],label);
    eq([c.closed,c.opened,c.grab,c.use],[k===m.grip,!held,held,accepted&&k===m.full]);
    near(gap(c.grip,edge(mm/1000)),0,'hand '+label);
    near(r.d,Math.min(mm/1000,W.pull)-(held?0:W.pull/W.back/hz),'leaf '+label);
    near(gap(bar,edge(r.d)),0,'bar');near(gap(bar,post),width,'post');
    near(gap(panel.at,post.map((x,i)=>(x+bar[i])/2)),0,'panel centre');
    near(panel.turn+180,Math.asin(r.d/width)*180/Math.PI,'rotation');
    eq(panel.wide,width);travel.push([k,mm,round(r.d),round(panel.turn),c.use]);
  }
  eq(frame(v,'hold').k-m.short>=1,true);eq(frame(v,'hold').k%per,3);
  const sight=frame(v,'slit');
  if(hidden){
    eq([m.inside,m.before],[hidden*hz+1,(hidden-1.25)*hz]);
    eq([sight.cur.mode,sight.cur.need,sight.inner,sight.bar,sight.panel,sight.prompt],
      ['out',W.inside.push,[1.05,1.32,14.25],null,null,'Left grip on the edge, pushed open: get out']);
    near(v.turns[2][4]-v.turns[2][3],Math.PI,'face out');
  }else eq([sight.phase,sight.cur.mode,sight.cur.d,sight.inner],['free','in',0,null]);
  return {travel,contacts:contacts.length,call:calls[0]?.step??null,hidden,exit:sight.inner};
}
function jobs(v){
  const list=v.beats.filter(b=>b.t>=first),m=v.p.move,up=[],alert=[];
  for(const [code,t] of done)eq(at(v,t).events,[{type:'fixed',job:code}]);
  for(const b of list){
    const {t,step,tablet}=b,broken=t>=drop;
    const lit=(t===322&&v.p.path!=='early')||
      (v.p.path==='check'&&step>=m.light&&step<m.dark)||(step>=m.up&&step<m.lower);
    eq(tablet,lit,'tablet '+t);if(lit)up.push(t);
    eq(b.jobs,broken?[...done,['J11',-1]]:done);
    const alarm={job:'J11',x:cameras.x,z:cameras.y};
    eq(b.sounds.filter(x=>x.what==='fault'),broken?[{what:'fault',...alarm}]:[]);
    eq(b.sounds.filter(x=>x.what==='fault starts'),t===drop?[{what:'fault starts',...alarm}]:[]);
    if(t===drop){eq(b.events.map(e=>[e.type,e.job]),[['break','J11']]);alert.push(t);}
  }
  for(const a of v.panel)if(a.k>=fork)
    eq([a.work,a.fixed,a.strobe,a.lamp,a.signal,a.q.turn,a.q.pressed],[4,320.25,false,0,'#30d060',-1,-1]);
  return {alert,up,final:list.at(-1).jobs};
}
export function test(v){
  const mode=v.p.path,[end,who]=result[mode],{report:r}=v;
  eq([v.steps.length,v.beats.length,v.end,r?.caughtBy??null,v.beats.at(-1).t],
    [end*hz+1,end/dt+1,who?'caught':'night',who,end]);
  if(who){
    eq([r.endT,r.jobs,r.jobsFixed,r.win,r.reason],[end,end>=drop?['J3','J6','J11']:['J3','J6'],2,false,'caught']);
    assert(r.line.endsWith('with 2 of 3 faults fixed.'));
  }
  const motion=walk(v),door=hinge(v),patrol=encounters(v),tablet=jobs(v);
  return {mode,commands:v.p.commands,body:hash(v.steps),rules:hash(v.beats),session:v.state,steps:v.steps.length,
    ticks:v.beats.length,result:r?.endT??null,who,motion,door,patrol,tablet};
}
export function screen(r){
  const {pages,mode,draws}=r,[end,who,inside]=result[mode],later=end>=drop;
  const down=['No picture.','The camera server is down.'];
  for(const {k,t,cam,tile,shown,words,card,draws:n} of pages){
    const j=k<31803?0:k<31834?1:k<31967?2:3,dead=k>=31936;
    eq([cam,tile,shown,card],[j,String(j+1),Math.min(2,j),dead?down:null],mode+' camera '+k);
    assert(words[0].endsWith('Camera '+(j+1)+' of 9: '+['Lobby','Great Hall','Armour hall','Sculpture court'][j]));
    eq(words.at(-1),dead?'Broken: Cameras (Security office)':'Nothing broken right now.');
    eq(t>=drop,dead);eq(draws.filter(a=>a[0]<=k).length,n);
  }
  eq(draws.filter(a=>a[0]>=31742),later?[[31742,0,529],[31803,1,530],[31834,2,530.5]]:[]);
  eq(pages.filter(a=>a.k>=31742).map(a=>a.k),later?[31742,31802,31803,31833,31834,31894,31935,31936,31966,31967,32027]:[]);
  eq(r.starts.map(t=>t[0]),who?[19,20]:[19]);
  eq(r.inside?.[0]??null,inside?inside*hz+1:null);
  if(who){
    eq(r.ages.map(a=>[a[0],a[1]]),[0,1,6,18,42,84,85].map(age=>[age,Number(age>=85)]));
    eq(r.flickers.map(a=>a.slice(0,2)),who==='statue'?[10,15,18,24,27,32,35,41,44,50].map((k,i)=>[k,!!(i%2)]):[]);
  }
  return {pages:pages.length,draws:draws.length,first:r.inside?.[0]??null,restart:r.second};
}
export function compare(all){
  const {early:a,late:b,around:c,gaze:d,check:e,short:f}=all;
  const past=(v,k)=>[v.steps.slice(0,k),v.beats.slice(0,Math.ceil(k/per))];
  const common=hash(past(a,19319)),forked=hash(past(c,fork));
  for(const v of Object.values(all)){
    eq(hash(past(v,19319)),common);
    if(v!==a){eq(hash(past(v,fork)),forked);eq(v.p.rows.slice(0,count),c.p.rows.slice(0,count));}
  }
  const edit=(u,v,replace)=>{
    const changed=[];
    eq(u.p.rows.length,v.p.rows.length);
    for(const [i,z] of u.p.rows.entries()){
      const y=v.p.rows[i];if(JSON.stringify(z)===JSON.stringify(y))continue;
      const q=structuredClone(z);replace(q,y);eq(q,y);
      changed.push(u.p.timeline[i].k);
    }
    return changed;
  };
  const x=(q,y)=>{q.left.buttons[4]=y.left.buttons[4];};
  const close=edit(a,b,x),tablet=edit(c,e,x),pull=edit(c,f,(q,y)=>{q.left.pos=y.left.pos;});
  const gaze=edit(c,d,(q,y)=>{q.head=y.head;q.left.axes=y.left.axes;});
  eq(close,[19320,19321]);eq(tablet,[20016,20137]);eq(pull,[19909,19911,19912,19920,19921,19926,19931,19936,19941,19946]);
  eq(gaze.length,10);
  eq(hash(past(c,tablet[0]-1)),hash(past(e,tablet[0]-1)));
  eq(hash(past(c,pull[0]-1)),hash(past(f,pull[0]-1)));
  eq(a.steps.slice(19320,b.steps.length),b.steps.slice(19320));
  let miss=0;
  for(let i=fork;i<c.steps.length;i++)miss=Math.max(miss,gap(c.steps[i].slice(0,2),d.steps[i].slice(0,2)));
  assert(miss<1e-6);near((frame(d,'east').look-frame(c,'east').look)*180/Math.PI,75,'glance');
  const events=v=>v.beats.map(b=>[b.events,b.node,b.noise,b.actors.map(c=>[c.at,c.node,c.mode,c.seen,c.knows])]);
  eq(hash(events(c)),hash(events(d)));
  return {common,forked,close,tablet,pull,gaze,miss};
}
// Negative controls mutate copies of evidence only. Keep a failing
// move, bad detector or stale tile from silently passing as a new run.
function reject(v,r){
  const out=[],probe=(name,task)=>{assert.throws(task,assert.AssertionError);out.push(name);};
  const beat=(t,fn)=>{
    const beats=v.beats.slice();fn(beats[t/dt]=structuredClone(at(v,t)));return {...v,beats};
  };
  if(r.mode==='around'){
    const steps=v.steps.slice();steps[fork]=steps[fork].slice();steps[fork][0]+=.02;
    probe('jump',()=>walk({...v,steps}));
    probe('false use',()=>hinge({...v,contacts:v.contacts.filter(c=>c.k!==v.p.move.full)}));
    probe('wrong sight',()=>encounters(beat(322,b=>b.actors[1].seen=false)));
    probe('missing alarm',()=>jobs(beat(drop,b=>b.events=[])));
    const stale=structuredClone(r);stale.pages.at(-1).tile='3';probe('stale tile',()=>screen(stale));
  }
  if(r.mode==='check')probe('straight-line catch',()=>encounters(beat(336,b=>b.events.push({type:'caught',who:'lamp'}))));
  if(r.mode==='short')probe('missing flicker',()=>screen({...r,flickers:r.flickers.slice(2)}));
  return out;
}
export async function run(names=Object.keys(routes)){
  const f=await stage(),all={},summary=[];
  for(const mode of names){
    const v=await play(f.lib,route(mode)),proof=test(v),r=await visit(f,v),vr=hash(r);
    eq([r.commands,r.body,r.events,r.seal,r.steps,r.rules,r.result],
      [proof.commands,proof.body,proof.rules,proof.session,proof.steps,proof.ticks,proof.result]);
    const check={proof,vr,screen:screen(r),rejected:reject(v,r)};
    console.log('Postern',mode,hash(check),JSON.stringify(check));
    all[mode]=v;summary.push(check);
  }
  const joint=names.length===Object.keys(routes).length?compare(all):null;
  console.log('Compared',hash({summary,joint}),JSON.stringify(joint));return {summary,joint};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);await run(args.length?args:undefined);
}
