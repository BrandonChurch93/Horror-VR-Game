// R609–611. Stick inputs at the title, not a checkpoint or a forced
// placement. A separate input-only run in the game modules is the
// reference for every rule, hand action and moving body.
// node tools/lib/trolley-armour-proof.mjs PRESS WALK [RUN [SNEAK]]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {WORDS} from '../../src/game/input.js';
import {hz,per,dt,rules,hash,map,nav} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {candidate} from './passage-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {tracking} from './trolley-stride-check.mjs';
import {from,tape,fault} from './trolley-third.mjs';
import {names,faces,from as atWall} from './trolley-keys.mjs';
import {visit,from as afterKeys} from './trolley-sentry.mjs';
import {replay} from './trolley-return-check.mjs';
import {saved,schedules,repeated,prior,order,endings,referenceVisit} from './trolley-armour-live.mjs';
import {chain} from './tent-xr-check.mjs';
import {clockText} from '../../src/game/session.js';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual,deg=180/Math.PI,ids=['statue','lamp','listener'];
const gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const close=(a,b,t,id)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=t,id+': '+a+' vs '+b);
const at=(v,k)=>v.log.find(r=>r.game.steps===k);
const mm=x=>Math.round(1000*x),round=x=>+x.toFixed(3);
const paid=[32130,32145,32160,32175,32205,32220,32235,32250,32280,32295,32310,32325,32355,32370,32385,32400];
const pinned={
  walk:['1adca436adb029fb93ff26143d27cf40a0a7f23e092f496aee7ecd165220d582','0950b30b3be0e0836a404db53f23b37b18bd62f273cb69a2ce41dd88e1839f79'],
  run:['ddd77109455ed279aba64b3ddfa87e0c5f650e88961760e6b8c84eb4d0ae2c70','b002467a2d160f26859b28d608b84ea9d60998dcfd228bd9b7ed81bdf435f288'],
  sneak:['144df5d2aa3072d6923539856054631257e5c94c41cad4ca4f81ba795a6ecf00','5b954b0f4973b4fd61298cbd6127fee138dfd299feda09f54237f2caffe26739']
};

// The Listener advances steadily. The Statue advances only during the
// dark fractions of its flickers. Neither is evidence of an earlier view.
function lunge(age,rig){
  const c=rules.stage.catch,u=age/hz-c.turn*.5;
  if(u<=0)return [0,true];
  if(rig!==0)return [round(Math.min(1,u/(c.face*c.lunge))),true];
  const q=u/(c.face*c.gutter/c.flickers),n=Math.floor(q);
  if(n>=c.flickers)return [1,true];
  const f=q-n,lit=f<c.lit;
  return [round((n+Math.max(0,(f-c.lit)/(1-c.lit)))/c.flickers),lit];
}

