// R503. Compare like for like until the first altered trigger, then
// separate what the guard saw from the rules used to find the guard.
// node tools/lib/stall-dash-pair.mjs SPRINT_DIR BEAM_DIR [R502_TURN_DIR [R502_RETAKE_DIR]]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {nav,dt,hash,hz,per,world,sim,rules} from './listener-walk.mjs';
import {changes} from './case-key-read.mjs';
import {apart} from './xr-booth-meter.mjs';
import {inspect as earlier} from './tap-cover-read.mjs';
import {poses} from './tap-cover-route.mjs';
import {pair} from './stall-dash-route.mjs';
import {inspect} from './stall-dash-read.mjs';
import {sight} from './stall-dash-replay.mjs';

const eq=assert.deepEqual,round=x=>+x.toFixed(6);
const id=nav.hides.findIndex(q=>q.code==='H23');
const lamp=JSON.parse(readFileSync('config/showcase.json')).look.torch;
const same=(a,b)=>assert(Number.isFinite(a)&&Math.abs(a-b)<1e-5,a+' vs '+b);
const tick=b=>({time:b.witness.t,step:b.step+1,actors:b.actors,events:b.events});
const active=r=>r.i!==null;
const motion=r=>[r.t,r.game.x,r.game.z,r.game.yaw,r.game.phase,r.game.pace,r.game.crouch,r.pulses,
  r.game.steps,r.rig,r.head,r.grip,r.torch.pos,r.torch.aim,r.cur,r.edge,r.prompt,r.veil];

// The actor is evaluated BEFORE it takes a step. Test the two different
// rays then, not the pose shown at the end of a long controller packet.
// A pace on a rule boundary can still reflect the preceding stick input.
// These sampled rays all have a level hand and an unhidden guard.
export function rays(before,b){
  const {statue:s,input:h,actors}=b,prior=before.statue;
  eq(before.witness.t+dt,b.witness.t);
  eq([h.tablet,h.fup,s.exposed,s.flash],[false,0,h.flash,h.flash]);
  if(h.flash)eq(h.pace,'still');
  assert(h.fh>0&&h.fh<h.ftall[0]&&h.node===undefined);
  const [x,y]=prior.pos,dx=x-h.x,dy=y-h.y,d=Math.hypot(dx,dy);
  const angle=Math.acos(Math.min(1,Math.max(-1,(dx*h.fx+dy*h.fy)/(d*Math.hypot(h.fx,h.fy)))))*180/Math.PI;
  const line=sim.los(before.actors[0][3],s.node),limit=s.exposed?rules.statue.seeLit:rules.statue.seeDark;
  eq(actors[0][7],line&&d<=limit);
  // Aiming uses the actual positions, not the sight between grid nodes.
  const samples=Math.max(2,Math.ceil(d/.1));
  let clear=true;
  for(let j=1;j<samples;j++){
    const a=Math.floor((h.x+dx*(j/samples))/nav.res),z=Math.floor((h.y+dy*(j/samples))/nav.res);
    if(world.sight[z*nav.NX+a])clear=false;
  }
  const spot=h.flash&&clear&&d<=rules.flash.range&&angle<=rules.flash.half;
  eq(s.lit,spot,'actual freeze flag on the unlit route');
  if(spot)eq(s.pos,prior.pos,'no advance during a beam hit');
  return {pace:h.pace,metres:round(d),limit,line,clear,angle:round(angle),spot,advanced:round(Math.hypot(s.pos[0]-x,s.pos[1]-y))};
}

