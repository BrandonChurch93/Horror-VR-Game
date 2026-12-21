// R507. Challenge one field on a disposable copy of a verified visit.
// No game, browser or disk writes. The reference always stays unchanged.
// Same arguments as tablet-guard-read.mjs.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {load} from './tablet-motion-store.mjs';
import {origin,served,packet,samePlan,sameState,shutters,stereo,sealed} from './tablet-guard-check.mjs';
import {original,compare,exception,thrown} from './tablet-guard-read.mjs';

const eq=assert.deepEqual;
function changes(){
  const denied=[];
  const fail=(label,obj,key,value,test)=>{
    assert(Object.hasOwn(obj,key));assert(!denied.includes(label));
    const prior=obj[key];assert.notDeepEqual(value,prior,label);
    test();
    try{
      obj[key]=value;assert.throws(test,{code:'ERR_ASSERTION'},label);
    }finally{obj[key]=prior;}
    denied.push(label);
  };
  return {denied,fail};
}
export function faults(run,orig){
  const {base,ref}=orig,b=base.v,v=structuredClone(run.v),mode=v.mode;
  const edited={...run,v,pixels:run.pixels.map(g=>g.slice())};
  const {denied,fail}=changes(),initial=hash(v);
  const assets=()=>served(v,b),schedule=()=>samePlan(v,b,mode);
  const now=origin(v),then=origin(b);
  const checkTime=()=>sameState(v,b);
  const feed=()=>shutters(v,b,ref.v);
  const key={early:7204,left:242,right:242,rail:163}[mode];
  const index=v.shots.findIndex(s=>s.step===key),s=v.shots[index],r=v.log[s.index];
  const check=()=>packet(v,b,s.index,now,then),pair=(i,j)=>()=>stereo(edited,ref,i,j);
  const [a,h]=s.frames,c=pair(index,0);
  const zero='0'.repeat(64);
  fail('older executable',v,'script',b.script,assets);
  fail('different manifest',v.summary,'manifest',b.summary.manifest,assets);
  fail('different room',v.requests.find(r=>r.key.endsWith('.glb')),'hash',zero,assets);
  fail('wrong program',v,'program',zero,schedule);
  fail('packet clock',r,'clock',r.clock+1,check);
  fail('picture clock',s,'clock',s.clock-1,checkTime);
  fail('extra display',r,'count',r.count+1,check);
  fail('slipped tablet',r,'tablet',false,check);
  fail('lost warning or instruction',r,'prompt',null,check);
  fail('old message in camera',v.cams[0],'prompt',b.cams[0].prompt,feed);
  fail('hidden board submitted',v.cams[0],'calls',[['board',-1]],feed);
  fail('stale or modified feed',v.cams[0],'hash',mode==='rail'?b.cams[0].hash:zero,feed);
  fail('delayed shutter',v.cams.at(-1),'step',v.cams.at(-1).step+1,feed);
  fail('wrong eye',a.draw.eyes,1,a.draw.eyes[0],c);
  fail('missing prompt plane',a.draw,'board',null,c);
  fail('redraw for moving view',a.draw,'mode','held',c);
  fail('later exposure',h.draw,'camera',h.draw.camera+1,pair(index,1));
  const pixels=Buffer.from(run.pixels[index][0]);pixels[pixels.length-1]^=1;
  fail('one changed channel',edited.pixels[index],0,pixels,c);
  if(mode==='rail'){
    const until=v.log.find(r=>r.label==='last');
    fail('warning shortened',until,'until',until.until-1,()=>packet(v,b,until.i,now,then));
    for(const k of [152,298]){
      const i=v.shots.findIndex(s=>s.step===k),q=v.shots[i];
      fail('refreshed instead of live '+k,q.frames[0].draw,'camera',q.frames[1].draw.camera,pair(i,0));
      fail('previous RGB '+k,edited.pixels[i],0,base.pixels[i][0],pair(i,0));
    }
  }else{
    const timer=s.frames[3].draw.paint.parts.at(-1);
    eq(timer.key,'seconds');
    fail('removed countdown',timer,'text','',pair(index,3));
    fail('wrong restoration',s.frames[4].image,'rgb',zero,pair(index,4));
    if(mode==='early'){
      fail('lost display sample',v.displays[s.index],'aligned',false,check);
      fail('case finished early',r.faults[0],'worked',3,check);
      fail('last event dropped',v,'beats',v.beats.slice(0,-1),schedule);
    }else{
      fail('valve free work',r.wheel.fault,'worked',6,check);
      fail('wrong flashlight hand',r,'light',mode,check);
    }
  }
  eq(hash(v),initial);eq(v,run.v);
  return denied;
}
export function breaks(state,rail){
  const v=structuredClone(state),{denied,fail}=changes(),test=()=>exception(v,rail);
  fail('wrong error',v,'identity',false,test);
  fail('duplicate catch',v,'caught',2,test);
  fail('visible at shutter',v.inner.state,'visible',true,test);
  fail('remained hidden',v.after,'visible',false,test);
  fail('different ink',v.after,'ink',v.after.ink+1,test);
  fail('new texture',v.after,'same',false,test);
  fail('late restoration',v,'writes',[false],test);
  fail('moved before',v.before.world,12,v.before.world[12]+.01,test);
  fail('not Camera 1',v.inner,'size',[320,320],test);
  fail('not first lift',v.inner,'step',40,test);
  eq(v,state);return denied;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2),[mode,dir,dest,extra]=args;
  eq(args.length,['early','rail'].includes(mode)?4:3);
  let result,denied;
  if(mode==='throw'){
    result=await thrown(dir,dest);
    const rail=await load(dir);sealed(rail,'rail');
    denied=breaks(result.v,rail.v);
  }else{
    const orig=await original(mode,dir,extra),run=await load(dest);
    result=compare(mode,run,orig);
    denied=faults(run,orig);eq(compare(mode,run,orig),result);
  }
  const {proof,signature}=result;
  console.log('Guard',JSON.stringify({proof,signature}));
  console.log('Rejected',JSON.stringify({mode,signature,denied}));
}
