// R726. Test one visual change on the identical sequence of displayed
// inputs. The control is the R725 recording, with taper-build's build
// stamp proof. Do not invent a display for the simulated hide at 39106.
// AMBER=out/work/amber561 CLASP=out/work/clasp569 BRONZE=out/work/bronze571 \
//   node tools/lib/hem-check.mjs [out/work/hem573]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {before,first,order,ends} from './clasp-live.mjs';
import {prefix} from './clasp-check.mjs';
import {displays,ending} from './daybreak-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {schedule,current as recorded} from './taper-run.mjs';
import {candidate,current} from './hem-build.mjs';
import {safety} from './hem-safety.mjs';
import {pair} from './hem-run.mjs';
import {prepare,inspect,control,marks} from './hem-sight.mjs';
import {turn,poses} from './hem-turn.mjs';
const eq=assert.deepStrictEqual;
const sight='2f94b91940f3fd8cff5d1194a8be864d60f989c982a0b2fe1b844088b5928428';
const prompt='Left grip on the edge, pulled open: hide in here (Upright sarcophagus)';
const same=(x,y,at)=>{
  if(hash(x)===hash(y))return;
  const keys=new Set([...Object.keys(x),...Object.keys(y)]);
  const mismatch=[...keys].filter(k=>JSON.stringify(x[k])!==JSON.stringify(y[k]));
  assert.fail(at+' changed '+mismatch.join(' '));
};
const near=(x,y)=>assert(Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<1e-10,x+' != '+y);
const sub=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];

