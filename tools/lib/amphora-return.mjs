// R511. Read the continuation from the original walking route. Old
// screenshots weren't requested again, except for the common boundary.
// node tools/lib/amphora-return.mjs WALK SHORT PUSH OPEN
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {XR} from '../../src/xr/numbers.js';
import {hash,sha,hz,per,map,nav} from './listener-walk.mjs';
import {compareBody} from './amphora-replay.mjs';
import {route} from './amphora-live.mjs';
import {delivery} from './amphora-check.mjs';
import {extended,seal} from './amphora-pipe.mjs';
import {compareControls,stopAtCase,variants} from './amphora-after.mjs';
import {record,pick} from './egress-read.mjs';
import {screen} from './sarcophagus-check.mjs';
import {original} from './van-entry-read.mjs';
import {packets,events} from './van-xr-read.mjs';
import {score,unpack} from './van-xr-pixels.mjs';
import {darkAt} from './doorway-observe.mjs';
import {engine} from './egress-controls.mjs';
import {follow} from './dock-handoff.mjs';

const eq=assert.deepEqual,walk=route('slow'),plans=compareControls(),h=nav.hides[16];
const frames=v=>v.shots.map(s=>s.frames.length),xy=r=>[r.game.x,r.game.z];
const distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const near=(a,b,eps=1e-5)=>assert(distance(a,b)<eps,JSON.stringify([a,b]));
const ruleCount=Math.ceil(walk.end/per);
eq([hz,per,walk.end,ruleCount,h.code,h.kind,XR.way.inside.push],[60,15,13186,880,'H17','shut',.15]);

// Re-running fewer marked views changes draw indices and the global
// clock origin. It must not change the game, the relative time, the
// previously accepted inputs, AI, or what was drawn for the guard.
export function prefix(v,through){
  const rows=v.log.slice(0,through).map((r,j)=>{
    const d=v.displays[j];
    return [r.clock-v.log[2].clock,r.i,r.controls,r.game,r.rule,r.phase,r.player,r.faults,
      r.actors,r.figures,r.attached,r.rig,r.head,r.hand,r.held,r.cur,r.eyes,r.last,r.pulses,r.hide,
      r.veil,r.lines,r.board,r.prompt,r.words,r.jar,r.pottery,d.eyes,d.unlike];
  });
  return {n:through,through:rows.at(-1)[3].steps,summary:hash(rows)};
}
function reading(dir,p){
  const {data:v,record:visit}=record(dir),obs=record(dir,'observations');
  eq(hash(original(v)),hash(obs.data),'changed observation');
  const transport=delivery(v,p),timing=packets(v,p),log=events(v);
  const displays=screen(v);
  eq(frames(v),v.shots.map(()=>3));
  eq(log.consequence,null);
  return {dir,v,visit,observations:obs.record,transport,timing,displays};
}
export function boundary(dir){
  const q=reading(dir,walk),{v}=q,n=v.log.length,last=v.log[n-1];
  eq([n,v.beats.length,last.game.steps,last.t,last.player.hidden,last.game.phase,last.faults[0].fixedAt],
    [873,ruleCount,walk.end,219.75,'H17','hidden',122]);
  const at=v.shots.find(s=>s.step===walk.end);assert(at);
  return {source:q.visit,states:prefix(v,n),rules:hash(v.beats),rgb:at.frames[0].image.rgb,
    commands:hash(v.log.map(r=>r.controls))};
}

// Use the same calibrated WebXR round-trip bounds as R509, but
// do not assume the same ending or demand that no new job was offered.
async function replay(v,p){
  const s=follow(await engine(),p.payload.rows);
  return {...compareBody(s,v,p),commands:s.commands,track:s.track,rules:hash(s.beats),end:s.end};
}

