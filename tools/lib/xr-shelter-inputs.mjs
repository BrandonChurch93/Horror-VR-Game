// Recover the exact inputs for an existing receipt without touching it.
// Full tracking-space samples for the fixed-grip test, not just endpoints.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync} from 'node:fs';
import {gzipSync,gunzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {digest,sha} from './locker-night.mjs';
import {loadNight,near,distance,wrap} from './xr-shelter-stick.mjs';
import {visit} from './xr-shelter-trials.mjs';
import {audit} from './xr-shelter-check.mjs';

const eq=assert.deepEqual;
const checkDistance=(a,b,d=0)=>{eq(a.length,b.length);near(distance(a,b),d);};
const pos=c=>[c.x,c.z];
function inspect(r,commands){
  const {stats:s,offer:o,control:c}=r;
  const exactly=label=>{
    const part=commands.filter(v=>v.label===label);
    eq(part.length,1,label);return part[0];
  };
  let at=0,run=0,stopped=false;
  for(const v of commands){
    eq(v.from,at);at+=v.count;eq(v.step,at);
    assert(v.count>=1&&Number.isInteger(v.count)&&Math.hypot(...v.axes)<1.000001&&Math.abs(v.turn)<=1);
    if(!stopped){
      assert(!v.grab&&!v.trigger&&!v.held&&v.phase==='free'&&v.pulses===0);
      if(v.pace==='run')run+=v.count;
      if(v.label==='offer')stopped=true;
    }else if(!c||v.label!=='fixed-walk'){
      eq([v.click,v.axes,v.turn],[false,[0,0],0]);
    }
  }
  eq([at,run,commands[0].label,commands[0].step],[s.steps,s.run,'office',1]);
  const first=exactly('offer');
  eq([first.step,first.x,first.z,first.head],[o.step,o.x,o.z,o.head]);
  if(c){
    const close=exactly('fixed-grip'),stop=exactly('fixed-stop');
    const walk=commands.filter(v=>v.label==='fixed-walk');
    eq(walk.length,12);
    eq([close.raw,close.fresh,close.step,close.grab,close.pulses],[c.raw,true,c.close,true,0]);
    for(const [i,v] of [...walk,stop].entries()){
      const [step,x,z,held,d,pulses]=c.readings[i];
      eq([v.step,v.count,v.grab,v.trigger,v.raw,v.head,v.turn,v.click,v.fresh],
        [step,1,true,false,close.raw,close.head,0,false,false]);
      eq([v.x,v.z,v.held,v.d,v.pulses,v.axes],[x,z,held,d,pulses,i===12?[0,0]:c.axes]);
      near(wrap(v.look-close.look),0);
    }
    checkDistance(pos(close),pos(stop),c.feet);
    eq(exactly('fixed-release').grab,false);
  }else for(const a of [r.entry,r.exit].filter(Boolean)){
    const take=name=>exactly(a.mode+'-'+name);
    const n=Number(a.mode==='out'),before=n?'hidden':'free',ready=take('ready'),close=take('squeeze');
    const checks=commands.filter(v=>v.step>=ready.step&&v.step<close.step);
    for(const v of checks){
      eq([v.phase,v.pulses,v.head],[before,n,ready.head]);
      checkDistance(pos(v),pos(close));near(wrap(v.look-close.look),0);
    }
    eq([ready.step,close.step,close.raw,close.grab,close.trigger,close.fresh],[a.ready,a.close,a.rawStart,true,false,true]);
    for(const name of ['trigger','trigger-move'])eq([take(name).trigger,take(name).grab],[true,false]);
    eq([take('miss').held,take('miss').fresh,take('already-held').fresh,take('already-held').held],[false,true,false,false]);
    checkDistance(take('miss').raw,close.raw,.18);checkDistance(take('already-held').raw,close.raw);
    const travel=r.open&&a.need>0;
    if(travel){
      const wrong=take('wrong-way'),partial=take('short'),reset=take('release-short');
      checkDistance(wrong.raw,close.raw,a.need);near(wrong.d,0);
      checkDistance(partial.raw,close.raw,a.need/2);near(partial.d,a.need/2);near(reset.d,0);
      eq([wrong.held,partial.held,reset.held,reset.grab],[true,true,false,false]);
      for(const [j,k] of ['squeeze','travel-1','travel-2','travel-3','travel-4','short-by-mm','cross'].entries()){
        const v=take(k),d=j<5?j*a.need/5:j===5?a.need-.001:a.need+.002;
        eq([v.pulses,v.phase,v.grab,v.trigger,v.held],[n+Number(j===6),before,true,false,true]);
        checkDistance(v.raw,a.rawStart,d);near(v.d,Math.min(d,a.need));
        checkDistance(pos(v),pos(close));near(wrap(v.look-close.look),0);
      }
      eq([take('short-by-mm').step,take('cross').step,take('cross').raw],[a.short,a.request,a.rawEnd]);
    }else eq(close.pulses,n+Number(!r.absent));
    eq(take('let-go').grab,false);
  }
  // Both structural checks and exact receipts, so e.g. a transient drift
  // cannot vanish in compression or be replaced by the final hand pose.
  eq(digest(commands),s.commands);
}

// The hinged panel is not the only way to get a consistent answer. Check
// rotation from its outward travel, position from the panel midpoint, and
// separation from the input line, against the mesh. Soft cover and the
// inside edges serve as controls. No assertion about finger contact.
function barTest(r,bars,commands,settings){
  const shut=r.kind==='shut',take=['among','under'].includes(r.kind);
  const labels=mode=>[mode+'-squeeze',...(take?[]:['travel-1','travel-2','travel-3','travel-4','short-by-mm','cross'].map(l=>mode+'-'+l))];
  eq(bars.map(b=>b.label),!r.open?[]:r.control?['fixed-grip','fixed-stop']:[...labels('in'),...labels('out')]);
  const span=2*settings.aside,values=[];
  for(const b of bars){
    const k=commands.find(v=>v.step===b.step),outside=b.mode==='in';
    eq([k.label,k.d,k.grab,k.held],[b.label,b.d,true,true]);
    const {rest,way,left2}=outside?r.offer.edge:{rest:r.exit.rest,way:r.exit.direction};
    const point=rest.map((x,i)=>x+(way?.[i]??0)*b.d);
    checkDistance(point,b.logic);
    const arc=shut&&outside?span-Math.sqrt(span*span-b.d*b.d):0;
    checkDistance(b.at,b.logic,arc);
    if(shut&&outside){
      near(b.panel.wide,span);
      const dir=[left2[0],0,left2[1]];
      checkDistance(b.at,point.map((x,i)=>x-dir[i]*arc));
      const hinge=rest.map((x,i)=>x-dir[i]*span);
      checkDistance(hinge,b.at,span);
      checkDistance(b.panel.at,hinge.map((x,i)=>(x+b.at[i])/2));
      const yaw=b.panel.turn*Math.PI/180;
      checkDistance(b.at,[hinge[0]+Math.cos(yaw)*span,hinge[1],hinge[2]-Math.sin(yaw)*span]);
      checkDistance(b.size,[settings.bar.thick,settings.bar.long,settings.bar.thick]);
    }
    const overshoot=b.label.endsWith('-cross') ? .002 : 0;
    checkDistance(b.hand,b.logic,overshoot);
    checkDistance(b.hand,b.at,Math.hypot(arc,overshoot));
    values.push(+distance(b.at,b.logic).toFixed(9));
  }
  return values;
}

export function checkInputs(data,packed){
  const rows=[...data.rows,...data.controls];
  const {commands,bars,settings}=JSON.parse(gunzipSync(packed,{maxOutputLength:32*1024*1024}));
  eq([commands.length,bars.length],[rows.length,rows.length]);
  eq([settings.aside,settings.bar.long,settings.bar.thick],[.18,.24,.035]);
  const curve=[],affected=new Set();
  let stationary=0,hinges=0,exits=0,slides=0;
  for(const [i,r] of rows.entries()){
    inspect(r,commands[i]);
    const arc=barTest(r,bars[i],commands[i],settings);
    if(!r.open)continue;
    if(r.kind==='shut'){
      affected.add(r.code);
      if(r.control)stationary++;else{
        hinges++;const offsets=arc.slice(0,7);
        if(!curve.length)curve.push(...offsets);else eq(offsets,curve);
      }
    }else if(r.kind==='soft'&&!r.control)slides++;
    if(!r.control)exits++;
  }
  const i=data.rows.length;
  const sample=structuredClone(commands[i]);
  sample.filter(v=>v.label==='fixed-walk')[5].raw[1]+=.03;
  const r=structuredClone(rows[i]);r.stats.commands=digest(sample);
  assert.throws(()=>inspect(r,sample),assert.AssertionError);
  const j=rows.findIndex(x=>x.open&&x.kind==='shut');
  const fake=structuredClone(bars[j]);fake[6].at=fake[6].logic;
  assert.throws(()=>barTest(rows[j],fake,commands[j],settings),assert.AssertionError);
  const turn=structuredClone(bars[j]);turn[3].panel.turn+=2;
  assert.throws(()=>barTest(rows[j],turn,commands[j],settings),assert.AssertionError);
  return {sequences:rows.length,observations:commands.reduce((a,b)=>a+b.length,0),
    fixedHeld:commands.slice(i).flat().filter(v=>['fixed-grip','fixed-walk','fixed-stop'].includes(v.label)).length,
    falseNegativeRejected:true,falseBarRejected:true,falseHingeRejected:true,hinges,stationary,exits,slides,
    affected:[...affected],separationMetres:curve,meshSamples:bars.flat().length,
    geometry:digest(bars),streams:digest(commands),matrix:digest(data),compressed:sha(packed)};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,walk,raw,target,mode,...options]=process.argv.slice(2);
  assert(options.length===0||mode==='--read'&&options.length===1&&options[0]==='--strict');
  const data=JSON.parse(read(raw)),lab=await loadNight(dir,walk);
  try{
    eq(audit(lab,data).measured,digest(data));
    if(mode==='--reconstruct'){
      const commands=[],bars=[];
      for(const saved of [...data.rows,...data.controls]){
        const snapshots=[];lab.onBar=s=>snapshots.push(s);
        const trial=visit(lab,saved);
        eq(digest(trial.row),digest(saved));commands.push(trial.commands);bars.push(snapshots);
      }
      const {aside,bar}=lab.api.XR.way;
      const bytes=gzipSync(Buffer.from(JSON.stringify({settings:{aside,bar},commands,bars})),{level:9});
      checkInputs(data,bytes);writeFileSync(target,bytes,{flag:'wx'});
    }else eq(mode,'--read');
    const result=checkInputs(data,read(target));
    console.log(result);
    if(options.includes('--strict')&&result.separationMetres.some(v=>v>0)){
      console.error('R462: grip and visible bar diverge on '+result.affected.length+' hinged edges.');
      process.exitCode=2;
    }
  }finally{await lab.close();}
}