export function approach({v,p,photos}){
  const row=i=>v.log[p.idx(i)],beam=v.mode==='beam',at=t=>v.beats[t/dt];
  const walk=v.log[p.walk],run=v.log[p.run],pull=row(598),accept=row(600),inside=row(605);
  eq([row(575).torch.on,row(576).game.crouch,row(576).game.pace,row(577).game.pace],[false,false,'sneak','walk']);
  eq([walk.game.pace,run.game.pace,walk.controls.n,run.controls.n],['walk','run',12,per]);
  same(row(578).game.z-row(575).game.z,1.45);
  same(row(578).game.x-walk.game.x,.4);same(walk.game.x-run.game.x,1);
  same(run.game.z-walk.game.z,0);
  const offer=v.log.find(r=>r.prompt?.includes('Middle stall')&&r.game.steps>=walk.game.steps);
  eq([offer.i,offer.game.steps],[p.idx(584),22724]);
  const handle=v.log.slice(p.idx(591),p.idx(598)+1);
  const mm=handle.map(q=>Math.round(1000*q.cur.d));
  eq(mm,[0,0,40,80,120,160,199,200]);
  for(const [i,r] of handle.entries()){
    eq([r.cur.code,r.cur.mode,r.cur.held,r.controls.left.buttons[1],r.game.phase,r.pulses],
      ['H23','in',i>0,Number(i>0),'free',i===7?3:2]);
  }
  eq([row(599).pulses,row(599).game.phase,row(599).controls.left.buttons[1]],[3,'free',0]);
  eq(v.beats.filter(b=>b.input.hide===id).map(b=>b.step+1),[accept.game.steps]);
  eq([pull.game.steps,accept.game.steps,inside.game.steps],[22827,22831,22906]);
  const path=[];
  for(let i=600;i<=605;i++){
    const r=row(i);same(r.game.x,36.5);
    if(i<605)eq([r.game.phase,r.player.gettingIn,r.player.hidden,r.veil.cut],['entering',true,null,1]);
    if(i>600){const dz=r.game.z-row(i-1).game.z;assert(dz>0&&dz<.25);}
    path.push([r.game.steps,r.t,round(r.game.z),round(r.veil.cut)]);
  }
  eq([inside.t,inside.game.phase,inside.player.hidden,inside.player.lit],[381.75,'hidden','H23',false]);
  same(inside.game.z,39.1);
  const before=at(inside.t-dt),e=at(inside.t),c=before.actors[0];
  eq(e.events.filter(f=>f.type==='hide').map(f=>f.hide),['H23']);
  eq(e.sounds.filter(f=>f.what==='in hiding').map(f=>f.spot),['H23']);
  eq([before.statue.flash,e.statue.flash,e.statue.exposed],[false,false,false]);
  const witness=sight({code:'H23',stall:nav.hides[id].node,at:inside.t,step:inside.game.steps,
    awake:c[1],mode:c[2],actor:c[3],lit:inside.player.lit},tick(before),tick(e));
  eq([witness.seen,!!v.interruption],[beam,beam]);
  const part=v.beats.filter(b=>b.witness.t>=377&&b.witness.t<=382);
  const noise=part.flatMap(b=>b.sounds.filter(q=>q.what==='steps'&&q.pace==='run').map(q=>[b.witness.t,q.wet]));
  eq(noise,[[377.25,false],[377.5,false]]);
  const flashes=part.filter(b=>b.input.flash).map(b=>b.witness.t);
  eq(flashes,beam?[378.25,378.5]:[]);
  const events=part.flatMap(b=>b.events.map(q=>[b.witness.t,q.type,q.who??q.hide]));
  eq(events,beam?[[378.25,'hunt','statue'],[381.75,'found','statue'],[381.75,'hide','H23'],[382,'caught','statue']]
    :[[381.75,'hide','H23']]);
  const trace=part.map(b=>{
    const a=b.actors[0],s=b.statue,t=b.witness.t;
    eq(s.flash,b.input.flash);
    const cue=b.sounds.find(q=>q.what==='creature'&&q.who==='statue');
    if(cue)eq([cue.x,cue.z,cue.mode,cue.still],[...s.pos.map(x=>+x.toFixed(2)),a[2],s.lit]);
    return [t,a[2],a[3],a[7],s.flash,s.spot,s.lit,s.exposed,...s.pos.map(round)];
  });
  const turn=poses.map((i,j)=>{
    const r=row(i),b=at(r.t),s=b.statue,c=r.actors[0],pic=photos.find(q=>q.index===r.i);
    same(r.game.yaw,-(j+1)*22.5);same(r.rig.yaw,r.game.yaw+1.5);
    const torch=beam&&(i===583||i===584);
    eq([r.torch.on,r.game.phase,r.game.pace,r.player.room,r.cur?.code,pic.prompt,pic.beam],
      [torch,'free','still','rest',j>=4?'H23':undefined,j>=4,torch]);
    eq([c.mode,c.lit,c.sees,c.x,c.z],[b.actors[0][2],s.lit,b.actors[0][7],...s.pos.map(x=>+x.toFixed(2))]);
    eq([pic.step,pic.t,pic.beforePull],[r.game.steps,r.t,pull.game.steps-r.game.steps]);
    const check=rays(at(r.t-dt),b);
    return {i:r.i,step:pic.step,t:pic.t,yaw:pic.yaw,untilPull:pic.beforePull,torch,lit:s.lit,check,spotAfter:s.spot,
      seen:c.sees,mode:c.mode,visibleRig:r.figures[0].shown,drawnAt:r.figures[0].at,
      prompt:r.inside?.map(k=>k.whole)??null,overlap:pic.overlap,changed:pic.pixels,head:pic.head,
      cells:pic.cells,mean:pic.mean,pass:pic.pass,origins:pic.origins};
  });
  let end;
  if(beam){
    const k=v.interruption.i,r=v.log[k];
    eq([k,r.t,r.game.steps,r.player.hidden,v.final.phase,v.final.result.caughtBy],
      [609,382,22921,'H23','title','statue']);
    const after=v.log.slice(k);
    eq(after.map(q=>q.catch?.steps??'title'),[15,18,33,54,72,84,85,120,179,'title']);
    eq(after.filter(q=>q.caught?.black).map(q=>q.catch.steps),[85,120,179]);
    eq(after.at(-1).clock-r.clock+r.catch.steps,3*hz);
    end={t:r.t,body:r.game.steps,firstLunge:r.catch.steps,black:85,title:3*hz,line:r.reports[0].line};
  }else{
    eq([v.final.phase,v.final.t,v.final.player.hidden,v.final.result],['night',389.5,'H23',null]);
    for(const b of v.beats.slice(inside.t/dt)){
      eq([b.witness.hidden,b.actors[0][2],b.actors[0][4]],[id,'patrol',-1]);
      assert(!b.events.some(q=>['found','hunt','caught'].includes(q.type)));
    }
    end={t:v.final.t,body:v.log.at(-1).game.steps,firstClearSample:row(606).t};
    eq([row(606).veil.cut,end.firstClearSample],[0,382.25]);
  }
  return {mode:p.mode,walk:walk.game.steps,run:run.game.steps,noise,offer:offer.game.steps,mm,
    pull:pull.game.steps,accept:accept.game.steps,path,flashes,events,witness,trace,turn,end};
}

