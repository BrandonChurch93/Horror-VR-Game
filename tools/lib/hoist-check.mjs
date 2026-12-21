// R521–523. node tools/lib/hoist-check.mjs [--samples] [--original]
// HOLD LIFT SHALLOW [FIXED_HOLD FIXED_LIFT FIXED_SHALLOW]. Run the
// original three against the original product first. Replay the other
// three on the joined product with the original observations sealed.
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {sha,hash,hz} from './listener-walk.mjs';
import {compile} from './stride-live.mjs';
import {driver} from './van-xr-live.mjs';
import {target as base} from './phone-target.mjs';
import {program,transport} from './hoist-live.mjs';
import {modes,route,offset,eye,query} from './hoist-route.mjs';
import {samples,receipts,original} from './hoist-pins.mjs';
import {door,alarm,replay} from './hoist-replay.mjs';
import {readVisit,stereo} from './alarm-evidence.mjs';
import {inventory} from './alarm-samples.mjs';
import {near,point} from './alarm-replay.mjs';


const eq=assert.deepEqual;
const net={distinct:120,total:121,files:'cea708bdf71f9493431ac3410ebd789e5cbe2421b6556af8b825fdb643a711f6'};
function receipt(dir,id){
  const f=dir+'.evidence';eq(realpathSync(f),resolve(f));
  const s=lstatSync(f);assert(s.isFile()&&s.size>0&&s.size<10000);
  const b=read(f);eq(sha(b),receipts[id],id+' producer');
  assert(/^EVIDENCE \{[^\n]+\}\n$/.test(String(b)));
  return JSON.parse(String(b).slice(9));
}

async function visit(build,pkg,part,id,dir){
  const mode=id.replace(/^new-/,''),p=route(mode);
  const names=part?samples[id]:p.photos;
  eq(names,p.photos.filter(k=>names.includes(k)));
  const local={...p,photos:names},record=readVisit(dir,local),{v,files:here}=record;
  const proof=part?receipt(dir,id):null,files=proof?.files??here,cmd=program(p);
  eq([v.summary,v.script,v.mode,v.commands,v.program],[pkg,pkg.js,mode,...cmd]);
  eq([v.errors,v.failed,v.blocked,v.stop],[[],[],[],null]);
  eq([v.query,v.eye,v.version,v.device,v.iwer],[query,eye,'159.0.8154.6','Meta Quest 3',driver]);
  assert(v.card.includes('SwiftShader'));
  for(const [k,h] of Object.entries(here))eq(files[k],h,id+' '+k);
  const all=inventory(v,p,files);
  const shots=v.shots.filter(s=>names.includes(s.label));
  const decoded=await stereo({...record,v:{...v,shots}},local);
  eq(decoded.draws,names.length);if(!part)eq(all,decoded);
  let network;
  if(build.summary.game===pkg.game)network=transport(v,p,build,pkg);
  else{
    // On the later product, pin the original GET table including body
    // hashes, as verified by compiling the original before the merge.
    eq(pkg,base);const seen=new Map();
    for(const q of v.requests){
      if(seen.has(q.key)){eq(seen.get(q.key),q);assert(q.key.endsWith('.u8'));}
      seen.set(q.key,q);
    }
    network={distinct:seen.size,total:v.requests.length,files:hash([...seen].sort())};
  }
  if(pkg===base)eq(network,net);
  if(proof)eq(proof,{mode,program:cmd,network,files,eyes:all});
  const evidence={id,program:cmd,visit:files['visit.json.gz'],observations:files['observations.json.gz'],
    network,all,decoded,local:names,files:hash(Object.entries(files).sort()),producer:part?receipts[id]:null};
  const result={...record,p,evidence};
  if(pkg===base)eq(hash([v.log,v.beats,v.shots]),original[mode]);
  return result;
}

// Float32 hand/beam transforms are not identical to double precision
// on the CPU. Never give a fractional tolerance to a discrete event.
function match(a,b,k,stats){
  if(a===b)return;
  if(typeof a==='number'&&typeof b==='number'){
    const d=Math.abs(a-b);assert(d<1e-7,k+' delta '+d);
    stats.max=Math.max(stats.max,d);return;
  }
  assert(a&&b&&typeof a==='object'&&typeof b==='object',k);
  eq(Array.isArray(a),Array.isArray(b),k);eq(Object.keys(a).sort(),Object.keys(b).sort(),k);
  for(const key of Object.keys(b))match(a[key],b[key],k+'.'+key,stats);
}

