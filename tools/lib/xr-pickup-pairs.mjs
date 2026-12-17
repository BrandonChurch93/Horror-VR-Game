// Paired browser evidence, R413. Usage: node tools/lib/xr-pickup-pairs.mjs
// out/work/xr-pickup-282{p,n,q,o1,s,r}. Read the game observations, not
// the harness's checks, failure list, conclusions or terminal output.
// Optionally append out/work/xr-pickup-282{w2,w3} to verify four controls.
// A match means the recorded changes are real. Some are deliberately bad.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {BODY_DT} from '../../src/core/time.js';
import {XR} from '../../src/xr/numbers.js';

const dirs=process.argv.slice(2,8),controls=process.argv.slice(8);
assert.equal(dirs.length,6,'give the before and after of drop, run, loss, in that order');
assert(controls.length===0||controls.length===2,'open return and three squeeze controls go together');
const read=p=>JSON.parse(readFileSync(p));
const {player,hand}=read('config/rules.json'),nav=read('data/nav.json'),props=read('data/props.json');
const eye=read('config/measure.json').probe.eye;
const things=['N3','N7'].map(code=>{
  const i=nav.noise.findIndex(o=>o.code===code),{x,y:z}=nav.noise[i];
  const {box}=Object.values(props).find(b=>b.copies&&b.place.some(m=>m.code===code));
  return {i,code,x,z,height:box[1][1]-box[0][1]};
});
const [jar,tin]=things;
assert.deepEqual([jar.i,tin.i],[2,6]);
const base=['04c2732204fb30b30603344ec98d0e173a8a7615','9048fc189d1a9f5b77da6712cba778f410a26488',
  '072fd3653ec8356efd59833fbf634408fd0d24c330439c0b468af0278d509b22'];
const combined=['6a037aabef11871ea5a539827eaef15d0c7fef80','a54876a42c32fb8689313579f80d0d90d491a5a1',
  '845a6893cab476fde317d05ef6fd2f4dce0dc72e3318a64f51a55df98402c61a'];
