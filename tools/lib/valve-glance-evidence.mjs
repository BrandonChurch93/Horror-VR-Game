// R645. Give the shooter both the unaltered hand path and the exceptions.
// One row is one presented pose, not every intermediate simulation step.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {routes} from './valve-glance-live.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,pair=f=>[f(0),f(1)];
function intervals(rows,condition){
  const out=[];let start=null;
  for(const r of rows){
    if(!condition(r)){start=null;continue;}
    if(!start){start=[r.game.steps,r.game.steps,0];out.push(start);}
    start[1]=r.game.steps;start[2]++;
  }
  return out;
}
function path(v){
  const last=v.log.at(-1),select=f=>intervals(v.log,f);
  const active=r=>r.wheel.left.held&&r.phase==='night';
  const ranges={
    active:select(active),cutBoard:pair(i=>select(r=>active(r)&&r.inside?.[i]?.whole===false)),
    tab:select(r=>r.game.tablet),said:select(r=>!!r.said),
    released:last.wheel.letAt?.step??null,paid:last.wheel.work,
    outcome:last.result,at:last.game.steps,
    repair:v.beats.flatMap(b=>b.sounds.filter(s=>s.what==='fixing').map(()=>b.witness.t))
  };
  eq(ranges.repair.length*.25,ranges.paid??0);
  return ranges;
}
function surface(eyes){
  const spans=eyes.map(q=>q.over).filter(Boolean);
  const sum=k=>spans.reduce((v,a)=>v+a[k],0);
  const offenders=k=>spans.filter(z=>z[k]>0).length;
  return {submitted:spans.length,changed:['picture','strip','tiles'].map(k=>[offenders(k),sum(k)]),
    buttons:Array.from({length:9},(_,j)=>spans.reduce((v,a)=>v+a.buttons[j],0))};
}
function subject(eyes,key){
  const all=eyes.map(q=>q[key]).filter(Boolean);
  const n=f=>all.filter(f).length,changed=c=>c&&(c.lost||c.gained||c.different);
  const stats=type=>({affected:n(a=>changed(a[type])),lost:all.reduce((v,a)=>v+(a[type]?.lost??0),0),
    gained:all.reduce((v,a)=>v+(a[type]?.gained??0),0),different:all.reduce((v,a)=>v+(a[type]?.different??0),0)});
  return {seen:n(a=>a.seen.changed>0),inside:n(a=>a.seen.inside>0),head:n(a=>a.seen.headStrong>0),
    prompt:stats('prompt'),tablet:stats('tablet')};
}
function eye(list){
  const n=f=>list.filter(f).length;
  return {lines:n(q=>q.crop),pad:n(q=>q.crop?.margin),cut:n(q=>q.crop?.out>0),
    other:n(q=>q.crop?.runs.some(t=>t.out&&(!t.left||t.top||t.foot||t.right))),
    drift:n(q=>q.drift),outside:n(q=>q.outside),over:surface(list),enemy:subject(list,'enemy'),rim:subject(list,'rim'),
    lamp:{red:n(q=>q.lamp?.actual>0),type:n(q=>q.lamp?.underWords),tab:n(q=>q.lamp?.byTablet)}};
}
export function evidence(dir,table){
  const raw=read(join(dir,'receipt.json')),receipt=JSON.parse(raw);
  eq(sha(raw),table.receipt);eq(receipt.ok,true);
  const {views}=table,visits={},trace={},items={};
  eq(views.length,table.totals.shots);
  eq(views.map(s=>[s.mode,s.k]),Object.entries(routes).flatMap(([m,[,ks]])=>ks.map(k=>[m,k])));
  for(const mode of Object.keys(routes)){
    const p=mode+'/visit.json.gz',bytes=read(join(dir,p));
    eq(receipt.entries[p],[bytes.length,sha(bytes)]);
    const v=visits[mode]=JSON.parse(gunzipSync(bytes)),rows=views.filter(q=>q.mode===mode);
    trace[mode]=path(v);eq(v.mode,mode);
    for(const [i,q] of rows.entries()){
      const shot=v.shots[i],r=v.log[shot.index];
      eq(q.eyes.length,2);
      eq([q.k,q.grip,q.phase,q.text,q.draw,q.tab,q.worked,q.n],
        [r.game.steps,r.wheel.left.held,r.phase,r.prompt,shot.draw.drawn,r.game.tablet,r.wheel.work,v.eye]);
      eq([q.said,q.torch,q.same===null],[r.said,r.game.torch,r.phase!=='night']);
      eq(q.ink,shot.letters?sha(Buffer.from(shot.letters.png.split(',')[1],'base64')):null);
      if(q.same!==null)eq(q.same,!q.eyes.some(a=>a.drift));
      for(const [j,a] of q.eyes.entries()){
        eq(!!a.crop,!!shot.letters);
        if(!a.crop)continue;
        eq(a.crop.margin,!r.inside[j].whole);
        eq(a.crop.runs.map(t=>t.row),shot.draw.prompt);
        for(const k of ['all','out'])eq(a.crop[k],a.crop.runs.reduce((n,t)=>n+t[k],0));
        if(a.crop.out)assert(a.crop.margin);
      }
    }
    items[mode]=pair(i=>eye(rows.map(r=>r.eyes[i])));
  }
  // No remapping on a look-back or extra moves in the other-hand replay.
  const pairs=[];
  for(const [a,b] of [['left','tablet'],['right','swap'],['tablet','swap'],['left','right'],['rail','closed']]){
    const x=visits[a].log,y=visits[b].log;
    eq(x.length,y.length);
    const fields=r=>[r.game.steps,r.game.yaw,r.game.pitch,r.game.pace,r.game.x,r.game.z,r.game.phase,
      r.game.torch,r.controls.head,r.actors,r.figures,r.wheel.left.held,r.wheel.work,r.wheel.angle,r.result];
    for(const [i,r] of x.entries())eq(fields(r),fields(y[i]),a+'/'+b+' '+i);
    pairs.push([a,b,x.length,hash(x.map(fields))]);
  }
  const same=(s,t)=>eq([s.draw.eyes,s.frames[0].rgb,s.head,s.lamp,s.wheel],
    [t.draw.eyes,t.frames[0].rgb,t.head,t.lamp,t.wheel]);
  same(visits.rail.shots[0],visits.probe.shots[0]);
  // The run all the way through the catch has fewer camera exposures
  // because it samples fewer poses. Compare the night, not the feed.
  const x=visits.beam.log,y=visits.catch.log;
  eq(x.length+1,y.length);
  for(const [i,r] of x.entries()){
    const sig=t=>[t.game,t.controls,t.wheel,t.actors,t.message,t.result];
    eq(sig(r),sig(y[i]),'interruption at '+i);
  }
  eq(trace.catch.outcome.caughtBy,'listener');eq(trace.catch.outcome.faultsAtEnd,['J4']);
  const live=views.filter(v=>v.grip&&v.phase==='night');
  const both=f=>live.filter(v=>v.eyes.every(f)).map(v=>[v.mode,v.k]);
  const threat=both(a=>a.enemy.seen.headStrong>0);
  const light=both(a=>a.lamp.actual>0);
  const wheel=both(a=>a.rim.seen.strong>0);
  const meet=both(a=>a.enemy.seen.headStrong>0&&a.lamp.actual>0&&a.rim.seen.strong>0&&a.crop?.out===0);
  return {views:views.length,held:live.length,trace,pairs,items,threat,light,wheel,meet};
}

