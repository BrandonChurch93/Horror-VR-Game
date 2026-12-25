// R676. Both alternatives start at title. Check display-independent
// events against the R675 run AND the independent body/rules simulator.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hash,sha} from './listener-walk.mjs';
import {pairs,replay} from './effigy-check.mjs';
import {identity} from './chiller-run.mjs';
import {check,tape,text} from './casket-live.mjs';
import {open,earlier,sets} from './casket-run.mjs';

const eq=assert.deepStrictEqual;
export function match(a,b,m,exact){
  const changed=[],placed=[];
  eq([a.mode,b.mode,a.log.length],[m,m,b.log.length]);
  for(const name of ['before','card','version','device','iwer','commands','query','eye','beats','nextBeats',
    'first','final','cameras'])eq(hash(a[name]),hash(b[name]),m+' '+name);
  // Extra displays in the observer add redraws but no body step. On
  // the two equal schedules compare every other diagnostic field too.
  const views=v=>v.log.map((r,i)=>{
    const {board,inside,count,draws,clock,...body}=r;
    const row=exact?{count:count-v.log[0].count,draws,clock:clock-v.log[0].clock,...body}:body;
    if(!exact||m!=='veil'||r.game.steps<37740||r.game.steps>37890)return {...row,board,inside};
    eq([r.phase,r.game.focus,r.game.phase,r.prompt,r.lines,board.fits,r.game.tablet,r.tablet,r.said],
      ['night',{kind:'hide',i:16},'free',text,[text],true,false,false,a.log[i].said]);
    const {x,z,yaw,...same}=board;
    return {...row,same};
  });
  const x=views(a),y=views(b);
  if(hash(x)!==hash(y)){
    const i=x.findIndex((r,i)=>hash(r)!==hash(y[i]));
    const differing=Object.keys(x[i]).filter(k=>JSON.stringify(x[i][k])!==JSON.stringify(y[i][k]));
    assert.fail(m+' input '+i+' differed in '+differing.join(','));
  }
  for(const [i,r] of a.log.entries()){
    if(JSON.stringify(r.board)!==JSON.stringify(b.log[i].board)){
      assert(m==='veil'&&r.game.steps>=37740&&r.game.steps<=37890);
      placed.push(r.game.steps);
    }
  }
  for(const s of a.shots){
    const t=b.shots.find(q=>q.index===s.index),k=s.step;
    eq([s.step,s.age,s.draw.eyes,s.head,s.letters],[t.step,t.age,t.draw.eyes,t.head,t.letters],m+' pose '+k);
    const movable=exact&&m==='veil'&&check.includes(k);
    if(exact)eq(s.frames.map(f=>f.mode),t.frames.map(f=>f.mode));
    for(const f of s.frames){
      if(movable&&!f.mode.startsWith('bare'))continue;
      const g=t.frames.find(q=>q.mode===f.mode);
      eq([f.rgb,f.gl],[g.rgb,g.gl],m+' '+f.mode+' '+k);
    }
    if(s.frames[0].rgb!==t.frames[0].rgb)changed.push(k);
  }
  if(exact)eq(changed,placed.filter(k=>check.includes(k)));
  else eq([changed,placed],[[],[]]);
  return {m,trace:hash(x),changes:changed,placed,packets:x.length,shared:a.shots.length};
}
export async function verify(id){
  const e=await engine(),old=open('old'),b=id==='old'?old:open(id);
  const baseline={dash:earlier('dash'),veil:earlier('veil')};
  const before={dash:baseline.dash,veil:old.visits.veil};
  const input=pairs(before);eq(input,pairs(baseline));eq(old.record.summary,identity('out/work'));
  const watch=match(baseline.veil,before.veil,'veil',false);
  const stats=[],proof=[];
  if(id==='fresh'){
    eq(b.record.summary,JSON.parse(fs.readFileSync('out/work/trial523.package')));
    eq(input,pairs(b.visits));
  }
  for(const m of sets[id]){
    const v=b.visits[m],p=tape(m);
    const s=await replay(v,p,e,b.record.summary);
    eq([s.next,s.steps,s.clock,s.proof.report.win,s.proof.report.jobsFixed,s.proof.report.hides],
      [[2,13,15],p.last,m==='veil'?'6:00 AM':'5:03 AM',m==='veil',3,m==='veil'?4:3]);
    stats.push({...s,mode:m});
    if(id==='fresh')proof.push(match(before[m],v,m,true));
    console.log('Verified route',m,s.packets,s.shots,s.clock,s.caughtBy,JSON.stringify(s.walk.pull),s.actual);
  }
  console.log('Observer',JSON.stringify(watch));console.log('Inputs',JSON.stringify(proof));
  return {record:b.digest,old:old.digest,input,watch,stats,proof};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [id,...extra]=process.argv.slice(2);eq(extra,[]);assert(Object.hasOwn(sets,id));
  const v=await verify(id);console.log('Checked route',id,sha(JSON.stringify(v)));
}
