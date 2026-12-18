// R437. Offline reader, independent of the browser driver. A matched loss
// verifies a recording, NOT a completed repair or a night played by a person.
// node tools/lib/first-repair-check.mjs GAME_ROOT TAG [TAG ...] [--prefix=FULL_TAG] [--controls]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {checkpoints,photoSteps,crossing,replay,revision,tree,seed,sha} from './first-repair-plan.mjs';

const [game,...args] = process.argv.slice(2);
const controls = args.at(-1)==='--controls';
if (controls) args.pop();
const prefix = args.at(-1)?.startsWith('--prefix=') ? args.pop().slice(9) : null;
if (prefix!==null) assert(/^[a-z0-9-]+$/i.test(prefix) && !args.includes(prefix));
assert(args.length>0 && new Set(args).size===args.length);
const root = path.resolve(game);
const git = (...a)=>execFileSync('git',a,{cwd:root,encoding:'utf8'}).trim();
assert.equal(git('rev-parse','HEAD'),revision);
assert.equal(git('rev-parse','HEAD^{tree}'),tree);
assert.equal(git('status','--porcelain','--','src','data','config','public','tools/lib/world-node.mjs'),'');
const read = p=>fs.readFileSync(p), same=(a,b,why)=>assert.deepEqual(a,b,why);
const near = (a,b,why)=>assert(Number.isFinite(a) && Math.abs(a-b)<1e-7,why+': '+a+' vs '+b);
function pose(actual,want,why) {
  same(actual.length,6); same(actual[0],want[0],why); same(actual[5],want[5],why);
  for (let j=1;j<=4;j++) near(actual[j],want[j],why+' component '+j);
}
function words(dom,text) {
  if (!text) return same(dom,null);
  assert(dom?.visible && dom.inside && dom.w>0 && dom.h>0,'clipped or missing: '+text);
  same(dom.text,text);
}

// Read the recorded callbacks directly, not the route prediction. A music
// warning, a footstep cue and a change in the Listener's memory are distinct.
// These three input lists never throw, knock anything over, hide or use a switch.
// If there are two candidate actions on the same tick, do not pick one.
function hearing(r) {
  const updates=r.beats.filter(b=>b.listener.heardAt===b.t);
  assert(updates.length>0);
  const action=r.pace==='sneak'?'fixing':'steps';
  for (const b of updates) {
    const candidates=b.cues.filter(c=>['steps','fixing','knocked'].includes(c.what));
    same(candidates.length,1,'ambiguous or absent player cue at '+b.t);
    const [cue]=candidates;
    same(cue.what,action,'player cue at '+b.t);
    if (action==='fixing') same([cue.job,cue.loud],['J4',true]);
    else same([cue.pace,cue.wet],[r.pace,false]);
  }
  return {first:updates[0].t,with:action,updates:updates.length};
}

