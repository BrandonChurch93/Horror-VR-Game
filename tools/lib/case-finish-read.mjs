// R504. Independently verify a closed recording, including the physical
// image from the live frame, not just the zero-time read made after it.
// node tools/lib/case-finish-read.mjs early|full DIRECTORY
import assert from 'node:assert/strict';
import {readFileSync as read,lstatSync,realpathSync,readdirSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {record} from './egress-read.mjs';
import {events} from './van-xr-read.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {original} from './van-entry-read.mjs';
import {changes} from './case-key-read.mjs';
import {driver} from './van-xr-live.mjs';
import {expanded} from './doorway-route.mjs';
import {hz,per,rules,hash,sha} from './listener-walk.mjs';
import {game,tree,pin} from './tap-cover-live.mjs';
import {route,marks} from './case-finish-route.mjs';
import {scriptFor} from './case-finish-live.mjs';

const eq=assert.deepEqual;
const pins={
  early:['a4d98fd262c1a0e7313b4e2c4358b9257ccf9f5b07d67e3e2ed998a913181e51','66f4f19c153ff37b8bf175f02f56c68aa9a0e6ad4d66cfd54bbed50b598e6757','e7e6355e80a272ec30c97a498ffb47e33f9805f2d63ea8f76238167d0829ff49'],
  full:['d70c915ab6f6eb7008f2a4641ab06c468130797875d9bc7275422d9abb5fdc0b','09d8a2a87808365568489a27c38a5f0a3665789e1c20a1f791526bf9c94fa3d7','4d972836564fa2d581934bafa3eebebd4fca627a9cfb3793ab4e903610e95dac']
};
export const baseline={game,tree,manifest:pin,files:130,asset:'assets/index-ihkUUfvF.js',
  js:'10e3418f5db7b27b37aba8023edca08b25aa6c395a9b2568669b2393f7460196',
  html:'872be3ee04ecfeeb6bde2ebcaddfa1f4fb3f278634e751ad9bb46657e1ab9d14'};

export function network(v,p,expected=baseline){
  eq([v.stop,v.interruption,v.failed,v.blocked,v.errors],[null,null,[],[],[]]);
  eq(v.mode,p.mode);eq([v.commands,v.program,p.held],pins[p.mode]);
  eq([v.commands,v.program],[p.commands,sha(scriptFor(p))]);
  const s=v.summary;
  eq(s,expected);eq(v.script,s.js);
  eq([v.iwer,v.query,v.eye,v.device,v.version],[driver,p.query,p.payload.eye,'Meta Quest 3','159.0.8154.6']);
  eq(sha(read('node_modules/iwer/build/iwer.min.js')),driver);
  eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
  assert(v.card.includes('SwiftShader'));
  const files=new Map();
  for(const r of v.requests){
    const url=r.key==='index.html'?'/?'+new URLSearchParams(v.query):'/'+r.key;
    eq([r.url,r.method,r.status,r.rejected],[url,'GET',200,null]);
    assert(r.n>0&&/^[0-9a-f]{64}$/.test(r.hash));
    if(files.has(r.key)){
      assert(/^assets\/sight-[-\w]+\.u8$/.test(r.key));eq(r,files.get(r.key));
    }
    files.set(r.key,r);
  }
  eq([files.size,files.get(s.asset).hash,files.get('index.html').hash],[120,s.js,s.html]);
  assert(v.requests.length<=files.size+1);
  files.delete(s.asset);files.delete('index.html');
  const shared=hash([...files].sort());
  eq(shared,'f5c18238cdf9a40a1dd38a8ac3b3f7745c498614c930090a9e31a3cda0034b02');
  return {responses:v.requests.length,distinct:files.size+2,shared};
}

export function clocks(v,p){
  const {log,beats,displays,shots,first:f}=v,{timeline,payload:{rows},end}=p;
  eq([hz,per,rules.dt,v.eye,end],[60,15,.25,320,7444]);
  eq(v.before,{phase:'title',night:0});
  eq([f.phase,f.night,f.seed,f.step,f.t,f.brain,f.player.room,f.faults,f.result],
    ['night',1,1,0,0,null,'office',[],null]);
  eq([log.length,displays.length,beats.length],[rows.length,rows.length,Math.ceil(end/per)]);
  const offset=log[2].clock,black=[];
  let count=log[0].count,photo=0;
  assert(Number.isSafeInteger(offset)&&offset>=hz&&Number.isSafeInteger(count)&&count>0);
  eq(shots.map(s=>s.step),marks);
  for(const [i,r] of log.entries()){
    const {k,sample}=timeline[i],phase=i<2?'title':'night',body=Math.max(k,0),d=displays[i];
    eq(r.controls,rows[i],'controller '+i);
    eq([r.i,r.phase,r.clock,r.count,r.game.steps,r.asked,r.nightSteps,r.views,r.wish.hands,
      r.source,r.seen,r.present,r.light,r.tier,r.reports,r.catch],
      [i,phase,offset+k,count,body,body,body,2,2,'VR sticks and hands','visible',true,'right','quest',[],null],'clock '+i);
    if(i>=2){
      const ticks=Math.ceil(body/per);
      eq([r.rule,r.t,r.result],[ticks,Math.max(0,ticks-1)*rules.dt,null]);
      eq(r.actors.map(q=>q.id),['statue','lamp','listener']);eq(r.jar.code,'N3');
    }
    eq([d.n,d.count,d.clock,d.body,d.phase,d.aligned,d.original],[r.controls.n,count,r.clock,body,phase,true,undefined]);
    eq(d.eyes.length,2);assert(d.unlike>=0&&d.unlike<=255);
    for(const [e,q] of d.eyes.entries()){
      eq([q.eye,q.x,q.y,q.width,q.height],[e?'right':'left',320*e,0,320,320]);
      assert(q.mean>=0&&q.mean<=255&&q.lit>=0&&q.lit<=1&&/^[0-9a-f]{1,8}$/.test(q.hash));
    }
    if(d.eyes.some(q=>!q.mean)){
      eq([d.eyes[0].mean,d.eyes[1].mean,r.veil.cut],[0,0,1],'unexpected black display '+k);
      black.push([i,k]);
    }
    if(sample){
      const s=shots[photo++],extra=Number(!d.samePNG);
      eq(typeof d.samePNG,'boolean');
      eq([s.index,s.label,s.clock,s.step,s.frames.length,r.veil.cut],
        [i,'step-'+k,r.clock,body,1+extra,0]);
      eq(s.frames[0].gl,d.eyes);
      for(const [j,f] of s.frames.entries()){
        eq([f.mask,f.words,f.frame],[false,r.lines,count+1+j-extra]);
        for(const key of ['rig','head','torch','veil','catch','hide','edge'])eq(f[key],r[key],key+' '+k);
      }
      // A saved copy of the moving frame isn't an extra draw.
      count++;
    }else eq(d.samePNG,undefined);
    count++;
  }
  eq(photo,marks.length);
  eq(black,[[2,0],...Array.from({length:6},(_,i)=>[155+i,2283+3*i]),
    ...Array.from({length:45},(_,i)=>[218+i,3151+i])],'title and two H8 transitions only');
  eq(hash(expanded(log.map(r=>r.controls))),p.held);
  const a=log.at(-1),z=v.final,ticks=events(v);
  eq([a.game.steps,z.phase,z.step,z.t,z.player,z.creatures,z.faults,z.result],
    [end,'night',a.rule,a.t,a.player,a.actors,a.faults,null]);
  return {offset,packets:rows.length,steps:end,checks:photo,black,ticks:ticks.ticks,
    controls:p.held,rules:hash(beats),displays:hash(displays),end:z.t};
}

async function pictures(v,dir,obs){
  const used=new Set(['visit.json.gz','observations.json.gz']),pixels=[],delta=[];
  const get=f=>{
    assert(!used.has(f));used.add(f);
    const path=join(dir,f);eq(realpathSync(path),resolve(path));assert(lstatSync(path).isFile());
    return read(path);
  };
  const plain=original(v);
  for(const [i,s] of v.shots.entries()){
    const [rgb,repeat]=await unpack(s,get,v.eye);
    assert(rgb.some(Boolean));pixels.push(rgb);
    if(!repeat)continue;
    // The sealed pre-encoding log held the PNG separately. Check its
    // bytes and all RGB before comparing that log with the packed one.
    const uri=obs.displays[s.index].original,prefix='data:image/png;base64,';
    assert(uri.startsWith(prefix));
    const bytes=Buffer.from(uri.slice(prefix.length),'base64');
    eq(sha(bytes),s.frames[0].image.raw);
    const raw=await sharp(bytes,{limitInputPixels:2*v.eye**2}).removeAlpha().raw().toBuffer();
    assert(rgb.equals(raw));
    plain.shots[i].frames.shift();plain.displays[s.index]={...plain.displays[s.index],original:uri};
    delta.push([s.step,...changes(rgb,repeat,v.eye)]);
  }
  eq(plain,obs,'unpacked observation log');
  eq([...used].sort(),readdirSync(dir).sort());
  return {pixels,delta};
}
export async function inspect(mode,dir,expected=baseline){
  const p=route(mode),{data:v,record:visit}=record(dir),obs=record(dir,'observations');
  const served=network(v,p,expected),timing=clocks(v,p);
  const {pixels,delta}=await pictures(v,dir,obs.data);
  const info={mode,visit,observations:obs.record,summary:v.summary,served,timing,delta,
    motion:hash(pixels.map(sha)),version:v.version,commands:v.commands,program:v.program};
  return {v,p,pixels,info};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,...etc]=process.argv.slice(2);eq(etc,[]);
  console.log('Recording',JSON.stringify((await inspect(mode,dir)).info));
}
