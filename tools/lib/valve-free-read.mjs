// Read a matched pair from valve-free-live.mjs, independently of the driver.
// node tools/lib/valve-free-read.mjs CHECKOUT LEFT_TAG RIGHT_TAG
// The arguments name the working hand. These are not headset measurements.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync, readdirSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import sharp from 'sharp';

const [directory,l,r,...more]=process.argv.slice(2);
assert(directory&&l&&r&&l!==r&&!more.length);
const root=resolve(directory),eq=assert.deepEqual;
const git=(...args)=>execFileSync('git',['-C',root,...args],{encoding:'utf8'}).trim();
const sha=buf=>createHash('sha256').update(buf).digest('hex');
const load=f=>readFileSync(root+'/'+f),json=f=>JSON.parse(load(f));
const rev=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
const entry=load('dist/index.html').toString().match(/src="\.\/(assets\/index-[-\w]+\.js)"/)[1];
const compiled=sha(load('dist/'+entry)),rules=json('config/rules.json');
const wheel=json('data/props.json').valve_wheel;
const item=json('data/rooms.json').storage.own_things.find(x=>x.code==='J4');
const job=json('data/map.json').jobs.find(x=>x.code==='J4');
eq([job.secs,job.loud,job.x,job.y,item.move.length,wheel.place.length],[6,true,16.4,.9,1,1]);
const {x,y,z}=wheel.place[0],hub=[x,y,z],part=item.move[0];
eq([x,y,z,part.from,part.to,Math.hypot(...part.grip)],[16.4,1.25,.39,120,0,.146]);
eq([part.axis,part.kind,part.body],['z','turn','valve_wheel']);
eq(wheel.sha256,'bce811a02becd9ae8612e33976d5894f2e24478fe3555b77691f25c3485b9908');
eq(sha(load('public/'+wheel.file)),wheel.sha256);
eq(git('status','--porcelain','--','src','public','config','data','tools','index.html'),'');
const dist=(a,b)=>Math.hypot(...a.map((n,i)=>n-b[i]));
const near=(a,b,epsilon,note)=>assert(Number.isFinite(a)&&Math.abs(a-b)<=epsilon,note+': '+a+', expected '+b);
const deg=d=>d*Math.PI/180,fmt=n=>+n.toFixed(7);
const ids=['ready','rest','open11','tablet','a3','a7','a11','release','pause','b6','finish','finished','checked'];
const projection=(p,box)=>{
  const dx=Math.min(p.across[1],box.x1)-Math.max(p.across[0],box.x0);
  const dy=Math.min(p.down[1],box.y1)-Math.max(p.down[0],box.y0);
  return Math.max(0,dx)*Math.max(0,dy);
};