function verify(r,p) {
  assert(r.complete && !r.incomplete && r.assets>0);
  same(r.problems,[]); same(r.errors,[]);
  same([r.revision,r.tree,r.served],[revision,tree,r.hash]);
  same(r.info,{tier:'desktop',commit:revision.slice(0,r.info.commit.length)});
  assert(r.info.commit.length>=7); same(r.query,{mode:'live',tier:'desktop',seed});
  if (r.parkedAt) {
    same(r.size,{width:640,height:360});
    same(r.parkedAt.steps,r.home.steps);
    same(r.unparkedAt.steps,r.samples.at(-1).steps);
    same(r.unparkedAt.pictures-r.parkedAt.pictures,r.pictures.length+3);
  } else {
    same(r.size,{width:1280,height:720});
    same(r.unparkedAt,undefined);
  }
  same([r.pace,r.inputs,r.prediction],[p.pace,p.inputHash,p.hash]);
  const {home:h,start}=r;
  same([start.phase,start.ready,start.previous,start.steps],['title',true,'',h.steps]);
  same([h.phase,h.night,h.seed,h.step,h.bot,h.mouse.locked,h.mouse.free,h.player.room,h.player.holding],
    ['night',1,seed,0,null,true,false,'office',null]);
  near(h.player.x,p.initial[1],'spawn x'); near(h.player.z,p.initial[2],'spawn z');

  // Compare a single ordered stream: releasing the previous key after the next
  // turn at the same body step would not be caught by separate event counts.
  const want = [['keydown',0,'Enter'],['keyup',0,'Enter']];
  for (const c of p.list) {
    if (c.dx || c.dy) want.push(['mousemove',c.start,[c.dx,c.dy]]);
    for (const key of c.tap) want.push(['keydown',c.start,key],['keyup',c.start,key]);
    for (const key of c.hold) want.push(['keydown',c.start,key]);
    for (const key of [...c.hold].reverse()) want.push(['keyup',c.end,key]);
  }
  assert(r.input.every(e=>e.trusted && !e.repeat && (e.code==='Enter'||e.locked||e.step===h.steps+p.end)));
  same(r.input.map(e=>[e.type,e.step-h.steps,e.code]),want,'input stream');
  let now=h.steps;
  const frames=new Set();
  for (const [a,b] of r.pictures) {
    same(a,now);
    assert(Number.isInteger(b) && b>a && b-a<=58);
    frames.add(b-h.steps); now=b;
  }
  same(r.beats.length,p.beats.length);
  const warnings=[],events=[],wet=[],loud=[],heard=[];
  let active=false;
  for (const [i,b] of r.beats.entries()) {
    const k=i*p.bpr, predicted=p.beats[i];
    same(b.step,k); same(b.t,predicted.t);
    pose(b.pose,k?p.ticks[k-1]:p.initial,'rule '+i);
    same(b.work,p.ticks[k].slice(6),'post-rule work '+i);
    same(b.told,predicted.told); same(b.near,predicted.near); same(b.fixing,predicted.fixing);
    same(b.listener,predicted.listener,'Listener at '+k); same(b.cues,predicted.cues,'cues at '+k);
    same(b.listener.awake,b.t>=30);
    if (b.listener.heardAt===b.t) heard.push(b.t);
    const on=b.near.some(c=>c.who==='listener');
    if (on!==active) { warnings.push([b.t,on]); active=on; }
    for (const e of b.told) events.push({step:k,t:b.t,...e});
    if (b.cues.some(c=>c.what==='steps' && c.wet)) wet.push(b.t);
    if (b.fixing) loud.push(b.t);
    assert(!b.cues.some(c=>c.what==='fault fixed'));
    if (b.t===35.75) assert(b.cues.some(c=>c.what==='fault starts' && c.job==='J4'));
  }
  const last=r.beats.at(-1), elapsed=last.t-last.listener.heardAt;
  same(last.step,p.end-1); same(last.told,[{type:'caught',who:'listener'}]);
  assert(elapsed>=0 && elapsed<=p.rules.listener.memory);
  assert(active && warnings.at(-1)[0]<last.t);
  for (const what of ['scream','catch hit']) assert(last.cues.some(c=>c.what===what && c.who==='listener'));
  const hunt = events.filter(e=>e.type==='hunt');
  same(hunt.length,1); same(hunt[0].who,'listener');
  assert(heard.length>0); same(heard[0],hunt[0].t); same(heard.at(-1),last.listener.heardAt);
  const heardWith=hearing(r);
  same(heardWith.first,hunt[0].t); same(heardWith.updates,heard.length);
  assert(r.beats.find(b=>b.t===hunt[0].t).cues.some(c=>c.what==='hunt starts' && c.who==='listener'));
  const stops=checkpoints(p);
  same(r.samples.length,stops.length+3);
  same(r.samples.slice(0,-3).map(a=>a.stage),stops);
  const byStep = new Map(r.samples.slice(0,-3).map(a=>[a.stage,a]));
  for (const [k,a] of byStep) {
    const b=p.screens[k-1],tick=p.ticks[k-1];
    assert(frames.has(k)); same(a.steps,h.steps+k); same(a.bot,null);
    pose(a.pose,tick,'picture '+k); same(a.work,tick.slice(6));
    same([a.pace,a.bodyPrompt,a.prompt,a.clock],[b.pace,b.bodyPrompt,b.prompt,b.clock],'picture '+k);
    same(a.t,p.beats[Math.floor((k-1)/p.bpr)].t);
    same(a.phase,k===p.end?'caught':'night'); same(a.title,false);
    if (k<p.end) assert(a.mouse.locked && !a.result && !a.caught);
    assert(a.torch && !a.player.hidden && !a.player.holding && !a.player.crouch);
    words(a.dom,a.prompt);
    if (a.prompt) assert(a.promptAt); else same(a.promptAt,null);
    same(a.tablet,!!tick[5]);
    if (tick[5]) {
      const strip=a.strip;
      same(strip.lines,[b.clock+'    Camera 1 of 9: Lobby',b.broken?'Broken: Burst pipe (Storage)':'Nothing broken yet.']);
      same(strip.jobs,b.broken?[{code:'J4',words:'Burst pipe (Storage)',row:2}]:[]);
      same(strip.noPicture,null);
    } else same(a.strip,null);
    same(a.jobs.length,b.broken?1:0); same(a.water,b.broken?['storage','corridor']:[]);
    if (b.broken) {
      const j=a.jobs[0];
      same([j.code,j.room,j.secs,j.brokeAt,j.worked,j.fixedAt,j.loud],['J4','storage',6,35.75,a.work[1],-1,true]);
    }
  }
  const gates=p.doors.map(d=>{
    const at=k=>byStep.get(k).pose.slice(1,3);
    const measured=crossing(p.map,at(d.step-1),at(d.step),p.rules.hand.body);
    same([measured.door,measured.from,measured.to],[d.door,d.from,d.to]);
    near(measured.margin,d.margin,'door '+d.door);
    return [d.door,d.step,...measured.at.map(v=>+v.toFixed(4))];
  });
  const sub=p.list.filter(c=>c.hold.includes('KeyW'));
  const distance=sub.reduce((sum,c)=>{
    const xy=k=>byStep.get(k).pose.slice(1,3);
    const [x,z]=xy(c.start),[u,v]=xy(c.end);
    return sum+Math.hypot(x-u,z-v);
  },0);
  near(distance,p.metres,'length of straight legs');
  const before=byStep.get(p.end-1),end=byStep.get(p.end);
  const valve=p.pace==='sneak';
  same([end.caught.who,end.caught.since,end.prompt,end.black],['listener',0,'',0]);
  same([end.result.win,end.result.reason,end.result.caughtBy,end.result.endT,end.result.jobsFixed],
    [false,'caught','listener',last.t,0]);
  same([end.result.hides,end.result.lightsOn,end.result.bumps],[0,0,0]);
  const changing=[...byStep.values()].filter(a=>a.work[1]>0 && a.phase==='night');
  if (valve) {
    const action='Turn the wheel valve shut with both hands';
    const offered='E, held: '+action+' (6.0 s)';
    same(byStep.get(5423).prompt,offered); same(byStep.get(5424).prompt,offered);
    for (const stage of [5425,5431]) {
      same(byStep.get(stage).prompt,'Keep E held, stand still, look anywhere: '+action+' (6.0 s)');
      same(byStep.get(stage).work[1],0);
    }
    same(changing[0].stage,5446); same(changing[0].work,[0,.25]);
    same(before.work,[0,4.5]); same(end.work,[0,4.75]);
    for (const a of changing) {
      same(a.player.fixing,'J4');
      same(a.prompt,'Keep E held, stand still, look anywhere: '+action+' ('+(6-a.work[1]).toFixed(1)+' s)');
    }
    assert(end.bodyPrompt.endsWith('(1.3 s)') && before.prompt.endsWith('(1.5 s)'));
    same(loud.length,19); same(loud[0],hunt[0].t); same(heard,loud);
    // Count the actual credits, including the one on the losing tick. Never
    // infer work from the duration of E or the rounded text on the screen.
    const credits=r.beats.filter(b=>b.fixing);
    const atRest=byStep.get(p.list.at(-1).start).pose.slice(1,5);
    for (const [i,b] of credits.entries()) {
      const a=byStep.get(b.step+1);
      assert(a,'missing post-repair sample at '+(b.step+1));
      same(b.t,credits[0].t+i*p.rules.dt);
      same(b.pose.slice(1,5),atRest); same(a.pose.slice(1,5),atRest);
      same(a.work,[0,(i+1)*p.rules.dt]); same(a.work,b.work);
      same(a.phase,i===credits.length-1?'caught':'night');
      same(!!a.dom,a.phase==='night');
    }
    same(credits.at(-1),last); assert(end.work[1]<end.jobs[0].secs);
  } else { same(changing.length,0); same(loud,[]); same(end.work,[-1,0]); }
  const [face,black,title]=r.samples.slice(-3);
  const timing=p.rules.stage.catch;
  const times=[timing.turn+timing.face/2,timing.turn+timing.face+timing.black/2,timing.turn+timing.face+timing.black];
  for (const [i,a] of [face,black,title].entries()) {
    const target=Math.round(times[i]/p.dt);
    same(a.stage,{name:['face','black','title'][i],after:target}); same(a.steps,h.steps+p.end+target);
    assert(frames.has(a.steps-h.steps)); same(a.prompt,''); same(a.dom,null);
  }
  same([face.phase,face.caught.who,face.caught.k,face.black,face.title],['caught','listener',1,0,false]);
  same([black.phase,black.caught.black,black.black,black.title],['caught',true,1,false]);
  same([title.phase,title.title,title.black,title.starts.key,title.caught],['title',true,0,true,null]);
  same(title.last,'Night 1: The Listener caught you at '+end.clock+', with 0 of 3 faults fixed.');
  words(title.lastDOM,title.last);
  same(now,title.steps);
  return {pace:p.pace,commands:p.list.length,body:p.end,beats:r.beats.length,samples:r.samples.length,inputs:r.input.length,
    dxMoves:r.input.filter(e=>e.type==='mousemove').length,metres:+distance.toFixed(3),gates,warnings,hunt:hunt[0].t,
    wetTicks:wet.length,loudTicks:loud.length,heardWith,heardAt:last.listener.heardAt,
    warningBeforeCatch:last.t-warnings.at(-1)[0],caught:last.t,worked:end.work[1],repaired:false,
    lastLive:before.prompt,title:title.last};
}