// The body stops on the first step after the contact or dawn rule.
// The final display interval can already contain several lunge steps.
export function packets(v,p){
  const {interruption:hit,log,first:f}=v,{after,rows,timeline,payload:{marks}}=p;
  const skip=new Set(repeated(p)),last=hit.i,origin=log[2].clock;
  const c=rules.stage.catch,d=rules.stage.dawn,dark=Math.round((c.turn+c.face)*hz);
  const win=p.mode==='walk',stop=endings[p.mode],title=win?(d.doors+d.words)*hz:dark+Math.round(c.black*hz);
  eq([hz,per,dt,dark,title],[60,15,.25,84,win?390:180]);
  eq([v.mode,v.stop,v.device,v.before],[p.mode,null,'Meta Quest 3',{phase:'title',night:0}]);
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,20,0,0,null,'office',[],null]);
  eq(rows.slice(0,5).map(q=>[q.n,q.right.buttons[0]]),[[0,0],[60,0],[0,1],[1,0],[1,1]]);
  const extra=[],seen=[],totals={canvas:0,skipped:0,other:0},r0=log[last];
  eq(hit,{i:last,clock:r0.clock,step:r0.game.steps,phase:r0.phase,t:r0.t,result:r0.result,catch:r0.catch});
  eq([hit.clock-origin,hit.step,timeline[last].k,hit.t,hit.phase,hit.result.caughtBy,hit.result.jobsFixed,hit.result.win],
    [stop.draw,stop.step,stop.draw,stop.t,win?'dawn':'caught',stop.who,win?3:2,win],'interruption');
  let since=stop.draw-stop.step;
  eq([hit.step,since,hit.catch?.steps??null],[hit.t*hz+1,{walk:0,run:3,sneak:16}[p.mode],win?null:since]);
  assert(since<rows[last].n);
  for(const k of after){assert(k>since);extra.push({...rows[last],n:k-since});since=k;}
  eq(log.length,last+1+extra.length);
  let count=log[0].count,k=-hz,offset=0,draws=0;
  assert(Number.isSafeInteger(count)&&count>0&&Number.isSafeInteger(origin)&&origin>=hz);
  function draw(d,omit,id){
    eq([d.omit,d.canvas>0,d.skipped>0,d.error],[omit,!omit,omit,0],id+' draw');
    for(const key of Object.keys(totals)){
      assert(Number.isSafeInteger(d[key])&&d[key]>=0);totals[key]+=d[key];
    }
  }
  for(const [i,r] of log.entries()){
    const id=p.mode+' '+i,tail=i>last,end=i>=last,q=tail?extra[i-last-1]:rows[i];
    eq(r.controls,q,id+' controls');
    assert(Number.isSafeInteger(q.n)&&q.n>=(i<3?0:1)&&q.n<=hz);
    k+=q.n;
    if(!tail)eq([timeline[i].i,timeline[i].k],[i,Math.max(0,k)],id);
    const step=end?hit.step:Math.max(0,k),age=end?k-step:0;
    const phase=i<2||age>=title?'title':end?hit.phase:'night';
    eq([r.i,r.phase,r.game.steps,r.nightSteps,r.asked,r.clock,r.count],
      [tail?null:i,phase,step,step,step,origin+k,count],id+' clock');
    eq([r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light],
      ['VR sticks and hands','visible',true,2,2,'quest','right'],id+' headset');
    if(i>=2){
      const n=Math.ceil(step/per);
      eq([r.rule,r.t,r.result,r.actors.map(o=>o.id)],
         [n-Number(end),Math.max(0,n-1)*dt,end?hit.result:null,ids],id+' session');
      const a=p.labels,windows=[[a.tabletUp,a.tabletDown],[a.shown0,a.unshown0]];
      if(step>=from)eq([r.page,r.boardState.shown,r.camerasOut],[null,-1,false],id+' no extra camera');
      const page=windows.some(([start,end])=>step>=start&&step<end);
      const lowering=windows.some(([,end])=>step===end);
      eq([q.left.buttons[0],q.right.buttons[0],r.game.tablet,r.tabletState],
        [0,+(i===2||i===4),page,!end&&(page||lowering)],id+' buttons');
      if(phase==='night'&&step>=2)eq([r.game.torch,r.torch.on],[false,false],id+' flashlight');
    }
    // After an interruption these are new, fully drawn catch packets,
    // not the idle inputs which occupied these indices on the old plan.
    draw(r.draws,!end&&skip.has(i),id);
    if(phase==='caught'){
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.since,r.caught.black],
        [age,stop.rig,stop.who,round(age/hz),age>dark],id+' tail');
      eq([r.caught.k,r.caught.beam],lunge(age,stop.rig),id+' lunge');
    }else{eq(r.catch,null);assert(!r.caught);}
    if(end){
      eq(r.reports,log[last].reports);eq(r.reports.length,1);
      const a=r.reports[0];
      eq([a.night,a.seed,a.endT,a.reason,a.caughtBy,a.win],[1,p.seed,hit.t,hit.phase,stop.who,win]);
    }else eq(r.reports,[]);
    if(end||marks.includes(step)){
      assert(end||!skip.has(i));
      const name=tail?'end-'+age:end?'interrupted':'step-'+step;
      const size=phase==='night'||(phase==='caught'&&!r.caught.black)?3:1;
      const s=v.shots[offset++];
      eq([s.index,s.label,s.step,s.clock,s.frames.length,s.display.frame],[i,name,step,r.clock,size,r.count],id+' picture');
      for(const f of s.frames){eq(f.frame,++count);draw(f.draws,false,name);draws++;}
      if(!s.display.identical){
        const a=v.shots[offset++];
        eq([a.index,a.label,a.part,a.frames.length,a.frames[0].frame,a.frames[0].draws],
           [i,'live-'+name,'live',1,r.count,r.draws]);
      }
      if(!tail)seen.push(k);
    }
    count++;
  }
  eq(seen,marks);eq(offset,v.shots.length);
  const r=log.at(-1);
  eq([v.final.phase,v.final.step,v.final.t,v.final.result,v.final.player,v.final.creatures],
    [r.phase,r.rule,r.t,r.result,r.player,r.actors]);
  eq([r.phase,r.isTitle,r.summaryLine,r.screen],['title',true,r.reports[0].line,'title']);
  eq(log.filter(q=>q.caught?.black).map(q=>q.catch.steps),win?[]:[85,120,179]);
  return {planned:rows.length,issued:last+1,tail:extra.length,origin,end:r.clock,omitted:log.filter(r=>r.draws.omit).length,
    photos:seen.length+extra.length,redraws:draws,totals,report:r.reports[0]?.line??null,controls:hash(log.map(q=>q.controls))};
}

