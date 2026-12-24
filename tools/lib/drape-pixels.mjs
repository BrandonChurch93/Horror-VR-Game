// R652. Matched hardware readbacks, never an inference from geometry.
// node tools/lib/drape-pixels.mjs out/work [--guard]
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {earlier} from './valve-glance-live.mjs';
import {frames,same,omit,take,original} from './rail-stride-fit.mjs';
import {visibility,attempt,unchanged} from './coat-pixels.mjs';
import {managed,pairs,controls,base} from './drape-live.mjs';
import {drawn,distance} from './drape-replay.mjs';
import {cloud,identity} from './drape-run.mjs';
import {replay} from './drape-check.mjs';
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const shift=q=>distance(q.edge,q.bar,q.game.phase);
const expected=(q,p)=>drawn(q.absent,base(p.mode)===p.mode?shift(q):0);

// View changes at the same step for the same head, hands, flashlight
// and lenses. Count RGB changes and changes above 3 mean levels.
function delta(a,b,n,e){
  eq([a.length,b.length],[6*n*n,6*n*n]);
  let changed=0,strong=0,x0=n,x1=0,y0=n,y1=0;
  for(let y=0;y<n;y++)for(let x=0,k=3*(2*y+e)*n;x<n;x++,k+=3){
    const r=b[k]-a[k],g=b[k+1]-a[k+1],z=b[k+2]-a[k+2];
    if(!r&&!g&&!z)continue;
    changed++;if(Math.abs(r+g+z)>9)strong++;
    x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);
  }
  return {changed,strong,box:changed?[x0,y0,x1,y1]:null};
}
function measure(){
  const audit=visibility(pairs,managed,expected),saved=new Map(),changes=[];
  async function inspect(p,s,q,b){
    const view=await audit.inspect(p,s,q,b),m=base(p.mode);
    if(!pairs.includes(m)||!shift(q))return view;
    const key=m+':'+s.step;
    if(m===p.mode){
      assert(!saved.has(key));saved.set(key,b.live);
    }else{
      const after=saved.get(key);assert(after,key);saved.delete(key);
      const eyes=[0,1].map(e=>delta(b.live,after,p.eye,e));
      changes.push({m,k:s.step,d:round(shift(q)),eyes});
    }
    return view;
  }
  function result(){
    eq(saved.size,0);
    const sight=audit.result();
    // Only use comparisons where the camera and Listener pose are identical.
    eq(sight.summary.different,0);assert(sight.summary.present>0);
    return {sight,changes};
  }
  return {inspect,result};
}
function compare(a,b,m,changes){
  const prog=managed(m),label=m+' ';
  for(const k of ['query','iwer','device','eye','card','version','commands','program','first',
    'before','beats','final','cameras','interruption','errors','failed','blocked','stop']){
    assert(k in a&&k in b,k);same(a[k],b[k],label+k);
  }
  eq(a.log.length,b.log.length);eq(a.shots.map(s=>s.step),b.shots.map(s=>s.step));
  const motion=[],moved=[],rest=[],inside=[];
  for(const [i,q] of b.log.entries()){
    const t=a.log[i],k=q.game.steps,id=label+k;
    if(i<2){
      // In this pair the glove model is already loaded at the second
      // title packet on one side. Pin both *entire* packets to the
      // captured states. Never skip a night row or any image comparison.
      if(i===1&&m==='rightNear'&&t.gloves!==q.gloves){
        eq([t.phase,q.phase,t.game.steps,k,t.gloves,q.gloves,t.draws.canvas,q.draws.canvas],
          ['title','title',0,0,'blocks','gloves',62,60]);
        eq([hash(t),hash(q)],[
          '65b78e5ebe1707aa9e4cf99e2d3a67ac13cf37372528ebadb1b7e826a36e1d84',
          'caa603e881675b049802fda61dc591a9700858587c5b510d036aa0b1adfd6b6f']);
        eq([a.log[2].phase,a.log[2].gloves,b.log[2].gloves],['night','gloves','gloves']);
        same(a.log[2],b.log[2],id+' first night');
        console.log('Title hand difference',m,i,t.gloves,q.gloves);
      }else same(t,q,id+' title '+i);
      continue;
    }
    eq(t.coats.drawn,drawn(t.absent,0),id+' stock');
    eq(q.coats.drawn,expected(q,prog),id+' trial');
    const d=shift(q);
    if(!d){same(t,q,id+' stationary');continue;}
    same(omit(t,'coats'),omit(q,'coats'),id+' other state');
    eq(omit(t.coats,'drawn'),omit(q.coats,'drawn'),id+' rail');
    motion.push([k,round(d),q.coats.drawn[0][2]]);
  }
  for(const [i,s] of b.shots.entries()){
    const t=a.shots[i],q=b.log[s.index],k=s.step,id=label+k;
    same([s.index,s.draw,s.rig,s.head,s.shown,s.letters],[t.index,t.draw,t.rig,t.head,t.shown,t.letters],id+' view');
    const old=frames(t),now=frames(s);
    eq(Object.keys(old),Object.keys(now),id+' channels');
    if(shift(q)){
      const row=changes.filter(x=>x.m===m&&x.k===k);eq(row.length,1,id);
      eq(row[0].eyes.some(e=>e.changed>0),old.live!==now.live);
      moved.push(k);
    }else{
      eq(old,now,id+' all RGB');rest.push(k);
      if(q.game.phase==='hidden')inside.push(k);
    }
  }
  return {m,packets:b.log.length,motion,moved,rest,inside};
}
function verify(report){
  const {sight,compared,moves,changes,flags}=report;
  const {lost,weaker,gained,brighter}=sight.summary;
  eq([lost,weaker,gained,brighter],[0,0,0,0],'Listener contribution');
  eq([flags.barLoss,flags.listenerLoss,flags.overlap],[[],[],[]],'prompt interference');
  const get=m=>moves.find(v=>v.m===m);
  for(const m of pairs){
    const trial=get(m),prior=get(earlier(m));
    eq(omit(trial,'m'),omit(prior,'m'),m+' attempt and entry');
    const route=compared.find(c=>c.m===m);
    eq(route.inside,m==='patrol'?[2761,2910,3540]:m==='rightNear'?[2910]:[],m+' gap');
    if(['empty','lunge'].includes(m))eq(route.moved,[],m);
    if(m==='empty')eq([trial.use,trial.end],[[],[2701,'caught','free','listener']]);
    if(m==='patrol'||m==='rightNear')eq(trial.entry.hidden,2761,m);
    if(m.startsWith('release')){
      eq([trial.use,trial.end,trial.overlay[1]],[[],[2716,'caught','free','listener'],[.199,.161,false]]);
      eq(route.motion.at(-1)[0],managed(m).labels.draw199+23,m);
    }
    if(['flight','again','lunge'].includes(m))
      eq([trial.use,trial.entry.travel,trial.end],[[m==='again'?2692:2679],m==='again'?16:31,
        [2716,'caught','entering','listener']],m);
  }
  eq(compared.flatMap(r=>r.moved).length,changes.length);
  for(const m of ['flight','again','patrol','rightNear','releaseLeft','releaseRight']){
    const peak=changes.find(c=>c.m===m&&c.d===(m.startsWith('release')?.199:.2));
    assert(peak&&peak.eyes.every(e=>e.strong>0),m+' coat movement in both eyes');
  }
}
export async function analyse(w){
  const audit=measure();
  const {visits,views,stats,totals,receipt}=await cloud(w,audit.inspect);
  const {sight,changes}=audit.result();
  const kept=controls.map(m=>unchanged(original(w,'coat498',m),visits[m],m));
  // The stock side of every pre-existing route must reproduce the previous
  // cloud job, not just agree with a newly generated comparison.
  for(const m of pairs.filter(m=>!m.startsWith('release')))
    kept.push(unchanged(original(w,'coat498',m),visits[earlier(m)],earlier(m)));
  const compared=pairs.map(m=>compare(visits[earlier(m)],visits[m],m,changes));
  const moves=Object.entries(visits).filter(([m])=>!controls.includes(m)).map(([m,v])=>attempt(v,managed(m),expected));
  const flags={barLoss:[],listenerLoss:[],overlap:[],clipped:[],missing:[],handles:0};
  for(const v of views){
    if(controls.includes(v.m??v.mode))continue;
    for(const [i,e] of v.eyes.entries()){
      const key=[v.m,v.k,i],g=e.grip;
      if(g){
        flags.handles++;
        if(!g.seen.changed)flags.missing.push(key);
        if(g.prompt?.lost)flags.barLoss.push([...key,g.prompt.lost]);
      }
      if(e.words?.lost)flags.listenerLoss.push([...key,e.words.lost]);
      if(e.words?.both)flags.overlap.push([...key,e.words.both]);
      if(e.crop?.out)flags.clipped.push([...key,e.crop.out]);
    }
  }
  const report={kept,compared,moves,flags,sight,changes};
  console.log('Preserved',JSON.stringify(kept));
  console.log('Paired poses',JSON.stringify(compared.map(q=>[q.m,q.packets,q.motion.length,q.moved,q.rest,q.inside])));
  console.log('Changed pairs',JSON.stringify(changes.map(q=>[q.m,q.k,q.d,q.eyes.map(e=>e.changed)])));
  console.log('Matched sight',JSON.stringify(sight.summary));
  console.log('Findings',JSON.stringify(flags));
  verify(report);
  for(const m of ['flight','lunge']){
    const v=views.find(v=>v.m===m&&v.k===2716),hit=m==='flight';
    eq([v.phase,v.cover,v.veil.dark,v.range.map(e=>e.peak),v.lunge],['caught','entering',hit?17/18:0,hit?[14,14]:[255,255],hit?0:22]);
    assert(v.eyes.every(e=>e.seen.strong>0));
  }
  return {receipt,stats,totals,views,report};
}
export async function negatives(w){
  const e=await engine(),test=identity(w),rejected=[];
  async function check(m,cases){
    const v=original(w,'drape499',m),p=managed(m),before=hash(v);
    const clean=await replay(v,p,e,test);eq(clean.packets,p.rows.length);
    for(const [name,change] of Object.entries(cases)){
      const copy=structuredClone(v);
      change(copy,t=>take(copy,typeof t==='string'?p.labels[t]:t));
      assert.notEqual(hash(copy),before,name);
      await assert.rejects(replay(copy,p,e,test),err=>err.code==='ERR_ASSERTION',name);
      rejected.push([m,name]);
    }
    eq(hash(v),before);
  }
  await check('flight',{
    fixed:(_,q)=>q('draw205').coats.drawn[0][2]=35.52,
    both:(_,q)=>q('draw199').coats.drawn[1][2]+=.1,
    late:(_,q)=>q('draw100').coats.drawn[0][2]-=.05,
    sideways:(_,q)=>q('draw150').coats.drawn[0][0]-=.01,
    rising:(_,q)=>q('draw199').coats.drawn[0][1]+=.001,
    earlyUse:(_,q)=>q('draw199').intent.use=true,
    noUse:(_,q)=>q('draw205').intent.use=false,
    jump:(_,q)=>q('close').game.z+=.1,
    pursuit:v=>v.beats[158].witness.mode='patrol',
    oneEye:v=>v.shots[0].frames[0].gl.pop(),
    missing:v=>v.interruption=null,
    stuck:v=>v.log.at(-1).coats.drawn[0][2]+=.2
  });
  await check('releaseLeft',{
    early:(_,q)=>q(2701).coats.drawn[0][2]=35.52,
    late:(_,q)=>q(2702).coats.drawn[0][2]+=.001,
    halfway:(_,q)=>q(2690).coats.drawn[0][2]+=.01
  });
  await check('releaseRight',{spent:(_,q)=>q('release').cur.spent=true});
  await check('empty',{spare:(_,q)=>q('close').coats.drawn=drawn(false,0)});
  await check('again',{sticky:(_,q)=>q('recover3').cur.held=true});
  await check('patrol',{window:(_,q)=>q(2910).coats.drawn[0][2]+=.05,hidden:(_,q)=>q(2761).game.phase='free'});
  console.log('Regression PASS',rejected.length,hash(rejected));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,...args]=process.argv.slice(2);eq(w,'out/work');
  sharp.cache(false);sharp.concurrency(1);
  if(args.length){eq(args,['--guard']);await negatives(w);}
  else{
    const f=join(w,'pixels499.json'),doc=await analyse(w),b=Buffer.from(JSON.stringify(doc)+'\n');
    if(!existsSync(f))writeFileSync(f,b,{flag:'wx',flush:true});
    assert(read(f).equals(b));console.log('Evidence',sha(b),b.length);
  }
}
