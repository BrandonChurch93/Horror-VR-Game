// Split purposeful hand actions, denied attempts, and the R425 control.
// Only gamepad levels and tracked positions go in. Read back BOTH the
// edge request and the night state; an attempted use is not an entry.
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {digest} from './locker-night.mjs';
import {start,approach,loadNight,near,distance,wrap} from './xr-shelter-stick.mjs';
const eq=assert.deepEqual;
const opposite=v=>v.map(n=>-n);
const along=(a,w,d)=>a.map((v,i)=>v+(w?.[i]??0)*d);
const where=(a,b,c)=>a.map((v,i)=>v+(b[i]-v)*c);
const cases=['left','right'];
const atRule=(press,per)=>1+Math.ceil(press/per)*per;

export function gesture(d,mode,controls){
  const {h,b,way,frame,uses,pulses,r,open,absent}=d,inside=mode==='out';
  const before=b.phase,base=pulses.length;
  const w=way.state(),e=way.edgeOf(h,mode),{rest,kind,need,way:direction}=e;
  eq([before,w.cur?.mode??null],[inside?'hidden':'free',absent?null:mode]);
  if(absent){
    assert(!open&&w.drawn?.code!==h.code&&w.absent.includes(h.code));
  }else{
    eq([w.cur.code,w.cur.kind,w.cur.rest,w.cur.open,w.cur.need,w.cur.way],
      [h.code,kind,rest,open,need,direction]);
  }
  const tag=name=>mode+'-'+name;
  const pad=(name,count,at,grab=false,trigger=false)=>frame(tag(name),count,{at,grab,trigger});
  // Move the tracked controller, not the body. Sample the approach to
  // the handle as well as the travel between squeezing and releasing.
  const from=d.source.last.hand;
  for(let i=1;i<=4;i++)pad('reach',2,where(from,rest,i/4));
  const ready=pad('ready',2,rest);
  near(distance(d.source.last.hand,rest),0);
  const checks=[];
  let warningTicks=0;
  const no=(name)=>{
    eq([uses.length,pulses.length,b.phase],[base+warningTicks,base,before],h.code+' '+mode+' '+name);
    checks.push(name);
  };
  if(controls){
    pad('trigger',2,rest,false,true);
    pad('trigger-move',2,along(rest,direction,need+.002),false,true);
    pad('trigger-off',2,rest);
    // No curtain / coats: the normal trigger can still ask the body
    // why the spot is shut. No edge, squeeze, or hiding request exists.
    if(absent){
      warningTicks=uses.length;
      assert(warningTicks<=4&&uses.every(x=>x.trigger&&!x.grab&&x.pulses===0&&
        x.phase==='free'&&x.focus===h.code&&[tag('trigger'),tag('trigger-move')].includes(x.label)));
      if(warningTicks)assert(b.said.includes(h.shut));
    }
    no('trigger');
    const high=along(rest,[0,1,0],.18);
    pad('above',1,high);
    const miss=pad('miss',1,high,true);
    const held=pad('already-held',2,rest,true);
    assert(miss.fresh&&!miss.held&&!held.fresh&&!held.held);
    pad('held-move',2,along(rest,direction,need+.002),true);
    pad('release-miss',1,rest);
    no('closed before contact');
    if(open&&need){
      const wrong=pad('wrong-grip',1,rest,true);
      const back=pad('wrong-way',3,along(rest,opposite(direction),need),true);
      assert(wrong.held&&back.held);near(back.d,0);
      pad('release-wrong',2,rest);
      no('opposite');
      pad('short-grip',1,rest,true);
      const partial=pad('short',3,along(rest,direction,need/2),true);
      assert(partial.held);near(partial.d,need/2);
      const reset=pad('release-short',d.m.period*2,rest);
      assert(!reset.held);near(reset.d,0);
      no('released halfway');
    }
  }
  const squeeze=pad('squeeze',1,rest,true);
  assert(squeeze.fresh);
  const world=d.source.last.hand;near(distance(world,rest),0);
  let last=squeeze,sub=null;
  if(open&&need){
    eq([squeeze.held,squeeze.pulses],[true,base]);near(squeeze.d,0);
    for(let i=1;i<=4;i++){
      const dist=need*i/5;
      last=pad('travel-'+i,2,along(rest,direction,dist),true);
      near(last.d,dist);assert(last.held&&!last.fresh);
    }
    sub=pad('short-by-mm',1,along(rest,direction,need-.001),true);
    near(sub.d,need-.001);assert(sub.held);no('1 mm short');
    last=pad('cross',1,along(rest,direction,need+.002),true);
    near(last.d,need);
  }
  const rawTravel=distance(squeeze.raw,last.raw),worldTravel=distance(world,d.source.last.hand);
  near(rawTravel,open&&need?need+.002:0);near(worldTravel,rawTravel);
  near(last.x,squeeze.x);near(last.z,squeeze.z);near(wrap(last.look-squeeze.look),0);
  const expected=base+Number(!absent);
  eq([last.pulses,uses.length],[expected,expected+warningTicks]);
  if(!absent){
    const req=pulses.at(-1);
    eq(req,{mode,code:h.code,kind,step:last.step-1,open});
    eq([uses.at(-1).step,uses.at(-1).label,uses.at(-1).trigger],[last.step,last.label,false]);
  }
  if(!open&&absent)pad('missing',2,along(rest,direction,need+.002),true);
  frame(tag('hold'),3,{grab:true});
  frame(tag('let-go'));
  eq([pulses.length,uses.length],[expected,expected+warningTicks]);
  const result={mode,kind,rest,direction,need,given:!!e.given,checks,warningTicks,ready:ready.step,close:squeeze.step,
    short:sub?.step??null,request:absent?null:last.step,rawStart:squeeze.raw,rawEnd:last.raw,
    rawTravel,worldTravel,head:r.head.y,position:[squeeze.x,squeeze.z]};
  return result;
}