// Compare every controller, rule and display through the recorder fix.
// The old session had five later X/check packets, deliberately not here.
export function prefix(v,base){
  const {v:old,visit}=base,n=Math.ceil(from/per),rows=916;
  eq([visit,hash(old.log.slice(0,rows).map(q=>q.controls)),n,old.log.length],[referenceVisit,tape,1662,921]);
  eq([v.summary,v.query,v.first,v.before,v.script],[old.summary,old.query,old.first,old.before,old.script]);
  const erase=({armour,...b})=>b;
  eq(v.beats.slice(0,n).map(erase),old.beats.slice(0,n),'prefix rules');
  const core=({count,clock,draws,target,targetRays,keys,links,closing,clockText,summaryLine,isTitle,screen,...r})=>r;
  const total=r=>[r.draws.canvas+r.draws.skipped,r.draws.other,r.draws.error];
  // R608 contains both title hand poses at the same head/controller
  // positions. Model loading can finish between either title display
  // and the first night display. Compare the actual pose against its
  // reference, the rest against this packet, and reject late fallback.
  const models=old.log.slice(0,2);
  eq(models.map(q=>q.gloves),['blocks','gloves']);
  const title=r=>{
    const {gloves,drawn,fit:{lowest:{left,...lowest},curls:{right,...curls},...fit},...rest}=core(r);
    return {model:{gloves,drawn,left,right},other:{...rest,fit:{...fit,lowest,curls}}};
  };
  const loading=v.log.slice(0,2).map(q=>q.gloves);
  assert(loading[0]!=='gloves'||loading[1]==='gloves','title model went backwards');
  eq([v.log[2].phase,v.log[2].gloves],['night','gloves'],'first playable hands');
  for(const [i,b] of old.log.slice(0,rows).entries()){
    const r=v.log[i];
    eq(r.controls,b.controls,'prefix controls '+i);
    eq(r.clock-v.log[2].clock,b.clock-old.log[2].clock,'prefix time '+i);
    if(i<2){
      const sample=models.find(q=>q.gloves===r.gloves);
      assert(sample,'unknown title model');
      eq([r.phase,r.game.steps,r.pulses,r.drawn.drawn],['title',0,0,r.gloves]);
      eq(title(r).model,title(sample).model,'title hand pose '+i);
      eq(title(r).other,title(b).other,'title display '+i);
      // Entry has nine off-screen calls, unrelated to the tablet feed.
      eq(total(r),[(r.gloves==='blocks'?64:62)-2*i,9,0],'title draws '+i);
      continue;
    }
    eq(core(r),core(b),'prefix display '+i);
    eq(total(r),total(b),'prefix draws '+i);
  }
  const shot=a=>a.shots.find(q=>q.label==='step-'+from);
  const a=shot(v),b=shot(old);
  eq([a.display.identical,b.display.identical],[true,true]);
  eq(a.display.gl,b.display.gl);
  for(const j of [0,2])eq(a.frames[j].image,b.frames[j].image,'prefix RGB '+j);
  return {visit,packets:rows,rules:n,steps:from,loading,rgb:a.frames[0].image.rgb,history:hash(old.beats.slice(0,n))};
}

