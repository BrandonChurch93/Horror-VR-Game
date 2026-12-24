// R658. Independent recount: do not call the main decoder, projection
// or comparison helpers. A lunge picture cannot stand in for contact.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {sha,hash} from './listener-walk.mjs';
import {game} from './shroud-id.mjs';
import {game as old} from './impact-id.mjs';
const eq=assert.deepStrictEqual,n=640,w='out/work/',root=w+'shroud505-cloud/';
const book=JSON.parse(read(w+'pixels505.json')),seal=read(root+'receipt.json'),proof=JSON.parse(seal);
eq([sha(seal),proof.game,proof.ok,proof.errors,proof.passes.length],[book.receipt,game,true,[],14]);
sharp.cache(false);sharp.concurrency(1);
const get=key=>{
  assert(/^[A-Za-z]+\/(?:visit\.json\.gz|step-\d+-[A-Za-z]+\.webp)$/.test(key));
  const b=read(root+key);
  eq([b.length,sha(b)],proof.entries[key]);return b;
};
function identify(v,s,q){
  const p=v.log[s.index],k=p.game.steps,t=p.catch?.steps??0,a=s.frames[0];
  eq([s.step,s.clock,s.age??0,a.frame,a.mode,a.copy,p.views],[k,p.clock,t,p.count,'live',null,2]);
  eq([q.m,q.k,q.age,q.live,q.lens,q.actor,q.cover,q.phase,q.mode,q.t,q.torch],
    [v.mode,k,t,a.rgb,hash(s.draw.eyes),hash(s.rig),p.game.phase,p.phase,p.actors[2].mode,p.t,p.game.torch]);
  eq([q.dark,q.cut,q.black],[+p.veil.dark.toFixed(6),+p.veil.cut.toFixed(6),p.caught?.black??false]);
  const sheets=k>7800;
  if(sheets){
    eq([p.wheel.work,p.water,q.hand,q.hidden,q.prompt,q.used,q.held],
       [6,[],p.grasp.grip,p.hide.on,p.prompt,!!p.intent.use,!!p.cur?.held]);
    eq(q.button,s.frames.some(x=>x.mode==='grip'));
  }
  if(p.phase==='caught'){
    eq([p.result.caughtBy,p.result.win,p.fit.body.dark,p.caught.black],['listener',false,0,t>84]);
    if(k===8611)eq([p.game.hidden,q.cover,q.dark],[3,'entering',
      t>84?1:v.summary.game===game?0:+Math.max(0,(13-t)/18).toFixed(6)]);
  }
  eq(!!s.audit,!!q.study);
  if(s.audit)eq([p.game.hidden,p.player.hidden,q.cover,q.mode,q.hidden],[3,'H4','hidden','patrol',true]);
}
// Rebuild every residual in write order and verify all live and stopped
// RGB hashes before using individual scan lines as the two eye buffers.
async function rebuild(label,s){
  const map=new Map(),key=s.step+(s.age??0);
  for(const f of s.frames){
    const m=f.mode;
    let rgb;
    if(f.copy!==null){rgb=map.get(f.copy);assert(rgb&&!f.image);}
    else{
      const name='step-'+key+'-'+m+'.webp',bytes=get(label+'/'+name);
      eq([f.image.file,f.image.webp],[name,sha(bytes)]);
      const {info,data}=await sharp(bytes).removeAlpha().raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,info.channels],[2*n,n,3]);rgb=data;
      if(f.image.delta){
        const b=map.get(f.image.base??'live');assert(b);
        for(let i=0;i<b.length;i++)rgb[i]=(data[i]+b[i])&255;
      }
    }
    eq(sha(rgb),f.rgb);assert(!map.has(m));map.set(m,rgb);
  }
  const b=Object.fromEntries(map);
  assert(b.live.equals(b.held)&&b.live.equals(b.again));return b;
}
function recount(a,b,side,rays,expected){
  const mask=Buffer.alloc(n*n),color=Buffer.alloc(n*n*3);
  let projected=0,changed=0,strong=0,headStrong=0,inside=0,peakSum=0,contrast=0,headContrast=0;
  for(const [j,len] of rays){
    assert(j>=0&&len>0&&j+len<=mask.length);mask.fill(1,j,j+len);projected+=len;
  }
  for(let y=0;y<n;y++){
    const row=(2*y+side)*3*n;
    a.copy(color,y*3*n,row,row+3*n);
    for(let j=row,x=0;x<n;x++,j+=3){
      const r=a[j]-b[j],g=a[j+1]-b[j+1],h=a[j+2]-b[j+2];
      if(!(r||g||h))continue;
      const delta=Math.abs(r+g+h),head=mask[y*n+x];
      peakSum=Math.max(peakSum,delta);contrast+=delta;headContrast+=head*delta;
      changed++;inside+=head;
      if(delta>9){strong++;headStrong+=head;}
    }
  }
  const check={changed,strong,headStrong,projected,inside,peakSum};
  for(const [k,x] of Object.entries(check))eq(expected[k],x,k);
  return {...check,contrast,headContrast,eye:sha(color)};
}
const saved=new Map(),readings=[],negatives=[],raw=new Map();
let index=0,grips=0,scenes=0;
for(const {label} of proof.passes){
  const v=JSON.parse(gunzipSync(get(label+'/visit.json.gz')));
  eq([v.mode,v.eye,v.summary.game,v.card,v.device],[label,n,label.startsWith('old')?old:game,proof.test.name,'Meta Quest 3']);
  for(const s of v.shots){
    const q=book.views[index++],key=[label,q.k,q.age].join(':');
    identify(v,s,q);
    const b=await rebuild(label,s),a=[];
    for(const i of [0,1]){
      const e=q.eyes[i],count=recount(b.live,b.enemy,i,s.head[i],e.seen);
      if(b.grip){recount(b.live,b.grip,i,[],e.grip.seen);grips++;}
      if(q.study){
        for(const [k,d] of Object.entries(q.study.eyes[i].pairs)){
          recount(b[k],b[k==='live'?'enemy':k+'Enemy'],i,s.head[i],d);scenes++;
        }
      }
      if(q.raw){
        const signal=recount(b.unveiled,b.unveiledEnemy,i,s.head[i],q.raw[i].signal);
        if(q.dark===0)eq(signal,count);
        if(q.k===8611){
          if(v.summary.game===game)raw.set(q.age+':'+i,signal);
          else eq(signal,raw.get(q.age+':'+i));
        }
      }
      a.push(count);
    }
    readings.push([key,a]);
    if(['early:8611:0','early:8611:6','oldEarly:8611:6','early:8611:12','oldEarly:8611:12',
      'early:8611:85','hide:8580:0','palm:8580:0','hide:9436:0'].includes(key)){
      assert(!saved.has(key));saved.set(key,{v,s,q,a});
    }
  }
}
// Ages 0 through 12 change. The extra sample at 13 is the first pair
// where both installations already agree without the diagnostic.
eq([index,book.views.length,saved.size,scenes,raw.size],[134,134,9,72,28]);
eq([...raw.keys()],Array.from({length:14},(_,k)=>[k+':0',k+':1']).flat());
const gains=[];
for(const age of [6,12]){
  const current=saved.get('early:8611:'+age),prior=saved.get('oldEarly:8611:'+age);
  for(const i of [0,1]){
    const a=prior.a[i],b=current.a[i];
    eq(a.projected,b.projected);assert(b.contrast>a.contrast);
    if(age===6)eq([a.projected,b.headStrong],[0,0]);else assert(b.headContrast>a.headContrast);
    gains.push([age,i,a.contrast,b.contrast,a.headContrast,b.headContrast]);
  }
}
function reject(tag,key,change){
  const {v,s,q}=saved.get(key),altered=structuredClone(q);change(altered);
  assert.throws(()=>identify(v,s,altered),{code:'ERR_ASSERTION'},tag);negatives.push(tag);
}
const first='early:8611:0',early='early:8611:6',before='oldEarly:8611:6',end='early:8611:85';
reject('substitute catch age',early,q=>q.age=0);
reject('display an old eye',early,q=>q.live=saved.get(before).q.live);
reject('label old game as new',before,q=>q.m='early');
reject('missed fade removal',early,q=>q.dark=saved.get(before).q.dark);
reject('relax active safety cut',before,q=>q.cut=0);
reject('skip final black',end,q=>q.black=false);
reject('made it inside',first,q=>q.cover='hidden');
reject('held an open hand','palm:8580:0',q=>q.used=true);
reject('lose intake','hide:8580:0',q=>q.held=false);
reject('claim catch','hide:9436:0',q=>q.phase='caught');
reject('replace hiding mask','hide:9436:0',q=>q.study=null);
reject('shift view','hide:9436:0',q=>q.lens=saved.get(first).q.lens);
const check=saved.get(early),b=await rebuild('early',check.s);
assert.notEqual(check.a[0].eye,check.a[1].eye);
assert.throws(()=>recount(b.live,b.enemy,1,check.s.head[0],check.q.eyes[0].seen),{code:'ERR_ASSERTION'});
negatives.push('eyes reversed');
console.log('Independent stereo',index,'grip eyes',grips,'scene eyes',scenes,hash(readings));
console.log('Summed contrast per eye',JSON.stringify(gains));
console.log('Rejected view changes',negatives.length,hash(negatives));
