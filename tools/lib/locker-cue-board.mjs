// R583. Step the actual board and the game's focus-to-prompt adapter.
// Keep these headless placement checks separate from the framebuffer test.
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Scene} from 'three';

const eq=assert.deepEqual,d=Math.PI/180;
const {makeWords}=await import(pathToFileURL(resolve('src/xr/words.js')));
const {XR}=await import(pathToFileURL(resolve('src/xr/numbers.js')));
const {prompt:P,screen:S,sooner}=XR.words;
eq(sooner,{J11:22,H22:22});eq([P.turnAway,P.walkAway,S.turnAway,XR.words.long.turnAway],[35,.4,50,60]);
const pen=new Proxy({measureText:s=>({width:s.length*11})},{get:(obj,k)=>obj[k]??(()=>{})});
globalThis.document={createElement:()=>({getContext:()=>pen})};
const message={lines:[{text:'Hold the recorder button until the timer ends (8.0 s)',size:.28}]};
const head=[0,1.62,0];
const codes=Array.from({length:12},(_,i)=>'J'+(i+1)).concat(Array.from({length:23},(_,i)=>'H'+(i+1)),[null,undefined]);
const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));
const close=(a,b)=>assert(Math.abs(wrap(a-b))<1e-12,'wrong placement '+[a,b]);
const board=()=>makeWords({scene:new Scene()});
let cases=0;
for(const about of codes)for(const sign of [-1,1])for(const start of [0,sign*170]){
  const stop=['J11','H22'].includes(about)?22:35,w=board();
  const show=(angle,at=head)=>{
    w.frame({screen:null,prompt:message,head:at,yaw:wrap((start+sign*angle)*d),about});
    return w.where().prompt;
  };
  const first=show(0);
  // Put the very same recorder text on every board. Neither the English
  // copy, the direction of the turn, nor wrapping at 180 selects the threshold.
  for(const angle of [7.5,15,21.99,stop-.01])eq(show(angle),first);
  const next=show(stop+.01);
  close(next.yaw,(start+sign*(stop+.01))*d);
  assert.notDeepEqual(next,first);
  eq(show(stop+5),next);eq(show(stop+5,[.399,1.62,0]),next);
  const walk=show(stop+5,[.401,1.62,0]);close(walk.yaw,(start+sign*(stop+5))*d);
  assert.notDeepEqual(walk,next);cases++;
}
const w=board(),frame=(about,yaw,screen=null)=>w.frame({head,prompt:message,screen,yaw:yaw*d,about});
frame(null,0);frame('J1',25);close(w.where().prompt.yaw,0);
frame('J11',25);close(w.where().prompt.yaw,25*d);
frame(null,50);close(w.where().prompt.yaw,25*d);
const title={key:'title',lines:[{text:'Horror VR Game',size:.2}]};
frame('J11',0,title);const initial=w.where();eq(initial.prompt,null);
frame('J11',49,title);eq(w.where(),initial);
frame('J11',51,title);close(w.where().screen.yaw,51*d);
const wide={...title,key:'probe',long:true};
frame('J11',0,wide);const shown=w.where();eq(shown.prompt,null);
frame('J11',59,wide);eq(w.where(),shown);
frame('J11',61,wide);close(w.where().screen.yaw,61*d);
frame('J11',61);eq(w.where().screen,null);close(w.where().prompt.yaw,61*d);
w.hide();eq(w.where(),{prompt:null,screen:null});

// Feed the actual, pinned adapter the cases that the winning route
// cannot cover. Use a simulated words.frame sink, not a second adapter.
const file=read('src/xr/index.js');
eq(createHash('sha1').update('blob '+file.length+'\0').update(file).digest('hex'),
  'c6028ce98e4d3a4d04e9221df5a9b620908be545');
const fragment=file.toString().split('\n').filter(s=>s.includes('const fNow =')||s.includes('words.frame({'));
eq(fragment.length,2);
const send=new Function('gb','wish','w','words','boards','hide','b','"use strict";\n'+fragment.join('\n'));
const prompt='Left grip on the edge, pulled open: hide in here (Office locker)';
const hide={kind:'hide',open:true,o:{code:'H22'}},base={focus:hide,holding:-1,prompt,phase:'free'};
function call(state={},display={},on=false){
  const s={...base,...state},view={prompt,said:'',...display},tape=[];
  send({state:s},{panel:{on}},view,{frame:x=>tape.push(x)},v=>({screen:null,prompt:v.prompt||null}),
    {state:{on:s.phase==='hidden'}},{hx:0,eye:head[1],hz:0,look:25*d});
  eq(tape.length,1);eq(tape[0].prompt,on?null:view.prompt||null);
  eq(!!tape[0].shell,s.phase==='hidden');return tape[0].about;
}
const checks=[
  [{focus:null}],[{focus:{...hide,open:false}}],[{focus:{...hide,o:null}}],[{focus:{...hide,kind:'thing'}}],
  [{holding:0}],[{holding:10}],[{phase:'hidden'}],[{phase:'entering'}],[{phase:'leaving'}],
  [{},{said:'Not now'}],[{},{prompt:''}],[{prompt:''},{prompt:''}],[{},{prompt:'Another message'}],
  [{prompt:'Changed'}],[{},{},true]
];
for(const args of checks)eq(call(...args),null);
eq(call(),'H22');
for(const code of codes.filter(Boolean)){
  const job=code.startsWith('J');
  const focus={kind:job?'job':'hide',open:true,o:{code}};
  eq(call({focus}),code);
  if(job)eq(call({focus,holding:0},{said:'Busy'},true),code);
  else eq(call({focus:{...focus,open:false}}),null);
}
for(const args of [...checks,[]]){
  const q=board(),about=call(...args);
  for(const yaw of [0,25])q.frame({head,screen:null,prompt:message,about,yaw:yaw*d});
  close(q.where().prompt.yaw,args.length?0:25*d);
}
console.log(JSON.stringify({cases,codes:codes.length,negative:checks.length,turn:P.turnAway,sooner,screen:S.turnAway,walk:P.walkAway}));
