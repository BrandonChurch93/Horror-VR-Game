// R615. A live receipt is not the controller rehearsal. Read the title,
// issued gamepad packets, body clock, rules clock and each display again.
// See FLOWS.md. Prefix is e.g. out/work/right470 (without the last dash).
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {map,hz,per,dt,rules,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {engine} from './dock-throw-replay.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {compareRoles} from './tree-xr-replay.mjs';
import {tracking,bearings,follow,warning} from './trolley-pass-check.mjs';
import {plans} from './trolley-right.mjs';
import {build,load,visits} from './trolley-right-live.mjs';

const eq=assert.deepStrictEqual,h=map.hides[8],deg=180/Math.PI;
const ids=['statue','lamp','listener'];
const gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const near=(x,y,t,id)=>assert(Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<=t,id+': '+x+' vs '+y);
const rehearsal='7ce8c40b1e56e05aea4849e20e8e1ff73f245419bfcca06f6084ceec1b7c752f';
const edit=(a,i,delta)=>a.map((v,j)=>i===j?{...v,...delta}:v);

// A caught player no longer advances the night. Count the lunge, black,
// report and title against the headset clock. No extra steps for masks.
export function packets(v,p){
  const {log,before,first,interruption:hit}=v,{timeline,rows,late,held,after}=p;
  const {marks,hands}=p.payload,skip=new Set(p.omit),origin=log[2].clock;
  const stop=hit?.i??rows.length-1,c=rules.stage.catch;
  const dark=Math.round((c.turn+c.face)*hz),title=dark+Math.round(c.black*hz);
  eq([hz,per,dt,dark,title,h.code,h.kind],[60,15,.25,84,180,'H9','under']);
  eq([v.stop,v.device,before,!!hit],[null,'Meta Quest 3',{phase:'title',night:0},late&&!held]);
  eq([first.phase,first.night,first.seed,first.step,first.t,first.brain,first.player.room,first.faults,first.result],
    ['night',1,20,0,0,null,'office',[],null]);
  eq(rows.slice(0,5).map(q=>[q.n,q.left.buttons[0]]),[[0,0],[60,0],[0,1],[1,0],[1,1]]);
  if(hit){
    const r=log[stop];
    eq(hit,{i:stop,clock:r.clock,step:5026,phase:'caught',t:83.75,result:r.result,catch:r.catch});
    eq([hit.clock,hit.catch.steps,hit.result.caughtBy],[origin+5026,0,'lamp']);
  }
  eq(log.length,stop+1+after.length);
  let k=-hz,count=log[0].count,index=0,redraws=0,omitted=0;
  const totals={canvas:0,skipped:0,other:0},photos=[],seen=[];
  assert(Number.isSafeInteger(count)&&count>0&&Number.isSafeInteger(origin)&&origin>=hz);
  function draws(d,off,id){
    eq([d.omit,d.canvas>0,d.skipped>0,d.error],[off,!off,off,0],id+' draw');
    for(const key in totals){assert(Number.isSafeInteger(d[key])&&d[key]>=0);totals[key]+=d[key];}
  }
  for(const [i,r] of log.entries()){
    const id=p.mode+' '+i,tail=i>stop,end=!!hit&&i>=stop;
    const j=i-stop-1,q=tail?{...rows[stop],n:after[j]-(after[j-1]??0)}:rows[i];
    eq(r.controls,q,id+' controller');
    assert(Number.isSafeInteger(q.n)&&q.n>=(i<3?0:1)&&q.n<=hz);k+=q.n;
    if(!tail)eq([timeline[i].i,timeline[i].k],[i,Math.max(0,k)],id+' movement');
    const step=end?hit.step:Math.max(0,k),age=end?k-step:0;
    const phase=i<2||age>=title?'title':end?'caught':'night';
    eq([r.i,r.phase,r.game.steps,r.nightSteps,r.asked,r.clock,r.count],
      [tail?null:i,phase,step,step,step,origin+k,count],id+' clocks');
    eq([r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light],
      ['VR sticks and hands','visible',true,2,2,'quest','left'],id+' headset');
    if(i>=2){
      const n=Math.ceil(step/per);
      eq([r.rule,r.t,r.result,r.actors.map(o=>o.id)],
        [n-Number(end),Math.max(0,n-1)*dt,end?hit.result:null,ids],id+' rules');
      eq([q.left.buttons[0],q.left.buttons[1],q.right.buttons[0],r.game.tablet,r.tabletState],
        [+(i===2||i===4),0,0,false,false],id+' controls');
      if(phase==='night'&&step>=2)eq([r.game.torch,r.torch.on],[false,false],id+' light');
    }
    const off=!tail&&skip.has(i);
    draws(r.draws,off,id);
    if(off){
      omitted++;
      if(p.retry)eq([q.n,r.game.pace,r.game.phase,r.player.room,r.player.hidden],
        [hz,'still','free','office',null],id+' office');
    }
    if(phase==='caught'){
      const t=age/hz,lunge=Math.min(1,Math.max(0,(t-c.turn*.5)/(c.face*c.lunge)));
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.since,r.caught.black,r.caught.k],
        [age,1,'lamp',+t.toFixed(3),age>dark,+lunge.toFixed(3)],id+' catch');
    }else{eq(r.catch,null);assert(!r.caught);}
    if(end){
      eq(r.reports,log[stop].reports);eq(r.reports.length,1);
      const a=r.reports[0];
      eq([a.night,a.seed,a.endT,a.reason,a.caughtBy,a.win],[1,20,83.75,'caught','lamp',false]);
    }else eq(r.reports,[]);
    if(end||marks.includes(step)){
      assert(!off);
      const name=tail?'end-'+age:end?'interrupted':'step-'+step;
      const countMasks=hands.includes(step)?4:phase==='night'||(phase==='caught'&&!r.caught.black)?3:1;
      const s=v.shots[index++];
      eq([s.index,s.label,s.step,s.clock,s.frames.length,s.display.frame],[i,name,step,r.clock,countMasks,count],id+' photo');
      for(const f of s.frames){eq(f.frame,++count);draws(f.draws,false,name);redraws++;}
      if(!s.display.identical){
        const a=v.shots[index++];
        eq([a.index,a.label,a.part,a.frames.length,a.frames[0].frame,a.frames[0].draws],
          [i,'live-'+name,'live',1,r.count,r.draws]);
      }
      if(!tail)seen.push(step);
      photos.push(name);
    }
    count++;
  }
  eq(seen,marks);eq(index,v.shots.length);
  const r=log.at(-1);
  eq([v.final.phase,v.final.step,v.final.t,v.final.result,v.final.player,v.final.creatures],
    [r.phase,r.rule,r.t,r.result,r.player,r.actors]);
  eq(r.phase,hit?'title':'night');
  eq(log.filter(q=>q.caught?.black).map(q=>q.catch.steps),hit?[85,120,179]:[]);
  return {planned:rows.length,issued:stop+1,tail:after.length,origin,end:r.clock,omitted,photos:photos.length,
    redraws,totals,report:r.reports[0]?.line??null,controls:hash(log.map(q=>q.controls))};
}