function images(r,folder,partial=false) {
  const names=Object.keys(r.photos);
  same(fs.readdirSync(folder).filter(n=>n.endsWith('.jpg')).sort(),[...names].sort());
  const needed=[...photoSteps(r.pace).map(k=>'step-'+k), 'face','black','title'].map(n=>n+'.jpg');
  same(names,partial?needed.slice(0,names.length):needed);
  const seen=new Set();
  for (const name of names) {
    const a=r.photos[name];
    assert(/^(?:step-\d+|face|black|title)\.jpg$/.test(name));
    const sample=r.samples.find(s=>s.steps===a.steps);
    same(name,(sample.stage.name??('step-'+sample.stage))+'.jpg');
    const jpg=read(path.join(folder,name)); same(jpg.length,a.bytes); same(sha(jpg),a.sha);
    assert(!seen.has(a.sha),'duplicate '+name); seen.add(a.sha);
    const identify=execFileSync('identify',['-format','%m %wx%h','-'],{input:jpg,encoding:'utf8'});
    same(identify,'JPEG '+r.size.width+'x'+r.size.height);
    const peak=Number(execFileSync('magick',['-','-alpha','off','-format','%[fx:maxima]','info:'],{input:jpg,encoding:'utf8'}));
    assert(Number.isFinite(peak)); same(peak===0,name==='black.jpg','unexpected black level: '+name);
  }
}

