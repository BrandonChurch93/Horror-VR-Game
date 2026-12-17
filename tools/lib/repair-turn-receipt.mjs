// R410 / R417, lead check of the six archived VR 218 receipts. No XR, game
// execution or rendering. The controller paths are synthetic, not hardware.
// node tools/lib/repair-turn-receipt.mjs DIRECTORY [--controls]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {BODY_HZ,BODY_PER_RULE as period,RULES_DT} from '../../src/core/time.js';

const [dir,flag,...rest]=process.argv.slice(2);
assert(dir && (!flag || flag==='--controls') && !rest.length);
const receipt=readFileSync(new URL('../../kit/mail/vr-builder-218-r417-pair.md',import.meta.url),'utf8');
const pair='558b5f4050d86bc6528a716bf9aad8f5e5bb9d2e';
const before='9a91a7b072d8d8df99abed2d358e09cf3c473dcf';
const trial='341b6152b7a93d22a9d62ea5bf1a49b90ddccf6d';
const files=['pose','count','glide','alone','nobody-pose','nobody-count'];
const starts=[0,1,4,7,11,14], rates=[1,3,4,5,.5];
const hands=['still','retake','ahead','pace','slow','follow','turnback'];
const parts={J12:'tap_handle',J4:null,J3:'climate_dial',J7:'case_key',J8:'window_latch'};
const seed={J12:0,J4:0,J3:3,J7:1.5,J8:2};
const modules=['body','fix','hands','input','numbers','way'].map(f=>'src/xr/'+f+'.js');
const key=r=>[r.code,r.hand,r.origin,r.per].join('/');
const add=(a,f)=>a.reduce((s,r)=>s+f(r),0);
const ones=s=>s.replaceAll('0','').length;
const span=ns=>[Math.min(...ns),Math.max(...ns)];
const original={};
for (const name of files){
  const filename='xrwork-'+name+'.json';
  const row=receipt.split('\n').filter(s=>s.startsWith('| '+filename+' '));
  assert.equal(row.length,1,filename);
  const [,,,bytes,hash]=['',...row[0].split('|').map(s=>s.trim())];
  const buffer=gunzipSync(readFileSync(join(dir,filename+'.gz')),{maxOutputLength:3e6});
  assert.equal(buffer.length,Number(bytes.replaceAll(',','')),filename);
  assert.equal(createHash('sha256').update(buffer).digest('hex'),hash,filename);
  original[name]=JSON.parse(buffer);
}

