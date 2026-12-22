// R592. Check the new XR turn without altering the two original
// comparators. 'take' is the R591 pursuit, 'locker' the R582 win.
// node tools/lib/locker-turn-check.mjs PREFIX PAIR_PREFIX WIN_PREFIX GAME TREE
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Euler,Vector3} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {WORDS} from '../../src/game/input.js';
import {clockText} from '../../src/game/session.js';
import {hash,hz,per,dt,rules} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {lenses} from './court-xr-check.mjs';
import {grips} from './scaffold-xr-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {near} from './return-xr-trace.mjs';
import {phase} from './statue-return-check.mjs';
import {warning} from './turn-run-trace.mjs';
import {seed} from './locker-dash-route.mjs';
import {idle} from './locker-pair-live.mjs';
import {at} from './locker-pair-trace.mjs';
import {door,ending} from './vigil-xr-locker.mjs';
import {packets as quiet} from './vigil-xr-trace.mjs';
import {watch} from './vigil-xr-check.mjs';
import {drawing,inspectEyes,patrol} from './vigil-xr-sight.mjs';
import {build,load,visits} from './locker-turn-live.mjs';
import {archive,reference,replay,prior,turns,lamp,handle,witness} from './locker-turn-trace.mjs';
import {pixels,group} from './locker-turn-pixels.mjs';

const eq=assert.deepEqual,rad=Math.PI/180,round=x=>+x.toFixed(6);
const unit=a=>new Vector3(...a);
const endText='Grey-box stand-ins: nothing here is final.';
function report(v,line){
  const {result,clock}=v.final,{win,reason,jobs,jobsFixed,caughtBy,hides,bumps,faultsAtEnd}=result;
  eq([jobs,jobsFixed,hides,bumps,faultsAtEnd],[['J3','J6','J11'],3,4,1,[]]);
  const t={night:1,seed:v.first.seed,win,reason,caughtBy,endT:v.final.t,clock,jobs,jobsFixed,
    order:v.first.order,shut:v.first.hides.shut,line};
  const title=['Horror VR Game',line,WORDS.headset.start,
    'You are the night guard. Fix what breaks, stay away from what wakes, and be here at 6 AM.',
    ...WORDS.headset.help,endText];
  for(const r of v.log.slice(v.interruption.i)){
    eq([r.reports,r.result,r.t,r.alerts,r.player,r.actors,r.pulses],
      [[t],result,v.final.t,v.final.faults,v.final.player,v.final.creatures,7]);
    if(r.phase==='title')eq([r.isTitle,r.summaryLine,r.title,r.screen],[true,line,title,'title']);
    else eq([r.isTitle,r.summaryLine],[false,'']);
  }
  eq(v.log.at(-1).veil.dark,0);
  return {t,title};
}

