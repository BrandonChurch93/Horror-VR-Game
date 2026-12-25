// R678: observe the two original R674 visits, without resampling a
// single controller read. Record bare and lettered silhouettes separately.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {sha,hash} from './listener-walk.mjs';
import {init,driver} from './valve-glance-live.mjs';
import {managed,watchOffice,plans as original} from './hasp-live.mjs';
import {witness} from './relay-office-live.mjs';
import {cabinet} from './portico-live.mjs';
import {programs} from './hasp-run.mjs';
const eq=assert.deepStrictEqual;
export const points={
  now:[35491,35535],
  secure:[35876,35914,35986,36030,36033,36045,36046,36091,36135]
};
export const ends={now:35535,secure:36135};
export function tape(mode){
  const p=managed(mode),last=ends[mode],vitrine=points[mode];
  eq(p.caseAt.stop,last);
  const tail=mode==='now'?[35536,35566,35595,35596]:[36136,36166,36213,36259];
  const marks=[...vitrine,...tail];
  eq(p.timeline.filter(t=>marks.includes(t.k)).map(t=>t.k),marks);
  // Build the moving-frame arm list and the still labels from the same
  // marks. Do not resample the route or split any of its controller reads.
  const q=cabinet(watchOffice(witness(p,mode,marks,p.caught,{eye:p.eye,letters:true})),0,p.hasp);
  for(const k of ['rows','timeline','query','eye','commands','last','caught','ages','hasp','enemy'])eq(q[k],p[k],k);
  const active=p.timeline.filter(t=>marks.includes(t.k)).map(t=>t.i);
  assert(q.code.includes('const liveAt=new Set('+JSON.stringify(active)+');'));
  let code=q.code;
  const once=(s,t)=>{eq(code.split(s).length,2,s);code=code.replace(s,()=>t);};
  once("list.push('again');",`if(${JSON.stringify(vitrine)}.includes(step)){
        check(draw.board&&!draw.drawn&&s.actor===0&&r.game.focus?.kind==='job'&&r.game.focus.i===6,'not the case');
        list.push('hands','bareHands','barePursuer');
      }
      list.push('again');`);
  once("if(mode==='pursuer'){",`if(mode==='hands'||mode==='bareHands'){
            const hands=new Set();
            for(const scene of window.__motionScenes)scene.traverse(o=>{if(o.name==='xr hand')hands.add(o);});
            check(hands.size===2,'two hands');s.hands=hands.size;
            for(const hand of hands)mask(hand,undo);
          }
          if(mode==='pursuer'||mode==='barePursuer'){`);
  new Function('return '+code);
  const ages=p.ages??[];
  eq(ages,mode==='now'?[6,22,42,85]:[]);
  eq(q.marks,[...marks,...ages.map(()=>p.last)]);
  return {...q,code,program:sha(code),vitrine};
}
export function plans(){
  const base=original(),cases={};
  eq(sha(JSON.stringify(base)+'\n'),programs);
  for(const m of Object.keys(points)){
    const {query,eye,commands,code,program,marks,rows,last,caught,ages=[]}=tape(m);
    const packets=rows.length+ages.length;
    eq([query,eye,commands,packets],[base.cases[m].query,640,hash(rows),base.cases[m].packets]);
    eq([query.seed,commands,sha(code)],[12,base.cases[m].commands,program]);
    cases[m]={query,eye,commands,code,program,marks,packets,last,caught};
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans();
  for(const [m,p] of Object.entries(doc.cases))console.log(m,p.packets,p.marks.length,p.commands,p.program);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'));
}
