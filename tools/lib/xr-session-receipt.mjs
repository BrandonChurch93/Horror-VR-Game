// Independent read of the VR 220 action recordings (not an execution of the
// helper's code). Reconstruct the answers from pictures, not r.told or l.value.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';

const dir=process.argv[2];
assert(dir,'pass the folder with the two xrenter JSON gzip files');
const nav=JSON.parse(fs.readFileSync('data/nav.json'));
const codes={thing:nav.noise.filter(o=>o.throw).map(o=>o.code),edge:nav.hides.map(o=>o.code),piece:['J2','J4','J7']};
assert.deepEqual(Object.values(codes).map(s=>s.length),[9,23,3]);
const hands=['left','right'],times=['cold','again, open','again, closed'];
const old='closed (old)',old0=old+', no step',nc='no controller',again='closed (new), no step';
const repeat=(x,n)=>Array(n).fill(x),open='open',closed='closed',op0='open, no step';
const first=['closed at the first picture','no controller for 5 pictures, then there closed',
  'no controller for 5 pictures (its level open), then there closed','open at the first picture, then closed',
  'no controller for 5 pictures, then there open, then closed','closed, one open picture, closed',
  'closed and opened before the first step','closed, opened, closed again before the first step',
  'opened and closed before the first step'];
const schedule=[
  [...repeat(old,17),open,open,closed],
  ...[nc,nc+', its level open'].map(k=>[...repeat(k,5),...repeat('there, '+old,17),open,open,closed]),
  [open,closed],[...repeat(nc,5),'there, open',closed],[old,old,old,open,closed],
  [old0,op0,'open, step',open,open],
  ...[[old0],[]].map(a=>[...a,op0,again,'closed, step',...repeat(closed,17)])
];
const carried=['the new pad closed, then opened','the new pad closed for one picture, then opened',
  'the new pad open, then closed, then opened','no controller, then there closed, then opened',
  'no controller, then there open, then closed, then opened','swung in THIS session, then opened'];
const holdSeq=[repeat(closed,17),[closed],[...repeat(open,17),closed,closed],
  [...repeat(nc,5),...repeat('there, closed',17)],[...repeat(nc,5),...repeat('there, open',17),closed,closed],
  [closed,closed,...repeat('closed, swinging',4)]];
const edgeControl='edge: again, a thing carried, the trigger',pieceControl='piece: one session, an ordinary close';
const misc=['closed at the first picture, the menu up for 5 pictures (not read), read again closed',
  'open at the first picture, hands changed over to a pad that is closed',
  'closed at the first picture, hands changed over to a pad that is closed'];
const prefix=n=>[...repeat('before: open',n?3:0),...repeat('before: closed in the air',n===2?3:0)];
const id=(name,code,hand)=>[name,code,hand].join('|');
const plan=new Map();
function add(name,targets,seq,from,kind,at){
  for(const code of targets)for(const hand of hands){
    const key=id(name,code,hand);assert(!plan.has(key));
    plan.set(key,{name,code,hand,seq,from,kind,at});
  }
}
for(const [t,targets] of Object.entries(codes))for(const [n,when] of times.entries()){
  const pre=prefix(n);
  for(const [k,what] of first.entries())add([t,when,what].join(': '),targets,[...pre,...schedule[k]],pre.length,t,k);
  if(t==='piece')add('wheel: '+when+': the other hand closed on the rim',['J4'],
    [...pre,...repeat('the other hand closed on the rim (old)',17)],pre.length,'wheel');
}
for(const [k,what] of carried.entries()){
  const pre=['before: open','before: open','before: closed',...repeat('before: closed, swinging',k===5?0:4)];
  add('held: '+what,codes.thing,[...pre,...holdSeq[k],...(k===5?['open, swinging']:repeat(open,3))],pre.length,'held',k);
}
add(edgeControl,codes.edge,['before: by the thing, open','before: by the thing, open','before: by the thing, closed',
  ...repeat('before: closed on the thing',3),...repeat('closed on the thing',3),...repeat('the trigger down',3)],6,'trigger');
add(pieceControl,codes.piece,[open,open,open,closed],0,'normal');
for(const [k,what] of misc.entries())add('told: '+what,codes.thing,[...prefix(1),...(k===0?
  [old,old,...repeat('menu',5),...repeat('read again, closed',17)]:
  [...repeat((k===1?open:old)+', the other pad closed',2),'changed over, closed',closed,closed])],3,'extra',k);
