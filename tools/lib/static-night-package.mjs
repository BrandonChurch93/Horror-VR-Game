// QA 21. Only the physical, production dist from the accepted game.
// Neither Vite's preview server nor paths in public can answer a request.
// node tools/lib/static-night-package.mjs GAME [--report FILE] [--strict]
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,realpathSync,writeFileSync} from 'node:fs';
import {resolve,join,extname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {once} from 'node:events';
import {createServer} from 'node:http';
import {createHash} from 'node:crypto';
import {parseAst} from 'rolldown/parseAst';
import {checkout,game,tree,sha,digest,js} from './locker-night.mjs';

const eq=assert.deepEqual;
export const mounts=['/','/portfolio/Horror%20VR%20Game/'];
export const worker='assets/bank-worker-Dmio4WBJ.js',missing='assets/bank.js';
export const entry='assets/index-CL9OmhOw.js',sight='assets/sight-CJL0E-EX.u8';
export const gloves=['hands/left.glb','hands/right.glb'];
const out={
  'index.html':'0190ebb589895ced5fc99d470c8df0a51dda743b956d5ca5d2e4f23ed42595c8',
  [entry]:js,
  [worker]:'7b8840d67d0a49ff2165dd13fa625ccfb79bf6734639e018312c637ca6200353',
  [sight]:'719260734e8aa1678fd744a488394114a893a7e68ddc971a97665e077fd85d8f',
  'assets/free-CXlTSTA3.u8':'aaa92f315b18e0a80b92db7707da0ada284ef06cb161201173e98f871d59e8b9',
  'assets/nav-CZoCSs2C.json':'f1a612dab85adb10078aac5d5f38d7df44317f98f6a56b4f9a978b211647272c'
};
const types={
  '.html':'text/html', '.js':'text/javascript', '.json':'application/json',
  '.u8':'application/octet-stream', '.bin':'application/octet-stream', '.glb':'model/gltf-binary',
  '.jpg':'image/jpeg', '.png':'image/png', '.exr':'image/x-exr'
};
export const media=name=>types[extname(name)];
export const byName=(a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0;

function walk(dir,prefix=''){
  const names=[];
  for(const item of readdirSync(dir,{withFileTypes:true})){
    const key=prefix+item.name;
    if(item.isDirectory())names.push(...walk(join(dir,item.name),key+'/'));
    else{assert(item.isFile()&&media(key),'unexpected output '+key);names.push(key);}
  }
  return names.sort();
}

export function resources(name,bytes){
  const ext=extname(name);
  if(ext==='.glb'){
    eq([bytes.toString('ascii',0,4),bytes.readUInt32LE(4),bytes.readUInt32LE(8),bytes.toString('ascii',16,20)],
      ['glTF',2,bytes.length,'JSON'],name);
    const gltf=JSON.parse(bytes.subarray(20,20+bytes.readUInt32LE(12)));
    eq(gltf.asset.version,'2.0',name);
    const refs=[...gltf.buffers??[],...gltf.images??[]].filter(o=>o.uri&&!o.uri.startsWith('data:'));
    return refs.map(o=>[name,'glTF',o.uri]);
  }
  if(ext==='.jpg')eq(bytes.subarray(0,3).toString('hex'),'ffd8ff',name);
  if(ext==='.png')eq(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a',name);
  if(ext==='.exr')eq(bytes.subarray(0,4).toString('hex'),'762f3101',name);
  if(ext==='.json')JSON.parse(bytes);
  if(ext==='.html'){
    const refs=[...bytes.toString().matchAll(/\b(?:src|href)="([^"]+)"/g)];
    return refs.filter(m=>!m[1].startsWith('data:')).map(m=>[name,'HTML',m[1]]);
  }
  if(ext!=='.js')return [];
  // Read syntax, not occurrences of ".js" in comments, shader text or data.
  // Literal dependencies alone are not proof of all runtime requests.
  const source=bytes.toString(),rows=[];
  const literal=n=>n?.type==='Literal'?n.value:n?.type==='TemplateLiteral'&&!n.expressions.length?n.quasis[0].value.cooked:null;
  function scan(node){
    if(!node||typeof node!=='object')return;
    if(Array.isArray(node)){for(const child of node)scan(child);return;}
    if(node.source&&['ImportDeclaration','ExportNamedDeclaration','ExportAllDeclaration','ImportExpression'].includes(node.type)){
      const spec=literal(node.source);
      assert.equal(typeof spec,'string','unresolved expression in '+name);
      rows.push([name,'module',spec]);
    }
    if(node.type==='NewExpression'&&node.callee.name==='URL'){
      const [a,b]=node.arguments;
      if(b&&source.slice(b.start,b.end)==='import.meta.url'){
        assert.equal(typeof literal(a),'string','nonliteral relative URL in '+name);
        rows.push([name,'URL',literal(a)]);
      }
    }
    for(const child of Object.values(node))if(child&&typeof child==='object')scan(child);
  }
  scan(parseAst(source));return rows;
}

export function checkLinks(list,names){
  const base='http://127.0.0.1'+mounts[1],edges=[],faults=[];
  for(const [from,kind,spec] of list){
    const u=new URL(spec,new URL(from,base));
    const path=u.href.startsWith(base)?u.pathname.slice(mounts[1].length):null;
    const problem=path===null?'outside mount':kind==='module'&&!/^\.\.?\//.test(spec)?'not relative':
      !names.has(path)?'missing':kind==='module'&&media(path)!=='text/javascript'?'not JS':null;
    const row={from,kind,spec,path,problem};edges.push(row);if(problem)faults.push(row);
  }
  return {edges,faults};
}

// Hash every tracked public blob independently against Git, including assets
// the desktop route does not load. Never serve from the source checkout.
export function inspect(dir){
  const site=checkout(dir),dist=join(site.root,'dist');
  eq(realpathSync(dist),dist);eq(site.git('status','--porcelain','-uall'),'');
  const pub=new Map(site.git('ls-tree','-rz','HEAD','public').split('\0').filter(Boolean).map(row=>{
    const [,id,name]=row.match(/^100644 blob ([a-f0-9]{40})\tpublic\/([a-zA-Z0-9_./-]+)$/);
    return [name,id];
  }));
  const names=walk(dist);
  eq(names,[...pub.keys(),...Object.keys(out)].sort(),'dist must contain exactly the shipped paths');
  const files=new Map(),list=[],refs=[],counts={};
  let total=0,publicBytes=0;
  for(const name of names){
    const b=readFileSync(join(dist,name)),hash=sha(b);
    if(pub.has(name)){
      const id=createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex');
      eq(id,pub.get(name),'wrong public bytes for '+name);
      publicBytes+=b.length;
    }else eq(hash,out[name],name);
    const type=media(name);
    counts[type]=(counts[type]??0)+1;
    files.set(name,{b,hash,type});total+=b.length;list.push([name,b.length,hash,type]);
    refs.push(...resources(name,b));
  }
  const tracked=list.filter(r=>pub.has(r[0])).map(r=>r.slice(0,3)).sort(byName);
  eq([pub.size,publicBytes,digest(tracked)],[124,65466743,'aff506639e9458f6b3402316fce4491e2cf2f582d8722924956d0735e1bf9833']);
  for(const [from,to] of [['data/sight.u8',sight],['data/free.u8','assets/free-CXlTSTA3.u8'],
    ['data/nav.json','assets/nav-CZoCSs2C.json'],['src/audio/bank-worker.js',worker]]){
    assert(files.get(to).b.equals(site.read(from)),from);
  }
  const {edges,faults}=checkLinks(refs,files);
  const manifest=digest(list);
  const summary={game,tree,total,publicBytes,publicCount:pub.size,generated:total-publicBytes,
    files:names.length,counts,manifest,edges,faults};
  return {site,files,list,summary};
}

// A directory mount, no asset substitution, redirects or SPA fallback.
// Route URLs by their literal escaped path. There is no filesystem lookup
// from a request, no development server, and nothing listening off loopback.
export function admit(url,origin,mount,method='GET'){
  const u=new URL(url);
  if(u.origin!==origin)return 'outside origin';
  if(method!=='GET')return 'not GET';
  if(!u.pathname.startsWith(mount))return 'outside mount';
  return null;
}
export async function serve(files,mount){
  assert(mounts.includes(mount));const requests=[];
  const srv=createServer((req,res)=>{
    const u=new URL(req.url,origin);
    const rejected=admit(u,origin,mount,req.method);
    const key=u.pathname.slice(mount.length)||'index.html';
    const asset=!rejected&&files.get(key),status=asset?200:404;
    const b=asset?asset.b:Buffer.alloc(0),type=asset?asset.type:'text/plain';
    requests.push({url:req.url,key:rejected?null:key,rejected,method:req.method,status,type,n:b.length,
      hash:asset?asset.hash:sha(b),dest:req.headers['sec-fetch-dest']??null});
    res.writeHead(status,{'Content-Length':String(b.length),'Content-Type':type,'Cache-Control':'no-store',
      'X-Content-Type-Options':'nosniff'});
    res.end(b);
  });
  srv.listen(0,'127.0.0.1');await once(srv,'listening');
  const origin='http://127.0.0.1:'+srv.address().port;
  return {origin,mount,url:origin+mount,requests,close:async()=>{
    const closed=once(srv,'close');srv.close();srv.closeAllConnections();await closed;
  }};
}

async function checkMount(files,mount){
  const s=await serve(files,mount),passed=[],controls=[];
  try{
    // Compare the actual HTTP body, length and type, including both HTML
    // names. Check all files, not just those fetched during title loading.
    for(const [key,{b,hash,type}] of files){
      const r=await fetch(s.url+key,{redirect:'error'});
      eq([r.status,r.headers.get('content-type'),+r.headers.get('content-length'),r.headers.get('x-content-type-options')],
        [200,type,b.length,'nosniff'],key);
      const received=Buffer.from(await r.arrayBuffer());eq(sha(received),hash,key);
      assert(received.equals(b),key);passed.push([key,b.length,hash,type]);
    }
    const html=await fetch(s.url,{redirect:'error'});
    eq([html.status,html.headers.get('content-type'),sha(Buffer.from(await html.arrayBuffer()))],
      [200,'text/html',files.get('index.html').hash]);
    const cases=[s.url+missing,s.url+'missing.jpg',s.url+'data/dist.u16',s.url+'tex/grime/grime_2k.jpg'];
    if(mount!=='/')cases.push(s.origin+'/'+entry);
    for(const url of cases){
      const r=await fetch(url,{redirect:'error'}),body=Buffer.from(await r.arrayBuffer());
      eq([r.status,r.headers.get('content-type'),body.length],[404,'text/plain',0]);
      controls.push([new URL(url).pathname,r.status]);
    }
    eq(s.requests.length,passed.length+1+cases.length);
    return {mount,passed:passed.length,manifest:digest(passed),folderIndex:true,controls};
  }finally{await s.close();}
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,...flags]=process.argv.slice(2),report=flags.includes('--report')?flags[flags.indexOf('--report')+1]:null;
  const {site,files,summary,list}=inspect(dir),checks=[];
  for(const mount of mounts){
    const r=await checkMount(files,mount);
    eq(r.manifest,summary.manifest);checks.push(r);
    console.log(mount,r.passed,'HTTP bodies, status, lengths and types verified plus directory index;',r.controls.length,'404 controls');
  }
  console.log(JSON.stringify(summary,null,2));
  const data=Buffer.from(JSON.stringify({summary,list,checks})+'\n');
  if(report)writeFileSync(report,data,{flag:'wx'});
  console.log('Static report SHA-256',sha(data));site.clean();
  if(summary.faults.length){
    console.log('Package FAIL',summary.faults.map(f=>f.path??f.spec));
    if(flags.includes('--strict'))process.exitCode=2;
  }
}
