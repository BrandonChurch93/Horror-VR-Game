// Independent reader. No browser, fixture or XR replay is needed to audit
// the saved outcomes. A consistent reproduction is not a safety pass.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {loadNight} from './xr-shelter-stick.mjs';
import {digest} from './locker-night.mjs';

const eq=assert.deepEqual;
const span=a=>[Math.min(...a),Math.max(...a)];
const sum=(a,key)=>a.reduce((s,r)=>s+r.stats[key],0);
const gap=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const same=(a,b)=>assert(Number.isFinite(a)&&Math.abs(a-b)<1e-7,a+' vs '+b);
const vector=(a,b)=>{eq(a.length,b.length);same(gap(a,b),0);};
const add=(a,b,u)=>a.map((x,i)=>x+(b?.[i]??0)*u);
const directions=['trigger','closed before contact','opposite','released halfway','1 mm short'];
const handNames={left:'Left',right:'Right'};
const kind=r=>['under','among'].includes(r.kind)?'take':r.kind;
const id=r=>[r.hand,r.seed,r.code];
const title=f=>f.name+': '+f.reason;

// Reconstruct the body tick after the next rule read. Check the rule
// events too: the hiding shell, prompt and the progress of a grip do not
// imply the guard is actually hidden.
function transition(m,r,f,request,end,out){
  const {period,entry,exit,hz}=m;
  const accept=request+period-(request-1)%period;
  const finish=accept+(out?exit:entry),last=finish+2*period;
  const names=out?['exiting','free']:['entering','hidden'];
  const hidden=out?[r.id,-1]:[-1,r.id];
  const t=x=>(x-1)/hz;
  eq(r.stats.phases.slice(out?2:0,out?4:2),[accept,finish].map((step,j)=>({
    step,t:t(step),hidden:hidden[j],phase:names[j]
  })));
  eq([end.accepted,end.end,end.step,end.phase,end.shell,end.hidden,end.torch,end.time],
    [accept,finish,last,names[1],!out,hidden[1],false,t(last)]);
  const h=m.data.map.hides[r.id];
  vector(end.position,out?f.exit:[h.x,h.y]);
  if(!out){
    same(end.eye,f.eye);assert(end.prompt.startsWith(handNames[r.hand]+' grip')&&end.prompt.endsWith('get out'));
  }
  eq(r.stats.notes[Number(out)],[finish-1,t(finish),out?{what:'out of hiding'}:
    {what:'in hiding',spot:r.code,noisy:f.noisy}]);
}

function reportUse(r,i,step,label,raw,world,position){
  const mode=i?'out':'in';
  eq(r.stats.pulses[i],{mode,kind:kind(r),step:step-1,code:r.code,open:r.open});
  const u=r.stats.uses[i];
  eq([u.label,u.step,u.phase,u.pulses,u.grab,u.trigger,u.focus],
    [label,step,i?'hidden':'free',i+1,true,false,i?null:r.code]);
  vector(u.raw,raw);vector(u.world,world);vector([u.x,u.z],position);
}

function motion(m,r,f,i){
  const a=i?r.exit:r.entry,mode=i?'out':'in',moving=kind(r)!=='take';
  const need=moving?(i?.15:.2):0;
  const travels=r.open&&moving,base=i?r.inside.step:r.offer.step;
  eq([a.mode,a.kind,a.need,a.ready,a.close],[mode,kind(r),need,base+10,base+24+(travels?40:0)]);
  eq(a.checks,travels?directions:directions.slice(0,2));
  const pos=i?r.inside.position:[r.offer.x,r.offer.z];
  vector(a.position,pos);
  if(moving){same(Math.hypot(...a.direction),1);same(a.direction[1],0);}
  else eq(a.direction,null);
  if(!i)eq([a.rest,a.direction,!!a.given],[r.offer.edge.rest,r.offer.edge.way,!!r.offer.edge.given]);
  same(a.rawTravel,gap(a.rawStart,a.rawEnd));
  same(a.rawTravel,travels?need+.002:0);same(a.worldTravel,a.rawTravel);
  eq(a.short,travels?a.close+9:null);
  eq(a.request,r.absent?null:a.close+(travels?10:0));
  eq(a.warningTicks,r.absent?4:0);
  if(r.absent){
    eq(r.stats.pulses,[]);eq(r.stats.uses.length,4);
    for(const [j,u] of r.stats.uses.entries()){
      eq([u.label,u.step,u.phase,u.grab,u.trigger,u.pulses,u.focus],
        [j<2?'in-trigger':'in-trigger-move',a.ready+j+1,'free',false,true,0,r.code]);
    }
    return;
  }
  reportUse(r,i,a.request,mode+(travels?'-cross':'-squeeze'),a.rawEnd,
    add(a.rest,a.direction,a.worldTravel),pos);
  if(r.open)transition(m,r,f,a.request,i?r.outside:r.inside,!!i);
}

