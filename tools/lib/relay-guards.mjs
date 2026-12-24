// R659. Independent audit of live left/right colour, the submitted
// security surfaces and Listener signal. Use --glass for R660's second
// client, interrupted lift, grip and Statue or --portico for R661's
// three chases, door, key and lights. --daybreak checks R662's endings
// and the next night in two separate clocks. Do not use the original decoder,
// visibility tests or planar homography. No browser, no game mutations.
import {Matrix4} from 'three';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,glass=process.argv[2]==='--glass',portico=process.argv[2]==='--portico';
const daybreak=process.argv[2]==='--daybreak';
eq(process.argv.slice(2),daybreak?['--daybreak']:portico?['--portico']:glass?['--glass']:[]);
const w='out/work/',dir=w+(daybreak?'daybreak509':portico?'portico508':glass?'glass507':'relay506')+'-cloud/';
const book=JSON.parse(read(w+(daybreak?'pixels509':portico?'pixels508':glass?'pixels507':'pixels506')+'.json')),stamp=read(dir+'receipt.json'),receipt=JSON.parse(stamp);
eq([receipt.ok,receipt.errors,sha(stamp)],[true,[],book.receipt]);
const n=640,clip=[0,1],f=x=>+x.toFixed(6);
sharp.cache(false);sharp.concurrency(1);
function source(name){
  assert(/^(?:[a-z]+|oldRestart|oldMotion)\/(?:visit\.json\.gz|step-[0-9]+-[A-Za-z]+\.webp)$/.test(name));
  const b=read(dir+name);
  eq(receipt.entries[name],[b.length,sha(b)],name);
  return b;
}

