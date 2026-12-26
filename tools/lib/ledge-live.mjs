// R727. Photograph *existing* displays. No inserted headset or game
// steps. All diagnostic renders happen with the simulation stopped.
import assert from 'node:assert/strict';
import {sha,hash} from './listener-walk.mjs';
import {schedule as prior} from './taper-run.mjs';
import {marks as photographed} from './hem-sight.mjs';
import {moving} from './hem-turn.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepStrictEqual;
export const poses=[...moving,39002,39005,39008,39011,39014,39015,39018,39021,39024,39027,39028,39030];
export const added=poses.filter(k=>!photographed.includes(k));
export function layers(k){
  if(!poses.includes(k))return [];
  // After the height change in R726 the earlier trial is the stock
  // placement, so one redraw then covers both comparisons.
  return moving.includes(k)?['stock','stockOut','hem','hemOut']:['stock','stockOut'];
}

// Called in the page. A held XR frame still runs words.frame(), so
// changing the object position before it would NOT move the drawing.
// Substitute just the world Y after the scene update, for the duration
// of the mesh's actual draw in each eye, and restore even on failure.
function stopped(board,mode,draw,check,undo,s,base){
  const height=base-(mode.startsWith('hem') ? .18 : 0);
  const old=board.onBeforeRender,end=board.onAfterRender;
  const m=board.matrixWorld.elements,y=draw.board.world[13];
  const saved=new Set();
  (s.heights??={})[mode]=height;
  let next=null;
  function reset(){
    if(next!==null){m[13]=next;next=null;}
  }
  undo.push(()=>{
    reset();board.onBeforeRender=old;board.onAfterRender=end;
    check(saved.size===2&&Math.abs(m[13]-y)<1e-8,'incomplete stereo height probe '+mode);
  });
  board.onBeforeRender=function(...args){
    old.apply(this,args);
    check(next===null&&Math.abs(m[13]-y)<1e-8,'stale height '+mode);
    saved.add(args[2]);next=m[13];m[13]=height;
  };
  board.onAfterRender=function(...args){
    try{end.apply(this,args);}finally{reset();}
  };
}

export function schedule(mode){
  const p=prior(mode);
  if(mode!=='beam')return p;
  const tail=p.marks.slice(-p.ages.length),old=p.marks.slice(0,-p.ages.length);
  eq(old.filter(k=>poses.includes(k)),photographed);
  const main=[...old,...added].sort((a,b)=>a-b);
  const indices=l=>p.timeline.filter(t=>l.includes(t.k)).map(t=>t.i);
  eq(indices(main).map(i=>p.timeline[i].k),main);
  eq(hash([...p.rows,...p.extra]),p.commands);
  let code=p.code;
  function once(a,b){eq(code.split(a).length,2,a.slice(0,90));code=code.replace(a,()=>b);}
  const marks=m=>'"marks":'+JSON.stringify(m);
  const live=m=>'const liveAt=new Set('+JSON.stringify(indices(m))+');';
  once(marks(old),marks(main));once(live(old),live(main));
  const map=Object.fromEntries(poses.map(k=>[k,layers(k)]));
  once("list.push('again');",`const heights=(${JSON.stringify(map)})[step]??[];
      if(heights.length){
        check(s.head&&draw.board&&!draw.drawn&&r.game.phase==='free','not the offer '+step);
        list.push(...heights);
      }
      list.push('again');`);
  once("if(mode==='pursuer'){",`if(heights.includes(mode))(${stopped.toString()})(board,mode,draw,check,undo,s,r.head.y+(${XR.words.prompt.up}));
          if(mode==='pursuer'||heights.includes(mode)&&mode.endsWith('Out')){`);
  new Function('return '+code);
  return {...p,code,marks:[...main,...tail],program:sha(code)};
}