assert.equal(plan.size,2110);
const meta=[
  ['before-be5bfd53','be5bfd53a54cea70712ec65d07a15cc4da545ca3','3de649a40d47fe34abf29f28cdff6fe3e368af6a53ae3cded37d3db5408149e5'],
  ['after-4c260d1e','4c260d1ebfa9ee24834cb19a3a30d9c37a54795b','7206f67234146eded24aa26867d85e8c3fff1d89235eb82f6edf35cd86a57f02']
];
const recordings=meta.map(([name,xr])=>{
  const bytes=gunzipSync(fs.readFileSync(path.join(dir,'xrenter-'+name+'.json.gz')));
  const d=JSON.parse(bytes);
  assert(!d.dirty&&d.xr===xr&&d.base===meta[1][1]&&!d.skipped.length);
  return {d,hash:createHash('sha256').update(bytes).digest('hex')};
});
const index=code=>nav.noise.findIndex(o=>o.code===code);
const common=p=>!p.grab&&!p.thrown&&p.holding===-1;
const still=(p,t)=>common(p)&&(t==='thing'||(!p.use&&
  (t==='edge'?!p.edge?.held&&p.pulses===0&&p.phase==='free':
    p.piece?.broken&&!p.piece.held&&!p.piece.takes&&p.piece.prog<=1e-9)));
const take=(p,t,code)=>p.steps===1&&(t==='thing'?p.grab&&!p.thrown&&p.holding===index(code):
  common(p)&&(t==='edge'?p.edge?.held:p.piece?.held&&p.piece.takes===1));
const outputs=p=>[p.steps,p.grab,p.thrown,p.use,p.holding,p.phase,p.pulses,p.speed,p.fresh.closed,
  p.edge&&[p.edge.held,p.edge.spent,p.edge.d],
  p.piece&&[p.piece.held,p.piece.takes,p.piece.lets,p.piece.heldR,p.piece.takesR,p.piece.prog]];
