// Lead 942 · R425. Can turning the view alone pull the guard into cover,
// or make them leave it? Pinned production modules; no XR drawing or AI edits.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
import {digest,sha} from './locker-night.mjs';
import {loadNight,start,approach,near,distance,wrap} from './xr-shelter-stick.mjs';
import {gesture,settle} from './xr-shelter-trials.mjs';
import {audit} from './xr-shelter-check.mjs';
const eq=assert.deepEqual, same=(x,y)=>near(distance(x,y),0);
const id=({seed,hand,code})=>[seed,hand,code];
const sort=(a,b)=>Number(a.slice(1))-Number(b.slice(1));
const list=a=>[...new Set(a.map(t=>t.code))].sort(sort);
const point=q=>[q.x,q.z];
const span=a=>a.length?[Math.min(...a),Math.max(...a)]:null;
const degrees=(v,hz)=>90*(v.length-1)/hz;

function run(lab,test,mode,turn){
  const {seed,hand,code,kind}=test;
  const d=start(lab,seed,code,hand),{frame,way,b,m,n,source}=d;
  // The saved offer went through JSON. Compare that same representation
  // (the perpendicular vector can contain a signed zero in memory).
  eq(digest(approach(d)),digest(test.offer));
  if(mode==='out')settle(d,gesture(d,'in',false)); // actually walk in first
  const base=d.pulses.length,edge=way.state().cur;
  eq([base,edge.code,edge.kind,edge.mode,edge.open],[Number(mode==='out'),code,kind,mode,true]);
  frame('touch',2,{at:edge.rest});
  const steps=[];
  const save=c=>{
    const {step,axes,turn,click,raw,grab,trigger,fresh,x,z,look,phase,held,d:along,pulses}=c;
    steps.push({step,axes,turn,click,raw,grab,trigger,fresh,x,z,look,phase,held,along,pulses,
      world:source.last.hand,use:source.last.use});
  };
  save(frame('hold',1,{grab:true}));
  const prefix=digest(d.commands);
  // One controller sample per body step, through one second or the first
  // request. No artificial walk, no trigger, no change to the tracked pose.
  for(let j=0;j<m.hz&&d.uses.length===base;j++)save(frame('look',1,{turn,grab:true}));
  frame('release');
  const request=d.uses[base]?.step??null;
  if(request!==null)settle(d,{mode,request});
  else frame('wait',2*m.period);
  const {phases,notes,pulses,uses,starts,seconds,path,inputs,commands}=d.stats();
  assert(!n.C.some(c=>c.awake)&&!n.jobs.length&&seconds<m.data.rules.wakes[0]);
  return {seed,hand,code,kind,mode,turn,prefix,steps,request,phases,notes,pulses,uses,starts,seconds,
    path,inputs,commands,phase:b.phase,hidden:d.p.hidden,on:d.shell.state.on,at:point(b)};
}

// Derive the grip path again, from the starting grip, fixed pivot and
// recorded turn axis, not the game's reported hand position or handle.
function check(lab,original,row,mode,turn){
  const {hz,period,entry,exit}=lab.m,inside=mode==='out',base=Number(inside);
  const {kind,code,id:spot}=original;
  const {steps,request,uses,pulses,phases,notes}=row,first=steps[0],last=steps.at(-1);
  const a=inside?original.exit:original.entry;
  const {need,direction,rest,position}=a;
  eq([id(row),row.mode,row.turn,row.kind,row.starts],[id(original),mode,turn,kind,1]);
  assert(steps.length>=2&&steps.length<=hz+1);
  eq(need,inside?.15:.2);
  same(first.raw,a.rawStart);same(first.world,rest);same(point(first),position);
  const [x,z]=position,dx=rest[0]-x,dz=rest[2]-z,delta=-turn*Math.PI/(2*hz);
  let held=true,signal=null;
  for(const [j,s] of steps.entries()){
    const rot=delta*j,c=Math.cos(rot),v=Math.sin(rot);
    eq([s.step,s.raw,s.grab,s.fresh,s.trigger,s.axes,s.click,s.turn,s.phase],
      [first.step+j,first.raw,true,!j,false,[0,0],false,j?turn:0,inside?'hidden':'free']);
    near(wrap(s.look-first.look),rot);same(point(s),position);
    const world=[x+dx*c+dz*v,rest[1],z+dz*c-dx*v];
    same(world,s.world);
    const along=direction.reduce((sum,t,i)=>sum+t*(world[i]-rest[i]),0);
    const d=Math.max(0,Math.min(need,along)),bar=rest.map((q,i)=>q+d*direction[i]);
    if(distance(world,bar)>lab.api.XR.way.hold)held=false;
    eq(s.held,held);
    if(held)near(s.along,d);
    if(held&&d>=need-1e-9){eq(signal,null);signal=s.step;}
    eq([s.pulses,s.use],[base+Number(signal!==null),signal!==null]);
  }
  eq(request,signal);
  const moved=signal!==null,hidden=inside!==moved,count=base+Number(moved);
  eq([uses.length,pulses.length,phases.length,notes.length],[count,count,2*count,count]);
  if(inside){
    eq([uses[0].label,notes[0][2].spot,phases[1].hidden],['in-cross',code,spot]);
    assert(first.step>phases[1].step&&uses[0].step<phases[1].step);
  }
  if(moved){
    assert(turn!==0);eq(last.step,signal);
    eq(pulses[base],{code,kind,mode,step:signal-1,open:true});
    eq([uses[base].label,uses[base].raw,uses[base].step,uses[base].world],['look',first.raw,signal,last.world]);
    const take=1+Math.ceil(signal/period)*period,end=take+(inside?exit:entry);
    eq(phases.slice(2*base).map(v=>[v.phase,v.step]),[[inside?'exiting':'entering',take],[inside?'free':'hidden',end]]);
    eq([notes.at(-1)[0],notes.at(-1)[2].what],[end-1,inside?'out of hiding':'in hiding']);
  }else eq(steps.length,hz+1);
  eq([row.phase,row.hidden,row.on],[hidden?'hidden':'free',hidden?spot:-1,hidden]);
  const obj=lab.m.data.map.hides[spot];
  same(row.at,hidden?[obj.x,obj.y]:inside?lab.m.faces[code].exit:position);
}

