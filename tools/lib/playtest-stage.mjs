// R781. Rebuild the normal game in memory. Do not read dist, publish,
// copy the checkout, or update the differently packaged private preview.
// node tools/lib/playtest-stage.mjs [--packed]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readFileSync,realpathSync,lstatSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {build} from 'vite';
import config from '../../vite.config.js';
import {BODY_HZ} from '../../src/core/time.js';
import {inspect} from './playtest-inventory.mjs';
import {sha,digest} from './locker-night.mjs';
import {byName,resources,media,checkLinks,mounts,serve} from './static-night-package.mjs';

const eq=assert.deepStrictEqual;
const git=(...args)=>execFileSync('git',['--no-optional-locks',...args],{encoding:'utf8',maxBuffer:12e6}).trimEnd();
const source=['src','public','config','data','index.html','vite.config.js','package.json','package-lock.json'];
const clean=()=>eq(git('status','--porcelain','-uall','--',...source),'','Use the committed game');
const bytes=p=>{
  eq(realpathSync(p),resolve(p));assert(lstatSync(p).isFile());
  return readFileSync(p);
};
const blob=b=>createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
function manifest(files){
  // These names are assembled by the game, not HTML or module imports.
  const rooms=JSON.parse(bytes('data/rooms.json')),props=JSON.parse(bytes('data/props.json'));
  const seen=new Set();
  function object(name,{bytes:n,sha256}){
    const item=files.get(name);assert(item,name);eq([item.b.length,item.hash],[n,sha256],name);
    seen.add(name);
  }
  for(const r of Object.values(rooms)){
    object(r.file,r);
    for(const t of [r.light,r.air]){
      eq(t.room_sha256,r.sha256);object(t.one,t);
    }
  }
  for(const p of Object.values(props))object(p.file,p);
  for(const k of ['mugs','mugs_broken','rack','gauntlet','shield'])assert(seen.has('props/'+k+'.glb'));
  for(const k of ['left','right'])assert(files.has('hands/'+k+'.glb'));
  return {rooms:Object.keys(rooms).length,props:Object.keys(props).length,unique:seen.size};
}
async function check(files,mount,entry,packed){
  const s=await serve(files,mount),rows=[];
  try{
    for(const [name,{type,b,hash}] of files){
      const r=await fetch(new URL(name,s.url),{redirect:'error'});
      eq([r.status,r.headers.get('content-type'),Number(r.headers.get('content-length')),
        r.headers.get('x-content-type-options')],[200,type,b.length,'nosniff'],name);
      const copy=Buffer.from(await r.arrayBuffer());eq(sha(copy),hash,name);assert(copy.equals(b),name);
      rows.push([name,b.length,hash,type]);
    }
    const index=await fetch(s.url,{redirect:'error'});
    eq([index.status,index.headers.get('content-type'),sha(Buffer.from(await index.arrayBuffer()))],
      [200,'text/html',files.get('index.html').hash]);
    const notShipped=['data/dist.u16','kit/PROGRESS.md','src/game/game.js','assets/bank.js','missing.jpg'];
    if(mount!=='/')notShipped.push('/'+entry);
    for(const name of notShipped){
      const r=await fetch(new URL(name,s.url),{redirect:'error'});
      eq([r.status,(await r.arrayBuffer()).byteLength],[404,0],name);
    }
    eq(s.requests.length,rows.length+1+notShipped.length);
    const result={mount,count:rows.length,index:true,absent:notShipped.length,manifest:digest(rows)};
    if(packed)result.unpacked=await unpack(s.url,packed);
    return result;
  }finally{await s.close();}
}
// Exercise the loader's Web API data path in Node, using the delivered
// manifest rather than the writer's table. This does not start WebXR.
async function unpack(base,{wrapper,loader,production}){
  const fetchLocal=async name=>{
    const url=new URL(name,base);
    assert(url.href.startsWith(String(base)),name);
    const r=await fetch(url,{redirect:'error'});eq(r.status,200,name);return r;
  };
  const text=await (await fetchLocal(wrapper)).text();
  const before='('+loader+')(',after=','+BODY_HZ+');\n';
  eq(wrapper,'transport-'+sha(text).slice(0,20)+'.js');
  assert(text.startsWith(before)&&text.endsWith(after));
  const map=JSON.parse(text.slice(before.length,-after.length)),seen=new Set(),rows=[];
  for(const [key,[path,length]] of Object.entries(map)){
    const b64=await (await fetchLocal(path)).json();
    const zipped=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));
    const stream=new Blob([zipped]).stream().pipeThrough(new DecompressionStream('gzip'));
    const b=Buffer.from(await new Response(stream).arrayBuffer());
    eq(b.length,length,key);assert(b.equals(production.get(key).b),key);
    seen.add(key);rows.push([key,b.length,sha(b)]);
  }
  eq(seen,new Set([...production.keys()].filter(k=>/\.(u8|glb|exr)$/.test(k))));
  return {count:seen.size,bytes:rows.reduce((sum,row)=>sum+row[1],0),digest:digest(rows)};
}
// Rehearse the host-specific package without touching its live directory.
// private-preview.mjs empties that directory when run. Read the two literal
// templates as data instead; fail closed if the packaging recipe changes.
async function pack(production,head){
  const recipe=bytes('tools/lib/private-preview.mjs');
  eq(sha(recipe),'c9ff81dc13453861bbe0081612504032ee19d8662c41574fb82873c56f79a312');
  const src=recipe.toString(),tick=String.fromCharCode(96);
  const literal=(start,end)=>{
    const i=src.indexOf(start),j=src.indexOf(end,i+start.length);
    assert(i>=0&&j>i);return src.slice(i+start.length,j);
  };
  const mount=literal('const mount = '+tick,tick+';');
  const loader=literal('\n// paths in the pack list. Image tags, scripts and ordinary JSON load normally.\n','\nconst js = ');
  assert(loader.startsWith('function transport(')&&loader.endsWith('}'));
  const changed=new Set(),controls={name:'playtest-drag',enforce:'pre',transform(code,id){
    if(id!==resolve('src/game/input.js')&&id!==resolve('src/game/tune.js'))return null;
    changed.add(id);
    if(id===resolve('src/game/input.js')){
      assert(code.includes('keys, drag'));
      code=code.replaceAll("typeof canvas.requestPointerLock === 'function'",'false')
        .replaceAll('canvas.requestPointerLock()','undefined');
    }
    return {code:code.replaceAll('document.pointerLockElement','null')
      .replaceAll('document.exitPointerLock?.()','void 0'),map:null};
  }};
  const preview=await build({...config,configFile:false,plugins:[controls],logLevel:'warn',
    build:{...config.build,write:false,copyPublicDir:false,emptyOutDir:false},
    define:{...config.define,__HVG_PLAYTEST_TAB__:'true','globalThis.localStorage':'globalThis.__previewPreferences',
      'window.localStorage':'globalThis.__previewPreferences'}});
  eq(changed.size,2);
  const data=new Map(),table={};
  const add=(name,b)=>{assert(!data.has(name),name);data.set(name,b);};
  for(const a of preview.output){
    const b=Buffer.from(a.type==='asset'?a.source:a.code);
    if(!/^assets\/index-.*\.js$/.test(a.fileName)&&a.fileName!=='index.html'){
      assert(b.equals(production.get(a.fileName).b),a.fileName);
    }
    if(!a.fileName.endsWith('.u8'))add(a.fileName,b);
  }
  for(const [name,{b}] of production){
    if(name==='index.html'||/\.(js|json)$/.test(name)||name.endsWith('_2k.jpg'))continue;
    if(/\.(jpg|png)$/.test(name)){add(name,b);continue;}
    assert(/\.(glb|exr|u8)$/.test(name),name);
    const bin=Buffer.from(JSON.stringify(gzipSync(b,{level:4}).toString('base64')));
    const path='packs/'+sha(bin).slice(0,20)+'.json';
    if(data.has(path))assert(data.get(path).equals(bin));else add(path,bin);
    table[name]=[path,b.length];
  }
  const cover=git('ls-tree','-r','--name-only',head,'--','deliver').split('\n')
    .filter(p=>p.startsWith('deliver/Horror VR Game - 435 - ')&&p.endsWith('.jpg'));
  eq(cover.length,1);add('court.jpg',bytes(cover[0]));
  const script=Buffer.from('('+loader+')('+JSON.stringify(table)+','+BODY_HZ+');\n');
  const name='transport-'+sha(script).slice(0,20)+'.js';
  add(name,script);
  const html=data.get('index.html').toString().replace('<html lang="en">','<html lang="en" data-controls="committed">')
    .replace('<head>','<head>\n<script src="./'+name+'"></script>').replace('<body>','<body>\n'+mount);
  assert(html.includes('id="opening"')&&html.includes('src="./court.jpg"'));
  data.set('index.html',Buffer.from(html));
  const audit=inspect(data,head);
  assert(audit.sameGameInputs);eq(audit.stamped,head);
  const files=new Map([...data].sort(byName).map(([n,b])=>{
    const type=media(n);assert(type&&b.length,n);return [n,{type,b,hash:sha(b)}];
  }));
  const checks=[];
  for(const path of mounts)checks.push(await check(files,path,audit.entry,{wrapper:name,loader,production}));
  eq(checks[0].manifest,checks[1].manifest);
  eq(checks[0].unpacked,checks[1].unpacked);
  eq([checks[0].unpacked.count,checks[0].unpacked.bytes],[audit.packed,audit.raw]);
  // Negative controls are isolated Maps. Do not mutate either real package.
  const missing=new Map(data),wrong=new Map(data),stale=new Map(data);
  const [handle]=table['props/mugs.glb'],[broken]=table['props/mugs_broken.glb'];
  assert(missing.delete(handle));
  wrong.set(handle,data.get(broken));
  const texture=[...data.keys()].find(k=>k.startsWith('tex/')&&k.endsWith('.jpg'));
  assert(texture);stale.set('court.jpg',data.get(texture));
  assert.throws(()=>inspect(missing,head),/Missing local file: packs\//);
  assert.throws(()=>inspect(wrong,head),e=>e.code==='ERR_ASSERTION'&&e.actual===handle&&e.expected===broken);
  assert.throws(()=>inspect(stale,head),/Does not match stamp: deliver\//);
  return {audit,checks,rejected:['missing mugs pack','swapped intact and broken mugs','wrong loading still']};
}
export async function stage({packed=false}={}){
  clean();
  const head=git('rev-parse','HEAD'),stamp=git('rev-parse','--short','HEAD');
  eq(JSON.parse(config.define.__COMMIT__),stamp);
  eq(config.base,'./');
  const files=new Map(),links=[];
  const add=(name,b)=>{
    const type=media(name);
    assert(type&&b.length&&/^[\w.-]+(?:\/[\w.-]+)*$/.test(name)&&!name.includes('..'),name);
    assert(!files.has(name),name);
    files.set(name,{type,b,hash:sha(b)});
    links.push(...resources(name,b));
  };
  // No Vite output directory and no config cache. The public directory
  // is reconstructed exclusively from tracked game files.
  const result=await build({...config,configFile:false,logLevel:'warn',
    build:{...config.build,write:false,copyPublicDir:false,emptyOutDir:false}});
  for(const a of result.output)add(a.fileName,Buffer.from(a.type==='asset'?a.source:a.code));
  const emitted=[...files.keys()].sort();
  const one=re=>{const a=emitted.filter(x=>re.test(x));eq(a.length,1,String(re));return a[0];};
  const entry=one(/^assets\/index-[\w-]+\.js$/),worker=one(/^assets\/bank-worker-[\w-]+\.js$/);
  eq(emitted.length,6);assert(files.get(entry).b.includes('commit:`'+stamp+'`'));
  for(const [id,ext] of [['free','u8'],['sight','u8'],['nav','json']]){
    const key=one(new RegExp('^assets/'+id+'-[\\w-]+\\.'+ext+'$'));
    assert(files.get(key).b.equals(bytes('data/'+id+'.'+ext)),key);
  }
  const rows=git('ls-tree','-rz',head,'--','public').split('\0').filter(Boolean);
  for(const row of rows){
    const [,id,name]=row.match(/^100644 blob ([0-9a-f]{40})\tpublic\/([\w./-]+)$/);
    const b=bytes('public/'+name);eq(blob(b),id,name);add(name,b);
  }
  const {edges,faults}=checkLinks(links,files);eq(faults,[]);
  for(const name of emitted)if(name!=='index.html')assert(edges.some(e=>e.path===name),name);
  const indexed=manifest(files),ordered=new Map([...files].sort(byName));
  const list=[...ordered].map(([name,{b,hash,type}])=>[name,b.length,hash,type]);
  const sum=digest(list),checks=[];
  for(const mount of mounts){
    const test=await check(ordered,mount,entry);eq(test.manifest,sum);checks.push(test);
  }
  const extra=packed?{preview:await pack(ordered,head)}:{};
  eq(git('rev-parse','HEAD'),head);clean();
  return {head,entry,worker,publicFiles:rows.length,emitted,files:list.length,bytes:list.reduce((a,x)=>a+x[1],0),
    literalEdges:edges.length,indexed,manifest:sum,checks,...extra};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const args=process.argv.slice(2);assert(!args.length||args.length===1&&args[0]==='--packed');
  console.log('In-memory game only',JSON.stringify(await stage({packed:args.length>0})));
  console.log('Local HTTP only. Hosted content, signed-out HTTPS and physical Quest play: UNKNOWN.');
}
