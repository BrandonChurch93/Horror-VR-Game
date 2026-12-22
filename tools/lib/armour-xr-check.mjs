// R579. Compare a captured game and the separate controller replay.
// node tools/lib/armour-xr-check.mjs PREFIX [glance|pass]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {candidate} from './court-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {hash,dt,rules,map} from './listener-walk.mjs';
import {lenses} from './court-xr-check.mjs';
import {packets,grips} from './scaffold-xr-check.mjs';
import {load} from './armour-xr-live.mjs';
import {itinerary,play,keys,modes,visits} from './armour-xr-route.mjs';
import {near,gap,named,initial,history,exit,walk,patrol,alternatives} from './armour-xr-trace.mjs';
import {drawing,inspectEyes,looking,sight} from './armour-xr-sight.mjs';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,mm=q=>Math.round(q*1000),round=x=>+x.toFixed(6);
const job=r=>r.alerts.find(o=>o.code==='J6');
const cap=r=>r.sensor.panel;
const tell=r=>r.climate.tell.tells.find(q=>q.code==='J6').colour;
const signal=t=>t>=343.5?'#30d060':t*2%1<.5?'#ff2a1a':'#400000';
const touchTimes=keys.flatMap((k,i)=>Array.from({length:4},(_,j)=>339+1.25*i+j*dt));

