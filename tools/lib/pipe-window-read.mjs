// Verify saved title-to-alarm visits. No browser launch here. Recompile the
// pinned package in memory and check each response against its own bytes.
// node tools/lib/pipe-window-read.mjs (alarm|quiet|flee|late|return|PLAN.json) DIR [PLAN DIR ...]
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join,basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {BODY_HZ as hz,BODY_PER_RULE as period} from '../../src/core/time.js';
import {sha,digest,size} from './locker-night.mjs';
import {checkPCM} from './noise-speakers.mjs';
import {compile} from './stride-live.mjs';
import {pin,alarm,planFor,schedule} from './pipe-window-live.mjs';
import {replay,reading,rules} from './pipe-window-replay.mjs';
const eq=assert.deepEqual,{width,height}=size,plain=o=>JSON.parse(JSON.stringify(o));
const serial=v=>/^[0-9a-f]{64}$/.test(v);
const piece=(f,keys)=>Object.fromEntries(keys.map(k=>[k,f[k]]));
// V8 on the two platforms can differ in the last bits of a trig result.
// Keep all discrete values and all object keys exact.
function same(got,want,where){
  if(got===want)return;
  if(typeof want==='number'&&!Number.isInteger(want)){
    assert(Number.isFinite(got)&&Math.abs(got-want)<1e-8,where+' '+got+' vs '+want);
  }else if(want&&typeof want==='object'){
    eq(Object.keys(got).sort(),Object.keys(want).sort(),where);
    for(const k of Object.keys(want))same(got[k],want[k],where+'.'+k);
  }else eq(got,want,where);
}

// The sparse receipt contains the on and off values, not a JPEG comparison.
// Independently enumerate its strictly increasing set of changed pixels.
export function pixels(b){
  eq(b.length%10,0);
  let last=-1,max=0,x0=width,x1=-1,y0=height,y1=-1,total=0;
  const bins=[0,0,0,0,0,0,0,0,0];
  for(let j=0;j<b.length;j+=10){
    const p=b.readUInt32LE(j);assert(p>last&&p<width*height);last=p;
    const x=p%width,y=Math.floor(p/width);
    x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
    let d=0;
    for(let i=0;i<3;i++)d=Math.max(d,Math.abs(b[j+4+i]-b[j+7+i]));
    assert(d>0);max=Math.max(max,d);total+=d;
    for(let i=0;i<bins.length;i++)if(d>=2**i)bins[i]++;
  }
  return {count:b.length/10,max,box:b.length?[x0,y0,x1,y1]:null,total,bins};
}
export function speaker(z){
  const {facts:f,log:{beats},audio:{starts,stops,buffers}}=z;
  const count=beats.length;
  eq([f.steps,f.earSteps,f.on,f.made,f.missing,f.unknown,f.refused,f.takes],
    [count,count,true,true,[],[],[],[]]);
  assert(f.rate>0&&f.level>0);
  eq(z.bank,{count:f.cues,done:1,unknown:0,untrusted:0,workers:1});
  eq(z.log.bank,z.bank);eq(z.log.unmapped??0,0);
  const use={},names=new Map();
  for(const [id,s] of starts.entries()){
    eq([s.id,s.state],[id,'running']);
    assert(s.cue&&s.step>0&&s.step<=count+1&&s.rate>0&&Number.isFinite(s.args[0]));
    assert(Number.isFinite(s.now)&&(!id||(s.step>=starts[id-1].step&&s.now>=starts[id-1].now)));
    if(names.has(s.buffer))eq(s.cue,names.get(s.buffer));
    names.set(s.buffer,s.cue);
    const b=buffers[s.buffer];checkPCM(b);
    if(s.target){
      assert(s.target.every(Number.isFinite)&&s.target[0]>=0&&s.target[2]>0);
      eq(s.target[1],s.args[0]);
    }
    use[s.cue]=(use[s.cue]??0)+1;
  }
  eq(names.size,buffers.length);eq(use,f.played);
  for(const stop of stops)assert(starts[stop.id]&&stop.step>=starts[stop.id].step);
  const at=cue=>starts.filter(s=>s.cue===cue);
  const fault=beats.find(b=>b.told.some(e=>e.type==='break'&&e.job==='J4'));
  eq([fault.t,fault.k],[26,26*hz]);
  for(const key of ['fault.J4','fault.J4.start'])eq(at(key).map(v=>v.step),[fault.id]);
  eq(at('bed.water').filter(q=>q.step===fault.id).length,2);
  const work=beats.filter(b=>b.cues.some(c=>c.what==='fixing'&&c.job==='J4'));
  const fixed=beats.filter(b=>b.told.some(c=>c.type==='fixed'&&c.job==='J4'));
  eq(at('fix.J4').map(q=>q.step),work.filter((b,i)=>!i||work[i-1].id!==b.id-1).map(b=>b.id));
  eq(at('fault.J4.fixed').map(q=>q.step),fixed.map(b=>b.id));
  const music=beats.filter(b=>b.cues.some(c=>c.what==='music'&&c.near.some(p=>p.who==='listener')));
  const startsAt=music.filter((b,i)=>i===0||music[i-1].id<b.id-1).map(b=>b.id);
  const musicKeys=[0,1,2].map(i=>'music.listener.'+i);
  const layers=musicKeys.map(at);
  for(const layer of layers){
    eq(layer.map(q=>q.step),startsAt);
    for(const [i,s] of layer.entries()){
      assert(s.loop&&s.rate===1&&s.target);
      eq(s.args[0],layers[0][i].args[0]);assert(layers[0][i].target[0]>0);
    }
  }
  for(const [key,what] of [['sting.listener','sting'],['creature.listener.wake','wake'],
    ['creature.listener.scream','scream']]){
    eq(at(key).map(q=>q.step),beats.filter(b=>b.cues.some(q=>q.what===what&&q.who==='listener')).map(b=>b.id),key);
  }
  // The page clock advances in bursts while the native sound clock runs.
  // Reconcile every start and every count, including lost one-shots. Keep
  // those losses visible, not a blanket pass/fail on this irregular clock.
  let n=0,dropped=0,late=0;
  const losses=[],lateAt=[];
  for(const b of beats){
    while(n<starts.length&&starts[n].step===b.id)n++;
    eq(n,b.starts,'native starts at '+b.t);
    assert(Number.isSafeInteger(b.dropped)&&b.dropped>=dropped);
    if(b.dropped>dropped)losses.push([b.t,b.dropped-dropped]);
    if(b.late!==late){eq(b.late,late+1);lateAt.push(b.t);}
    dropped=b.dropped;late=b.late;
  }
  eq([n,dropped,late],[starts.length,f.dropped,f.lateSteps]);
  const beat=q=>beats[q.step-1]?.t??null;
  const native=key=>at(key).map(q=>[beat(q),q.step,q.args[0],q.now]);
  return {count:starts.length,buffers:buffers.length,stops:stops.length,cues:f.cues,rate:f.rate,
    losses,lateAt,fix:native('fix.J4'),fixed:native('fault.J4.fixed'),
    late:f.lateSteps,drops:f.dropped,alarm:native('fault.J4.start'),sting:native('sting.listener'),
    scream:native('creature.listener.scream'),wake:native('creature.listener.wake'),
    music:layers[0].map((q,i)=>({at:beat(q),step:q.step,start:q.args[0],now:q.now,
      targets:layers.map(l=>l[i].target[0]),tau:q.target[2],
      off:stops.filter(p=>p.id===q.id).map(p=>p.step),pcm:layers.map(l=>digest(buffers[l[i].buffer]))}))};
}

