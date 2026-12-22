// R600. Check a recorded approach, hand entry and moving Statue from
// the title. Never infer head visibility from the walking grid, or a
// stereo warning by combining good eyes from two different instants.
// node tools/lib/passage-check.mjs crate DIR [MODE DIR ...]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {rawGrips} from './tree-xr-device.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {examine} from './van-xr-pixels.mjs';
import {map,hz,per,dt,hash,rules} from './listener-walk.mjs';
import {candidate,load} from './passage-live.mjs';
import {waitIndices} from './court-xr-live.mjs';
import {lenses} from './court-xr-check.mjs';
import {run as crate} from './court-crate.mjs';

const eq=assert.deepStrictEqual,deg=180/Math.PI,copy=x=>JSON.parse(JSON.stringify(x));
const near=(a,b,tol,id)=>assert(Number.isFinite(a)&&Number.isFinite(b)&&Math.abs(a-b)<=tol,id+': '+a+' vs '+b);
const distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const place=p=>map.hides[p.cover==='H13'?12:13];

// R576 checks the centred path and the hand entry. The ramp on seed
// 29 starts after the crate has turned to face north, so no rotation
// is needed to add the headset translation to the room-space rig.
export function tracking(v,p){
  if(!p.lean)return lenses(v);
  const {cut,from,to}=p.lean,h=place(p),standing=Math.fround(rules.hand.eye);
  eq([h.code,v.log[cut].game.steps],['H14',from]);
  const prefix=lenses({log:v.log.slice(0,cut+1)});
  let moved=0,centre=0,spacing=0;
  for(const r of v.log.slice(cut+1)){
    const g=r.rig,a=r.head,b=r.fit.body,[x,y,z,...q]=r.controls.head;
    const where='lean at '+r.game.steps;
    eq([x,q,g.yaw,a.yaw,a.pitch,a.roll,r.veil.dark,r.veil.cut,b.dark,b.low],
       [0,[0,0,0,1],0,0,0,0,0,0,0,false],where);
    eq([g.x,g.y,g.z,r.hide.place,r.player.hidden],[h.x,h.eye-standing,h.y,[h.x,h.eye,h.y],h.code],where);
    assert(y<standing&&z<0&&r.game.steps>from);
    if(r.game.steps>=to)eq([y,z],[Math.fround(standing-p.lean.drop),Math.fround(-p.lean.lean)]);
    const d=distance([a.x,a.y,a.z],[g.x,g.y+y,g.z+z]);
    near(d,0,3e-7,where+' midpoint');
    near(a.eyesApart,prefix.span,3e-7,where+' eye gap');
    near(b.rise,y-standing,1e-7,where+' rise');
    near(b.lean,-z,1e-7,where+' forward');
    near(distance([b.hx,b.eye,b.hz],[a.x,a.y,a.z]),0,3e-7,where+' measured eye');
    moved++;centre=Math.max(centre,d);spacing=Math.max(spacing,Math.abs(a.eyesApart-prefix.span));
  }
  eq(prefix.count+moved,p.rows.length);
  return {prefix,moved,centre,spacing,from,to};
}

