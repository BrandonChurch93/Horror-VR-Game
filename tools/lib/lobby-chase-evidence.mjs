// R649. Rebuild the claims from the saved per-eye measurements and the
// actual title-to-ending logs. Never score a projected head as a sighting.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Matrix4} from 'three';
import {XR} from '../../src/xr/numbers.js';
import {hash,sha,per,hz,rules} from './listener-walk.mjs';
import {managed,modes} from './lobby-chase-live.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {observe} from './valve-glance-check.mjs';
import {crop,readInk} from './valve-glance-pixels.mjs';
import {inspect} from './lobby-chase-check.mjs';
const eq=assert.deepStrictEqual;
const get=(table,m,k)=>{
  const a=table.views.filter(v=>v.m===m&&v.k===k);
  eq(a.length,1,m+' '+k);return a[0];
};
const take=(a,k)=>a.log.find(r=>r.game.steps===k);
const pair=(v,read)=>v.eyes.map(read);
const count=x=>Number.isSafeInteger(x)&&x>=0;
const timing=(a,condition)=>a.filter(condition).map(v=>v.k);

function signals(v){
  const kind=e=>{
    // The presence of geometry in a conservative bounding box is not
    // a positive result. Only assign an obstruction with a control.
    if(!v.shown)return 'not drawn';
    if(!e.seen.changed){
      if(e.plain.changed)return 'covered by prompt';
      if(!e.parts.length&&!e.plain.projected)return 'outside';
      return e.open?.changed?'behind scenery':'no signal';
    }
    if(e.words?.lost)return 'partly covered';
    return e.words?.both?'overlap':'signal';
  };
  eq(v.eyes.length,2,'eye pair');
  for(const e of v.eyes){
    eq(e.state,kind(e),'occlusion class');
    for(const a of [e.seen,e.plain,e.open].filter(Boolean)){
      assert([a.changed,a.strong,a.projected,a.headStrong,a.inside].every(count),'integer counts');
      assert(a.inside<=Math.min(a.projected,a.changed)&&a.strong<=a.changed&&
        a.headStrong<=Math.min(a.strong,a.inside)&&a.changed<=640*640,'signal bounds');
      eq(!!a.box,!!a.changed,'signal bounds');
    }
    eq([!!e.words,!!e.crop,!!v.ink],[0,1,2].map(()=>v.lines.length>0),'letter sample');
    if(!e.words){eq(e.plain,e.seen,'no prompt');continue;}
    const {ink,both,head,lost,lostHead,gained,altered}=e.words;
    assert([ink,both,head,lost,lostHead,gained,altered].every(count),'word counts');
    eq([lost+altered,e.plain.changed-lost+gained],[both,e.seen.changed],'mask count');
    assert(lostHead<=Math.min(lost,head)&&head<=both&&both<=e.plain.changed,'mask area');
    eq(e.crop.runs.map(x=>x.row).join(' '),v.lines.join(' '),'letter content');
    for(const key of ['all','out'])eq(e.crop.runs.reduce((n,r)=>n+r[key],0),e.crop[key],'letter totals');
    for(const a of e.crop.runs){
      const edges=[a.left,a.right,a.top,a.foot];
      assert([a.all,a.out,...edges].every(count)&&a.all>0&&a.out<=a.all,'letter bounds');
      // A corner may be counted by two edges, but at most once per axis.
      assert(a.left+a.right<=a.out&&a.top+a.foot<=a.out&&
        a.out<=edges.reduce((n,x)=>n+x,0),'letter edges');
      const [lo,hi]=a.extent;
      assert(Number.isFinite(lo)&&Number.isFinite(hi)&&lo<=hi,'letter span');
    }
  }
}

// Frozen R648 observations, not acceptable clipping for a future build.
// Count bright source texels outside a lens separately from screen pixels
// lost from the Listener. An unchanged totals row cannot prove either.
function landmarks(table){
  const check=(m,k,left,right)=>{
    const v=get(table,m,k);
    eq(pair(v,e=>{
      const [a,b]=e.crop.runs;
      eq([a.row,b.row,a.all,b.all,a.right,a.top,a.foot,b.out],
        ['Cloakroom rail: rail','empty',9186,3558,0,0,0,0],'rail rows');
      return [a.extent[0],a.left];
    }),[left,right],'rail edge '+m+' '+k);
  };
  check('warn',2640,[10.97,0],[-8.676,489]);
  for(const [m,k] of [['straight',2641],['look',2641],['warn',2641],['warn',2642]])
    check(m,k,[-9.819,525],[-29.465,1364]);
  for(const m of ['quiet','expiry'])check(m,3304,[28.914,0],[9.706,0]);
  const visible=(m,k)=>pair(get(table,m,k),e=>[e.state,e.seen.changed]);
  eq(visible('straight',2741),[['outside',0],['outside',0]],'across the lobby');
  eq(visible('look',2741),[['signal',11383],['signal',11296]],'look back');
  eq(pair(get(table,'warn',2756),e=>[e.plain.changed,e.seen.changed,e.words.lost,e.words.head]),
    [[13875,13870,5,0],[13758,13755,3,0]],'switch overlap');
  for(const k of [4366,4413,4518])
    eq(visible('quiet',k),[['no signal',0],['no signal',0]],'unresolved locker view');
}

