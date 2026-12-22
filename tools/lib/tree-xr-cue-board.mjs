// R566. Exercise the actual placement code without pretending to see pixels.
// Run from the root of the build being tested. For the real eyes and hands
// see tree-xr-cue-live and tree-xr-cue-check.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {Scene} from 'three';

const eq=assert.deepEqual,d=Math.PI/180;
const {makeWords}=await import(pathToFileURL(resolve('src/xr/words.js')));
const {XR}=await import(pathToFileURL(resolve('src/xr/numbers.js')));
const {prompt:P,screen:S,sooner}=XR.words;
eq(sooner,{J11:22});eq([P.turnAway,P.walkAway,S.turnAway,XR.words.long.turnAway],[35,.4,50,60]);
const pen=new Proxy({measureText:s=>({width:s.length*11})},{get:(obj,k)=>obj[k]??(()=>{})});
globalThis.document={createElement:()=>({getContext:()=>pen})};
const message={lines:[{text:'Hold the recorder button until the timer ends (8.0 s)',size:.28}]};
const head=[0,1.62,0];
const codes=Array.from({length:12},(_,i)=>'J'+(i+1)).concat([null,undefined,'H11']);
const wrap=x=>Math.atan2(Math.sin(x),Math.cos(x));
const close=(a,b)=>assert(Math.abs(wrap(a-b))<1e-12,'wrong placement '+[a,b]);
const board=()=>makeWords({scene:new Scene()});
let cases=0;
for(const about of codes)for(const sign of [-1,1])for(const start of [0,sign*170]){
  const stop=about==='J11'?22:35,w=board();
  const show=(angle,at=head)=>{
    w.frame({screen:null,prompt:message,head:at,yaw:wrap((start+sign*angle)*d),about});
    return w.where().prompt;
  };
  const first=show(0);
  // Put the very same recorder text on every board. Neither the English
  // copy, the direction of the turn, nor wrapping at 180 selects J11.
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
console.log(JSON.stringify({cases,codes:codes.length,turn:P.turnAway,sooner,screen:S.turnAway,walk:P.walkAway}));