// One input on the title, a release, one more trigger to turn off
// the torch. The rest of the game stays dark. The camera continues
// to tick even when we do not keep a picture of the stationary wait.
export function packets(v,p){
  const {log,first:f}=v,{rows,timeline,payload:{marks}}=p;
  eq([hz,per,dt,v.stop,v.interruption,v.device,v.before],[60,15,.25,null,null,'Meta Quest 3',{phase:'title',night:0}]);
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,p.seed,0,0,null,'office',[],null]);
  eq(log.length,rows.length);eq(rows.slice(0,5).map(q=>[q.n,q.right.buttons[0]]),[[0,0],[60,0],[0,1],[1,0],[1,1]]);
  const origin=log[2].clock,photos=[],idle=new Set(waitIndices(p));
  const totals={canvas:0,skipped:0,other:0};
  function draw(q,skip,id){
    eq([q.omit,q.canvas>0,q.skipped>0,q.error],[skip,!skip,skip,0],id+' drawing');
    for(const k of Object.keys(totals)){
      assert(Number.isSafeInteger(q[k])&&q[k]>=0,id);totals[k]+=q[k];
    }
  }
  let step=-hz,count=log[0].count;
  assert(Number.isSafeInteger(count)&&count>0&&Number.isSafeInteger(origin)&&origin>=hz);
  for(const [i,r] of log.entries()){
    const id=p.mode+' packet '+i,q=rows[i],phase=i<2?'title':'night';
    eq(r.controls,q,id+' controls');
    assert(Number.isSafeInteger(q.n)&&q.n>=(i<3?0:1)&&q.n<=hz,id);
    step+=q.n;const k=Math.max(0,step);
    eq([r.i,timeline[i].i,timeline[i].k,r.phase,r.game.steps,r.nightSteps,r.asked,r.clock,r.count],
      [i,i,k,phase,k,k,k,origin+step,count],id+' clock');
    eq([r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light,r.catch,r.reports],
      ['VR sticks and hands','visible',true,2,2,'quest','right',null,[]],id+' headset');
    if(i>=2){
      const ticks=Math.ceil(k/per);
      eq([r.rule,r.t,r.result,r.actors.map(o=>o.id)],
        [ticks,Math.max(0,ticks-1)*dt,null,['statue','lamp','listener']],id);
      eq([q.left.buttons[0],q.right.buttons[0],r.game.tablet,r.tabletState],[0,+(i===2||i===4),false,false],id);
      if(k>=2)eq([r.game.torch,r.torch.on],[false,false],id+' flashlight');
    }
    if(idle.has(i))eq([q.n,r.game.pace,r.game.phase,r.player.hidden],[hz,'still','hidden',place(p).code],id+' wait');
    draw(r.draws,idle.has(i),id);
    if(marks.includes(k)){
      assert(!idle.has(i),id);
      photos.push([i,'step-'+k,r.clock,k,3]);count+=3;
    }
    count++;
  }
  eq(v.shots.map(s=>[s.index,s.label,s.clock,s.step,s.frames.length]),photos);
  for(const s of v.shots)for(const f of s.frames)draw(f.draws,false,s.label);
  const last=log.at(-1);
  eq([v.final.phase,v.final.step,v.final.t,v.final.player,v.final.creatures,v.final.result],
    ['night',last.rule,last.t,last.player,last.actors,null]);
  eq(hash(log.map(r=>r.controls)),p.commands);
  return {packets:rows.length,origin,step,wait:idle.size,photos:photos.length,draws:totals};
}

