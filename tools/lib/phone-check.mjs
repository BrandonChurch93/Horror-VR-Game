// R518 / R519: check the night, not just the saved images. Arguments:
// [--samples] [--original] releaseDir poseDir absentDir [newRelease newPose newAbsent]
// --original checks three runs against the pre-instruction source. Without
// it, replay on the new source and compare both sets against that one replay.
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {isDeepStrictEqual as same} from 'node:util';
import {sha,hash,hz,rules} from './listener-walk.mjs';
import {compile} from './stride-live.mjs';
import {driver} from './van-xr-live.mjs';
import {target as base} from './alarm-reset-target.mjs';
import {program,transport} from './phone-live.mjs';
import {modes,route,offset,eye,query} from './phone-route.mjs';
import {samples,receipts} from './phone-pins.mjs';
import {ear,tilt,replay,eachStep} from './phone-replay.mjs';
import {readVisit,stereo} from './alarm-evidence.mjs';
import {inventory} from './alarm-samples.mjs';
import {near,point} from './alarm-replay.mjs';
import {indicators,pair} from './phone-pixels.mjs';

const eq=assert.deepEqual,light=rules.stage.tellLight;
const keys=['drop','stop','rest','back','waiting'];
const net={distinct:120,total:121,files:'55286f477442634334a1152e6439d088ed28c36fc606df8123bfe039f6ed763b'};
const at=r=>r.game.steps>=3053&&r.game.steps<3466;
function receipt(dir,id){
  const f=dir+'.evidence';eq(realpathSync(f),resolve(f));
  const s=lstatSync(f);assert(s.isFile()&&s.size>0&&s.size<10000);
  const b=read(f);eq(sha(b),receipts[id],id+' producer');
  assert(/^EVIDENCE \{[^\n]+\}\n$/.test(String(b)));
  return JSON.parse(String(b).slice(9));
}

