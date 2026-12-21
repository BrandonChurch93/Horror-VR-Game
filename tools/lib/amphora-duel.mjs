// R514. Read the recordings without a renderer. A planned packet need
// not be consumed: the dark visit ends before the walk or second pull.
// node tools/lib/amphora-duel.mjs PUSH WARD [DARK] [--challenge]
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {hz,per,hash,sha,dt,rules} from './listener-walk.mjs';
import {record} from './egress-read.mjs';
import {original} from './van-entry-read.mjs';
import {packets,events} from './van-xr-read.mjs';
import {examine,unpack} from './van-xr-pixels.mjs';
import {sensitivity} from './xr-booth-meter.mjs';
import {rim} from './sarcophagus-sight.mjs';
import {screen} from './sarcophagus-check.mjs';
import {delivery,transport} from './amphora-check.mjs';
import {extended} from './amphora-pipe.mjs';
import {prefix} from './amphora-return.mjs';
import {compareBody} from './amphora-replay.mjs';
import {cases,defend,twin} from './amphora-defend.mjs';
import {travel,passage,spans} from './amphora-motion.mjs';
import {base,ticks,replay} from './amphora-beam.mjs';

const eq=assert.deepEqual,count=1057;
const instructions=extended('push');
const round=x=>+x.toFixed(2);
const close=(a,b)=>assert(a.length===b.length&&Math.hypot(...a.map((x,i)=>x-b[i]))<1e-5,JSON.stringify([a,b]));
const raw=v=>v.beats.slice(0,ticks).map(({actors,statue,pipe,...b})=>b);
// The two R514 recordings agree with each other. Relative to R511 only
// the measured displays at the raised tablet and its first step down
// differ. Keep both fingerprints, including all three differences. Do
// not call this a pixel-identical tablet or use it to judge the text.
const lift=[946,947,948];
const sheet=v=>lift.map(i=>[v.log[i].game.steps,v.displays[i].eyes,v.displays[i].unlike]);

export function starting(dir){
  const {data:v,record:visit}=record(dir),obs=record(dir,'observations');
  eq(hash(original(v)),hash(obs.data));
  const net=delivery(v,instructions),timing=packets(v,instructions);
  screen(v);
  eq([timing.packets,v.shots.at(-1).step,v.beats.length],[count,base,ticks]);
  eq(visit,'7528aebc6a6844a3e4746358e1c140ab3f220dddbbfce591c967afe18c0e713e');
  return {visit,inputs:v.commands,rules:hash(v.beats),through:prefix(v,count),sheet:sheet(v),
    rgb:v.shots.at(-1).frames[0].image.rgb,files:net.files};
}

export function inherit(v,q){
  const actual=prefix(v,count),paper=sheet(v),displays=v.displays.slice(0,count);
  const different=paper.flatMap((row,j)=>hash(row)===hash(q.sheet[j])?[]:[row[0]]);
  if(different.length){
    eq(different,[17100,17160,17161]);
    eq(actual.summary,'772bba31f93cfce98f8f0ed0c0ac59c2e20b84a681b84bd46c54e7e2d7ae0e52');
    for(const [j,i] of lift.entries()){
      const [step,eyes,unlike]=q.sheet[j];
      eq(step,paper[j][0]);
      displays[i]={...displays[i],eyes,unlike};
    }
  }
  eq(prefix({...v,displays},count),q.through,'new state before the stop');
  eq(hash(v.log.slice(0,count).map(r=>r.controls)),q.inputs);
  eq(hash(raw(v)),q.rules,'opening rule stream');
  eq([v.shots[0].step,v.shots[0].frames[0].image.rgb],[base,q.rgb]);
  eq(v.beats.slice(0,ticks-1).filter(b=>b.statue||b.pipe||b.actors),[]);
  return {actual,different,paper};
}