// The R603–608 check assumed the Statue was still on its plinth.
// Sample the actual step down in the reference game before each frame.
async function reference(api,p){
  const heights=[];
  const traced={...api,makeWay(o){
    const way=api.makeWay(o);
    return {...way,frame(a){
      const y=way.frame(a),s=o.game.session;
      heights.push(s.over?null:s.creature(0,0).up);
      return y;
    }};
  }};
  const ref=await (p.mode==='walk'?visit:replay)(traced,p);
  eq([ref.summary.body,ref.summary.rules],pinned[p.mode],'replay changed');
  eq(heights.length,ref.frames.length);
  return {...ref,heights};
}
// Round-off allowances apply only to derived positions and directions.
// State names, flags, times and rule decisions must be identical.
export function compare(v,p,ref){
  const {log,beats,interruption:hit}=v,{summary:s}=ref;
  eq([s.t,s.steps,s.tape,s.calls,ref.frames.length],[log.at(-1).t,log.at(-1).game.steps,p.commands,
    beats.length,(hit?.i??p.rows.length-1)-1]);
  eq(beats.length,Math.ceil(s.steps/per));
  const max={position:0,angle:0,axis:0},limit={position:2**-37,angle:2**-42,axis:2**-49};
  function within(x,y,key,id){
    if(Object.is(x,y))return;
    close(x,y,limit[key],id);max[key]=Math.max(max[key],Math.abs(x-y));
  }
  const win=p.mode==='walk',stop=endings[p.mode],orders=[],credits=[],events=[],clipped=[],uses=[],seen=[],heard=[],hunted=[],roots=[];
  for(const [i,b] of beats.entries()){
    const {step,rule,phase,input,events:told,sounds,guardNode,track:actors,h9:open}=b;
    const {t,guard,hidden,entering,sound:noise}=b.witness,id=p.mode+' rule '+i;
    const a=structuredClone({step,rule,t,phase,guard,hidden,entering,actors,events:told,sounds,input,open,noise,guardNode});
    const other=ref.beats[i],lamp=actors[1];
    eq([step,t,b.holding,open,actors.map(o=>o.id),b.awake,b.caught],
      [i*per,i*dt,-1,1,ids,actors.filter(o=>o.awake).map(o=>o.id),i===beats.length-1&&!win?stop.why:null],id);
    eq([b.witness.at,b.witness.node,b.witness.mode,b.witness.dist,b.witness.heard,b.witness.hide,b.direct],
      [lamp.at,lamp.node,lamp.mode,lamp.path,lamp.heard,lamp.heardHide,lamp.direct],id+' witness');
    const allow=(obj,cmp,key,type)=>{
      if(Object.is(obj[key],cmp[key]))return;
      within(obj[key],cmp[key],type,id+' '+key);obj[key]=cmp[key];
    };
    for(const k of ['fx','fy','fup'])allow(a.input,other.input,k,'axis');
    if(i)for(const k of ['x','y'])allow(a.input,other.input,k,'position');
    for(const k of [0,1])allow(a.guard,other.guard,k,'position');
    for(const [j,c] of a.actors.entries()){
      for(const k of ['path','direct','fromCover'])allow(c,other.actors[j],k,'position');
      for(const k of [0,1])allow(c.at,other.actors[j].at,k,'position');
    }
    eq(a,other,id);
    for(const e of told)events.push({step,t,...e});
    if(input.hide>=0||input.leave)orders.push([step,t,input.hide,input.leave]);
    if(step>=from){
      const broken=t>=fault.t&&(!win||t<540),j=b.armour.job;
      const due=credits.length+Number(input.fix===2);
      eq([input.flash,input.tablet,b.armour.open,b.armour.strobe,b.recorder.out,b.breaker.dark],
        [false,false,1,broken,false,false],id+' lights');
      if(t<fault.t)eq(j,undefined);
      else eq([j.code,j.idx,j.brokeAt,j.prog,j.fixedAt,j.secs],['J6',2,fault.t,due*dt,broken?-1:540,4],id+' job');
      if(input.fix>=0){eq(input.fix,2);credits.push(step);}
      for(const actor of actors){
        if(actor.awake&&actor.sees)seen.push([t,actor.id]);
        if(actor.awake&&actor.heard===t)heard.push([t,actor.id]);
        if(actor.mode==='hunt'||actor.mode==='chase')hunted.push([t,actor.id]);
      }
    }
  }
  eq(events,ref.events);
  const plinth=map.creatures.find(c=>c.id==='statue').wake;
  const high=Math.max(...map.furn.filter(f=>f.shape==='rect'&&f.x0<=plinth.x&&plinth.x<=f.x1&&
    f.y0<=plinth.y&&plinth.y<=f.y1).map(f=>f.h));
  eq(high,.5);
  const cm=x=>+x.toFixed(2)||0;
  for(const [j,f] of ref.frames.entries()){
    const r=log[f.i],g=r.game,id=p.mode+' frame '+f.i;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[f.k,f.t,f.phase,f.pace,f.torch,f.tablet],id);
    for(const k of ['x','z'])within(g[k],f[k],'position',id+' '+k);
    for(const k of ['yaw','pitch'])within(g[k],f[k]*deg,'angle',id+' '+k);
    for(const key of ['pulses','last','near','bar','inner','cur'])eq(r[key],f[key],id+' '+key);
    // The rendered hinge angle is in degrees, like yaw and pitch.
    // Compare every other field of the hinge exactly.
    if(r.panel&&f.panel&&Number.isFinite(f.panel.turn)){
      within(r.panel.turn,f.panel.turn,'angle',id+' hinge');
      eq({...r.panel,turn:f.panel.turn},f.panel,id+' panel');
    }else eq(r.panel,f.panel,id+' panel');
    if(r.phase!=='night'){eq(ref.roots[j],null);continue;}
    const expected=ref.roots[j].map(({id,awake,x,z},i)=>({
      name:id,shown:!i||awake,at:[cm(x),i?0:cm(high*ref.heights[j]),cm(z)]}));
    eq(r.figures,expected,id+' roots');roots.push(expected);
    eq(g.prompt??'',f.prompt??'',id+' request');eq(r.lines.join(' | ')||null,r.prompt);
    if(r.prompt){
      assert(r.board&&r.inside?.length===2,id);
      if(!r.inside.every(e=>e.whole))clipped.push([g.steps,r.inside.map(e=>e.whole),r.prompt]);
    }
    if(f.i>2&&r.pulses>log[f.i-1].pulses)uses.push([g.steps,g.phase]);
  }
  eq(uses,[[4792,'free'],[5896,'hidden'],[7792,'free'],[19980,'hidden'],...(win?[[33004,'free']]:[])]);
  const expected=[[4800,80,8,false],[5910,98.5,-1,true],[7800,130,6,false],[19980,333,-1,true]];
  if(win)expected.push([33015,550.25,10,false]);
  eq(orders,expected);eq(credits,win?paid:[]);
  for(const [key,value] of Object.entries(hit.result))eq(value,s.result[key],'outcome '+key);
  eq([s.result.catchWhile,s.result.jobs,s.result.faultsAtEnd,s.result.hides,s.result.bumps],
    [win?null:stop.why,['J1','J11','J6'],win?[]:['J6'],win?3:2,0]);
  const after=events.filter(e=>e.step>=from);
  const calls=beats.filter(q=>q.step>from).flatMap(b=>b.sounds.filter(a=>
    ['dawn','sting','scream','catch hit'].includes(a.what)).map(a=>[b.witness.t,a]));
  eq(events.filter(q=>q.type==='fixed').map(q=>[q.job,q.t]),[['J1',116.5],['J11',410.5],['J6',540]].slice(0,win?3:2));
  eq(after.filter(q=>q.type==='break').map(q=>[q.job,q.step,q.t]),[[fault.job,fault.step,fault.t]]);
  const chase=after.filter(q=>q.type==='hunt'||q.type==='caught').map(q=>[q.type,q.who,q.t]);
  if(win){
    eq([seen,heard,hunted,chase,calls],[[],[],[],[],[[stop.t,{what:'dawn',chain:true}]]]);
  }else{
    const sprint=p.mode==='run',start=sprint?512.5:535,who=stop.who;
    eq(chase,[['hunt',who,start],['caught',who,stop.t]]);
    eq(calls,[[start,{what:'sting',who}],[stop.t,{what:'scream',who}],[stop.t,{what:'catch hit',who,after:sprint?.4:.82}]]);
    eq(hunted,Array.from({length:(stop.t-start)/dt+1},(_,i)=>[start+i*dt,who]));
    if(sprint){eq(seen,[]);eq(heard[0],[start,who]);}
    else{eq(heard,[]);eq(seen,hunted);}
  }
  return {steps:s.steps,rules:beats.length,through:s.t,callbacks:hash(beats),body:s.body,reference:s.rules,
    events:after,uses,orders,changes:s.changes,clipped,max,seen,heard,hunted,credits,calls,rootCount:roots.length*3,roots:hash(roots)};
}

