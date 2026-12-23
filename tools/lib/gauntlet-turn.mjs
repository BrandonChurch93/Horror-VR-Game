// R632. Compare two left-hand throws while looking right from inside H12.
// Headset orientation only. Each trial starts at the title; there is no
// camera override. Subdivide the same still second to photograph the pass.
// node tools/lib/gauntlet-turn.mjs record ROOT right|quiet out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Quaternion,Euler} from 'three';
import {plan as first} from './gauntlet-lure.mjs';
import {compile} from './gauntlet-build.mjs';
import {trial} from './gauntlet-stage.mjs';
import {recordPinned,readPinned} from './between-live.mjs';
import {compress} from './night-xr-tape.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,j=JSON.stringify;
export const turns=['right','quiet'];
export function plan(mode){
  assert(turns.includes(mode));
  const p=first(mode==='right'?'reach':'short'),rows=[];
  for(const {i,k} of p.timeline){
    const r=structuredClone(p.rows[i]);
    if(k>=39931&&k<=40411){
      eq([r.n,r.head.slice(3),...['left','right'].map(name=>r[name].axes.slice(2))],
        [60,[0,0,0,1],[0,0],[0,0]]);
      const a=Math.min(1,(k-39871)/180,(40471-k)/180)*Math.PI/180;
      const q=new Quaternion().setFromEuler(new Euler(-12*a,-42*a,0,'YXZ'));
      r.head.splice(3,4,...q.toArray().map(x=>Math.fround(x)||0));
    }
    if(k===40231)for(let f=0;f<4;f++)rows.push({...structuredClone(r),n:15});
    else rows.push(r);
  }
  let k=-hz;const timeline=rows.map(({n},i)=>({i,k:k+=n}));
  eq(k,p.contact);compress(rows);
  const marks=[39337,39338,39379,39406,39481,39931,39991,40051,40111,
    40171,40186,40201,40216,40231,40291,40351,40411,40471,43186];
  const liveAt=timeline.filter(r=>marks.includes(r.k)).map(r=>r.i);
  eq(liveAt.map(i=>timeline[i].k),marks);
  const omit=timeline.filter(r=>r.i>=5&&!liveAt.includes(r.i)).map(r=>r.i);
  const payload={...p.payload,rows,marks,liveAt};
  let code=p.code;
  for(const [a,b] of [[j(p.payload),j(payload)],['idle=new Set('+j(p.omit)+')','idle=new Set('+j(omit)+')']]){
    assert(code.includes(a)&&code.indexOf(a)===code.lastIndexOf(a));code=code.replace(a,()=>b);
  }
  new Function('return '+code);
  return {...p,mode,rows,code,commands:hash(rows),timeline,marks,omit,payload};
}
export function load(dir,mode){
  const p=plan(mode),item=readPinned(dir,p,trial),{v}=item;
  eq([v.summary,v.first.seed,v.interruption.step,v.interruption.phase,v.final.phase],
    [trial,32,p.contact,'dawn','title']);
  eq(v.log.filter(r=>r.i!==null).map(r=>r.controls),p.rows);
  eq(v.shots.map(s=>s.label),[...p.marks.slice(0,-1).map(k=>'step-'+k),'interrupted',...p.after.map(k=>'end-'+k)]);
  return item;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,root,key,dir,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='plan'){
    for(const t of turns){const p=plan(t);console.log(t,p.commands,sha(p.code),p.rows.length,p.marks.length);}
  }else{
    if(op==='record'){
      const b=await compile(root,trial.game);eq(b.summary,trial);
      await recordPinned(dir,plan(key),b,trial);
    }else eq(op,'read');
    const {v,visit,observations}=load(dir,key);
    console.log(key,visit,observations,v.log.length,v.beats.length,v.shots.length);
  }
}
