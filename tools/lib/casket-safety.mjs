// R676. Probe the actual words.place and XR routing sources both sides
// of the limit. This complements (never replaces) binocular pixels.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import * as THREE from 'three';
import {game,delivery} from './casket-id.mjs';
import {game as previous} from './chiller-id.mjs';
const eq=assert.deepStrictEqual,files=process.argv[2]==='--checkouts';
eq(process.argv.slice(2),files?['--checkouts']:[]);
const map=JSON.parse(readFileSync('data/map.json'));
const sha=b=>createHash('sha256').update(JSON.stringify(b)).digest('hex');
const read=(n,f,pin)=>{
  const path='src/xr/'+f+'.js';
  const b=files&&n===523?readFileSync('out/work/trial'+n+'/'+path):
    execFileSync('git',['show',(n===519?previous:game)+':'+path]);
  eq(createHash('sha1').update('blob '+b.length+'\0').update(b).digest('hex'),pin);
  return b.toString();
};
const field=(s,x,y)=>{
  const i=s.indexOf(x),j=s.indexOf(y,i);assert(i>=0&&j>i);return s.slice(i,j);
};
const words=n=>read(n,'words','a2cb1c05259151644970ab124555d4e781c1fc5a');
const index=n=>read(n,'index',n===519?'e656dfbdd38e925f4f2d4659cef422d594fc1363':delivery.blobs[0]);
eq(words(519),words(523));eq(field(index(519),'const fNow = gb.state.focus','// (R627)'),field(index(523),'const fNow = gb.state.focus','// (R627)'));
const make=new Function('THREE','XR','document',
  words(523).slice(words(523).indexOf('const PX')).replace('export function makeWords','function makeWords')+
  '\nreturn makeWords;');
const about=new Function('gb','wish','w',
  field(index(523),'const fNow = gb.state.focus','// (R627)')+'return aboutNow;');
const options=async(n,id)=>(await import('data:text/javascript;base64,'+
  Buffer.from(read(n,'numbers',id)).toString('base64'))).XR;
const a=await options(519,'0fb45d636c45c82573b38d0511c7f6f7d53ec686'),b=await options(523,delivery.blobs[1]);
const expected=structuredClone(a);
expected.words.sooner.H17=a.words.sooner['H21 shut'];
expected.words.ends.H17=a.words.ends['H21 shut'];
eq([b.words.sooner.H17,b.words.ends.H17],[22,true]);eq(b,expected);
const {prompt}=b.words;
eq([map.hides.length,map.hides[16].code,prompt.turnAway,prompt.walkAway],[23,'H17',35,.4]);
const pen={measureText:s=>({width:s.length*11}),clearRect(){},strokeText(){},fillText(){}};
const page={createElement:name=>{eq(name,'canvas');return {getContext:()=>pen};}};
const lines={lines:[{text:'Grip the edge'}]};
const select=(focus,u={})=>about({state:{focus,phase:'free',holding:-1,prompt:'Grip',...u.state}},
  {panel:{on:!!u.panel}},{prompt:'Grip',said:null,...u.display});
// Exercise the real dispatch statement, not a substitute boolean.
const dispatch=n=>new Function('gb','wish','w','XR','tabletDock','words',
  field(index(n),'const fNow = gb.state.focus','// (R627)')+
  field(index(n),n===519?'words.dockAt(XR.words.dock':'const faultLine =','// (R647)'));
const routes=[dispatch(519),dispatch(523)],intent=[];
function route(focus,u={},visible=true){
  const gb={state:{focus,phase:'free',holding:-1,prompt:'Grip',...u.state}};
  const wish={panel:{on:!!u.panel}},w={prompt:'Grip',said:null,...u.display};
  const got=routes.map((fn,i)=>{
    let calls=0,answers=[];
    fn(gb,wish,w,i?b:a,()=>{calls++;return visible?'drawn':null;},{dockAt:x=>answers.push(x)});
    eq(answers.length,1);return [calls,answers[0]];
  });
  const old=focus?.kind==='job'&&focus.left>0&&w.prompt===gb.state.prompt;
  const dock=old||select(focus,u)==='H17';
  eq(got,[old,dock].map(k=>[+k,k&&visible?'drawn':null]));
  intent.push(got);
}
const keys=[null];route(null);
for(const h of map.hides){
  const focus={kind:'hide',o:h,open:true};
  for(const open of [false,true]){
    const f={...focus,open};
    route(f);route(f,{},false);
    const k=select(f);eq(k,h.code+(open?'':' shut'));keys.push(k);
    for(const x of [{state:{holding:0}},{state:{phase:'hidden'}},{state:{phase:'entering'}},
      {display:{said:'Wait'}},{display:{prompt:null}},{display:{prompt:'Another line'}},{panel:true}]){
      eq(select(f,x),null);route(f,x);
    }
  }
}
for(const o of map.jobs){
  keys.push(select({kind:'job',o}));
  for(const left of [0,1]){
    const f={kind:'job',o,left};route(f);route(f,{},false);route(f,{display:{prompt:'Other'}});
  }
}
for(const [i,o] of map.switches.entries()){
  const f={kind:'switch',o:{...o,i}};keys.push(select(f));route(f);
}
console.log('Dock routes',intent.length,sha(intent));
eq(new Set(keys).size,keys.length);assert(keys.includes('corridor#6'));
const results=[];
const step=(module,key,sign,angle,travel)=>{
  const x=make(THREE,module,page)({scene:new THREE.Scene()});
  const draw=(yaw,dx)=>{
    const head=[dx,1.62,0],frame={screen:null,prompt:lines,head,yaw,about:key};
    const before=sha(frame);x.frame(frame);eq(sha(frame),before);
    eq(x.state.prompt,'Grip the edge');return x.where().prompt;
  };
  const origin=draw(0,0),yaw=sign*angle*Math.PI/180,dx=-sign*travel;
  const pos=draw(yaw,dx),stayed=sha(pos)===sha(origin);
  eq(draw(yaw,dx),pos);
  eq({...pos,x:origin.x,z:origin.z,yaw:origin.yaw},origin);
  if(!stayed)eq([pos.x,pos.z,pos.yaw],[dx-Math.sin(yaw)*prompt.far,-Math.cos(yaw)*prompt.far,yaw]);
  x.frame({screen:null,prompt:null,head:[dx,1.62,0],yaw,about:null});
  eq(x.where().prompt,null);eq(draw(0,0),origin);
  return {pos,stayed};
};
// Same look both ways. Test the turn alone, travel alone, the joint
// endpoint condition, then the common walking and turning thresholds.
const checks=[[21.99,0,true,true],[22.01,0,true,false],[0,.39,true,true],
  [20,.39,true,false],[0,.41,false,false],[35.01,0,false,false]];
const changed=[];
for(const key of keys)for(const dir of [-1,1])for(const [angle,travel,x,y] of checks){
  const old=step(a,key,dir,angle,travel),now=step(b,key,dir,angle,travel);
  if(key!=='H17')eq(now,old);
  else eq([old.stayed,now.stayed],[x,y]);
  if(sha(old)!==sha(now))changed.push([key,dir,angle,travel]);
  results.push([key,dir,angle,travel,old,now]);
}
eq(changed.length,4);
console.log('Casket safety',keys.length,results.length,JSON.stringify(changed),sha(results));