// RGB is a 1280 x 640 pair. Neither a bright pixel nor the bounding
// rectangle of a text plane is sufficient evidence of an overlap.
export function layer(a,b){
  assert(a.bare.equals(b.bare));
  const eyes=[];
  for(let e=0;e<2;e++){
    let moved=0,old=0,now=0,common=0,restored=0,extra=0;
    // A transparent edge can round to its background colour on the
    // Statue and still alter the room in a redraw with the Statue gone.
    // Measure that redraw separately. Keep the live check pixel-exact.
    const ranges=[[640,640,-1,-1],[640,640,-1,-1]],diagnostic=[];
    for(let y=0;y<640;y++)for(let x=0;x<640;x++){
      const i=3*((2*y+e)*640+x),o=sub(a.live,a.bare,i),n=sub(b.live,b.bare,i);
      const v=sub(a.live,b.live,i),p=sub(a.pursuer,b.pursuer,i);
      old+=+o;now+=+n;common+=+(o&&n);moved+=+v;
      if(o&&!n){assert(!sub(b.live,a.bare,i));restored++;}
      if(o||n)for(const k of o&&n?[0,1]:[+n]){
        const q=ranges[k];
        q[0]=Math.min(q[0],x);q[1]=Math.min(q[1],y);
        q[2]=Math.max(q[2],x);q[3]=Math.max(q[3],y);
      }
      if(!o&&!n&&v)extra++;
      if(!o&&!n&&p){
        assert(!v&&(sub(a.live,a.pursuer,i)||sub(b.live,b.pursuer,i)));
        diagnostic.push([x,y,...a.live.subarray(i,i+3),...a.pursuer.subarray(i,i+3),...b.pursuer.subarray(i,i+3)]);
      }
    }
    eq(extra,0);assert(restored&&now&&moved);
    for(const [x,y] of diagnostic)
      assert(ranges.some(([l,t,r,b])=>x>=l&&x<=r&&y>=t&&y<=b),JSON.stringify({x,y,ranges}));
    console.log('Diagnostic',e,JSON.stringify({ranges,diagnostic}));
    eyes.push({moved,old,now,common,restored,extra,diagnostic});
  }
  return eyes;
}
export function permitted(a,b,mode){
  const allowed=new Map();
  eq(a.log.length,b.log.length);
  for(const [i,r] of a.log.entries()){
    const t=b.log[i],k=r.game.steps,id=mode+' '+i+' @'+k;
    if(hash(t)===hash(r))continue;
    // Only the outward look, before the return and first squeeze.
    assert(mode==='beam'&&k>=marks[0]&&k<marks[2],id);
    eq([r.phase,r.game.phase,r.game.focus,r.game.torch,r.game.tablet,r.tablet,r.prompt,r.lines],
      ['night','free',{kind:'hide',i:16},true,false,false,prompt,[prompt]],id);
    same({...t,board:r.board,inside:r.inside},r,id);
    near(r.board.y-t.board.y,.18);
    eq({...t.board,y:r.board.y},r.board,id);
    eq([r.board.fits,t.inside.length],[true,2],id);
    for(const [e,v] of t.inside.entries()){
      const u=r.inside[e];
      eq([v.ahead,v.whole],[true,true],id);
      assert(v.down[0]>u.down[0]&&v.down[1]>u.down[1],id);
    }
    allowed.set(i,{step:k,from:r.board.y,to:t.board.y,yaw:r.board.yaw,eyes:t.inside});
  }
  return allowed;
}
export function checkShots(a,b,allowed){
  const changes=[],sameSteps=[],m=a.v.mode;
  let reads=0,matched=0;
  eq(a.observations.length,b.observations.length);
  for(const [j,{s,r,b:rgb}] of a.observations.entries()){
    const {s:t,b:out}=b.observations[j],at=m+' '+s.step+' display '+s.index;
    eq([s.index,s.age,r.i],[t.index,t.age,t.index],at);
    eq(Object.keys(out),Object.keys(rgb),at);
    const diff=[];
    for(const [i,f] of s.frames.entries()){
      const g=t.frames[i];reads++;
      eq([f.mode,f.frame,f.draws],[g.mode,g.frame,g.draws],at);
      if(rgb[f.mode].equals(out[g.mode])){eq(g,f,at);matched++;}
      else diff.push(f.mode);
    }
    if(!allowed.has(s.index)){
      eq(diff,[],at);same(t,s,at);sameSteps.push([s.step,s.age]);continue;
    }
    eq(diff,['live','held','pursuer','again'],at);
    eq([s.actor,s.draw.drawn,t.draw.drawn,r.game.steps],[0,false,false,s.step]);
    const u=s.draw.board,v=t.draw.board;
    near(u.world[13]-v.world[13],.18);
    near(u.world[13],r.board.y);near(v.world[13],allowed.get(s.index).to);
    const world=v.world.slice();world[13]=u.world[13];
    same({...t,frames:s.frames,draw:{...t.draw,board:{...v,world}}},s,at);
    const lenses=hash(t.draw.eyes),eyes=layer(rgb,out);
    eq(sha(out.bare),sha(rgb.bare));
    changes.push({step:s.step,lenses,eyes,old:sha(rgb.live),now:sha(out.live),bare:sha(out.bare)});
  }
  eq(changes.map(c=>c.step),m==='beam'?marks.slice(0,2):[]);
  return {reads,matched,changed:changes,exact:sameSteps.length};
}
export function compare(mode,a,b,build){
  const x=a.v,y=b.v,p=schedule(mode);
  const ctx={seed:7,count:first,tape:before},end={seed:7,hide:p.caught?null:'H17'};
  const old=displays(x,p,recorded,ctx),test=displays(y,p,current,ctx);
  eq(test,old);
  const endingNow=ending(y,p,end);eq(endingNow,ending(x,p,end));
  eq(Object.keys(x),Object.keys(y));
  for(const key of Object.keys(x)){
    if(!['summary','script','requests','log','shots'].includes(key))eq(hash(y[key]),hash(x[key]),mode+' '+key);
  }
  eq(prefix(y),prefix(x));
  const allowed=permitted(x,y,mode),result=checkShots(a,b,allowed);
  eq(result.reads,test.frames);
  eq([y.interruption.step,y.interruption.result.win,y.interruption.result.caughtBy,y.interruption.result.jobsFixed],
    [ends[mode].last,mode==='beam',ends[mode].who,3]);
  const {line,next,endT}=endingNow;
  const received=network(y,build);
  return {mode,...test,received,placed:[...allowed.values()],...result,beats:hash(y.beats),log:hash(y.log),
    commands:p.commands,program:p.program,line,next,endT};
}

