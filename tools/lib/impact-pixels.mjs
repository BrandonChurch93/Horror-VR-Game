// R653. A brighter wall is not a visible attacker. Compare the two
// live pictures at the same night step AND the same catch age. Check
// the unattenuated witnesses separately, never use them in a still.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {earlier} from './valve-glance-live.mjs';
import {frames,same,omit,take,original} from './rail-stride-fit.mjs';
import {measure,attempt,unchanged} from './coat-pixels.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {managed,pairs,controls,base} from './impact-live.mjs';
import {cloud,identity} from './impact-run.mjs';
import {replay,compare,cloth,address} from './impact-check.mjs';
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6);
const names=['flight','again'],ages=[0,1,4,6,12,16];
const lookup=(views,m,k,t)=>{
  const rows=views.filter(v=>v.m===m&&v.k===k&&v.lunge===t);
  eq(rows.length,1,[m,k,t].join(':'));return rows[0];
};
// A zero-opacity black sphere is not drawn. Otherwise verify every
// channel in both eyes, allowing for quantization of the blend factor
// and the 8-bit attachment. Do not measure on a contrast-adjusted JPG.
export function blend(actual,behind,n,i,dark){
  eq([actual.length,behind.length],[6*n*n,6*n*n]);
  let max=0,changed=0,higher=0;
  for(let y=0;y<n;y++)for(let k=3*n*(2*y+i),last=k+3*n;k<last;k++){
    const a=actual[k],b=behind[k];
    if(a!==b)changed++;
    if(a>b)higher++;
    const error=Math.abs(a-Math.round(b*(1-dark)));
    if(error>max)max=error;
  }
  eq(higher,0);assert(max<=1,'unexpected black blend: '+max);
  if(dark<=.001)eq(changed,0);
  return {max,changed};
}
async function inspect(p,s,q,b){
  const v=await measure(p,s,q,b,cloth);
  if(controls.includes(p.mode))return v;
  const id=address(p.mode,s);
  assert(v.both,id+' moving and held');
  eq([s.step,q.clock,s.age??null],[q.game.steps,s.clock,q.catch?.steps&&p.ages?q.catch.steps:null],id);
  v.elapsed=s.age??0;
  v.head=[q.head.yaw,q.head.pitch].map(round);
  v.cut=round(q.veil.cut);v.black=q.caught?.black??false;
  const diagnostic=names.includes(base(p.mode))&&v.phase==='caught'&&ages.includes(v.lunge);
  eq([!!b.unveiled,!!b.unveiledEnemy],[diagnostic,diagnostic],id);
  if(diagnostic){
    eq([q.game.phase,q.game.hidden,v.lines,q.fit.body.dark,q.veil.edge,v.black],['entering',20,[],0,0,false]);
    v.raw=[0,1].map(i=>{
      const withActor=blend(b.live,b.unveiled,p.eye,i,q.veil.dark);
      const without=blend(b.enemy,b.unveiledEnemy,p.eye,i,q.veil.dark);
      const signal=compareEye(b.unveiled,b.unveiledEnemy,p.eye,i,s.head[i]);
      const seen=v.eyes[i].seen;
      eq(signal.projected,seen.projected,id+' projection');
      if(!signal.changed)eq(seen.changed,0,id+' invented signal');
      if(v.eyes[i].state==='outside')eq([signal.projected,signal.changed],[0,0],id);
      if(q.veil.dark<=.001)for(const [k,val] of Object.entries(seen))eq(signal[k],val,id+' '+k);
      return {withActor,without,signal};
    });
  }
  if(q.veil.dark===1)eq(v.range,[{peak:0,lit:0},{peak:0,lit:0}],id+' full blackout');
  return v;
}
// The older and extended programs can have different marks. Every
// matching image, including the old +22 held lunge, must reproduce the
// previous T4 run. Compare the shared channels, not just their counts.
function archived(w,visits){
  const kept=controls.map(m=>unchanged(original(w,'drape499',m),visits[m],m));
  for(const m of pairs){
    const a=original(w,'drape499',m),b=visits[earlier(m)];
    for(const k of ['summary','card','query','device','eye','commands','first','beats','version'])
      same(a[k],b[k],m+' original '+k);
    let count=0,n=0;
    for(const s of a.shots){
      const age=a.log[s.index].catch?.steps??null;
      const found=b.shots.filter(z=>z.step===s.step&&(b.log[z.index].catch?.steps??null)===age);
      if(!found.length)continue;
      eq(found.length,1);
      const t=found[0],id=address(m,s)+' archive',old=frames(s),latest=frames(t);
      same([s.draw.eyes,s.head,s.rig],[t.draw.eyes,t.head,t.rig],id);
      for(const [k,rgb] of Object.entries(old)){eq(latest[k],rgb,id+' '+k);count++;}
      n++;
    }
    assert(n>0,m);kept.push([earlier(m),n,count]);
  }
  return kept;
}
function verify(views,compared,moves){
  const rows=[],changes=[],present=[],first={},get=(m,t)=>lookup(views,m,2716,t);
  for(const pair of compared){
    const {m,altered,identical}=pair;
    eq(altered.length+identical.length,managed(m).marks.length);
    eq(altered.map(a=>a[1]),names.includes(m)?ages:[],m+' early changes');
    const move=k=>omit(moves.find(r=>r.m===k),'m');
    eq(move(m),move(earlier(m)),m+' unchanged grip, slide and result');
    if(m==='patrol'){
      eq(move(m).entry.hidden,2761);
      eq(lookup(views,m,2910,null).cover,'hidden');
    }
    if(m==='empty'||m==='releaseLeft'){
      const end=m==='empty'?2701:2716;
      eq([move(m).use,move(m).end],[[],[end,'caught','free','listener']]);
      eq(lookup(views,m,end,0).cut,0);
      eq(lookup(views,m,end,85).black,true);
    }
    if(!names.includes(m))continue;
    const retry=m==='again',before=earlier(m);
    eq([move(m).use,move(m).entry.travel,move(m).end],
      [[retry?2692:2679],retry?16:31,[2716,'caught','entering','listener']]);
    for(const key of [m,before]){
      const last=lookup(views,key,2715,null);
      eq([last.cover,last.veil.dark],['entering',1]);
      const samples=views.filter(v=>v.m===key&&v.phase==='caught');
      eq(samples.map(v=>v.lunge),[0,...managed(key).ages]);
      for(const v of samples){
        const [a,b]=v.eyes;
        rows.push([key,v.lunge,v.cut,v.range.map(e=>e.peak),[a.state,b.state],
          [a.seen.strong,b.seen.strong],[a.seen.headStrong,b.seen.headStrong]]);
        if(a.seen.strong&&b.seen.strong)present.push([key,v.lunge]);
      }
      first[key]=present.find(r=>r[0]===key)?.[1]??null;
      for(const t of [22,84]){
        const v=get(key,t);
        assert(!v.black&&v.shown&&v.eyes.every(e=>e.seen.strong>0&&e.seen.headStrong>0),key+' lunge '+t);
      }
      const end=get(key,85);
      eq([end.black,end.veil.dark,end.range.map(e=>e.peak)],[true,1,[0,0]]);
    }
    for(const t of ages){
      const old=get(before,t),now=get(m,t);
      eq(old.raw.map(r=>r.signal),now.raw.map(r=>r.signal),m+' unattenuated '+t);
      eq([old.actor,old.lens,old.head,old.body],[now.actor,now.lens,now.head,now.body]);
      const eyes=now.eyes.map((eye,i)=>{
        const a=old.eyes[i].seen,b=eye.seen;
        assert(now.range[i].peak>old.range[i].peak,m+' '+t+' peak');
        if(a.strong)assert(b.strong&&b.peakSum>=a.peakSum,m+' '+t+' signal');
        return {old:old.range[i].peak,now:now.range[i].peak,signal:[a.strong,b.strong],
          head:[a.headStrong,b.headStrong],contrast:[a.peakSum,b.peakSum]};
      });
      changes.push({m,t,eyes});
    }
    eq(get(before,0).range.map(e=>e.peak),retry?[13,13]:[14,14]);
    if(retry){
      eq(get(m,0).eyes.map(e=>e.state),['outside','outside']);
      eq(get(m,0).cut,round(4/18));
    }else{
      const v=get(m,0);eq(v.cut,0);
      assert(v.eyes.every((e,i)=>e.seen.strong>get(before,0).eyes[i].seen.strong));
    }
  }
  return {rows,changes,first};
}
export async function analyse(w){
  const {visits,views,stats,totals,receipt}=await cloud(w,inspect);
  const kept=archived(w,visits);
  const compared=pairs.map(m=>compare(visits[earlier(m)],visits[m],m));
  const moves=Object.entries(visits).filter(([m])=>!controls.includes(m)).map(([m,v])=>attempt(v,managed(m),cloth));
  const flags={barLoss:[],listenerLoss:[],overlap:[],missing:[],clipped:[],handles:0};
  for(const v of views){
    if(controls.includes(v.m??v.mode))continue;
    for(const [i,e] of v.eyes.entries()){
      const key=[v.m,v.k,v.lunge,i];
      if(e.grip){
        flags.handles++;
        if(!e.grip.seen.changed)flags.missing.push(key);
        if(e.grip.prompt?.lost)flags.barLoss.push(key);
      }
      if(e.words?.lost)flags.listenerLoss.push(key);
      if(e.words?.both)flags.overlap.push(key);
      if(e.crop?.out)flags.clipped.push(key);
    }
  }
  console.log('Preserved',JSON.stringify(kept));
  console.log('Paired',JSON.stringify(compared.map(r=>[r.m,r.packets,r.altered,r.identical.length,r.title])));
  console.log('Findings',JSON.stringify(flags));
  eq([flags.barLoss,flags.listenerLoss,flags.overlap],[[],[],[]]);
  const result=verify(views,compared,moves);
  for(const row of result.rows)console.log('Eyes',JSON.stringify(row));
  console.log('First two-eye sample',JSON.stringify(result.first));
  return {receipt,stats,totals,views,report:{kept,compared,moves,flags,...result}};
}
export async function negatives(w){
  const e=await engine(),test=identity(w),rejected=[];
  async function check(m,cases){
    const v=original(w,'impact500',m),p=managed(m),before=hash(v);
    const clean=await replay(v,p,e,test);eq(clean.packets,p.rows.length+(p.ages?.length??0));
    for(const [name,change] of Object.entries(cases)){
      const copy=structuredClone(v);
      change(copy,t=>take(copy,t),a=>copy.log.find(r=>r.catch?.steps===a));
      assert.notEqual(hash(copy),before,name);
      await assert.rejects(replay(copy,p,e,test),err=>err.code==='ERR_ASSERTION',name);
      rejected.push([m,name]);
    }
    eq(hash(v),before);
  }
  await check('flight',{
    early:(_,q)=>q(2715).veil.cut=0,
    dark:(_,q)=>q(2715).veil.dark=.99,
    held:(_,q,a)=>a(0).veil.cut=17/18,
    drift:(_,q,a)=>a(6).rig.yaw+=1,
    move:(_,q,a)=>a(1).game.x+=.1,
    actor:(_,q,a)=>a(12).actors[2].x+=.1,
    jump:(_,q,a)=>a(4).clock++,
    earlyBlack:(_,q,a)=>a(84).caught.black=true,
    lateBlack:(_,q,a)=>a(85).veil.dark=0,
    offByOne:v=>v.shots.at(-2).age++,
    missing:v=>v.interruption=null,
    incomplete:v=>v.shots.at(-3).frames[0].gl.pop(),
    unmasked:v=>v.shots.find(s=>s.age===1).frames.splice(3,1),
    slide:(_,q)=>q(2679).coats.drawn[0][2]=35.52
  });
  await check('again',{
    height:(_,q,a)=>a(0).veil.cut=0,seat:(_,q,a)=>a(1).veil.dark=0,
    turn:(_,q,a)=>a(4).head.yaw=20,lift:(_,q)=>q(2702).fit.body.lift=0
  });
  await check('patrol',{window:(_,q)=>q(2910).hide.on=false,heading:(_,q)=>q(2761).rig.yaw+=1});
  await check('empty',{invalid:(_,q,a)=>a(0).veil.dark=.2});
  await check('releaseLeft',{extra:(_,q)=>q(2702).coats.drawn[0][2]+=.1});
  console.log('Regression PASS',rejected.length,hash(rejected));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,...args]=process.argv.slice(2);eq(w,'out/work');
  sharp.cache(false);sharp.concurrency(1);
  if(args.length){eq(args,['--guard']);await negatives(w);}
  else{
    const f=join(w,'pixels500.json'),doc=await analyse(w),b=Buffer.from(JSON.stringify(doc)+'\n');
    if(!existsSync(f))writeFileSync(f,b,{flag:'wx',flush:true});
    assert(read(f).equals(b));console.log('Evidence',sha(b),b.length);
  }
}