// Inspect the actual point emitter as well as the rule, the moving
// contact planes and the expiry of the red warning on the panel.
export function alarm(v){
  const hall=map.rooms.find(a=>a.id==='armour'),[x,z,X,Z]=hall.rects[0];
  const spot=[(x+X)/2,hall.ceil-.6,(z+Z)/2],win=v.mode==='walk';
  const rows=[],rooms=[],starts=[],onsets=[];
  for(const b of v.beats){
    if(b.step<=from)continue;
    const key=map.rooms[nav.room[b.guardNode]].id;
    if(rooms.at(-1)?.[0]!==key)rooms.push([key,b.witness.t]);
    for(const a of b.sounds)if(a.job===fault.job&&['fault starts','fixing','fault fixed'].includes(a.what))
      starts.push([b.step,a.what]);
  }
  eq(starts,[[fault.step,'fault starts'],...(win?paid.map((k,i)=>[k,i===paid.length-1?'fault fixed':'fixing']):[])]);
  for(const r of v.log.slice(915,v.interruption.i)){
    const {t,keys:q,game:{steps:k}}=r;
    const due=t>=fault.t,done=t>=540,flashing=due&&!done;
    const work=win?paid.filter(n=>n<k).length*dt:0;
    eq([r.phase,q.strobe,r.boardState.shown,r.tabletState,r.camerasOut,r.breaker.dark,r.alerts.length],
      ['night',flashing,-1,false,false,false,2+Number(due)],'strobe state '+k);
    const cd=flashing&&t%1.2<.6?90:0;
    eq(q.light,{at:spot,intensity:cd,visible:true},'point light '+k);
    if(due){
      eq(r.alerts[2],{code:fault.job,room:hall.id,brokeAt:fault.t,fixedAt:done?540:-1,worked:work,secs:4,loud:false},'third alert '+k);
      const colour=done?'#30d060':(t*2)%1<.5?'#ff2a1a':'#400000';
      eq([q.signal.code,q.signal.colour,q.signal.set],[fault.job,colour,colour],'fault light '+k);
      if(!rows.length||cd!==rows.at(-1)[2])onsets.push([k,t,cd]);
      rows.push([k,t,cd,work,q.signal.colour]);
    }
  }
  eq(rows[0].slice(0,2),[30621,fault.t]);
  const route=rooms.map(q=>q[0]);
  assert(route.includes('sculpture')&&route[0]==='office');
  if(win){
    eq(route.at(-1),'armour');
    eq(rows.find(r=>r[4]==='#30d060').slice(0,4),[32401,540,0,4]);
    eq([31959,32019,32079].map(k=>at(v,k).keys.light.intensity),[0,0,90]);
  }
  return {rooms,starts,spot,first:rows[0],last:rows.at(-1),onsets,packets:rows.length,flash:hash(rows)};
}

// The cap under the fingertip is not necessarily the NEXT one.
// The last credited tick moves the amber ring before the finger
// leaves the old button. Check all displays, not only saved photos.
export function keyGuide(v){
  const rows=v.log.filter(r=>r.game.steps>=31893&&r.game.steps<=32435);
  const changes=[],seen=[],text=map.jobs.find(j=>j.code==='J6').fix;
  eq(text,'Key in the reset on the wall panel');
  for(const r of rows){
    const k=r.game.steps,p=r.keys.panel,due=paid.filter(s=>s<k).length;
    const turn=due<16?Math.floor(due/4):-1;
    eq(r.alerts[2].worked,due*dt,'time on the keys '+k);
    eq([p.turn,p.parts.map(c=>c.ring)],[turn,names.map((_,j)=>j===turn)],'amber ring '+k);
    const line=turn===-1?null:text+' ('+(4-due*dt).toFixed(1)+' s)';
    eq(r.prompt,line,'reset instruction '+k);
    if(line){eq(r.inside.map(a=>a.whole),[true,true]);seen.push(k);}
    if(!changes.length||turn!==changes.at(-1)[1])changes.push([k,turn,p.pressed,due,line]);
  }
  eq([seen.length,seen[0],seen.at(-1)],[49,31893,32386]);
  eq(changes.map(r=>r.slice(0,4)),[[31893,0,-1,0],[32176,1,0,4],[32251,2,1,8],[32326,3,2,12],[32401,-1,3,16]]);
  return {displays:rows.length,instructions:seen.length,changes};
}