// R502 used an uninterrupted turn of the wrist and walked instead of
// sprinting. Check how much of the earlier game is actually recovered.
export function control(x,z){
  const {p,v}=x;
  eq([p.mode,z.v.mode,v.script,v.version,v.card,v.first],['sprint','turn',z.v.script,z.v.version,z.v.card,z.v.first]);
  const equal=[],different=[];
  for(let i=580;i<=650;i++){
    const a=v.log[p.idx(i)],b=z.v.log[i],g=a.game,h=b.game;
    same(g.x,h.x);same(g.z,h.z);same(g.yaw,h.yaw);
    eq([a.t,g.steps,g.phase,g.pace,a.controls,a.pulses,a.actors,a.prompt],
      [b.t,h.steps,h.phase,h.pace,b.controls,b.pulses,b.actors,b.prompt],'return to R502 '+i);
    const l=x.pixels.get(a.i),r=z.pixels.get(b.i);
    if(l&&r){
      const delta=changes(l,r,v.eye).map(d=>d.count);
      if(delta.some(Boolean))different.push([g.steps,...delta]);else equal.push(g.steps);
    }
  }
  const {radius,...prior}=z.proof.cover.result;
  eq({...prior,range:radius},x.proof.cover.witness);
  return {record:z.proof.visit,from:580,through:650,equal,different};
}