function identify(v,s,row){
  const r=v.log[s.index],k=r.game.steps,g=r.game,late=daybreak&&v.mode!=='probe';
  const age=late?Math.max(0,r.clock-v.interruption.clock):r.catch?.steps??0;
  eq([s.step,s.age??0,s.clock,s.frames[0].mode,s.frames[0].frame],[k,age,r.clock,'live',r.count]);
  eq([row.m,row.k,row.age,row.live,row.lens,row.t,row.phase,row.cover,row.mode,row.torch,row.prompt],
     [v.mode,k,age,s.frames[0].rgb,hash(s.draw.eyes),r.t,r.phase,g.phase,r.actors[2].mode,g.torch,r.prompt]);
  eq([row.black,row.dark,row.cut],[r.caught?.black??false,f(r.veil.dark),f(r.veil.cut)]);
  // A new night has no pipe job at all, not a new broken pipe with zero progress.
  eq([r.water,r.wheel.work,r.views],[[],late&&r.night===2?null:6,2]);
  if(late){
    const a=r.actors[v.mode==='run'?2:0],hit=v.interruption,win=v.mode==='bull';
    eq([row.night,row.started,row.seed,row.actor,row.action,row.room,row.screen,row.closing,row.summaryLine,row.report],
      [r.night,r.started,r.seed,a.id,a.mode,r.player.room,r.screen,r.closing,r.summaryLine,r.reports.at(-1)?.line??null]);
    eq([g.tablet,s.draw.drawn,row.nightClock],[k===41073||k===41103,g.tablet,r.nightClock]);
    eq(r.night===2,age>=(win?450:240)&&r.phase==='night');
    if(r.clock>=hit.clock){
      const [line]=r.reports;
      eq([r.reports.length,line.night,line.seed,line.win,line.jobsFixed,line.jobs,line.caughtBy],
        [1,1,1180,win,3,['J4','J11','J7'],win?null:a.id]);
      if(r.phase==='title')eq([row.summaryLine,r.title[1],row.screen],[line.line,line.line,'title']);
      if(r.night===2)eq([row.seed,row.report,r.result,r.player.room],[1181,line.line,null,'office']);
    }else eq([row.report,r.result],[null,null]);
  }
  const dropping=glass&&k>17821&&k<=17837;
  eq([row.nightClock,row.tablet,row.outage,row.cam,row.signal,row.position],
     [r.nightClock,g.tablet||dropping,r.outage,g.cam,r.signal?.set??null,[f(g.x),f(g.z)]]);
  if(glass||portico){
    eq([row.pressed,row.statue,row.hidden,row.tablet],[g.tablet,r.actors[0].mode,g.hidden,s.draw.drawn]);
    const over=g.phase==='hidden'&&g.hidden===3&&row.tablet&&!v.mode.startsWith('old');
    if(s.draw.stack)eq(s.draw.stack,[0,1,1,2,1].map(j=>over?[997.25+j/4,true,0]:[1000+j,false,1]));
    else assert(!over);
  }
  if(portico&&s.actor!==undefined){
    const actor=r.actors[s.actor];
    eq([row.actor,row.action,row.room,row.led,row.fixed],
      [actor.id,actor.mode,r.player.room,r.lampCase?.set??null,r.alerts[2]?.fixedAt??null]);
    if(r.lampCase)eq(r.lampCase.set,r.lampCase.colour);
  }
  if(row.tablet){
    const printed=dropping?v.log.find(t=>t.game.steps===17821):r;
    if(dropping)eq([r.tabletWords,g.tablet],[null,false]);
    eq([row.face,row.strip,row.card],[r.outage?'card':'picture',printed.tabletWords.lines,printed.tabletWords.noPicture]);
    eq(s.draw.strip,row.strip);eq(s.draw.card,row.card);
    for(const e of clip){
      const calls=s.draw.calls.filter(([,eye])=>eye===e).map(a=>a[0]);
      eq(calls.filter(s=>['picture','card'].includes(s)),[row.face]);
    }
  }
  if(late&&r.phase==='caught'){
    eq([r.result.caughtBy,r.result.jobs,r.result.jobsFixed,r.result.faultsAtEnd,r.result.win,r.catch.steps],
       [v.mode==='run'?'listener':'statue',['J4','J11','J7'],3,[],false,age]);
  }else if(portico&&r.phase==='caught'&&v.mode!=='short'){
    eq([r.result.caughtBy,r.result.jobs,r.result.jobsFixed,r.result.faultsAtEnd,r.result.win],
       [v.mode==='quiet'?'statue':'listener',['J4','J11','J7'],2,['J7'],false]);
  }else if(r.phase==='caught'){
    const pending=v.mode==='trolley'?['J11']:[];
    eq([r.result.caughtBy,r.result.jobs,r.result.jobsFixed,r.result.faultsAtEnd,r.result.win],
       v.mode==='short'?['statue',['J4','J11'],2,[],false]:['listener',['J4',...pending],1,pending,false]);
  }
}
async function decode(v,s){
  const map=new Map(),label=v.mode+'/step-'+(s.step+(s.age??0))+'-';
  for(const entry of s.frames){
    const {mode,copy,image,rgb}=entry;
    let b;
    if(copy!==null){
      assert(map.has(copy));b=map.get(copy);
    }else{
      const path=label+mode+'.webp',buf=source(path);
      eq([v.mode+'/'+image.file,image.webp,image.delta],[path,sha(buf),mode!=='live']);
      const {data,info}=await sharp(buf).removeAlpha().raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,info.channels],[2*n,n,3]);b=data;
      if(mode!=='live'){
        const base=map.get('live');
        for(let i=0;i<b.length;i++)b[i]+=base[i]; // Uint8 conversion wraps the residual.
      }
    }
    eq(sha(b),rgb);assert(!map.has(mode));map.set(mode,b);
  }
  const a=Object.fromEntries(map);
  if(a.held)assert(a.held.equals(a.again));
  else{assert(daybreak);eq(Object.keys(a),['live']);}
  return a;
}
function halves(b){
  const split=clip.map(()=>Buffer.allocUnsafe(3*n*n));
  for(let y=0,i=0;y<n;y++)for(const e of clip){
    b.copy(split[e],3*n*y,i,i+3*n);i+=3*n;
  }
  return split;
}
function pixels(eye,without,runs){
  const mask=Buffer.alloc(n*n);
  let projected=0;
  for(const [a,len] of runs){
    assert(a>=0&&len>0&&a+len<=n*n);mask.fill(1,a,a+len);projected+=len;
  }
  let changed=0,strong=0,inside=0,headStrong=0,peakSum=0;
  for(let i=0;i<eye.length;i+=3){
    const d=eye[i]-without[i],g=eye[i+1]-without[i+1],b=eye[i+2]-without[i+2];
    if(!(d||g||b))continue;
    const delta=Math.abs(d+g+b),h=mask[i/3];
    changed++;inside+=h;peakSum=Math.max(peakSum,delta);
    if(delta>9){strong++;headStrong+=h;}
  }
  return {changed,strong,projected,inside,headStrong,peakSum};
}
function match(row,live,eyes){
  const size=3*n;
  for(const e of clip){
    for(let y=0;y<n;y++)assert(live.subarray((2*y+e)*size,(2*y+e+1)*size)
      .equals(eyes[e].subarray(y*size,(y+1)*size)),'wrong live eye '+e);
    const {range}=row;
    let peak=0,sum=0,lit=0,bright=0;
    for(let i=0,a=eyes[e];i<a.length;i+=3){
      const l=Math.max(a[i],a[i+1],a[i+2]);
      if(l)lit++;
      if(l>=128)bright++;
      peak=Math.max(peak,l);sum+=a[i]+a[i+1]+a[i+2];
    }
    eq(range[e],{peak,lit,...(daybreak&&row.m!=='probe'?{bright}:{}),mean:f(sum/(3*n*n))});
  }
}
// Cast every eye ray into the plane's own coordinates. Evaluate the
// surface at z=0, counting real RGB changes only at eligible samples.
const matrix=x=>new Matrix4().fromArray(x);
const diff=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
function recount(d,parts,e,which,b){
  const lens=d.eyes[e],item=d.faces[which],[width,height]=item.size;
  eq(lens.vp,[e*n,0,n,n]);
  const m=matrix(item.world).invert().multiply(matrix(lens.view)).multiply(matrix(lens.proj).invert()).elements;
  const a=b.live,c=b.bare??a,off=b.noTablet??b.clear,none=b.clear;
  const bins=Array.from({length:which==='tiles'?9:which==='strip'?4:1},()=>({
    pixels:0,visible:0,plain:0,ink:0,lost:0,bright:0,peak:0
  }));
  for(let y=0;y<n;y++){
    const Y=1-(2*y+1)/n;
    for(let x=0;x<n;x++){
      const X=(2*x+1)/n-1,Z=-(m[2]*X+m[6]*Y+m[14])/m[10];
      if(Z<-1||Z>1)continue;
      const w=m[3]*X+m[7]*Y+m[11]*Z+m[15];
      if(w<=0)continue;
      const u=.5+(m[0]*X+m[4]*Y+m[8]*Z+m[12])/(width*w);
      if(u<0||u>=1)continue;
      const v=.5-(m[1]*X+m[5]*Y+m[9]*Z+m[13])/(height*w);
      if(v<0||v>=1)continue;
      const i=(x+n*y)*3,part=bins[Math.floor((which==='tiles'?u:v)*bins.length)];
      const here=diff(a,off,i),plain=diff(c,none,i);
      part.pixels++;if(here){
        part.visible++;const peak=Math.max(a[i],a[i+1],a[i+2]);
        if(peak>=128)part.bright++;part.peak=Math.max(part.peak,peak);
      }
      if(plain){part.plain++;if(!here)part.lost++;}
      if(diff(a,c,i))part.ink++;
    }
  }
  eq(parts,bins,which+' samples in eye '+e);return bins;
}
// Independent set differences on the split images. The two pairs share
// the same prompt (grip test) or the same grip (letter test).
function support(a,b,c,d,reported,letters=false){
  const actual=new Set(),reference=new Set();
  for(let i=0;i<a.length;i+=3){
    if(diff(a,b,i))actual.add(i);
    if(diff(c,d,i))reference.add(i);
  }
  let common=0,altered=0;
  for(const i of reference)if(actual.has(i)){
    common++;if(diff(a,c,i)||diff(b,d,i))altered++;
  }
  const lost=reference.size-common,gained=actual.size-common;
  const details={};
  if(letters){
    details.missing=[];details.bright=0;
    for(const i of reference){
      if(!actual.has(i))details.missing.push([i/3%n,Math.floor(i/(3*n)),...([c,d,a].map(x=>x.readUIntBE(i,3)))]);
      if(c.subarray(i,i+3).some(channel=>channel>=128)){
        details.bright++;assert(actual.has(i)&&a.subarray(i,i+3).some(channel=>channel>=128));
      }
    }
  }
  eq(reported,{drawn:actual.size,possible:reference.size,lost,gained,altered,...details});
  return reported;
}
// The case marks sit on the negative-x front. Intersect the actual
// pixel-centre rays with that plane in world coordinates. This avoids
// the forward projection, bounds and homography in the first reader.
function marks(s,e,b,d){
  const eye=s.draw.eyes[e],m=matrix(eye.view).multiply(matrix(eye.proj).invert()).elements;
  const marks=[['tell',23.545,.06],['lens',22.88,.015]];
  const out=marks.map(()=>({pixels:0,red:0,green:0,ink:0}));
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const X=(2*x+1)/n-1,Y=1-(2*y+1)/n;
    const Z=((59.2-.012)*(m[3]*X+m[7]*Y+m[15])-(m[0]*X+m[4]*Y+m[12]))/(m[8]-(59.2-.012)*m[11]);
    if(Z< -1||Z>1)continue;
    const w=m[3]*X+m[7]*Y+m[11]*Z+m[15];
    if(w<=0||Math.abs((m[1]*X+m[5]*Y+m[9]*Z+m[13])/w-1.25)>.025)continue;
    const z=(m[2]*X+m[6]*Y+m[10]*Z+m[14])/w;
    for(let j=0;j<marks.length;j++){
      const [,centre,half]=marks[j];
      if(Math.abs(z-centre)>half)continue;
      const i=(y*n+x)*3,t=out[j],a=b.live;
      t.pixels++;
      if(a[i]-a[i+1]>12&&a[i]-a[i+2]>12)t.red++;
      if(a[i+1]-a[i]>12&&a[i+1]-a[i+2]>12)t.green++;
      if(b.bare&&diff(a,b.bare,i))t.ink++;
    }
  }
  eq(out,[d.tell,d.lens]);return out;
}
const checks=[],rejects=[],hold=new Map(),decoded=new Set();
const picks=daybreak?['hold:41103:0','look:42091:0','run:41476:22','near:42961:85','near:42961:240',
  'bull:43185:0','bull:43186:0','bull:43186:180','bull:43186:450','bull:0:450','bull:15:465']:
  ['miss:32503:0','dash:32386:0','quiet:34666:22','early:39466:85','dash:32791:0',
  'secure:41025:0','secure:41026:0','secure:41103:0','secure:41149:0','locker:32221:0'];
