// R496. One ordinary, muted, fresh-title IWER visit per directory.
// node tools/lib/cupboard-live.mjs [early|late NEW_DIR]
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync,readFileSync as read,realpathSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {serve,admit} from './static-night-package.mjs';
import {openGame,launch} from './harness.mjs';
import {sha,hash} from './listener-walk.mjs';
import {query,eye} from './van-xr-route.mjs';
import {visit,space,driver} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {packets} from './van-xr-read.mjs';
import {compile} from './stride-live.mjs';
import {pair,visitPlan} from './cupboard-route.mjs';

const eq=assert.deepEqual;
export const game='5a361b7c0e15edb5725749595380cab385f6b748';
export const tree='578780cb7fd2340a0c6a064c8352b0f2829f4577';
export const pin='264f612200902feb332ab14fa58ef7e53231409811a2934a5025a8f89be3389f';
export async function build(){
  const result=await compile(game,tree);
  eq(result.summary.manifest,pin);eq(query.sound,0);
  return result;
}
function preflight(){
  const [a,b]=['early','late'].map(visitPlan);
  const wait=a.timeline.findIndex(r=>r.label==='wait');
  const lower=a.timeline.findLastIndex(r=>r.label==='lower');
  eq(a.payload.rows.slice(0,wait),b.payload.rows.slice(0,wait));
  eq({...a.payload.rows[wait],n:30},b.payload.rows[wait]);
  eq(a.payload.rows.slice(wait+1,lower+1),b.payload.rows.slice(wait+1,lower+1));
  for(const p of [a,b]){
    const {rows,marks,after}=p.payload;
    // The same rest pose continues until the stop. Rebatch to land on
    // the same clock marks, not the same age of the hand animation.
    for(const row of rows.slice(lower+1))eq({...row,n:1},{...rows.at(-1),n:1});
    eq(p.arrived,2076);eq(hash(rows),p.commands);
    assert(rows.every(r=>Number.isInteger(r.n)&&r.n>=0&&r.n<=60));
    assert(after.every((v,i)=>v>(after[i-1]??0)&&v-(after[i-1]??0)<=60));
    console.log('Plan',JSON.stringify({commands:p.commands,rows:rows.length,pull:p.pull,marks,after}));
  }
}

async function record(name,out){
  assert(Object.hasOwn(pair,name));
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  const owner=read('out/work/slot.lock/who.txt','utf8'),tag=name==='early'?'xrEarly':'xrLate';
  const pid=new RegExp('lead pid ([1-9][0-9]*); [0-9]+'+tag+' ').exec(owner)?.[1];
  assert(pid,'Use the single '+tag+' slot');process.kill(+pid,0);space(16*1024*1024);
  const route=visitPlan(name),{commands}=route;
  const {site,files,summary}=await build();
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  console.log('R496',name,JSON.stringify(summary),commands);
  mkdirSync(out);
  const save=(path,bytes)=>{space(bytes.length);writeFileSync(join(out,path),bytes,{flag:'wx'});};
  const pack=data=>gzipSync(JSON.stringify(data)+'\n',{level:9});
  const failed=[],blocked=[],scripts=[],server=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===server.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Van XR'))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),server.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      return page;
    }};
    const {page,info,errors}=await openGame(ctx,server.url,query,{width:2*eye,height:eye});
    eq(scripts.length,1);
    const script=sha(await scripts[0].body()),version=browser.version(),card=info.gl.card;
    eq([script,info.commit],[summary.js,game.slice(0,7)]);assert(card.includes('SwiftShader'));
    const data=await page.evaluate(visit,route.payload);
    await browser.close();browser=null;
    const rec={summary,script,version,card,iwer:driver,query,eye,mode:name,commands,
      errors,failed,blocked,requests:server.requests,...data};
    // Preserve the observations before testing the result. Re-read this
    // file for differences; do not stage or rerun a preferred ending.
    const plain=pack({...rec,shots:data.shots.map(({frames,...s})=>({...s,frames:frames.map(({url,...r})=>r)}))});
    save('observations.json.gz',plain);
    console.log('Observations',sha(plain),JSON.stringify(data.interruption),data.stop);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=pack(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),name,data.log.length,'samples',data.beats.length,'rules',
      data.shots.length,'stereo checkpoints',failed,blocked,errors);
    eq([data.stop,errors,failed,blocked],[null,[],[],[]]);
    console.log('Checked',JSON.stringify(packets(rec,route)));
  }finally{await browser?.close();await server.close();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);preflight();
  if(args.length){eq(args.length,2);await record(...args);}
}