async function visit(build,pkg,part,id,dir){
  const mode=id.replace(/^new-/,''),p=route(mode);
  const names=part?samples[mode]:p.photos;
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
  evidence.indicators=await indicators(result);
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
function controller(r,input,mode,stats){
  const {loss=null,...sent}=structuredClone(input),k=r.label;
  const missing=loss==='absent',masked=loss==='pose';
  eq(loss,mode!=='release'&&keys.slice(0,3).includes(k)?mode:null);
  const closed=!!sent.left.buttons[1];
  // IWER clears its local button on the first disconnected display.
  // It is NOT a reported release: there is no left source to read.
  if(missing&&k==='drop'){assert(closed);sent.left.buttons[1]=0;}
  const physical=sent.left.buttons[1];
  eq({n:r.n,head:r.head,left:r.left,right:r.right},sent,'pose '+r.i);
  eq(r.pads,{loss,masked:masked?[1,1]:[0,0],connected:!missing,
    sources:missing?['right']:['left','right'],physical,reported:missing?null:physical},k+' pad');
  eq([r.wish.hands,r.wish.grab,r.wish.use,r.tabletOnHand],[loss?1:2,closed,false,!loss],k+' wish');
  if(loss)eq([r.hand,r.raw,r.intent.hand],[null,null,null]);
  else match(r.raw,sent.left.pos.map((x,i)=>x+offset[i]),'controller '+r.i,stats);
  if(r.game.steps)eq([r.intent.grab,r.intent.throw,r.intent.use,r.intent.hand],
    [false,false,r.panel.use,r.hand?.grip??null],k+' requested action');
}
function screen(r,old){
  const {state:n,game:g,label:k,tell:l}=r;
  const broken=n.t>=26.25&&n.t<57.75,active=n.player.fixing==='J2';
  const held=k==='alert'||k==='clear',up=held||k==='raise'||k==='verify';
  const visible=up||k==='lower'||k==='put-down';
  eq([g.tablet,r.tablet,!!r.tabletEyes],[up,visible,visible],k+' tablet');
  if(visible){
    eq(r.tabletEyes.map(x=>x.front),[true,true]);
    if(held)assert(r.tabletEyes.every(x=>x.worst>0&&x.worst<1),k);
  }
  const clock=n.clock,none='Nothing broken right now.';
  eq(r.tabletWords,up?{clock,camera:1,cameras:9,name:'Lobby',
    sheet:broken?'Broken: The phone keeps ringing (Staff room)':none,
    lines:[clock+'    Camera 1 of 9: Lobby',broken?'Broken: Phone (Staff room)':none],
    noPicture:null,jobs:broken?[{code:'J2',words:'Phone (Staff room)',row:2}]:[]}:null,k);
  const instruction=at(r)?(old?ear:tilt)+' ('+(4-n.faults[0].worked).toFixed(1)+' s)':
    k==='threshold'?'Left trigger: light on':'';
  eq([g.prompt,r.prompt,r.lines,!!r.inside],[instruction,instruction||null,instruction?[instruction]:[],!!instruction],k);
  if(at(r))eq(g.focus,{kind:'job',i:1});
  else if(g.steps>=3466)eq(g.focus,null);
  if(instruction){
    eq(r.inside.length,2);
    for(const v of r.inside){
      eq([v.ahead,v.whole],[true,true],k);
      for(const [a,b] of [v.across,v.down])assert(a>=0&&a<b&&b<=1,k);
    }
  }
  const colour=broken?(n.t*2%1<.5?'#ff2a1a':'#400000'):n.t>=57.75?'#30d060':'#200000';
  eq(l.tells[1],{code:'J2',colour,set:colour},k+' indicator');
  const name='phone_handset@J2',lamp=light.hand;
  eq([l.code,l.hand,l.strength,l.reach,l.colour],active?
    ['J2',name,lamp.candela,lamp.reach,light.color]:[null,null,0,light.reach,light.color],k+' light');
  if(active){
    const start=r.grips[0].at,d=[g.x,g.eye,g.z].map((v,i)=>v-start[i]),f=lamp.outFor[name]/Math.hypot(...d);
    eq(lamp.outFor[name],.15);
    eq(l.at,start.map((v,i)=>+(v+d[i]*f).toFixed(4)),k+' source');
  }else eq(l.at,[0,-50,0]);
}
export function compare(v,tape,old){
  const {p,frames,a}=tape,stats={max:0};
  eq([v.mode,v.log.length,v.beats.length],[p.mode,p.rows.length,a.length]);
  eq(v.before,{phase:'title',night:0});eq(v.first,v.log[2].state);eq(v.final,v.log.at(-1).state);
  const clock=v.log[2].clock;assert(Number.isSafeInteger(clock)&&clock>=hz);
  for(const [i,b] of a.entries()){
    const q=v.beats[i];eq([q.t,q.rule,q.step,q.jobs,q.sounds,q.events],[b.t,b.rule,b.step,b.jobs,b.sounds,b.events]);
    match(q,b,'tick '+i,stats);
  }
  const caption=[],lights=[];
  for(const [i,r] of v.log.entries()){
    const g=r.game,step=Math.max(0,p.k[i]),k=p.labels[i],title=i<2;
    eq([r.i,r.label,r.count,r.clock,r.asked,r.nightSteps,g.steps,r.phase],
      [i,k,i+1,clock+p.k[i],step,step,step,title?'title':'night'],'display '+i);
    eq([r.present,r.views,r.seen,r.light,r.tier,r.source,r.pulses,r.said],
      [true,2,'visible','right','quest','VR sticks and hands',0,''],k);
    controller(r,p.rows[i],p.mode,stats);
    const curtain=i===0||i===2?1:0;
    eq(r.veil,{dark:curtain,edge:0,cut:curtain});
    if(i)eq([r.glove,r.gloves],['on','gloves']);
    if(title){eq(r.state,v.before);continue;}
    const f=frames[i-2];
    eq([f.i,f.step,r.state.t,r.state.step],[i,step,f.night.t,f.night.step]);
    match(r.state,{phase:'night',night:1,caught:null,...f.night},'night '+i,stats);
    for(const obj of ['panel','grips','hand','rig'])match(r[obj],f[obj],obj+' '+i,stats);
    match([g.x,g.z,g.yaw,g.shownX,g.shownZ],[f.x,f.z,f.yaw*180/Math.PI,f.rig.x,f.rig.z],'body '+i,stats);
    point([r.look.x,r.look.y,r.look.z,r.look.eyesApart],[g.shownX,g.eye,g.shownZ,.063],k);
    near((r.look.yaw-r.rig.yaw+540)%360,180,k);near(r.look.pitch,g.pitch,k);
    const beam=step<1638||step>=3020;
    eq([g.torch,r.torch.on,g.cam,g.crouch,g.holding,g.hidden,g.phase,g.pace],
      [beam,beam,0,false,-1,-1,'free',f.pace],k+' body');
    eq(g.prompt,old?f.prompt.replace(tilt,ear):f.prompt,k+' prompt');
    screen(r,old);
    if(at(r))caption.push([step,r.prompt,r.inside]);
    if(r.tell.hand)lights.push(step);
  }
  eq(caption.length,31);eq(new Set(caption.map(r=>r[1])).size,16);
  return {max:stats.max,prompts:caption.length,unique:16,caption:hash(caption),lights,
    observed:hash([v.log,v.beats,v.shots]),rules:hash(v.beats)};
}
function controls(v,tape,old){
  const failed=[];
  function bad(name,k,fn){
    const log=v.log.slice(),i=tape.p.labels.indexOf(k);assert(i>2);
    log[i]=structuredClone(log[i]);fn(log[i]);
    assert.throws(()=>compare({...v,log},tape,old),{name:'AssertionError'},name);failed.push(name);
  }
  bad('clock','stand',r=>r.clock++);
  bad('stick','mammoth',r=>r.left.axes[3]=0);
  bad('masked grip','drop',r=>r.pads.masked[0]^=1);
  bad('masked ray','stop',r=>r.pads.masked[1]^=1);
  bad('present source','drop',r=>r.pads.sources.reverse().push('left'));
  bad('physical','drop',r=>r.pads.physical^=1);
  bad('reported','rest',r=>r.pads.reported=r.pads.reported===null?0:null);
  bad('glove','back',r=>r.raw[1]+=.1);
  bad('closed return','waiting',r=>r.panel.held=true);
  bad('early repair','short',r=>r.panel.use=true);
  bad('work on release','stop',r=>r.state.faults[0].worked+=.25);
  bad('lost credit','squeeze',r=>r.state.faults[0].worked=0);
  bad('pivot','lift-8',r=>r.grips[0].at[1]+=.05);
  bad('spring','rest',r=>r.panel.angle=21);
  bad('work lamp','drop',r=>r.tell.at[1]+=.1);
  bad('stale lamp','green',r=>r.tell.strength=.5);
  bad('green','lift-16',r=>r.tell.tells[1].colour='#400000');
  bad('alert','alert',r=>r.tabletWords.jobs=[]);
  bad('clear','clear',r=>r.tabletWords.lines.pop());
  bad('instruction','phone',r=>r.lines[0]=(old?tilt:ear)+' (4.0 s)');
  bad('right eye','take',r=>r.inside[1].whole=false);
  const beats=v.beats.slice();beats[105]=structuredClone(beats[105]);beats[105].sounds.pop();
  assert.throws(()=>compare({...v,beats},tape,old),{name:'AssertionError'});failed.push('start request');
  return failed;
}

// A present pad without poses and a wholly absent source need not
// behave alike. On this particular path they give the same pictures.
function triple([release,pose,absent]){
  eq(pose.beats,release.beats);eq(absent.beats,release.beats);
  eq(pose.shots,absent.shots);
  const different=[];
  for(const [i,r] of release.log.entries()){
    const b=pose.log[i],c=absent.log[i],k=r.label;
    const diff=(x,y)=>Object.keys(x).filter(f=>!same(x[f],y[f])).sort();
    eq(diff(b,c),k==='drop'?['left','pads']:['stop','rest'].includes(k)?['pads']:[],k);
    const fields=diff(r,b);
    if(fields.length)different.push(k);
    eq(fields,keys.slice(0,3).includes(k)?['hand','intent','left','pads','panel','raw','tabletOnHand','wish']:
      keys.includes(k)?['left','pads','wish']:[],k);
  }
  const changed=release.shots.filter((s,i)=>!same(s,pose.shots[i])).map(s=>s.label);
  eq(changed,keys);eq(different,keys);
  return {different,changed,sameLossPairs:pose.shots.length};
}

export async function audit(dirs,part=false,prior=false,fine=true){
  const target=prior?base:(await import('./phone-target.mjs')).target;
  const ids=prior?modes:[...modes,...modes.map(m=>'new-'+m)];
  eq(dirs.length,ids.length);eq(new Set(dirs.map(d=>realpathSync(d))).size,ids.length);
  const build=await compile(target.game,target.tree),records={},results=[],triples=[],pairs=[];
  try{
    for(const [i,id] of ids.entries())records[id]=await visit(build,i<3?base:target,part,id,dirs[i]);
  }finally{build.site.clean();}
  for(const prefix of prior?['']:['','new-'])triples.push(triple(modes.map(k=>records[prefix+k].v)));
  for(const mode of modes){
    const tape=await replay(mode,prior),changes=fine?await eachStep(tape):null;
    const test=(rec,old)=>{
      const display=compare(rec.v,tape,old),reject=controls(rec.v,tape,old);
      eq(compare(rec.v,tape,old),display);
      return {evidence:rec.evidence,display,reject};
    };
    const before=records[mode],row={mode,replay:tape.report,changes,before:test(before,true)};
    if(!prior){
      const after=records['new-'+mode];row.after=test(after,false);
      pairs.push(await pair(before,after));
    }
    results.push(row);
  }
  const summary={game:target.game,tree:target.tree,previous:base.game,triples,results,pairs};
  return {records,summary,seal:hash(summary)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),part=args[0]==='--samples';if(part)args.shift();
  const prior=args[0]==='--original';if(prior)args.shift();
  const {summary,seal}=await audit(args,part,prior);
  console.log('Audit',JSON.stringify(summary));console.log('Seal',seal);
}