// The interrupted full-size recording is not a second playthrough. Check the
// entire saved prefix against the completed recording, not a hand-picked frame.
// The title clock is free-running until the first key; compare relative steps.
function comparePrefix(large,r) {
  same([large.size.width,large.size.height,r.size.width,r.size.height],[1280,720,640,360]);
  assert(!large.complete && large.samples.length>0 && large.samples.length<r.samples.length);
  same(large.errors,[]); same(large.problems,[]);
  for (const k of ['pace','revision','tree','query','inputs','prediction','script','hash','served','info','version'])
    same(large[k],r[k],k);
  for (const k of ['phase','night','seed','step','bot','player','mouse']) same(large.home[k],r.home[k],k);
  const fields=['stage','work','bodyPrompt','pace','torch','phase','bot','clock','rule','t','player','water','jobs',
    'result','mouse','caught','black','prompt','said','tablet','strip','title','last','starts'];
  for (const [i,a] of large.samples.entries()) {
    const b=r.samples[i];
    same(a.steps-large.home.steps,b.steps-r.home.steps);
    pose(a.pose,b.pose,'prefix '+i);
    for (const k of fields) same(a[k],b[k],'prefix '+i+' / '+k);
    words(a.dom,a.prompt);
  }
  assert(large.samples.some(a=>a.stage===2146));
  for (const f of ['step-2145.jpg','step-2146.jpg']) assert(large.photos[f] && r.photos[f]);
}

