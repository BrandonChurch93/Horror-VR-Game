// R516. Read a pair of pre- and post-encoding records plus the exact
// stereo WebPs. Never extract archives to disk. The only names admitted
// are known before the browser is started, from the controller script.
import assert from 'node:assert/strict';
import {lstatSync,readFileSync as read,readdirSync,realpathSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {sha,hash} from './listener-walk.mjs';
import {driver} from './van-xr-live.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {target} from './tablet-guard-target.mjs';
import {query,eye} from './alarm-route.mjs';
import {scriptFor} from './alarm-live.mjs';

const eq=assert.deepEqual;
const pins={
  hold:['661aa1ce81323d7cde63b44e228238e02dd80bfc5b48c1ac42d2b2f79dddd53c',
    '58ff5c720e24341f6ce6a6629d9a65d33c7c5a53bf209c4e65bf3ce87272d17b',98,27],
  retake:['9ee17e80169d620e145ffdd242e5eb0739d3521a578c95531b0252693e5ad959',
    '66da331ee2474ac4b1e9a54974c9644cddd5e7c4e8dd25ee2fb954031bec1dc2',108,33]
};
export function program(p){
  const keys=[hash(p.rows),sha(scriptFor(p)),p.rows.length,p.photos.length];
  eq(p.commands,keys[0]);eq(keys,pins[p.mode]);
  return keys.slice(0,2);
}
function regular(f,max){
  eq(realpathSync(f),resolve(f));const s=lstatSync(f);
  assert(s.isFile()&&s.size>0&&s.size<=max,f);
  const b=read(f);eq(b.length,s.size);return b;
}
function archive(buf,allowed){
  const a=gunzipSync(buf,{maxOutputLength:96e6}),out=new Map();
  eq(a.length%512,0);
  let i=0;
  while(i<a.length){
    const h=a.subarray(i,i+512);i+=512;
    if(h.every(x=>x===0)){
      assert(i+512<=a.length&&a.subarray(i).every(x=>x===0));return out;
    }
    const text=(pos,n)=>h.subarray(pos,pos+n).toString('utf8').split('\0')[0];
    const oct=(pos,n)=>{const s=text(pos,n).trim();assert(/^[0-7]+$/.test(s));return parseInt(s,8);};
    eq(oct(148,8),h.reduce((sum,c,k)=>sum+(k>=148&&k<156?32:c),0));
    eq([text(157,100),text(345,155)],['','']);
    const name=text(0,100),type=text(156,1),size=oct(124,12);
    if(name==='./'&&type==='5'&&size===0&&i===512)continue;
    const k=name.replace(/^\.\//,'');
    assert(type==='0'||type==='');assert(allowed.has(k)&&!out.has(k),k);
    assert(size>0&&size<=4e6&&i+size<=a.length);
    out.set(k,a.subarray(i,i+size));i+=Math.ceil(size/512)*512;
  }
  assert.fail('missing tar terminator');
}
export function readVisit(dir,p){
  const names=new Set(['visit.json.gz','observations.json.gz',...p.photos.map(k=>k+'.webp')]);
  let data,tar;
  eq(realpathSync(dir),resolve(dir));
  if(lstatSync(dir).isFile()){
    const b=regular(dir,96e6);tar=sha(b);data=archive(b,names);
  }else{
    assert(lstatSync(dir).isDirectory());eq(readdirSync(dir).sort(),[...names].sort());
    data=new Map([...names].map(n=>[n,regular(join(dir,n),4e6)]));
  }
  eq([...data.keys()].sort(),[...names].sort());
  const get=k=>{assert(names.has(k),k);return data.get(k);};
  const files=Object.fromEntries([...names].sort().map(k=>[k,sha(get(k))]));
  const load=k=>JSON.parse(gunzipSync(get(k),{maxOutputLength:24e6}));
  const v=load('visit.json.gz'),obs=load('observations.json.gz');
  // The first save precedes the encoder. It must be exactly the same
  // reading, with just the later image digests omitted.
  const shots=v.shots.map(s=>({...s,frames:s.frames.map(({image,...f})=>f)}));
  eq({...v,shots},obs,'observations changed during encoding');
  eq(v.mode,p.mode);
  return {v,get,files,tar};
}

export function transport(v,p,build){
  const {summary,files,site}=build;eq(summary,target);
  eq([v.summary,v.script,v.query,v.eye,v.mode],[target,target.js,query,eye,p.mode]);
  eq([v.commands,v.program],program(p));
  eq([v.stop,v.errors,v.failed,v.blocked],[null,[],[],[]]);
  eq([v.version,v.device,v.iwer],['159.0.8154.6','Meta Quest 3',driver]);
  eq(sha(read('node_modules/iwer/build/iwer.min.js')),driver);
  eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
  assert(v.card.includes('SwiftShader'));
  const seen=new Map();
  for(const r of v.requests){
    const f=files.get(r.key);assert(f,r.key);
    const url=r.key==='index.html'?'/?'+new URLSearchParams(query):'/'+r.key;
    eq([r.url,r.method,r.status,r.rejected,r.type,r.n,r.hash],[url,'GET',200,null,f.type,f.b.length,f.hash]);
    if(seen.has(r.key)){
      assert(/^assets\/sight-[-\w]+\.u8$/.test(r.key));eq(r,seen.get(r.key));
    }
    seen.set(r.key,r);
  }
  const quest=k=>(!k.startsWith('statues/')||k==='statues/mammoth_play.glb')&&!k.startsWith('assets/bank-worker-');
  eq([...seen.keys()].sort(),[...files.keys()].filter(quest).sort());
  eq(v.requests.filter(r=>r.dest==='document').map(r=>r.key),['index.html']);
  eq([seen.get(site.asset).hash,seen.get('index.html').hash],[target.js,target.html]);
  assert(v.requests.length<=seen.size+1);
  return {distinct:seen.size,total:v.requests.length,files:hash([...seen].sort())};
}
export async function stereo({v,get},p){
  eq(v.shots.map(s=>s.label),p.photos);
  const images=[];
  for(const s of v.shots){
    const r=v.log[s.index];
    eq([s.index,s.step,s.clock,s.frames.length],[p.labels.indexOf(s.label),r.game.steps,r.clock,1]);
    const [f]=s.frames,dims=[r.count,r.clock,r.game.steps,r.phase,r.views,r.prompt];
    eq(f.probe,dims);eq(f.frame,dims);
    const [pixels]=await unpack(s,get,eye);
    assert(f.unlike>0&&pixels.some(x=>x>0),s.label);
    images.push([s.label,s.step,f.image.rgb]);
  }
  return {draws:images.length,rgb:hash(images)};
}