function anchor(visits){
  const w=XR.words,{far,walkAway}=w.prompt,turn=w.sooner['H21 shut'];
  eq([far,walkAway,turn],[1.2,.4,22],'R648 distances');
  const sample=(m,start,end)=>{
    const v=visits[m],a=take(v,start),b=take(v,end),p=a.board;
    const round=x=>+x.toFixed(5);
    eq(b.board,p,'retained rail board');
    // put() anchors to the un-interpolated game pose on this route.
    // The image at speed is one step behind. Do not substitute shownZ.
    const x=p.x+far*Math.sin(p.yaw),z=p.z+far*Math.cos(p.yaw);
    assert(Math.hypot(x-a.game.x,z-a.game.z)<1e-5,'placement origin');
    return [round(p.yaw*180/Math.PI),round(b.game.yaw),
      round(Math.hypot(x-b.game.x,z-b.game.z)),round(b.game.z-b.head.z)];
  };
  eq(sample('warn',2634,2640),[-70,-90,.4,.06667],'last moving eye');
  eq(sample('warn',2634,2641),[-70,-90,.4,0],'first stopped eye');
  eq(sample('warn',2634,2642),[-70,-90,.4,0],'release');
  eq(sample('quiet',3283,3304),[-72,-90,.33333,0],'quiet eye');
  assert(take(visits.warn,2645).board.yaw!==take(visits.warn,2642).board.yaw,'next placement');
}

// A geometry check only. Keep the captured eye matrices and glyphs. Construct
// the plane relative to the old or current eye centre, with the old or current
// heading. This does not render a candidate, change a pose or update the game.
async function separate(visits,table){
  const {far}=XR.words.prompt,detail=[];
  for(const [m,k] of [['warn',2640],['warn',2641],['warn',2642],['quiet',3304]]){
    const v=visits[m],s=v.shots.find(x=>x.step===k),d=s.draw,ink=await readInk(s);
    const {head,board:p}=take(v,k),actual=get(table,m,k);
    eq(ink.seal,actual.ink,'same letter texture');
    const rows={};
    for(const [name,moved,turned] of [['both',true,true],['move',true,false],
      ['turn',false,true],['neither',false,false]]){
      const x=moved?p.x+far*Math.sin(p.yaw):head.x;
      const z=moved?p.z+far*Math.cos(p.yaw):head.z;
      const a=turned?p.yaw:head.yaw*Math.PI/180;
      const world=new Matrix4().makeRotationY(a)
        .setPosition(x-far*Math.sin(a),d.board.world[13],z-far*Math.cos(a)).toArray();
      if(name==='both')assert(world.every((y,j)=>Math.abs(y-d.board.world[j])<1e-8),'board reconstruction');
      const plane={...d,board:{...d.board,world}};
      rows[name]=d.eyes.map((eye,i)=>{
        const c=crop(plane,eye,640,ink);
        if(name==='both')eq(c,actual.eyes[i].crop,'reproduced projection');
        else eq(c.out,0,'isolated '+name+' '+m+' '+k+' '+i);
        return [c.runs[0].extent[0],c.out];
      });
    }
    detail.push({m,k,...rows});
  }
  return detail;
}