export function settle(d,action){
  const {frame,m,b,n,p,phases,h,open,shell,r}=d;
  if(!open){
    frame('denied',m.period*2);
    eq([b.phase,b.hidden,p.hidden,phases.length,shell.state.on],['free',-1,-1,0,false]);
    assert(b.prompt.includes(h.shut));
    if(!d.absent)assert(b.said.includes(h.shut));
    return {phase:b.phase,step:b.steps,prompt:b.prompt,warning:b.said};
  }
  const inside=action.mode==='in',target=inside?'hidden':'free';
  const accepted=atRule(action.request,m.period);
  const end=accepted+(inside?m.entry:m.exit);
  // Do not jump over both transitions with one held picture. The headset
  // turns outward on the first transition, restores the eye on the way out.
  if(b.steps<accepted)frame(action.mode+'-accept',accepted-b.steps);
  eq(b.phase,inside?'entering':'exiting');
  if(b.steps<end-1)frame(action.mode+'-before-end',end-1-b.steps);
  frame(action.mode+'-end');
  eq([phases.at(-2).step,b.steps,b.phase],[accepted,end,target]);
  frame(action.mode+'-settle',2*m.period);
  eq([b.phase,p.hidden,b.hidden,shell.state.on,b.torch,p.flash],
    [target,inside?h.i:-1,inside?h.i:-1,inside,false,false]);
  near(b.x,inside?h.x:h.ex);near(b.z,inside?h.z:h.ez);
  if(inside){
    eq([shell.state.i,p.node],[h.i,h.node]);near(r.eye,h.eye);
    near(wrap(r.look-shell.lookOut(h)),0);assert(b.prompt.includes('get out'));
  }
  return {accepted,end,step:b.steps,phase:b.phase,position:[b.x,b.z],eye:r.eye,look:r.look,
    shell:shell.state.on,hidden:p.hidden,torch:b.torch,time:n.t,prompt:b.prompt};
}