// Isolate the sprint itself. Unlike the one-grip control, this older
// recording has exactly the same interruption and regrip at the tap.
// Compare the actual displays up to the split, the guard by pose after
// it and the Statue by rule time. They are NOT the same timebase.
export function walkControl(x,z){
  const {v,p,proof}=x,walk=z.v;
  eq([v.mode,walk.mode],['sprint','retake']);
  for(const k of ['first','device','version','card','iwer','eye','query','summary'])eq(v[k],walk[k],k);
  eq(proof.tap,z.proof.repair);
  const start=p.walk,stop=p.idx(605);
  for(let i=0;i<start;i++){
    const a=v.log[i],b=walk.log[i];
    eq([a.controls,a.game,a.actors,a.job,a.prompt,a.grip,a.head],[b.controls,b.game,b.actors,b.job,b.prompt,b.grip,b.head]);
    eq(v.displays[i].eyes,walk.displays[i].eyes);
  }
  const old=walk.log[start].controls,slow=v.log[start].controls,fast=v.log[p.run].controls;
  eq([old.n,slow.n,fast.n,old.left.buttons[3],fast.left.buttons[3]],[42,12,per,0,1]);
  const unclick=structuredClone(fast);unclick.left.buttons[3]=0;
  eq({...old,n:slow.n},slow);eq({...old,n:fast.n},unclick);
  const saved=old.n-slow.n-fast.n;
  eq(saved,per);
  let drift=0;
  for(let i=p.run;i<=stop;i++){
    const a=v.log[i],b=walk.log[i-1];
    eq([a.t+dt,a.game.steps+saved,a.game.yaw,a.prompt,a.pulses,a.cur,a.edge,a.veil,a.game.phase],
       [b.t,b.game.steps,b.game.yaw,b.prompt,b.pulses,b.cur,b.edge,b.veil,b.game.phase]);
    if(i>p.run)eq(a.controls,b.controls);
    drift=Math.max(drift,Math.hypot(a.game.x-b.game.x,a.game.z-b.game.z));
  }
  assert(drift<1e-5);
  const common=v.log[start-1].t/dt+1,entry=proof.cover.witness;
  for(let i=0;i<=entry.at/dt;i++){
    const {statue,...record}=v.beats[i];
    if(i<common)eq(record,walk.beats[i],'same pre-split rules '+i);
    eq(record.actors[0],walk.beats[i].actors[0],'same patrol at '+record.witness.t);
  }
  const past=z.proof.cover;
  eq([walk.beats[common].input.pace,v.beats[common].input.pace],['walk','run']);
  eq(past.path,proof.cover.path.map(([step,t,...rest])=>[step+saved,t+dt,...rest]));
  eq([past.offer[0],past.request,past.accept,past.result.step],[proof.cover.offer,proof.cover.pull,proof.cover.accept,entry.step].map(k=>k+saved));
  eq([past.result.seen,past.result.actor,past.result.at,past.result.metres,past.until],[true,entry.after,entry.at+dt,7.823042,384]);
  const samples=[];
  for(const [i,a] of x.pixels){
    if(i>=start||!z.pixels.has(i))continue;
    assert(a.equals(z.pixels.get(i)));samples.push(v.log[i].game.steps);
  }
  eq(samples,[22576,22622]);
  return {record:z.proof.visit,start,common,samples,saved,drift,firstRun:v.beats[common].witness.t,
    patrolThrough:entry.at,walkEntry:past.result,walkCatch:past.until};
}

// Separate two questions: was the displayed lamp pointing toward the
// stand-in, and how much of the change was identical with it omitted?
// This is the axis at lamp height at the END of a displayed packet. It
// is not the earlier rule ray, a depth test, or a claim of recognition.
// The guard agrees between runs but the Statue is free to move. Never
// treat the difference between runs alone as a measure of the figure.
export function sweep(off,on){
  const [start,end]=on.p.trigger;
  const display=Array.from({length:end-start},(_,i)=>start+i);
  eq([...off.omitted.keys()],display);eq([...on.omitted.keys()],display);
  const n=on.v.eye;
  const outer=lamp.angle*180/Math.PI,inner=outer*(1-lamp.penumbra);
  return display.map(i=>{
    const a=off.v.log[i],b=on.v.log[i];
    eq(motion(a),motion(b));eq([a.torch.on,b.torch.on],[false,true]);
    const {pos,aim}=b.torch,figure=b.figures[0];
    eq([figure.name,figure.shown],['statue',true]);
    const [x,y,z]=pos,[fx,fy,fz]=aim.map((q,j)=>q-pos[j]);
    const [sx,base,sz]=figure.at,dx=sx-x,dz=sz-z;
    same(fy,0);same(Math.hypot(fx,fy,fz),10);
    assert(base<=y&&y<base+on.v.beats[b.t/dt].input.ftall[0]);
    const metres=Math.hypot(dx,dz);assert(metres>0);
    const cos=(fx*dx+fz*dz)/(Math.hypot(fx,fz)*metres);
    const angle=Math.acos(Math.min(1,Math.max(-1,cos)))*180/Math.PI;
    const zone=metres>lamp.reach||angle>outer?'outside':angle>inner?'edge':'core';
    // The times on the stills identify the last rule read. Count the
    // intervening movement steps before comparing its ray to the lamp
    // as drawn. No inference about device or display latency.
    const decisionStep=on.v.beats[b.t/dt].step+1;
    const afterDecision=b.game.steps-decisionStep;
    assert(afterDecision>=0&&afterDecision<per);
    const warning=[off,on].map(q=>{
      const f=q.photos.find(s=>s.index===i);
      eq([f.t,f.step,f.beforePull,f.prompt],[b.t,b.game.steps,q.proof.cover.pull-b.game.steps,!!b.prompt]);
      const bounds=changes(q.pixels.get(i),q.omitted.get(i),n).map(d=>d.box);
      eq(bounds,f.bounds);
      return {mode:q.v.mode,stepsToPull:f.beforePull,prompt:f.prompt,bounds,cells:f.cells,pass:f.pass};
    });
    const views=[on,off].map(q=>q.pixels.get(i));
    const bare=[on,off].map(q=>q.omitted.get(i));
    const eyes=apart(...views,n,bare).map(({eye,changed,bright,sameWithoutMeshes,overlap,distinct})=>{
      assert(sameWithoutMeshes<=changed&&distinct<=overlap&&overlap<=bright&&bright<=changed);
      return {eye,changed,bright,sameWithoutMeshes,overlap,distinct};
    });
    return {i,step:b.game.steps,t:b.t,decisionStep,afterDecision,warning,at:figure.at,metres:round(metres),angle:round(angle),
      inner:round(inner),outer:round(outer),reach:lamp.reach,zone,eyes};
  });
}

