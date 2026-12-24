// R658. Measure what actually reached the two eyes. Do not treat the
// Listener's position, a brighter room or its sound as a visible catch.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {original,frames,same,omit} from './rail-stride-fit.mjs';
import {earlier} from './valve-glance-live.mjs';
import {measure as rail} from './coat-pixels.mjs';
import {sample as sheets} from './refuge-pixels.mjs';
import {blend} from './impact-pixels.mjs';
import {cloth} from './impact-check.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {layers,opening} from './veil-check.mjs';
import {visibility} from './veil-pixels.mjs';
import {cloud} from './shroud-run.mjs';
import {base,pairs,managed,stops} from './shroud-live.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,round=x=>+x.toFixed(6),fade=hz*XR.dark.cut;
const kinds=['live','shell','scenery','both','loose','structure'];
const counts=(v,k)=>v.eyes.map(e=>e.seen[k]);
const at=(list,m,k,age=0)=>{
  const a=list.filter(x=>x.m===m&&x.k===k&&x.age===age);
  eq(a.length,1,[m,k,age].join(':'));return a[0];
};
// Every comparison uses two images with the same background, at
// the same pose. These omissions are never shown to the player.
function patrol(p,s,q,b,v){
  const audit=layers(s,q,p);
  if(!audit)return null;
  eq([base(p.mode),q.player.hidden,q.game.hidden,q.mode??q.actors[2].mode],
    ['hide','H4',3,'patrol']);
  const eyes=v.eyes.map((e,i)=>{
    const pairs={};
    for(const key of kinds){
      const off=key==='live'?'enemy':key+'Enemy';
      pairs[key]=compareEye(b[key],b[off],p.eye,i,s.head[i]);
    }
    eq(omit(pairs.live,'coarse','headPeakSum','rgb'),e.seen);
    return {pairs,restored:visibility(pairs,'changed'),strong:visibility(pairs,'strong')};
  });
  return {audit,eyes,at:q.figures[2].at,room:q.actors[2].room??null};
}
export async function inspect(p,s,q,b){
  const m=base(p.mode),id=[p.mode,s.step,s.age??0].join(':'),k=s.step;
  eq([p.eye,k,s.clock,s.age??0,q.count],[640,q.game.steps,q.clock,q.catch?.steps??0,s.frames[0].frame],id);
  assert(b.live.equals(b.held)&&b.live.equals(b.again),id+' live redraw');
  const v=p.watchSheets?await sheets(p,s,q,b):await rail(p,s,q,b,cloth);
  eq([v.m,v.k,v.live],[p.mode,k,s.frames[0].rgb],id);
  v.age=s.age??0;v.dark=round(q.veil.dark);v.cut=round(q.veil.cut);
  v.black=q.caught?.black??false;v.pose=hash([q.head,q.rig,q.controls,q.fit.body,s.rig,s.draw.eyes]);
  const measure=!!p.measure&&q.phase==='caught'&&v.age<17;
  eq([!!b.unveiled,!!b.unveiledEnemy],[measure,measure],id);
  if(measure){
    eq([q.game.phase,q.game.hidden,q.fit.body.dark,q.veil.edge,v.black,!!q.prompt],
       ['entering',m==='early'?3:20,0,0,false,false],id);
    v.raw=v.eyes.map((e,i)=>{
      const withActor=blend(b.live,b.unveiled,p.eye,i,q.veil.dark);
      const without=blend(b.enemy,b.unveiledEnemy,p.eye,i,q.veil.dark);
      const signal=compareEye(b.unveiled,b.unveiledEnemy,p.eye,i,s.head[i]);
      eq(signal.projected,e.seen.projected,id);
      if(!signal.changed)eq(e.seen.changed,0,id);
      if(e.state==='outside')eq([signal.projected,signal.changed],[0,0],id);
      if(!v.dark)eq(omit(signal,'coarse','headPeakSum','rgb'),e.seen,id);
      return {withActor,without,signal};
    });
  }
  if(v.dark===1){
    assert(b.live.every(x=>x===0),id+' incomplete cut');
    eq(counts(v,'changed'),[0,0],id);
  }
  if(p.watchSheets)v.study=patrol(p,s,q,b,v);
  return v;
}
// R653 sampled +84 before black. The two R658 cloakroom controls
// sampled +82 instead. Both reach full black at +85, but their hidden
// rig and derived mask differ from R653. Pin BOTH signatures separately.
// Neither is counted as a matched historical pose. The two R658 clients
// must still agree with one another at every mark, including +85.
const blackHistory={
  flight:['fd5464941614808e14b57cbcee43392b44bc9b8ab85fdf6b2ba1d9913d515d6f',
          'b170015e2bc1fe550a5f0bebe34bb62931ef68ae1d8ff7ca9f07cef1aafba9d8'],
  again:['5500160e9457842055f0b13d5202a45b6a59c7fa2409badc288971d0e925a480',
         '200a6e1a10efd5e19c2d46803ef7896875d06500c668808877ca1d19b97c560e']
};
function blackControl(m,prev,v,t,s){
  same(t.draw.eyes,s.draw.eyes,m+' black lens');
  const black=sha(Buffer.alloc(v.eye*v.eye*2*3));
  for(const [i,p,f] of [[0,prev,t],[1,v,s]]){
    const row=p.log[f.index];
    eq([f.step,f.age,p.shots[p.shots.indexOf(f)-1].age,row.caught.black,row.veil.dark],
       [2716,85,i===0?84:82,true,1]);
    eq(hash([f.draw.eyes,f.rig,f.head]),blackHistory[m][i]);
    eq(f.frames.map(x=>x.mode),['live','held','enemy','again']);
    for(const channel of f.frames)eq(channel.rgb,black);
  }
}
// Match only the marks actually shared with the previous T4 recording.
// A new catch age is not a new game step. Renderer and build must agree.
function history(w,visits){
  return pairs.map(m=>{
    const bank=['probe','flight','again'].includes(m)?'impact500':'refuge504';
    const prev=original(w,bank,m),v=visits[earlier(m)];
    for(const key of ['summary','card','version','eye','device','query','commands','first','beats'])
      same(v[key],prev[key],m+' '+key);
    let poses=0,channels=0,blackOnly=0;
    for(const s of v.shots){
      const old=prev.shots.filter(t=>t.step===s.step&&t.age===s.age);
      if(!old.length)continue;
      eq(old.length,1);const t=old[0],id=m+' '+s.step+'+'+(s.age??0);
      if(Object.hasOwn(blackHistory,m)&&s.step===2716&&s.age===85){
        blackControl(m,prev,v,t,s);blackOnly++;continue;
      }
      same([t.draw.eyes,t.rig,t.head],[s.draw.eyes,s.rig,s.head],id+' same lens and pose');
      const a=frames(t),b=frames(s);
      for(const [key,value] of Object.entries(a)){
        eq(b[key],value,id+' '+key);channels++;
      }
      poses++;
    }
    eq(blackOnly,+Object.hasOwn(blackHistory,m));
    assert(poses>0);return {m,bank,poses,channels,blackOnly};
  });
}
export function report(views){
  const moment=(m,k,t)=>at(views,m,k,t);
  const pick=(m,t)=>moment(m,8611,t);
  const rows=[],cover=[],clips=[],overlap=[],grip=[];
  const run=m=>views.filter(v=>v.m===m);
  for(const m of pairs){
    const a=run(earlier(m)),b=run(m),marks=managed(m).marks;
    eq(a.map(v=>v.k),marks);eq(b.map(v=>v.k),marks);
    for(const [i,r] of b.entries()){
      const t=a[i],id=m+' '+r.k+'+'+r.age;
      for(const key of ['pose','lens','actor','phase','cover','age','mode','black','held','used','hand'])
        eq(t[key],r[key],id+' '+key);
      const changed=m==='early'&&r.phase==='caught'&&r.age<fade-5;
      eq(r.live!==t.live,changed,id+' player image');
      if(!changed)eq(r.eyes,t.eyes,id+' sight');
      if(t.raw)eq(t.raw.map(z=>z.signal),r.raw.map(z=>z.signal),id+' unmasked');
      if(m==='early'&&r.phase==='caught'){
        const old=round(Math.max(0,1-(r.age+5)/fade));
        eq([t.cut,r.cut,t.dark,r.dark],[old,0,r.black?1:old,r.black?1:0],id);
        const before=counts(t,'strong'),after=counts(r,'strong');
        const headBefore=counts(t,'headStrong'),headAfter=counts(r,'headStrong');
        rows.push([r.age,t.dark,r.dark,before,after,headBefore,headAfter]);
        for(const e of [0,1]){
          if(changed){
            assert(r.range[e].peak>t.range[e].peak,id);
            assert(r.eyes[e].seen.peakSum>=t.eyes[e].seen.peakSum,id);
          }
          if([6,12].includes(r.age))assert(after[e]>before[e],id+' body');
          if(r.age===12)assert(headAfter[e]>headBefore[e],id+' head');
        }
      }
      for(const [e,eye] of r.eyes.entries()){
        if(eye.crop?.out)clips.push([m,r.k,e,eye.crop.out,eye.crop.all]);
        if(eye.words?.both)overlap.push([m,r.k,e,eye.words.both,eye.words.lost,eye.words.lostHead]);
        if(eye.grip)grip.push([m,r.k,e,eye.grip.seen.strong,eye.grip.prompt?.lost??0]);
      }
      if(r.study){
        eq(omit(t.study,'audit'),omit(r.study,'audit'),id+' scenery');
        for(const [e,x] of r.study.eyes.entries())cover.push([r.k,e,x.restored,x.strong,
          ...kinds.map(k=>[x.pairs[k].changed,x.pairs[k].strong,x.pairs[k].headStrong])]);
      }
    }
  }
  eq(cover.map(c=>c[0]),stops.flatMap(k=>[k,k]));
  for(const age of [0,1])eq(pick('early',age).eyes.map(e=>e.state),['outside','outside']);
  const at6=pick('early',6),at12=pick('early',12);
  eq(counts(at6,'headStrong'),[0,0]);
  assert(counts(at12,'headStrong').every(x=>x>0));
  eq([pick('early',84).black,pick('early',85).black,pick('early',85).dark],[false,true,1]);
  for(const m of ['flight','again'])eq(moment(m,2716,85).black,true);
  eq([moment('hide',8580).used,moment('palm',8580).used,moment('hide',9436).cover,moment('palm',9436).cover],
     [true,false,'hidden','free']);
  eq(overlap.filter(x=>x[0]==='sprint').map(x=>[x[1],x[2],x[4],x[5]]),[[8066,0,9,0],[8066,1,8,0]]);
  eq(clips.filter(x=>x[0]==='sprint').map(x=>[x[1],x[2],x[3]]),[[8081,0,2201],[8081,1,1211]]);
  const first=key=>rows.find(r=>r[key].every(n=>n>0))?.[0]??null;
  return {rows,first:{was:first(3),now:first(4),headWas:first(5),headNow:first(6)},cover,kinds,clips,overlap,grip};
}
export async function analyse(w='out/work'){
  const {receipt,stats,totals,views,visits,pairs:matched}=await cloud(w,inspect);
  const kept=history(w,visits),result=report(views);
  eq([totals.logs,totals.shots,totals.drift,views.length],[14,134,0,134]);
  return {receipt,stats,totals,kept,matched,report:result,views,opening:opening('H4')};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...more]=process.argv.slice(2);eq(more,[]);assert(['scan','write','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const out=await analyse(),file='out/work/pixels505.json';
  console.log('Archived',JSON.stringify(out.kept));
  for(const [k,v] of Object.entries(out.report))console.log(k,JSON.stringify(v));
  const b=Buffer.from(JSON.stringify(out)+'\n');
  if(op==='write'){
    const t=fs.statfsSync('.');assert(t.bavail*t.bsize>2101248*1024+b.length+65536);
    fs.writeFileSync(file,b,{flag:'wx',flush:true});
  }
  if(op!=='scan')eq(fs.readFileSync(file),b);
  console.log('Evidence',sha(b),b.length);
}