// Test discrete rule credit against the actual fingertip history.
// The two millimetres of mesh travel are NOT the depth threshold.
export function sensor(v,p){
  const get=k=>named(v,p,k),pressed=[],calls=[],hands=[],pages=[],toggles=[],log=[];
  const at=map.jobs.find(j=>j.code==='J6'),L=p.labels,work=p.late?[]:touchTimes;
  eq([XR.fix.in,work.at(-1)??null],[.006,p.late?null:343.5]);
  let paid=0;
  for(const b of v.beats.slice(initial)){
    const {t}=b.witness,yes=work.includes(t),fixed=t>=343.5,id='work '+t;
    const {job:j,fixing,strobe}=b.sensor;
    eq([b.input.fix,fixing],[yes?1:-1,yes&&!fixed?1:-1],id+' request');
    if(yes){
      paid+=dt;pressed.push(b);
      eq([b.phase,b.input.pace,b.input.flash,b.input.tablet,b.witness.guard.map(round)],
        ['free','still',false,false,[.95,23.35]],id+' guard');
    }
    eq([j.code,j.idx,j.brokeAt,j.secs,j.loud,j.prog,j.fixedAt,!!strobe],
      ['J6',1,285.25,4,false,paid,fixed?343.5:-1,!fixed],id);
    // The repeating room alarm is independent of the fingertip cue.
    eq(b.sounds.filter(s=>s.what==='fault'),fixed?[]:[{what:'fault',job:'J6',x:at.x,z:at.y}],id+' alarm');
    const sounds=b.sounds.filter(s=>s.job&&s.what!=='fault');
    eq(sounds,yes?[fixed?{what:'fault fixed',job:'J6',x:at.x,z:at.y}:
      {what:'fixing',job:'J6',loud:false,x:.95,z:23.35}]:[],id+' repair cue');
    if(yes)calls.push([t,sounds[0].what]);
  }
  eq(pressed.map(b=>b.witness.t),work);
  for(const r of v.log.slice(p.cut)){
    if(r.phase!=='night')continue;
    const k=r.game.steps,t=r.t,done=t>=343.5,id='J6 '+k,c=r.climate;
    const credit=work.filter(a=>a<=t).length*dt,up=!p.late&&k>=L['inspect-pad']&&k<L['put-away'];
    eq(r.alerts,[{code:'J3',room:'workshop',brokeAt:30,fixedAt:222.75,worked:5,secs:5,loud:false},
      {code:'J6',room:'armour',brokeAt:285.25,fixedAt:done?343.5:-1,worked:credit,secs:4,loud:false}],id+' faults');
    eq([r.sensor.strobe,r.game.torch,r.torch.on,r.game.tablet,r.game.cam,r.boardState.shown,c.onHand],
      [!done,false,false,up,0,up?0:-1,true],id+' display');
    if(r.controls.left.buttons[4])toggles.push(k);
    if(!up)eq(c.words,null,id+' tablet down');
    else{
      const clock=clockText(t,rules.night),clear='Nothing broken right now.';
      eq(c.words,{clock,camera:1,cameras:9,name:'Lobby',sheet:clear,
        lines:[clock+'    Camera 1 of 9: Lobby',clear],jobs:[],noPicture:null},id+' clear');
      eq(r.sensor.clock,clock);eq(c.eyes,r.boardState.eyes);
      eq(c.drawn,4,id+' live camera feed');
      if(k!==L['inspect-pad']){
        eq(c.eyes.map(e=>e.front),[true,true]);assert(c.eyes.every(e=>e.worst>0&&e.worst<1));
      }else assert(c.eyes.every(e=>e.worst>1),id+' still lifting');
      pages.push({k,t,clock,lines:c.words.lines,corners:c.eyes.map(e=>e.worst),drawn:c.drawn});
    }
    if(k<L['sensor-stop'])continue;
    const q=cap(r),buttons=r.sensor.grips;
    eq([r.player.room,r.game.x.toFixed(5),r.game.z.toFixed(5),q.broken,tell(r)],
      ['armour','0.95000','23.35000',!done,signal(t)],id+' panel');
    eq([q.real,q.adopted,q.told,q.drawn,q.kind,q.parts.map(h=>h.body)],
      [true,false,true,false,'buttons',keys.map(h=>h+'@J6')],id+' binding');
    eq(q.parts.map(a=>a.value),buttons.map(a=>a.value),id+' motion');
    eq(q.parts.map(a=>a.to),[.25,.5,.75,1]);eq(q.parts.map(a=>a.back),Array(4).fill(true));
    for(const [i,h] of q.parts.entries()){
      eq([h.kind,buttons[i].kind,h.body],['button','slide',buttons[i].body],id);
      assert(h.value>=-.002&&h.value<=0);near(h.value,-.002*h.local,1e-9,id+' slide');
      assert(h.measured&&h.lift>=0,id+' measured cap');
      const front=buttons[i].at.map((a,j)=>a+h.lift*h.looks[j]);
      near(gap(h.face,front),0,2e-6,id+' shown face');
    }
    const line='Key in the reset on the wall panel ('+(4-credit).toFixed(1)+' s)';
    eq([r.prompt,r.game.prompt],[done?null:line,done?'':line],id+' words');
    if(k>L['at-keys']&&k<=L['hand-clear']){
      for(const pad of [r.controls.left,r.controls.right]){
        eq([pad.axes.slice(2),pad.buttons],[[0,0],Array(7).fill(0)],id+' open hand');
      }
      hands.push(k);
    }
    log.push({k,t,work:credit,turn:q.turn,pressed:q.pressed,signal:tell(r),use:q.use,
      mm:q.parts.map(a=>round(-a.value*1000)),whole:r.inside?.map(e=>e.whole)??null});
  }
  eq(toggles,p.late?[]:[20646,20767]);eq(pages.map(a=>a.k),p.late?[]:[20646,20706,20766]);
  if(p.late){
    eq([paid,hands,pages,log],[0,[],[],[]]);
    const a=v.interruption.result;
    eq([a.hides,a.jobsFixed,a.jobs,a.caughtBy,a.faultsAtEnd],[2,1,['J3','J6'],'listener',['J6']]);
    return {calls,pages,toggles,paid};
  }
  const sequence=[];
  eq([hands.length,paid,v.final.result,v.log.at(-1).player.tablet],[49,4,null,false]);
  for(const [i,name] of keys.entries()){
    const [hover,short,touch,lift]=['hover','short','touch','lift'].map(k=>get(k+'-'+name));
    const depths=[hover,short,touch].map(r=>mm(cap(r).parts[i].fromRest));
    eq(depths,[-22,5,10],name+' depth');
    eq([cap(hover).turn,cap(short).turn,cap(hover).pressed,cap(short).pressed,cap(touch).pressed,
        cap(short).use,cap(touch).use,cap(lift).use],[i,i,-1,-1,i,false,true,false],name+' press');
    eq([hover,short,lift].map(r=>job(r).worked),[i,i,i+1],name+' credit');
    const base=cap(hover).parts[i].face;
    for(const [j,r] of [hover,short,touch].entries()){
      const point=[base[0]-depths[j]/1000,...base.slice(1)];
      near(gap(point,r.sensor.hand.tip),0,2e-6,name+' index finger');
    }
    const times=pressed.slice(4*i,4*i+4).map((b,j)=>{
      const r=get('hold-'+name+'-'+(j+1));
      eq([r.game.steps,r.t,cap(r).pressed,job(r).worked],[b.step+1,b.witness.t,i,i+(j+1)*dt],name+' '+j);
      return r.t;
    });
    const travel=Math.max(...log.filter(q=>q.k>=touch.game.steps&&q.k<=lift.game.steps).map(q=>q.mm[i]));
    assert(travel>0&&travel<=2);
    sequence.push({name,depths,travel,times,short:short.game.steps,press:touch.game.steps,lift:lift.game.steps,base});
  }
  eq(log.at(-1).mm.map(Math.abs),[0,0,0,0]);eq(log.at(-1).turn,-1);
  return {calls,sequence,toggles,paid,pages,log,green:log.find(q=>q.signal==='#30d060').k};
}

