// R432. Read the VR owner's two original Node reports next to two new
// --name runs on the paired game. No imports from xredge or game code.
// node tools/lib/xr-order-replay.mjs before.gz after.gz replay-before.gz replay-after.gz
// A report only retains the last 30 pictures. Don't call a request to take a
// thing a new possession, or infer an unseen throw from the name of a run.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
const files=process.argv.slice(2);
assert.equal(files.length,4);
const nav=JSON.parse(fs.readFileSync(new URL('../../data/nav.json',import.meta.url)));
const index=code=>nav.noise.findIndex(m=>m.code===code&&m.throw);
const earlier='8dc784b911608fa1158e536a39be9a376a500ad0',candidate='2ddb2f6bf10bb2af968bf0cfa40fbda043a8f909';
const original=['06b07db3e37d2aebd713c850812215f1b92a2d7e73dede6bcbe7ee51c0251f21',
  'aa94e4121b37f08a66023d6cb70dd266e7e1103854599811cc3b434b97919aeb'];
const sha=b=>createHash('sha256').update(b).digest('hex');
const key=r=>[r.run,r.code,r.hand].join('|');
const raw=f=>f.endsWith('.gz')?gunzipSync(fs.readFileSync(f)):fs.readFileSync(f);
const sets=list=>list.flatMap(o=>['left','right'].map(hand=>o.code+'|'+hand)).sort();
const places=list=>list.map(x=>x.code+'|'+x.hand).sort();
const things=sets(nav.noise.filter(m=>m.throw)),spots=sets(nav.hides);
assert.equal(things.length,18);assert.equal(spots.length,46);
function load(n){
  const b=raw(files[n]),a=JSON.parse(b),trial=!!(n%2);
  if(n<2){assert.equal(sha(b),original[n]);assert.equal(a.base,candidate);}
  assert.equal(a.xr,trial?a.base:earlier);assert.equal(a.dirty,false);assert.equal(a.paired,n>=2);
  assert.equal(a.replaced.length,trial?0:6);
  assert.deepEqual(places(a.things),things);assert.deepEqual(places(a.edge),spots);assert.deepEqual(a.skipped,[]);
  assert.equal(a.runs.length,2274);assert.equal(new Set(a.runs.map(key)).size,a.runs.length);
  assert(a.runs.every(t=>t.pictures.length>0&&t.pictures.length<=30&&t.cut>=0));
  assert.deepEqual([true,false,null].map(ok=>a.lines.filter(l=>l.ok===ok).length),trial?[81,0,19]:[55,26,19]);
  assert.equal(a.lines[0].ok,null);assert.equal(a.lines[0].text,'the things judged');
  assert(a.lines[0].value.endsWith(n<2?'tells no offer (my line alone)':"tells which thing it would take (the night's half is in this tree)"));
  console.log(n,sha(b),b.length,'B',a.base,a.xr,a.runs.length,'runs',a.runs.reduce((v,r)=>v+r.pictures.length,0),'retained rows');
  return a;
}
// Compare every retained picture (also every summary, cut count and note).
// Only identities, the pairing flag and the first line's description of
// the now-present Night half are allowed to differ between reproductions.
function match(a,b){
  const canon=({base,xr,paired,lines,...rest})=>({...rest,lines:lines.slice(1)});
  assert.deepEqual(canon(a),canon(b));
}
const entered='(a session starts; VR is the source)',left='(the session ends; the keys are the source)';
const quiet=q=>!q.use&&!q.grab&&!q.thrown&&q.speed===null;
const ten=(rows,old,held)=>{
  assert.equal(rows.length,10);
  rows.forEach((p,j)=>{
    assert.equal(p.at,old.at+j+1);assert.equal(p.steps,1);assert.equal(p.hand,true);
    assert.equal(p.phase,'free');assert.equal(p.holding,held);assert(!p.grab&&!p.use&&!p.pulses&&!p.keys);
  });
};
function due(r,trial){
  const t=r.pictures,u=t.findLastIndex(p=>p.tag===entered);
  assert(u>0);
  const k=index(r.code.split(' ')[0]);assert(k>=0);
  const session=t[u],back=t.slice(u+1,u+11);
  const how=r.run.includes('(waits)')?'waits':'owed';
  const closed=r.run.endsWith('back closed'),fresh=r.run.includes('a new night');
  const flat=r.run.includes('5 flat steps'),again=r.run.includes('anew'),other=r.run.includes('another thing');
  assert(back.every(x=>x.tag===(closed?'back, closed':'back, open')));
  const crossed=t.slice(0,u),exit=crossed.findLastIndex(x=>x.tag===left);
  if(!again&&!other){
    assert(exit>0&&t[exit].holding===k&&t[exit].steps===0);
    const end=t[exit-1];
    assert.equal(end.at,t[exit].at);assert.equal(end.holding,k);assert(!end.thrown);
    if(how==='waits'){
      assert(end.tag==='rising: opened, no step'&&!end.steps&&end.fresh.opened&&!end.grab);
      assert.equal(t[exit-2].holding,k);
    }else{
      assert(end.tag==='rising: open, the step'&&end.steps===1&&end.fresh.opened&&end.grab);
      assert.equal(t[exit-2].holding,-1);assert(!t[exit-2].steps&&t[exit-2].fresh.closed);
    }
  }
  if(again||fresh||other){
    const ix=other?index(r.code.split(' then ')[1]):k;
    assert(ix>=0&&(!other||ix!==k));
    if(fresh){
      const reset=t[exit+1];
      assert.equal(reset.tag,'(a new night, seed '+(r.seed+1)+')');
      assert(reset.at===0&&reset.holding===-1);
    }
    const keys=crossed.filter(p=>p.keys),last=keys.at(-1);
    assert(last&&last.at===session.at&&last.holding===session.holding);
    const pick=crossed.findIndex(p=>p.keys&&p.grab&&p.holding===ix);
    if(pick<0){
      // These are NOT evidence for the same-index reacquisition assertion.
      assert(again&&session.holding===-1&&!r.told.again);
      assert(keys.some(p=>p.grab)&&keys.every(p=>p.holding===-1));
      ten(back,session,-1);assert(back.every(quiet));return how+' missed';
    }
    assert(pick>0&&t[pick-1].holding===-1&&t[pick-1].at===t[pick].at-1);
    assert(crossed.slice(pick).every(p=>p.keys&&p.holding===ix&&!p.thrown));
    assert.equal(session.holding,ix);ten(back,session,ix);assert(back.every(quiet));
    assert(other?r.told.other:r.told.again);
    return how+(fresh?' new night':other?' different':' reacquired');
  }
  assert.equal(session.holding,k);assert.equal(session.steps,0);
  const gap=t.slice(exit+1,u);
  assert.equal(gap.length,flat?5:0);assert.equal(session.at,t[exit].at+gap.length);
  gap.forEach((p,j)=>assert(p.keys&&p.steps===1&&p.at===t[exit].at+j+1&&p.holding===k&&!p.grab&&!p.thrown));
  const release=trial&&!closed&&!flat;
  ten(back,session,release?-1:k);
  if(release)assert(back[0].thrown&&back[0].speed===0&&back.slice(1).every(quiet));
  else assert(back.every(quiet));
  if(closed){
    const [up,...then]=t.slice(u+11);
    assert(up.tag==='opened'&&up.thrown&&up.speed===0&&up.holding===-1);
    assert.equal(then.length,3);assert(then.every(p=>quiet(p)&&p.holding===-1));
  }
  return how+(closed?' closed':flat?' flat':' open');
}
function loss(r,trial,open){
  const h=r.pictures,j=h.findIndex(p=>p.tag==='the trigger down, no step'),lost=h[j+1];
  assert(j>=0&&h[j].steps===0&&lost.steps===1&&lost.at===h[j].at+1&&lost.hand===false);
  const on=h.slice(j+1);
  assert(on.some(q=>q.tag==='the place back'&&q.hand));
  assert.equal(lost.use,!open||!trial);
  assert(on.every(q=>q.pulses===0&&!q.thrown&&!q.grab&&q.holding===(r.run.startsWith('spot, full')?index('N3'):-1)));
  if(trial||!open)assert(on.every(q=>q.phase==='free'&&(!open||!q.use)));
  else assert.equal(on.at(-1).phase,'entering');
  return open?'pose open':'pose shut';
}
function exit(r,trial){
  const h=r.pictures,held=h.filter(p=>p.tag==='no place, the trigger still down');
  const up=h.filter(p=>p.tag==='no place, the trigger up'),newPull=h.filter(p=>p.tag==='no place, the trigger pulled anew');
  assert(held.length>0&&up.length===2&&newPull.length>0);
  assert([...held,...up,...newPull].every(p=>p.hand===false));
  assert.equal(held.at(-1).phase,trial?'hidden':'exiting');
  if(trial)assert([...held,...up].every(p=>p.phase==='hidden'&&!p.use));
  assert(newPull[0].use);assert.notEqual(newPull.at(-1).phase,'hidden');
  return 'held then lost';
}
function fast(r,trial){
  const rows=r.pictures.filter(q=>q.steps===1);
  const i=index(r.code),x=rows[0];
  assert(x.at===1&&x.holding===i&&x.grab&&!x.thrown);
  const change=r.run.includes('session change');
  assert.equal(r.pictures.filter(q=>q.tag===left).length,+change);
  assert.equal(rows.filter(q=>q.grab).length,1);
  // 8dc784b9 already cleared what was owed at an actual session change.
  // It is not the earlier, rejected pair used by the first report of 858.
  const when=trial||change?22:2;
  assert.equal(rows[21].tag,'opened');assert.equal(rows.length,25);
  assert.deepEqual(rows.filter(q=>q.thrown).map(q=>[q.at,q.speed]),[[when,0]]);
  rows.forEach((q,j)=>{assert.equal(q.at,j+1);assert.equal(q.holding,q.at<when?i:-1);});
  return change?'fast return':'fast';
}
function check(a,trial){
  const groups=new Map(),open=new Map(a.edge.map(o=>[o.code+'|'+o.hand,o.open]));
  for(const r of a.runs){
    let tag;const what=r.run;
    if(what.startsWith('thing:')&&what.includes('due ('))tag=due(r,trial);
    else if(what.startsWith('thing: 858:'))tag=fast(r,trial);
    else if(what.startsWith('spot, ')&&what.endsWith('outside: a tap between two steps, the place lost at the step'))
      tag=loss(r,trial,open.get(r.code+'|'+r.hand));
    else if(what.startsWith('spot, ')&&what.endsWith('in the spot: the trigger held, then the place lost'))tag=exit(r,trial);
    else if(what.startsWith('spot, ')&&what.includes('in the spot: CONTROL no place,')){
      const k=what.includes('a fresh pull')?'no-pose pull':'no-pose tap';
      const q=r.pictures.filter(p=>p.hand===false);
      assert(q.length>=1&&q[0].use&&q[0].phase==='hidden'&&q.at(-1).phase!=='hidden');
      tag=k;
    }else if(what.startsWith('spot, ')&&what.includes('pressed out of reach between two steps')){
      const j=r.pictures.findIndex(p=>p.tag==='down 60 cm above the grip, no step'),p=r.pictures[j+1];
      assert(j>=0&&r.pictures[j].steps===0&&p.steps===1&&p.hand&&p.at===r.pictures[j].at+1);
      if(trial)assert(r.pictures.slice(j).every(t=>!t.edge?.held&&!t.use&&!t.pulses&&t.phase==='free'));
      else assert(p.edge?.held||p.pulses||p.use);tag='out of reach';
    }else continue;
    if(!groups.has(tag))groups.set(tag,[]);
    groups.get(tag).push(r);
  }
  for(const how of ['owed','waits']){
    for(const which of ['open','closed','flat','new night'])assert.deepEqual(places(groups.get(how+' '+which)),things);
    const took=groups.get(how+' reacquired'),missed=groups.get(how+' missed');
    assert.deepEqual(places([...took,...missed]),things);
    assert.equal(took.length,8);assert.equal(missed.length,10);
    console.log(how,'checked actual reacquisition:',places(took).join(', '),'not counted:',places(missed).join(', '));
  }
  assert.equal(groups.get('owed different').length,2);
  for(const tag of ['fast','fast return'])assert.deepEqual(places(groups.get(tag)),things);
  for(const kind of ['empty','full']){
    const each=tag=>places(groups.get(tag).filter(r=>r.run.startsWith('spot, '+kind+':')));
    const opened=places(a.edge.filter(o=>o.open));
    assert.equal(opened.length,36);
    assert.deepEqual(each('out of reach'),spots);
    assert.deepEqual(each('pose shut'),spots.filter(x=>!opened.includes(x)));
    for(const tag of ['pose open','held then lost','no-pose pull','no-pose tap'])assert.deepEqual(each(tag),opened);
  }
  const tally=Object.fromEntries([...groups].map(([k,v])=>[k,v.length]));
  console.log(trial?'trial':'control',JSON.stringify(tally),Object.values(tally).reduce((a,b)=>a+b),'runs checked from pictures');
  return tally;
}
const b=load(2),a=load(3);
match(load(0),b);match(load(1),a);assert.equal(b.base,a.base);
assert.deepEqual(a.lines.map(l=>l.text),b.lines.map(l=>l.text));
assert.deepEqual(a.lines.filter(l=>l.ok===null),b.lines.filter(l=>l.ok===null));
assert.deepEqual(a.runs.map(key),b.runs.map(key));
assert.deepEqual(check(b,false),check(a,true));
// The reader must reject false successes even with untouched published scores.
function reject(label,fn){
  assert.throws(fn,assert.AssertionError);console.log('Rejected',label);
}
const take=pattern=>structuredClone(a.runs.find(r=>pattern.test(r.run)));
const fall=take(/owed.*no flat step/);fall.pictures.at(-10).speed=.1;
reject('nonzero return velocity',()=>due(fall,true));
const flat=take(/waits.*5 flat steps/);flat.pictures.at(-9).thrown=true;
reject('late release after keyboard steps',()=>due(flat,true));
const next=take(/waits.*a new night/);next.pictures.at(-7).holding=-1;
reject('lost possession on a new night',()=>due(next,true));
const fail=structuredClone(a.runs.find(r=>/owed.*anew/.test(r.run)&&!r.told.again));fail.told.again=true;
reject('counting an unsuccessful grab',()=>due(fail,true));
const double=take(/thing: 858: closed/);double.pictures.find(q=>q.at===3).grab=true;
reject('duplicate pickup',()=>fast(double,true));
const pose=structuredClone(a.runs.find(r=>r.run.startsWith('spot, full: outside: a tap')&&r.code==='H2'));
pose.pictures.find(p=>p.hand===false).use=true;reject('entry with no pose',()=>loss(pose,true,true));
const locked=take(/in the spot: the trigger held/);locked.pictures.at(-1).phase='hidden';
reject('cannot leave deliberately',()=>exit(locked,true));
console.log('Node replay matched both originals, retained rows checked, seven negative controls rejected');
