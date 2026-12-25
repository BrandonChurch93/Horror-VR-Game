// R676. Keep every R675 controller read, right down to trigger release
// on the next night. Only observe more of the existing display boundaries.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {driver,init} from './valve-glance-live.mjs';
import {sample} from './relay-route.mjs';
import {recordEnding} from './daybreak-live.mjs';
import {watchOffice,managed as repair} from './hasp-live.mjs';
import {cross} from './effigy-route.mjs';
import {action,managed as previous,pictures,plans as history,confirm} from './effigy-live.mjs';

const eq=assert.deepStrictEqual;
export const turn=Array.from({length:12},(_,i)=>37766+5*i);
export const check=[37760,...turn,37852,37876,37877,37880,37890];
export const missed=[37781,37801,37806];
export const text='Left grip on the edge, pulled open: hide in here (Upright sarcophagus)';
export function tape(mode){
  assert(['veil','dash'].includes(mode));
  const old=previous(mode);
  if(mode==='dash')return old;
  // Sampling at different times can split motion into different packets.
  // Reuse the OLD schedule for sampling and add marks only to its observer.
  const p=sample(cross(action.veil),pictures.veil);
  const marks=Array.from(new Set([...pictures.veil,...check])).sort((a,b)=>a-b);
  eq(p.timeline.filter(r=>marks.includes(r.k)).map(r=>r.k),marks);
  const q=watchOffice(recordEnding(p,mode,marks,{eye:640,letters:true},old.last,repair('secure').rows,0));
  for(const k of ['rows','query','eye','timeline','extra','ages','commands','last','enemy','phase'])eq(q[k],old[k],k);
  let code=q.code;
  const once=(a,b)=>{eq(code.split(a).length,2,a);code=code.replace(a,()=>b);};
  // Never remove objects from the moving frame. Obtain each isolated
  // silhouette from the *unlettered* scene, then restore the original.
  once("list.push('again');",`if(${JSON.stringify(check)}.includes(step)&&r.phase==='night'){
        check(draw.board&&!draw.drawn&&r.edge?.code==='H17'&&r.edge.mode==='in'&&r.bar,'not H17 entry');
        list.push('bareHands','bareGrip','barePursuer');
      }
      list.push('again');`);
  once("if(mode==='pursuer'){",`if(mode==='bareHands'){
            const hands=new Set();
            for(const scene of window.__motionScenes)scene.traverse(o=>{if(o.name==='xr hand')hands.add(o);});
            check(hands.size===2,'expected two hands');s.hands=hands.size;
            for(const hand of hands)mask(hand,undo);
          }
          if(mode==='bareGrip')mask(find('way edge'),undo);
          if(mode==='pursuer'||mode==='barePursuer'){`);
  new Function('return '+code);
  return {...q,code,program:sha(code),casket:check};
}
export function plans(){
  eq(sha(JSON.stringify(history())+'\n'),'972b6e57775b13211990fcf89a6ba97e6aab2a029984df88768909dfebe730f6');
  const list={dash:tape('dash'),veil:tape('veil')},cases={};
  confirm(list);
  for(const [m,p] of Object.entries(list)){
    const {query,eye,commands,code,program,marks,rows,last,caught,extra,ages}=p;
    eq([query.seed,eye,commands,program],[12,640,hash([...rows,...extra]),sha(code)]);
    eq(new Set(marks.map((k,i)=>k+(ages[i-marks.length+extra.length]??0))).size,marks.length);
    cases[m]={query,eye,commands,code,program,marks,packets:rows.length+extra.length,last,caught};
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans();
  for(const [m,p] of Object.entries(doc.cases))console.log(m,p.packets,p.marks.length,p.commands,p.program);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'));
}