function rejectChanges(r,p) {
  const edits=[
    s=>s.input[2].step++, s=>s.input.find(e=>e.type==='mousemove').code[0]++,
    s=>s.input.at(-1).trusted=false, s=>s.pictures.pop(), s=>s.beats.splice(1,1),
    s=>s.beats.at(-1).work[1]++, s=>s.beats.find(b=>b.near.length).near=[],
    s=>s.beats.at(-1).listener.heardAt-=.25, s=>s.beats.at(-1).cues.pop(),
    s=>s.samples.find(a=>a.stage===2146).strip.lines.pop(),
    s=>s.samples.find(a=>a.stage===p.doors[0].step).pose[1]+=.01,
    s=>s.samples.at(-4).prompt='1.3 s', s=>s.samples.at(-2).black=0, s=>s.samples.at(-1).lastDOM.visible=false,
  ];
  if (p.pace==='sneak') edits.push(s=>s.samples.find(a=>a.stage===5715).dom.inside=false,
    s=>s.samples.find(a=>a.stage===5446).work[1]=0);
  for (const change of edits) {
    const copy=structuredClone(r); change(copy);
    assert.throws(()=>verify(copy,p),assert.AssertionError);
  }
  // Exercise the cue reader itself, so a mismatch against Node can't mask a
  // reader that guesses the source of an ambiguous or missing signal.
  const badCues=[[],[{what:'knocked'}]];
  const heard=r.beats.find(b=>b.t===b.listener.heardAt);
  for (const more of badCues) {
    const cues=more.length?[...heard.cues,...more]:[];
    assert.throws(()=>hearing({pace:r.pace,beats:[{...heard,cues}]}),assert.AssertionError);
  }
  return edits.length+badCues.length;
}

// Ignore free-running time on the title. Compare the common part of the three
// independent recordings *to one another*, not just to the Node predictions.
// Stop before the first mouse turn, which is delivered at the lower boundary.
function opening(r,p) {
  const until=p.list.find(c=>c.name==='lower').end;
  const relative=e=>[e.step-r.home.steps,e.type,e.code];
  const inputs=r.input.filter(e=>e.step<r.home.steps+until).map(relative);
  const samples=r.samples.filter(s=>s.stage<=until).map(s=>({
    step:s.steps-r.home.steps,pose:s.pose,phase:s.phase,player:s.player,tablet:s.tablet,
    clock:s.clock,strip:s.strip,work:s.work,water:s.water,jobs:s.jobs,prompt:s.prompt
  }));
  const beats=r.beats.filter(b=>b.step<until);
  same(inputs.length,6); same(samples.map(a=>a.step),[60,90,1801,2145,2146,2266,2296]);
  same(beats.length,Math.ceil(until/p.bpr));
  return {until,inputs,samples,beats};
}

const done=new Set(), results=[], openings=[];
for (const tag of args) {
  assert(/^[a-z0-9-]+$/i.test(tag));
  const folder=path.resolve('out/work/first-repair-'+tag), raw=read(path.join(folder,'record.json'));
  const r=JSON.parse(raw);
  assert(!done.has(r.pace)); done.add(r.pace);
  assert(/^assets\/index-[\w-]+\.js$/.test(r.script));
  same(r.hash,sha(read(path.join(root,'dist',r.script))));
  const p=await replay(root,r.pace), result=verify(r,p);
  images(r,folder);
  if (prefix && !results.length) {
    const directory=path.resolve('out/work/first-repair-'+prefix);
    const bytes=read(path.join(directory,'record.json')), large=JSON.parse(bytes);
    comparePrefix(large,r); images(large,directory,true);
    if (controls) {
      const changed=structuredClone(large);
      changed.samples.find(a=>a.stage===2146).strip.lines.pop();
      assert.throws(()=>comparePrefix(changed,r),assert.AssertionError);
    }
    console.log('R437 full-size prefix',prefix,sha(bytes),'samples',large.samples.length,
      'photos',Object.keys(large.photos).length,'last',large.samples.at(-1).stage,'not a completed run');
  }
  const refused=controls?rejectChanges(r,p):0;
  if (args.length===3) openings.push(opening(r,p));
  results.push({...result,hash:r.hash});
  console.log('R437 evidence',tag,sha(raw),'photos',Object.keys(r.photos).length,'rejected controls',refused);
  console.log('R437 result',JSON.stringify(result));
}
if (args.length===3) {
  same([...done],['run','walk','sneak']);
  same(new Set(results.map(o=>o.hash)).size,1);
  for (const [i,o] of openings.entries()) same(o,openings[0],'opening differs in '+results[i].pace);
  const {until,inputs,samples,beats}=openings[0];
  console.log('R437 identical through tablet down',until,'inputs',inputs.length,
    'samples',samples.length,'rule beats',beats.length,sha(JSON.stringify(openings[0])));
  console.log('R437 three verified losses. Repairs completed: 0. Not a human playthrough.');
}