function check(a,hand){
  const light=hand==='left'?'right':'left',mir=hand==='left'?1:-1;
  eq([a.complete,a.network,a.errors,a.rev,a.tree,a.bundle,a.script,a.test,a.kind,a.asset,a.seed],
    [true,[],[],rev,tree,compiled,entry,'free wheel','xr',wheel.sha256,1]);
  eq(a.payload[wheel.file],wheel.sha256);
  const t=a.trial;
  eq([t.hand,t.light,t.hub,t.radius,t.hz,t.per,t.quarter,t.degrees,t.size,t.tier,t.first],
    [hand,light,hub,.146,60,15,.25,120,[1280,640],'quest',2]);
  eq(t.stand.slice(0,3),[job.x,job.y,0]);
  near(t.stand[3],Math.atan2(y-rules.hand.eye,job.y-z)*180/Math.PI,1e-9,'head pitch');
  eq(t.wakes,rules.wakes.map(()=>rules.night+1));
  eq([a.end.seed,a.end.phase,a.end.alarms],[1,'night',[2,261,520]]);
  eq(a.end.story.map(o=>[o.type,o.job]),[['break','J4'],['fixed','J4']]);
  eq(Object.keys(a.shots),ids);
  const by=Object.fromEntries(a.rows.map(s=>[s.id,s]));
  eq(Object.keys(by).length,a.rows.length);
  const steps=['ready','trigger','open','outside','let','lamp','clear','take0','steady','still','rest','open0'];
  for(let k=1;k<12;k++)steps.push('take'+k,'open'+k);
  steps.push('stationary','lift','tablet','lower','clearance','agrip');
  for(const h of ['a','b']){
    for(let k=1;k<=12;k++)steps.push(h+k);
    for(let k=0;by[h+'wait'+k];k++)steps.push(h+'wait'+k);
    if(h==='a')steps.push('release','pause','paused','bgrip');
  }
  steps.push('finish','finished','relift','checked');
  eq(a.rows.map(s=>s.id),steps);
  // Rebuild time paid from the rule-step sounds, not from the on-screen
  // countdown. A fixed event requires a final fixing emission, not 23+silence.
  let paid=0,fixedAt=-1,finish=null,first=null;
  for(const [i,e] of a.events.entries()){
    eq([e.at,e.beforeStep],[2+i/4,(8+i)*15]);
    const fixing=e.sound.filter(o=>o[0]==='fixing');
    if(fixing.length){eq(fixing,[['fixing',true]]);paid+=.25;first??=e;}
    eq(e.work,paid);assert(paid<=6);
    if(paid===6&&fixedAt<0){
      finish=e;fixedAt=e.at;
      eq([e.fixed,e.held,e.squeeze,e.active,e.takes,e.lets],[true,true,true,'J4',14,13]);
    }else eq(e.fixed,false);
    eq(e.fixedAt,fixedAt);
    eq(e.sound,[...fixing,...(e.fixed?[['fault fixed',null]]:[])]);
  }
  eq(paid,6);assert(finish&&first&&finish.at-first.at>=5.75);
  eq(a.end.story.map(o=>o.t),[2,fixedAt]);
  eq(a.events.at(-1).at,by.checked.t);
  let prev=null,work=0,mesh=120,maxGap=0,maxError=0,maxGrip=0,ink=0,over=[0,0],worst=[0,0];
  for(const s of a.rows){
    const n=s.id,done=s.t>=fixedAt;
    if(prev){
      assert(s.step>=prev.step+s.n&&s.frame>prev.frame,n+' clock');
      if(!['trigger','outside','lamp','open','let'].includes(n))eq(s.step-prev.step,s.n,n);
    }
    eq(s.rule,Math.ceil(s.step/15));eq(s.t,(s.rule-1)/4);
    const event=a.events[s.rule-9];eq(s.work,event.work,n);eq(s.fixedAt,event.fixedAt,n);
    eq([s.room,s.faults,s.awake,s.mirrored],['storage',1,0,[mir,mir]],n);
    near(dist(s.position,[job.x,job.y]),0,1e-6,n+' stand');
    const g=s.grip;
    eq([g.body,g.code,g.kind,s.visible],['valve_wheel@J4','J4','turn',true]);
    assert(s.work>=work&&s.mesh<=mesh+1e-6,n+' reverse');
    // The room body turns about +Z, from 120 to 0. XR reports an
    // absolute clockwise pose, not travel from the broken position.
    const travel=s.angle+part.from;
    near(s.mesh,g.value,1e-6,n+' drawn pose');near(s.angle,-s.mesh,1e-6,n+' signed XR pose');
    near(travel,120-s.mesh,1e-6,n+' clockwise travel');
    near(travel,120*g.progress,1e-6,n+' pose fraction');
    assert(g.progress>=0&&g.progress<=1,n+' pose range');
    const a0=deg(g.value-120),[u,v,w]=part.grip;
    const at=[x+u*Math.cos(a0)-v*Math.sin(a0),y+u*Math.sin(a0)+v*Math.cos(a0),z+w];
    const err=dist(g.at,at);maxError=Math.max(maxError,err);near(err,0,1e-6,n+' marker');
    if(s.wanted){
      const delta=dist(s.wanted,s.hand);maxGrip=Math.max(maxGrip,delta);
      near(delta,0,5e-4,n+' controller');
      if(n!=='outside'&&n!=='let'){
        const theta=deg((hand==='left'?-90:90)+s.sweep);
        near(dist(s.wanted,[x+.146*Math.sin(theta),y+.146*Math.cos(theta),z]),0,1e-6,n+' requested rim');
      }
    }
    eq(s.grab,s.press[0][1],n+' grip');eq(s.trigger,s.press[0][0],n+' trigger');
    eq(s.takes-s.lets,Number(s.held),n+' takes/lets');
    if(s.held)assert(s.grab&&s.grasp.far<.0005,n+' not at rim');
    if(s.use)assert(s.held&&s.grab,n+' use without grasp');
    const words=done?'':'Turn the wheel valve shut ('+(6-s.work).toFixed(1)+' s)';
    eq([s.raw,s.screen],[words,words],n);
    eq(s.lines.join(' '),s.ink.join(' '),n+' glyphs');
    if(!done){
      eq(s.focus,'J4',n);assert(s.ink.join(' ').endsWith(words),n+' countdown');ink++;
    }else{
      eq(s.focus,null,n);assert(!s.ink.join(' ').includes('wheel valve'),n+' stale words');
    }
    for(const eye of [0,1]){
      const b=s.bounds[eye];
      eq([b.total,b.inside],[520,520],n+' wheel bounds');
      assert(b.x0>=0&&b.x1<=1&&b.x1>b.x0&&b.y0>=0&&b.y1<=1&&b.y1>b.y0);
      eq(s.calls.filter(([id,j])=>id==='wheel'&&j===eye).length,1,n+' missing eye');
      eq(s.calls.filter(([id,j])=>id==='board'&&j===eye).length,Number(!!s.ink.length),n+' board draw');
      if(s.ink.length){
        assert(s.board[eye].whole,n+' text outside eye '+eye);
        const area=projection(s.board[eye],b);
        if(area>0)over[eye]++;
        worst[eye]=Math.max(worst[eye],area);
      }
    }
    maxGap=Math.max(maxGap,s.step-(prev?.step??s.step));prev=s;work=s.work;mesh=s.mesh;
  }
  for(const key of ['ready','trigger','open','outside','let','lamp','clear']){
    // Exact broken pose on the grip and in XR. For the rendered object
    // compare like with like: rotation.z has made a trip through radians.
    const s=by[key];
    eq([s.takes,s.work,s.held,s.use,s.grip.value,s.angle,s.mesh],
      [0,0,false,false,part.from,-part.from,deg(part.from)*180/Math.PI],key);
  }
  assert(by.trigger.trigger&&by.outside.grab&&by.lamp.press[1][1]);
  const still=by.rest.work;
  assert(still>=0&&still<=.5);
  for(let k=0;k<12;k++){
    const h=by['take'+k],o=by['open'+k];
    eq([h.held,h.takes,o.held,o.lets],[true,k+1,false,k+1]);
    eq(o.hand,by.rest.hand);eq(h.hand,by.rest.hand);
    eq(o.work,still);if(k)eq(h.work,still);
  }
  for(const s of [by.stationary,by.tablet,by.clearance])eq([s.held,s.work,s.takes,s.lets],[false,still,12,12]);
  eq([by.tablet.tablet,by.tablet.slab,by.tablet.tiles,by.tablet.words.camera],[true,true,9,1]);
  eq(by.tablet.words.jobs.map(j=>[j.code,j.words]),[['J4','Burst pipe (Storage)']]);
  eq([by.checked.tablet,by.checked.slab,by.checked.tiles,by.checked.words.jobs],[true,true,9,[]]);
  eq([by.clearance.tablet,by.clearance.slab],[false,false]);
  for(const s of [by.release,by.pause,by.paused]){
    eq([s.work,s.held,s.takes,s.lets,s.use,s.grab],[3,false,13,13,false,false],s.id);
  }
  eq(by.paused.step-by.release.step,120);eq(by.paused.mesh,by.pause.mesh);
  eq([by.bgrip.work,by.bgrip.held,by.bgrip.takes,by.bgrip.lets],[3,true,14,13]);
  for(const [h,offset] of [['a',0],['b',60]])for(let i=1;i<=12;i++){
    const s=by[h+i];
    eq([s.sweep,s.grab,s.press[1][1],s.torch],[offset+5*i,true,false,!(h==='a'&&i>=6&&i<9)],h+i);
    if(s.fixedAt<0)eq([s.held,s.takes,s.lets],[true,h==='a'?13:14,h==='a'?12:13],h+i);
  }
  const beam=s=>s.beam.dir;
  assert(dist(beam(by.a1),beam(by.a3))>.25,'beam did not leave hub');
  near(dist(beam(by.a1),beam(by.a4)),0,1e-5,'beam not restored');
  eq([by.a6.press[1][0],by.a7.press[1][0],by.a9.press[1][0],by.a10.press[1][0]],[true,false,true,false]);
  const drop=a.rows.find(s=>s.lets===14);
  assert(drop&&drop.step>finish.beforeStep&&drop.grab&&drop.fixedAt===fixedAt);
  for(const s of [by.finish,by.finished,by.checked]){
    eq([s.held,s.work,s.takes,s.lets,s.mesh,s.fixedAt],[false,6,14,14,0,fixedAt]);
  }
  return {hand,rows:a.rows.length,events:a.events.length,first:first.at,still,takes:by.finished.takes,
    loud:paid*4,fixedAt,atFix:finish.beforeStep,dropBy:drop.step,hold:by.paused.t-by.release.t,
    pauseAngle:fmt(by.paused.mesh),maxError,maxGrip,maxGap,ink,over,worst:worst.map(fmt)};
}