// R591's sampling clock, now ending in cover. Check time spent in the
// input packet after contact and account for every additional exposure.
export function packets(v,p){
  const {first:f,interruption:h,log}=v,{rows,timeline,payload:{marks,after}}=p;
  eq(p.name,'take');
  const last=h.i,origin=log[2].clock,end=log[last],age=h.clock-origin-h.step;
  const c=rules.stage.catch,cut=Math.round((c.turn+c.face)*hz);
  const length=Math.round((c.turn+c.face+c.black)*hz);
  eq([v.stop,v.mode,v.commands,v.device,v.version,/SwiftShader/.test(v.card),v.before],
    [null,p.name,p.commands,'Meta Quest 3','159.0.8154.6',true,{phase:'title',night:0}]);
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,seed,0,0,null,'office',[],null]);
  eq([h.step,h.t,h.phase,age,h.result.caughtBy,h.result.jobsFixed,h.result.win],
    [34621,577,'caught',1,'statue',3,false]);
  eq(h,{i:last,clock:end.clock,step:end.game.steps,phase:end.phase,t:end.t,result:end.result,catch:end.catch});
  assert(age>=0&&age<rows[last].n&&Number.isSafeInteger(origin)&&origin>=hz);
  eq([timeline[last].k,h.step],[h.step+age,h.t*hz+1]);
  const tail=after.filter(k=>k>age);
  eq(log.length,last+1+tail.length);
  const queue=new Set(idle(p).filter(i=>i<=last));
  const draws={omitted:queue.size,skipped:0,canvas:0,other:0,photos:0},shots=[];
  function check(d,omit,why){
    eq([d.omit,d.canvas>0,d.skipped>0,d.error],[omit,!omit,omit,0],why);
    for(const key of ['skipped','canvas','other']){
      assert(Number.isSafeInteger(d[key])&&d[key]>=0);draws[key]+=d[key];
    }
  }
  let clock=-hz,count=log[0].count;
  assert(Number.isInteger(count)&&count>0);
  for(const [i,r] of log.entries()){
    const why='packet '+i,extra=i>last,over=i>=last,j=i-last-1;
    const q=extra?{...rows[last],n:tail[j]-(tail[j-1]??age)}:rows[i];
    assert(Number.isSafeInteger(q.n)&&q.n>=(i<3?0:1)&&q.n<=hz,why);
    clock+=q.n;
    if(!extra)eq([timeline[i].i,timeline[i].k],[i,Math.max(0,clock)],why);
    const step=over?h.step:Math.max(0,clock),k=over?clock-step:0,ticks=Math.ceil(step/per);
    const ph=i<2||k>=length?'title':over?h.phase:'night';
    eq(r.controls,q,why+' pad');
    eq([r.i,r.clock,r.count,r.phase,r.game.steps,r.asked,r.nightSteps],[extra?null:i,origin+clock,count,ph,step,step,step],why);
    eq([r.source,r.seen,r.present,r.views,r.wish.hands,r.tier,r.light],
      ['VR sticks and hands','visible',true,2,2,'quest','right'],why);
    if(i>=2){
      eq([r.rule,r.t,r.result],[ticks-Number(over),Math.max(0,ticks-1)*dt,over?h.result:null],why);
      eq(r.actors.map(a=>a.id),['statue','lamp','listener']);
    }
    if(ph==='caught'){
      eq([r.catch.steps,r.catch.who,r.caught.who,r.caught.since,r.caught.black],
        [k,0,'statue',+(k/hz).toFixed(3),k>cut],why+' catch');
    }else{eq(r.catch,null);assert(!r.caught);}
    if(over){eq(r.reports,end.reports);eq(r.reports.length,1);}else eq(r.reports,[]);
    check(r.draws,queue.has(i),why);
    if(over||marks.includes(step)){
      const label=extra?'end-'+k:over?'interrupted':'step-'+step;
      if(!['end-120','end-180'].includes(label)){
        const n=ph==='night'||ph==='caught'&&!r.caught.black?3:1;
        shots.push([i,label,r.clock,step,n,0]);count+=n;
      }
    }
    count++;
  }
  eq(v.shots.map(s=>[s.index,s.label,s.clock,s.step,s.frames.length,s.subject]),shots);
  const ids=new Set();
  for(const s of v.shots)for(const f of s.frames){
    check(f.draws,false,s.label);draws.photos++;ids.add(f.frame);
  }
  eq(ids.size,draws.photos);
  const r=log.at(-1),a=r.reports[0],clockLabel=clockText(h.t,rules.night);
  eq([v.final.phase,v.final.step,v.final.t,v.final.result,v.final.player,v.final.creatures],
    ['title',r.rule,r.t,r.result,r.player,r.actors]);
  eq([a.night,a.seed,a.endT,a.reason,a.caughtBy,a.win,a.jobsFixed,a.jobs,a.clock],
    [1,seed,h.t,h.phase,'statue',false,3,['J3','J6','J11'],clockLabel]);
  eq(log.filter(q=>q.caught?.black).map(q=>q.catch.steps),[85,120]);
  return {origin,packets:last+1,tail:tail.length,age,atEnd:r.clock,controls:hash(log.map(q=>q.controls)),
    report:a.line,shots:shots.length,draws};
}

