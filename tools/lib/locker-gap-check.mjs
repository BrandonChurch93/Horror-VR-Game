// R594. Compare an absent input source, missing poses and uninterrupted
// controller travel. A missing source has no pad sample; it isn't an open
// hand. Compare raw inputs up to and including the first two return samples.
// node tools/lib/locker-gap-check.mjs OLD_LEFT OLD_RIGHT [NEW_LEFT NEW_RIGHT]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {load} from './cover-audit.mjs';
import {common,transition,rules,near,angle,same} from './hiding-first.mjs';
import {hands,opposite,plan} from './cover-plan.mjs';
import {observe,script,choose,prior,tests} from './locker-gap-live.mjs';
import {program} from './cover-sample.mjs';
import {sha,hash} from './listener-walk.mjs';
import {unpack} from './van-xr-pixels.mjs';

const eq=assert.deepEqual;
function sample(f,hand,offset,save){
  const gone=f.missing==='source',noRay=['ray','both'].includes(f.missing);
  const noGrip=['grip','both'].includes(f.missing);
  eq(f.pad,{connected:!gone,sources:gone?[opposite(hand)]:hands,
    squeeze:gone?null:f.squeeze,physical:gone?0:f.squeeze,same:!gone,visibility:'visible'});
  eq(f.hands,gone||noRay?1:2);
  if(gone)eq(f.trace,{grip:[],ray:[]});
  else{
    for(const kind of ['grip','ray']){
      const a=f.trace[kind];eq(a.length,1);
      if(kind==='grip'?noGrip:noRay)eq(a,[null]);
      else same(a[0],kind==='ray'?f.pos:f.pos.map((v,i)=>v+offset[i]));
    }
  }
  eq([f.draws.omit,f.draws.error,f.draws.canvas>0,f.draws.skipped>0],[!save,0,save,!save]);
}
async function inspect(c,config,old){
  const {v,part,visit}=c,{rows,hand,photos,times:t,eye}=config;
  if(!old){
    assert(v.summary.game!==prior.game&&v.summary.tree!==prior.tree&&v.summary.js!==prior.js);
    eq(v.summary.files,prior.files);
  }
  common(v,config,old?prior:v.summary);
  eq([v.program,v.base,v.hook],[sha(script(config)),sha(program(config)),sha(observe.toString())]);
  eq(v.program,'e7dc31859a0d057d886d7f700fa9ba0030a1764e389dc843a3fe6bb86ecd3a40');
  eq([config.suite,config.seed,eye,v.views],['gap',1,640,[]]);
  const attempts=[],frames=new Map(),requests=[],events=[],pictures=[],bad=[];
  let step=0,count=v.begin.frame,pulses=0,skipped=0;
  for(const [i,r] of rows.entries()){
    const a=v.visits[i],{log}=a,by=Object.fromEntries(log.map(f=>[f.key,f]));
    eq([a.code,a.hand,a.open,a.absent,a.auto,a.id],['H22',hand,true,false,true,'h22-'+tests[i]]);
    eq(Object.keys(by).length,log.length);angle(a.aim.look,r.out);
    eq(by.offer.focus,{kind:'hide',i:r.i});same([by.offer.x,by.offer.z],r.stand);
    for(const f of log){
      const label=a.id+'-'+f.key;
      assert(!frames.has(label));frames.set(label,f);
      step+=f.n;
      eq([f.step,f.asked,f.frame,f.trigger,f.steer],[step,step,++count,0,0]);
      assert(Number.isInteger(f.n)&&f.n>=0&&f.n<=60&&f.t<t.wake);
      sample(f,hand,v.begin.offset,photos.includes(label));
      if(f.draws.omit)skipped++;
      if(f.missing!==null)assert(f.key.endsWith('-lost'));
    }
    for(const mode of ['in','out']){
      const enter=mode==='in',at=k=>by[mode+'-'+k],trial=enter?a.entry:a.exit;
      const d=enter?r.need:r.push,kind=tests[i],ready=at('ready'),half=at('half'),begin=at('begin');
      const gap=at('lost'),back=at('returned'),closed=at('closed');
      const desired=kind==='intact',expected=desired||old&&['gone','both','ray'].includes(kind);
      const phase=enter?'free':'hidden',moving=enter?'entering':'exiting';
      eq([trial.kind,trial.base,trial.continued],[kind,pulses,expected]);
      const mask=kind==='step'||kind==='gone'?'source':desired?null:kind;
      eq([gap.n,gap.missing,back.n,back.missing,closed.n,closed.missing],[Number(kind==='step'),mask,1,null,1,null]);
      eq([half.step,gap.step,back.step,closed.step],[begin.step+1,half.step+gap.n,gap.step+1,gap.step+2]);
      eq([ready.squeeze,begin.squeeze,begin.edge.held,half.squeeze,half.edge.held],[0,1,true,1,true]);
      near(begin.edge.d,0);near(half.edge.d,d/2);same(gap.pos,half.pos);
      const point=travel=>ready.edge.rest.map((x,i)=>x+ready.edge.way[i]*travel);
      same(half.hand,point(d/2));same(back.hand,point(d+.002));same(closed.hand,back.hand);
      eq([half.pulses,gap.pulses,back.pulses,closed.pulses],[pulses,pulses,pulses+Number(expected),pulses+Number(expected)]);
      for(const f of [gap,back,closed]){
        eq([f.squeeze,f.button,f.edge.mode,f.phase],[1,true,mode,expected&&f.step>=trial.acceptance?moving:phase]);
        angle(f.look,enter?r.look:r.out);
      }
      eq([back.edge.held,closed.edge.held,back.use,closed.use],[expected,expected,expected,false]);
      if(!expected){
        const release=at('cancel'),fresh=at('fresh');
        assert(closed.edge.d<back.edge.d&&back.edge.d<half.edge.d);
        eq([release.n,release.squeeze,release.phase,release.pulses,release.edge.held],[2*t.period,0,phase,pulses,false]);
        eq([fresh.squeeze,fresh.edge.held,fresh.pulses],[1,true,pulses]);
        near(release.edge.d,0);near(fresh.edge.d,0);
        same(fresh.hand,ready.hand);same(at('finish').hand,back.hand);
      }else{
        eq([at('cancel'),at('fresh'),at('finish')],[undefined,undefined,undefined]);
        near(back.edge.d,d);near(closed.edge.d,d);
      }
      const sent=expected?back:at('finish');
      eq(log.filter(f=>f.key.startsWith(mode+'-')&&f.use).map(f=>f.key),[sent.key]);
      transition({mode,r,by,t,trial,sent,requests,events});pulses++;
      if(!desired&&back.use)bad.push([kind,mode]);
      const controls=[ready,begin,half,gap,back,closed].map(f=>[f.key,f.n,f.pos,f.pad,f.trace,f.missing,f.squeeze,f.trigger,f.steer]);
      attempts.push({hand,mode,kind,continued:back.use,afterGap:+(back.edge.d*1000).toFixed(3),
        sent:sent.key,step:sent.step-1,event:trial.finish-1,input:hash(controls)});
    }
    eq(log.filter(q=>q.use).length,2);
  }
  rules(v,t,step,requests,events);
  for(const s of v.shots){
    const f=frames.get(s.label),[pic]=s.frames;
    eq([s.frames.length,s.step,pic.frame,pic.rig],[1,f.step,f.frame,f.rig]);
    const [data]=await unpack(s,part,eye);assert(data.some(a=>a>0));
    pictures.push({label:s.label,rgb:sha(data),whole:f.bounds.map(r=>r.whole)});
  }
  c.complete();
  eq([bad.length,pulses,attempts.length,skipped+photos.length],[old?6:0,12,12,frames.size]);
  return {visit,hand,old,step,samples:frames.size,skipped,rules:v.events.length,requests:v.requests.length,
    bad,fresh:attempts.filter(a=>!a.continued).length,intact:attempts.filter(a=>a.kind==='intact'&&a.continued).length,
    attempts,pictures};
}
export async function compare(dirs){
  assert([1,2,4].includes(dirs.length));
  const p=await plan(),runs=[],records=[];
  for(const [i,dir] of dirs.entries()){
    const capture=load(dir),{v}=capture;
    const r=await inspect(capture,choose(p,hands[i%2]),i<2);
    if(i%2)eq(v.summary,records[i-1].summary);
    if(i>=2){
      const other=records[i-2],a=runs[i-2];
      eq(v.begin,other.begin);eq(v.config,other.config);
      const assets=v=>v.requests.filter(q=>q.key!=='index.html'&&q.key!==v.summary.asset).map(q=>q.key+' '+q.hash).sort();
      eq(assets(v),assets(other));
      eq(r.attempts.map(b=>b.input),a.attempts.map(b=>b.input));
      for(const [k,b] of r.pictures.entries()){
        const y=a.pictures[k];eq(b.label,y.label);
        // Different time after a refused pull, so only pin the common
        // starting pose and the missing-source frame to exact RGB.
        if(/in-(half|lost)$/.test(b.label))eq(b.rgb,y.rgb);
        if(/-(returned|closed)$/.test(b.label))assert(b.rgb!==y.rgb,b.label);
      }
    }
    records.push(v);runs.push(r);
  }
  return {runs,hash:hash(runs)};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const {runs,hash}=await compare(process.argv.slice(2));
  for(const {attempts,pictures,...r} of runs){
    console.log('Run',JSON.stringify(r));
    for(const q of attempts)console.log('Action',JSON.stringify({old:r.old,...q}));
    for(const img of pictures)console.log('Picture',JSON.stringify({old:r.old,hand:r.hand,...img}));
  }
  console.log('Gap comparison',hash);
  process.exit(0);
}
