// R741. The same night, from title to the broken recorder and both dawns.
// node tools/lib/redial-check.mjs [open edge rush walk beam early wait shallow stay locker unfixed]
// No time skip or save. The clock, patrols, contacts and outcomes are outputs.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {clockText} from '../../src/game/session.js';
import {hz,per,dt,rules,map,hash,nav} from './listener-walk.mjs';
import {guardAt,separation,near,hiddenReach} from './listener-geometry.mjs';
import {onLink} from './scaffold-xr-check.mjs';
import {play} from './redial-play.mjs';
import {route,routes,prefix,count,from,dawn} from './redial-route.mjs';
import {stage,visit} from './redial-room.mjs';

const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),mm=x=>Math.round(1000*x);
const gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const frame=(v,label)=>v.frames.find(f=>f.label==='redial-'+label);
const {office}=JSON.parse(read('data/rooms.json')),W=XR.way;
const [box,locker]=[10,21].map(k=>map.hides[k]),grab=office.own_things.find(t=>t.code==='H22').grip;
const J=map.jobs.find(j=>j.code==='J11'),restart=office.own_things.find(t=>t.code===J.code);
const {player:P,listener:E,hand:{body:R}}=rules,clear=read('data/free.u8');
const first=537,failed=532.25;
// Last callback time, first contact, last repair time (not a scheduled result).
const result={
  open:[539,null,-1],edge:[539,null,-1],rush:[565.25,null,561.5],walk:[577.25,null,573.5],
  beam:[552.75,'statue',-1],early:[594.25,null,590.5],wait:[595.5,'listener',-1],
  shallow:[565.25,null,-1],stay:[627.5,'statue',561.5],
  locker:[719.75,null,561.5],unfixed:[719.75,null,-1]
};
eq(Object.keys(routes),Object.keys(result));
eq([box.code,locker.code,grab,clear.length,W.pull,W.grip,W.inside.push,XR.fix.in,J.secs,J.loud],
  ['H11','H22',[21.38,1.02,39.15],nav.NX*nav.NY,.2,.14,.15,.006,8,false]);
eq(restart.move,[{axis:'z',body:'recorder_restart',from:0,grip:[0,0,.02],kind:'slide',to:-.002}]);
const H=[['J3',222.75],['J6',320.25]];
const safe=(x,z)=>[-R,R].every(a=>[-R,R].every(b=>
  clear[Math.floor((z+b)/nav.res)*nav.NX+Math.floor((x+a)/nav.res)]===1));
