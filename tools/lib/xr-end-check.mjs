// R424. Exercise the owner's session object independently of main and the WebXR renderer.
// Real three.js objects, fake permission and session promises. Not evidence about a headset.
import q from 'node:assert/strict';
import {parseArgs} from 'node:util';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {Scene,PerspectiveCamera} from 'three';

const {positionals:[tag],values:{before,root}}=parseArgs({
  allowPositionals:true,options:{before:{type:'boolean',default:false},root:{type:'string',default:'.'}}
});
q(tag&&/^[a-z0-9-]+$/.test(tag));
const dst=resolve('out/work/xr-end-'+tag+'.json'),modulePath=resolve(root,'src/xr/session.js');
q(!existsSync(dst));
const code=readFileSync(modulePath);
const blob=createHash('sha1').update('blob '+code.length+'\0').update(code).digest('hex');
const {makeSession}=await import(pathToFileURL(modulePath).href);
const report={tag,blob,before,cases:{},unhandled:0,pass:false,reproduced:false};
const onError=()=>{report.unhandled++;};
const original=Object.getOwnPropertyDescriptor(globalThis,'navigator');
const turn=()=>new Promise(done=>setImmediate(done));
const deferred=()=>{
  let yes,no;const promise=new Promise((a,b)=>{yes=a;no=b;});return {yes,no,promise};
};
process.on('unhandledRejection',onError);
try{
  for(const kind of ['normal','retry','refused-stop','pending-stop','leaving-stop']){
    const scene=new Scene(),camera=new PerspectiveCamera(),session=new EventTarget();
    const end=deferred(),events=[];
    const row=report.cases[kind]={events,snaps:{}};
    let requests=0,ends=0;
    const xr={isPresenting:false,setReferenceSpaceType(){},async setSession(item){
      q.equal(item,session);this.isPresenting=true;
      session.addEventListener('end',()=>{this.isPresenting=false;});
    }};
    session.end=()=>{
      ends++;
      if(kind!=='normal'&&ends===1)return end.promise;
      session.dispatchEvent(new Event('end'));return Promise.resolve();
    };
    Object.defineProperty(globalThis,'navigator',{configurable:true,value:{xr:{
      requestSession:async()=>{requests++;return session;},isSessionSupported:async()=>true
    }}});
    const a=makeSession({renderer:{xr},scene,camera});
    for(const name of ['before','enter','leave'])a.on(name,()=>events.push(name));
    const snap=k=>row.snaps[k]={calls:ends,requests,camera:camera.parent===a.rig?'rig':'scene',...a.facts()};
    q(await a.enter());q.equal(camera.parent,a.rig);q(a.presenting);
    q.equal(snap('entered').requests,1);
    if(kind==='normal'){
      q(await a.leave());q.equal(ends,1);
    }else if(kind==='retry'||kind==='refused-stop'){
      const first=a.leave(),duplicate=a.leave();
      q.equal(ends,1);end.no(Error('controlled refusal'));
      q.deepEqual(await Promise.all([first,duplicate]),[false,false]);
      await turn();
      const denied=snap('refusal');q(denied.on&&!denied.stopped&&!denied.grant.ended);
      if(kind==='retry'){
        const again=await a.leave();
        const next=snap('retry');
        q.equal(again,!before);q.equal(next.calls,before?1:2);
        q.equal(next.grant.ended,!before);q.equal(next.on,before);
        if(before)session.dispatchEvent(new Event('end'));
      }else{
        a.stop();a.stop();await turn();const stopped=snap('stopped');
        q(stopped.stopped&&!stopped.on&&stopped.leaves===1&&!stopped.grant.ended);
        q.equal(ends,1);
        session.dispatchEvent(new Event('end'));
      }
    }else{
      const pending=kind==='leaving-stop'?a.leave():null;
      a.stop();a.stop();await turn();await turn();
      const still=snap('unsettled');
      q(still.stopped&&!still.grant.ended&&still.grant.endAsked);
      q.equal(ends,1);q.equal(still.on,before);q.equal(still.leaves,before?0:1);
      q.equal(still.camera,before?'rig':'scene');
      q.equal(await a.enter(),false);q.equal(requests,1);
      if(kind==='pending-stop'){
        end.no(Error('stop refused later'));await turn();
        const late=snap('lateRefusal');
        q(!late.on&&late.grant.endRefused&&!late.grant.ended&&late.leaves===1);
        session.dispatchEvent(new Event('end'));
      }else{
        session.dispatchEvent(new Event('end'));end.yes();await pending;
      }
    }
    await turn();const out=snap('last');
    q.equal(out.leaves,1);q(out.grant.ended&&!out.on);
    q.equal(out.calls,kind==='retry'&&!before?2:1);
    q.equal(camera.parent,scene);q.deepEqual(events,['before','enter','leave']);
    console.log(kind,'requests',requests,'end calls',ends,'local leave at unsettled stop',row.snaps.unsettled?.leaves??'-','left finally',out.leaves);
  }
  await turn();q.equal(report.unhandled,0);
  report.reproduced=before;report.pass=!before;
  console.log(before?'R424 GAPS REPRODUCED':'R424 SESSION CASES PASS',blob);
}finally{
  process.off('unhandledRejection',onError);
  if(original)Object.defineProperty(globalThis,'navigator',original);
  else delete globalThis.navigator;
  writeFileSync(dst,JSON.stringify(report,null,2)+'\n',{flag:'wx'});
}