async function evaluate(tag,hand){
  assert(/^[a-zA-Z0-9-]+$/.test(tag));
  const dir='out/work/tablet-warning-'+tag+'/',raw=readFileSync(dir+'report.json'),a=JSON.parse(raw);
  const report=check(a,hand);
  const files=['report.json'];
  for(const id of ids){
    const s=a.shots[id];
    eq(s.name,id.replace(/\d/g,n=>'abcdefghij'[n])+'.webp');
    files.push(s.name);
    const img=readFileSync(dir+s.name);eq(sha(img),s.digest,id);
    const {data,info}=await sharp(img).removeAlpha().toColourspace('srgb').raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels,s.width,s.height],[1280,640,3,1280,640]);eq(sha(data),s.rgb,id);
    let left=0,right=0,stereo=0;
    for(let j=0;j<640;j++)for(let i=j*3840;i<j*3840+1920;i++){
      if(data[i])left++;if(data[i+1920])right++;if(data[i]!==data[i+1920])stereo++;
    }
    assert(left&&right&&stereo,id+' empty or identical eyes');
  }
  eq(files.sort(),readdirSync(dir).sort());
  for(const [path,hash] of Object.entries(a.payload)){
    assert(!path.includes('..')&&!path.startsWith('/'));eq(sha(load('public/'+path)),hash);
  }
  // A convincing final still must not excuse a broken transition or a
  // dropped eye earlier. Corrupt fresh copies, never saved observations.
  const bad=[
    (s,x)=>x.events.find(e=>e.fixed).held=false,
    (s,x)=>x.events.find(e=>e.sound.length).sound=[],
    s=>s.release.work+=.25,s=>s.open9.work+=.25,s=>s.a3.beam=s.a1.beam,
    s=>s.a7.torch=true,s=>s.a6.hand[0]+=.03,s=>s.a3.ink=[],
    s=>s.tablet.calls=s.tablet.calls.filter(([k,e])=>k!=='wheel'||e!==1),
    s=>s.a11.bounds[0].inside--,s=>s.checked.words.jobs=s.tablet.words.jobs,
    s=>s.b6.mesh+=2,s=>s.finish.held=true,
    s=>s.ready.angle+=120,s=>s.a7.grip.progress+=.01,s=>s.ready.mesh-=1e-10,
  ];
  for(const change of bad){
    const copy=structuredClone(a),s=Object.fromEntries(copy.rows.map(o=>[o.id,o]));change(s,copy);
    assert.throws(()=>check(copy,hand),assert.AssertionError);
  }
  console.log('Readback',JSON.stringify({...report,photos:ids.length,negatives:bad.length,sha:sha(raw)}));
  return a;
}
const A=await evaluate(l,'left'),B=await evaluate(r,'right');
eq([A.rev,A.tree,A.bundle,A.iwer],[B.rev,B.tree,B.bundle,B.iwer]);
assert.notEqual(A.shots.a11.rgb,B.shots.a11.rgb);
console.log('Both working hands checked',rev,compiled);
console.log('Bounds only for overlap. No claim of enemy visibility, a chase, a fresh approach, or physical hardware.');