// Reconstruct the rules' input from each recorded body step, not from the
// summary's counts, the pictured pose, or the hand's eventual destination.
// A rules step on the squeeze itself precedes the squeeze. On the next
// boundary read the preceding body step. Stop awarding when fixed.
function inspect(r,mode) {
  const id=mode+':'+key(r), without=mode.startsWith('nobody-');
  assert.equal(r.G%period,r.origin,id);
  const model=without?null:parts[r.code];
  assert.equal(r.real,!!model,id);
  assert.equal(r.body,model?model+'@'+r.code:null,id);
  assert.equal(r.kind,r.code==='J4'?'wheel':'knob',id);
  assert.deepEqual(r.others,[],id);
  assert(Number.isSafeInteger(r.steps)&&r.steps>0,id);
  for(const s of [r.use,r.held,r.focus]){
    assert.equal(s.length,r.steps,id);assert.match(s,/^[01]+$/,id);
  }
  assert.equal(r.fixed===null,r.rest.fixedAt<0,id);
  const until=r.fixed??r.steps;
  assert(until>0&&until<=r.steps,id);
  if (r.fixed!==null)assert.equal((r.fixed+r.origin)%period,0,id);
  assert.equal(r.focus.slice(0,until),'1'.repeat(until),id);
  assert.equal(r.lost,0,id);
  const edges=[],off=[],miss=[];
  let paid='',drops=0;
  for(let i=0;i<r.steps;i++){
    if(i>0&&(i+r.origin)%period===0){
      const active=i<=until && r.use[i-1]==='1' && r.focus[i-1]==='1';
      paid+=active?'1':'0';
      if(!active && r.fixed!==null && i<r.fixed)miss.push(i);
    }
    const held=r.held[i]==='1',was=r.held[i-1]==='1';
    if(held!==was)edges.push([i,(r.origin+i)%period,held?'take':'let',i>=until]);
    if(i<until&&held&&r.use[i]==='0'){
      off.push(i);
      if(was&&r.use[i-1]==='1')drops++;
    }
  }
  assert.equal(paid,r.awarded,id+' previous step vs awards');
  assert.equal(ones(paid),r.counts,id);
  assert.equal(seed[r.code]+ones(paid)*RULES_DT,r.rest.prog,id);
  assert.equal(r.missed,r.fixed===null?null:miss.length,id);
  assert.equal(off.length,r.offHeld,id);
  assert.equal(drops,r.cycles,id);
  assert.deepEqual(edges,r.events.map(e=>[e.n,e.sub,e.what,e.fixed]),id);
  assert.equal(edges.length,2*r.takes,id);assert.equal(r.takes,r.lets,id);
  assert.equal(r.events[0].n,0,id);
  if(r.fixed!==null){
    const end=(paid.lastIndexOf('1')+1)*period-r.origin;
    assert.equal(end,r.fixed,id);
  }
  if(mode.endsWith('pose'))assert.equal(r.reads,null,id);
  else if(mode==='alone')assert.equal(r.reads,0,id);
  else assert(Number.isInteger(r.reads)&&r.reads>0&&r.reads<=r.steps,id);
  if(model&&mode!=='alone'){
    assert.notEqual(r.rest.settles,null,id);
    assert(Math.abs(r.rest.posed-r.rest.settles)<=.0001,id);
  }
  for(const e of r.events){
    if(e.fixed)assert.equal(e.work,null,id);
    if(mode==='count'&&model&&!e.fixed){
      assert(Number.isFinite(e.reader),id);assert.equal(e.reader,e.work,id);
    }
    if(without&&!mode.endsWith('pose')&&!e.fixed){
      assert.equal(e.by,'own count',id);assert.equal(e.work,e.prog/(r.sweep/r.rate),id);
    }
  }
  return {...r,off,miss,paid:paid.slice(0,paid.lastIndexOf('1')+1)};
}

function verify(t,name){
  const isPose=name.endsWith('pose'), absent=name.startsWith('nobody-');
  assert.equal(t.dirty,false);
  assert.equal(t.base,name==='alone'?trial:pair);
  assert.equal(t.xr,isPose?before:t.base);
  assert.deepEqual(t.replaced,isPose?modules:[]);
  assert.equal(t.method.includes('glide'),name==='glide');
  assert.deepEqual(t.without,absent?['tap_handle@J12']:[]);
  const left=new Set();
  for(const code of absent?['J12']:Object.keys(parts))for(const hand of hands)
    for(const origin of starts)for(const per of rates)left.add(key({code,hand,origin,per}));
  assert.equal(t.runs.length,left.size,name);
  const result=[];
  for(const row of t.runs){
    assert(left.delete(key(row)),name+' duplicate or unexpected '+key(row));
    result.push(inspect(row,name));
  }
  assert.equal(left.size,0);
  return result;
}