export function keypad(v,ref){
  const reach=[],caps=[],words=[];
  const {uses,panel}=ref;
  const touched=uses.filter(a=>a[1]===fault.job).map(a=>a[0]);
  eq([XR.fix.in,atWall,afterKeys,touched.length],[.006,32079,32555,239]);
  eq(touched.filter(k=>k%per===0),paid);
  for(const a of panel){
    if(a.k>afterKeys)break;
    const r=at(v,a.k),{game:g,keys:q,prompt,inside}=r,{panel:o,hand,grips}=q;
    const id='keypad '+a.k;
    eq([g.pace,g.phase,r.player.room,r.t,r.alerts[2].worked,o.broken,o.turn,o.pressed,o.use],
      ['still','free','armour',a.t,a.work,a.broken,a.turn,a.pressed,a.use],id);
    eq([o.real,o.adopted,o.told,o.drawn,o.buttons,o.parts.length,grips.length],[true,false,true,false,o.parts,4,4],id+' meshes');
    close(gap(hand.tip,a.tip),0,2e-7,id+' fingertip');
    eq([q.signal.set,q.strobe,q.light.intensity],[a.signal,a.strobe,a.flash],id+' lights');
    const prev=v.log[r.i-1].keys.panel;
    for(const [i,cap] of o.parts.entries()){
      const [x,y,z]=faces[i];
      const grip=grips[i];
      eq([cap.body,cap.kind,cap.back,cap.measured,cap.to,grip.body,grip.kind,grip.value,grip.lo,grip.hi],
        [names[i]+'@J6','button',true,true,(i+1)/4,cap.body,'slide',cap.value,i/4,(i+1)/4],id+' button '+i);
      // The room reports the centre of the sliding part; the glove
      // touches its measured front, not the origin of that mesh.
      close(cap.lift,.006,2e-9,id+' cap lift');
      close(gap(cap.looks,[1,0,0]),0,1e-12,id+' cap normal');
      close(gap(grip.at.map((v,j)=>v+cap.lift*cap.looks[j]),cap.face),0,1e-12,id+' moving front');
      close(cap.value,-.002*cap.local,1e-9,id+' moving slide');
      close(gap(cap.face,[x+cap.value,y,z]),0,2e-7,id+' face');
      close(cap.value,a.values[i],2e-7,id+' travel');
      // Input is read against the last presented faces. Only the
      // previously ringed button uses the depth measured from rest.
      // The next presentation may change both the ring and the slide.
      const was=prev.parts[i];
      if(prev.broken){
        const [u,vv,w]=hand.tip,depth=was.face[0]-u;
        close(cap.side,Math.hypot(was.face[1]-vv,was.face[2]-w),1e-12,id+' contact offset');
        close(cap.depth,depth,1e-12,id+' depth from presented face');
        close(cap.fromRest,depth-(prev.turn===i?was.value:0),1e-12,id+' paid depth');
        if(prev.turn===i)close(x-u,cap.fromRest,2e-7,id+' depth from rest');
      }else eq([cap.side,cap.depth,cap.fromRest],[was.side,was.depth,was.fromRest],id+' contact ended');
    }
    const left=r.controls.left;
    eq([left.axes,left.buttons,r.controls.right.buttons],[[null,null,0,0],Array(7).fill(0),Array(7).fill(0)]);
    const whole=inside?.map(x=>x.whole);
    if(!words.length||words.at(-1)[1]!==prompt)words.push([a.k,prompt,whole]);
    caps.push([a.k,hand.tip,o.pressed,o.use,o.parts.map(c=>c.value)]);
  }
  eq(caps.length,54);
  for(const [i,name] of names.entries()){
    const label='-'+name,pts=['Hover','Short','Touch','Hold','Lift'].map(s=>{
      const a=panel.find(q=>q.label==='keys'+s+label+(s==='Hold'?'-4':''));
      const {keys:q}=at(v,a.k),[x,y,z]=faces[i],[u,vv,w]=q.hand.tip;
      const d=mm(x-u),radial=Math.hypot(y-vv,z-w);
      if(s!=='Lift')close(radial,0,2e-7,'lateral error');
      return [a.k,d,q.panel.pressed,q.panel.use,a.work,mm(radial)];
    });
    eq(pts.slice(0,4).map(t=>t.slice(1,5)),
      [[-22,-1,false,i],[5,-1,false,i],[10,i,true,i],[10,i,true,i+1]],name);
    eq(pts.at(-1).slice(2,5),[-1,false,i+1]);
    reach.push([name,pts]);
  }
  eq([at(v,32401).prompt,at(v,afterKeys).prompt],[null,null]);
  const peaks=names.map((_,j)=>round(1000*Math.max(...caps.map(q=>Math.abs(q[4][j])))));
  assert(peaks.every(d=>d>0&&d<=2));
  return {touched:touched.length,physical:hash(caps),n:caps.length,reach,words,peaks,guide:keyGuide(v)};
}