// The first pictured catch is not age zero. game.step freezes the
// interpolated creature, one body step into this rules interval;
// caught() publishes a rounded origin. The XR turn uses that origin
// against the alpha-zero flat view. Do not substitute the chase node.
export function impact(v){
  const {interruption:h}=v,c=rules.stage.catch,b=v.beats.at(-1);
  const line='Night 1: The Statue caught you at '+v.final.clock+', with 3 of 3 faults fixed.';
  const {t}=report(v,line),views=[],end=v.log[h.i];
  const g=end.game,previous=v.beats.at(-2).track[0][4],next=b.track[0][4];
  eq([h.step-b.step,b.step%per,per,b.witness.t],[1,0,15,h.t]);
  const position=previous.map((u,i)=>u+(next[i]-u)/per),cm=x=>+x.toFixed(2);
  const from=position.map(cm),far=cm(Math.hypot(position[0]-g.x,position[1]-g.z));
  const [px,pz]=b.witness.guard,face=Math.atan2(px-from[0],pz-from[1]);
  assert.notDeepEqual(from,next.map(cm));
  eq([g.x,g.z],[21.2,39.5]);
  eq([g.phase,b.caught,b.witness.hidden,v.final.player.hidden,h.result.hides,h.catch.steps],
    ['hidden','hidden',21,'H22',4,1]);
  const after=+(c.turn*.5+c.face*c.gutter).toFixed(3);
  eq(b.sounds.filter(q=>['scream','catch hit'].includes(q.what)),
    [{what:'scream',who:'statue'},{what:'catch hit',who:'statue',after}]);
  let cut=v.log[h.i-1].veil.cut;eq(cut,0);
  for(const r of v.log.slice(h.i)){
    const {caught:a,catch:hit,torch:l,fit:{body:o}}=r;
    const k=r.clock-v.log[2].clock-h.step,title=k>=(c.turn+c.face+c.black)*hz;
    if(title){eq(r.phase,'title');continue;}
    const q=phase(k),aim=hit.aim,why='catch step '+k;
    cut=Math.max(0,cut-r.controls.n/(hz*XR.dark.cut));
    eq([r.veil.cut,r.veil.dark].map(round),[cut,q.black?1:cut].map(round),why+' cut');
    eq([hit.steps,hit.who,a.k,a.beam,a.black,l.on,a.from,a.far,a.since],
      [k,0,q.k,q.beam,q.black,q.beam,from,far,+(k/hz).toFixed(3)],why);
    const view={age:k,fade:r.veil.dark,...q};views.push(view);
    if(q.black){eq(aim,null);continue;}
    eq([hit.shown,aim.head],[true,hit.head],why+' head');
    const u=Math.min(1,k/(hz*c.turn)),d=o.look*rad-face;
    near(aim.pitch,g.pitch*rad*(g.pitch>0?q.k*q.k:u),1e-7,why+' pitch');
    near(aim.yaw,face+u*Math.atan2(Math.sin(d),Math.cos(d)),1e-7,why+' turn');
    const origin=new Vector3(o.hx,o.eye,o.hz),head=unit(hit.head);
    const lamp=unit(XR.catch.light).applyEuler(new Euler(aim.pitch,aim.yaw,0,'YXZ')).add(origin);
    near(lamp.distanceTo(unit(l.pos)),0,1e-7,why+' spotlight');
    const target=head.clone().sub(lamp).normalize().multiplyScalar(10).add(lamp);
    near(target.distanceTo(unit(l.aim)),0,1e-7,why+' target');
    const relative=head.sub(origin).applyEuler(new Euler(-aim.pitch,-aim.yaw,0,'ZXY'));
    if(q.k===1)near(-relative.z,c.reach,.013,why+' reach');
    view.depth=-relative.z;view.distance=relative.length();
  }
  eq(views.map(q=>q.age),[1,6,18,36,50,72,85,120]);
  return {report:t,views,after,face,position,from,far};
}