// Compare the physical right free hand with the world-space edge and
// the actual press history. Never infer acceptance from a closed glove.
export function grip(v,p,receipt){
  const t=p.labels.take,edge=[h.ex,rules.hand.crouch-XR.way.hem,h.ey-XR.way.in];
  const {retry,held}=p,log=v.log;
  const close=[],open=[],use=[],samples=[],word='Right grip on the edge: hide in here (Trolley under a dust sheet)';
  const times=[t-11,t-6,t-1,t,t+1,t+2];
  const push=held?[]:[t],limit=XR.way.grip;
  for(const [i,r] of log.entries()){
    if(i<3||r.i===null)continue;
    const k=r.game.steps,b=r.controls.right.buttons[1],prev=log[i-1];
    if(b!==prev.controls.right.buttons[1])(b?close:open).push(k-r.controls.n+1);
    if(r.pulses>prev.pulses)use.push(k);
    if(r.phase==='night')eq(r.pulses,+(!held&&k>=t),p.mode+' pulses '+k);
    const j=times.indexOf(k);if(j===-1)continue;
    const c=r.cur,distance=gap(r.hand,edge),engaged=!held&&k>=t&&k<t+2;
    eq([r.game.phase,r.game.crouch,r.player.room,r.torch.on,r.prompt,c.code,c.kind,c.mode,c.open,
      c.held,c.spent,r.near,b,r.fit.leftShown,r.fit.rightShown],
      ['free',true,'corridor',false,word,'H9','take','in',true,engaged,engaged,j>0,
       +((j<2&&(retry||held))||(j===2&&held)||j===3||j===4),true,true],p.mode+' grip '+k);
    eq(c.handle,c.rest);eq([c.way,c.need],[null,0]);
    near(gap(c.rest,edge),0,1e-10,'rest');near(distance,receipt.metres[Math.min(3,j)],2e-6,'glove');
    eq(distance<=limit,r.near);
    if(!held&&k>=t)eq(r.last,{code:'H9',mode:'in',kind:'take',open:true,step:t-1});
    else eq(r.last,null);
    samples.push({k,t:r.t,distance,closed:!!b,inRange:r.near,engaged:c.held,pulses:r.pulses});
  }
  eq(samples.map(s=>s.k),times);
  eq([close,open,use],[receipt.closed,receipt.opened,receipt.pulse]);
  eq(use,push);
  return {edge,limit,close,open,use,samples};
}