// The hand can move farther than the hinge. Compare both readings,
// not a 20 cm clamp against itself.
export function sentry(v){
  const a=at(v,32974),pivot=[1.26,1.05,14.5],radius=XR.way.aside*2;
  const hands=[32974,32980,32986,32992,32996,33003,33004,33006].map((k,i)=>{
    const r=at(v,k),c=r.cur,dist=mm(r.raw[2]-a.raw[2]);
    eq([r.game.phase,r.pulses,c.code,c.held,c.spent,c.open,c.kind,c.need,c.mode,r.controls.left.buttons[1]],
      ['free',4+Number(i>=6),'H11',true,i>=6,true,'shut',XR.way.pull,'in',1],'pull '+k);
    eq([dist,mm(c.d)],[[0,50,100,150,199,199,201,201][i],Math.min(dist,200)],'motion '+k);
    close(gap(c.handle,pivot),radius,1e-7,'hinge '+k);
    close(gap(c.handle,r.bar),0,1e-7,'grip '+k);
    return [k,dist,mm(c.d),r.pulses,round(r.panel.turn),r.inside?.map(x=>x.whole)];
  });
  const b=at(v,33007),mid=at(v,33037),out=at(v,33097);
  eq([b.controls.left.buttons[1],b.pulses,b.last.step,mid.game.phase,out.game.phase,out.player.hidden,out.cur.mode],
    [0,5,33003,'entering','hidden','H11','out']);
  const inside=v.log.filter(q=>q.game.phase==='hidden'&&q.phase==='night'&&q.game.steps>afterKeys);
  for(const r of inside)eq([r.player.hidden,r.game.hidden,r.pulses,r.hide.on,r.player.flashlight,r.player.tablet],
    ['H11',10,5,true,false,false]);
  const closest=ids.map((id,i)=>{
    const a=v.beats.filter(b=>b.witness.hidden===10).map(b=>[b.witness.t,b.track[i].direct]);
    const [t,d]=a.reduce((u,w)=>u[1]<w[1]?u:w);
    return [id,t,round(d)];
  });
  return {hands,closed:b.last,views:inside.length,first:out.t,last:inside.at(-1).t,closest};
}

export function dawn(v){
  const {final:f}=v,last=at(v,43185),end=v.log[v.interruption.i],report=v.log.at(-1);
  const t=rules.night-dt,step=rules.night*hz-per+1,clock='6:00 AM',d=rules.stage.dawn;
  const limit=(d.doors+d.words)*hz;
  const line='Night 1: you made it to 6 AM with all '+rules.jobs.count+' faults fixed. The chain dropped from the front doors.';
  const words='6 AM. The chain drops from the front doors.';
  eq([f.t,f.step,f.clock,f.over,f.night,f.phase,f.caught,f.brain],[t,rules.night/dt-1,clock,true,1,'title',null,null]);
  const {win,reason,caughtBy,jobs,jobsFixed,hides,bumps,faultsAtEnd}=f.result;
  eq([win,reason,caughtBy,jobs,jobsFixed,hides,bumps,faultsAtEnd],[true,'dawn',null,['J1','J11','J6'],3,3,0,[]]);
  const tail=1,prior=rules.night*hz-per;
  eq([last.game.phase,last.player.hidden,last.pulses],['hidden','H11',5]);
  eq([end.i-last.i,end.controls.n,last.game.steps,last.phase,last.clockText,last.t,last.game.torch,last.result],
    [1,tail,prior,'night','5:59 AM',(Math.ceil(prior/per)-1)*dt,false,null]);
  const saved={night:1,seed:f.seed,win,reason,caughtBy,endT:t,clock,jobs,jobsFixed,order:v.first.order,shut:v.first.hides.shut,line};
  eq(v.beats.flatMap(b=>b.sounds.filter(s=>['dawn','doors unchain','scream','catch hit'].includes(s.what))
    .map(s=>[b.witness.t,s])),[[t,{what:'dawn',chain:true}]]);
  const links=[chain({...last,label:'last-look'},0)],panels=[],ages=[0,60,90,120,180,240,300,360,389,390,450];
  const titleText=['Horror VR Game',line,WORDS.headset.start,
    'You are the night guard. Fix what breaks, stay away from what wakes, and be here at 6 AM.',
    ...WORDS.headset.help,'Grey-box stand-ins: nothing here is final.'];
  const lobby=map.rooms.find(r=>r.id==='lobby').rects.reduce((a,b)=>a[3]>b[3]?a:b);
  const after=v.log.slice(end.i);eq(after.length,ages.length);
  for(const [i,r] of after.entries()){
    const label=i?'end-'+ages[i]:'interrupted';
    const age=ages[i],title=age>=limit,seconds=age/hz,closing=!title&&seconds>d.doors*.35;
    const pos=title?[map.start.x,map.start.y]:[(lobby[0]+lobby[2])/2,lobby[3]-map.wall-.06-4.2];
    eq([r.phase,r.isTitle,r.clock-v.log[2].clock,r.asked,r.game,r.rule,r.t,r.player,r.actors,r.alerts,r.clockText,
      r.result,r.reports,r.closing,r.prompt,r.catch,r.caught,r.pulses],
      [title?'title':'dawn',title,step+age,step,end.game,f.step,t,f.player,f.creatures,f.faults,clock,
        f.result,[saved],closing?words:'',null,null,null,5],label);
    eq([r.rig.x,r.rig.z,r.rig.yaw].map(q=>+q.toFixed(6)),[...pos,180].map(q=>+q.toFixed(6)),label+' camera');
    eq([r.summaryLine,r.screen,r.title],[title?line:'',title?'title':closing?'words':null,title?titleText:closing?[words]:[]],label);
    const black=title?0:.85*Math.min(1,Math.max(0,(seconds-d.doors)/.6));
    // A change of camera uses the whole packet. A change of height
    // overrides this and holds the first draw black, even when the
    // headset is only a floating-point rounding apart from the slat.
    const prev=i?after[i-1]:last;
    const lift=prev.fit.body.lift!==r.fit.body.lift;
    eq([r.fit.body.lift,r.fit.body.hideEye,r.hide.on],[0,null,false],label+' released shelter');
    const cut=lift?1:(i===0||age===limit)?Math.max(0,1-r.controls.n/(hz*XR.dark.cut)):0;
    eq([r.veil.cut,r.veil.dark].map(q=>+q.toFixed(6)),[cut,Math.max(black,cut)].map(q=>+q.toFixed(6)),label+' fade');
    links.push(chain({...r,label},title?0:age));
    panels.push({label,age,phase:r.phase,screen:r.screen,veil:r.veil.dark,lift,cut});
  }
  eq([links[0].hash,links[2].hash,links.at(-1).hash],[links[1].hash,links[1].hash,links[1].hash]);
  eq([new Set(links.map(a=>a.hash)).size,links[1].first,links.find(q=>q.age===180).first,report.veil.dark],[4,1.15,.05,0]);
  return {result:f.result,report:saved,words,panels,links};
}