let cases=0;
let count=0,tablet=0,figures=0,black=0,frames=0,statues=0,handles=0;
for(const {label} of receipt.passes){
  const v=JSON.parse(gunzipSync(source(label+'/visit.json.gz')));
  eq([v.mode,v.eye,v.card],[label,n,receipt.test.name]);
  for(const s of v.shots){
    const q=book.views[count++];
    identify(v,s,q);
    const layers=await decode(v,s),eyes=halves(layers.live);
    frames+=s.frames.length;
    for(const frame of s.frames)if(frame.image)decoded.add(label+'/'+frame.image.file);
    match(q,layers.live,eyes);
    eq(q.same,layers.held?layers.live.equals(layers.held):null);
    const pair=Object.fromEntries(Object.entries(layers).map(([k,v])=>[k,halves(v)]));
    const seen=[];
    for(const e of clip){
      const d=q.eyes[e],b=Object.fromEntries(Object.entries(pair).map(([k,v])=>[k,v[e]]));
      const digests=[sha(eyes[e])];
      if(b.enemy){
        const body=pixels(b.held,b.enemy,s.head[e]);
        for(const k in body)eq(d.seen[k],body[k],[q.m,q.k,q.age,e,k].join(':'));
        digests.push(body);
      }
      if(b.statue){
        const body=pixels(b.held,b.statue,s.head[e]);
        for(const k in body)eq(d.statue[k],body[k],[q.m,q.k,q.age,e,k].join(':'));
        digests.push(body);
      }
      if(b.pursuer){
        const body=pixels(b.held,b.pursuer,s.head[e]);
        for(const k in body)eq(d.body[k],body[k],[q.m,q.k,q.age,e,k].join(':'));
        digests.push(body);
      }
      if(b.door){
        assert(portico&&b.key);
        for(const [name,key] of [['door','bareDoor'],['key','bareKey']]){
          const {strong,plainStrong,...fields}=d[name],a=b.bare??b.live,c=b[key]??b[name];
          digests.push(support(b.live,b[name],a,c,fields));
          eq([pixels(b.live,b[name],[]).strong,pixels(a,c,[]).strong],[strong,plainStrong]);
        }
        digests.push(marks(s,e,b,d));
      }
      if(b.noHandle){
        digests.push(support(b.live,b.noHandle,b.noTablet,b.emptyHandle,d.edge));
        digests.push(support(b.live,b.bare,b.noTablet,b.clear,d.prompt,true));
      }
      if(q.tablet){
        if(label!=='locker'&&!portico&&!daybreak)eq(!q.same,['restart','oldRestart'].includes(label)&&[21601,21661].includes(q.k));
        for(const key of ['face','strip','tiles'])
          digests.push(recount(s.draw,d[key].parts,e,key==='face'?q.face:key,b));
      }
      if(q.black||q.dark===1)assert(eyes[e].every(c=>!c));
      seen.push(digests);
    }
    if(q.tablet)tablet++;if(layers.enemy||layers.pursuer)figures++;if(q.black||q.dark===1)black++;
    if(layers.door)cases++;
    if(layers.statue)statues++;if(layers.noHandle)handles++;
    checks.push([q.m,q.k,q.age,seen]);
    const key=[q.m,q.k,q.age].join(':');
    if((portico||daybreak)?picks.includes(key):['restart:17761:0','restart:17955:0','restart:21601:0','restart:21661:0','shallow:21601:0',
        'sprint:9631:0','sprint:9631:22','trolley:20596:85','motion:17837:0','locker:32221:0','short:26656:6'].includes(key))
      hold.set(key,{q,s,v,live:layers.live,eyes});
  }
}
// Fourteen late tablet views plus the initial graphics calibration.
if(daybreak)eq([count,book.views.length,tablet,figures,hold.size,statues,handles,cases],
  [267,267,15,196,picks.length,0,0,0]);