const within=(x,y)=>assert(Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<1e-6,String(x)+' != '+y);
const same=(a,b)=>{assert.equal(a.length,b.length);a.forEach((x,i)=>within(x,b[i]));};
const flat=(u,v)=>Math.hypot(u[0]-v[0],u.at(-1)-v.at(-1));
const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const sha=b=>createHash('sha256').update(b).digest('hex');
const expected={
  drop:{held:29,released:30,fall:35},
  run:{offered:92,result:93},
  loss:{held:29,away:46,back:47,released:48,fall:53}
};
const runs=dirs.map(d=>read(join(d,'report.json')));
const images=new Map();
for(const [i,dir] of dirs.entries()){
  const files=readdirSync(dir).sort();
  assert(files.includes('report.json'));
  for(const file of files.filter(f=>f!=='report.json')){
    assert.match(file,/^(drop|run|loss)-[a-z]+\.png$/);
    const b=readFileSync(join(dir,file));
    assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
    assert.equal(b.subarray(12,16).toString(),'IHDR');
    assert.deepEqual([b.readUInt32BE(16),b.readUInt32BE(20)],[1280,640]);
    assert.equal(b.subarray(-8,-4).toString(),'IEND');
    images.set(i+'/'+file,sha(b));
  }
}
assert.equal(images.size,21);
function parse(d,i){
  const name=['drop','run','loss'][i>>1],joined=i%2===1;
  const crossing=name==='run',left=name!=='loss',first=crossing?tin:jar;
  assert(d.complete&&!d.incomplete&&d.rows.length===1);
  const r=d.rows[0];
  assert.deepEqual([d.rev,d.tree,r.served],joined?combined:base);
  assert.deepEqual([d.cases,d.mode,d.seed,d.joined,d.iwer,d.view,d.head],
    [[name],'photos',1,joined,'2.9.2',{width:1280,height:640},eye]);
  assert.deepEqual([d.hand,d.light],left?['left','right']:['right','left']);
  assert.deepEqual([d.bottle,d.tins],things);
  assert.deepEqual([d.gravity,d.dt],[hand.gravity,BODY_DT]);
  assert.deepEqual([r.name,r.crossing,r.files,r.errors,r.network,r.complete],[name,crossing,114,[],[],true]);
  const steps=crossing?[22,23,24,34,44,54,55,90,92,93,98,...joined?[100,101]:[]]:
    left?[22,23,29,30,35,67]:[22,23,29,30,46,47,48,53,85];
  assert.deepEqual(r.log.map(s=>s.step),steps);
  const at={};let last=0;
  for(const s of r.log){
    const n=s.step,absent=!left&&[30,46].includes(n);
    at[n]=s;
    assert.deepEqual([s.asks,s.body,s.delta,s.presenting,s.phase,s.views,s.source,s.cut,s.light,s.gloves],
      [n,n,n-last,true,'night',2,'VR sticks and hands',0,d.light,'on']);
    assert(s.eyesApart>0&&n>last);
    assert.deepEqual([s.handCount,s.seen,s.grip===null,s.command.hand===null],
      [absent?1:2,!absent,absent,absent]);
    assert(!s.command.use&&!s.command.tablet);
    if(!absent)assert(s.grip.length===3&&s.grip.every(Number.isFinite));
    const taking=n===23||crossing&&(n===93||n===101);
    assert.equal(s.command.grab,taking);
    assert.equal(Object.hasOwn(s.command,'want'),taking&&joined);
    if(joined&&taking)assert.equal(s.command.want,n===23?first.i:n===93?jar.i:tin.i);
    for(const [k,t] of things.entries()){
      const m=s.objects[k];assert.deepEqual([m.code,m.i],[t.code,t.i]);
      assert(m.at.length===3&&m.at.every(Number.isFinite));
      // The older client exposes positions and breakage, not tall or air.
      // Never infer an idle object from an absent diagnostic.
      assert.equal(Object.hasOwn(m,'air'),joined);
      assert.equal(Object.hasOwn(m,'height'),joined);
      if(joined){within(m.height,t.height);assert.equal(typeof m.air,'boolean');}
    }
    if(s.holding<0)assert(s.holding===-1&&!s.drawn);
    else{
      const t=things.find(t=>s.holding===t.i);
      assert.equal(s.drawn.carries,t.code);
      if(!absent){
        same(s.top,s.grip);
        same(s.drawn.at,[s.grip[0],s.grip[1]-t.height/2,s.grip[2]]);
      }
    }
    last=n;
  }
  assert.deepEqual([at[22].holding,at[22].closed,at[22].canTake,at[23].holding,at[23].closed],[-1,false,true,first.i,true]);
  const shots={...expected[name]};
  if(joined&&crossing)shots.fresh=101;
  assert.deepEqual(Object.keys(r.photos).sort(),Object.keys(shots).sort());
  for(const [key,n] of Object.entries(shots)){
    const file=name+'-'+key+'.png',h=images.get(i+'/'+file);assert(at[n]&&h);
    assert.deepEqual(r.photos[key],{file,width:1280,height:640,step:n,sha:h});
  }
  return {d,r,at,joined};
}
function match(a,b,first){
  // Same actual hand and camera samples, fixed steps and stick input.
  // A missing controller has no physical grip level to compare.
  for(const s of a.r.log){
    const t=b.at[s.step];
    for(const key of ['label','delta','grip','handCount','place','yaw','pace','rig','eyesApart','seen'])
      assert.deepEqual(s[key],t[key],key+' '+s.label);
    if(s.seen)assert.equal(s.closed,t.closed);
    for(const key of ['hand','move','turn','pace','flashlight','beam','grab'])
      assert.deepEqual(s.command[key],t.command[key],key+' '+s.label);
  }
  for(const key of Object.keys(a.r.photos))
    assert.equal(a.r.photos[key].sha===b.r.photos[key].sha,key===first,key);
}
function fall({at,joined,r},n,k,lastTracked=n-1){
  const t=things[k],before=at[lastTracked],released=at[n],foot=before.drawn.at[1]-t.height/2;
  assert.equal(before.holding,t.i);assert.equal(released.holding,-1);
  assert(!released.closed&&before.closed&&released.command.throw.speed===0);
  same(before.grip,released.grip);same(before.grip,released.thrown.from);
  within(foot,before.grip[1]-t.height);
  const plane=joined?foot:before.grip[1];
  if(joined){
    same(released.command.held,[before.grip[0],foot,before.grip[2]]);
    same(released.command.held,released.thrown.foot);
  }
  for(const step of [n,...k===0?[n+5]:[]]){
    const m=at[step].objects[k],ticks=step-n+1;
    assert.equal(m.air,joined?true:undefined);assert.equal(m.broken,false);
    within(flat(m.at,before.grip),0);
    within(m.at[1],plane-hand.gravity*BODY_DT**2*ticks*(ticks+1)/2);
  }
  assert.deepEqual(r.log.filter(s=>s.command.throw).map(s=>s.step),[n]);
  if(k===0){
    const m=r.log.at(-1).objects[0];
    assert(m.broken&&m.at[1]===0);assert.equal(m.air,joined?false:undefined);
  }
  return {foot,after:released.objects[k].at[1],jump:released.objects[k].at[1]-foot};
}
function crossing(x){
  const {at,d,joined}=x;
  fall(x,55,1);
  const a=at[92],b=at[93],held=at[98];
  const [bottles,tins]=a.objects.map(o=>o.at);
  same(a.place,d.stand);same(bottles,[jar.x,0,jar.z]);same(tins,[d.where[0],0,d.where[1]]);
  assert(a.objects.every(o=>!o.broken&&o.air===(joined?false:undefined))&&a.canTake&&a.holding===-1&&!a.closed);
  assert.match(a.prompt,/pick up bottles/);
  assert(flat(a.grip,bottles)<XR.hand.reach&&flat(a.grip,tins)>XR.hand.reach);
  assert(flat(a.place,bottles)<flat(a.place,tins)&&flat(b.place,tins)<flat(b.place,bottles));
  assert(b.closed&&held.closed&&!held.command.grab);
  assert.deepEqual(b.command.move,[-1,0]);assert.equal(b.pace,'run');
  within(flat(a.place,b.place),player.run*BODY_DT);
  assert.deepEqual([b.holding,held.holding],joined?[-1,-1]:[tin.i,tin.i]);
  if(joined){
    assert.equal(a.offer,jar.i);assert.equal(b.offer,tin.i);
    assert(!at[100].closed&&at[100].canTake&&at[100].holding===-1);
    assert.match(at[100].prompt,/pick up tins|paint tins/i);
    assert(at[101].closed&&at[101].holding===tin.i);
  }else assert.match(b.prompt,/throw tins/);
}
function test(data){
  const [before,after,oldRun,newRun,oldLoss,newLoss]=data.map(parse);
  match(before,after,'held');match(oldRun,newRun,'offered');match(oldLoss,newLoss,'held');
  const drop=[before,after].map(x=>fall(x,30,0));
  crossing(oldRun);crossing(newRun);
  const a=oldLoss.at,b=newLoss.at;
  assert.deepEqual(oldLoss.r.log.filter(s=>s.command.throw).map(s=>s.step),[30]);
  assert.equal(a[30].command.throw.speed,0);
  for(const n of [30,46,47]){
    assert.equal(a[n].holding,-1);assert.equal(b[n].holding,jar.i);assert(!b[n].command.throw);
  }
  assert(b[47].closed&&a[47].closed);same(b[47].grip,b[29].grip);
  same(b[47].drawn.at,b[29].drawn.at);same(b[30].drawn.at,b[46].drawn.at);
  assert.equal(newLoss.r.photos.back.sha,newLoss.r.photos.held.sha);
  const drift=dist(b[46].drawn.at,b[29].drawn.at);
  assert.equal((drift*100).toFixed(1),'45.2');
  const back=fall(newLoss,48,0);within(back.jump,drop[1].jump);
  return {drop,old:oldRun.at[93].holding,trial:newRun.at[93].holding,fresh:newRun.at[101].holding,drift};
}
const results=test(runs);
const mutations=[
  d=>d[0].rows[0].log[3].objects[0].air=false,
  d=>delete d[1].rows[0].log[3].objects[0].air,
  d=>d[0].rows[0].log[3].objects[0].at[1]+=.01,
  d=>d[1].rows[0].log[3].command.held[1]+=.25,
  d=>d[2].rows[0].log[8].prompt='pick up tins',
  d=>d[3].rows[0].log[9].command.want=6,
  d=>d[3].rows[0].log[10].command.grab=true,
  d=>d[3].rows[0].log[9].place[0]+=.002,
  d=>d[4].rows[0].photos.back.sha=d[4].rows[0].photos.held.sha,
  d=>d[5].rows[0].log[4].drawn.at[1]-=.35,
  d=>d[5].rows[0].log[3].seen=true,
  d=>d[5].rows[0].log[5].command.grab=true,
  d=>d[1].rows[0].served=d[0].rows[0].served,
  d=>d[2].complete=false
];
for(const change of mutations){
  const bad=structuredClone(runs);change(bad);assert.throws(()=>test(bad));
}
console.log('R413 BROWSER DATA VERIFIED: 3 pairs,',images.size,'pictures,',mutations.length,'mutations rejected.');
console.log(JSON.stringify(results));

