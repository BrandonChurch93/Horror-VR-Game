// R431: the preserved 7fb104e desktop package, not the current build or a live URL.
// Use with grab-desktop-check.mjs --preview259. No input or runtime substitutions.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {preview} from 'vite';

export const revision='7fb104eadb7d95e28aef79e8e99ed0e21e205c31';
const fingerprint='8846b4a1ce29e9622ed38a138f93f9b31c8e759a5a3470142cfadb42222dc9b0';
export const script='assets/index-qUrku7GZ.js';
export const hash='094fdbe55399e625af5b63598878cdbc7c4ce97b0d6104430321052aa35b1637';
const packet=path.resolve('out/work/play-preview');
const sha=b=>createHash('sha256').update(b).digest('hex');
export function verify(){
  assert.equal(fs.realpathSync(packet),packet);
  const paths=fs.readdirSync(packet,{recursive:true}).filter(f=>{
    const stat=fs.lstatSync(path.join(packet,f));
    assert(stat.isDirectory()||stat.isFile());
    return stat.isFile();
  }).sort();
  assert.equal(paths.length,131);
  const files=paths.map(f=>{
    assert(/^[A-Za-z0-9_./-]+$/.test(f));
    const digest=sha(fs.readFileSync(path.join(packet,f)));
    if(f===script)assert.equal(digest,hash);
    return digest+'  ./'+f+'\n';
  });
  assert(paths.includes(script));
  assert.equal(sha(files.join('')),fingerprint,'Not the saved desktop package');
  return {fingerprint,files:files.length};
}

export async function serve(){
  const server=await preview({root:process.cwd(),configFile:false,logLevel:'error',build:{outDir:packet},
    preview:{host:'127.0.0.1',port:4197,strictPort:true,cors:true,headers:{'Access-Control-Allow-Origin':'*'}}});
  const url=server.resolvedUrls.local[0];
  assert.equal(new URL(url).hostname,'127.0.0.1');
  return {url,close:()=>new Promise(done=>server.httpServer.close(done))};
}

export async function open(browser,base,query,size){
  const page=await browser.newPage({viewport:size,deviceScaleFactor:1}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  const src=base+'?'+new URLSearchParams(query).toString().replaceAll('&','&amp;');
  await page.setContent('<!doctype html><body style="margin:0;overflow:hidden"><iframe sandbox="allow-scripts" '+
    'style="display:block;border:0;width:100vw;height:100vh" src="'+src+'"></iframe>',
    {waitUntil:'domcontentloaded',timeout:90000});
  const frame=page.frames().find(f=>f!==page.mainFrame());assert(frame);
  await frame.waitForFunction(()=>window.__game?.screen?.()?.title&&!document.getElementById('opening'),
    null,{timeout:150000});
  const info=await frame.evaluate(async()=>{
    const g=window.__game;await g.ready;
    return {...g.info(),embedded:self!==top,controls:document.documentElement.dataset.controls,
      dragHelp:document.body.innerText.includes('Drag with the left mouse button')};
  });
  assert(info.embedded&&info.dragHelp&&info.controls==='committed');
  assert.equal(info.commit,revision.slice(0,7));assert.equal(info.seed,query.seed);
  return {page,frame,info,errors};
}