function audit(d,after){
  const lines=new Map(),rows=new Map(),s={pictures:0,continuous:0,carried:0,swung:0,trigger:0,normal:0,
    old:{thing:0,edge:0,piece:0},allOld:0,later:0,arm:0,orderDrops:0,orderKeeps:0,doorMiss:0,doorHit:0,
    wheel:0,swap:0,menu:0};
  function line(key,ok){lines.set(key,!!ok&&(lines.get(key)??true));}
  assert.equal(d.runs.length,plan.size);
  assert.equal(d.lines.length,108);
  for(const r of d.runs){
    const key=id(r.run,r.code,r.hand),test=plan.get(key);
    assert(test&&!rows.has(key),'unexpected or duplicate '+key);
    const {kind:t,seq,from,code,at:k}=test,all=r.pictures,p=all.slice(from);
    assert.equal(all.length,seq.length,key);
    for(const [n,a] of all.entries()){
      assert.equal(a.tag,seq[n],key);assert.equal(a.steps,seq[n].endsWith('no step')?0:1,key);
      assert(['grab','use','thrown'].every(f=>typeof a[f]==='boolean')&&Number.isInteger(a.holding),key);
      assert(a.thrown?Number.isFinite(a.speed):a.speed===null,key);
    }
    rows.set(key,all);s.pictures+=all.length;
    if(t==='held'){
      assert(all.slice(0,2).every(common)&&take(all[2],'thing',code),key);
      const end=from+holdSeq[k].length,rel=all[end];
      const correct=all.slice(3,end).every(q=>q.holding===index(code)&&!q.thrown&&!q.grab)&&
        rel.thrown&&!rel.grab&&rel.holding===-1&&all.slice(end+1).every(common);
      if(k===5){line('swing',correct&&rel.speed>0);if(correct&&rel.speed>0)s.swung++;}
      else{line('carry',correct);line('still',rel.speed===0);if(correct&&rel.speed===0)s.carried++;}
      continue;
    }
    if(t==='trigger'){
      const ok=take(all[2],'thing','N3')&&all.slice(3).every(q=>q.holding===index('N3')&&!q.thrown&&!q.grab)&&
        p.slice(0,3).every(q=>!q.edge?.held&&!q.pulses)&&p[3].edge?.held;
      line('full',ok);if(ok)s.trigger++;continue;
    }
    // A "closed in the air" prefix belongs to the previous session. Verify
    // that it never produced an action before testing the new session.
    assert(all.slice(0,from).every(q=>common(q)&&!q.pulses&&!q.use&&!q.edge?.held&&!q.piece?.held),key);
    if(t==='normal'){
      const ok=p.slice(0,-1).every(q=>still(q,'piece'))&&take(p.at(-1),'piece',code);
      line('normal',ok);if(ok)s.normal++;continue;
    }
    if(t==='extra'){if(k===1&&p[2].grab)s.swap++;if(k===0&&p.some(q=>q.grab))s.menu++;continue;}
    if(t==='wheel'){if(p[0].piece?.heldR&&p[0].piece.takesR===1)s.wheel++;continue;}
    const lineKey=t+' '+from+' ';
    if(k>=7){
      const start=k===7?3:2,now=p[start],next=p[start+1];
      assert(p.slice(0,start).every(q=>still(q,t)),key);
      if(t==='thing'){
        assert(take(now,t,code),key);
        if(k===7){
          assert(next.thrown&&next.speed===0&&next.holding===-1&&p.slice(start+2).every(common),key);
          s.orderDrops++;
        }else{
          assert(p.slice(start+1).every(q=>!q.thrown&&!q.grab&&q.holding===index(code)),key);
          s.orderKeeps++;
        }
      }else if(t==='edge'){
        if(from===6){assert(p.every(q=>still(q,t)),key);s.doorMiss++;}
        else{assert(take(now,t,code),key);s.doorHit++;}
      }else assert(take(now,t,code),key);
      continue;
    }
    if(k===6){
      const quiet=p.every(q=>still(q,t));line(lineKey+k,quiet);
      if(!quiet)assert(t==='thing'&&take(p[2],t,code)&&p[3].thrown,key);
      if(after)assert(quiet,key);
      continue;
    }
    const quiet=p.slice(0,-1).every(q=>still(q,t)),picked=take(p.at(-1),t,code);
    const ctl=k===3||k===4;line(lineKey+(ctl?'control':k),quiet&&picked);
    if(ctl){assert(quiet&&picked,key);s.continuous++;}
    else{
      s.allOld++;
      const oldFrames=p.filter(q=>q.tag.includes('(old)'));
      if(oldFrames.some(q=>!still(q,t)))s.old[t]++;
      if(quiet&&picked)s.later++;
      if(after){
        assert(oldFrames.every(q=>!q.armed&&!q.fresh.take)&&p.at(-1).fresh.take&&quiet&&picked,key);
        s.arm++;
      }
    }
  }
  const printed=d.lines.filter(l=>l.ok!==null),counts=a=>[a.filter(Boolean).length,a.filter(x=>x===false).length];
  assert.equal(lines.size,59);assert.equal(printed.length,59);
  s.score=counts([...lines.values()]);
  assert.deepEqual(s.score,counts(printed.map(l=>l.ok)));
  assert.deepEqual(s.score,after?[59,0]:[22,37]);
  assert.deepEqual([s.pictures,s.continuous,s.carried,s.swung,s.trigger,s.normal,s.wheel,s.swap],
    [37014,420,90,18,46,6,6,18]);
  return {s,rows};
}
const [a,b]=recordings.map(({d},j)=>audit(d,!!j));
const changed={};let different=0;
for(const [key,before] of a.rows){
  const after=b.rows.get(key),test=plan.get(key),name=test.kind;
  if(JSON.stringify(before.map(outputs))===JSON.stringify(after.map(outputs)))continue;
  const sample=test.seq.slice(test.from).find(t=>!t.startsWith(nc));
  assert(sample.includes('(old)'),key);
  different++;changed[name]=(changed[name]??0)+1;
}
assert.equal(different,838);
// Corrupt evidence without changing the alleged verdicts, confirm a rejection.
const target=recordings[1].d;
const mutations=[
  r=>r.runs.pop(),r=>r.runs[1]=r.runs[0],r=>r.runs[0].hand='other',
  r=>r.runs[0].pictures[0].steps=0,r=>r.runs[0].pictures[0].grab=true,
  r=>r.runs[0].pictures.at(-1).holding=index('N7'),
  r=>r.runs.find(x=>x.run.startsWith('held:')).pictures.at(-3).speed=1,
  r=>r.runs.find(x=>x.run===edgeControl).pictures.at(-3).edge.held=false,
  r=>r.runs.find(x=>x.run.endsWith(first[7])).pictures[4].thrown=false,
  r=>r.runs.find(x=>x.run==='edge: again, closed: '+first[8]).pictures[2].pulses=1,
  r=>r.runs.find(x=>x.run==='edge: again, closed: '+first[8]).pictures[8].pulses=1,
  r=>r.lines.find(l=>l.ok===true).ok=false
];
for(const [n,f] of mutations.entries()){
  const d=structuredClone(target);f(d);
  assert.throws(()=>audit(d,true),assert.AssertionError,'mutation '+n+' was not rejected');
}
for(const [n,r] of recordings.entries())assert.equal(r.hash,meta[n][2]);
console.log(JSON.stringify({before:a.s,after:b.s,groups:new Set([...plan.values()].map(q=>q.name)).size,
  same:plan.size-different,different,changed,rejected:mutations.length},null,2));
console.log('RECEIPTS VERIFIED; not a gameplay pass. Early drop and missed pull present in BOTH recordings.');