// Check the player-facing paper against the actual job, not a camera
// image that might have been made earlier. Geometry is not legibility.
export function paper(v,p){
  const tail=v.log.slice(walk.timeline.length),lift=tail.filter(r=>r.game.tablet);
  const jobs=v.beats.flatMap(b=>b.events.filter(e=>e.type==='break').map(e=>[b.step,b.witness.t,e.job]));
  eq(jobs,[[2145,35.75,'J7'],[17025,283.75,'J4']]);
  const wake=v.beats.flatMap(b=>b.events.filter(e=>e.type==='wake'&&e.who==='statue').map(e=>[b.step,b.witness.t]));
  eq(wake,[[16200,270]]);
  const j=map.jobs.find(j=>j.code==='J4');eq(j.room,'storage');
  // The toggle removes the job sheet from the reported state at once.
  // The slab takes several more body steps to descend (game/tablet.js).
  const readings=[],lowering=[];
  let up=0;
  for(const r of tail){
    const k=r.game.steps,a=r.faults;
    const requested=k>=17056&&k<=17160;
    for(let i=0;i<r.controls.n;i++){
      up+=((requested?1:0)-up)*.25;
      if(!requested&&up<.01)up=0;
    }
    eq([r.game.torch,r.torch.on,r.game.holding,r.player.room,r.game.tablet,r.tablet],
      [false,false,-1,'antiq',requested,up>0]);
    eq([a[0].code,a[0].fixedAt,a[0].worked,a.length],['J7',122,3,k>17025?2:1]);
    if(a[1]){
      const f=a[1];
      eq([f.code,f.room,f.brokeAt,f.worked,f.loud],['J4',j.room,283.75,0,true]);
      eq(f.fixedAt,-1);
    }
    if(!requested){
      eq(r.words,null);
      if(r.tablet){
        eq([r.game.phase,r.player.hidden,r.attached,r.eyes.length],['hidden','H17',true,2]);
        lowering.push({k,worst:r.eyes.map(e=>e.worst)});
      }else eq(r.eyes,null);
      continue;
    }
    eq([r.game.phase,r.player.hidden,r.attached,r.eyes.length,r.words.jobs.map(a=>a.code)],
      ['hidden','H17',true,2,['J4']]);
    const u=r.words.jobs[0];eq(u.words,'Burst pipe (Storage)');
    assert(r.words.lines[u.row-1].includes(u.words));
    assert(r.eyes.every(a=>a.front&&Number.isFinite(a.worst)));
    readings.push({k,clock:r.words.clock,cam:r.words.camera,line:u.words,full:r.eyes.map(e=>e.worst<=1),
      worst:r.eyes.map(e=>e.worst),prompt:r.prompt});
  }
  eq(lift.map(r=>r.game.steps),[17056,17100,17160]);
  eq(lowering.map(r=>r.k),[17161,17164,17167,17170,17173,17176]);
  const after=v.beats.slice(ruleCount),hits=key=>after.filter(b=>b.input[key]).map(b=>b.step);
  eq(hits('tablet'),[17070,17085,17100,17115,17130,17145,17160]);
  eq(hits('leave'),p.mode==='push'?[p.leave-1]:[]);
  assert(after.every(b=>b.input.fix<0&&b.input.hide<0));
  const sounds=after.flatMap(b=>b.sounds.filter(c=>!['steps','breath','click','heart'].includes(c.what)).map(c=>[b.witness.t,c.what,c.job??c.spot??null]));
  return {jobs,wake,readings,lowering,sounds};
}

export function gripAndFeet(v,p){
  const {mode,press,push,leave,ready,release,end}=p,opens=mode==='push',holds=mode!=='open';
  const kicks=[],samples=[],floor=stopAtCase();
  const at=k=>pick(v,k),start=at(press).cur;
  eq([start.code,start.mode,start.kind,start.need],['H17','out','shut',.15]);
  for(let k=press;k<=push;k++){
    const r=at(k),c=r.cur;
    eq([r.game.phase,r.player.hidden,r.controls.left.buttons[1],c.code,c.mode,c.held,c.spent],
       ['hidden','H17',+holds,'H17','out',holds,opens&&k===push]);
    eq([c.rest,c.way,c.need],[start.rest,start.way,start.need]);
    const depth=c.way.reduce((sum,u,j)=>sum+u*(r.hand[j]-c.rest[j]),0);
    const expected=k===push&&mode==='short'? .149 : .151*(k-press)/12;
    assert(Math.abs(depth-expected)<1e-5);
    near(r.hand,start.rest.map((v,i)=>v+start.way[i]*expected));
    const pos=holds?Math.max(0,Math.min(c.need,depth)):0;
    assert(Math.abs(pos-c.d)<1e-5);
    if(c.spent)kicks.push(k);
    samples.push({k,depth,bar:c.d,held:c.held,accepted:c.spent});
  }
  eq(kicks,opens?[push]:[]);
  eq(at(push+1).controls.left.buttons[1],0);
  const exit=[],clear=[],walking=[];
  for(const r of v.log.slice(walk.timeline.length)){
    const k=r.game.steps,phase=!opens||k<leave?'hidden':k<ready?'exiting':'free';
    eq([r.game.phase,r.pulses],[phase,3+Number(opens&&k>=push)]);
    if(phase==='hidden'){eq(r.player.hidden,'H17');near(xy(r),[h.x,h.y]);}
    if(phase==='exiting'){
      eq([r.controls.n,darkAt(v,r.i)],[1,true]);
      exit.push(k);
    }
    if(phase==='free'){
      clear.push(k);
      const i=Math.min(hz,Math.max(0,k-release));
      const want=i?floor.track[i-1].slice(0,2):[h.ex,h.ey];
      near(xy(r),want);
    }
    if(k>=release&&k<=release+hz)walking.push([k,...xy(r),r.game.pace]);
  }
  eq(exit,opens?Array.from({length:ready-leave},(_,j)=>leave+j):[]);
  eq([exit.length,clear[0],at(end).t],[opens?45:0,opens?ready:undefined,291.25]);
  eq(walking.map(x=>x[0]),Array.from({length:7},(_,j)=>release+j*10));
  const displacement=distance(xy(at(release)),xy(at(end)));
  assert(Math.abs(displacement-(opens? .95 : 0))<1e-5);
  return {grip:samples.at(-1),motion:hash(samples),kicks,exiting:exit.length,free:clear[0]??null,walking,displacement};
}