const doors=['D15','D20'].map(name=>map.doors.find(d=>d.code===name));
eq(doors.map(d=>[d.a,d.b,d.wall]),[['sculpture','armour','h'],['office','sculpture','v']]);
const blank=Array(7).fill(0);
function motion(v){
  const {steps:g,p}=v,{options:o,back:L,path}=p,go=!o.edge&&!o.open,delay=o.wait??0;
  const start=32281+delay,freed=start+45,into=34501,hide=34576;
  const pulse=[],passed=[],clicks=[],runs={run:0,walk:0,sneak:0};
  let [x,z]=g[from-1],metres=0,sneak=0,error=0;
  eq([x,z,g[from-1][5],g[from-1][6],L['leave-start'],L['leave-free']],
    [box.x,box.y,'hidden',10,start,freed]);
  for(let k=from+1,i=count;k<=g.length;k++){
    while(p.timeline[i].k<k)i++;
    const [a,b,yaw,,pace,phase,index,torch,tablet,use]=g[k-1],row=p.rows[i],c=row.left;
    const [u,w]=c.axes.slice(2),speed=Math.hypot(u,w),id=path+' step '+k;
    const zone=!go||k<start?'hidden':k<freed?'exiting':!o.locker||k<into?'free':k<hide?'entering':'hidden';
    const up=k>=L['screen-j11']&&k<L['close-j11'];
    eq([phase,index,torch,tablet],[zone,zone==='free'?-1:o.locker&&k>=into?21:10,
      !!o.beam&&k>=L['side-box-start'],up],id);
    if(use)pulse.push(k);
    if(c.buttons[3]&&k===p.timeline[i-1].k+1)clicks.push(k);
    if(speed){
      const rate=speed===.5?'sneak':o.walk?'walk':'run',d=P[rate]/hz;
      eq([phase,g[k-2][5],pace,speed],['free','free',rate,rate==='sneak'?.5:1],id);
      // Re-integrate raw stick axes. A half tilt selects sneak; speed is
      // then normalized, not halved again. Test both axes against free.u8.
      x+=d*(u*Math.cos(yaw)+w*Math.sin(yaw))/speed;assert(safe(x,z),id+' x');
      z+=d*(w*Math.cos(yaw)-u*Math.sin(yaw))/speed;assert(safe(x,z),id+' z');
      runs[rate]++;if(rate==='sneak')sneak+=d;else metres+=d;
      for(const door of doors){
        const h=door.wall==='h',j=h?1:0,edge=h?door.y:door.x;
        if(g[k-2][j]>=edge||[x,z][j]<edge)continue;
        const cross=h?x:z,gap=door.w/2-Math.abs(cross-(h?door.x:door.y))-R;
        assert(gap>0,id+' door post');passed.push([door.code,k,round(cross),round(gap)]);
      }
    }else{
      eq(pace,'still',id);
      if(zone==='exiting'){
        const t=(k-start+1)/45;x=box.x+(box.ex-box.x)*t;z=box.y+(box.ey-box.y)*t;
      }else if(zone==='entering'){
        const t=Math.min(1,(k-into+1)/(P.hideEnter*hz)),[u,w]=g[into-2];
        x=u+(locker.x-u)*t;z=w+(locker.y-w)*t;
      }
    }
    const diff=gap([x,z],[a,b]);near(diff,0,id);error=Math.max(error,diff);
  }
  const pathUse=go?[[L['push-away'],'H11','out']]:[];
  if(o.locker)pathUse.push([L['pull-last'],'H22','in']);
  eq(v.uses,[[7831,'H13','in'],[8819,'H13','out'],[16555,'H10','in'],[17281,'H10','out'],[19909,'H11','in'],...pathUse]);
  eq(v.changes.slice(10),go?[[start,538+delay/hz,'exiting',10],[freed,538.75+delay/hz,'free',-1],
    ...o.locker?[[into,575,'entering',21],[hide,576.25,'hidden',21]]:[]]:[]);
  const clicksExpected=['side-box-start','past-plinth-start','approach-restart-start'].map(k=>L[k]).filter(k=>k<=g.length);
  eq(clicks,o.walk?[]:clicksExpected);
  eq(passed.map(a=>a[0]),go?['D15','D20']:[]);
  if(go&&!o.walk)eq(passed.map(x=>x[1]),[32680+delay,33024+delay]);
  if(go&&!o.beam){
    eq([runs.run,runs.walk,runs.sneak],[o.walk?0:713,o.walk?1426:0,o.locker?364:0]);
    near(metres,2852/hz);near(sneak,o.locker?364/hz:0);
    near(gap(g[L['stop-restart']-1].slice(0,2),[25.3,37.45-44/hz]),0);
  }
  const button=go&&!o.shallow&&!o.beam,down=L['short-j11']+1;
  // At step t*hz+1 the adapter reads Use before the rules have
  // credited that final quarter second or changed the active job.
  const end=path==='wait'?g.length:result[path][2]*hz+1;
  eq(pulse,[...go?[L['push-away']]:[],...button?Array.from({length:end-down+1},(_,i)=>down+i):[],
    ...o.locker?[L['pull-last']]:[]],path+' actual use edges and hold');
  return {metres:round(metres),sneak:round(sneak),runs,passed,error,clicks,use:pulse.length};
}
function grips(v){
  const {options:o,back:L}=v.p,exit=[],entry=[];
  for(const [key,d] of [['grip-out',0],['push-one',50],['push-two',100],['push-short',149],['hold-short',149],['push-away',o.edge?149:151]]){
    const f=frame(v,key),s=f.cur,k=f.k,c=v.contacts.find(a=>a.k===k);
    const paid=!o.open&&d>W.inside.push*1000;
    eq([f.prompt,f.phase,s.mode,s.code,s.need,s.rest,s.held,s.spent,f.pulses],
      ['Left grip on the edge, pushed open: get out','hidden','out','H11',.15,[1.05,1.32,14.25],!o.open,paid,5+Number(paid)],key);
    eq(mm(s.d),o.open?0:Math.min(d,150));eq(v.p.rows[f.i].left.buttons[1],Number(!o.open));
    if(!o.open){
      assert(c,key);eq([c.use,c.grab,c.closed],[paid,true,key==='grip-out']);
      near(gap(c.grip,[1.05,1.32,14.25+d/1000]),0,key);
    }else assert(!c?.use);
    exit.push([k,d,mm(s.d),s.spent]);
  }
  assert(frame(v,'push-short').t<frame(v,'hold-short').t);
  if(o.locker){
    assert(frame(v,'pull-199').t<frame(v,'wait-short').t);
    for(const [key,d] of [['miss-locker',0],['arrive-closed',0],['take-locker',0],['pull-50',50],['pull-100',100],
      ['pull-150',150],['pull-199',199],['wait-short',199],['pull-last',201]]){
      const f=frame(v,key),a=v.contacts.find(c=>c.k===f.k),s=f.cur;
      assert(a&&s,'missing locker contact at '+key);
      const paid=d>200,held=f.k>=L['take-locker'],outside=key==='miss-locker';
      eq([s.code,s.need,s.rest,s.held,s.spent,s.mode,f.pulses,a.grab,a.closed,a.use],
        ['H22',.2,grab,held,paid,'in',6+Number(paid),true,outside||key==='take-locker',paid],key);
      const width=W.aside*2,edge=x=>[grab[0]-width+Math.sqrt(width**2-x**2),grab[1],grab[2]-x];
      const pos=edge(d/1000);if(outside)pos[0]+=.141;
      near(gap(a.grip,pos),0,key);near(s.d,Math.min(W.pull,d/1000),key);
      near(gap(f.bar,edge(s.d)),0,key);near(f.panel.turn,Math.asin(s.d/width)*180/Math.PI,key);
      entry.push([f.k,d,mm(s.d),held,paid]);
    }
    eq([frame(v,'open-again').cur.held,frame(v,'behind-slat').opening.i],[false,21]);
  }
  return {exit,entry};
}
function button(v){
  const {path,options:o,back:L}=v.p,[end,,fixed]=result[path];
  const miss=frame(v,'short-j11'),samples=[],work=[],signals=new Set();
  if(miss){
    const full=!o.shallow;
    for(let i=0;i<=32;i++){
      const key=i?'work-j11-'+i:'short-j11',k=L[key];
      if(k>v.steps.length)break;
      const f=frame(v,key),a=v.press.find(c=>c.k===k),depth=i&&full?8:5;
      const use=depth/1000>=XR.fix.in&&i<32,paid=full?i*dt:0,blind=paid<8;
      assert(a&&f,key);eq([k,a.t,f.phase,f.pace,f.tablet],[miss.k+i*per,miss.t+i*dt,'free','still',false]);
      eq([a.body,a.real,a.drawn,a.back,a.pressed,a.use,a.worked,a.broken,a.blind,a.fixed],
        ['recorder_restart@J11',true,false,true,use?0:-1,use,paid,blind,blind,blind?-1:fixed],key);
      for(const side of ['left','right']){
        const h=v.p.rows[f.i][side];eq([h.buttons,h.axes.slice(2)],[blank,[0,0]]);
      }
      eq(a.tip.map(mm),[25400,1250,36200-depth]);near(a.depth,J.wy-a.tip[2],key+' fingertip');
      assert(a.value>=restart.move[0].to&&a.value<=0);
      eq(a.value<0,use,key+' spring');near(gap(a.at,[25.4,1.25,36.18+a.value]),0,key);
      eq(a.signal==='#30d060',!blind);signals.add(a.signal);
      eq(f.prompt,blind?'Hold the recorder button until the timer ends ('+(8-paid).toFixed(1)+' s)':'',key);
      samples.push([k,a.t,depth,round(-1000*a.value),a.worked,a.signal]);
    }
    eq(samples.length,path==='wait'?4:33);
    if(path!=='wait'){
      const a=v.press.find(s=>s.k===L['release-j11']);eq([a.value,a.use,a.pressed],[0,false,-1]);
    }
  }
  const series=v.beats.slice(failed/dt);eq(v.jobs.length,series.length);
  for(const [i,b] of series.entries()){
    const {t,step,input}=b,paid=miss&&!o.shallow?Math.max(0,Math.min(t-miss.t,J.secs)):0;
    const at=paid===J.secs?fixed:-1;
    eq([v.jobs[i].slice(0,5),b.jobs],[[t,paid,at,at<0,true],[...H,['J11',at]]],path+' job '+t);
    if(t>first){
      const act=!!miss&&!o.shallow&&t>miss.t&&t<=miss.t+8;
      eq(input.fix,act?2:-1,path+' callback '+t);
      eq(b.sounds.filter(s=>s.what==='fault'),at<0?[{what:'fault',job:'J11',x:J.x,z:J.y}]:[]);
      if(act)work.push(step);
    }
  }
  eq(work.length,fixed>=0?32:path==='wait'?4:0);
  eq(v.jobs.at(-1)[0],end);
  return {ticks:work.length,first:work[0],last:work.at(-1),fixed,samples:samples.length,
    travel:Math.max(0,...samples.map(q=>q[3])),signals:[...signals],trace:hash(samples)};
}
function patrol(v){
  const {path,options:o}=v.p,[end,who,done]=result[path],hunts=[],hits=[],fixed=[],through=[],seen=[];
  const release=538+(o.wait??0)/hz,escaped=!o.open&&!o.edge,events=[];
  const hunt=['chase','goto','search','hunt','open'];
  let closest=null;
  for(let i=first/dt+1;i<v.beats.length;i++){
    const b=v.beats[i],{actors,guard,hidden,t,step,input,entering}=b,[stone,lamp,ear]=actors;
    const id=path+' '+t,cover=!escaped||t<release+.75?10:o.locker&&t>=576.25?21:-1;
    const enteringNow=!!o.locker&&t>=575&&t<576.25;
    eq([step,t,b.own,b.muffled,b.haze,b.water,b.hidden,entering>0,input.leave,input.hide],
      [i*per,i*dt,true,false,false,false,cover,enteringNow,escaped&&t===release,o.locker&&t===575?21:-1],id);
    eq([input.x,input.y,input.bumps,input.lures,input.throws,input.sw],[...guard,[],[],[],-1],id);
    // On the last exit callback H11's navigation point is still in
    // use even though 'unhide' has already cleared the hidden index.
    const feet=guardAt(...guard,escaped&&t===release+.75?10:enteringNow?21:cover);
    eq(feet[0],b.node,id+' foot cell');
    for(const a of actors){
      const q=separation(onLink({...a,t}),feet);near(q.path,a.path,id+' route');near(q.direct,a.direct,id+' line');
    }
    if(cover===21&&(!closest||stone.direct<closest[1]))closest=[t,stone.direct,stone.path];
    const lit=v.jobs[i-failed/dt][5],free=hidden<0&&!enteringNow,nearDoor=hidden>=0;
    const caught=(a,blocked)=>!blocked&&(nearDoor?a.knows===hidden&&a.path<=hiddenReach:
      enteringNow?hunt.includes(a.mode)&&a.seen&&a.path<=rules.catchR+.5:
      a.seen&&a.direct<=rules.catchR&&a.path<=rules.catchR+hiddenReach);
    const fresh=hunt.includes(ear.mode)&&t-ear.heard<=E.memory;
    const touched=fresh&&(free?ear.direct<=E.touch&&ear.path<=E.touch+hiddenReach:
      enteringNow?ear.path<=E.touch:ear.path<=hiddenReach&&ear.heardHide===hidden);
    const hit=caught(stone,lit)?stone:caught(lamp,false)?lamp:touched?ear:null;
    eq(b.events.filter(e=>e.type==='caught'),hit?[{type:'caught',who:hit.id}]:[],id+' first contact');
    if(hit)hits.push([t,hit.id,round(hit.direct),round(hit.path),hit.heard]);
    if(stone.seen!==v.beats[i-1].actors[0].seen)seen.push([t,stone.seen]);
    for(const e of b.events){
      if(e.type==='hunt')hunts.push([t,e.who]);
      if(e.type==='fixed')fixed.push([t,e.job]);
      if(e.type==='unhide'||e.type==='hide')through.push([t,e.type,e.hide??null]);
      events.push([t,e]);
    }
  }
  eq(through,escaped?[[release+.75,'unhide',null],...o.locker?[[576.25,'hide','H22']]:[]]:[]);
  eq(fixed,done>=0?[[done,'J11']]:[]);
  eq(hunts,who?[[{beam:539.25,wait:592.25,stay:625.5}[path],who]]:[]);
  eq(hits.map(a=>a.slice(0,2)),who?[[end,who]]:[]);
  if(path==='wait'){
    eq(hits[0][4],594);
    const heard=v.beats[592.25/dt];eq([heard.noise[0].what,heard.noise[0].r,heard.actors[2].heard],['run',E.hearRun,592.25]);
  }
  if(path==='beam')eq([v.beats[539.25/dt].flash,seen[0]],[true,[539.25,true]]);
  return {hunts,hits,seen,closest:closest?.map(round),events:hash(events)};
}
export function test(v){
  const {p,report:r}=v,{path,rows}=p,[end,who,fixed]=result[path];
  eq([hash(rows.slice(0,count)),p.timeline[count-1].k,hash(v.steps.slice(0,from)),hash(v.beats.slice(0,first/dt+1))],
    [prefix,from,'06e7053d29dbf9442cd362c53c7abd5c83443997eb4a31ac3282dc32c9941074',
     '3eb740c337334893ec68c047bcd7de64a48112d2e0eaee38dc86b74869cf3351'],path+' from title');
  eq([v.end,v.beats.at(-1).t,v.steps.length,r?.caughtBy??null],
    [who?'caught':p.options.locker?'dawn':'night',end,who?end*hz+1:p.timeline.at(-1).k,who]);
  if(r){
    eq([r.jobs,r.endT,r.jobsFixed,r.win,r.reason],[['J3','J6','J11'],end,fixed>0?3:2,path==='locker',
       who?'caught':fixed>0?'dawn':'jobs left broken']);
    if(!who)eq([v.steps.length,v.beats.length],[dawn,2880]);
  }
  return {path,commands:p.commands,steps:v.steps.length,ticks:v.beats.length,body:hash(v.steps),rules:hash(v.beats),
    motion:motion(v),grip:grips(v),recorder:button(v),patrol:patrol(v),report:r?.line??null};
}
export function screen(r,p){
  const {mode,draws,pages}=r,[,caught,fixed]=result[mode],L=p.back;
  const late=pages.filter(a=>a.k>=from),before=pages.filter(a=>a.k<from);
  eq(before.map(q=>q.k),[31742,31802,31803,31833,31834,31894,31935,31936,31966,31967,32027]);
  const shown=!!L['screen-j11']&&L['screen-j11']<r.steps;
  const after=shown?['screen-j11','check-court','switch-j11','check-next'].map(n=>L[n]):[];
  eq(late.map(q=>q.k),after,mode+' tablet visible');
  const block=['No picture.','The camera server is down.'];
  for(const q of pages){
    const {k,t}=q,cam=k<31803?0:k<31834?1:k<31967?2:k<L['switch-j11']||k<from?3:4;
    const blind=t>=failed&&(fixed<0||t<fixed);
    eq([q.cam,q.tile,q.shown,q.card,q.draws],[cam,String(cam+1),blind?k<from?2:-1:cam,blind?block:null,
      draws.filter(x=>x[0]<=k).length],mode+' feed '+k);
    eq(q.words,[clockText(t,rules.night)+'    Camera '+(cam+1)+' of 9: '+map.cams[cam].name,
       blind?'Broken: Cameras (Security office)':'Nothing broken right now.'],mode+' words '+k);
  }
  eq(draws.filter(q=>q[0]>=31742),[[31742,0,529],[31803,1,530],[31834,2,530.5],
    ...shown&&fixed>0?[0,2].map(j=>[late[j].k,late[j].cam,late[j].t]):[]]);
  eq(r.starts.map(a=>a[0]),caught||p.options.locker?[19,20]:[19]);
  if(caught){
    eq(r.ages.map(a=>a.slice(0,2)),[0,1,6,18,42,84,85].map(i=>[i,Number(i>=85)]));
    eq(r.flickers.map(a=>a.slice(0,2)),caught==='statue'?[10,15,18,24,27,32,35,41,44,50].map((k,i)=>[k,!!(i%2)]):[]);
  }
  return {frames:r.frames,draws:draws.length,after:late.map(q=>[q.k,q.t,q.tile,q.shown,q.draws]),
    rooms:r.cover,starts:r.starts,trace:hash(r)};
}
function negatives(v,r){
  const bad=[],no=(name,fn)=>{assert.throws(fn,assert.AssertionError);bad.push(name);};
  const steps=v.steps.slice();steps[32679]=steps[32679].slice();steps[32679][1]+=.05;
  no('jump',()=>motion({...v,steps}));
  no('missing grip',()=>grips({...v,contacts:v.contacts.filter(c=>c.k!==34489)}));
  const press=v.press.map(a=>a.k===33220?{...a,use:true}:a);
  no('shallow accepted',()=>button({...v,press}));
  const beats=v.beats.slice(),i=561.5/dt;beats[i]={...beats[i],events:[]};
  no('lost fix',()=>patrol({...v,beats}));
  const stale=structuredClone(r);stale.pages.at(-1).tile='4';no('stale tile',()=>screen(stale,v.p));
  no('missing lens',()=>screen({...r,draws:r.draws.slice(0,-1)},v.p));
  return bad;
}
// The winning and losing takes differ in only one coordinate of the
// left hand for 32 packets. Neither the beats nor the bodies are spliced.
export function matched(a,b){
  const {rows,timeline}=a.p;
  eq(rows.length,b.p.rows.length);eq(timeline,b.p.timeline);
  const edits=[];
  for(const [i,row] of rows.entries()){
    const r=b.p.rows[i];if(JSON.stringify(row)===JSON.stringify(r))continue;
    const q=structuredClone(row);near(r.left.pos[2]-q.left.pos[2],.003);
    q.left.pos[2]=r.left.pos[2];eq(q,r);edits.push(timeline[i].k);
  }
  eq(edits,Array.from({length:32},(_,i)=>33235+i*per));
  eq(hash(a.steps.map(s=>s.slice(0,9))),hash(b.steps.map(s=>s.slice(0,9))));
  eq(hash(a.beats.map(b=>b.actors)),hash(b.beats.map(b=>b.actors)));
  return {changed:edits.length,first:edits[0],last:edits.at(-1)};
}
export async function run(names=Object.keys(routes)){
  const f=await stage(),pair={};
  for(const mode of names){
    const p=route(mode),v=await play(f.lib,p),a=test(v);
    console.log('Controls',mode,JSON.stringify(a));
    const r=await visit(f,v),s=screen(r,p);
    console.log('Installed',mode,JSON.stringify(s));
    if(p.options.locker)pair[mode]=v;
    if(mode==='locker')console.log('Rejected',JSON.stringify(negatives(v,r)));
  }
  if(pair.locker&&pair.unfixed)console.log('Same night',JSON.stringify(matched(pair.locker,pair.unfixed)));
}
export const checks={motion,grips,button,patrol};
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const a=process.argv.slice(2);await run(a.length?a:undefined);
}