// Read the older win probe too: the instruction used to touch the edge.
// Measure from RGB again instead of inheriting its historical fail list.
export async function boards(item,photos){
  const {dir,v,plan:p}=item,records=await inspectEyes(v,p,dir);
  eq(records.map(f=>[f.label,f.phase,f.step,f.rgb]),photos.list.map(f=>[f.label,f.phase,f.step,f.rgb]));
  const entry=records.flatMap(f=>f.entry?[f.entry]:[]);
  eq(entry.map(r=>r.step),[36782,36812,36842]);
  for(const r of entry)for(const e of r.eyes){
    assert(e.count>0&&e.margin>=0&&e.first>=0);
    eq(!!e.atEdge.length,e.margin===0);
  }
  return entry;
}

// The office-only patrol trace starts after the earlier warning. Read
// both from the session, from the same sentry-box beat as the chase.
export function quietWarnings(v,pursuit){
  const spans=[],radius=rules.music,rows=[];
  eq([v.mode,pursuit.hunts,radius],['locker',[],16]);
  for(const b of v.beats.slice(542/dt)){
    const {t}=b.witness,d=b.recorder.range,active=d<=radius;
    eq(b.step,t*hz);assert(Number.isFinite(d)&&d>=0);
    const music=b.sounds.filter(a=>a.what==='music');
    eq(music.length,1);
    const cue=music[0].near.filter(a=>a.who==='statue');
    eq(cue,active?[{who:'statue',far:+d.toFixed(2),within:radius}]:[],'quiet warning '+t);
    eq(b.sounds.filter(a=>a.who==='statue'&&['hunt starts','sting'].includes(a.what)),[]);
    eq(b.sounds.filter(a=>a.who==='statue'&&a.what==='creature').map(a=>a.still),[b.recorder.lit]);
    if(active){
      if(spans.at(-1)?.[1]!==t-dt)spans.push([t,t]);
      else spans.at(-1)[1]=t;
    }
    rows.push([t,d,active]);
  }
  eq(spans,[[542,563],[673.75,693.25]]);
  eq(spans.slice(1),pursuit.warnings.statue);
  eq(rows.at(-1),[v.interruption.t,v.beats.at(-1).recorder.range,false]);
  return {spans,radius,starts:[],sting:[],events:pursuit.cues,sha:hash(rows)};
}

export async function run(item,bundle,api,paired,won){
  const {v,plan:p,visit,observations}=item,name=v.mode,take=name==='take';
  const old=archive(take?paired:won,name),shorter=take?archive(paired,'wait'):null;
  const net=network(v,bundle),timing=take?packets(v,p):quiet(v,p),draw=take?timing.draws:drawing(v,p);
  const hands=grips(v,p),eyes=lenses(v);
  eq([hands.poses,eyes.count],[v.log.length*2,v.log.length]);
  const comparison=prior(v,p,old,shorter),rotations=turns(v,old.v);
  const ref=await reference(api,p),result=replay(v,p,ref);
  const lever=take?handle(v,p):door(v,p),beam=take?lamp(v,p):null;
  const pursuit=take?witness(v,p):patrol(v,p),cover=take?null:watch(v,p);
  const finish=take?impact(v):ending(v,p);
  // The dark approach does not trigger the R591 hunt or end in a
  // warning. Use its independently checked patrol intervals instead.
  const music=take?warning(v):quietWarnings(v,pursuit);
  const photos=await pixels(item);
  const prompts=take?null:await boards(item,photos);
  eq([photos.list.length,finish.report.line],[take?timing.shots:timing.samples,timing.report]);
  eq(draw.photos,v.shots.reduce((m,s)=>m+s.frames.length,0));
  const r={name,visit,observations,net,timing,draw,hands,eyes,comparison,rotations,result,
    lever,beam,pursuit,cover,finish,music,photos,prompts};
  r.rejected=await controls(item,old,ref,r);
  return r;
}

