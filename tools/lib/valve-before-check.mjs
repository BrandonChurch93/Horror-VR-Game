// R402. Negative control from valve-free-live.mjs [control]. Confirm a
// correct *single* controller path on the unmodified two-grip substitute.
// Optional stationary mode checks a different recording: opposing grips,
// no travel. It must not be allowed to pass the one-hand test or vice versa.
// node tools/lib/valve-before-check.mjs BUILT_GAME TAG [stationary]
import a from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync,readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import sharp from 'sharp';

const [where,tag,mode,...extra]=process.argv.slice(2),still=mode==='stationary';
a(where&&/^[a-zA-Z0-9-]+$/.test(tag)&&!extra.length&&(!mode||still));
const root=resolve(where),d='out/work/tablet-warning-'+tag+'/',eq=a.deepEqual;
const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();
const read=f=>readFileSync(root+'/'+f),json=f=>JSON.parse(read(f));
const sha=b=>createHash('sha256').update(b).digest('hex');
const file=readFileSync(d+'report.json'),r=JSON.parse(file);
const job=json('data/map.json').jobs.find(o=>o.code==='J4');
eq([job.x,job.y,job.secs,job.loud,json('data/props.json').valve_wheel],[16.4,.9,6,true,undefined]);
eq(git('status','--porcelain','--','src','config','tools','public','data','index.html'),'');
const script=read('dist/index.html').toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
const bundle=sha(read('dist/'+script)),rev=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
const ids=still?['ready','aligned','contact1','hold1','hold6','settle6','released6','final','checked']:
  ['ready','rest','open11','tablet','a3','a7','a11','await','release','pause','b6','bwait','finish','finished','checked'];