else if(portico)eq([count,book.views.length,tablet,figures,hold.size,statues,handles,cases],
  [195,195,15,138,picks.length,40,0,15]);
else eq([count,book.views.length,tablet,figures,hold.size,statues,handles],
  glass?[204,204,43,29,11,40,30]:[83,83,9,29,8,0,0]);
eq([decoded.size,frames],[book.totals.files-book.totals.logs,book.totals.frames]);
function reject(name,id,change){
  const {v,s,q}=hold.get(id),row=structuredClone(q);
  change(row);
  assert.throws(()=>identify(v,s,row),{code:'ERR_ASSERTION'},name);rejects.push(name);
}
const hit=daybreak?'hold:41103:0':portico?'secure:41103:0':'restart:21601:0';
if(daybreak){
  reject('stale camera',hit,r=>r.cam=0);
  reject('no all-clear',hit,r=>r.strip.pop());
  reject('moved guard',hit,r=>r.position[1]+=.25);
  reject('wrong pursuer','look:42091:0',r=>r.actor='listener');
  reject('lunge called contact','run:41476:22',r=>r.age=0);
  reject('lost cut','near:42961:85',r=>r.black=false);
  reject('catch called win','near:42961:240',r=>r.report=hold.get('bull:43186:450').q.report);
  reject('early dawn','bull:43185:0',r=>r.nightClock='6:00 AM');
  reject('early report','bull:43185:0',r=>r.report='early');
  reject('dawn called in play','bull:43186:0',r=>r.phase='night');
  reject('erased words','bull:43186:180',r=>r.closing='');
  reject('stale title','bull:43186:450',r=>r.summaryLine=hold.get('near:42961:240').q.summaryLine);
  reject('skipped trigger','bull:0:450',r=>r.started=1);
  reject('night counter retained','bull:15:465',r=>r.k=43186);
  reject('seed retained','bull:15:465',r=>r.seed=1180);
}else if(portico){
  reject('wrong time','locker:32221:0',r=>r.nightClock='5:42 AM');
  reject('missing case alarm','locker:32221:0',r=>r.strip.pop());
  reject('short push counted as free','miss:32503:0',r=>r.cover='free');
  reject('exit blackout lost','dash:32386:0',r=>r.dark=0);
  reject('wrong pursuer','dash:32791:0',r=>r.actor='statue');
  reject('lunge called contact','quiet:34666:22',r=>r.age=0);
  reject('lost cut','early:39466:85',r=>r.black=false);
  reject('green on red','secure:41025:0',r=>r.led='#30d060');
  reject('third alarm open','secure:41026:0',r=>r.fixed=-1);
  reject('stale camera',hit,r=>r.cam=0);
  reject('no all-clear',hit,r=>r.strip.pop());
  reject('moved guard',hit,r=>r.position[1]+=.25);
  reject('free called dawn','secure:41149:0',r=>r.phase='dawn');
  const {s,eyes,q}=hold.get('secure:41026:0'),a=structuredClone(q.eyes[0]);
  a.lens.green++;assert.throws(()=>marks(s,0,{live:eyes[0]},a),assert.AssertionError);
  rejects.push('invented signal');
  console.log('Independent comparisons',statues,'Statue poses',cases,'case pairs');
}else{
const dark='restart:17761:0',miss='shallow:21601:0';
reject('blank treated as live feed',dark,r=>r.face='picture');
reject('wrong clock',dark,r=>r.nightClock='2:29 AM');
reject('no warning',dark,r=>r.strip.pop());
reject('missing outage',miss,r=>r.outage=false);
reject('fake repair',miss,r=>r.signal='#30d060');
reject('missing exit cut','restart:17955:0',r=>r.cut=0);
reject('recorder body moved',hit,r=>r.position[1]+=.1);
reject('stale lobby','restart:21661:0',r=>r.cam=0);
reject('lunge called contact','sprint:9631:22',r=>r.age=0);
reject('swapped impact','sprint:9631:0',r=>r.live=hold.get('sprint:9631:22').q.live);
reject('lost final cut','trolley:20596:85',r=>r.black=false);
if(glass){
  reject('confusing release with end of motion','motion:17837:0',r=>r.tablet=false);
  reject('unreleased button','motion:17837:0',r=>r.pressed=true);
  reject('false third repair','locker:32221:0',r=>r.strip[1]='Nothing broken right now.');
  reject('wrong creature state','short:26656:6',r=>r.statue='absent');
  console.log('Independent comparisons',statues,'Statue poses',handles,'handle pairs');
}
}
const t=hold.get(hit);assert(!t.eyes[0].equals(t.eyes[1]));
assert.throws(()=>match(t.q,t.live,[t.eyes[1],t.eyes[0]]),{code:'ERR_ASSERTION'});
rejects.push('eyes reversed');
console.log('Independent eye pairs',count,'frames',frames,'files',decoded.size,'tablet',tablet,'figure tests',figures,'black',black,hash(checks));
console.log('Rejected view changes',rejects.length,hash(rejects));