export function summarize(table){
  const stats={},pieces=[],horizon=[],clipped=[],hits=[],unknown=[],outside=[],blocked=[];
  const trace={modes:[],pics:0,eyes:0,text:0,drift:0};
  for(const m of modes){
    const rows=table.views.filter(v=>v.m===m);
    eq(rows.map(v=>v.k),managed(m).marks,'sample order');
    trace.modes.push(m);
    for(const v of rows){
      signals(v);trace.pics++;trace.eyes+=2;
      if(!v.both)trace.drift++;
      if(v.lines.length)trace.text+=2;
      for(const [j,e] of v.eyes.entries()){
        const id=[m,v.k,j];
        stats[e.state]=(stats[e.state]??0)+1;
        if(e.words?.both)hits.push([...id,e.words.both,e.words.lost,e.words.head,e.words.lostHead]);
        if(e.crop?.out)clipped.push([...id,e.crop.out,e.crop.all]);
        if(e.state==='outside')outside.push(id);
        if(e.state==='no signal')unknown.push(id);
        if(e.state==='behind scenery')blocked.push(id);
        if(e.open)horizon.push([...id,e.seen.changed,e.plain.changed,e.open.changed]);
      }
    }
    pieces.push({m,poses:rows.length,live:hash(rows.map(v=>v.live)),
      body:timing(rows,v=>v.eyes.every(e=>e.seen.changed)),
      head:timing(rows,v=>v.eyes.every(e=>e.seen.inside)),
      strong:timing(rows,v=>v.eyes.every(e=>e.seen.headStrong)),
      one:timing(rows,v=>v.eyes.filter(e=>e.seen.changed).length===1)});
  }
  eq([trace.pics,trace.drift,trace.eyes],[table.totals.shots,table.totals.drift,table.views.length*2],'coverage');
  eq([stats,hits,clipped,horizon],[table.notes.states,table.notes.overlap,table.notes.clips,table.notes.geometry],'summary');
  landmarks(table);
  const pairs=[];
  for(const a of table.views.filter(v=>v.m==='look'&&v.k>=2666)){
    const b=get(table,'warn',a.k);
    for(const key of ['actor','lens','body','player','hand','torch','mode','at','t','lunge'])
      eq(a[key],b[key],'warning comparison '+key);
    eq(pair(a,e=>e.plain),pair(b,e=>e.plain),'uncovered Listener');
    pairs.push([a.k,a.live===b.live,a.lines,b.lines]);
  }
  eq(pairs,table.notes.pairs,'paired images');
  return {trace,stats,pieces,clipped,hits,unknown,outside,blocked,horizon,pairs};
}

function load(folder,table){
  const buf=read(join(folder,'receipt.json')),raw=JSON.parse(buf);
  eq(sha(buf),table.receipt,'receipt');
  const visits={};
  for(const m of modes){
    const name=m+'/visit.json.gz',b=read(join(folder,name)),v=JSON.parse(gunzipSync(b));
    eq(raw.entries[name],[b.length,sha(b)],name);
    const a=table.stats.find(x=>x.mode===m);
    eq([a.zip,v.mode,v.card,v.summary.game],[sha(b),m,raw.test.name,raw.game]);
    const s=observe(v,managed(m),v.summary);
    for(const key of Object.keys(s))eq(a[key],s[key],m+' '+key);
    for(const shot of v.shots){
      const q=v.log[shot.index],u=get(table,m,shot.step);
      eq([u.cover,u.phase,u.mode,u.lunge,u.t,u.lines,u.said,u.until,u.hand,u.shown],
        [q.game.phase,q.phase,q.actors[2].mode,q.catch?.steps??null,q.t,q.lines,q.said,q.message[2],q.hand,shot.shown],'timeline');
      eq([u.live,u.actor,u.lens,u.both],[shot.frames[0].rgb,hash(shot.rig),hash(shot.draw.eyes),
        shot.frames[0].rgb===shot.frames[1].rgb],'picture');
    }
    visits[m]=v;
  }
  eq(inspect(visits),table.proof,'same replay');
  anchor(visits);
  eq([hz,per,rules.dt],[60,15,.25]);
  return visits;
}

