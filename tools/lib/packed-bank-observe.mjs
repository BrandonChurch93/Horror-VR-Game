// R449. Observe actual messages and cache writes before starting the night.
// Never call bank.get() to inspect it: that could silently fill a missing cue.
// Only the explicitly named failure controls change constructor availability.
import assert from 'node:assert/strict';
import {sha} from './locker-night.mjs';
import {measured,packed} from './comfort-release.mjs';
import {worker as raw} from './static-night-package.mjs';

export const bundled='assets/bank-worker-CaBJComG.js';
export const scenarios=['before','native','http','absent','throws'];

export function setup(pkg,scenario){
  assert(scenarios.includes(scenario));
  const before=scenario==='before',worker=before?raw:bundled;
  assert.equal(pkg.summary.game,(before?measured:packed).game);
  assert(pkg.files.has(worker));
  const files=new Map(pkg.files);
  // Only the HTTP failure case withholds a response. It is a different,
  // disposable in-memory file list, not a modified production directory.
  if(scenario==='http')assert(files.delete(worker));
  return {files,worker};
}

export function observe({scenario,names}){
  const Native=globalThis.Worker,proto=Native.prototype;
  const post=proto.postMessage,stop=proto.terminate,save=Map.prototype.set;
  const cache=[],messages=[],approved=new Set(names),targets=new Set();
  const events={starts:[],terminated:0,errors:0,badMessages:0,untrusted:0,afterDone:0,
    throws:[],done:0,doneAt:[],order:[],exceptions:[]};
  let bank;
  const observeWrite=function(key,value){
    const result=save.call(this,key,value);
    if(approved.has(key)&&Array.isArray(value?.ch)){
      bank??=this;
      if(this!==bank)events.exceptions.push('another cue cache');
      cache.push([key,value]);
    }
    return result;
  };
  Map.prototype.set=observeWrite;
  proto.postMessage=function(...args){
    events.starts.push(args[0]);
    if(!targets.has(this)){
      targets.add(this);
      this.addEventListener('error',()=>events.errors++,true);
      this.addEventListener('messageerror',()=>events.badMessages++,true);
      this.addEventListener('message',e=>{
        if(!e.isTrusted)events.untrusted++;
        if(events.done)events.afterDone++;
        if(e.data.done===true){
          events.done++;
          events.doneAt.push([messages.length,cache.length]);
          events.order.push('#done');
        }else{
          messages.push([e.data.name,e.data.cue]);events.order.push(e.data.name);
        }
      },true);
    }
    return Reflect.apply(post,this,args);
  };
  proto.terminate=function(...args){events.terminated++;return Reflect.apply(stop,this,args);};
  if(scenario==='absent')globalThis.Worker=undefined;
  if(scenario==='throws')globalThis.Worker=class Refused {
    constructor(url,opts){
      events.throws.push([new URL(url,location.href).pathname,opts.type]);
      throw Error('controlled constructor refusal');
    }
  };
  window.__qaReadCues=async()=>{
    const facts=window.__sound.facts();
    const mode=globalThis.Worker===Native?'native':globalThis.Worker===undefined?'absent':'throws';
    Map.prototype.set=save;proto.postMessage=post;proto.terminate=stop;
    // Keep the failure mode for the lifetime of this one disposable page.
    if(!facts.made||!bank||bank.size!==cache.length)throw Error('incomplete cache at first read');
    const seen=new Set(),rows=[];
    let sameObjects=0;
    for(const [i,[name,cue]] of cache.entries()){
      if(seen.has(name)||bank.get(name)!==cue)throw Error('duplicate or replaced cue '+name);
      seen.add(name);
      if(messages[i]?.[0]===name&&messages[i][1]===cue)sameObjects++;
      const channels=[];
      for(const a of cue.ch){
        if(!(a instanceof Float32Array)||!a.length||!a.every(Number.isFinite))throw Error('bad channel '+name);
        const hash=await crypto.subtle.digest('SHA-256',a);
        const hex=Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
        channels.push([a.length,hex]);
      }
      rows.push([name,cue.loop,cue.gain,cue.seconds,channels]);
    }
    const result={mode,ready:facts.made,size:facts.cues,takes:facts.takes,refused:facts.refused,
      sameObjects,workers:targets.size,events,rows};
    delete window.__qaReadCues;
    return result;
  };
}

// Only the two pinned, production scripts. Keep exact function spans,
// including the real ready callback. Do not infer fallback from timing.
export function capture(entries,url,hash){
  const matches=entries.filter(e=>e.url===url);assert.equal(matches.length,1);
  const [{source,functions}]=matches;
  assert.equal(sha(source),hash);
  const center=source.indexOf('inWorker(');
  const start=source.lastIndexOf('put(e,t){',center);
  const end=source.indexOf('.postMessage({seed:',center);
  const ready=source.indexOf('.then(',source.indexOf('.inWorker('))+6;
  assert(start>0&&center>start&&end>center&&ready>end&&source.startsWith('()=>',ready));
  const samples=functions.flatMap(f=>{
    const {startOffset:a,endOffset:b,count}=f.ranges[0];
    return (a>=start&&a<end)||a===ready?
      [{a,b,count,name:f.functionName,head:source.slice(a,Math.min(b,a+50))}]:[];
  });
  return {hash,start,end,ready,samples};
}
