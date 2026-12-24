// R651. Inspect the images, not just the projected location of a grip.
// A crop test is not a visibility test. Count the pixels of the handle
// and the Listener independently, in each submitted eye, before/after ink.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {hash,sha,hz,per,rules,map} from './listener-walk.mjs';
import {measure as chase} from './lobby-chase-pixels.mjs';
import {measure as tablet,subject} from './valve-glance-pixels.mjs';
import {original,same,frames,take} from './rail-stride-fit.mjs';
import {earlier} from './valve-glance-live.mjs';
import {pairs,controls,matrix,managed} from './coat-live.mjs';
import {points} from './coat-route.mjs';
import {cloud,identity} from './coat-run.mjs';
import {engine} from './dock-throw-replay.mjs';
import {replay} from './coat-check.mjs';
const eq=assert.deepStrictEqual;
const round=n=>+n.toFixed(6);
const dist=(a,b)=>round(Math.hypot(...a.map((v,i)=>v-b[i])));
const xyz=q=>[q.head.x,q.head.y,q.head.z];
const grip=q=>q.edge?.code==='H21'&&q.edge.mode==='in'&&!!q.bar&&q.game.phase==='free';
const cloth=[[33.1,1.145,35.52],[33.1,1.145,35.36]];
const corner=[cloth[0][0]-.12/2,1.05,cloth[0][2]+.15/2];
eq(dist(corner,points.coat),0);
// Keep the original display range. A mask can report an enemy even
// when the entry cut leaves only a few levels in the whole picture.
function displayRange(rgb,n){
  eq(rgb.length,6*n*n);
  return [0,1].map(e=>{
    let peak=0,lit=0;
    for(let y=0;y<n;y++)for(let k=(2*y+e)*n*3,end=k+n*3;k<end;k+=3){
      const v=Math.max(rgb[k],rgb[k+1],rgb[k+2]);
      peak=Math.max(peak,v);
      if(v)lit++;
    }
    return {peak,lit};
  });
}
const atRest=q=>q.absent?[]:cloth;
export async function measure(p,s,q,b,expected=atRest){
  if(p.mode==='edgeRight')return tablet(p,s,q,b);
  const result=await chase(p,s,q,b);
  if(!p.watchRail)return result;
  const bar=!!grip(q),name=p.mode+' '+s.step;
  eq([!!b.grip,!!b.bareGrip],[bar,bar&&!!b.bare],name);
  // After contact, the body may retain its last focus. The headset
  // only presents a hand target while the night is still in play.
  assert(q.phase==='night'||q.phase==='caught',name);
  if(q.phase==='caught'){
    eq([q.edge,q.bar,q.panel,q.intent.use],[null,null,null,false],name);
    eq(q.coats.drawn,atRest(q),name);
  }
  if(q.game.phase==='free'&&q.game.focus?.kind==='hide'&&q.game.focus.i===20){
    eq(q.coats.drawn,expected(q,p),name);
    eq(bar,q.phase==='night'&&!q.absent,name);
  }
  if(bar){
    eq(q.bar,q.edge.handle,name);
    eq(q.edge.rest,q.grip,name);
    for(const [eye,out] of result.eyes.entries()){
      const {seen,plain,prompt}=subject(b,'Grip',p.eye,eye,[]);
      out.grip={seen,plain,prompt};
    }
  }
  return {...result,veil:q.veil,range:displayRange(b.live,p.eye),
    grip:q.grip,coats:q.coats.drawn,bar:bar?q.bar:null,held:!!q.cur?.held,
    used:q.intent.use,travel:q.cur?.d??null,reach:dist(xyz(q),q.hand),gap:bar?dist(q.hand,q.bar):null};
}