// "Hidden" at a rule, first hidden display and clearing the entry cut
// are three separate instants. Do not split a packet for a photograph.
export function entry(v,p,receipt){
  const at=k=>v.log.find(r=>r.game.steps===k),t=p.labels.take,take=at(t);
  if(p.held){
    eq([v.log.at(-1).game.steps,receipt.phases],[t+2,[]]);
    assert(v.log.slice(2).every(r=>r.game.phase==='free'&&!r.hide.on));
    return null;
  }
  const [[start,,inward],[end,,outward]]=receipt.phases;
  const move=Math.round(rules.player.hideEnter*hz),rise=XR.dark.cut*hz;
  eq([inward,outward,start,end,move,rise],['entering','hidden',t+9,t+84,72,18]);
  const first=v.log.find(r=>r.game.phase==='hidden'),prev=v.log[first.i-1];
  eq([first.game.steps,prev.game.steps,prev.game.phase,first.controls.n],[t+86,t+83,'entering',3]);
  const yaw=Math.atan2(h.x-h.look[0],h.y-h.look[1]),fade=[];
  let veil=1;
  for(const r of v.log.filter(r=>r.phase==='night'&&r.game.steps>=start)){
    const k=r.game.steps,going=k<end,travel=Math.min(1,(k-start+1)/move);
    veil=going?1:Math.max(0,veil-r.controls.n/rise);
    eq([r.game.phase,r.pulses,r.hide.on],[going?inward:outward,1,!going],k+' shell');
    for(const [key,want] of [['x',h.x],['z',h.y]])
      near(r.game[key],take.game[key]+(want-take.game[key])*travel,1e-10,k+' entry position');
    near(r.veil.cut,veil,1e-12,k+' entry cut');near(r.veil.dark,veil,1e-12,k+' black');
    if(!going){
      eq([r.prompt,r.cur.code,r.cur.mode,r.cur.kind,r.cur.held,r.player.hidden],
        ['Right grip on the edge: get out','H9','out','take',false,'H9']);
      const d=r.head.yaw/deg-yaw;
      near(Math.atan2(Math.sin(d),Math.cos(d))*deg,0,2e-5,k+' outward');
      near(r.head.y,p.low,3e-7,k+' height');
    }
    if(!fade.length||fade.at(-1)[2]!==r.veil.cut)fade.push([k,r.t,r.veil.cut]);
  }
  return {start,end,first:first.game.steps,exit:first.cur.rest,yaw:first.head.yaw,fade};
}