// Compare unrounded positions and every rules callback, including
// all of the idle interval. Only allow platform trig roundoff in
// positions, angles, range and direction. No rounding of the controls,
// targets, grip thresholds, events, job list or clocks.
export function replay(v,p,ref){
  const {beats,log}=v,{summary:s}=ref,h=place(p);
  eq([ref.publicResult,s.t,s.steps,s.tape,s.hand,s.slide,ref.frames.length],
     [null,log.at(-1).t,log.at(-1).game.steps,p.commands,'left',p.slide,log.length-2]);
  eq([beats.length,ref.beats.length],[Math.ceil(s.steps/per),Math.ceil(s.steps/per)]);
  const max={path:0,turn:0,axis:0},bounds={path:2**-37,turn:2**-42,axis:2**-49};
  const compare=(x,y,kind,where)=>{
    if(Object.is(x,y))return;
    near(x,y,bounds[kind],where);max[kind]=Math.max(max[kind],Math.abs(x-y));
  };
  const events=[],clipped=[],uses=[];
  for(const [i,b] of beats.entries()){
    const {step,rule,phase,input,events:told,sounds,jobs,bucket,open,direct,guardNode}=b;
    const {t,guard,hidden,entering,mode,at,dist,heard,sound:noise,last:goal,node,player:by,hide}=b.witness;
    const id='rule '+i,target=ref.beats[i];
    eq([step,t,b.holding,open[h.code==='H13'?0:1]],[i*per,i*dt,-1,1],id);
    const scaffold=h.code==='H13';
    if(scaffold)eq(b.awake,[['statue',target.awake],...target.others].filter(o=>o[1]).map(o=>o[0]),id+' awake');
    const details=scaffold?{awake:b.awake.includes('statue'),knows:b.witness.knows,
      others:['lamp','listener'].map(k=>[k,b.awake.includes(k)])}:{bucket};
    const a=copy({step,rule,t,phase,guard,hidden,entering,mode,at,dist,heard,noise,goal,node,by,hide,direct,
      guardNode,events:told,sounds,input,...details,open,jobs});
    const check=(obj,other,k,type)=>{
      if(Object.is(obj[k],other[k]))return;
      compare(obj[k],other[k],type,id+' '+k);obj[k]=other[k];
    };
    for(const k of ['fx','fy','fup'])check(a.input,target.input,k,'axis');
    if(i)for(const k of ['x','y'])check(a.input,target.input,k,'path');
    for(const k of [0,1])check(a.guard,target.guard,k,'path');
    for(const k of ['direct','dist'])check(a,target,k,'path');
    eq(a,target,id);for(const e of told)events.push({step,t,...e});
  }
  eq(events,ref.events);
  for(const a of ref.frames){
    const i=a.i,r=log[i],g=r.game,id='frame '+i;
    eq([g.steps,r.t,g.phase,g.pace,g.torch,g.tablet],[a.k,a.t,a.phase,a.pace,a.torch,a.tablet],id);
    for(const k of ['x','z'])compare(g[k],a[k],'path',id+' '+k);
    for(const k of ['yaw','pitch'])compare(g[k],a[k]*deg,'turn',id+' '+k);
    for(const k of ['pulses','last','near','bar','inner'])eq(r[k],a[k],id+' '+k);
    // The hinged panel's angle is also a computed angle in degrees.
    // Keep its presence, dimensions and centre byte exact.
    if(a.panel?.turn!==undefined){
      compare(r.panel.turn,a.panel.turn,'turn',id+' hinge');
      eq({...r.panel,turn:a.panel.turn},a.panel,id+' panel');
    }else eq(r.panel,a.panel,id+' panel');
    if(a.cur?.mode==='out'){
      eq(r.cur.way.length,3);
      for(const k of [0,1,2])compare(r.cur.way[k],a.cur.way[k],'axis',id+' exit direction');
      eq({...r.cur,way:a.cur.way},a.cur,id+' exit grip');
    }else eq(r.cur,a.cur,id+' grip');
    eq(g.prompt??'',a.prompt??'',id+' request');eq(r.lines.join(' | ')||null,r.prompt);
    if(r.prompt){
      assert(r.board&&r.inside?.length===2,id);
      if(!r.inside.every(e=>e.whole))clipped.push([g.steps,r.inside.map(e=>e.whole),r.prompt]);
    }
    if(i>2&&r.pulses>log[i-1].pulses)uses.push([g.steps,g.phase]);
  }
  eq(uses,s.uses);eq(uses,[[p.slide,'free']]);
  eq(s.changes.map(q=>q[2]),['entering','hidden']);
  return {steps:s.steps,t:s.t,rules:beats.length,changes:s.changes,uses,firstOffer:s.offer,clipped,max,
    body:s.body,callbacks:hash(beats),reference:hash(ref.beats),events:hash(events)};
}

export function entry(v,p){
  const h=place(p),rows=v.log.filter(r=>r.cur?.mode==='in'&&r.cur.held);
  const first=rows[0],last=rows.at(-1);
  eq([first.cur.code,first.cur.kind,first.cur.open,last.game.steps,last.last.step],
     [h.code,h.kind,true,p.slide,p.slide-1]);
  const samples=rows.map(r=>{
    eq([r.game.phase,r.gloves,r.drawn.drawn,r.fit.leftShown,r.fit.rightShown,r.controls.left.buttons[1]],
      ['free','gloves','gloves',true,true,1]);
    const end=r===last;
    eq([r.cur.code,r.pulses,r.cur.spent,r.cur.need],[h.code,+end,end,.2]);
    return [r.game.steps,Math.round(1000*r.cur.d),r.pulses];
  });
  const short=rows.at(-2);
  eq(samples.slice(-2),[[p.slide-1,199,0],[p.slide,200,1]]);
  for(const [q,mm] of [[short,199],[last,201]]){
    // Crate hinge: the hand moves on an arc. Only the component
    // along the pull counts; do not substitute total travel.
    const d=q.hand.reduce((s,a,k)=>s+(a-first.hand[k])*q.cur.way[k],0);
    near(d*1000,mm,.01,'grip command');
  }
  eq([last.last.code,last.last.mode,last.last.open],[h.code,'in',true]);
  const end=v.log.at(-1);
  eq([end.player.hidden,end.cur.mode,end.cur.code,end.pulses],[h.code,'out',h.code,1]);
  return {cover:h.code,samples,entry:last.last,exit:end.lines};
}