export async function verify(api,build,base,item){
  const {v,plan:p,visit,observations}=item,mode=v.mode;
  const net=network(v,build),timing=packets(v,p),head=tracking(v),grips=rawGrips(v,p);
  const start=prefix(v,base),sensor=alarm(v),ref=await reference(api,p),route=compare(v,p,ref);
  const win=mode==='walk';
  const hand=win?keypad(v,ref):null,box=win?sentry(v):null,end=win?dawn(v):v.final.result;
  const edit=(r,a)=>({...v,log:v.log.map(q=>q===r?{...q,...a}:q)});
  const origin=at(v,from),wait=at(v,30621);
  assert.throws(()=>packets(edit(origin,{clock:origin.clock+1}),p),/clock/);
  assert.throws(()=>prefix(edit(origin,{prompt:'changed'}),base),/prefix display/);
  assert.throws(()=>rawGrips(edit(wait,{raw:wait.raw.map(x=>x+.001)}),p),/grip/);
  assert.throws(()=>alarm(edit(wait,{keys:{...wait.keys,light:{...wait.keys.light,intensity:-1}}})),/point light/);
  if(win){
    const cap=at(v,32131),hold=at(v,33003);
    const next=at(v,32176);
    assert.throws(()=>keyGuide(edit(next,{keys:{...next.keys,panel:{...next.keys.panel,turn:0}}})),/amber ring/);
    assert.throws(()=>keyGuide(edit(next,{prompt:cap.prompt})),/reset instruction/);
    assert.throws(()=>keypad(edit(cap,{keys:{...cap.keys,hand:{...cap.keys.hand,tip:[0,0,0]}}}),ref),/fingertip/);
    assert.throws(()=>sentry(edit(hold,{pulses:5})),/pull/);
    assert.throws(()=>dawn(edit(at(v,43185),{clockText:'6:00 AM'})));
  }else{
    const a=v.log[v.interruption.i+1];
    assert.throws(()=>packets(edit(a,{caught:{...a.caught,k:-1}}),p),/lunge/);
    eq(v.final.clock,clockText(v.final.t,rules.night));
    eq(v.final.clock,v.log.at(-1).reports[0].clock);
  }
  return {mode,visit,observations,program:v.program,tape:v.commands,net,timing,head,grips,start,sensor,route,hand,box,end};
}

// All three routes are driven by the very same inputs up through the
// motion sensor alert. Only the test subject used for the *diagnostic*
// omission changes at a given time, not the picture shown.
export function matched(a,b){
  eq(a.mode,'walk');assert(['run','sneak'].includes(b.mode));
  const count=1012,steps=a.log[count-1].game.steps,n=Math.ceil(steps/per);
  const core=({count,clock,draws,target,targetRays,...x})=>[x,draws.canvas+draws.skipped,draws.other];
  eq(steps,30660);
  for(let i=2;i<count;i++)eq(core(a.log[i]),core(b.log[i]),'same approach '+i);
  eq(a.beats.slice(0,n),b.beats.slice(0,n),'same approach rules');
  const common=[from,30621].map(k=>{
    const screen=v=>v.shots.find(s=>s.label==='step-'+k);
    const x=screen(a),y=screen(b);
    eq([x.display.identical,y.display.identical],[true,true]);
    eq(x.frames[0].image.rgb,y.frames[0].image.rgb);
    return x.frames[0].image.rgb;
  });
  return {mode:b.mode,count,steps,n,common};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [path,...dirs]=process.argv.slice(2);assert(dirs.length&&dirs.length<=order.length);
  const base=await prior(path),build=await candidate(),{api}=await engine();
  try{
    network(base.v,build);
    const plans=await schedules(),results=[],pairs=[];
    let walk;
    for(const [i,dir] of dirs.entries()){
      const mode=order[i],item=saved(dir,plans[mode]);
      const q=await verify(api,build,base,item);results.push(q);
      console.log('Verified armour',JSON.stringify(q));
      if(!i)walk=item;
      else pairs.push(matched(walk.v,item.v));
    }
    console.log('Shared approach',JSON.stringify(pairs));
    console.log('Armour proof',hash({results,pairs}));
  }finally{build.site.clean();}
}
