// R423: separate refusal of a browser clock operation from an asset failure or a successful stop.
// No cue or take is requested. The ordinary suspend, resume and final cleanup use a real AudioContext.
import q from 'node:assert/strict';
import {mkdirSync, writeFileSync, existsSync, readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {parseArgs} from 'node:util';
import {serve, launch, ROOT} from './harness.mjs';

const {positionals:[tag],values:{before}}=parseArgs({
  allowPositionals:true,options:{before:{type:'boolean',default:false}}
});
q(tag && /^[a-z0-9][a-z0-9-]*$/.test(tag),'supply a fresh test name');
const out=ROOT+'/out/work/sound-clock-'+tag+'.json';
mkdirSync(ROOT+'/out/work',{recursive:true});q(!existsSync(out));
const report={before,hash:createHash('sha256').update(readFileSync(ROOT+'/src/audio/index.js')).digest('hex'),
  cases:{},errors:[],leaks:0,reproduced:false,pass:false};
const site=await serve();
let browser;
const zero={resume:0,suspend:0,close:0};
const check=(v,live,ready,stopped,refusals,close)=>{
  q.equal(v.live,live);q.equal(v.context,live);
  q.equal(v.ready,ready);q.equal(v.stopped,stopped);
  q.equal(v.made,1);q.deepEqual(v.assets,[]);q.equal(v.unhandled,0);q(!v.leak);
  q.deepEqual(v.refusals,before?null:refusals);
  q.equal(v.close,before?null:close);
};
async function one(kind){
  const page=await browser.newPage();
  const row=report.cases[kind]={};
  page.on('pageerror',e=>report.errors.push(e.name));
  page.on('console',m=>{
    if(m.text().includes('CLOCK_CHECK_FAULT'))report.leaks++;
    if(m.type()==='error')report.errors.push('console');
  });
  try{
    await page.route(site.url+'clock-probe',r=>r.fulfill({contentType:'text/html',
      body:'<!DOCTYPE html><title>Horror VR Game clock check</title>'}));
    await page.goto(site.url+'clock-probe');
    await page.evaluate(async()=>{
      const {attachSound}=await import('/src/audio/index.js');
      const AC=window.AudioContext, a=window.probe={made:0,unhandled:0};
      addEventListener('unhandledrejection',()=>a.unhandled++);
      window.AudioContext=class extends AC{constructor(o){super(o);a.ctx=this;a.made++;}};
      a.sound=attachSound({phase:'night',onSounds(fn){a.step=fn;}});
    });
    await page.keyboard.press('KeyW');
    await page.waitForFunction(()=>window.probe.sound.ready(),null,{timeout:15000});
    await page.evaluate(kind=>{
      const a=window.probe,{sound:s,ctx:c}=a;
      a.raw={};a.calls={resume:0,suspend:0,close:0};a.next=null;
      for(const op of Object.keys(a.calls)){
        a.raw[op]=c[op].bind(c);
        c[op]=()=>{
          a.calls[op]++;
          if(op!==a.next)return a.raw[op]();
          a.next=null;
          if(kind==='slow')return new Promise((resolve,reject)=>{
            a.finish=()=>a.raw.close().then(resolve,reject);
          });
          const e=new DOMException('CLOCK_CHECK_FAULT','InvalidStateError');
          if(kind==='throw')throw e;
          return Promise.reject(e);
        };
      }
      a.snap=()=>{
        const f=s.facts();
        return {made:a.made,unhandled:a.unhandled,calls:{...a.calls},steps:f.steps,
          live:c.state,context:f.context,ready:s.ready(),stopped:f.stopped,
          assets:f.refused,refusals:f.clockRefusals??null,close:f.clockClose??null,
          leak:JSON.stringify(f).includes('CLOCK_CHECK_FAULT')};
      };
      a.issue=(op,fault)=>{
        a.next=fault?op:null;
        try{if(op==='close')s.stop();else s.rest(op==='suspend');}
        catch(e){return {threw:e.name};}
        return {immediate:a.snap()};
      };
    },kind);
    const frames=()=>page.evaluate(()=>new Promise(ok=>requestAnimationFrame(()=>requestAnimationFrame(()=>ok()))));
    const save=async name=>{await frames();return row[name]=await page.evaluate(()=>window.probe.snap());};
    const act=async(op,fault=false)=>{
      const v=await page.evaluate(([n,b])=>window.probe.issue(n,b),[op,fault]);
      if(v.threw)row.threw=v.threw;
      return v;
    };
    const wait=state=>page.waitForFunction(state=>window.probe.ctx.state===state,state,{timeout:10000});
    check(await save('start'),'running',true,false,zero,'none');
    if(kind!=='slow'){
      const failed=await act('suspend',true);
      if(kind==='throw'&&before){
        q.equal(failed.threw,'InvalidStateError');
        console.log('THROW escaped on attempted suspend (old behaviour).');return;
      }
      q(!failed.threw);
      check(await save('failedRest'),'running',true,false,{...zero,suspend:1},'none');
    }
    await act('suspend');await wait('suspended');
    const pause={...zero,suspend:kind==='slow'?0:1};
    check(await save('paused'),'suspended',false,false,pause,'none');
    if(kind!=='slow'){
      q(!(await act('resume',true)).threw);
      check(await save('failedWake'),'suspended',false,false,{...pause,resume:1},'none');
    }
    await act('resume');await wait('running');
    const normal={...pause,resume:pause.suspend};
    check(await save('awake'),'running',true,false,normal,'none');
    const close=await act('close',true);q(!close.threw);row.immediate=close.immediate;
    const done={...normal,close:kind==='slow'?0:1};
    check(row.immediate,'running',before,true,kind==='throw'?done:normal,kind==='throw'?'refused':'asked');
    const state=kind==='slow'?'asked':'refused';
    const after=await save('after');check(after,'running',before,true,done,state);
    q.deepEqual(after.calls,{suspend:pause.suspend+1,resume:normal.resume+1,close:1});
    await page.evaluate(()=>{
      const a=window.probe;
      a.sound.stop();a.sound.rest(true);a.sound.rest(false);
      a.step([],[],{});document.dispatchEvent(new Event('visibilitychange'));
      const counts=a.sound.facts().clockRefusals;
      if(counts&&!Object.isFrozen(counts))counts.close=999;
    });
    await page.keyboard.press('Enter');await page.mouse.click(10,10);
    const late=await save('late');
    q.deepEqual(late,after,'later calls must not change the stopped clock or its counters');
    if(kind==='slow'){
      await page.evaluate(()=>window.probe.finish());
      const end=await save('closed');check(end,'closed',false,true,zero,'closed');
      q.deepEqual(end.calls,after.calls);
    }
    console.log(kind,JSON.stringify({clock:after.context,readyAfterStop:after.ready,
      counts:after.refusals,close:after.close,final:row.closed?.context??after.context,requests:after.calls}));
  } finally {
    // Close on the test side ONLY after recording the real state, even when the injected close failed.
    await page.evaluate(async()=>{const a=window.probe;if(a?.raw?.close&&a.ctx.state!=='closed')await a.raw.close();});
    await page.close();
  }
}
try{
  browser=await launch();
  for(const name of ['reject','slow','throw'])await one(name);
  q.deepEqual(report.errors,[]);q.equal(report.leaks,0);
  if(before)report.reproduced=true;else report.pass=true;
  console.log(before?'SOUND CLOCK: old diagnostic gap reproduced':'SOUND CLOCK PASS',report.hash);
} finally {
  writeFileSync(out,JSON.stringify(report,null,2)+'\n');
  await browser?.close();await site.close();
}