// Require the intended, named cause, not a missing file or a changed
// aggregate digest. Originals are held read-only throughout.
async function controls(folder,table,visits){
  const bad=[];
  const test=(label,expected,check)=>{
    assert.throws(check,e=>e.code==='ERR_ASSERTION'&&e.message.startsWith(expected),label);
    bad.push(label);
  };
  const packet=(m,k,label,edit,pad=false)=>{
    const v=structuredClone(visits[m]),r=take(v,k);
    edit(r,v);
    test(label,m+' packet '+r.i+(pad?' inputs':''),()=>observe(v,managed(m),v.summary));
  };
  packet('straight',2387,'stick before fork',r=>r.controls.left.axes[2]=.51,true);
  packet('quiet',2291,'shortened approach',r=>r.controls.n--,true);
  packet('warn',2641,'missing trigger',r=>r.controls.left.buttons[0]=0,true);
  packet('look',2693,'head alignment',r=>r.controls.head[4]=0,true);
  packet('reach',2761,'late lunge',r=>r.catch.steps++);
  packet('control',2761,'other catcher',r=>r.result.caughtBy='lamp');
  packet('straight',2761,'moved clock',r=>r.clock--);
  packet('look',2741,'missing eye',r=>r.views=1);
  packet('warn',2756,'skipped draw',(_,v)=>v.shots.find(s=>s.step===2756).frames[1].draws.skipped++);
  packet('look',2760,'failed restoration',(_,v)=>v.shots.find(s=>s.step===2760).frames.at(-1).copy=null);
  packet('quiet',4283,'reversed pull',r=>r.controls.left.pos[2]*=-1,true);
  packet('expiry',3454,'changed tier',r=>r.tier='film');
  const route=(m,k,label,reason,edit)=>{
    const v=structuredClone(visits[m]);edit(take(v,k),v);
    test(label,m+' '+reason,()=>inspect({[m]:v}));
  };
  route('straight',2641,'accepted at distance','trigger',r=>r.intent.use=true);
  route('warn',2641,'refused in reach','trigger',r=>r.intent.use=false);
  route('look',2641,'entry at closed rail','no duplicate or entry',r=>r.game.hidden=20);
  route('warn',2641,'double alert','no duplicate or entry',r=>r.lines.push(r.prompt));
  route('expiry',3304,'reset deadline','clock',r=>r.message[2]++);
  route('expiry',3454,'stale warning','expiry',r=>r.prompt='Cloakroom rail: rail empty.');
  route('warn',2756,'lost light switch','office doorway words',r=>r.lines.pop());
  route('quiet',4282,'early use','accepted uses',r=>r.intent.use=true);
  route('quiet',4283,'missing use','accepted uses',r=>r.intent.use=false);
  route('quiet',4366,'manufactured pursuit','transitions',(_,v)=>v.beats.at(-1).witness.mode='hunt');
  const change=(m,k,label,reason,edit)=>{
    const t=structuredClone(table);edit(get(t,m,k),t);
    test(label,reason,()=>summarize(t));
  };
  change('look',2741,'one-eye report','eye pair',v=>v.eyes.pop());
  change('look',2760,'invented occlusion','occlusion class',v=>v.eyes[0].state='forced');
  change('straight',2663,'negative pixels','integer counts',v=>v.eyes[1].seen.strong=-1);
  change('reach',2761,'impossible head area','signal bounds',v=>v.eyes[0].seen.headStrong=640*640+1);
  change('warn',2756,'missing switch mask','letter sample',v=>v.eyes[1].crop=null);
  change('warn',2663,'altered warning','letter content',v=>v.eyes[0].crop.runs[0].row='Hide');
  change('expiry',3453,'lost projected letter','letter totals',v=>v.eyes[0].crop.out++);
  change('warn',2641,'wrong clip direction','letter edges',v=>v.eyes[1].crop.runs[0].left=0);
  change('warn',2640,'misplaced first row','rail edge warn 2640',v=>v.eyes[1].crop.runs[0].extent[0]=0);
  change('look',2741,'different Listener area','look back',v=>{
    const e=v.eyes[0];e.seen.changed++;e.plain.changed=e.seen.changed;
  });
  change('warn',2760,'invented overlap','mask count',v=>v.eyes[1].words.altered++);
  change('look',2696,'different lens','warning comparison lens',v=>v.lens='0'.repeat(64));
  change('look',2741,'different rig','warning comparison actor',v=>v.actor='0'.repeat(64));
  change('warn',2756,'different grip pose','warning comparison hand',v=>v.hand[0]+=.01);
  change('quiet',4518,'dropped hide photo','sample order',(_,t)=>t.views=t.views.filter(v=>v.k!==4518));
  change('warn',2741,'live frame drift','coverage',v=>v.both=!v.both);
  const early=structuredClone(visits.warn);
  take(early,2641).board.yaw+=.01;
  test('premature placement','retained rail board',()=>anchor({...visits,warn:early}));
  const m='warn',s=visits[m].shots.find(x=>x.step===2741);
  const file=f=>read(join(folder,m,f));
  const original=await decode(s,640,file);
  eq(sha(original.live),get(table,m,2741).live);
  const copy=structuredClone(s);copy.frames[0].rgb='f'.repeat(64);
  await assert.rejects(decode(copy,640,file),e=>e.code==='ERR_ASSERTION'&&e.message.startsWith(s.label+' live RGB'));
  bad.push('false image hash');
  await assert.rejects(decode(s,640,name=>{
    const b=Buffer.from(file(name));b[b.length-1]^=1;return b;
  }),e=>e.code==='ERR_ASSERTION'&&e.message.includes('webp'));
  bad.push('altered file');
  eq(new Set(bad).size,bad.length);
  console.log('Rejected alterations',bad.length,hash(bad),JSON.stringify(bad));
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,file,...flags]=process.argv.slice(2);
  eq(flags,flags.length?['--controls']:[]);
  const t=JSON.parse(read(file)),visits=load(dir,t),summary=summarize(t);
  const before=hash(t);
  const axes=await separate(visits,t);
  console.log('Separated',hash(axes),JSON.stringify(axes));
  for(const [k,v] of Object.entries(summary))console.log('Proof',k,JSON.stringify(v));
  if(flags.length)await controls(dir,t,visits);
  eq(hash(t),before);eq(summarize(t),summary);
  console.log('Evidence',hash(summary),before,summary.trace.pics);
}