// Read the emitted callbacks, not an inferred outcome from a screen.
// Compare with the other glove's independent R603 walk. Only the beam
// direction reflects; project both aims into the walking guard's basis.
function callbacks(v,p,ref,receipt){
  const {beats,log,interruption:hit}=v,last=log.at(-1),events=[],orders=[],sounds=[],aims=[];
  const count=Math.ceil(receipt.steps/per);
  eq([receipt.commands,receipt.control,receipt.controlBody],[p.source.commands,p.original,ref.summary.body]);
  eq([last.game.steps,last.t,beats.length,hit?.result.caughtBy??null,beats.at(-1).caught],
    [receipt.steps,receipt.until,count,receipt.caught,receipt.while]);
  if(!p.held){
    eq([receipt.body,receipt.phases,receipt.steps,receipt.until],
      [ref.summary.body,ref.summary.changes,ref.summary.steps,ref.summary.t]);
    if(hit)for(const [k,x] of Object.entries(hit.result))eq(x,ref.summary.result[k],'outcome '+k);
  }else assert(beats.at(-1).step<p.slide);
  let maximum=0,heading=0,firstAim=0;
  const allow=(a,b,key,id)=>{
    if(Object.is(a[key],b[key]))return;
    near(a[key],b[key],2**-37,id+' '+key);
    maximum=Math.max(maximum,Math.abs(a[key]-b[key]));a[key]=b[key];
  };
  for(const [i,b] of beats.entries()){
    const want=ref.beats[i],id=p.mode+' callback '+i;
    const {step,rule,phase,input,events:told,sounds:requests,guardNode,track:actors,h9:open}=b;
    const {t,guard,hidden,entering,sound:noise}=b.witness,lamp=actors[1];
    const a=structuredClone({step,rule,t,phase,guard,hidden,entering,actors,events:told,
      sounds:requests,input,open,noise,guardNode});
    eq([step,t,b.holding,open,actors.map(q=>q.id),b.awake,b.caught],
      [i*per,i*dt,-1,1,ids,actors.filter(q=>q.awake).map(q=>q.id),i===count-1&&hit?'hidden':null],id);
    eq([b.witness.at,b.witness.node,b.witness.mode,b.witness.dist,b.witness.heard,b.witness.hide,b.direct],
      [lamp.at,lamp.node,lamp.mode,lamp.path,lamp.heard,lamp.heardHide,lamp.direct],id+' witness');
    if(i)for(const k of ['x','y'])allow(a.input,want.input,k,id);
    else{
      // The first office view is unreflected. Chromium and Node differ
      // by one Number.EPSILON on its y component, even on the old glove.
      // Compare on a copy. The independent browser/browser check still
      // requires the entire opening callback to be identical.
      for(const k of ['fx','fy']){
        const x=a.input[k],y=want.input[k];
        near(x,y,Number.EPSILON,id+' initial aim '+k);
        firstAim=Math.max(firstAim,Math.abs(x-y));
        a.input[k]=y;
      }
    }
    for(const k of [0,1])allow(a.guard,want.guard,k,id);
    for(const [j,c] of a.actors.entries()){
      for(const k of ['path','direct','fromCover'])allow(c,want.actors[j],k,id);
      for(const k of [0,1])allow(c.at,want.actors[j].at,k,id);
    }
    const withoutAim=({fx,fy,fup,...o})=>o;
    eq({...a,input:withoutAim(a.input)},{...want,input:withoutAim(want.input)},id+' rules');
    aims.push(a);
    for(const e of told)events.push({step,t,...e});
    if(input.hide>=0)orders.push([step,t,input.hide]);
    sounds.push(...requests);
  }
  const reflection=compareRoles(ref.beats.slice(0,count),aims,ref.steps,{browser:true});
  assert(reflection.maxError<=2**-49,p.mode+' reflected direction');
  eq([hash(sounds),hash(events)],[receipt.sounds,receipt.events]);
  eq(orders,p.held?[]:[[p.slide+8,p.late?82:80,8]]);
  const frames=ref.frames.slice(0,(hit?.i??p.rows.length-1)-1);
  const clipped=[],players=[];
  for(const f of frames){
    const r=log[f.i],g=r.game,id=p.mode+' body '+f.i;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[f.k,f.t,f.phase,f.pace,f.torch,f.tablet],id);
    for(const k of ['x','z']){
      near(g[k],f[k],2**-37,id+' '+k);maximum=Math.max(maximum,Math.abs(g[k]-f[k]));
    }
    for(const k of ['yaw','pitch']){
      near(g[k],f[k]*deg,2**-42,id+' '+k);heading=Math.max(heading,Math.abs(g[k]-f[k]*deg));
    }
    players.push([g.steps,r.t,g.phase,g.x,g.z,g.yaw,g.pitch,g.pace,g.torch,g.tablet]);
    if(r.phase!=='night')continue;
    eq(r.lines.join(' | ')||null,r.prompt,id+' prompt');
    if(r.prompt){
      assert(r.board&&r.inside?.length===2,id);
      if(!r.inside.every(e=>e.whole))clipped.push([g.steps,r.inside.map(e=>e.whole),r.prompt]);
    }
    const handWord=(f.prompt??'').replace(/^Left (grip|trigger)/,'Right $1');
    eq(g.prompt??'',handWord,id+' instruction');
  }
  const positions=bearings(v,p,{frames,roots:ref.roots.slice(0,frames.length)});
  const closest=beats.filter(b=>b.witness.hidden===8&&b.track[1].awake)
    .sort((a,b)=>a.track[1].fromCover-b.track[1].fromCover)[0];
  return {count,until:last.t,steps:last.game.steps,callbacks:hash(beats),orders,events,
    sounds:sounds.length,soundHash:hash(sounds),firstAim,reflection,maximum,heading,players:hash(players),clipped,positions,
    seen:beats.filter(b=>b.track[1].sees).map(b=>b.witness.t),
    knows:beats.find(b=>b.track[1].knows===8)?.witness.t??null,
    closest:closest?{t:closest.witness.t,d:closest.track[1].fromCover}:null};
}