// Read all three RGBs, including non-identical restorations. Never
// credit a tablet redraw as the Listener moving. Report any drift and
// exclude that frame from pixel comparisons instead of hiding it.
async function pictures(q){
  const {v,dir}=q,files=new Set(['observations.json.gz','visit.json.gz']),rows=[];
  function get(name){
    assert(/^step-\d+(?:-xor[12])?\.webp$/.test(name)&&!files.has(name));files.add(name);
    const path=join(dir,name);
    eq(realpathSync(path),resolve(path));assert(lstatSync(path).isFile());
    return read(path);
  }
  for(const s of v.shots){
    const r=v.log[s.index];
    eq(s.frames.map(f=>f.mask),[false,true,false]);
    for(const [i,f] of s.frames.entries()){
      eq([f.frame,f.rig,f.head,f.torch,f.veil,f.hide,f.words,f.edge,f.catch],
        [r.count+1+i,r.rig,r.head,r.torch,r.veil,r.hide,r.lines,r.edge,r.catch]);
    }
    const [a,b,c]=await unpack(s,get,v.eye),restored=a.equals(c),black=a.every(x=>!x);
    const eyes=restored?score(a,b,c,v.eye,s.head,r.rays):null;
    rows.push({k:s.step,rgb:sha(a),tablet:r.tablet,phase:r.game.phase,black,restored,
      changed:eyes?.map(e=>[e.changed,e.inside])??null});
    if(!restored)assert(r.tablet,'unexpected drift '+s.label);
    if(r.game.phase==='exiting')assert(black);
  }
  eq([...files].sort(),readdirSync(dir).sort());
  return rows;
}
export async function checkEnd(dir,prior,which){
  const p=plans.find(t=>t.mode===which);assert(p);
  const spec=extended(which),contract=seal(spec),q=reading(dir,spec),{v}=q;
  eq([v.commands,v.program,v.log.length,v.shots.map(x=>x.step)],
    [contract.commands,contract.program,contract.packets,contract.marks]);
  const approach=prefix(v,prior.states.n);
  eq([approach,hash(v.beats.slice(0,ruleCount)),hash(v.log.slice(0,approach.n).map(r=>r.controls))],
    [prior.states,prior.rules,prior.commands]);
  eq(v.shots[0].frames[0].image.rgb,prior.rgb);
  const images=await pictures(q),tablet=paper(v,p),out=gripAndFeet(v,p);
  const result=await replay(v,spec);
  const through=k=>prefix(v,v.log.findIndex(r=>r.game.steps===k)+1);
  const proof={which,prior,contract,visit:q.visit,observations:q.observations,transport:q.transport,
    timing:q.timing,beforeTouch:through(p.press-1),beforePush:through(p.push-1),tablet,out,result,images};
  return {proof,v};
}
export async function confirm(dir,dirs){
  eq(dirs.length,variants.length);
  const prior=boundary(dir),kept=[];
  for(const [i,mode] of variants.entries()){
    const q=await checkEnd(dirs[i],prior,mode);kept.push(q);
    console.log('Door',JSON.stringify(q.proof));
  }
  const [a,b,c]=kept;
  eq(a.proof.beforeTouch,b.proof.beforeTouch);eq(a.proof.beforeTouch,c.proof.beforeTouch);
  eq(a.proof.beforePush,b.proof.beforePush);
  eq(a.proof.tablet.readings,b.proof.tablet.readings);eq(a.proof.tablet.readings,c.proof.tablet.readings);
  eq(a.proof.tablet.lowering,b.proof.tablet.lowering);eq(a.proof.tablet.lowering,c.proof.tablet.lowering);
  eq(a.v.beats,c.v.beats);
  eq(a.v.beats.filter(t=>t.step<17250),b.v.beats.filter(t=>t.step<17250));
  eq(a.proof.result.rules,c.proof.result.rules);
  const report={through:a.proof.beforeTouch.through,matched:a.proof.beforePush.through,
    samples:kept.map(x=>x.v.log.length),ticks:kept.map(x=>x.v.beats.length),saved:kept.map(x=>x.v.shots.length),
    onScreen:kept.map(x=>x.proof.images.filter(a=>a.tablet).length),
    drift:kept.map(x=>x.proof.images.filter(a=>!a.restored).map(a=>a.k)),
    played:kept.map(x=>x.proof.result.end[2]),evidence:hash(kept.map(x=>x.proof))};
  return report;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [walkDir,...dirs]=process.argv.slice(2);
  if(!dirs.length)console.log('Boundary',JSON.stringify(boundary(walkDir)));
  else console.log('Exit',JSON.stringify(await confirm(walkDir,dirs)));
}