function screen(r,old,fixed){
  const {state:n,game:g,label:k}=r;
  const broken=n.t>=26.5&&n.t<fixed,focused=g.steps>=3080&&broken;
  const held=k==='alert'||k==='clear',up=held||k==='raise'||k==='verify';
  const visible=up||k==='lower'||k==='put-down';
  eq([g.tablet,r.tablet,!!r.tabletEyes],[up,visible,visible],k+' tablet');
  if(visible){
    eq(r.tabletEyes.map(x=>x.front),[true,true]);
    if(held)assert(r.tabletEyes.every(x=>x.worst>0&&x.worst<1),k);
  }
  const clock=n.clock,none='Nothing broken right now.';
  eq(r.tabletWords,up?{clock,camera:1,cameras:9,name:'Lobby',
    sheet:broken?'Broken: The roller door alarm goes off (Loading dock)':none,
    lines:[clock+'    Camera 1 of 9: Lobby',broken?'Broken: Roller door (Loading dock)':none],
    noPicture:null,jobs:broken?[{code:'J5',words:'Roller door (Loading dock)',row:2}]:[]}:null,k);
  const instruction=focused?(old?door:alarm)+' ('+(6-n.faults[0].worked).toFixed(1)+' s)':
    k==='threshold'?'Left trigger: light on':'';
  eq([g.prompt,r.prompt,r.lines,!!r.inside],[instruction,instruction||null,instruction?[instruction]:[],!!instruction],k);
  eq(g.focus,focused?{kind:'job',i:4}:k==='threshold'?{kind:'switch',i:12}:null,k+' target');
  if(instruction){
    eq(r.inside.length,2);
    for(const v of r.inside){
      eq([v.ahead,v.whole],[true,true],k);
      for(const [a,b] of [v.across,v.down])assert(a>=0&&a<b&&b<=1,k);
    }
  }
  return focused;
}
const neighbours=[
  {mesh:'floor_sign__sign__signyellow',glows:'#000000',strength:1},
  {mesh:'recorder_lamp__lens__signyellow',glows:'#ffff3e',strength:5}
];
export function compare(v,tape,old){
  const {p,frames,a,report:{fixed}}=tape,stats={max:0};
  eq([v.mode,v.log.length,v.beats.length],[p.mode,p.rows.length,a.length]);
  eq(v.before,{phase:'title',night:0});eq(v.first,v.log[2].state);eq(v.final,v.log.at(-1).state);
  const clock=v.log[2].clock;assert(Number.isSafeInteger(clock)&&clock>=hz);
  for(const [i,b] of a.entries()){
    const q=v.beats[i];
    eq([q.t,q.rule,q.step,q.jobs,q.sounds,q.events],[b.t,b.rule,b.step,b.jobs,b.sounds,b.events]);
    match(q,b,'tick '+i,stats);
  }
  const caption=[],depths=[],lights=[];
  for(const [i,r] of v.log.entries()){
    const g=r.game,step=Math.max(0,p.k[i]),k=p.labels[i],title=i<2;
    eq([r.i,r.label,r.count,r.clock,r.asked,r.nightSteps,g.steps,r.phase],
      [i,k,i+1,clock+p.k[i],step,step,step,title?'title':'night'],'display '+i);
    eq([r.present,r.views,r.seen,r.light,r.tier,r.source,r.pulses,r.said],
      [true,2,'visible','right','quest','VR sticks and hands',0,''],k);
    eq({n:r.n,head:r.head,left:r.left,right:r.right},p.rows[i],'controllers '+i);
    eq([r.pads,r.wish.hands,r.wish.grab,r.wish.use,r.tabletOnHand],[['left','right'],2,false,false,true]);
    match(r.raw,r.left.pos.map((x,i)=>x+offset[i]),'glove '+i,stats);
    const curtain=i===0||i===2?1:0;
    eq(r.veil,{dark:curtain,edge:0,cut:curtain});
    if(i)eq([r.glove,r.gloves],['on','gloves']);
    if(title){eq(r.state,v.before);continue;}
    const f=frames[i-2];
    eq([f.i,f.step,r.state.t,r.state.step],[i,step,f.night.t,f.night.step]);
    match(r.state,{phase:'night',night:1,caught:null,...f.night},'night '+i,stats);
    for(const obj of ['panel','grips','hand','rig'])match(r[obj],f[obj],obj+' '+i,stats);
    if(step)eq([r.intent.grab,r.intent.throw,r.intent.use,r.intent.hand],[false,false,r.panel.use,r.hand.grip],k);
    // Only the full browser loads the two other, independently lit,
    // yellow meshes. Neither may inherit the blinking material.
    eq(f.dome.sameNameOtherObject,[]);
    eq(r.dome,{...f.dome,sameNameOtherObject:neighbours},k+' beacon');
    match([g.x,g.z,g.yaw,g.shownX,g.shownZ],[f.x,f.z,f.yaw*180/Math.PI,f.rig.x,f.rig.z],'body '+i,stats);
    point([r.look.x,r.look.y,r.look.z,r.look.eyesApart],[g.shownX,g.eye,g.shownZ,.063],k);
    near((r.look.yaw-r.rig.yaw+540)%360,180,k);near(r.look.pitch,g.pitch,k);
    const beam=step<1653||step>=3166;
    eq([g.torch,r.torch.on,g.cam,g.crouch,g.holding,g.hidden,g.phase,g.pace],
      [beam,beam,0,false,-1,-1,'free',f.pace],k+' body');
    eq(g.prompt,f.prompt,k+' prompt');
    if(screen(r,old,fixed))caption.push([step,r.prompt,r.inside]);
    const b=r.panel.buttons[0];
    eq(Object.hasOwn(b,'fromRest'),!old);
    if(step>=3256&&step<=fixed*hz+1){
      depths.push([step,r.hand.tip,b.depth,b.fromRest,r.panel.use,r.state.faults[0].worked]);
      if(!old)near(b.fromRest,.268-r.hand.tip[0],'fixed face '+step);
    }
    if(k&&/^(beacon|dark|beam)-/.test(k))lights.push([k,step,r.dome.glow,r.dome.strength,r.dome.light]);
  }
  eq([caption.length,new Set(caption.map(r=>r[1])).size,lights.length],
    [p.mode==='lift'?46:p.mode==='shallow'&&old?55:41,24,12]);
  return {max:stats.max,prompts:caption.length,unique:24,caption:hash(caption),lights,
    depths:hash(depths),observed:hash([v.log,v.beats,v.shots]),rules:hash(v.beats)};
}
function controls(v,tape,old){
  const rejected=[];
  function bad(k,change){
    const log=v.log.slice(),i=tape.p.labels.indexOf(k);assert(i>2);
    log[i]=structuredClone(log[i]);change(log[i]);
    assert.throws(()=>compare({...v,log},tape,old),{name:'AssertionError'},k);rejected.push(k);
  }
  bad('mammoth',r=>r.clock++);
  bad('lane',r=>r.left.axes[2]=0);
  bad('beacon-1',r=>r.dome.sameNameOtherObject[0].strength=5);
  bad('beacon-3',r=>r.dome.glow=.9);
  bad('dark-2',r=>r.panel.buttons[0].ring=false);
  bad('beam-4',r=>r.game.torch=false);
  bad('short',r=>r.panel.use=true);
  bad('touch',r=>r.hand.tip[0]-=.005);
  bad('panel',r=>r.inside[1].whole=false);
  bad('away',r=>r.panel.use=!r.panel.use);
  bad('tick-12',r=>r.lines[0]=(old?alarm:door)+' (3.0 s)');
  bad('tick-16',r=>r.state.faults[0].worked=0);
  bad('tick-24',r=>r.panel.buttons[0].depth+=.004);
  if(!old)bad('tick-1',r=>r.panel.buttons[0].fromRest-=.004);
  bad('clear',r=>r.tabletWords.lines.pop());
  const beats=v.beats.slice(),i=tape.report.fixed*4;
  beats[i]=structuredClone(beats[i]);beats[i].sounds=beats[i].sounds.filter(s=>s.what!=='fixing');
  assert.throws(()=>compare({...v,beats},tape,old),{name:'AssertionError'});rejected.push('last loud quarter');
  return rejected;
}
export async function audit(dirs,part=false,prior=false){
  const target=prior?base:(await import('./hoist-target.mjs')).target;
  const ids=prior?modes:[...modes,...modes.map(m=>'new-'+m)];
  eq(dirs.length,ids.length);eq(new Set(dirs.map(d=>realpathSync(d))).size,ids.length);
  const build=await compile(target.game,target.tree),records={},results=[],pairs=[];
  try{
    for(const [i,id] of ids.entries())records[id]=await visit(build,i<3?base:target,part,id,dirs[i]);
  }finally{build.site.clean();}
  for(const mode of modes){
    const tape=await replay(mode,prior),rec=records[(prior?'':'new-')+mode];
    const display=compare(rec.v,tape,prior),reject=controls(rec.v,tape,prior);
    eq(compare(rec.v,tape,prior),display);
    results.push({mode,replay:tape.report,control:records[mode].evidence,measured:rec.evidence,display,reject});
    if(!prior){
      const {pair}=await import('./hoist-pixels.mjs');
      pairs.push(await pair(records[mode],rec));
    }
  }
  const summary={game:target.game,tree:target.tree,previous:base.game,results,pairs};
  return {records,summary,seal:hash(summary)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),part=args[0]==='--samples';if(part)args.shift();
  const prior=args[0]==='--original';if(prior)args.shift();
  const {summary,seal}=await audit(args,part,prior);
  console.log('Audit',JSON.stringify(summary));console.log('Seal',seal);
}