// Archive check, never a pass criterion for a future change. Keep observations
// tied to the submitted poses, not a headline total or a re-encoded still.
export function recorded(table,data){
  const {views,totals}=table,{trace}=data;
  const at=(mode,k)=>{
    const m=views.filter(v=>v.mode===mode&&v.k===k);
    eq(m.length,1,mode+' '+k);return m[0];
  };
  const both=(mode,k,f)=>at(mode,k).eyes.map(f);
  eq([data.views,data.held,totals.shots,totals.drift],[138,79,138,0]);
  eq(views.filter(v=>v.same!==true).map(v=>[v.mode,v.k,v.same]),[['catch',7291,null]],'moving and held');
  // A rack in the sight line and a tablet in the sight line are different
  // defects. At the latter pose no hand is still turning the wheel.
  eq(both('shelfLook',7737,a=>[a.enemy.seen.projected,a.wall.hit,a.enemy.clean.changed]),
    [[8,8,0],[7,7,0]],'shelf control');
  eq([trace.short.released,at('short',7752).grip],[7724,false]);
  eq(both('short',7752,a=>[a.enemy.seen.changed,a.enemy.clean.changed]),
    [[0,453],[211,468]],'tablet obstruction');
  for(const mode of ['left','right','tablet','swap']){
    eq(trace[mode].active,[[6957,7290,112]],mode+' grip');
    eq([trace[mode].paid,trace[mode].released],[5.25,null]);
    for(const step of [7053,7137]){
      const v=at(mode,step);
      eq(v.draw,step===7137&&(mode==='tablet'||mode==='swap'));
      eq(v.eyes.map(q=>q.crop.runs.map(r=>[r.row.split(' (')[0],r.left,r.out])),
        [9,843].map(n=>[['Turn the wheel valve',n,n],['shut',0,0]]),'first line');
      eq(v.eyes.map(q=>q.crop.runs[0].all),[10280,10280]);
    }
    assert(data.meet.some(([m,k])=>m===mode&&k===7242),mode+' repair and threat');
  }
  eq(both('tablet',7167,a=>[a.crop.out,a.over.strip]),[[0,106],[0,164]],'strip');
  eq(both('tablet',7203,a=>a.crop.out),[77,940]);
  eq(both('tablet',7212,a=>[a.lamp.source,a.lamp.byTablet,a.lamp.actual]),
    [[135,135,0],[229,229,0]],'lamp behind tablet');
  eq(both('swap',7212,a=>[a.lamp.underWords,a.lamp.byPrompt,a.lamp.actual]),
    [[28,18,117],[40,21,208]],'lamp under text');
  eq(both('beam',7242,a=>[a.enemy.seen.headStrong,a.lamp.actual,a.rim.seen.strong,a.crop.out]),
    [[1721,717,6288,0],[1698,1233,4488,0]],'visible during grip');
  eq([at('beam',7290).text,trace.catch.at,trace.catch.paid,trace.catch.outcome.endT],
    ['Turn the wheel valve shut (0.8 s)',7291,5.5,121.5],'interruption');
  eq([trace.rail.tab,trace.rail.said],[[[443,534,26]],[[535,590,32]]]);
  eq(both('rail',535,a=>a.over.picture),[626,826],'returning warning');
  eq(both('rail',536,a=>a.over.tiles),[76,143],'buttons');
  eq([534,535,550,551,590,591].map(k=>{const v=at('rail',k);return [v.tab,v.draw,!!v.text];}),
    [[true,true,false],[false,true,true],[false,true,true],[false,false,true],
     [false,false,true],[false,false,false]],'lowering');
  eq(table.receipt,'bbaac72d5c897fa1acfea823167b7de00a413980fc3e274356a69f054c921708','GPU receipt');
  eq(hash(table),'bb4e13d2e2fea25c3f1a1b48c7a872c0af5048da1cc7f8608b16dcc4e5d6bcbe','pixel table');
  eq(hash(data),'e9f0795954d7ebe706ac40a4764f5c5a7d035bf34c3b2c7ef77a90170f5f5a1f','R645 evidence');
}

