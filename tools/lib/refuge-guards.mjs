// R657. Recount the two eyes from the returned live images. This does not
// call the view analyser or share its projection or WebP reconstruction.
// Compare the saved data, not a JPEG or a later build. No new game visit.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual,w='out/work/',dir=w+'refuge504-cloud/';
const book=JSON.parse(read(w+'pixels504.json')),stamp=read(dir+'receipt.json'),receipt=JSON.parse(stamp);
eq([receipt.ok,receipt.errors,sha(stamp)],[true,[],book.receipt]);
const n=640,clip=[0,1],f=x=>+x.toFixed(6);
sharp.cache(false);sharp.concurrency(1);
function source(name){
  assert(/^[a-z]+\/(?:visit\.json\.gz|step-[0-9]+-[A-Za-z]+\.webp)$/.test(name));
  const b=read(dir+name);
  eq(receipt.entries[name],[b.length,sha(b)],name);
  return b;
}
function identify(v,s,row){
  const r=v.log[s.index],age=r.catch?.steps??0,k=r.game.steps;
  eq([s.step,s.age??0,s.clock,s.frames[0].mode,s.frames[0].frame],[k,age,r.clock,'live',r.count]);
  eq([row.m,row.k,row.age,row.live,row.lens,row.t,row.phase,row.cover,row.mode,row.torch,row.prompt],
     [v.mode,k,age,s.frames[0].rgb,hash(s.draw.eyes),r.t,r.phase,r.game.phase,r.actors[2].mode,r.game.torch,r.prompt]);
  eq([row.black,row.dark,row.cut],[r.caught?.black??false,f(r.veil.dark),f(r.veil.cut)]);
  eq([r.water,r.wheel.work,r.views],[[],6,2]);
  if(v.mode==='probe'){eq([row.strip,k],[s.draw.strip,7637]);return;}
  eq([row.hand,row.held,row.used,row.hidden,row.actor,row.shown],
     [r.grasp.grip,!!r.cur?.held,!!r.intent.use,r.hide.on,hash(s.rig),s.shown]);
  eq(row.button,s.frames.some(x=>x.mode==='grip'));
  if(r.phase==='caught')eq([r.result.caughtBy,r.result.jobs,r.result.win,r.fit.body.dark],['listener',['J4'],false,0]);
}
async function decode(v,s){
  const map=new Map(),label=v.mode+'/step-'+(s.step+(s.age??0))+'-';
  for(const entry of s.frames){
    const {mode,copy,image,rgb}=entry;
    if(!['live','held','enemy','again','grip'].includes(mode)&&
       !s.frames.some(t=>['held','enemy','again','grip'].includes(t.mode)&&t.copy===mode))continue;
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
  assert(a.live.equals(a.held)&&a.live.equals(a.again));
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
function match(row,live,eyes,grip){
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
    eq(!!row.eyes[e].grip,!!grip);
  }
}
const checks=[],rejects=[],hold=new Map();
let count=0,buttons=0;
for(const {label} of receipt.passes){
  const v=JSON.parse(gunzipSync(source(label+'/visit.json.gz')));
  eq([v.mode,v.eye,v.card],[label,n,receipt.test.name]);
  for(const s of v.shots){
    const q=book.views[count++];
    identify(v,s,q);
    const b=await decode(v,s),eyes=halves(b.live),missing=halves(b.enemy),grip=b.grip&&halves(b.grip);
    match(q,b.live,eyes,grip);
    const seen=[];
    for(const e of clip){
      const test=(without,rays,d)=>{
        const a=pixels(eyes[e],without[e],rays);
        for(const k in a)eq(d[k],a[k],[q.m,q.k,q.age,e,k].join(':'));
        return a;
      };
      const d=q.eyes[e],body=test(missing,s.head[e],d.seen);
      const edge=grip?test(grip,[],d.grip.seen):null;
      seen.push([sha(eyes[e]),body,edge]);
    }
    if(grip)buttons++;
    checks.push([q.m,q.k,q.age,seen]);
    if(['early:8611:0','early:8611:22','early:8611:85','hide:8580:0','hide:9166:0','palm:8580:0'].includes([q.m,q.k,q.age].join(':')))
      hold.set([q.m,q.k,q.age].join(':'),{q,v,s,live:b.live,eyes,grip});
  }
}
eq([count,book.views.length,hold.size],[72,72,6]);
function reject(name,id,change){
  const {v,s,q}=hold.get(id),row=structuredClone(q);
  change(row);
  assert.throws(()=>identify(v,s,row),{code:'ERR_ASSERTION'},name);rejects.push(name);
}
const touch='early:8611:0',after='early:8611:22',black='early:8611:85',take='hide:8580:0',palm='palm:8580:0',look='hide:9166:0';
reject('lunge called contact',after,r=>r.age=0);
reject('substituted picture',touch,r=>r.live=hold.get(after).q.live);
reject('erased entry fade',touch,r=>r.dark=0);
reject('lost final cut',black,r=>r.black=false);
reject('exit before entry',touch,r=>r.cover='hidden');
reject('untracked use',palm,r=>r.used=true);
reject('missing grip',take,r=>r.held=false);
reject('invented patrol catch',look,r=>r.phase='caught');
reject('restored torch',look,r=>r.torch=true);
const t=hold.get(take);
assert(!t.eyes[0].equals(t.eyes[1]));
assert.throws(()=>match(t.q,t.live,[t.eyes[1],t.eyes[0]],t.grip),{code:'ERR_ASSERTION'});
rejects.push('eyes reversed');
console.log('Independent eye pairs',count,'grip pairs',buttons,hash(checks));
console.log('Rejected view changes',rejects.length,hash(rejects));