// Compare all non-catch positions, not only the saved views. The session
// reads at alpha 0 for a held packet. The two-decimal API reports both
// the unfiltered game coordinates and the three-dimensional rig root.
export function traced(v,poses,plan){
  const ended=v.interruption,group=v.log.slice(count-1,ended.i);
  let error=0;
  const sample=[],motion=[],pulls=[];
  for(const r of group){
    const b=r.game,k=b.steps,q=poses.get(k);
    const z=v.beats[Math.floor((k-1)/per)],a=r.actors[0],f=r.figures[0];
    eq([r.phase,r.player.hidden,b.phase,b.holding,b.tablet,b.crouch,r.pulses],
      ['night',null,'free',-1,false,false,4]);
    eq([q.t,q.mode,q.lit,q.torch,q.pace],[r.t,a.mode,a.lit,b.torch,b.pace]);
    eq([r.player.flashlight,r.player.lit,a.sees],[z.statue.flash,z.statue.exposed,z.actors[0][7]]);
    eq([r.faults[0].code,r.faults[0].fixedAt,r.faults[1].code,r.faults[1].fixedAt,r.faults[1].worked],
      ['J7',122,'J4',-1,0]);
    eq([a.id,a.awake,f.name,f.shown],['statue',true,'statue',true]);
    eq([a.x,a.z],z.statue.pos.map(round));
    close(q.centre,z.statue.pos);
    close(q.guard,[b.x,b.z]);
    eq(f.at,[round(q.draw[0]),0,round(q.draw[1])],'root '+k);
    error=Math.max(error,Math.hypot(q.guard[0]-b.x,q.guard[1]-b.z));
    if(r.controls.right.buttons[0]&&r.i>=count)pulls.push([r.i-count,k,r.t,b.torch]);
    const pose=[k,r.t,round(q.guard[0]),round(q.guard[1]),a.x,a.z,...f.at,b.torch,a.lit,r.rays];
    sample.push(pose);
    if(r.t>=337.5&&r.t<=338.5)motion.push(pose);
  }
  eq(pulls.map(r=>r[0]),cases[plan.mode].pulls.filter(i=>i<ended.i-count));
  eq(group.length,ended.i-count+1);
  return {n:sample.length,first:sample[0],last:sample.at(-1),sample:hash(sample),pulls,error,motion};
}

export function finished(v,display,plan){
  const h=v.interruption,last=v.log.at(-1),report=last.reports[0];
  eq([h.t,h.step,h.catch.steps,h.result.reason,h.result.caughtBy,h.result.jobsFixed],
    [cases[plan.mode].caught,cases[plan.mode].caught*hz+1,0,'caught','statue',1]);
  eq([last.phase,last.clock-h.clock,report.win,report.caughtBy],['title',3*hz,false,'statue']);
  eq(display.black.filter(([phase,step])=>phase==='caught'||step>base),
    [85,120,179].map(j=>['caught',h.step,j]));
  eq(v.shots.filter(s=>v.log[s.index].phase==='night').map(s=>s.step),plan.payload.marks);
  eq(v.shots.at(-1).label,'end-180');
  return {who:h.result.caughtBy,fixed:h.result.jobsFixed,step:h.step,time:h.t,cut:85,
    title:last.clock-h.clock,report:report.line};
}

function verifyRows(offline,live){
  const {rows,summary:q}=live,source=offline.rows;
  const fields=({angle,guard,distance,...rest})=>rest;
  eq(rows.map(fields),source.map(fields),'beam, obstruction or outcome changed');
  eq(q.actions,offline.out.actions);
  let angle=0,range=0;
  for(const [i,r] of rows.entries()){
    close(r.guard,source[i].guard);
    range=Math.max(range,Math.abs(r.distance-source[i].distance));
    angle=Math.max(angle,Math.abs(r.angle-source[i].angle));
  }
  assert(range<=.00001&&angle<=.001);
  eq(spans(rows),offline.out.holds);
  if(offline.out.mode==='ward')passage(rows);
  return {trace:q.trace,angle,range,holds:spans(rows),updates:q.updates,actions:q.actions,
    changedAfter:q.changed,lit:q.lit,seconds:q.held*per/hz,walking:q.walking};
}

// These are requests to the game's sound maker, not measurements of
// rendered audio. The warning uses graph distance and need not have
// the same value as the straight-line distance in the creature cue.
export function warnings(beats,mode){
  const end=cases[mode].caught,first=319,events=[],distances=[],rows=[];
  const c=rules.stage.catch,delay=+(c.turn*.5+c.face*c.gutter).toFixed(3);
  for(const [i,b] of beats.slice(ticks).entries()){
    const t=(i+ticks)*dt;
    eq(b.witness.t,t);
    const m=b.sounds.filter(s=>s.what==='music');
    eq(m.length,1);
    const near=m[0].near.filter(a=>a.who==='statue');
    eq(near.length,Number(t>=first),'warning at '+t);
    if(near.length){
      const {far,within}=near[0];
      eq(within,rules.music);assert(far>=0&&far<=within);
      distances.push([t,far,within]);
    }
    const signals=b.sounds.filter(s=>s.who==='statue');
    const figures=signals.filter(s=>s.what==='creature');
    eq(figures.length,1);
    const {mode:state,still,far}=figures[0];
    rows.push([t,state,still,far]);
    for(const a of signals)if(a.what!=='creature')events.push([t,a.what,a.after??null]);
  }
  const hunt=mode==='ward'?330.75:325.5;
  eq(events,[[hunt,'sting',null],[hunt,'hunt starts',null],[end,'scream',null],[end,'catch hit',delay]]);
  eq([distances[0][0],distances.at(-1)[0],distances.length],[first,end,1+(end-first)/dt]);
  return {first,hunt,end,lead:end-first,calls:distances.length,from:distances[0][1],to:distances.at(-1)[1],
    delay,events,requested:hash([distances,rows])};
}