export async function paired(aDir,bDir,previous,retake){
  assert(!retake||previous);
  const [p,q]=pair(),a=await inspect('sprint',aDir),b=await inspect('beam',bDir);
  const x=a.v,y=b.v;
  for(const k of ['query','eye','summary','script','iwer','version','card','first','before','device'])
    eq(x[k],y[k],k);
  eq([x.commands,y.commands],[p.commands,q.commands]);
  eq(a.proof.tap,b.proof.tap);
  for(const r of [a,b])r.proof.cover=approach(r);
  const [u,v]=[a.proof.cover,b.proof.cover];
  eq([u.noise,u.path,u.pull,u.accept,u.mm],[v.noise,v.path,v.pull,v.accept,v.mm]);
  const first=p.trigger[0],end=p.idx(605),lastRule=u.witness.at/dt;
  const sameDisplay=[],delta=[];
  for(let i=0;i<=end;i++){
    const A=x.log[i],B=y.log[i];
    eq(motion(A),motion(B),'matched guard '+i);
    const diff=A.torch.on!==B.torch.on;
    eq(diff,i>=first&&i<p.trigger[1],'switch '+i);
    if(i<first){
      eq(x.displays[i].eyes,y.displays[i].eyes,'unmatched display '+i);
      eq([A.player,A.actors,A.figures,A.faults,A.job],[B.player,B.actors,B.figures,B.faults,B.job]);
    }
    const l=a.pixels.get(i),r=b.pixels.get(i);
    if(l||r){
      const d=changes(l,r,x.eye).map(e=>e.count);
      if(i<first)eq(d,[0,0]);
      if(d.some(Boolean))delta.push([i,A.game.steps,...d]);else sameDisplay.push(A.game.steps);
    }
  }
  const differentInputs=[];
  for(let i=0;i<=lastRule;i++){
    const m=x.beats[i],n=y.beats[i];
    if(m.witness.t<378.25)eq(m,n,'before trigger '+i);
    const {flash:A,...a}=m.input,{flash:B,...b}=n.input;
    eq(a,b,'guard action '+i);
    if(A!==B)differentInputs.push(m.witness.t);
  }
  eq(differentInputs,v.flashes);
  eq(y.log.filter(active).length,b.proof.timing.packets);
  const report={visits:[a.proof.visit,b.proof.visit],commands:[p.commands,q.commands],first,end,
    identicalRules:378.25/dt,matchedInputs:lastRule+1,differentInputs,sameDisplay,delta,
    timing:[a.proof.timing,b.proof.timing],network:[a.proof.network,b.proof.network],
    photos:[a.proof.photoSet,b.proof.photoSet],measures:[a.proof.turn,b.proof.turn],
    approach:[u,v],sweep:sweep(a,b),tap:a.proof.tap,game:x.summary.game};
  if(previous)report.recovery=control(a,await earlier('turn',previous));
  if(retake)report.recovery.walk=walkControl(a,await earlier('retake',retake));
  return {a,b,report};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);assert([2,3,4].includes(args.length));
  const {report}=await paired(...args);
  console.log('Pair',JSON.stringify(report));
  console.log('Hash',hash(report));
}