function walkInstead(d){
  const {frame,b,r,way,h,m,uses,pulses,source}=d;
  const {way:direction,rest,need}=way.state().cur;
  eq(need,.2);assert(direction&&d.open);
  frame('fixed-reach',2,{at:rest});
  const c=frame('fixed-grip',1,{at:rest,grab:true});
  const w0=source.last.hand;
  near(distance(w0,rest),0);assert(c.held&&c.fresh&&!uses.length);
  const [x,,z]=direction,u=Math.sin(r.look),v=Math.cos(r.look);
  const axes=[x*v-z*u,x*u+z*v].map(a=>Math.abs(a)<1e-7?0:Math.sign(a)*.45);
  const ticks=Math.round(need*m.hz/m.data.rules.player.sneak);
  const readings=[];
  // One observation per body step: a floating controller cannot borrow
  // movement from a later sample. No pose update during the whole walk.
  for(let j=0;j<=ticks;j++){
    const k=frame(j===ticks?'fixed-stop':'fixed-walk',1,{axes:j===ticks?[0,0]:axes,grab:true});
    eq(k.raw,c.raw);near(wrap(k.look-c.look),0);
    readings.push([k.step,k.x,k.z,k.held,k.d,k.pulses,source.last.hand]);
  }
  const worldTravel=distance(w0,source.last.hand),feet=distance([c.x,c.z],[b.x,b.z]);
  near(uses.length?pulses.length:0,uses.length);
  assert(uses.length<=1);
  frame('fixed-release');
  const signalled=uses.length===1;
  let result=null;
  if(signalled){
    eq(pulses[0],{code:h.code,kind:h.kind,open:true,mode:'in',step:uses[0].step-1});
    near(worldTravel,.2);near(feet,.2);eq(uses[0].raw,c.raw);
    result=settle(d,{mode:'in',request:uses[0].step});
  }else{
    frame('fixed-wait',2*m.period);
    eq([b.phase,d.phases.length],['free',0]);
  }
  return {close:c.step,raw:c.raw,axes,rawTravel:0,feet,worldTravel,signalled,readings,result};
}

export function visit(lab,{seed,hand,code,method='hand'}){
  const d=start(lab,seed,code,hand),offer=approach(d);
  const {m,h,open,absent}=d;
  const row={seed,hand,code,method,open,absent,kind:h.kind,id:h.i,room:d.face.room,offer};
  if(method==='stick'){
    row.control=walkInstead(d);
  }else{
    assert(['hand','picture'].includes(method));
    row.entry=gesture(d,'in',method==='hand');
    row.inside=settle(d,row.entry);
    if(open){
      row.exit=gesture(d,'out',method==='hand');
      row.outside=settle(d,row.exit);
    }
  }
  const stats=row.stats=d.stats();
  assert(stats.gap<1e-8&&stats.rooms.at(-1)===row.room&&stats.checks>0);
  eq(stats.phases.map(v=>v.phase),!open?[]:method==='stick'?
    (row.control.signalled?['entering','hidden']:[]):['entering','hidden','exiting','free']);
  assert(!d.n.C.some(c=>c.awake)&&!d.n.jobs.length&&stats.seconds<m.data.rules.wakes[0]);
  return {row,commands:d.commands};
}

export function matrix(lab){
  const rows=[],controls=[];
  for(const hand of cases){
    const seen=new Set();
    for(const {seed,code,open} of lab.flat.rows){
      try{
        const {row}=visit(lab,{seed,code,hand});
        eq(row.open,open);rows.push(row);
        if(open&&row.entry.need&&!seen.has(code)){
          seen.add(code);
          const {row:still}=visit(lab,{seed,code,hand,method:'stick'});
          controls.push(still);
        }
      }catch(e){console.error({seed,hand,code,open});throw e;}
    }
    console.log(hand,'through',rows.length,'walks and',controls.length,'separate controls');
  }
  return {identity:lab.identity,nights:lab.flat.nights,rows,controls};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,walk,arg,...tail]=process.argv.slice(2),lab=await loadNight(dir,walk);
  try{
    if(arg==='--sample'){
      for(const code of tail)for(const hand of cases)for(const open of [true,false]){
        const pair=lab.flat.rows.find(v=>v.code===code&&v.open===open);
        if(!pair)continue;
        const test={code,hand,seed:pair.seed};
        console.log('Checking',test);
        const {row}=visit(lab,test);
        console.log(row.kind,row.open,row.absent,row.stats.steps,row.stats.seconds,row.stats.phases.map(o=>o.phase),row.stats.pulses);
        if(row.open&&row.entry.need){
          const {row:{control:c}}=visit(lab,{...test,method:'stick'});
          console.log('Still pad',c.rawTravel,'feet',c.feet,'request',c.signalled);
        }
      }
    }else{
      assert(arg==='--report'&&tail.length===1);
      const run=matrix(lab);
      console.log('raw digest',digest(run));
      writeFileSync(tail[0],JSON.stringify(run)+'\n',{flag:'wx'});
    }
  }finally{await lab.close();}
}