assert.equal(period/BODY_HZ,RULES_DT);
const checked=Object.fromEntries(files.map(n=>[n,verify(original[n],n)]));
for(const [name,rows] of Object.entries(checked)){
  const same=[],completed=rows.filter(r=>r.fixed!==null);
  for(const code of new Set(rows.map(r=>r.code)))for(const hand of ['still','retake'])for(const origin of starts){
    const cluster=rows.filter(r=>r.code===code&&r.hand===hand&&r.origin===origin);
    // The retake schedule is identical only because each integer grouping
    // divides the one-second intervals. Follow, pace and slow are sampled.
    assert(rates.every(n=>BODY_HZ%n===0));
    const amounts=rates.map(n=>cluster.find(r=>r.per===n).counts);
    if(new Set(cluster.map(r=>r.paid)).size>1)same.push(code+'/'+hand+'/'+origin+':'+amounts.join(','));
  }
  console.log(name,JSON.stringify({rows:rows.length,steps:add(rows,r=>r.steps),
    finished:completed.length,unequalStillOrRetake:same,settles:rows.filter(r=>r.rest.settles!=null&&r.real).length}));
  for(const hand of hands){
    const h=rows.filter(r=>r.hand===hand), f=h.filter(r=>r.fixed!==null);
    console.log(name,hand,JSON.stringify({finished:f.length,off:h.filter(r=>r.off.length).length,
      heldOffSteps:add(h,r=>r.off.length),skipped:f.filter(r=>r.miss.length).length,skippedTicks:add(f,r=>r.miss.length)}));
  }
  const follow=rows.filter(r=>r.hand==='follow');
  for(const code of new Set(follow.map(r=>r.code))){
    const h=follow.filter(r=>r.code===code);
    assert.equal(h.length,starts.length*rates.length);
    assert(h.every(r=>r.fixed!==null));
    console.log(name,code,'follow',JSON.stringify({heldOff:span(h.map(r=>r.off.length)),
      skipped:h.filter(r=>r.miss.length).map(r=>[r.per,r.origin,r.miss.length,r.fixed])}));
  }
}
for(const name of ['pose','count','glide']){
  const follow=checked[name].filter(r=>r.code==='J8'&&r.hand==='follow');
  for(const per of rates){
    const h=starts.map(origin=>follow.find(r=>r.per===per&&r.origin===origin));
    console.log(name,'J8 follow',per,'steps/picture, starts',starts.join(','),
      'miss',h.map(r=>r.miss.length).join(','),'fixed',h.map(r=>r.fixed).join(','),
      'use off',h.map(r=>r.off.length).join(','));
    if(per===5)console.log(name,'start 0',JSON.stringify({paid:h[0].paid,miss:h[0].miss,off:h[0].off}));
  }
}
const wheel=checked.alone.filter(r=>r.code==='J4');
const named=new Map(checked.count.map(r=>[key(r),r]));
for(const r of wheel){
  const other=named.get(key(r));
  for(const k of ['awarded','held','use','fixed','counts'])assert.equal(r[k],other[k],key(r)+' '+k);
}
assert.equal(wheel.length,210);
const gap=checked['nobody-count'].flatMap(r=>r.events.filter(e=>e.nightWork!=null).map(e=>Math.abs(e.nightWork-e.work)));
console.log('J4 paired vs alone',wheel.length,'missing tap largest difference on recorded grip edges',Math.max(...gap));
if(flag==='--controls'){
  const tests=[
    (r,t)=>{t.runs[1]=r;},(r,t)=>{t.runs.pop();},(r,t)=>{t.base=before;},
    r=>{r.missed=0;},r=>{r.offHeld--;},r=>{r.fixed-=period;},r=>{r.events[0].n++;},
    r=>{r.awarded='1111000'+r.awarded.slice(7);},r=>{r.held='0'+r.held.slice(1);},
    r=>{r.use=r.use.slice(0,29)+'1'+r.use.slice(30);},r=>{r.focus='0'+r.focus.slice(1);},
    r=>{r.rest.posed=0;},r=>{r.others=['J7'];}
  ];
  for(const change of tests){
    const base=original.glide;
    const i=base.runs.findIndex(r=>key(r)==='J8/follow/0/5');
    const runs=[...base.runs],row=structuredClone(runs[i]);
    runs[i]=runs[0];runs[0]=row;
    const t={...base,runs};change(row,t);
    assert.throws(()=>verify(t,'glide'),assert.AssertionError,String(change));
  }
  console.log('Rejected altered receipts:',tests.length);
}
console.log('Verified six VR 218 recordings:',add(Object.values(checked),v=>v.length),'rows. Not a game pass.');
