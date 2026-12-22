// R574. Check the actual WebXR visit against a separate fixed-step replay.
// Use the original or corrected checkout as cwd. See FLOWS.md.
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFileSync as read,readdirSync,realpathSync} from 'node:fs';
import {hash,hz,rules} from './listener-walk.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {original} from './carry-loss-live.mjs';
import {controller} from './carry-loss-check.mjs';
import {readSwing,swingGame} from './carry-swing-live.mjs';
import {tape} from './carry-loss-input.mjs';
const from=f=>import(pathToFileURL(resolve('tools/lib/'+f+'.mjs')));
const {engine}=await from('dock-throw-replay');
const {run,gap,close,predict}=await from('carry-loss-steps');
const eq=assert.deepEqual;
const match=(a,b)=>a&&b?close(a,b):eq(a??null,b??null);
const numeric=x=>+x.toFixed(6),point=p=>p.map(numeric);
const mm=(p,q)=>numeric(1000*gap(p,q));
const validate=(x,y,d=2e-5)=>assert(Math.abs(x-y)<d,[x,y].join(' vs '));
const position=p=>({...p,yaw:p.yaw*Math.PI/180});

function inspect(v,p,d,fixed){
  eq([v.log.length,v.beats.length,v.shots.length,p.rows.length,d.frames.length,d.steps.length,d.beats.length],
    [132,77,8,132,132,1155,77]);
  eq([v.before.phase,v.first.player.room,v.first.seed,v.first.night,v.first.step,v.final.phase,v.final.player.room],
    ['title','office',1,1,0,'night','dock']);
  eq([d.takes,d.releases.length,d.releases[0][0]],[[1071],1,1093]);
  let k=0;
  for(const [i,r] of v.log.entries()){
    controller(r,p,i);
    if(i>2)k+=r.controls.n;
    eq([r.game.steps,r.asked,r.clock,r.phase,r.game.phase],
      [k,k,v.log[2].clock+(i?k:-hz),i<2?'title':'night','free']);
    if(i<3){eq(r.body,null);continue;}
    const q=d.frames[i],b=r.body,m=r.item;
    eq([b.steps,b.holding,b.air,b.broken,b.height,m.i,m.code,m.as,m.air,m.tall],
      [k,q.holding,q.air,q.broken,q.height,2,'N3','copy',q.air,.3]);
    eq([r.game.holding,q.step,r.game.pace],[q.holding,k,q.pace]);
    close([r.game.x,0,r.game.z],[q.feet[0],0,q.feet[1]]);
    close(b.position,[m.x,m.y,m.z]);close(b.position,q.position);
    match(b.hand,q.hand);match(b.held,q.held);match(r.grip,q.grip);
    validate(r.swing.speed,q.swing);
    if(i<119)continue;
    eq([r.room,r.gloves,r.canTake,r.shown],['dock','gloves',q.offered,true]);
    eq([r.label,r.loss],[p.labels[i]??null,i===125?'grip':null]);
    const a=position(r.rig);
    close([a.x,a.y,a.z],[q.rig.x,q.rig.y,q.rig.z]);validate(a.yaw,q.rig.yaw,1e-6);
    if(i===123||i===124){
      eq([r.carrier.carries,b.holding,r.thrown],['N3',2,null]);
      const [x,y,z]=r.carrier.at;
      close([x,y-b.height/2,z],q.drawn);close(q.drawn,b.position);close(r.top,q.top);
    }else eq([r.carrier,r.top],[null,null]);
    if(i>=124){
      const j=i-124,s=v.shots[j],f=s.frames[0];
      eq([s.label,s.index,s.clock,s.step,s.frames.length,f.frame,f.mask,f.rig],
        [p.photos[j],i,r.clock,k,1,i+2+j,false,r.rig]);
      eq([r.buzz.asked,r.canTake],[2,false]);
    }
  }
  for(const [i,b] of v.beats.entries()){
    const [step,t,holding,position,sounds,events]=d.beats[i];
    eq([b.rule,b.t,b.body.steps,b.body.holding,b.sounds,b.events],[i+1,t,step,holding,sounds,events]);
    eq([step,t],[15*i,i/4]);close(b.body.position,position);
    if(!step)continue;
    const s=d.steps[step-1];
    eq([s[0],s[4],s[5],s[6]],[step,holding,b.body.air,b.body.broken]);
    match(b.body.hand,s[12]);match(b.body.held,s[13]);
  }
  const held=v.log[124],open=v.log[125],after=v.log[126],t=open.thrown;
  eq([held.body.steps,held.swing.speed,held.controls.left.buttons[1],open.body.steps,
    open.controls.left.buttons[1],open.body.holding,open.body.air,open.trace.gripAt,t.thing],
    [1092,0,1,1093,0,-1,true,null,2]);
  eq([open.grip,open.trace.rayAt,open.controls.left.pos,open.controls.left.rot],
    [held.trace.rayAt,held.trace.rayAt,held.controls.left.pos,held.controls.left.rot]);
  eq(open.intent.throw,{speed:t.speed,dir:t.dir});eq(t.from,open.body.hand);eq(t.foot,open.body.held);
  close(t.foot,predict(position(open.rig),open.grip,open.body.height));
  close(t.foot,d.releases[0][1].foot);close(open.body.position,d.releases[0][2]);
  eq(v.log.filter(r=>r.intent?.throw).map(r=>r.i),[125]);
  eq([v.log[119].canTake,v.log[122].canTake],[false,true]);
  const expected=hz*Math.hypot(...tape.offset);
  if(fixed){
    eq(open.swing,{v:[0,0,0],speed:0,far:0,over:0});eq([t.dir,t.speed,t.far,t.over],[[0,-1,0],0,0,0]);
    eq(after.swing.speed,0);
  }else{
    validate(t.speed,expected);validate(open.swing.speed,expected);
    close(open.swing.v,open.grip.map((x,i)=>(x-held.grip[i])*hz));
  }
  // Reconstruct the full flight, including the first gravity increment.
  // No wall, bounce, break or second launch is expected before impact.
  const nrm=Math.hypot(...t.dir),perStep=Math.min(t.speed,rules.hand.throwMax)/(nrm*hz);
  const flight=n=>t.foot.map((x,i)=>x+t.dir[i]*n*perStep-
    (i===1?rules.hand.gravity*n*(n+1)/(2*hz**2):0));
  let n=1;
  while(flight(n)[1]>0){assert(n<60);n++;}
  const contact=1092+n,landed=flight(n);landed[1]=0;
  eq(contact,fixed?1120:1126);
  for(const s of d.steps.slice(1092)){
    const step=s[0],air=step<contact;
    eq([s[4],s[5],s[6],!!s[14]],[-1,air,!air,step===1093]);
    close(s.slice(7,10),air?flight(step-1092):landed);
  }
  for(const r of v.log.slice(125)){
    const air=r.body.steps<contact;
    eq([r.body.air,r.body.broken,r.game.holding,r.thrown],[air,!air,-1,t]);
    close(r.body.position,air?flight(r.body.steps-1092):landed);
  }
  const hits=v.beats.filter(b=>b.input.throws.length);
  eq(hits.length,1);
  const {sounds,input,body}=hits[0],cueStep=Math.ceil(contact/15)*15;
  eq([body.steps,input.throws],[cueStep,[{i:2,x:body.position[0],y:body.position[2]}]]);
  eq(v.beats.flatMap(b=>b.sounds.filter(s=>s.thing==='N3').map(s=>[s.what,s.kind,b.body.steps])),
    [['landed','shatter',cueStep]]);
  const cue=sounds.find(s=>s.thing==='N3');
  eq([cue.x,cue.z],[+landed[0].toFixed(2),+landed[2].toFixed(2)]);
  return {steps:k,contact,cueStep,release:open.body.steps,speed:numeric(t.speed),
    held:point(held.body.held),foot:point(t.foot),first:point(open.body.position),end:point(landed),
    offsetMM:mm(t.foot,held.body.held),driftMM:mm([t.foot[0],0,t.foot[2]],landed),
    cue,returnSpeed:numeric(after.swing.speed),history:d.history()};
}
const corrupt=[
  v=>v.log[123].controls.left.buttons[1]=0,v=>v.log[125].trace.gripLost=0,
  v=>v.log[125].shown=false,v=>v.log[125].body.hand=[0,0,0],v=>v.log[126].rig.yaw++,
  v=>v.log[124].carrier.at[2]+=.001,v=>v.log[129].body.position[2]+=.001,
  v=>v.log[125].connected=false,v=>v.log[125].swing.speed+=1,v=>v.log[124].trace.gripAt=null,
  v=>v.log[125].buzz.asked++,v=>v.log[125].game.holding=2,v=>v.log[125].thrown.speed+=1,
  v=>v.log[125].body.air=false,v=>v.beats.find(b=>b.input.throws.length).input.throws.pop(),
  v=>v.shots[1].clock++,v=>v.log[125].intent.throw=null,v=>v.log[131].body.broken=false,
  v=>v.beats.find(b=>b.input.throws.length).sounds.pop(),v=>v.log[126].intent.throw={speed:1}
];
export async function compare(dir,rev){
  const {v,plan,visit,observations}=readSwing(dir,rev);
  const build=await swingGame(rev),requests=network(v,build);build.site.clean();
  eq(requests,{requests:121,distinct:120});
  const d=run(await engine(true)),fixed=rev!==original;
  try{
    d.frames=plan.rows.map(a=>d.frame(a));
    const details=inspect(v,plan,d,fixed);
    const names=['observations.json.gz','visit.json.gz'],images=[];
    const get=f=>{names.push(f);const path=join(dir,f);eq(realpathSync(path),resolve(path));return read(path);};
    for(const s of v.shots){
      await unpack(s,get,v.eye);
      images.push([s.label,s.frames[0].image.rgb,...s.frames[0].gl.map(g=>g.hash)]);
    }
    eq(readdirSync(dir).sort(),names.sort());
    for(const [i,edit] of corrupt.entries()){
      const b=structuredClone(v);edit(b);
      assert.throws(()=>inspect(b,plan,d,fixed),undefined,'altered visit '+i);
    }
    return {mode:v.mode,visit,observations,summary:v.summary,card:v.card,version:v.version,program:v.program,
      commands:v.commands,requests,details,images,negative:corrupt.length};
  }finally{d.dispose();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,rev,...rest]=process.argv.slice(2);eq(rest,[]);
  const r=await compare(dir,rev);console.log(JSON.stringify(r));
  console.log('Swing visit',hash(r),r.mode,r.negative);
}