// Compare all the retained image states, including the diagnostic masks.
// Browser startup and wall-clock metadata are not evidence of equal pictures.
export function unchanged(a,b,name){
  for(const k of ['query','iwer','device','eye','card','version','commands','program','first','beats','final'])
    same(a[k],b[k],name+' '+k);
  eq(a.shots.map(x=>x.step),b.shots.map(x=>x.step),name);
  let count=0;
  for(const [i,s] of b.shots.entries()){
    const old=a.shots[i];
    eq(frames(s),frames(old),name+' pictures '+s.step);
    same(s.draw.eyes,old.draw.eyes,name+' lenses '+s.step);
    count+=s.frames.length;
  }
  return [name,b.shots.length,count];
}
// There is no action intent at the title or the first step-zero packet.
// Read every rail packet strictly, including the one at contact.
const steps=v=>v.log.filter(r=>r.game.steps>=2640&&r.intent.use).map(r=>r.game.steps);
function pair(a,b,key){
  const p=managed(key);
  for(const k of ['query','iwer','device','eye','card','version','commands','program','first'])
    same(a[k],b[k],key+' '+k);
  eq(a.log.length,b.log.length,key);
  // The first action request can affect the *next* rules callback.
  // Never demand that entry and a missed pull have the same outcome.
  const limit=p.labels.draw205;
  const through=v=>v.beats.filter(b=>b.step<limit);
  same(through(a),through(b),key+' approach');
  const input=v=>v.log.map(r=>[r.controls,r.game.steps,r.phase]);
  same(input(a),input(b),key+' packet tape');
  const listener=v=>v.beats.map(b=>[b.step,b.awake,b.witness.mode,b.witness.at]);
  const positions=hash(listener(a))===hash(listener(b));
  const common=v=>v.log.filter(r=>r.game.steps<=limit).map(r=>[r.game.x,r.game.z,r.hand,r.head,r.coats,r.actors]);
  same(common(a),common(b),key+' same stance');
  const before=steps(a),now=steps(b),fromGap=p.target==='gap',empty=p.query.seed===666;
  eq([before,now],[!empty&&fromGap?[limit]:[],!empty&&!fromGap?[limit]:[]],key+' requests');
  const compare=b.shots.map((s,i)=>{
    const old=a.shots[i];eq(s.step,old.step,key);
    return [s.step,frames(s).live===frames(old).live];
  });
  return {key,before,now,positions,compare,callbacks:through(a).length};
}
// A bar or its panel could hide the pursuer even when the text doesn't.
// Keep two bits per observation: any contribution and one whose absolute
// change in mean RGB exceeds three levels. Equal totals are not a match
// if different pixels were lost. Never compare unlike lenses as evidence
// for a difference caused by the bar: entry into cover moves the camera.
function signal(n,eye,b,seen){
  const result=Buffer.alloc(n*n);
  let changed=0,strong=0;
  for(let y=0;y<n;y++)for(let x=0,k=3*n*(2*y+eye);x<n;x++,k+=3){
    const r=b.live[k]-b.enemy[k],g=b.live[k+1]-b.enemy[k+1],z=b.live[k+2]-b.enemy[k+2];
    if(!r&&!g&&!z)continue;
    const high=+(Math.abs(r+g+z)>9);
    result[y*n+x]=1+high;changed++;strong+=high;
  }
  eq([changed,strong],[seen.changed,seen.strong]);
  return result;
}
export function visibility(keys=pairs,plan=managed,expected=atRest){
  const prior=new Map(),rows=[];
  const samples=(key,k)=>key+':'+k;
  async function inspect(p,s,q,b){
    const v=await measure(p,s,q,b,expected),m=v.m;
    const key=keys.find(t=>earlier(t)===m||t===m);
    if(!key)return v;
    const id=samples(key,s.step);
    assert(v.both,id+' not held');
    const masks=v.eyes.map((e,i)=>signal(p.eye,i,b,e.seen));
    const pose=hash([v.lens,v.actor,v.body,v.player,v.t,v.phase,v.cover,v.torch,v.veil]);
    if(m===key){
      assert(!prior.has(id));prior.set(id,{masks,pose});return v;
    }
    const live=prior.get(id);assert(live,id);prior.delete(id);
    const matched=pose===live.pose;
    if(s.step<=p.labels.draw205)assert(matched,id+' pose before request');
    const eyes=masks.map((before,i)=>{
      const after=live.masks[i];eq(before.length,after.length);
      let old=0,now=0,lost=0,gained=0,weaker=0,brighter=0;
      for(let j=0;j<before.length;j++){
        const a=before[j],z=after[j];
        old+=+(a>0);now+=+(z>0);
        if(a&&!z)lost++;
        if(!a&&z)gained++;
        if(a===2&&z<2)weaker++;
        if(a<2&&z===2)brighter++;
      }
      eq(old-lost+gained,now);
      return matched?{old,now,lost,gained,weaker,brighter}:{old,now};
    });
    rows.push({key,k:s.step,matched,eyes});return v;
  }
  function result(){
    eq(prior.size,0);eq(rows.length,keys.reduce((s,k)=>s+plan(k).marks.length,0));
    const exact=rows.filter(r=>r.matched),eyes=exact.flatMap(r=>r.eyes);
    const summary={matched:exact.length,different:rows.length-exact.length,
      present:eyes.filter(e=>e.old||e.now).length,
      lost:eyes.reduce((n,e)=>n+e.lost,0),weaker:eyes.reduce((n,e)=>n+e.weaker,0),
      gained:eyes.reduce((n,e)=>n+e.gained,0),brighter:eyes.reduce((n,e)=>n+e.brighter,0)};
    return {summary,rows};
  }
  return {inspect,result};
}
// A squeeze, motion toward a hiding spot and reaching cover are three
// different events. Check every recorded body position, including the
// last one if contact interrupts a slide. Do not infer an escape from
// the bar, a fade or even arrival at the destination before a rules tick.
function entryPath(v,p,use){
  const rows=v.log.filter(q=>q.game.steps>=p.labels.close);
  if(!use.length){
    assert(rows.length&&rows.every(q=>q.game.phase==='free'),p.mode+' unexpected entry');
    return null;
  }
  eq(use.length,1,p.mode);
  const {x,y:z}=map.hides.find(h=>h.code==='H21');
  const first=take(v,use[0]).game,off=per*Math.ceil(first.steps/per);
  const span=rules.player.hideEnter*hz,covered=off+per*Math.ceil(rules.player.hideEnter/rules.dt);
  assert(Number.isInteger(span)&&first.steps<off);
  const samples=rows.filter(q=>q.game.steps>off);
  assert(samples.length,p.mode+' no entry sample');
  for(const {game:g} of samples){
    const u=Math.min(1,(g.steps-off)/span);
    const at=[first.x+(x-first.x)*u,first.z+(z-first.z)*u];
    const label=p.mode+' body at '+g.steps;
    assert(Math.hypot(g.x-at[0],g.z-at[1])<1e-6,label);
    eq(g.phase,g.steps>covered?'hidden':'entering',label);
  }
  return {samples:samples.length,travel:Math.min(span,samples.at(-1).game.steps-off),span,
    hidden:samples.find(q=>q.game.phase==='hidden')?.game.steps??null};
}
export function attempt(v,p,expected=atRest){
  const at=tag=>take(v,p.labels[tag]);
  const c=at('close'),f=at(p.attempt==='short'?'draw199':'draw205'),last=v.log.at(-1);
  const trip=[c,f].map(q=>dist(q.hand,xyz(q)));
  const contact=c.cur?.held??false;
  // The XR overlay is not the hanging room geometry. Verify the two
  // separately. A 205 mm hand slide stops the bar at the 200 mm limit.
  const panelAt=q=>{
    if(p.query.seed===666){
      eq([q.coats.drawn,q.bar,q.panel,q.cur],[[],null,null,null],p.mode);
      return null;
    }
    eq(q.coats.drawn,expected(q,p),p.mode+' room props');
    eq(q.bar,q.cur.handle,p.mode+' edge');
    const [x,y,z]=q.bar,dir=q.cur.way[2],panel=q.panel;
    eq([round(panel.wide+q.cur.d),panel.turn],[.36,-90*dir],p.mode+' panel');
    eq(dist(panel.at,[x,y,z+dir*panel.wide/2]),0,p.mode+' join');
    return [round(q.cur.d),round(panel.wide),q.cur.spent];
  };
  const overlay=[c,f].map(panelAt);
  const path=[50,100,150,199,205].filter(mm=>p.labels['draw'+mm]!=null).map(mm=>{
    const q=at('draw'+mm),a=panelAt(q);
    if(!a)return null;
    const moved=q.cur.held&&p.sign===q.cur.way[2]?Math.min(mm,200):0;
    eq(a,[moved/1000,(360-moved)/1000,moved===200],p.mode+' at '+mm);
    return a[0];
  });
  const release=at('release'),reset=panelAt(release);
  if(reset){
    eq([release.cur.held,release.cur.spent,release.intent.use],[false,false,false],p.mode+' release');
    if(path.at(-1)>0)assert(reset[0]<path.at(-1),p.mode+' return');
  }
  if(f.intent.use)eq(overlay[1],[.2,.16,true],p.mode+' stop');
  if(p.attempt==='short')eq(overlay[1],[.199,.161,false],'not yet');
  const use=steps(v),entry=entryPath(v,p,use);
  return {m:p.mode,hand:p.hand,seed:p.query.seed,stand:p.stand,sign:p.sign,contact,trip,
    overlay,path,reset,
    arc:round(f.hand[2]-c.hand[2]),gripToCoat:dist(c.grip,corner),handToGrip:dist(c.hand,c.grip),
    use,entry,
    enter:v.log.find(r=>r.game.phase==='entering')?.game.steps??null,
    end:[last.game.steps,last.phase,last.game.phase,last.result?.caughtBy??null]};
}
function decisions(report){
  const get=m=>report.moves.find(a=>a.m===m);
  for(const m of matrix){
    const a=get(m),yes=a.sign===1;
    eq([a.contact,a.gripToCoat,a.handToGrip,a.use,a.end],
      [true,0,0,yes?[a.stand==='entry'?2679:2684]:[],[m==='patrol'?3540:2910,'night',yes?'hidden':'free',null]],m);
  }
  for(const m of ['easyLeft','easyRight']){
    const a=get(m);
    eq([a.contact,a.use,a.end],[true,[2684],[2910,'night','hidden',null]],m);
    assert(a.handToGrip>0&&a.handToGrip<.14,m);
    const direct=get(m==='easyLeft'?'near':'rightNear');
    assert(a.trip.every((d,i)=>d<direct.trip[i]),m+' shorter');
  }
  for(const m of ['short','miss','empty','oldEmpty'])eq(get(m).use,[],m);
  eq(get('again').use,[2692]);eq(get('late').use,[2709]);
  for(const a of report.moves){
    if(a.seed===1180)eq(a.end,[2716,'caught',a.use.length?'entering':'free','listener'],a.m);
    if(a.seed===666)eq(a.end,[2701,'caught','free','listener'],a.m);
  }
}
export async function analyse(w){
  const audit=visibility();
  const {visits,views,stats,totals,receipt}=await cloud(w,audit.inspect);
  const sight=audit.result();
  const kept=controls.map(m=>unchanged(original(w,'stride497',m),visits[m],m));
  kept.push(unchanged(visits.oldEmpty,visits.empty,'empty'));
  const compared=pairs.map(m=>pair(visits[earlier(m)],visits[m],m));
  // The matched poses of the six same-input pairs have no Listener
  // signal. They cannot prove it remains visible. Add a positive control:
  // two different pulls that both succeed, at the same instant of contact.
  const caught=m=>{
    const frame=views.filter(v=>v.m===m&&v.k===2716);
    eq(frame.length,1,m);
    const [v]=frame;
    eq([v.phase,v.cover,v.veil.dark,v.range.map(r=>r.peak)],['caught','entering',17/18,[14,14]],m);
    eq(v.eyes.length,2);assert(v.eyes.every(e=>e.seen.strong>0),m);
    const shots=visits[m].shots.filter(s=>s.step===v.k);eq(shots.length,1,m);
    const images=shots[0].frames.map(f=>[f.mode,f.rgb]);
    eq(images.map(([name])=>name),['live','held','enemy','again'],m);
    eq(images[0][1],v.live);assert.notEqual(images[2][1],v.live,m);
    return [v.lens,v.actor,v.body,v.player,v.t,v.phase,v.cover,v.torch,v.veil,v.eyes,images];
  };
  eq(caught('oldGap'),caught('flight'),'same contact after successful pulls');
  const moves=Object.entries(visits).filter(([m])=>!controls.includes(m)).map(([m,v])=>attempt(v,managed(m)));
  const flags={handles:0,missing:[],barLoss:[],listenerLoss:[],clipped:[],overlap:[],headOverlap:[],states:{}};
  for(const v of views){
    if(controls.includes(v.m??v.mode))continue;
    assert(v.both,v.m+' moving drift');
    for(const [i,e] of v.eyes.entries()){
      const id=[v.m,v.k,i],w=e.words,g=e.grip;
      flags.states[e.state]=(flags.states[e.state]??0)+1;
      if(g){
        flags.handles++;
        if(!g.seen.changed)flags.missing.push([...id,g.plain.changed]);
        if(g.prompt?.lost)flags.barLoss.push([...id,g.prompt.lost]);
      }
      if(w?.lost)flags.listenerLoss.push([...id,w.lost]);
      if(w?.both)flags.overlap.push([...id,w.both]);
      if(w?.head)flags.headOverlap.push([...id,w.head]);
      if(e.crop?.out)flags.clipped.push([...id,e.crop.out]);
    }
  }
  const report={kept,compared,moves,flags,sight};
  decisions(report);
  for(const k of [2761,2910,3540]){
    const pose=take(visits.patrol,k);
    eq([pose.phase,pose.game.phase,pose.actors[2].mode],['night','hidden','patrol'],'long patrol '+k);
  }
  console.log('Preserved',JSON.stringify(kept));
  console.log('Pairs',JSON.stringify(compared));
  console.log('Findings',JSON.stringify(flags));
  console.log('Matched sight',JSON.stringify(sight.summary));
  return {receipt,stats,totals,views,report};
}
// Corrupt independent in-memory copies of accepted witnesses. Each clean
// trace must pass first. None of these calls obtains or changes a frame.
export async function negatives(w){
  const e=await engine(),test=identity(w),root=join(w,'coat498-cloud');
  const receipt=JSON.parse(read(join(root,'receipt.json'))),rejected=[];
  async function check(m,cases){
    const key=m+'/visit.json.gz',zip=read(join(root,key)),v=JSON.parse(gunzipSync(zip));
    eq([zip.length,sha(zip)],receipt.entries[key]);
    const p=managed(m),before=hash(v),clean=await replay(v,p,e,test);
    eq(clean.packets,p.rows.length);
    for(const [name,change] of Object.entries(cases)){
      const copy=structuredClone(v);
      change(copy,key=>take(copy,p.labels[key]));
      assert.notEqual(hash(copy),before,name);
      await assert.rejects(replay(copy,p,e,test),err=>err.code==='ERR_ASSERTION',name);
      rejected.push([m,name]);
    }
    eq(hash(v),before,m+' untouched');
  }
  await check('flight',{
    seed:v=>v.first.seed=621,
    earlyWake:v=>v.beats[119].awake=['listener'],
    pursuit:v=>v.beats[158].witness.mode='patrol',
    jump:(_,q)=>q('close').game.x+=.1,
    rest:(_,q)=>q('close').cur.rest=points.gap,
    changeHand:(_,q)=>q('close').hand[0]+=.01,
    sign:(_,q)=>q('close').cur.way[2]=-1,
    earlyUse:(_,q)=>q('draw199').intent.use=true,
    noUse:(_,q)=>q('draw205').intent.use=false,
    noCapture:v=>v.interruption=null,
    oneEye:v=>v.shots[0].frames[0].gl.pop(),
    omitted:v=>v.shots[0].frames[0].draws.omit=true
  });
  await check('empty',{
    borrowed:(_,q)=>q('close').absent=false,
    fake:(_,q)=>q('close').coats.drawn=cloth
  });
  await check('again',{sticky:(_,q)=>q('recover3').cur.held=true});
  await check('patrol',{hidden:(_,q)=>q('t2910').game.phase='free'});
  console.log('Regression PASS',rejected.length,hash(rejected));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,...rest]=process.argv.slice(2);eq(w,'out/work');
  sharp.cache(false);sharp.concurrency(1);
  if(rest.length){
    eq(rest,['--guard']);await negatives(w);
  }else{
    const f=join(w,'pixels498.json'),doc=await analyse(w),b=Buffer.from(JSON.stringify(doc)+'\n');
    if(!existsSync(f))writeFileSync(f,b,{flag:'wx',flush:true});
    assert(read(f).equals(b));console.log('Evidence',sha(b),b.length);
  }
}