// Corrupt small, isolated pieces of the readback. The candidate and
// the controller tapes remain immutable even when an assertion fails.
async function controls(item,old,ref,proof){
  const {v,plan:p}=item,L=p.labels,take=v.mode==='take',checks=[],before=hash(v),hit=v.interruption;
  function corrupt(name,key,index,f,test){
    const a=v[key].slice(),row=structuredClone(a[index]);f(row);
    assert.notDeepEqual(row,a[index],name);a[index]=row;
    assert.throws(()=>test({...v,[key]:a},p),e=>e.code==='ERR_ASSERTION',name);checks.push(name);
  }
  const row=(name,k,f,test)=>corrupt(name,'log',at(v,k).i,f,test);
  const beat=(name,k,f,test)=>corrupt(name,'beats',k/per,f,test);
  const change=(name,step,f)=>row(name,step,f,x=>turns(x,old.v));
  const end=(name,i,f)=>corrupt(name,'log',hit.i+i,f,take?impact:ending);
  const first=proof.rotations.at(-1),grasp=take?L.grasp:L['take-locker'],pull=take?L.commit:L['pull-last'];
  const doorTest=take?handle:door,pack=take?packets:quiet;
  row('one step removed from the pull',pull,r=>r.game.steps--,pack);
  row('unrecorded turn input',grasp,r=>r.controls.right.axes[2]=.7,pack);
  row('tracking lost at the left grip',grasp,r=>r.fit.inRig.left[0]+=.01,grips);
  row('headset displaced on the pull',pull,r=>r.head.z+=.02,lenses);
  row('hinge translated',pull,r=>r.panel.at[2]+=.01,doorTest);
  row('missing squeeze',grasp,r=>r.controls.left.buttons[1]=0,doorTest);
  row('two admissions',pull,r=>r.pulses++,doorTest);
  change('turned during entry',first.enter,r=>r.rig.yaw+=3);
  change('entry shown before cover',first.enter,r=>r.veil.dark=0);
  change('first opening lost',first.first,r=>r.veil.dark=1);
  change('facing away from opening',first.first,r=>r.head.yaw+=180);
  const leave=v.log.find(r=>r.game.phase==='exiting');
  change('turn on exit',leave.game.steps,r=>r.rig.yaw+=4);
  const begin=first.enter-1;
  beat('earlier job credit',begin,b=>b.jobs[2][1]--,x=>replay(x,p,ref));
  beat('patrol position changed',begin,b=>b.track[0][4][0]+=.01,x=>replay(x,p,ref));
  end('wrong winner on title',v.log.length-hit.i-1,r=>r.summaryLine='');
  if(take){
    const bad=structuredClone(proof.photos.list);
    bad.find(a=>a.phase==='caught').eyes[0].inside.push('head');
    assert.throws(()=>group(v,bad),e=>e.code==='ERR_ASSERTION'&&e.message.includes('skin at an eye'));
    checks.push('camera inside catch mesh');
    row('left stick run click',L.launch,r=>r.controls.left.buttons[3]=1,lamp);
    row('wrong wrist at the pull',pull,r=>r.controls.right.rot=[0,0,0,1],lamp);
    row('lamp rotated during entry',L.cross,r=>r.torch.aim[0]+=.2,lamp);
    row('actor moved while lit',L.cross,r=>r.meter.bones[1][1][13]+=.03,lamp);
    row('first covered light suppressed',first.first,r=>r.torch.on=false,lamp);
    row('beam pinned after hiding',L.slat,r=>r.torch.on=true,lamp);
    row('beam moved through the cabinet',L['inside-45'],r=>r.torch.pos[2]+=.05,lamp);
    row('released handle stuck down',L.cross,r=>r.cur.held=true,handle);
    row('release counted as cover',L.cross,r=>r.player.hidden='H22',handle);
    row('pull did not reach the stop',pull,r=>r.cur.d-=.001,handle);
    beat('lost light during admission',begin+per,b=>b.watch.seen[0][1]=false,witness);
    beat('entry not witnessed',first.first-1,b=>b.watch.seen[0][4]=-1,witness);
    beat('hidden player froze Statue',first.first-1,b=>b.recorder.lit=true,witness);
    beat('contact too early',hit.step-1-per,b=>b.caught='hidden',witness);
    end('catch during entry',0,r=>r.game.phase='entering');
    end('first pose called age zero',0,r=>r.catch.steps=0);
    end('wrong catch origin',1,r=>r.caught.from[0]+=.1);
    end('wrong lunge light',2,r=>r.torch.aim[0]+=.1);
    end('no cut to black',6,r=>r.veil.dark=0);
  }else{
    for(const [step,value] of [[41101,0],[41131,1]]){
      const bad=structuredClone(proof.photos.list);
      bad.find(a=>a.step===step).centre[0].maximum=value;
      assert.throws(()=>group(v,bad),e=>e.code==='ERR_ASSERTION'&&e.message.includes('step-'+step));
      checks.push(step===41101?'black centre at 40 degrees':'light through wall at 80 degrees');
    }
    row('shut glove takes the grip',L['arrive-closed'],r=>r.cur.held=true,door);
    beat('cover recorded too early',begin,b=>b.watch.hidden=21,watch);
    beat('silent noisy entry',first.first-1,b=>b.sounds.find(s=>s.what==='in hiding').noisy=false,door);
    beat('missing early Statue warning',542*hz,b=>b.sounds.find(s=>s.what==='music').near=[],x=>quietWarnings(x,proof.pursuit));
    end('missing dawn words',5,r=>r.closing='');
    end('chain stays up',4,r=>r.links[13]=1.15);
  }
  for(const [name,alter] of [
    ['duplicate sample',a=>a[1].label=a[0].label],
    ['false head contrast',a=>a[0].eyes[0].signal=!a[0].eyes[0].signal],
    ['dark opening',a=>a.find(x=>x.body==='hidden'&&x.phase==='night').centre[1].maximum=0],
    ['ending counted as warning',a=>a.find(x=>x.phase!=='night').phase='night']
  ]){
    const list=structuredClone(proof.photos.list);alter(list);
    assert.throws(()=>group(v,list),e=>e.code==='ERR_ASSERTION',name);checks.push(name);
  }
  const shots=v.shots.slice();shots[0]=structuredClone(shots[0]);shots[0].frames[2].image.rgb='0'.repeat(64);
  await assert.rejects(()=>pixels({...item,v:{...v,shots}}),e=>e.code==='ERR_ASSERTION'&&e.message.includes('original RGB'));
  checks.push('unrestored RGB');eq(new Set(checks).size,checks.length);eq(hash(v),before);
  return checks;
}

export async function inspect(prefix,paired,won,game,tree){
  const bundle=await build(game,tree),{api}=await engine(),runs=[];
  try{
    let version,renderer,iwer;
    for(const name of visits){
      const item=load(prefix,name),v=item.v;
      version??=v.version;renderer??=v.card;iwer??=v.iwer;
      eq([v.version,v.card,v.iwer],[version,renderer,iwer]);
      runs.push(await run(item,bundle,api,paired,won));
    }
    const [a,b]=runs;
    eq(a.rotations.slice(0,3),b.rotations.slice(0,3));
    eq([a.finish.report.win,b.finish.report.win,a.result.fixed.length,b.result.fixed.length],[false,true,3,3]);
    const data={build:bundle.summary,version,renderer,iwer,runs};
    return {...data,digest:hash(data)};
  }finally{bundle.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,5);
  const r=await inspect(...args);
  console.log(JSON.stringify(r));console.log('Two locker outcomes',r.digest);
}