function audit(item,ref,receipt){
  const {v,p,visit,observations}=item;
  const timing=packets(v,p),profile=rawGrips(v,p),head=tracking(v,p);
  const contact=grip(v,p,receipt),hidden=entry(v,p,receipt);
  const route=callbacks(v,p,ref,receipt),cues=warning(v);
  const i=p.timeline.find(t=>t.k===p.slide).i;
  const altered=(k,patch)=>({...v,log:edit(v.log,k,patch)});
  assert.throws(()=>packets(altered(4,{controls:p.rows[3]}),p),/controller/);
  assert.throws(()=>rawGrips(altered(i,{raw:[0,0,0]}),p),/grip/);
  assert.throws(()=>tracking(altered(i,{head:{...v.log[i].head,y:2}}),p),/centre/);
  assert.throws(()=>grip(altered(i,{pulses:+p.held}),p,receipt),/pulses/);
  const b=v.beats.at(-1),track=edit(b.track,2,{at:[0,0]});
  assert.throws(()=>callbacks({...v,beats:edit(v.beats,v.beats.length-1,{track})},p,ref,receipt),/callback/);
  const aim=v.beats[0].input,wrong={...aim,fy:aim.fy+4*Number.EPSILON};
  assert.throws(()=>callbacks({...v,beats:edit(v.beats,0,{input:wrong})},p,ref,receipt),/initial aim fy/);
  if(hidden){
    const j=v.log.findIndex(q=>q.game.steps===hidden.first);
    assert.throws(()=>entry(altered(j,{veil:{...v.log[j].veil,cut:0}}),p,receipt),/entry cut/);
  }
  return {mode:v.mode,visit,observations,script:v.program,controls:v.commands,version:v.version,card:v.card,
    timing,profile,head,contact,hidden,route,cues};
}

// The reference report is reproduced by trolley-right.mjs replay.
// The controller-only result does not provide a single tested pixel.
export function receipts(file){
  const a=read(file,'utf8').split('\n').filter(s=>s.startsWith('Trolley check ')).map(s=>JSON.parse(s.slice(14)));
  eq([a.length,hash(a)],[6,rehearsal]);return a;
}
export async function inspect(prefix,file,keys=visits){
  const rec=receipts(file),b=await build(),{api}=await engine(),refs=new Map(),data=new Map(),results=[];
  try{
    for(const mode of keys){
      const item=load(prefix+'-'+mode,mode),{p,v}=item;data.set(mode,item);
      const net=network(v,b);eq(net,{requests:123,distinct:122});
      if(!refs.has(p.late))refs.set(p.late,follow(api,plans()[+p.late].a));
      const receipt=rec.find(q=>q.mode===p.source.mode&&q.wait===p.opts.leave);
      assert(receipt);const result=audit(item,refs.get(p.late),receipt);
      results.push({net,...result});
      console.log('Gesture receipt',JSON.stringify(results.at(-1)));
    }
    const pairs=[];
    for(const wait of ['early','late']){
      const a=data.get(wait+'-retry');
      if(!a)continue;
      for(const gesture of ['clean','held']){
        const c=data.get(wait+'-'+gesture);if(!c)continue;
        const {p,v}=c;
        for(const k of ['version','card','summary','query'])eq(v[k],a.v[k]);
        eq(v.beats,a.v.beats.slice(0,v.beats.length),p.mode+' requests, witness and all tracks');
        const shared=[];
        for(const [i,r] of v.log.entries()){
          const q=a.v.log[i];
          if(r.i===null)continue;
          for(const k of ['head','rig','player','actors','figures','t','hand','raw','torch','veil','light','rule'])
            eq(r[k],q[k],p.mode+' '+k+' '+i);
          if(!p.held||r.game.steps<p.slide)eq(r.game,q.game,p.mode+' game '+i);
          shared.push(i);
        }
        if(!p.held)eq(v.interruption,a.v.interruption);
        pairs.push({mode:p.mode,shared:shared.length,callbacks:v.beats.length});
      }
    }
    b.site.clean();return {rehearsal,build:b.summary,results,pairs};
  }finally{b.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,file,...keys]=process.argv.slice(2);
  assert(prefix&&file);
  const proof=await inspect(prefix,file,keys.length?keys:visits);
  console.log('Comparisons',JSON.stringify(proof.pairs));
  console.log('Right grip check',hash(proof));
}