function fixed(m,r,f){
  const c=r.control,{rest,way}=r.offer.edge,w=[way[0],way[2]],start=[r.offer.x,r.offer.z];
  eq([c.rawTravel,c.close,c.readings.length],[0,r.offer.step+3,13]);
  same(Math.hypot(...c.axes),.45);same(c.feet,.2);same(c.worldTravel,.2);
  // XR poses see the rig BEFORE this step's motion. The first tick after
  // stopping is the one that sees the last 1/60 m of the walk.
  for(const [j,[step,x,z,held,d,pulses,world]] of c.readings.entries()){
    eq([step,held,pulses],[c.close+j+1,true,Number(j===12&&c.signalled)]);
    vector([x,z],add(start,w,Math.min(12,j+1)/60));
    vector(world,add(rest,way,j/60));same(d,j/60);
  }
  const k=c.readings.at(-1);
  same(gap([k[1],k[2]],start),c.feet);same(gap(k[6],rest),c.worldTravel);
  if(!c.signalled){eq([c.result,r.stats.uses,r.stats.pulses],[null,[],[]]);return;}
  reportUse(r,0,k[0],'fixed-stop',c.raw,k[6],[k[1],k[2]]);
  transition(m,r,f,k[0],c.result,false);
}

export function audit(lab,data){
  const {m,flat}=lab,{rows,controls,nights}=data;
  eq(data.identity,lab.identity);eq(nights,flat.nights);
  eq(nights.map(n=>n.seed),[1,2,3,12]);
  const hands=Object.keys(handNames);
  eq(rows.map(id),hands.flatMap(h=>flat.rows.map(b=>[h,b.seed,b.code])));
  const all=Object.keys(m.faces);
  eq(all.length,23);eq(rows.length,184);
  const seen=new Set(),want=[];
  for(const r of rows){
    const key=r.hand+r.code;
    if(r.open&&kind(r)!=='take'&&!seen.has(key)){seen.add(key);want.push(id(r));}
  }
  eq(controls.map(id),want);eq(controls.length,38);
  const byId=new Map(rows.map(r=>[id(r).join(':'),r]));
  for(const r of [...rows,...controls]){
    const s=r.stats,c=r.control,f=m.faces[r.code],o=r.offer,h=m.data.map.hides[r.id];
    const open=!nights.find(n=>n.seed===r.seed).shut.includes(r.code);
    const absent=!open&&['curtain','coats'].includes(f.cover);
    eq([r.code,r.room,r.kind,r.open,r.absent,r.method],
      [h.code,f.room,f.kind,open,absent,c?'stick':'hand']);
    eq([s.starts,s.rooms[0],s.rooms.at(-1),o.absent,o.edge.kind],[1,'office',f.room,absent,kind(r)]);
    eq(o.edge.need,kind(r)==='take'?0:.2);
    same(o.toGrip,Math.hypot(o.edge.rest[0]-o.x,o.edge.rest[2]-o.z));
    assert(o.toGrip<.8&&o.step>0&&o.head>0&&o.head<=m.data.rules.hand.eye);
    const expected=flat.rows.find(x=>x.code===r.code&&x.seed===r.seed);
    eq(expected.open,open);
    if(open)assert(o.prompt.startsWith(handNames[r.hand]+' grip')&&o.prompt.includes('hide in here')&&o.prompt.includes(f.name));
    else eq(o.prompt,title(f));
    for(const v of [s.commands,s.path,s.inputs])assert.match(v,/^[a-f0-9]{64}$/);
    assert(s.gap<1e-8&&s.run>0&&s.metres>0&&s.seconds<m.data.rules.wakes[0]);
    eq(s.seconds,Math.floor((s.steps-1)/m.period)*m.data.rules.dt);
    if(c){
      assert(open&&kind(r)!=='take'&&typeof c.signalled==='boolean');
      eq(o,byId.get(id(r).join(':')).offer);fixed(m,r,f);
    }else{
      motion(m,r,f,0);
      if(open)motion(m,r,f,1);
      else{
        eq([r.exit,r.outside,r.inside.phase,r.inside.prompt,r.inside.warning],
          [undefined,undefined,'free',title(f),expected.refusal]);
      }
    }
    const events=c?Number(c.signalled):open?2:0;
    const count=c?events:open?2:Number(!absent);
    eq([s.notes.length,s.phases.length,s.pulses.length,s.uses.length],[events,2*events,count,absent?4:count]);
    if(!c||c.signalled)eq(s.steps,(c?c.result:open?r.outside:r.inside).step);
    const held=events?(r.outside?.end??s.steps+1)-s.phases[0].step:0;
    eq(s.checks,2*(s.steps-held));
  }
  const yes=rows.filter(r=>r.open),no=rows.filter(r=>!r.open);
  for(const hand of hands){
    eq(all.filter(k=>yes.some(v=>v.hand===hand&&v.code===k)),all);
    for(const n of nights)eq(yes.filter(v=>v.seed===n.seed&&v.hand===hand).length,16);
  }
  const bad=controls.filter(r=>r.stats.phases.some(v=>v.phase==='hidden'));
  const byKind=a=>Object.fromEntries(['shut','soft','among','under'].map(k=>[k,a.filter(r=>r.kind===k).length]));
  const tally=a=>({routes:a.length,steps:sum(a,'steps'),floorChecks:sum(a,'checks'),runSteps:sum(a,'run'),
    metres:+sum(a,'metres').toFixed(5),last:Math.max(...a.map(v=>v.stats.seconds))});
  return {game:lab.identity.game,flat:flat.summary.rows,measured:digest(data),seeds:nights.map(q=>q.seed),
    normal:tally(rows),open:yes.length,exits:yes.filter(r=>r.outside.phase==='free').length,byKind:byKind(yes),
    noisy:yes.filter(r=>r.stats.notes[0][2].noisy).length,refused:no.length,absent:no.filter(r=>r.absent).length,
    warnings:no.reduce((s,r)=>s+r.entry.warningTicks,0),squeezeOnly:yes.filter(v=>kind(v)==='take').length,
    lag:span(yes.map(v=>v.inside.accepted-v.entry.request)),toHidden:span(yes.map(v=>v.inside.end-v.entry.request)),
    toFree:span(yes.map(v=>v.outside.end-v.exit.request)),entry:m.entry,exit:m.exit,controls:tally(controls),
    falseEntries:bad.length,affected:all.filter(k=>bad.some(v=>v.code===k)),falseByKind:byKind(bad),
    handRequired:bad.length===0};
}

