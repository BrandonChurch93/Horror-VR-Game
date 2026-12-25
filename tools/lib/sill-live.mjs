// R687. Same five control streams and catch clocks as the glass check.
// Six additional pairs of eyes, all at existing input packet boundaries.
// Compare the prompt to a moving picture and two independent removals.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {schedule as prior,plans as control} from './diorama-live.mjs';
import {order} from './diorama-route.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const extra={still:[4128,4179,4185,4199],lean:[5106,5208]};
export function schedule(mode){
  const p=prior(mode,{letters:true});
  let code=p.code,marks=p.marks;
  const once=(x,y)=>{eq(code.split(x).length,2,x);code=code.replace(x,()=>y);};
  if(extra[mode]){
    assert(!p.caught);
    marks=[...marks,...extra[mode]].sort((a,b)=>a-b);
    const live=ms=>JSON.stringify(p.timeline.filter(t=>ms.includes(t.k)).map(t=>t.i));
    eq(p.timeline.filter(t=>marks.includes(t.k)).map(t=>t.k),marks);
    once('const liveAt=new Set('+live(p.marks)+');','const liveAt=new Set('+live(marks)+');');
    once('"marks":'+JSON.stringify(p.marks),'"marks":'+JSON.stringify(marks));
  }
  once("if(draw.board)list.push('barePursuer');",
    "if(draw.board)list.push('barePursuer','bareHands','bareGrip');");
  once('counter.begin(false);',`
        if(mode==='bareHands'){
          const groups=new Set();
          for(const scene of window.__motionScenes)scene.traverse(o=>{
            if(o.name==='xr hand')groups.add(o);
          });
          check(groups.size===2,'hand count '+groups.size);
          for(const group of groups)mask(group,undo);
          s.hands=groups.size;
        }
        if(mode==='bareGrip'){
          const outside=find('way edge'),inside=find('way edge inside');
          check(outside.isMesh&&inside.isMesh,'missing grip');
          s.edges=[outside.visible,inside.visible];
          mask(outside,undo);mask(inside,undo);
        }
        counter.begin(false);`);
  new Function('return '+code);
  eq(hash(p.rows),p.commands);
  return {...p,marks,code,program:sha(code)};
}
export function plans(){
  const old=control(),cases={};
  eq(sha(JSON.stringify(old)+'\n'),'b632b2d07c1cfc1ca87a14103097003639ddb6eb8968aac76b94d9d0de861378');
  for(const mode of order){
    const {query,eye,commands,code,program,marks,rows,ages=[],last,caught}=schedule(mode);
    const {code:ignore,program:ignored,marks:base,...ctrl}=old.cases[mode];
    const common={query,eye,commands,packets:rows.length+ages.length,last,caught};
    eq(common,ctrl);eq(marks.filter(k=>!extra[mode]?.includes(k)),base);
    cases[mode]={...common,code,program,marks};
  }
  return {init:old.init,driver:old.driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans();
  for(const [name,v] of Object.entries(doc.cases))
    console.log(name,v.packets,v.last,v.marks.length,v.commands,v.program);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'));
}
