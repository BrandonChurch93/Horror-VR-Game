// R659. Independent audit of live left/right colour, the submitted
// security surfaces and Listener signal. Use --glass for R660's second
// client, interrupted lift, grip and Statue. Do not use the original decoder,
// visibility tests or planar homography. No browser, no game mutations.
import {Matrix4} from 'three';
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,glass=process.argv[2]==='--glass';
eq(process.argv.slice(2),glass?['--glass']:[]);
const w='out/work/',dir=w+(glass?'glass507':'relay506')+'-cloud/';
const book=JSON.parse(read(w+(glass?'pixels507':'pixels506')+'.json')),stamp=read(dir+'receipt.json'),receipt=JSON.parse(stamp);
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
  const r=v.log[s.index],age=r.catch?.steps??0,k=r.game.steps,g=r.game;
  eq([s.step,s.age??0,s.clock,s.frames[0].mode,s.frames[0].frame],[k,age,r.clock,'live',r.count]);
  eq([row.m,row.k,row.age,row.live,row.lens,row.t,row.phase,row.cover,row.mode,row.torch,row.prompt],
     [v.mode,k,age,s.frames[0].rgb,hash(s.draw.eyes),r.t,r.phase,g.phase,r.actors[2].mode,g.torch,r.prompt]);
  eq([row.black,row.dark,row.cut],[r.caught?.black??false,f(r.veil.dark),f(r.veil.cut)]);
  eq([r.water,r.wheel.work,r.views],[[],6,2]);
  const dropping=glass&&k>17821&&k<=17837;
  eq([row.nightClock,row.tablet,row.outage,row.cam,row.signal,row.position],
     [r.nightClock,g.tablet||dropping,r.outage,g.cam,r.signal?.set??null,[f(g.x),f(g.z)]]);
  if(glass){
    eq([row.pressed,row.statue,row.hidden,row.tablet],[g.tablet,r.actors[0].mode,g.hidden,s.draw.drawn]);
    const over=g.phase==='hidden'&&g.hidden===3&&row.tablet&&!v.mode.startsWith('old');
    if(s.draw.stack)eq(s.draw.stack,[0,1,1,2,1].map(j=>over?[997.25+j/4,true,0]:[1000+j,false,1]));
    else assert(!over);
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
  if(r.phase==='caught'){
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
  assert(a.held.equals(a.again));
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
    let peak=0,sum=0,lit=0;
    for(let i=0,a=eyes[e];i<a.length;i+=3){
      const l=Math.max(a[i],a[i+1],a[i+2]);
      if(l)lit++;
      peak=Math.max(peak,l);sum+=a[i]+a[i+1]+a[i+2];
    }
    eq(range[e],{peak,lit,mean:f(sum/(3*n*n))});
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
const checks=[],rejects=[],hold=new Map(),decoded=new Set();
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
    eq(q.same,layers.live.equals(layers.held));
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
      if(b.noHandle){
        digests.push(support(b.live,b.noHandle,b.noTablet,b.emptyHandle,d.edge));
        digests.push(support(b.live,b.bare,b.noTablet,b.clear,d.prompt,true));
      }
      if(q.tablet){
        if(label!=='locker')eq(!q.same,['restart','oldRestart'].includes(label)&&[21601,21661].includes(q.k));
        for(const key of ['face','strip','tiles'])
          digests.push(recount(s.draw,d[key].parts,e,key==='face'?q.face:key,b));
      }
      if(q.black||q.dark===1)assert(eyes[e].every(c=>!c));
      seen.push(digests);
    }
    if(q.tablet)tablet++;if(layers.enemy)figures++;if(q.black||q.dark===1)black++;
    if(layers.statue)statues++;if(layers.noHandle)handles++;
    checks.push([q.m,q.k,q.age,seen]);
    const key=[q.m,q.k,q.age].join(':');
    if(['restart:17761:0','restart:17955:0','restart:21601:0','restart:21661:0','shallow:21601:0',
        'sprint:9631:0','sprint:9631:22','trolley:20596:85','motion:17837:0','locker:32221:0','short:26656:6'].includes(key))
      hold.set(key,{q,s,v,live:layers.live,eyes});
  }
}
eq([count,book.views.length,tablet,figures,hold.size,statues,handles],
  glass?[204,204,43,29,11,40,30]:[83,83,9,29,8,0,0]);
eq([decoded.size,frames],[book.totals.files-book.totals.logs,book.totals.frames]);
function reject(name,id,change){
  const {v,s,q}=hold.get(id),row=structuredClone(q);
  change(row);
  assert.throws(()=>identify(v,s,row),{code:'ERR_ASSERTION'},name);rejects.push(name);
}
const dark='restart:17761:0',hit='restart:21601:0',miss='shallow:21601:0';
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
const t=hold.get(hit);assert(!t.eyes[0].equals(t.eyes[1]));
assert.throws(()=>match(t.q,t.live,[t.eyes[1],t.eyes[0]]),{code:'ERR_ASSERTION'});
rejects.push('eyes reversed');
console.log('Independent eye pairs',count,'frames',frames,'files',decoded.size,'tablet',tablet,'figure tests',figures,'black',black,hash(checks));
console.log('Rejected view changes',rejects.length,hash(rejects));