export async function coverage(prev,trial){
  const data=await prepare(prev.result.beam,poses);
  const a=inspect(prev.result.beam,data),b=inspect(trial.result.beam,data);
  eq(hash(a),sight);eq(a.room,b.room);eq(a.sim,b.sim);
  eq(b.sim.changes,[[39031,650.5,'entering'],[39106,651.75,'hidden']]);
  const views=[];
  for(const [j,r] of a.records.entries()){
    const t=b.records[j];
    eq([r.step,r.pose,r.grip,r.head,r.held,r.pull,r.bare],[t.step,t.pose,t.grip,t.head,t.held,t.pull,t.bare]);
    if(j>=2)eq(r,t);
    const eyes=[];
    for(const [i,e] of r.eyes.entries()){
      const f=t.eyes[i];
      eq(e.analytic,f.analytic);assert(f.ink>0&&f.light>0);
      const names=Object.keys(e.parts).filter(k=>k!=='outside'&&k!=='blocked');
      for(const k of names){
        const u=e.parts[k],v=f.parts[k];
        eq([u.pixels,u.bounds],[v.pixels,v.bounds]);
        if(k!=='legs 0')eq(u.ink,0);
      }
      const leg=e.parts['legs 0'],lx=f.parts['legs 0'];
      const clear=names.every(k=>f.parts[k].ink===0);
      const gap=lx.bounds?f.box[1]-lx.bounds[3]-1:null;
      const out={e:i,ink:[e.ink,f.ink],bright:[e.light,f.light],before:e.box,after:f.box,
        overlap:[e.shared,f.shared],leg:[leg.ink,lx.ink],shared:[leg.shared,lx.shared],
        brightLeg:[leg.bright,lx.bright],contrast:[leg.covered,lx.covered],rows:[leg.rows,lx.rows],
        across:[leg.across,lx.across],visible:lx.pixels,gap,clear};
      console.log('Eye',r.step,JSON.stringify(out));eyes.push(out);
    }
    views.push({step:r.step,eyes});
  }
  const sweep=turn(prev.result.beam,trial.result.beam,data.positions);
  console.log('Turn',JSON.stringify(sweep));
  return {prior:sight,test:hash(b),room:hash(data.room.stamp),sim:b.sim,views,sweep};
}
export function beam({v}){
  const at=k=>v.log.find(x=>x.game.steps===k);
  const entry=at(39031),inside=v.log.find(r=>r.game.steps>=39106);
  eq([entry.game.phase,entry.player.hidden,inside.game.steps,inside.game.phase,inside.player.hidden,inside.game.torch],
    ['entering',null,39121,'hidden','H17',false]);
  assert(!at(39106)&&v.shots.some(s=>s.step===39121)&&!v.shots.some(s=>s.step===39106));
  const grip=[39015,39021,39027,39028].map(k=>{
    const r=at(k);
    eq([r.cur.code,r.cur.mode,r.cur.held,r.controls.left.buttons[1],r.game.phase],
      ['H17','in',true,1,'free']);
    return [k,r.pulses,!!r.intent.use];
  });
  eq(grip.map(g=>g.slice(1)),[[4,false],[4,false],[4,false],[5,true]]);
  return {grip,entry:entry.game.steps,inside:inside.game.steps};
}
export async function verify({prev,trial}){
  eq(hash(prev.store),control);
  const build=await candidate(),cases=[];
  try{
    for(const mode of order){
      const v=compare(mode,prev.result[mode],trial.result[mode],build);
      cases.push(v);console.log('Visit',JSON.stringify(v));
    }
  }finally{build.site.clean();}
  const using=beam(trial.result.beam),scope=await safety(),sightline=await coverage(prev,trial);
  eq(beam(prev.result.beam),using);
  return {control,trial:hash(trial.store),code:current.trial,cases,using,scope,sightline};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  assert(process.argv.length<=3);sharp.concurrency(1);sharp.cache(false);
  const data=await pair(process.argv[2]),proof=await verify(data);
  console.log('Hem verified',hash(proof),'store',proof.trial,'new eyes',proof.sightline.test);
}