export function bind(v,p,ref){
  const poses=v.log.slice(p.cut).filter(r=>r.phase==='night'&&r.game.steps>=p.labels['sensor-stop']);
  eq(poses.map(r=>r.game.steps),ref.panel.map(q=>q.k));
  let max=0;
  for(const [i,r] of poses.entries()){
    const {k,t,q,tip,work,fixed,strobe,lamp,buttons,light}=ref.panel[i],id='model '+k;
    eq([t,work,fixed,strobe,light.colour,lamp],[r.t,job(r).worked,job(r).fixedAt,r.sensor.strobe,tell(r),
      r.sensor.strobe&&t%1.2<.6?90:0],id+' feedback');
    const h=cap(r);
    eq([q.turn,q.pressed,q.use,q.broken],[h.turn,h.pressed,h.use,h.broken],id);
    near(gap(tip,r.sensor.hand.tip),0,2e-6,id+' fingertip');
    for(const [j,b] of buttons.entries()){
      const u=h.parts[j],a=q.parts[j],face=[b[0]+.032,b[1],b[2]];
      eq([a.body,a.value,a.role],[u.body,u.value,u.role]);
      const d=gap(face,u.face);
      near(d,0,1e-6,id+' face');max=Math.max(max,d);
      if(u.fromRest!=null)near(a.fromRest,u.fromRest,2e-6,id+' depth');
    }
  }
  return {count:poses.length,max,model:hash(ref.panel),flashes:[...new Set(ref.panel.map(x=>x.lamp))]};
}

