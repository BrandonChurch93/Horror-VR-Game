// R678. Run the two real inputs again in the independent 60 Hz model.
// The R674 controls had different frame taps, not different hand poses.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hash} from './listener-walk.mjs';
import {pairs,replay} from './hasp-check.mjs';
import {open,earlier,sets} from './vitrine-run.mjs';
import {ends,points,tape} from './vitrine-live.mjs';
const eq=assert.deepStrictEqual;
const suite=['flight','pull','bolt','now','secure'];
const at=(v,k)=>v.log.find(r=>r.game.steps===k);
const packageId=n=>JSON.parse(read('out/work/trial'+n+'.package'));
export function match(a,b,m,exact){
  eq([a.mode,b.mode,a.log.length],[m,m,b.log.length]);
  const moved=[],shared=[],different=[],end=ends[m];
  for(const key of ['before','card','version','device','iwer','commands','query','eye','beats','first','final','cameras'])
    eq(hash(a[key]),hash(b[key]),m+' '+key);
  // Compare every state, including gloved hands, sounds, camera feeds,
  // facing, bell, light and repair times. Allow board placement only at
  // the open J7 line, and allow redraw counts only between observers.
  const states=v=>v.log.map(r=>{
    const {board,inside,count,clock,draws,...rest}=r;
    const out=exact?{...rest,draws,count:count-v.log[0].count,clock:clock-v.log[0].clock}:rest;
    if(!exact||r.game.focus?.kind!=='job'||r.game.focus.i!==6)return {...out,board,inside};
    eq([r.game.phase,r.phase,r.said,r.tablet,r.game.tablet,r.alerts[2].code,r.alerts[2].fixedAt],
       ['free','night','',false,false,'J7',-1]);
    assert(r.game.steps<=end&&r.prompt&&board?.fits&&board.small===1);
    eq(inside.map(q=>[q.ahead,q.whole]),[[true,true],[true,true]]);
    const {x,y,z,yaw,...look}=board;
    return {...out,look};
  });
  const x=states(a),y=states(b);
  if(hash(x)!==hash(y)){
    const i=x.findIndex((r,i)=>hash(r)!==hash(y[i]));
    const fields=Object.keys(x[i]).filter(k=>JSON.stringify(x[i][k])!==JSON.stringify(y[i][k]));
    assert.fail(m+' packet '+i+' changed '+fields.join(','));
  }
  for(const [i,r] of a.log.entries())if(JSON.stringify(r.board)!==JSON.stringify(b.log[i].board)){
    eq(r.game.focus,{kind:'job',i:6});moved.push(r.game.steps);
  }
  const left=new Map(a.shots.map(s=>[s.index,s]));
  for(const t of b.shots){
    const s=left.get(t.index);
    if(!s){assert(!exact&&points[m].concat(end+1).includes(t.step));continue;}
    const k=s.step,key=m+' '+k+'/'+(s.age??0);
    eq([s.step,s.age,s.draw.eyes,s.head,s.letters],[t.step,t.age,t.draw.eyes,t.head,t.letters],key);
    if(exact)eq(s.frames.map(f=>f.mode),t.frames.map(f=>f.mode));
    shared.push([k,s.age??0]);
    const allow=exact&&moved.includes(k);
    for(const f of s.frames){
      if(allow&&!f.mode.startsWith('bare'))continue;
      const g=t.frames.find(q=>q.mode===f.mode);assert(g,key+' '+f.mode);
      eq([f.rgb,f.gl],[g.rgb,g.gl],key+' '+f.mode);
    }
    if(s.frames[0].rgb!==t.frames[0].rgb)different.push(k);
  }
  if(exact){
    eq(shared.length,a.shots.length);
    eq(different,points[m].filter(k=>moved.includes(k)));
    for(const k of [end-44,end])assert(different.includes(k));
  }else{
    eq([moved,different],[[],[]]);
    assert(shared.some(([k])=>k===end));
    if(m==='secure')assert(shared.some(([k])=>k===36091));
  }
  return {m,packets:x.length,trace:hash(x),shared,moved,different};
}
export async function verify(id){
  const original=Object.fromEntries(suite.map(m=>[m,earlier(m)])),old=open('old');
  const input=pairs(original),saved=id==='old'?old:open(id);
  eq(old.record.summary,packageId(523));
  eq(saved.record.summary,packageId(id==='old'?523:525));
  for(const v of [old,saved])eq(pairs({...original,...v.visits}),input);
  const e=await engine(),proof=[],stats=[];
  for(const m of sets[id]){
    const p=tape(m),v=saved.visits[m],before=old.visits[m],end=ends[m];
    const ref=match(original[m],before,m,false);
    const delta=id==='old'?null:match(before,v,m,true);
    const s=await replay(v,p,e,saved.record.summary);
    eq([s.steps,s.room,s.through,s.caught,s.action.wait,s.packets,s.shots],
      m==='now'?[35596,'antiq',593.25,'statue',0,1215,10]:[36259,'antiq',604.25,null,600,1229,13]);
    const hand=k=>at(v,end+k).cabinet.parts.map(t=>t.held);
    eq([hand(-105),hand(-102),hand(-90),hand(-89),hand(0),hand(1)],
       [[true,false],[false,false],[false,false],[false,true],[false,true],[false,false]]);
    eq([at(v,end-44).prompt,at(v,end).prompt,at(v,end+1).prompt],
       ['Turn the key until the light is green (0.8 s)','Turn the key until the light is green (0.3 s)',null]);
    stats.push(s);proof.push({ref,delta});
    console.log('Verified route',m,s.packets,s.shots,s.frames,s.through,s.caught,s.body,s.sim);
    console.log('Shared with R674',ref.shared.length,ref.trace,'moved packets',delta?.moved.length??0,'changes',JSON.stringify(delta?.different??[]));
  }
  return {input,proof,stats,record:saved.digest};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [id,...rest]=process.argv.slice(2);eq(rest,[]);assert(Object.hasOwn(sets,id));
  const result=await verify(id);console.log('Route digest',id,hash(result));
}