function verify(lab,data,packet){
  const {rows,hz}=packet;
  eq([packet.input,hz,rows.length],[digest(data),lab.m.hz,data.controls.length*6]);
  assert(data.controls.length>0);
  let i=0;
  for(const t of data.controls){
    const original=data.rows.find(o=>o.code===t.code&&o.hand===t.hand&&o.seed===t.seed);
    assert(original.open&&original.entry.need);
    for(const mode of ['in','out']){
      const first=rows[i];
      for(const turn of [0,-1,1]){
        const r=rows[i++];
        eq([r.prefix,r.steps[0]],[first.prefix,first.steps[0]]);
        check(lab,original,r,mode,turn);
      }
    }
  }
  const events=rows.filter(v=>v.request!==null);
  const group=(mode,kind)=>{
    const part=rows.filter(v=>v.mode===mode&&v.kind===kind);
    const still=part.filter(v=>!v.turn),hits=part.filter(v=>v.request!==null);
    const byHand=hand=>hits.filter(v=>v.hand===hand);
    const byAxis=t=>hits.filter(v=>v.turn===t);
    const slots=list(hits);
    return {mode,kind,still:still.length,turns:part.length-still.length,changed:hits.length,
      spots:slots,leftHand:byHand('left').length,rightHand:byHand('right').length,
      leftTurn:byAxis(-1).length,rightTurn:byAxis(1).length,
      angle:span(hits.map(v=>degrees(v.steps,hz)))};
  };
  const first=events[0];assert(first);
  const original=data.rows.find(t=>id(t).join()===id(first).join());
  const edits=[r=>r.steps[1].raw[0]+=.01,r=>r.steps[1].world[2]+=.01,r=>r.steps[2].look+=.01,
    r=>r.steps[1].z+=.01,r=>r.steps[1].turn=0,r=>r.steps.pop(),r=>r.phases.pop(),
    r=>r.request=null,r=>r.steps[1].trigger=true,r=>r.on=!r.on];
  for(const edit of edits){
    const r=structuredClone(first);edit(r);
    assert.throws(()=>check(lab,original,r,first.mode,first.turn),assert.AssertionError);
  }
  return {hz,visits:rows.length,heldSamples:rows.reduce((s,r)=>s+r.steps.length,0),
    last:Math.max(...rows.map(v=>v.seconds)),stationary:rows.filter(v=>!v.turn).length,
    turns:rows.filter(v=>v.turn).length,neutralChanges:events.filter(v=>!v.turn).length,
    changes:events.length,groups:['in','out'].flatMap(m=>['shut','soft'].map(k=>group(m,k))),
    rejected:edits.length,rows:digest(rows)};
}

const [dir,walk,matrix,target,cmd,flag,...extra]=process.argv.slice(2);
assert(['--save','--read'].includes(cmd)&&(!flag||flag==='--strict')&&!extra.length);
const data=JSON.parse(read(matrix)),lab=await loadNight(dir,walk);
try{
  const input=audit(lab,data).measured;
  if(cmd==='--save'){
    const rows=[];
    for(const t of data.controls)for(const mode of ['in','out'])for(const turn of [0,-1,1]){
      try{rows.push(run(lab,t,mode,turn));}catch(e){console.error(id(t),mode,turn);throw e;}
    }
    const packet={input,hz:lab.m.hz,rows};
    verify(lab,data,packet);
    write(target,gzipSync(Buffer.from(JSON.stringify(packet)),{level:9}),{flag:'wx'});
  }
  const bytes=read(target),packet=JSON.parse(gunzipSync(bytes,{maxOutputLength:32*1024*1024}));
  const report=verify(lab,data,packet);
  console.log(JSON.stringify(report));
  console.log('Turn report SHA-256',sha(bytes));
  if(flag&&report.changes){
    console.error('R425: turning alone changed hiding state in '+report.changes+' trials.');
    process.exitCode=2;
  }
}finally{await lab.close();}