export function reading(v,p,images){
  const h=place(p),rows=[];
  for(const o of images.filter(o=>o.step>=p.labels.patrol)){
    const r=v.log[v.shots.find(s=>s.step===o.step).index];
    eq([r.game.phase,r.player.hidden,r.veil.cut,r.veil.dark,r.head.pitch,r.head.roll,r.hide.on,r.hide.byBand],
      ['hidden',h.code,0,0,0,0,true,true],o.label);
    eq([r.actors[0].id,r.figures[0].name,r.torch.on,r.tabletState],['statue','statue',false,false]);
    const [x0,y0,z0]=r.hide.place,[,height,forward]=r.controls.head;
    const drop=height-Math.fround(rules.hand.eye);
    if(!p.lean)eq([drop,forward],[0,0]);
    near(distance([x0,y0+drop,z0+forward],[r.head.x,r.head.y,r.head.z]),0,1e-7,o.label+' centre');
    near(r.head.y,(h.eye??rules.hand.eye)+drop,1e-7,o.label+' height');
    const [x,z]=v.beats[o.t/dt].witness.at;
    const eyes=o.eyes.map(q=>{
      const g=q.grid;
      eq(g.clears,g.changed>=12&&g.meanDifference>=16);
      return {pixels:q.strong,blocks:g.changed,mean:g.meanDifference,contrast:g.clears,
        head:q.projected,strong:q.headStrong,bounds:q.change.bounds};
    });
    rows.push({step:o.step,t:o.t,mode:o.actor,root:o.at,at:[x,z],fromSpot:Math.hypot(x-h.x,z-h.y),
      eyes,both:eyes.every(e=>e.contrast),heads:eyes.every(e=>e.strong>0)});
  }
  assert(rows.length>=3&&new Set(rows.map(r=>String(r.at))).size>=3,'not a moving patrol');
  return {rows,contrast:rows.filter(r=>r.both).map(r=>r.t),head:rows.filter(r=>r.heads).map(r=>r.t)};
}
// A controlled lean must not become a different night. Compare every
// real callback, not just the positions at the chosen picture times.
export function matchLean(centre,lowered,p){
  const {from,cut}=p.lean;
  eq([centre.mode,lowered.mode,p.mode],['crate','lean','lean']);
  eq(centre.beats.length,lowered.beats.length);
  let changed=0;
  for(const [i,b] of lowered.beats.entries()){
    const a=centre.beats[i];
    if(a.step<=from){eq(b,a,'before movement '+i);continue;}
    const j=p.timeline.findIndex(t=>t.k>=a.step);
    assert(j>cut);
    const dh=lowered.log[j].controls.right.pos[1]-lowered.log[cut].controls.right.pos[1];
    assert(dh<0&&!a.input.flash&&!b.input.flash);
    eq(b.input.fh,a.input.fh+dh,'unlit lamp '+i);
    eq({...b,input:{...b.input,fh:a.input.fh}},a,'patrol '+i);
    changed++;
  }
  eq(changed,49);
  const pairs=lowered.shots.map(s=>{
    const base=centre.shots.find(t=>t.step===s.step),a=centre.log[base.index],b=lowered.log[s.index];
    eq([a.t,a.game,a.player,a.actors,a.figures[0].at,a.hide.place],
       [b.t,b.game,b.player,b.actors,b.figures[0].at,b.hide.place],s.label);
    const same=base.frames[0].image.rgb===s.frames[0].image.rgb;
    eq(same,s.step===from,s.label+' shared view');
    return [s.step,a.t,same];
  });
  eq(pairs.length,12);
  return {calls:centre.beats.length,changed,pairs};
}

