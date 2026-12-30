// Read the delivery directory as data. Never import or execute its scripts.
// node tools/lib/playtest-inventory.mjs out/work/play-preview [target commit] [--require-current]
// A successful inventory by itself says nothing about a hosted or signed-out tab.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {readFileSync,readdirSync,lstatSync,realpathSync} from 'node:fs';
import {resolve,relative} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {BODY_HZ} from '../../src/core/time.js';

const eq=assert.deepStrictEqual;
const git=(...args)=>execFileSync('git',['--no-optional-locks',...args],{maxBuffer:12e6}).toString().trimEnd();
const sha=b=>createHash('sha256').update(b).digest('hex');
const blob=b=>createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
const clean=p=>/^[a-zA-Z0-9_-][\w.-]*(?:\/[\w-][\w.-]*)*$/.test(p);
const paths=['src','public','config','data','index.html','vite.config.js','package.json','package-lock.json','tools/lib/private-preview.mjs'];
function files(at){
  const m=new Map();
  const rows=git('ls-tree','-rz',at,'--','public','data','deliver').split('\0').filter(Boolean);
  for(const row of rows){
    const [header,p]=row.split('\t'),[mode,type,id]=header.split(' ');
    if(p.startsWith('deliver/')&&!p.startsWith('deliver/Horror VR Game - 435 - '))continue;
    if(p.startsWith('data/')&&!/^data\/(free\.u8|sight\.u8|nav\.json)$/.test(p))continue;
    if(p.endsWith('_2k.jpg'))continue;
    eq([mode,type],['100644','blob']);assert(!m.has(p));m.set(p,id);
  }
  // Current builds load the court still from public, not the earlier
  // screenshot in deliver. Keep that fallback for unbatched previews.
  if(m.has('public/court.jpg'))for(const p of m.keys())if(p.startsWith('deliver/'))m.delete(p);
  return m;
}
const match=(s,re)=>{const a=[...s.matchAll(re)];eq(a.length,1,String(re));return a[0][1];};
function fileTree(root){
  const folder=resolve(root);eq(realpathSync(folder),folder);
  const result=new Map();
  function walk(path){
    for(const name of readdirSync(path).sort()){
      const f=resolve(path,name),key=relative(folder,f);
      assert(clean(key),key);
      const s=lstatSync(f);
      if(s.isDirectory())walk(f);
      else {assert(s.isFile()&&s.size>0&&s.size<64*1024**2,key);result.set(key,readFileSync(f));}
    }
  }
  walk(folder);return result;
}
function rev(id){
  assert(/^(?:HEAD|[0-9a-f]{7,40})$/.test(id));
  const name=git('rev-parse','--verify',id+'^{commit}');assert(/^[0-9a-f]{40}$/.test(name));return name;
}
export function inspect(tree,target='HEAD'){
  const seen=new Set(),entries=[],inventory=[];
  const get=p=>{
    assert(clean(p)&&tree.has(p),'Missing local file: '+p);
    const b=tree.get(p);assert(Buffer.isBuffer(b));
    if(!seen.has(p)){seen.add(p);entries.push([p,b.length,sha(b)]);}
    return b;
  };
  const html=get('index.html').toString();
  const entry=match(html,/src="\.\/(assets\/index-[\w-]+\.js)"/g);
  const wrapper=match(html,/src="\.\/(transport-[\da-f]{20}\.js)"/g);
  const code=get(entry).toString(),script=get(wrapper).toString();
  eq(wrapper,'transport-'+sha(script).slice(0,20)+'.js');
  const short=match(code,/commit:\x60([a-f0-9]{7,40})\x60/g);
  const controls=match(html,/data-controls="([\da-z]+)"/g);
  eq(controls,'committed');assert(code.includes('Drag with the left mouse button'));
  const stamped=rev(short),current=rev(target),then=files(stamped),now=files(current);
  // Vite emits these relative to assets/index-*.js, not the document.
  const referenced=name=>{
    assert(name.startsWith('assets/')&&name.split('/').length===2);
    assert(code.includes('new URL(`'+name.slice(7)+'`,import.meta.url)'),name);
  };
  // The last expression is (function transport(...) { ... })({...},60);
  // Parse only the JSON data, never the prefix or a JS expression.
  const start=script.lastIndexOf(')({'),tail=','+BODY_HZ+');\n';
  assert(start>0&&script.endsWith(tail));
  const text=script.slice(start+2,-tail.length),packs=JSON.parse(text);
  eq(JSON.stringify(packs),text);eq(Object.getPrototypeOf(packs),Object.prototype);
  const track=(name,p,b)=>{
    const id=blob(b);eq(id,then.get(p),'Does not match stamp: '+p);
    assert(then.delete(p),p);
    inventory.push({name,p,n:b.length,id,current:now.get(p)??null});now.delete(p);
  };
  let raw=0,encoded=0;
  const batches=new Map();
  for(const [name,row] of Object.entries(packs)){
    const image = name==='firstlight.jpg'||/^(rooms|tex)\/.*\.(jpg|png)$/.test(name);
    assert(clean(name)&&(image||/\.(glb|exr|u8)$/.test(name)));assert(Array.isArray(row)&&(row.length===2||row.length===3));
    const [path,n,index]=row;
    assert(Number.isSafeInteger(n)&&n>0&&n<64*1024**2);
    // Count each download once and check each member with its own
    // declared length and Git blob, as the loader decodes it.
    if(!batches.has(path)){
      const bytes=get(path);eq(path,'packs/'+sha(bytes).slice(0,20)+'.json');
      encoded+=bytes.length;
      batches.set(path,{data:JSON.parse(bytes),used:new Set()});
    }
    const {data,used}=batches.get(path);
    if(row.length===3){
      assert(Array.isArray(data)&&Number.isSafeInteger(index)&&index>=0&&index<data.length,name);
      assert(!used.has(index),name);used.add(index);
    } else assert(typeof data==='string',name);
    const b64=row.length===3?data[index]:data;assert(typeof b64==='string');
    const compressed=Buffer.from(b64,'base64');eq(compressed.toString('base64'),b64);
    const b=gunzipSync(compressed,{maxOutputLength:n});eq(b.length,n);
    const u=name.match(/^assets\/(free|sight)-[\w-]+\.u8$/);
    if(u)referenced(name);
    track(name,u?'data/'+u[1]+'.u8':'public/'+name,b);
    raw+=n;
  }
  for(const [path,{data,used}] of batches)if(Array.isArray(data))eq(used.size,data.length,path);
  const covers=[...then.keys()].filter(p=>p==='public/court.jpg'||p.startsWith('deliver/'));eq(covers.length,1);
  const css=html.match(/href="\.\/(assets\/index-[\w-]+\.css)"/);
  if(css)get(css[1]);
  for(const name of [...tree.keys()].sort()){
    if(seen.has(name))continue;
    const b=get(name);
    if(name==='court.jpg')track(name,covers[0],b);
    else if(/^assets\/nav-[\w-]+\.json$/.test(name)){referenced(name);track(name,'data/nav.json',b);}
    else if(name==='firstlight.jpg'||/^(rooms|tex)\/.*\.(jpg|png)$/.test(name))track(name,'public/'+name,b);
    else {assert(/^assets\/bank-worker-[\w-]+\.js$/.test(name),'Unexpected delivery file: '+name);referenced(name);}
  }
  eq([...then.keys()],[]);eq(seen.size,tree.size);
  for(const name of seen)if(/\.(?:html|js)$/.test(name))
    assert(!/localStorage|sessionStorage|indexedDB|pointerlock|fullscreen/i.test(get(name).toString()),name);
  const changed=inventory.filter(v=>v.current!==v.id).map(v=>v.p).sort(),missing=[...now.keys()].sort();
  const diff=git('diff','--name-only',stamped,current,'--',...paths).split('\n').filter(Boolean);
  const runtime=diff.filter(p=>!p.endsWith('.md'));
  const snapshot=sha(JSON.stringify(entries.sort(([a],[b])=>a<b?-1:a>b?1:0)));
  return {stamped,current,entry,wrapper,controls,rate:BODY_HZ,entries:tree.size,packed:Object.keys(packs).length,
    payloads:inventory.length,raw,encoded,snapshot,decoded:sha(JSON.stringify(inventory)),changed,missing,diff,
    sameGameInputs:!runtime.length&&!changed.length&&!missing.length};
}
export function audit(root,target='HEAD'){return inspect(fileTree(root),target);}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [root='out/work/play-preview',target='HEAD',option,...rest]=process.argv.slice(2);
  eq(rest,[]);assert(option===undefined||option==='--require-current');
  const report=audit(root,target);
  console.log('Local inventory',JSON.stringify(report));
  console.log('Hosted content and signed-out access: UNKNOWN');
  if(option)assert(report.sameGameInputs,'This directory does not represent the requested game.');
}