export async function inspect(plan,dir,pkg){
  const raw=read(join(dir,'visit.json.gz')),z=JSON.parse(gunzipSync(raw));
  const r=replay(plan),grid=schedule(plan).filter(row=>row.k),t=reading(r),n=r.beats.length;
  eq([z.plan,z.digest,z.hz,z.period,z.size],[plan,digest(plan),hz,period,size]);
  eq([z.query,z.script,z.summary],[{mode:'live',tier:plan.tier??'quest',seed:plan.seed},pin.js,pkg.summary]);
  for(const [k,v] of Object.entries(pin))eq(z.summary[k],v);
  eq([z.errors,z.failed,z.title],[[],[],[true,'statue',true,0]]);
  eq([z.info.name,z.info.commit,z.info.mode,z.info.tier,z.info.seed,z.info.step,z.info.format],
    ['Horror VR Game',pin.game.slice(0,7),'live',z.query.tier,plan.seed,0,size]);
  assert(z.info.gl.webgl2&&!z.info.gl.lost&&z.info.gl.card.includes('SwiftShader'));
  eq([z.start.phase,z.start.night,z.start.brain,z.start.player.room,z.start.mouse.locked],
    ['night',1,null,'office',true]);
  assert(z.start.open.includes('H15'));eq(z.workers.length,1);
  for(const q of z.requests){
    const f=pkg.files.get(q.key);assert(f,q.key);
    eq([q.method,q.rejected,q.status,q.type,q.hash,q.n],['GET',null,200,f.type,f.hash,f.b.length],q.key);
  }
  eq(z.requests[0].url,'/?'+new URLSearchParams(z.query));
  for(const key of ['index.html',pkg.site.asset,...z.workers])eq(z.requests.filter(q=>q.key===key).length,1);
  const {keys,beats,screens,draws}=z.log;
  eq(screens.slice(0,2),[{phase:'title',k:0,beat:0},{phase:'night',k:0,beat:0}]);
  eq(keys.map(e=>[e.k,e.type,e.value]),[[0,'keydown','Enter'],[0,'keyup','Enter'],...r.inputs]);
  for(const [i,e] of keys.entries()){
    assert(e.trusted&&!e.repeat);
    if(i>=2&&e.k<t.through)assert(e.locked&&e.phase==='night');
  }
  eq([grid.length,z.frames.length,beats.length],[r.samples.length,r.samples.length,n]);
  const values=plain(r.beats);
  for(const [i,b] of beats.entries()){
    const want=values[i];
    same(piece(b,Object.keys(want)),want,'rule '+b.id);
    eq([b.id,b.ear,b.steps,b.k,b.t],[i+1,i+1,i+1,i*period,i*rules.dt]);
    assert(b.level>0&&b.starts>=0&&b.starts<=z.audio.starts.length);
  }
  let prev=0,picture=draws[0][1]-1;
  for(const [k,p,w,masked,count] of draws){
    assert(k>=prev&&k-prev<=58&&[width,256].includes(w));
    eq([p,count],[++picture,Math.ceil(Math.min(k,t.through)/period)]);
    if(masked)assert(k===prev&&grid.some(v=>v.k===k&&v.mask));
    prev=k;
  }
  const names=['visit.json.gz'],masks={},photos={};
  const get=(meta,name)=>{
    eq(meta.name,name);eq(basename(name),name);names.push(name);
    const b=read(join(dir,name));eq([b.length,sha(b)],[meta.length,meta.sha],name);return b;
  };
  for(const [i,f] of z.frames.entries()){
    const {k,tag,mask,photo}=grid[i],b=plain(r.samples[i]);
    // night.tick() returns finish() before incrementing its step index on
    // the terminal update. Audio has already received that update. Neither
    // advances during the catch, even though the display clock continues.
    const calls=Math.ceil(b.body/period),ended=t.over&&k>=t.through;
    const index=ended?r.finish.step:calls;
    if(ended)eq([b.body,index,calls],[t.through,n-1,n]);
    eq([f.k,f.tag,f.rule,f.audio[0]],[k,tag,index,calls]);
    same(piece(f,Object.keys(b)),b,'frame '+(tag??k));
    eq(f.viewport,photo?[width,height]:[256,144]);
    assert(f.view.vertices>0&&f.view.camera.length===16&&f.view.lens.length===16);
    if(!t.over||k<t.through)eq([f.phase,f.caught,f.pointer.locked],['night',null,true]);
    else eq([f.phase,f.caught?.who],['caught',t.caught]);
    if(!photo){assert(!f.picture&&!f.test);continue;}
    const jpg=get(f.picture,tag+'.jpg'),meta=await sharp(jpg).metadata();
    eq([meta.format,meta.width,meta.height],['jpeg',width,height]);
    assert(serial(f.rgb));photos[tag]=f.rgb;
    eq(Boolean(f.test),mask);
    if(!mask)continue;
    const x=f.test;
    eq(x.again,f.rgb);assert(serial(x.absent));
    eq(x.draws,[f.view.drawn,0,f.view.drawn]);
    assert(x.parts[0]===x.parts[1]&&x.parts[0]>=f.view.meshes);
    eq(x.clocks,Array(3).fill([k,f.t,f.body,f.rule,f.audio[0]]));
    eq(x.poses,Array(3).fill(digest([f.pose,f.view.camera,f.view.lens,f.view.at,f.prompt,f.light,f.black])));
    eq(draws.filter(d=>d[0]===k).map(d=>d[3]),[false,true,false]);
    const delta=pixels(gunzipSync(get(x.sparse,tag+'.delta.gz')));
    eq(piece(delta,['count','max','box']),x.delta);eq(delta.count===0,x.absent===f.rgb);
    masks[tag]={k,t:f.t,phase:f.phase,inside:f.view.inside,drawn:f.view.drawn,behind:f.view.behind,
      vertices:f.view.vertices,black:f.black,...delta};
  }
  eq(readdirSync(dir).sort(),names.sort());
  const uses=r.uses.map(u=>{
    const f=z.frames.find(f=>f.k===u.k);assert(f&&f.picture,'E needs a pictured prompt');
    eq([f.focus,f.prompt,f.dom?.inside,f.dom?.visible],[u.focus,u.bodyPrompt,true,true]);
    return [f.tag,f.t,f.k,f.focus,f.prompt];
  });
  if(plan.name==='alarm'){
    eq(plan,alarm);
    const frame=tag=>z.frames.find(q=>q.tag===tag);
    eq(frame('before').strip.lines.at(-1),'Nothing broken yet.');
    eq(frame('pipe').strip.lines.at(-1),'Broken: Burst pipe (Storage)');
    eq(frame('pipe').strip.jobs.map(j=>j.code),['J4']);
    eq(photos.pipe,photos.read);assert(photos.before!==photos.pipe);
  }
  const sound=speaker(z);
  const result={name:plan.name,proof:sha(raw),plan:z.digest,version:z.version,card:z.info.gl.card,
    tier:z.info.tier,requests:z.requests.length,keys:keys.length,rules:n,draws:draws.length,
    photos,masks,uses,sound,summary:t};
  return {result,z,r};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);assert(args.length&&args.length%2===0);
  const pkg=await compile(pin.game,pin.tree);
  for(let i=0;i<args.length;i+=2){
    const plan=planFor(args[i]);
    const {result}=await inspect(plan,args[i+1],pkg);
    console.log('VERIFIED',plan.name,digest(result),JSON.stringify(result));
  }
  pkg.site.clean();
}