function tamper(lab,good){
  const mutations={
    duplicate:d=>d.rows[0]=d.rows[1],
    changedNight:d=>d.nights[0].shut.pop(),
    fakeHold:d=>d.rows.find(r=>r.open).stats.phases[1].hidden=-1,
    noExit:d=>d.rows.find(r=>r.open).stats.notes.pop(),
    earlyPulse:d=>d.rows.find(r=>r.open&&r.entry.need).entry.request--,
    warningAsGrip:d=>d.rows.find(r=>r.absent).stats.uses[0].grab=true,
    vanishedArm:d=>d.rows.find(r=>r.open&&r.entry.need).entry.rawEnd[0]+=.04,
    stickShift:d=>d.controls[0].stats.uses[0].raw[2]+=.01,
    wrongFeet:d=>d.controls[1].control.readings[4][2]+=.01,
    noPulse:d=>d.controls[1].control.signalled=false,
    changedRoute:d=>d.controls[0].offer.step++,
    wrongSpace:d=>d.controls.at(-1).control.readings[1][6][0]+=.01
  };
  for(const [name,mutate] of Object.entries(mutations)){
    const data=structuredClone(good);mutate(data);assert.throws(()=>audit(lab,data),assert.AssertionError,name);
  }
  return Object.keys(mutations);
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,walk,raw,...flags]=process.argv.slice(2),lab=await loadNight(dir,walk);
  try{
    const data=JSON.parse(read(raw)),summary=audit(lab,data);
    if(flags.includes('--mutate'))console.log('rejected',tamper(lab,data));
    console.log(JSON.stringify(summary));
    if(flags.includes('--save'))writeFileSync(flags[flags.indexOf('--save')+1],JSON.stringify(summary)+'\n',{flag:'wx'});
    if(flags.includes('--strict')&&!summary.handRequired){
      console.error('R425: entered while walking with fixed grip in '+summary.falseEntries+' tests.');
      process.exitCode=2;
    }
  }finally{await lab.close();}
}