// Read a returned recording in place. No filesystem extraction or executable
// content. A directory and a flat tar of it must expose the same file list,
// record bytes and image digests. The caller still verifies every frame.
function tar(z){
  const data=new Map();
  const t=gunzipSync(z,{maxOutputLength:24000000});
  eq(t.length%512,0);
  let p=0;
  while(p<t.length){
    const b=t.subarray(p,p+512);p+=512;
    if(b.every(x=>x===0)){
      assert(t.length>=p+512&&t.subarray(p).every(x=>x===0));return data;
    }
    const field=(off,n)=>b.subarray(off,off+n).toString('utf8').split('\0')[0];
    const oct=(off,n)=>{const s=field(off,n).trim();assert(/^[0-7]+$/.test(s));return parseInt(s,8);};
    const sum=b.reduce((x,c,i)=>x+(148<=i&&i<156?32:c),0);
    eq(sum,oct(148,8));eq(field(345,155),'');eq(field(157,100),'');
    let k=field(0,100),type=field(156,1),n=oct(124,12);
    if(k==='./'&&type==='5'&&n===0)continue;
    assert(type==='0'||type==='');k=k.replace(/^\.\//,'');
    assert(/^(?:visit\.json\.gz|observations\.json\.gz|(?:step-[0-9]+|end-[0-9]+|interrupted)(?:-xor[12])?\.webp)$/.test(k),k);
    assert(!data.has(k)&&data.size<155&&n>0&&n<3600000&&p+n<=t.length);
    data.set(k,t.subarray(p,p+n));p+=Math.ceil(n/512)*512;
  }
  assert.fail('incomplete tar');
}

function take(dir){
  if(!dir.endsWith('.tar.gz')){
    return {load:name=>record(dir,name),get:k=>read(join(dir,k))};
  }
  eq(realpathSync(dir),resolve(dir));const stat=lstatSync(dir);
  assert(stat.isFile()&&stat.size>0&&stat.size<16e6);
  const source=tar(read(dir));
  const get=k=>{assert(source.has(k),k);return source.get(k);};
  const load=name=>{
    const b=get(name+'.json.gz'),bytes=gunzipSync(b,{maxOutputLength:32e6});
    return {data:JSON.parse(bytes),record:sha(b)};
  };
  return {load,get,source};
}

async function stereo(v,dir,{source,get}){
  const pictures=await examine(v,dir,'statue',source),out=[];
  for(const [i,s] of v.shots.entries()){
    const view=pictures[i],r=v.log[s.index],a=r.actors[0];
    const {eyes,black}=view;
    eq(black,!!r.caught?.black);
    const u={key:s.label,step:s.step,t:r.t,phase:r.phase,lit:a.lit,light:r.game.torch,
      f:r.figures[0].at,rule:[a.x,a.z],words:r.lines,rgb:view.rgb,black};
    if(eyes){
      const [image,empty]=await unpack(s,get,v.eye);
      const sides=sensitivity(image,empty,v.eye,eyes.map(e=>e.grid));
      u.detail=eyes.map((e,j)=>{
        const edge=rim(image,empty,s.head[j],e,j);
        return {body:e.changed,head:e.inside,strong:e.headStrong,projected:e.projected,
          squares:e.grid.changed,delta:e.grid.meanDifference,pass:e.grid.clears,
          variants:sides[j].originsClearing,bounds:e.box,rim:edge.changed};
      });
    }
    out.push(u);
  }
  return out;
}

// A flashlight hold is a rule result, not a visibility test. Count only
// actually saved viewpoints, not the intervening body steps. In particular
// the two holds need not have the same result at the doorway.
export function visibility(eyes,holds){
  const saved=eyes.filter(r=>r.phase==='night');
  const measured=saved.filter(r=>r.lit);
  const used=new Set();
  const spans=holds.map(({first,last,n})=>{
    const samples=saved.filter(r=>first<=r.t&&r.t<=last);
    assert(samples.length>0);
    for(const s of samples){
      assert(s.lit&&s.light&&s.detail.length===2&&!used.has(s.key));used.add(s.key);
    }
    const range=ns=>[Math.min(...ns),Math.max(...ns)];
    const byEye=[0,1].map(i=>{
      const rows=samples.map(s=>s.detail[i]);
      return {body:range(rows.map(e=>e.body)),head:range(rows.map(e=>e.head)),
        squares:range(rows.map(e=>e.squares)),cleared:rows.filter(e=>e.pass).length};
    });
    return {first,last,ticks:n,steps:samples.map(r=>r.step),byEye,
      both:samples.filter(s=>s.detail.every(e=>e.pass)).length};
  });
  eq([...used],measured.map(s=>s.key));
  const at=key=>eyes.find(r=>r.key===key).detail.map(e=>[e.body,e.head,e.squares,e.pass]);
  return {spans,shared:at('step-19654'),onCatch:at('interrupted'),lunge:at('end-24')};
}

export async function inspect(dir,prior){
  const input=take(dir),{data:v,record:visit}=input.load('visit'),obs=input.load('observations');
  eq(hash(original(v)),hash(obs.data),'observation changed during storage');
  const plan=defend(v.mode),net=transport(v,plan),timing=packets(v,plan),path=events(v);
  eq(net.files,prior.files);
  const display=screen(v);
  const opening=inherit(v,prior);
  const end=finished(v,display,plan);
  const live=replay(v.beats,true),offline=await travel(plan);
  const comparison=compareBody(offline.s,v,plan),trace=verifyRows(offline,live);
  const cues=warnings(v.beats,v.mode);
  eq(cues,warnings(offline.s.beats,v.mode),'sound requests differed from replay');
  const sampled=traced(v,offline.poses,plan),eyes=await stereo(v,dir,input);
  const facts={mode:v.mode,visit,observations:obs.record,entry:prior.visit,commands:plan.commands,
    program:v.program,asset:v.summary.js,net,timing,end,display,opening,events:path.signature,
    recorded:hash(v.beats),calculated:hash(offline.out),comparison,trace,cues,sampled,stereo:hash(eyes)};
  return {v,dir,plan,live,offline,prior,eyes,facts,get:input.get};
}

export function paired(a,b){
  const [p,q]=twin(),[x,y]=[a.v,b.v];
  eq([x.mode,y.mode],['ward','dark']);
  eq(a.facts.opening,b.facts.opening);
  eq([a.prior,x.commands,y.commands],[b.prior,p.commands,q.commands]);
  const i=y.interruption.i;
  assert(x.interruption.i>i&&i>count);
  const omitted=x.log.slice(0,i+1).map(r=>structuredClone(r.controls));
  const pulls=cases.ward.pulls.filter(n=>n<=i-count);
  eq(pulls,[4]);
  for(const n of pulls)omitted[count+n].right.buttons[0]=0;
  eq(omitted,y.log.slice(0,i+1).map(r=>r.controls));
  // On the common prefix the dark catch is a consequence, not an
  // input. Its camera correction is not part of the matched approach.
  for(let j=count-1;j<i;j++){
    const l=x.log[j],r=y.log[j];
    eq([l.rig,l.head,l.game.x,l.game.z,l.game.pace,l.t],
       [r.rig,r.head,r.game.x,r.game.z,r.game.pace,r.t],'unequal footing '+j);
  }
  const hit=x.log[i],t=y.interruption.t;
  eq([hit.phase,hit.t,hit.game.steps,hit.actors[0].lit,hit.game.torch],['night',t,y.interruption.step,true,true]);
  const branch=x.beats.findIndex((v,j)=>j<y.beats.length&&hash(v)!==hash(y.beats[j]));
  const split=a.live.rows.find((r,j)=>j<b.live.rows.length&&hash(r.pos)!==hash(b.live.rows[j].pos));
  eq([x.beats[branch].witness.t,split.t],[291.75,322.25]);
  const view=q.payload.marks.map(k=>{
    const [f,g]=[a,b].map(z=>z.eyes.find(s=>s.key==='step-'+k));
    eq([f.t,f.step],[g.t,g.step]);return [k,f.t,f.rgb===g.rgb];
  });
  return {offered:p.payload.rows.length,used:i+1,through:y.interruption.step,pulls,offeredPulls:cases.ward.pulls,
    rulesTogether:branch,bodySplit:split.t,view,control:t,heldUntil:a.facts.end.time,
    extra:a.facts.end.time-t};
}
// Challenge the specific reader for each proposed change. A mismatched
// overall seal or an unrelated exception is not evidence of rejection.
export async function challenge(q){
  const {offline,plan,prior,get}=q,v=structuredClone(q.v);
  const before=hash(v),rejected=[],e=v.interruption.i;
  const check=(label,o,k,bad,test)=>{
    assert(Object.hasOwn(o,k)&&!rejected.includes(label),label);
    const keep=o[k];assert.notDeepEqual(keep,bad,label);test();
    try{o[k]=bad;assert.throws(test,{code:'ERR_ASSERTION'},label);}
    finally{o[k]=keep;}
    test();rejected.push(label);
  };
  const motion=()=>traced(v,offline.poses,plan),controls=()=>packets(v,plan);
  const history=()=>inherit(v,prior),ask=()=>warnings(v.beats,v.mode);
  const stop=()=>finished(v,screen(v),plan);
  const lead=v.log[count-1],pull=v.log[count+4],r=v.log[e-1];
  check('changed opening',lead.game,'z',lead.game.z+.01,history);
  check('wrong switch',pull.controls.right.buttons,0,Number(v.mode==='dark'),controls);
  check('invented fixed pipe',r.faults[1],'fixedAt',r.t,motion);
  check('shifted root',r.figures[0].at,0,r.figures[0].at[0]+.1,motion);
  check('false rule position',r.actors[0],'z',r.actors[0].z-.1,motion);
  check('false lit state',r.actors[0],'lit',!r.actors[0].lit,motion);
  check('different pace',r.game,'pace','run',motion);
  check('late right eye',v.displays[e].eyes[1],'x',0,()=>screen(v));
  check('lost frame',v.displays[e],'samePNG',false,()=>screen(v));
  check('extra job credited',v.interruption.result,'jobsFixed',2,stop);
  check('wrong attacker',v.interruption.result,'caughtBy','lamp',stop);
  check('early title',v.log.at(-1),'clock',v.log.at(-1).clock-1,stop);
  check('false victory',v.log.at(-1).reports[0],'win',true,stop);
  const near=v.beats[319/dt].sounds.find(s=>s.what==='music'),last=v.beats.at(-1);
  check('late music',near,'near',near.near.filter(s=>s.who!=='statue'),ask);
  check('no scream',last,'sounds',last.sounds.filter(x=>x.what!=='scream'),ask);
  const hit=last.sounds.find(s=>s.what==='catch hit');
  check('early hit',hit,'after',0,ask);
  const f=v.shots.find(s=>s.label==='end-24');
  const triplet=await unpack(f,get,v.eye);
  eq(triplet.length,3);assert(!triplet[0].equals(triplet[1]));
  const altered=p=>{const a=Buffer.from(get(p));if(p.endsWith('-xor1.webp'))a[a.length-1]^=1;return a;};
  await assert.rejects(unpack(f,altered,v.eye),{code:'ERR_ASSERTION'});
  rejected.push('damaged omission frame');
  const original=await unpack(f,get,v.eye);eq(original,triplet);
  eq([hash(v),hash(q.v)],[before,before]);
  return {mode:v.mode,number:rejected.length,rejected,before};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [push,...dirs]=process.argv.slice(2),negative=dirs.at(-1)==='--challenge';
  if(negative)dirs.pop();
  assert(dirs.length>0&&dirs.length<=2);
  const prior=starting(push),both=[];
  for(const dir of dirs){
    const a=await inspect(dir,prior);both.push(a);
    console.log('Visit',JSON.stringify(a.facts));
    console.log('Visibility',JSON.stringify({mode:a.v.mode,...visibility(a.eyes,a.facts.trace.holds)}));
    for(const f of a.eyes)console.log('Picture',a.v.mode,JSON.stringify(f));
    if(negative)console.log('Refused',JSON.stringify(await challenge(a)));
  }
  if(both.length===2){
    const result=paired(...both);
    console.log('Paired',JSON.stringify(result));
    console.log('Seal',hash([prior,both.map(a=>a.facts),result]));
  }
}
