// QA: check an immutable set of R405 receipts, not the game or the helper formulas.
// node tools/lib/repair-report-check.mjs <commit containing the 14 reports>
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';

const ref=process.argv[2];
assert(/^[a-f0-9]{7,40}$/.test(ref));
const load=name=>JSON.parse(execFileSync('git',['show',ref+':'+name+'.json']));
const map=load('data/map'), rooms=load('data/rooms'), dt=load('config/rules').dt;
assert.equal(dt,1/4);
const eps=0.00000051; // receipt prints six decimal places, not used on game data
const near=(x,y)=>assert(Math.abs(x-y)<eps,x+' differs from '+y);
const same=(a,b)=>{assert.equal(a.length,b.length);a.forEach((x,i)=>near(x,b[i]));};
const clip=x=>Math.max(0,Math.min(1,x));
const nm=(p,code)=>p.body+'@'+code;
const returns=p=>p.back??(p.kind==='slide');
function intervals(code,synthetic){
  const job=map.jobs.find(j=>j.code===code),s=job.secs;
  const m=rooms[job.room].own_things.find(o=>o.code===code).move;
  const weights=synthetic??m.map(p=>p.share??1), total=weights.reduce((a,b)=>a+b);
  let used=0;
  return m.map((p,i)=>{
    const lo=used/total,hi=(used+=weights[i])/total;
    const a=lo*s,b=i===m.length-1?s-dt:hi*s;
    return {p,name:nm(p,code),lo,hi,s,a,b,
      old:t=>clip((t/(s-dt)-lo)/(hi-lo)),
      now:t=>b>a?clip((t-a)/(b-a)):0};
  });
}
function checkParts(src,expected){
  assert.equal(src.length,expected.length);
  src.forEach((v,i)=>{
    const {p,name,lo,hi}=expected[i];
    assert.equal(v.name??v.body,name);
    assert.deepEqual([v.kind,v.back,v.from,v.to],[p.kind,returns(p),p.from,p.to]);
    near(v.lo,lo);near(v.hi,hi);
  });
}
const idle=(parts,work,version)=>parts.map(x=>returns(x.p)?0:x[version](work));
const pass=r=>r.checks.filter(c=>c.ok===true).length;
let reports=0,paused=0,continuous=0;
for(const [file,count,synthetic] of [['J3',15],['J7',13],['J8',13],['J7-made-11-1',9,[11,1]],['J7-made-23-1',8,[23,1]],['J7-on-build-fe4589d8',9]]){
  const code=file.split('-')[0],negative=file.endsWith('fe4589d8');
  const r=load('out/handoff-'+file),parts=intervals(code,synthetic);
  const {s}=parts[0],boundary=parts[1].a,version=negative?'old':'now';
  const {settled,keys,counted,fixedAt}=r.led;
  assert.equal(r.fault,code);assert.equal(r.rulesStep,dt);
  assert.equal(r.line.secondsOfTheFix,s);assert.equal(parts.length,2);
  assert.equal(r.line.roomsOwn,!synthetic);assert.equal(r.line.pagesOwnRecord,!synthetic);
  checkParts(r.line.parts,parts);same(r.sum.a,parts.map(x=>x.a));same(r.sum.b,parts.map(x=>x.b));
  near(r.sum.widthOfTheLastPartsWay,s-dt-boundary);
  assert.equal(counted.length,s/dt);assert.equal(keys.length,2*(settled.length+1));
  const earned=[];
  let w=0;
  for(let i=0;i<keys.length;i+=2){
    const down=keys[i],up=keys[i+1];
    assert.equal(down.type,'keydown');assert.equal(up.type,'keyup');assert.equal(down.worked,w);
    if(i){assert.equal(down.step-keys[i-1].step,4);assert.equal(down.t-keys[i-1].t,4*dt);}
    for(let k=1;k<=up.step-down.step;k++)earned.push({step:down.step+k,t:down.t+k*dt,worked:w+=dt});
    assert.equal(w,up.worked);assert.equal(up.t,earned.at(-1).t);
    if(i/2<settled.length)assert.equal(settled[i/2].worked,w);
  }
  assert.deepEqual(counted,earned);assert.equal(w,s);assert.equal(fixedAt,keys.at(-1).t);
  assert.equal(fixedAt-keys[0].t,s+settled.length*4*dt);
  for(const x of settled){
    const before=idle(parts,x.worked,'old'), now=idle(parts,x.worked,'now');
    assert.equal(x.worked,x.asked);assert.equal(x.theFourQuarters.length,4);
    same(x.beforeR405,before);same(x.want,now);same(x.got,negative?before:now);
    for(const row of x.theFourQuarters){same(row,x.got);paused++;}
    assert.equal(x.handoff,boundary===x.worked);
    if(x.handoff){assert.equal(x.atTheHeldStepItself[1],0);assert.equal(x.laterPartsStill,!negative);}
  }
  const marker=settled.find(x=>x.handoff);
  assert.equal(!!marker,Number.isInteger(boundary/dt));
  const last=r.checks.find(x=>x.theLastBefore);
  assert.equal(last.theLastBefore.worked,s-dt);
  same(last.theLastBefore.k,idle(parts,last.theLastBefore.pictureWork,version));
  same(last.theFirstPictureFixed,parts.map(x=>returns(x.p)?0:1));
  if(synthetic)assert.equal(last.theLastBefore.k[1],0);
  if(!synthetic&&!negative){
    assert.equal(settled.length,3);
    const u=r.notLed;assert.equal(u.handoffs.length,1);
    const d=u.handoffs[0], check=r.checks.find(q=>q.theFirstCountSeen);
    assert.equal(d.handoffAt,boundary);assert(d.picturesInTheQuarterBefore>0&&d.picturesInTheQuarterAfter>0);
    assert.equal(d.mostOfTheNextPartBefore,0);same(d.theNextPartBeforeIt,[0]);
    assert.equal(u.fixedAt,check.keyDownAt.t+s);assert.equal(check.countedStepsSeenInPictures,s/dt);
    for(const j of [r.led.judged,u.judged]){
      assert.equal(j.held,j.pictures);assert(j.firstBodyStep&&j.lastBodyStep);
      for(const name of ['notPlaced','clockOff','noAlpha','stayOff','nonFinite','gripOff','turnOff','backEarly','backOver','backLate','wentBack'])assert.equal(j[name],0,name);
    }
    continuous+=u.judged.pictures;
  }else assert(!r.notLed);
  assert.equal(r.pass,!negative);assert.equal(r.checks.length,count);assert.equal(pass(r),negative?4:count);
  const delta=parts[1].p.to-parts[1].p.from;
  console.log(file,pass(r)+'/'+count,'seconds',s,'split',boundary,'steps',counted.length,'idle stops',settled.length,
    'old early degrees if on tick',marker?parts[1].old(boundary)*delta:null,'observed',marker?marker.got[1]*delta:null,negative?'expected failure':'');
  reports++;
}
for(const code of ['J1','J2','J3','J6','J7','J8','J10','J12']){
  const r=load('out/parts-r405-'+code),p=intervals(code);
  assert.equal(r.fault,code);assert.equal(r.line.roomsOwn,true);assert.equal(r.line.pagesOwnRecord,true);
  checkParts(r.line.line.move,p);
  const half=r.checks.find(q=>q.grips&&q.aLittleLater),fixed=r.checks.find(q=>q.fixed&&q.grips);
  assert.equal(half.workedOfTheFix,.5);
  const work=half.workedOfTheFix*p[0].s,actual=idle(p,work,'now'),old=idle(p,work,'old');
  same(half.grips.map(x=>x.progress),actual);same(half.aLittleLater,actual);
  same(half.sum.map(x=>x.progress),actual);
  if(p.length>1)same(half.beforeR405.map(x=>x.progress),old);else same(actual,old);
  same(fixed.grips.map(x=>x.progress),p.map(x=>returns(x.p)?0:1));
  assert.deepEqual(r.checks.at(-1).errors,[]);assert.equal(r.checks.length,17);assert.equal(pass(r),17);assert(r.pass);
  console.log(code,'parts',pass(r)+'/17',p.map(x=>x.name),'half',actual);reports++;
}
assert.equal(reports,14);
console.log('R405 VERIFIED',reports,'records;',paused,'paused intervals; continuous receipts report',continuous,'pictures. No XR evidence here.');