// Separate nights can have different faults and patrols. Match the
// walk only, then require a quiet hide and no knowledge of it in either.
export function matchSheet(a,b){
  eq([a.mode,b.mode],['cross','stay']);
  const walk=v=>v.log.filter(r=>r.game.steps<=1136).map(r=>[r.controls,r.game,r.rig,r.head,r.cur,r.pulses]);
  const prefix=walk(a);eq(prefix,walk(b));eq(prefix.at(-1)[1].steps,1136);
  const names=[a,b].map(v=>{
    const ons=v.beats.filter(r=>r.witness.t>=16);
    assert(ons.length>0);
    for(const r of ons){
      eq([r.witness.hidden,r.witness.knows,r.caught],[12,-1,null]);
      if(r.awake.includes('statue'))eq(r.witness.mode,'patrol');
    }
    return [v.mode,ons.length,ons.at(-1).witness.t];
  });
  return {common:prefix.length,walk:hash(prefix),fromHide:names};
}

export async function inspect(items){
  const build=await candidate(),{api}=await engine(),results=[],all={};
  try{
    for(const [mode,dir] of items){
      assert(!results.some(r=>r.mode===mode));
      const {v,plan:p,visit,observations}=load(dir,mode);
      all[mode]={v,p};
      const net=network(v,build),timing=packets(v,p),grips=rawGrips(v,p),sight=tracking(v,p);
      const ref=crate(api,p),route=replay(v,p,ref),pull=entry(v,p);
      const photos=await examine(v,dir,'statue'),view=reading(v,p,photos);
      const change=(rows,i,edit)=>rows.map((r,j)=>j===i?edit(r):r);
      const altered=(i,edit)=>({...v,log:change(v.log,i,edit)});
      assert.throws(()=>packets(altered(4,r=>({...r,controls:p.rows[3]})),p),/controls/);
      const wait=waitIndices(p)[0];
      assert.throws(()=>packets(altered(wait,r=>({...r,draws:{...r.draws,omit:false}})),p),/drawing/);
      const short=p.timeline.find(q=>q.k===p.slide-1).i;
      assert.throws(()=>entry(altered(short,r=>({...r,pulses:1})),p));
      const i=v.beats.length-1;
      const bad=change(v.beats,i,r=>({...r,witness:{...r.witness,at:[0,0]}}));
      assert.throws(()=>replay({...v,beats:bad},p,ref),/rule /);
      results.push({mode,seed:p.seed,visit,observations,tape:p.commands,program:v.program,version:v.version,card:v.card,
        net,timing,grips,sight,route,pull,view,photos:hash(photos),rejected:['trigger','draw','early use','actor']});
    }
    const report={build:build.summary,results};
    if(all.crate&&all.lean){
      const {v,p}=all.lean;
      report.lean=matchLean(all.crate.v,v,p);
      const beats=v.beats.slice(),a=beats.at(-1);
      beats[beats.length-1]={...a,input:{...a.input,fh:a.input.fh+.001}};
      assert.throws(()=>matchLean(all.crate.v,{...v,beats},p),/unlit lamp/);
    }
    if(all.cross&&all.stay)report.sheet=matchSheet(all.cross.v,all.stay.v);
    return report;
  }finally{build.site.clean();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const args=process.argv.slice(2),items=[];
  assert(args.length&&args.length%2===0);while(args.length)items.push(args.splice(0,2));
  const report=await inspect(items);
  for(const {view,...info} of report.results){
    console.log('Playback',JSON.stringify(info));
    for(const q of view.rows)console.log('Patrol sample',info.mode,JSON.stringify(q));
    console.log('Simultaneous',info.mode,'contrast',JSON.stringify(view.contrast),'head region',JSON.stringify(view.head));
  }
  if(report.lean)console.log('Same patrol',JSON.stringify(report.lean));
  if(report.sheet)console.log('Same approach',JSON.stringify(report.sheet));
  console.log('Verified visits',hash(report));
}