// Destructive changes only to temporary objects in this process. Each
// bad copy must fail an assertion, not an accidental type exception.
function rejects(v,p,pictures,ref){
  const list=[],get=k=>named(v,p,k);
  const bad=(title,fn,obj,key,value)=>{
    const old=obj[key];assert.notDeepEqual(old,value,title);obj[key]=value;
    try{assert.throws(fn,{name:'AssertionError'},title);}
    finally{obj[key]=old;}
    list.push(title);
  };
  const grip=()=>exit(v,p),way=()=>patrol(v,p),board=()=>sensor(v,p);
  bad('past patrol',()=>history(v,p,ref),v.beats[initial-1].track[1],3,0);
  bad('skipped body step',()=>packets(v,p),get('exit-free').game,'steps',p.labels['exit-free']+1);
  bad('held fist worked',grip,get('exit-held').cur,'held',true);
  bad('miss counted',grip,get('exit-miss'),'pulses',4);
  bad('duplicate exit',grip,get('exit-spent'),'pulses',5);
  bad('slid to wall',grip,get('exit-mid').game,'z',10.55);
  bad('no cut',grip,get('exit-mid').veil,'cut',0);
  bad('early grip focus',grip,get('exit-free'),'cur',get('outside-h9').cur);
  bad('controller offset',()=>grips(v,p),get('exit-grip').raw,0,0);
  bad('moved midpoint',()=>lenses(v),get('level').head,'x',0);
  bad('displaced model',()=>looking(v,p,ref),get('level').figures[p.late?2:1].at,0,0);
  bad('skipped new draw',()=>drawing(v,p),get('level').draws,'omit',true);
  bad('wrong hidden node',way,v.beats[initial],'guardNode',0);
  const feet=v.beats.slice(initial).find(b=>b.input.pace!=='still');
  bad('changed noise',way,feet.witness.sound[0],'r',0);
  bad('false hearing',way,feet.witness,'heard',-1);
  bad('free repair',board,v.beats[initial].sensor.job,'prog',.25);
  bad('missing alarm',board,get('level').sensor,'strobe',false);
  bad('flashlight turned on',board,get('level').torch,'on',true);
  const e=pictures[0].eyes[1];
  bad('one eye dropped',()=>sight(v,p,pictures),e.grid,'eye','left');
  bad('missing signal',()=>sight(v,p,pictures),e.grid,'clears',!e.grid.clears);
  if(p.late){
    bad('no catch',way,v.beats.at(-1),'caught',null);
    const turned=pictures.find(f=>f.step===17711);
    bad('missing head before contact',()=>sight(v,p,pictures),turned.eyes[0],'headStrong',0);
    bad('contact used as warning',()=>sight(v,p,pictures),v.interruption,'step',17715);
    bad('fault missing from report',board,v.interruption.result,'faultsAtEnd',[]);
  }else{
    for(const [i,k] of keys.entries()){
      bad(k+' short',board,cap(get('short-'+k)),'pressed',i);
      bad(k+' extra tick',board,job(get('hold-'+k+'-2')),'worked',i+.75);
    }
    bad('wrong key',board,cap(get('touch-reset_key_5')),'pressed',2);
    bad('lost tip',board,get('touch-reset_key_9').sensor.hand.tip,0,2);
    bad('trigger substitute',board,get('touch-reset_key_enter').controls.left.buttons,0,1);
    bad('held strobe',board,get('after-pad').sensor,'strobe',true);
    bad('stale tablet',board,get('check-pad').climate.words,'jobs',[{code:'J6'}]);
    bad('no feed',board,get('check-pad').climate,'drawn',0);
    bad('tablet stays up',board,get('after-pad').game,'tablet',true);
    const clear=pictures.find(f=>f.step===19801),partial=pictures.find(f=>f.step===19831);
    bad('lost head in one eye',()=>sight(v,p,pictures),clear.eyes[1],'headStrong',0);
    bad('body mistaken for head',()=>sight(v,p,pictures),partial.eyes[0],'headStrong',1);
    bad('unbound mesh',()=>bind(v,p,ref),ref.panel[0].buttons[0],0,1);
  }
  return list;
}

export async function inspect(prefix,names=visits){
  const build=await candidate(),results=[],models={};
  try{
    const {api}=await engine();
    assert(names.length&&names.every(k=>visits.includes(k))&&new Set(names).size===names.length);
    for(const mode of names.length===visits.length?modes:names)models[mode]=await play(api,itinerary(mode));
    const choices=names.length===visits.length?alternatives(models):null;
    for(const mode of names){
      const folder=prefix+'-'+mode,{v,plan:p,visit,observations}=load(folder,mode),ref=models[mode];
      eq(p,ref.plan);
      const net=network(v,build),timing=packets(v,p),draws=drawing(v,p),hands=grips(v,p),view=lenses(v);
      const route=history(v,p,ref),cover=exit(v,p),{line,...travel}=walk(ref,p);
      const danger=patrol(v,p),panel=sensor(v,p),model=bind(v,p,ref),roots=looking(v,p,ref);
      const photos=await inspectEyes(v,p,folder),warning=sight(v,p,photos);
      const negative=rejects(v,p,photos,ref);
      results.push({mode,visit,observations,tape:p.commands,program:v.program,version:v.version,card:v.card,
        net,timing,draws,hands,view,route,cover,travel,danger,panel,model,roots,warning,negative,photos});
    }
    return {build:build.summary,choices,results};
  }finally{build.site.clean();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [prefix,...names]=process.argv.slice(2);assert(prefix);
  const report=await inspect(prefix,names.length?names:visits);
  console.log(JSON.stringify(report));console.log('Verified Armour XR',hash(report));
}
