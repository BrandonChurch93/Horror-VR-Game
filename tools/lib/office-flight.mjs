// R596. The five matched visits look at the locker, not the landing lane.
// A separate player turns on the stick, throws with the right grip and
// stays outside. Never use these frames to illustrate a view from cover.
// node tools/lib/office-flight.mjs plan | live GAME TREE OUT | read RIGHT_TOSS LEFT_CONTROL
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {launch} from './harness.mjs';
import {driver} from './van-xr-live.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {compile,newFolder,observeCopies} from './office-crockery.mjs';
import {frame,instance,requests} from './office-compare.mjs';
import {load} from './cover-audit.mjs';
import {design,script} from './locker-carry-live.mjs';
import {plan} from './cover-plan.mjs';
import {card,record} from './locker-gap-live.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepEqual;
const ticks=[10,15,30,48,49];
async function program(){
  const p=await plan(),c=design(p,'right','outside');
  eq([p.speed,c.times.hz,c.query.xrlight],[90,60,'left']);
  const cfg={...c,name:'flight-right',photos:ticks.map(n=>'outside-lane-'+n)};
  let code=script();
  eq(sha(code),'feb5de77da3d0123509788a47836600615e45f08c033612eead3ab8b0fe4152f');
  const replace=(a,b)=>{eq(code.split(a).length,2,a);code=code.replace(a,()=>b);};
  // The guard and light turn to fixed angles, not towards a sampled
  // coordinate. Only emulated controller and head inputs, no scene writes.
  function look(n){
    const t=Math.min(1,Math.max(0,(n-15)/34));
    const aim=(part,yaw,pitch)=>{
      const a=yaw*Math.PI/360,b=pitch*Math.PI/360;
      part.quaternion.set(Math.cos(a)*Math.sin(b),Math.sin(a)*Math.cos(b),
        -Math.sin(a)*Math.sin(b),Math.cos(a)*Math.cos(b));
    };
    aim(H,25+12*t,-9-17*t);
    aim(T,16+21*t,19-42*t);
  }
  replace("await move('wind',10,{at:a,aim:true});",look.toString()+
    "\n    await face('pivot',-90);look(0);await move('align',3);await move('wind',10,{at:a});");
  replace("await move('flight',5);","for(let n=1;n<=67;n++){look(n);await move('lane-'+n,1);}");
  replace("if(suite!=='carry'){","if(suite==='toss'){");
  return {cfg,code};
}
export async function lane(dir,other){
  const {cfg,code}=await program(),cap=load(dir),{v,visit}=cap,ref=load(other);
  eq(ref.visit,'ff9f372551456f69cce515839139f022c3df69c6baad039d5a41703db4dfa19d');
  eq(v.config,JSON.parse(JSON.stringify(cfg)));eq(v.shots.map(s=>s.label),cfg.photos);
  eq([v.program,v.hook,v.iwer,v.card,v.stop,v.visits.length,v.begin.light],
    [sha(code),sha(observeCopies),driver,card,null,1,'left']);
  eq(v.script,v.summary.js);eq(requests(v,false),requests(ref.v,true));
  const {log,hand}=v.visits[0],prev=ref.v.visits[0].log;
  const at=k=>log.find(f=>f.key===k);
  const r=at('release'),p=prev.find(f=>f.key==='release');
  // A quarter turn can round up to 61 ticks; 'pivot' then names the last
  // one, after a chunk of 60. Check the stick travel and the final angle.
  const turn=log.filter(f=>/^pivot(?:-\d+)?$/.test(f.key)),from=at('at-door');
  const span=turn.reduce((a,f)=>a+f.n,0);
  eq([hand,at('take').step,at('take').thing.holding,from.step,r.step-p.step],
    ['right',229,30,477,span+3]);
  assert([60,61].includes(span)&&turn.every(f=>f.steer<0&&f.forward===0));
  assert(Math.abs(at('pivot').look-from.look-90)<1e-4);
  eq([from.x,from.z],[at('pivot').x,at('pivot').z]);
  eq([r.thrown.thing,r.squeeze,r.thing.air,r.release.dir],[30,0,true,r.thrown.dir]);
  let maxPosition=0;
  const delta=(a,b)=>{eq(a.length,b.length);return Math.max(...a.map((x,i)=>Math.abs(x-b[i])));};
  const velocity=delta(p.thrown.dir,r.thrown.dir);
  assert(velocity<.00001);
  for(const f of log){
    frame(f,cfg.photos.includes('outside-'+f.key));instance(f);
    eq([f.phase,f.pulses,f.shell,f.hidden,f.spot],['free',0,false,-1,null]);
    if(f.step<r.step)continue;
    const n=f.step-r.step;
    if(n)eq([f.key,f.n],['lane-'+n,1]);
    const q=prev.find(a=>a.step===p.step+n);
    const d=delta(f.thing.at,q.thing.at);
    maxPosition=Math.max(maxPosition,d);assert(d<.00001,'different flight at '+n+' by '+d);
    eq([f.thing.broken,f.thing.air,f.thing.holding,f.lit],[n>=49,n<49,-1,true]);
  }
  eq([log.at(-1).step-r.step,log.filter(f=>f.n&&f.release).length],[67,1]);
  const crash=v.events.filter(e=>e.input.throws.length),noise=v.events.flatMap(e=>e.noise.filter(a=>a.what==='thrown'));
  const cues=v.events.flatMap(e=>e.sounds.filter(a=>a.what==='landed'));
  eq([crash.length,noise.length,noise[0].node,cues.length,cues[0].kind,cues[0].thing],[1,1,7385,1,'shatter','N31']);
  const pictures=[];
  for(const [j,s] of v.shots.entries()){
    const f=at('lane-'+ticks[j]),img=s.frames[0];
    eq([s.frames.length,s.step,f.step,f.frame,f.rig,f.cut],[1,r.step+ticks[j],s.step,img.frame,img.rig,0]);
    const [rgb]=await unpack(s,cap.part,640);
    pictures.push({label:s.label,step:s.step,at:f.thing.at,air:f.thing.air,rgb:sha(rgb)});
  }
  cap.complete();
  const result={visit,reference:ref.visit,span,launch:r.step,break:at('lane-49').step,event:crash[0].step,
    samples:log.length,packets:v.events.length,requests:v.requests.length,velocity,maxPosition,pictures};
  console.log('Right throw',JSON.stringify(result));console.log('Flight verified',hash(result));return result;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [mode,...args]=process.argv.slice(2);
  if(mode==='read'){eq(args.length,2);await lane(...args);}
  else{
    const {cfg,code}=await program();console.log('Right-hand plan',hash(cfg),sha(code),cfg.photos);
    if(mode==='live'){
      const [game,tree,out]=args;eq(args.length,3);
      const b=await compile(game,tree);eq(b.summary.manifest,'52be59a22c8234ef3216c8596c1a71c5462e04067066350354d93e5a3d9e1644');
      newFolder(out);b.iwer=read('node_modules/iwer/build/iwer.min.js');eq(sha(b.iwer),driver);
      const browser=await launch();
      try{
        eq(browser.version(),'159.0.8154.6');
        await record(cfg,code,observeCopies,out,browser,b);
      }finally{await browser.close();}
      b.site.clean();
    }else{eq(mode,'plan');eq(args,[]);}
  }
  process.exit(0);
}