function verifyControls([back,cross]){
  // Hold the hand, scene, inputs and item identities to the photographed
  // histories. Only the later traces also report ruleStep and nearFocus.
  function sameSamples(a,b){
    for(const key of Object.keys(a))assert.deepEqual(b[key],a[key],key+' at '+a.label);
  }
  for(const [d,original,names] of [[back,runs[5],['back-open']],[cross,runs[3],['still','queued','walk']]]){
    for(const key of ['tree','rev','dt','gravity','seed','iwer','hand','light','head','joined','bottle','tins'])
      assert.deepEqual(d[key],original[key],key);
    assert(d.complete&&!d.incomplete);
    assert.deepEqual([d.mode,d.view,d.cases,d.rows.map(r=>r.name)],['trace',{width:640,height:320},names,names]);
    for(const r of d.rows){
      assert.deepEqual([r.served,r.files,r.network,r.errors,r.complete,r.photos],[combined[2],114,[],[],true,{}]);
      const prefix=original.rows[0].log.slice(0,d===back?5:9);
      prefix.forEach((q,i)=>sameSamples(q,r.log[i]));
      let step=0;
      for(const q of r.log){
        step+=q.delta;
        assert.deepEqual([q.step,q.asks,q.body,q.views,q.presenting,q.source,q.phase,q.cut,q.light],
          [step,step,step,2,true,'VR sticks and hands','night',0,d.light]);
        assert(q.eyesApart>0&&q.bodyPhase==='free'&&!q.trigger&&!q.gettingIn);
        assert.equal(q.command===null,q.delta===0);
        if(q.command)assert(!q.command.use&&!q.command.tablet);
      }
    }
  }
  const [r]=back.rows,at=Object.fromEntries(r.log.map(q=>[q.step,q]));
  assert.deepEqual(r.log.map(q=>q.step),[22,23,29,30,46,47,52,84]);
  assert.deepEqual(r.log.filter(q=>q.command.grab).map(q=>q.step),[23]);
  for(const n of [47,52,84]){
    const q=at[n];
    assert(q.seen&&q.handCount===2&&!q.closed&&q.holding===-1&&!q.drawn);
    same(q.grip,at[29].grip);
  }
  // Compare the first open return to the last tracked hand at 29, not
  // the fallback position the jar was shown at while the hand was absent.
  const drop=fall({at,r,joined:true},47,0,29);
  within(drop.jump,results.drop[1].jump);
  const original=runs[3].rows[0].log;
  for(const row of cross.rows){
    const queued=row.name==='queued',moving=row.name!=='still';
    assert.deepEqual(row.log.map(q=>q.step),[22,23,24,34,44,54,55,90,92,...queued?[92,93,98,100,101]:[93,98]]);
    const offer=row.log[8];
    if(queued){
      const pre=row.log[9];
      assert(pre.label==='pre-close'&&pre.delta===0&&pre.closed&&pre.holding===-1&&pre.offer===jar.i);
      same(pre.grip,offer.grip);same(pre.place,offer.place);
      original.slice(9).forEach((q,j)=>sameSamples(q,row.log[10+j]));
      continue;
    }
    const [take,wait]=row.log.slice(9);
    same(take.grip,offer.grip);
    assert.deepEqual(take.command.move,moving?[-1,0]:[0,0]);
    assert.equal(take.pace,moving?'walk':'still');
    within(flat(take.place,offer.place),moving?player.walk*BODY_DT:0);
    assert(flat(take.place,offer.objects[0].at)<flat(take.place,offer.objects[1].at));
    assert(take.command.grab&&take.command.want===jar.i&&!wait.command.grab);
    for(const q of [take,wait]){
      assert(q.seen&&q.handCount===2&&q.closed&&!q.command.throw&&q.holding===jar.i);
      assert.equal(q.drawn.carries,jar.code);assert.match(q.prompt,/throw bottles/);
    }
  }
}
if(controls.length){
  const data=controls.map(dir=>read(join(dir,'report.json')));
  verifyControls(data);
  const damage=[
    d=>d[0].rows[0].log[5].objects[0].at[1]+=.01,
    d=>d[0].rows[0].log[4].holding=-1,
    d=>d[0].rows[0].log[5].command.throw.speed=1,
    d=>d[1].rows[0].log[9].command.want=tin.i,
    d=>d[1].rows[1].log[9].closed=false,
    d=>d[1].rows[1].log.at(-1).holding=-1,
    d=>d[1].rows[2].log[9].place[0]+=.1
  ];
  for(const change of damage){
    const bad=structuredClone(data);change(bad);assert.throws(()=>verifyControls(bad));
  }
  console.log('R413 CONTROLS VERIFIED: open return, still grip, queued run and walk;',damage.length,'mutations rejected.');
}