const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const byId=q=>Object.fromEntries(q.rows.map(s=>[s.id,s]));
const expected=job.fix+' (6.0 s)';
function check(q){
  eq([q.test,q.complete,q.errors,q.network,q.rev,q.tree,q.script,q.bundle,q.kind,q.asset],
    ['two-grip control',true,[],[],rev,tree,script,bundle,'xr',null]);
  const b=byId(q),t=q.trial;
  eq([t.hand,t.light,t.control,t.hub,t.radius,t.degrees,t.hz,t.per,t.quarter,t.tier,t.size],
    ['left','right',true,[16.4,1.25,.39],.16,120,60,15,.25,'quest',[1280,640]]);
  eq(q.payload['props/valve_wheel.glb'],undefined);
  eq([q.end.seed,q.end.phase,q.end.alarms],[1,'night',[2,261,520]]);
  eq(q.end.story.map(e=>[e.job,e.t]),[['J4',2]]);
  eq(Object.keys(q.shots),ids);
  eq(Object.keys(b).length,q.rows.length);
  const near=(n,s)=>a(Number.isFinite(n)&&Math.abs(n)<5e-4,s+' '+n);
  let last=0,frame=0,draws=0,largest=0;
  for(const [i,e] of q.events.entries()){
    eq([e.beforeStep,e.at,e.fixedAt,e.work,e.sound,e.fixed],[120+15*i,2+i/4,-1,0,[],false]);
  }
  eq(q.events.at(-1).at,b.checked.t);
  for(const s of q.rows){
    a(s.step>=last+s.n&&s.frame>frame,s.id+' order');last=s.step;frame=s.frame;
    eq([s.rule,s.t],[Math.ceil(s.step/15),q.events[s.rule-9].at]);
    eq([s.room,s.awake,s.faults,s.focus,s.work,s.fixedAt,s.use,s.angle,s.mesh,s.grip],
      ['storage',0,1,'J4',0,-1,false,0,0,undefined],s.id);
    near(dist(s.position,[16.4,.9]),s.id);
    eq([s.raw,s.screen],[expected,expected],s.id+' countdown');
    eq(s.lines.join(' '),s.ink.join(' '));
    a(s.ink.join(' ').endsWith(expected),s.id+' glyphs');
    eq(s.takes-s.lets,Number(s.held));
    eq(s.press[0][1],s.grab);
    if(s.held)a(s.grab&&s.grasp.far<5e-4);
    for(const eye of [0,1]){
      eq(s.calls.filter(([k,j])=>k==='wheel'&&j===eye).length,1,s.id);
      eq(s.calls.filter(([k,j])=>k==='board'&&j===eye).length,1,s.id);
      eq([s.bounds[eye].total,s.bounds[eye].inside,s.board[eye].whole],[261,261,true],s.id);
      draws++;
    }
    if(s.wanted){
      const err=dist(s.hand,s.wanted);near(err,s.id+' hand');largest=Math.max(largest,err);
    }
  }
  eq([b.trigger.trigger,b.outside.grab,b.lamp.press[1][1],b.clear.takes],[true,true,true,0]);
  for(let k=0;k<12;k++){
    const h=b['take'+k],o=b['open'+k];
    eq([h.held,o.held,h.takes,o.lets],[true,false,k+1,k+1]);
    eq(h.hand,b.rest.hand);eq(o.hand,b.rest.hand);
  }
  eq([b.agrip.takes,b.release.lets,b.paused.step-b.release.step,b.bgrip.takes,b.finish.lets,b.finished.lets],
    [13,13,120,14,13,14]);
  for(const p of [b.tablet,b.checked]){
    eq([p.tablet,p.slab,p.tiles,p.words.jobs.map(o=>o.code)],[true,true,9,['J4']]);
  }
  for(const [half,offset] of [['a',0],['b',60]]){
    for(let i=1;i<=12;i++){
      const s=b[half+i],theta=(-90+offset+5*i)*Math.PI/180;
      eq([s.sweep,s.grab,s.held,s.press[1][1],s.torch],[offset+5*i,true,true,false,!(half==='a'&&i>=6&&i<9)]);
      near(dist(s.hand,[16.4+.16*Math.sin(theta),1.25+.16*Math.cos(theta),.39]),s.id);
      near((s.grasp.travel-5*i)*Math.PI*.16/180,s.id+' travel');
    }
  }
  a(dist(b.a1.beam.dir,b.a3.beam.dir)>.25);
  near(dist(b.a1.beam.dir,b.a4.beam.dir),'return of beam');
  return {rows:q.rows.length,draws,events:q.events.length,largest,
    arcs:[b.await.grasp.travel,b.bwait.grasp.travel],work:b.finish.work,final:b.finish.ink};
}
function stationary(q){
  eq([q.test,q.complete,q.errors,q.network,q.rev,q.tree,q.script,q.bundle,q.kind,q.asset,q.seed],
    ['two grips at rest',true,[],[],rev,tree,script,bundle,'xr',null,1]);
  const b=byId(q),t=q.trial;
  eq([t.hand,t.light,t.control,t.stationary,t.hub,t.radius,t.degrees,t.hz,t.per,t.quarter,t.tier,t.size],
    ['left','right',true,true,[16.4,1.25,.39],.16,120,60,15,.25,'quest',[1280,640]]);
  eq(q.payload['props/valve_wheel.glb'],undefined);
  eq([q.end.seed,q.end.phase,q.end.alarms],[1,'night',[2,261,520]]);
  eq(Object.keys(q.shots),ids);
  // There are three full rule periods per closure on this deliberately
  // coarse, batched display. Do not import the two advances per closure
  // measured with three or five body steps per draw in valve-turn-check.
  const ticksPerClose=3,pairs=job.secs/(t.quarter*ticksPerClose);
  eq(pairs,8);
  const seq=['ready','aligned'];
  for(let k=1;k<=pairs;k++)for(const name of ['contact','tick','hold','settle','released'])seq.push(name+k);
  seq.push('final','relift','checked');
  eq(q.rows.map(s=>s.id),seq);
  let loud=0,fixedAt=-1,draws=0,prev;
  const groups=new Map();
  for(const [i,e] of q.events.entries()){
    eq([e.beforeStep,e.at],[120+15*i,2+i/4]);
    const hit=e.sound.some(o=>o[0]==='fixing');
    if(hit){
      eq([e.held,e.active,e.takes-e.lets],[true,'J4',1]);
      loud++;groups.set(e.takes,(groups.get(e.takes)??0)+1);
    }
    const fixed=loud===24&&fixedAt<0;
    if(fixed)fixedAt=e.at;
    eq([e.sound,e.fixed,e.work,e.fixedAt],[[...(hit?[['fixing',true]]:[]),...(fixed?[['fault fixed',null]]:[])],
      fixed,loud/4,fixedAt]);
  }
  eq([...groups],Array.from({length:pairs},(_,i)=>[i+1,ticksPerClose]));
  eq(loud,24);a(fixedAt>2);
  eq(q.end.story.map(o=>[o.job,o.t]),[['J4',2],['J4',fixedAt]]);
  eq(q.events.at(-1).at,b.checked.t);
  eq(b.aligned.controllers.map(c=>c.length),[7,7]);
  a(b.aligned.controllers.flat().every(Number.isFinite));
  const aim=[b.aligned.hand,b.aligned.lamp];
  a(dist(aim[0],[16.24,1.25,.39])<5e-4&&dist(aim[1],[16.56,1.25,.39])<5e-4);
  for(const s of q.rows){
    const n=s.id;
    if(n!=='ready'){
      eq(s.controllers,b.aligned.controllers,n+' devices');
      eq([s.hand,s.lamp],aim,n+' centres');
      eq(s.sweep,0,n);
      if(n!=='aligned')eq(s.step,prev.step+s.n,n+' skipped simulation step');
    }
    if(prev)a(s.frame>prev.frame&&s.step>prev.step);
    prev=s;
    const e=q.events[s.rule-9],done=s.t>=fixedAt;
    eq([s.rule,s.t,s.work,s.fixedAt],[Math.ceil(s.step/15),e.at,e.work,e.fixedAt],n+' rule');
    eq([s.room,s.awake,s.faults,s.grip,s.torch],['storage',0,1,undefined,true],n);
    a(dist(s.position,[16.4,.9])<1e-6);
    const word=done?'':job.fix+' ('+(job.secs-s.work).toFixed(1)+' s)';
    eq([s.raw,s.screen],[word,word],n+' display');
    eq(s.lines.join(' '),s.ink.join(' '),n+' paint');
    if(!done)a(s.ink.join(' ').endsWith(word),n+' timer');
    else a(!s.ink.join(' ').includes('wheel valve'),n+' stale action');
    const down=/^(contact|tick|hold|settle)/.test(n);
    eq(s.press,[[false,down],[false,down]],n+' switches');
    eq(s.grab,down,n+' primary grip');
    for(const hand of [s.grasp,s.other]){
      eq(hand.held,down&&!done,n+' hand');
      eq(hand.takes-hand.lets,Number(hand.held),n);
      if(n!=='ready'){
        a(hand.far<.0005);
        eq(hand.travel,0,n+' drift');
      }
    }
    a(Math.abs(s.mesh+s.angle)<1e-6,n+' spokes');
    for(const eye of [0,1]){
      eq(s.calls.filter(([k,j])=>k==='wheel'&&j===eye).length,1,n+' draw');
      eq(s.calls.filter(([k,j])=>k==='board'&&j===eye).length,Number(!!s.ink.length),n+' instruction');
      eq([s.bounds[eye].total,s.bounds[eye].inside],[261,261],n+' ring');
      draws++;
    }
  }
  eq(b.aligned.step%t.per,0);
  for(let k=1;k<=pairs;k++){
    const h=b['contact'+k],o=b['released'+k];
    eq([h.grasp.takes,h.other.takes,h.held,o.grasp.lets,o.other.lets,o.held],[k,k,true,k,k,false]);
    const start=b.aligned.step+(k-1)*4*t.per;
    eq([h.step,b['tick'+k].step,b['hold'+k].step,b['settle'+k].step,o.step],
      [start+1,start+t.per,start+2*t.per,start+3*t.per,start+4*t.per]);
    const events=q.events.filter(e=>e.beforeStep>=start&&e.beforeStep<o.step);
    // The first rule reads the prior intent, before the new input. In the
    // last observation the button is up and the previous intent still pays.
    eq(events.map(e=>[e.squeeze,e.held,e.sound.length>0]),
      [[true,false,false],[true,true,true],[true,true,true],[false,true,true]]);
    eq(o.work,k*ticksPerClose*t.quarter);
    a(Math.abs(o.angle-k*120/pairs)<1e-6);
  }
  eq([b.aligned.work,b.aligned.angle,b.final.work,b.final.angle,b.checked.work,b.checked.fixedAt],
    [0,0,6,120,6,fixedAt]);
  eq([b.checked.slab,b.checked.tablet,b.checked.tiles,b.checked.words.jobs],[true,true,9,[]]);
  return {rows:q.rows.length,draws,events:q.events.length,pairs:groups.size,loud,fixedAt,work:b.final.work,
    handTravel:[b.final.grasp.travel,b.final.other.travel],wheel:b.final.angle,positions:aim};
}
const verify=still?stationary:check,summary=verify(r);
const files=['report.json'];
for(const id of ids){
  const s=r.shots[id];eq(s.name,id.replace(/\d/g,n=>'abcdefghij'[n])+'.webp');
  files.push(s.name);
  const bytes=readFileSync(d+s.name);eq(sha(bytes),s.digest);
  const {data,info}=await sharp(bytes).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,s.width,s.height],[1280,640,3,1280,640]);eq(sha(data),s.rgb);
}
eq(readdirSync(d).sort(),files.sort());
for(const [p,h] of Object.entries(r.payload)){
  a(!p.includes('..')&&!p.startsWith('/'));eq(sha(read('public/'+p)),h);
}
const bad=still?[s=>s.contact2.hand[0]+=.01,s=>s.settle4.controllers[1][4]+=.1,s=>s.tick5.lamp[0]-=.02,
  s=>s.released7.other.lets--,s=>s.hold8.press[0][1]=false,s=>s.hold6.mesh+=.2,
  s=>s.released4.ink=[],s=>s.checked.words.jobs.push({code:'J4'}),s=>s.contact1.calls.pop(),
  (_,q)=>q.events.find(e=>e.fixed).fixed=false,(_,q)=>q.events.find(e=>e.sound.length).sound[0][1]=false]:
  [s=>s.a11.hand[1]+=.01,s=>s.b6.press[1][1]=true,s=>s.checked.words.jobs=[],
  s=>s.a7.torch=true,s=>s.release.calls.pop(),s=>s.bwait.work=.25,s=>s.b4.ink=[],
  s=>s.take6.hand[0]+=.01,(_,q)=>q.events[0].work=.25];
for(const fn of bad){
  const copy=structuredClone(r);fn(byId(copy),copy);a.throws(()=>verify(copy),a.AssertionError);
}
console.log(still?'Two grips at rest':'Two-grip control',JSON.stringify({...summary,negatives:bad.length,photos:ids.length,sha:sha(file)}));
