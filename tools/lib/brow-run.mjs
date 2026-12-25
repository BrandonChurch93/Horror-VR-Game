// R677. One software replay on the R676 package. All changes in this
// test are temporary, stopped drawings. Re-open lossless pixels from disk.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {compare} from './valve-glance-stage.mjs';
import {build,open,trial} from './casket-run.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {gl} from './xr-edge-pair.mjs';
import {space} from './van-xr-live.mjs';
import {sha,hash} from './listener-walk.mjs';
import {program,reference,views} from './brow-live.mjs';

const eq=assert.deepStrictEqual,n=640,dir='out/work/brow524';
const raw={width:2*n,height:n,channels:3},prefix='data:image/png;base64,';
const json=x=>Buffer.from(JSON.stringify(x)+'\n');
export const original='6083e629bc5f71d02e650ad8759fea4f88004e006b8ca42e62b0290a6f2fde5f';
// A new capture may share immutable bytes with its control, never an
// inode. Both the new and old manifests must name the exact file hash.
export function earlier(key,entry,base){
  if(!/^step-\d+-[a-zA-Z]+\.webp$/.test(key))return;
  const item=base.record.entries['veil/'+key];
  if(!item||item[1]!==entry[1])return;
  eq(item.slice(0,2),entry);
  const [,h,id,path]=item;
  assert(['fresh','old','R675'].includes(id));
  assert(/^(?:dash|veil|probe)\/step-\d+-[a-zA-Z]+\.webp$/.test(path));
  const file=join('out/work',id==='R675'?'effigy522-cpu':'casket523-'+id,path);
  eq(fs.realpathSync(file),resolve(file));assert(fs.lstatSync(file).isFile());
  const data=fs.readFileSync(file);eq([data.length,sha(data)],[entry[0],h]);return data;
}
function read(key){
  assert(/^(step-\d+-[a-zA-Z]+\.webp|visit\.json\.gz|record\.json)$/.test(key),key);
  const p=join(dir,key);eq(fs.realpathSync(p),resolve(p));
  assert(fs.lstatSync(p).isFile());return fs.readFileSync(p);
}
export function check(v,a,p){
  for(const k of ['summary','script','version','card','device','iwer','commands','query','eye','mode'])
    eq(v[k],a[k],k);
  assert(v.card.includes('SwiftShader'));
  eq([v.program,v.log.length,v.stop,v.failed,v.blocked,v.errors],[p.program,p.rows.length+p.extra.length,null,[],[],[]]);
  eq(v.shots.map(s=>s.step),p.marks);eq(v.shots.filter(s=>s.surface).map(s=>s.step),views);
}
export function reopen(expected=original){
  const b=read('record.json'),doc=JSON.parse(b),keys=new Set(['record.json']),local=new Set(keys);
  if(expected)eq(sha(b),expected);
  const {entries,basis}=doc;eq(basis,reference);
  const base=open('fresh',basis);
  function get(k){
    const exists=fs.existsSync(join(dir,k));
    if(exists)local.add(k);
    const data=exists?read(k):earlier(k,entries[k],base);
    assert(data,k);eq([data.length,sha(data)],entries[k],k);keys.add(k);return data;
  }
  const v=JSON.parse(gunzipSync(get('visit.json.gz'))),p=program('veil');
  check(v,base.visits.veil,p);
  for(const s of v.shots)for(const f of s.frames)if(!f.copy)get(f.image.file);
  eq([...local].sort(),fs.readdirSync(dir).sort());
  eq(Object.keys(entries).sort(),[...keys].filter(k=>k!=='record.json').sort());
  return {p,v,base,digest:sha(b),layers:s=>decode(s,n,get),get,entries};
}
async function capture(){
  assert(!process.env.GAME_GPU);const p=program('veil'),a=open('fresh',reference);
  const b=await build('fresh');eq(b.summary,a.record.summary);
  let v;
  await compare(trial,dir,['veil'],()=>b,()=>p,q=>{assert(!v);v=q;});
  check(v,a.visits.veil,p);
  const entries={};let bytes=0;
  function save(key,data){
    assert(!Object.hasOwn(entries,key));space(data.length+1048576);
    fs.writeFileSync(join(dir,key),data,{flag:'wx',flush:true});assert(read(key).equals(data));
    if(key!=='record.json')entries[key]=[data.length,sha(data)];
    bytes+=data.length;
  }
  const layersWritten=await encode(v,save,read);
  save('visit.json.gz',gzipSync(json(v)));save('record.json',json({basis:reference,entries}));
  const q=reopen(null);eq(hash(q.v),hash(v));
  console.log('H17',q.digest,v.commands,v.program,bytes,'bytes',v.log.length,'inputs',v.shots.length,'views',layersWritten,'layers');
}
// Keep a true round trip here, including the raw GL readback. A second
// recording may reuse only proven equal encoded bytes, after drawing.
export async function encode(v,save,read){
  let layers=0;
  for(const s of v.shots){
    const seen=new Map();
    for(const f of s.frames){
      const m=f.mode;assert(/^[a-zA-Z]+$/.test(m)&&!seen.has(m));layers++;
      let rgb;
      if(f.copy!==null){
        eq(f.url,null);rgb=seen.get(f.copy);assert(rgb);
      }else{
        assert(f.url.startsWith(prefix));const png=Buffer.from(f.url.slice(prefix.length),'base64');
        f.png=sha(png);const {info,data}=await sharp(png).removeAlpha().raw().toBuffer({resolveWithObject:true});
        eq([info.width,info.height,info.channels],[2*n,n,3]);rgb=data;
        const diff=Buffer.from(rgb),delta=m!=='live';
        if(delta){
          const live=seen.get('live');assert(live);
          for(let i=0;i<diff.length;i++)diff[i]=(diff[i]-live[i])&255;
        }
        const bytes=await sharp(diff,{raw}).webp({lossless:true,effort:3}).toBuffer();
        const file='step-'+(s.step+(s.age??0))+'-'+m+'.webp';save(file,bytes);
        f.image={file,webp:sha(bytes),delta};
      }
      delete f.url;f.rgb=sha(rgb);seen.set(m,rgb);eq(f.gl,[0,1].map(e=>gl(rgb,n,e)));
    }
    const pixels=await decode(s,n,read);
    for(const [m,rgb] of seen)assert(rgb.equals(pixels[m]));
    if(pixels.held)assert(pixels.live.equals(pixels.held)&&pixels.live.equals(pixels.again));
  }
  return layers;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,...args]=process.argv.slice(2);eq(args,[]);
  if(op==='capture')await capture();
  else{
    eq(op,'check');const q=reopen();
    for(const s of q.v.shots)await q.layers(s);
    console.log('Verified',q.digest,q.v.shots.length,'stereo samples');
  }
}