// Alter clones, never an original. Check *which* assertion fires; an
// unrelated read or a general hash failure cannot masquerade as detection.
async function negatives(dir,table,data){
  const caught=[];
  const changed=(label,edit)=>{
    const t=structuredClone(table),u=structuredClone(data);
    const at=(mode,k)=>t.views.find(x=>x.mode===mode&&x.k===k);
    edit(at,t,u);
    assert.throws(()=>recorded(t,u),e=>e.code==='ERR_ASSERTION'&&e.message.startsWith(label),label);
    caught.push(label);
  };
  changed('first line',at=>at('left',7053).eyes[1].crop.runs[0].out=0);
  changed('shelf control',at=>at('shelfLook',7737).eyes[0].wall.hit--);
  changed('tablet obstruction',at=>at('short',7752).eyes[0].enemy.clean.changed=0);
  changed('lamp behind tablet',at=>at('tablet',7212).eyes[1].lamp.actual++);
  changed('lamp under text',at=>at('swap',7212).eyes[0].lamp.byPrompt=0);
  changed('visible during grip',at=>at('beam',7242).eyes[1].enemy.seen.headStrong=0);
  changed('interruption',(_,t,u)=>u.trace.catch.paid=6);
  changed('returning warning',at=>at('rail',535).eyes[0].over.picture=0);
  changed('buttons',at=>at('rail',536).eyes[1].over.tiles=0);
  changed('GPU receipt',(_,t)=>t.receipt='0'.repeat(64));
  changed('pixel table',at=>at('left',7197).angle++);
  changed('R645 evidence',(_,t,u)=>u.pairs.pop());
  const {decode}=await import('./valve-glance-cloud.mjs');
  const get=f=>read(join(dir,'beam',f));
  const v=JSON.parse(gunzipSync(get('visit.json.gz'))),s=v.shots.find(x=>x.step===7242);
  const good=await decode(s,v.eye,get);assert(good.live.equals(good.held));
  const bad=structuredClone(s);bad.frames[0].rgb='0'.repeat(64);
  await assert.rejects(decode(bad,v.eye,get),e=>e.code==='ERR_ASSERTION'&&e.message.startsWith(s.label+' live RGB'));
  caught.push('RGB');
  await assert.rejects(decode(s,v.eye,file=>{
    const b=Buffer.from(get(file));b[b.length-1]^=1;return b;
  }),e=>e.code==='ERR_ASSERTION'&&e.message.includes('webp'));
  caught.push('webp');
  recorded(table,data);
  console.log('Rejected alterations',caught.length,JSON.stringify(caught));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [folder,json,...flags]=process.argv.slice(2),table=JSON.parse(read(json));
  const tests=flags.includes('--controls');
  if(flags.length)eq(flags,tests?['--recorded','--controls']:['--recorded']);
  const data=evidence(folder,table);
  if(flags.length){recorded(table,data);console.log('Verified R645 archive');}
  if(tests)await negatives(folder,table,data);
  for(const [mode,value] of Object.entries(data.trace))console.log('Time',mode,JSON.stringify(value));
  for(const [mode,value] of Object.entries(data.items))console.log('Eyes',mode,JSON.stringify(value));
  for(const name of ['pairs','threat','light','wheel','meet'])console.log(name,JSON.stringify(data[name]));
  console.log('Evidence',hash(data),hash(table),data.views,data.held);
}
