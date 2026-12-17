// R433. Read the compiled game traces independently. Never use the harness's
// verdict, early-entry flag, or failure list to establish what happened.
// node tools/lib/xr-loss-pairs.mjs out/work [photos]
// See FLOWS.md for the two checkouts and case order. A step is a body step.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {BODY_DT,BODY_PER_RULE} from '../../src/core/time.js';
import {XR} from '../../src/xr/numbers.js';

const [root,subset]=process.argv.slice(2);
assert(root&&(!subset||subset==='photos'));
const file=(s,f='report.json')=>join(root,'xr-pickup-'+s,f);
const sha=b=>createHash('sha256').update(b).digest('hex');
const json=f=>JSON.parse(read(f));
const nav=json('data/nav.json'),jar=nav.noise.findIndex(m=>m.code==='N3');
const eye=json('config/rules.json').hand.eye;
const {x,y,ex,ey,code}=nav.hides.find(m=>m.code==='H16');
const pull=json('data/rooms.json').hall.own_things.find(m=>m.code===code).grip;
const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const same=(a,b)=>assert(a.length===b.length&&dist(a,b)<1e-5,JSON.stringify([a,b]));
assert.equal(jar,2);assert.equal(y,ey);
const versions=[
  ['6a037aabef11871ea5a539827eaef15d0c7fef80','a54876a42c32fb8689313579f80d0d90d491a5a1',
    'assets/index-CREE0vPV.js','845a6893cab476fde317d05ef6fd2f4dce0dc72e3318a64f51a55df98402c61a'],
  ['ba5b8e36f2952a1fd421936e95e88cb7eb32655a','b5bbc23d882ef81f6530041f5d759dc711776231',
    'assets/index-CPqMbpnr.js','54f15acae700720d0ff92eea608a70458dfa73aa64c99de0fd2781e56b02ab57']
];
const all={
  h:['away'],i:['away'],j:['distant'],k:['distant'],
  l:['distant','quiet','stay','fresh'],m:['away','return-down'],
  n:['through','far-through'],o:['through','far-through'],
  p:['drop','run'],q:['loss','back-open']
};
const ids=Object.keys(all).slice(0,subset?4:10);
const histories=Object.fromEntries(ids.map(id=>[id,json(file('283'+id))]));
const pictures=new Map();
for(const id of ids){
  const tag='283'+id,names=readdirSync(join(root,'xr-pickup-'+tag)).sort();
  const wanted=['report.json'];
  if('hijk'.includes(id)){
    for(const label of 'ik'.includes(id)?['before','first','waited']:['before','first','waited','inside']){
      const f='trigger-'+all[id][0]+'-'+label+'.png';
      const b=read(file(tag,f));
      assert.equal(b.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
      assert.equal(b.subarray(12,16).toString(),'IHDR');assert.equal(b.subarray(-8,-4).toString(),'IEND');
      assert.deepEqual([b.readUInt32BE(16),b.readUInt32BE(20)],[1280,640]);
      wanted.push(f);pictures.set(id+label,{file:f,width:1280,height:640,
        step:({before:27,first:28,waited:151,inside:253})[label],sha:sha(b)});
    }
  }
  assert.deepEqual(names,wanted.sort());
}
const comparisons={drop:['n','e50688061c264a0dfc99d9e6601debb80b071b717fd9a8fc1a4faf0b4fae0d7a'],
  run:['o1','b55a63ac343f964b736c444a13cb54b63e4a5cac2bfe58d1d957315c8a6517a1'],
  loss:['r','b7a131f5e3662bf943a5fb48863ba32addf30e8041e070182a2ae539d0a17c09'],
  'back-open':['w2','a7d24e918c1b7d69df91237f31ce00a71ed0731b213b16ca4f337e3f2bf5363b']};
const baselines={};
if(!subset)for(const [k,[id,hash]] of Object.entries(comparisons)){
  const b=read(file('282'+id));assert.equal(sha(b),hash);
  const d=JSON.parse(b),[r]=d.rows;
  assert(d.complete&&r.complete&&r.name===k&&d.rows.length===1);
  assert.deepEqual([d.rev,d.tree,d.script,r.served],versions[0]);
  baselines[k]=r.log;
}
function head(d,id){
  const door=id<'p',fresh=!'ik'.includes(id),photos=id<'l',right='jkmq'.includes(id);
  const names=all[id].map(s=>(door?'trigger-':'')+s);
  assert(d.complete&&!d.incomplete&&d.joined);
  assert.deepEqual([d.hand,d.light,d.cases,d.rows.map(r=>r.name),d.seed,d.iwer,d.dt],
    [right?'right':'left',right?'left':'right',names,names,door?8:1,'2.9.2',BODY_DT]);
  assert.deepEqual([d.mode,d.afterLoss,d.dwell,d.resetSteps,d.view.width,d.view.height],
    [photos?'photos':'trace',fresh,photos?100:0,id==='o'?2:1,photos?1280:640,photos?640:320]);
  for(const r of d.rows){
    assert.deepEqual([d.rev,d.tree,d.script,r.served],versions[Number(fresh)]);
    assert.deepEqual([r.complete,r.files,r.errors,r.network],[true,114,[],[]]);
    const snaps={};
    for(const key of ['before','first','waited','inside']){
      const p=pictures.get(id+key);if(!p)continue;
      snaps[key]=p;
      assert.equal(r.log.find(s=>s.step===p.step).cut,0);
    }
    assert.deepEqual(r.photos,snaps);
    let n=0;
    for(const s of r.log){
      n+=s.delta;
      assert.deepEqual([s.step,s.asks,s.body,s.ruleStep,s.views,s.presenting,s.phase,s.source,s.light,s.gloves],
        [n,n,n,Math.ceil(n/BODY_PER_RULE),2,true,'night','VR sticks and hands',d.light,'on']);
      assert(s.eyesApart>0&&s.cut>=0&&s.cut<=1);
      const dev=s.device;
      assert(dev.position.length===3&&dev.position.every(Number.isFinite));
      assert.equal(dev.side,d.hand);
      assert.deepEqual([s.handCount,s.seen,s.grip===null],dev.connected?[2,true,false]:[1,false,true]);
      if(!dev.connected){
        // False is IWER's inactive pad reading, NOT evidence of a human release.
        assert.deepEqual([dev.trigger,dev.squeeze,s.command.hand,s.trigger],[false,false,null,false]);
      }
    }
  }
}
// Body-local offsets from the recorded centre of the drawn prop. The
// fallback in body.js is always on the left, even with the hands exchanged.
// This is an observation of the trial, NOT a target for future hand poses.
function lostPosition(t,loss,wide) {
  const a=t.between,b=t['first interval'],c=t.interval;
  const centre=s=>{
    const m=s.objects.find(o=>o.i===jar);
    assert(m?.code==='N3'&&!m.air&&!m.broken);
    const [x,y,z]=m.at;
    same(s.drawn.at,[x,y+m.height/2,z]);
    return s.drawn.at;
  };
  const from=centre(a),to=centre(b),later=centre(c);
  same(from,centre(t['press away']));
  same(to,later);
  if(!loss){same(to,from);return;}
  // The old near test has already begun entering by step 32. Measure at
  // step 28 only, when the body is still at its starting point in both.
  same(a.place,b.place);
  assert.deepEqual([b.top,b.command.hand,b.command.held],[null,null,null]);
  const yaw=b.yaw*Math.PI/180,co=Math.cos(yaw),si=Math.sin(yaw);
  const dx=to[0]-b.place[0],dz=to[2]-b.place[1];
  same([dx*co-dz*si,-dx*si-dz*co,to[1]-eye],[-.25,.40,-.30]);
  assert.equal(Math.round(1000*dist(from,to)),wide?972:736);
}
function door(id,kind,r){
  const loss=!kind.endsWith('through'),wide=['distant','far-through','return-down'].includes(kind);
  const old='ik'.includes(id),long=id<'l',miss=id==='n',two=id==='o';
  const initial=!['quiet','return-down'].includes(kind),back=!['quiet','fresh'].includes(kind);
  const pos=[ex-.15,1.22,ey-(wide?.55:.30)],last=long?151:51;
  const action=old?null:last+(two?3:2),end=(action??last)+100;
  const pulse=id==='i'||miss?null:id==='k'?33:action;
  const expected=[
    ['ready',22],['take',23],['diorama',26],['press away',27],['between',27],
    ['first interval',28],['interval',32],['handle',33],['wait',51],
    ...long?[['hold',111],['kept down',151]]:[],
    ...old?[]:[['released trigger',last+1],...two?[['still released',last+2]]:[],['fresh trigger',action]],
    ['inside',end-40],['rest',end]
  ];
  assert.deepEqual([r.door.code,r.door.pos,r.door.pull],[code,[ex,ey],pull]);same(r.door.far,pos);
  assert.deepEqual(r.log.map(p=>[p.label,p.step]),expected);
  const t=Object.fromEntries(r.log.map(p=>[p.label,p]));
  assert(t.ready.canTake&&t.take.command.want===jar);
  lostPosition(t,loss,wide);
  for(const s of r.log){
    const n=s.step,gone=loss&&(n===28||n===32);
    const down=n>=27&&n<33?initial&&!gone:n>=33&&n<=last?back:n===action;
    const sensed=down&&!(loss&&!old&&n>=33&&n<=last);
    assert.deepEqual([s.device.connected,s.device.trigger,s.device.squeeze,s.trigger,s.closed,s.holding],
      [!gone,down,n>=23&&!gone,sensed,n>=23,n<23?-1:jar],id+': '+s.label);
    assert.equal(s.thrown,null);
    if(n>=23){
      assert.equal(s.drawn.carries,'N3');
      assert.deepEqual(s.objects.filter(m=>m.drawn==='in the hand').map(m=>m.code),['N3']);
    }
    if(s.label==='between')assert.deepEqual([s.delta,s.command],[0,null]);
    else{
      assert(s.delta>0);
      assert.deepEqual([s.command.move,s.command.grab,s.command.throw],[[0,0],n===23,false]);
      if(!old)assert.equal(s.command.use,n===pulse);
      else if(n<=33)assert.equal(s.command.use,n===33||id==='i'&&n===28);
    }
    if(n>=26&&n<=27){
      same(s.grip,pos);same(s.place,[ex,ey]);same(s.edge.handle,pull);
      assert(s.edge.open&&s.edge.code===code&&!s.edge.held&&!s.near&&dist(pos,pull)>XR.way.grip);
      // This approach is parallel to x. Measure to the entry line, not to the pull.
      assert(s.grip[0]>x&&s.grip[0]<ex);
      assert.equal(Math.abs(s.grip[2]-ey)<=XR.hand.reach,!wide);
      if(wide)assert.equal(s.nearFocus,null);
      else assert(s.nearFocus.kind==='hide'&&Math.abs(s.nearFocus.far-.30)<1e-5);
    }
    if(n===28||n===32){
      assert.deepEqual(s.device.position,t.between.device.position);
      if(!gone)same(s.grip,pos);
    }
    if(n===33)same(s.grip,kind==='stay'?pos:pull);
    if(n>=33&&n<=last){
      assert.deepEqual(s.device.position,t.handle.device.position);
      if(!old){same(s.grip,kind==='stay'?pos:pull);assert.equal(s.near,kind!=='stay');}
    }
    const fired=pulse!==null&&n>=pulse;
    assert.equal(s.pulses,Number(fired));
    assert.deepEqual(s.last,fired?{code,mode:'in',kind:'take',open:true,step:pulse-1}:null);
    if(!old&&n<=action){
      assert.deepEqual([s.bodyPhase,s.hidden,s.gettingIn,s.cut],['free',null,false,0]);
      if(n>=26)same(s.place,[ex,ey]);
      if(n>last){same(s.grip,pull);assert(s.near);}
      assert.equal(!!s.edge?.held,fired);
    }
  }
  const first=t['first interval'],waiting=old?'entering':'free';
  assert.equal(first.bodyPhase,'free');
  assert.equal(t.interval.bodyPhase,id==='i'?'entering':'free');
  assert.equal(t.interval.gettingIn,id==='i');
  assert.deepEqual([t.wait.bodyPhase,t.wait.gettingIn],[waiting,old]);
  if(long)assert.deepEqual([t['kept down'].bodyPhase,t['kept down'].hidden],[old?'hidden':'free',old?code:null]);
  if(!old&&!miss)assert(t.inside.gettingIn&&t.inside.bodyPhase==='entering');
  if(miss)assert(r.log.every(p=>p.hidden===null&&!p.gettingIn&&p.bodyPhase==='free'));
  assert.deepEqual([t.rest.bodyPhase,t.rest.hidden,t.rest.gettingIn],[miss?'free':'hidden',miss?null:code,false]);
  same(t.rest.place,miss?[ex,ey]:[x,y]);
  return [kind,r.log.find(p=>p.command?.use)?.step??null,pulse,t.rest.hidden];
}
function pickup(r){
  // Every field of the old observations must still be present and equal.
  // The new observations also include the raw device; earlier ones did not.
  const prior=baselines[r.name];
  assert.equal(prior.length,r.log.length);
  for(const [i,old] of prior.entries()){
    const p=r.log[i];
    for(const [k,v] of Object.entries(old))assert.deepEqual(p[k],v,r.name+' '+i+' '+k);
    assert(!p.device.trigger&&!p.trigger&&!p.pulses&&!p.command.use);
    if(p.device.connected)assert.equal(p.device.squeeze,p.closed);
  }
  return prior.length;
}
function verify(histories){
  const timings=[];let matched=0;
  for(const id of ids){
    const d=histories[id];head(d,id);
    for(const [j,r] of d.rows.entries()){
      if(id<'p')timings.push([id,...door(id,all[id][j],r)]);
      else matched+=pickup(r);
    }
  }
  for(const [a,b,n] of [['h','i',5],['j','k',7]]){
    const [now,then]=[a,b].map(k=>histories[k].rows[0]);
    assert.deepEqual(now.log.slice(0,n),then.log.slice(0,n));
    if(n===5){
      const aligned=structuredClone(then.log[5]);aligned.command.use=false;
      assert.deepEqual(now.log[5],aligned);
    }
    for(const label of ['before','first'])assert.equal(now.photos[label].sha,then.photos[label].sha);
    assert.notEqual(now.photos.waited.sha,then.photos.waited.sha);
    assert.equal(now.photos.inside.sha,then.photos.waited.sha);
  }
  if(!subset)for(let j=0;j<2;j++){
    assert.deepEqual(histories.n.rows[j].log.slice(0,10),histories.o.rows[j].log.slice(0,10));
  }
  return {timings,matched};
}
const result=verify(histories);
const corrupt=[
  a=>a.h.rows[0].log[4].delta=1,a=>a.h.rows[0].log[5].device.connected=true,
  a=>a.h.rows[0].log[6].holding=-1,a=>a.h.rows[0].log[7].device.trigger=false,
  a=>a.h.rows[0].log[7].trigger=true,a=>a.i.rows[0].log[5].command.use=false,
  a=>a.i.rows[0].log[10].hidden=null,a=>a.j.rows[0].log[3].grip[2]+=.25,
  a=>a.j.rows[0].log[7].device.position[1]+=.01,a=>a.j.rows[0].log[9].gettingIn=true,
  a=>a.j.rows[0].log[12].command.use=false,a=>a.j.rows[0].log.at(-1).hidden=null,
  a=>a.k.rows[0].log[7].pulses=0,a=>a.k.rows[0].photos.waited.sha='',
  a=>a.j.rows[0].log[5].yaw+=180,
  a=>a.h.rows[0].log[6].drawn.at[1]+=.10,
];
if(!subset)corrupt.push(
  a=>a.l.rows[1].log[3].device.trigger=true,a=>a.l.rows[2].log[7].grip=[...pull],
  a=>a.m.rows[1].log[7].trigger=true,a=>a.n.rows[0].log.at(-1).hidden=code,
  a=>a.o.rows[1].log.splice(10,1),a=>a.p.rows[0].log[3].objects[0].at[1]+=.01,
  a=>a.p.rows[1].log[9].holding=6,a=>a.q.rows[0].log[5].command.throw={speed:0},
  a=>a.q.rows[1].log[5].command.throw.speed=1
);
for(const change of corrupt){
  const bad=structuredClone(histories);change(bad);assert.throws(()=>verify(bad),assert.AssertionError);
}
console.log('R433 BROWSER VERIFIED:',result.timings.length,'door histories,',pictures.size,'pictures,',
  result.matched,'matched pickup samples,',corrupt.length,'mutations rejected.');
console.log('Case, path, first sampled use, pulse, final hiding spot:',JSON.stringify(result.timings));
console.log('N3 at step 28: left 25 cm, forward 40 cm for either hand. Centre moved 73.6 cm (near), 97.2 cm (far).');
