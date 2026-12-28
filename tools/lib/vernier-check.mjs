// R790. Read independent logs, not just the last event of each session.
// Pass the output of baffle-check, vernier-game, then vernier-replay
// for left stock, left trial, right stock and right trial, in that order.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {sha,hash} from './listener-walk.mjs';
import {hands,keys} from './vernier-game.mjs';
import {adjacent,interruptions,exits,neighbour} from './vernier-replay.mjs';
import {begin,continueStroke} from './vernier-stop.mjs';

const eq=assert.deepStrictEqual;
export const programs=[...adjacent,...interruptions,...exits];
const at=(r,k)=>r.facts.find(f=>f[0]===k);
const log=(path,tag)=>readFileSync(path,'utf8').split('\n').filter(l=>l.startsWith(tag+' '));
function decoded(path,tag){
  return log(path,tag).map(l=>{
    const record=JSON.parse(l.slice(l.indexOf('{')));
    eq(l,tag+' '+hash(record)+' '+JSON.stringify(record));return record;
  });
}
const sum=a=>a.reduce((s,x)=>s+x,0);
const scalar=(o,keys)=>keys.map(k=>o[k]);
const stop=(r,k=3298)=>at(r,k).slice(1,6);
const count=(rows,where)=>rows.filter(where).length;

export function approachChecks(source,paired){
  const lines=log(source,'Pull'),base=decoded(source,'Matrix');
  eq(lines.length,24);eq(base.map(r=>r.key),keys);
  const original=readFileSync(source,'utf8').split('\n').filter(s=>/^(Pull|Matrix) /.test(s));
  // R788 and R789: preserve the old four misses byte for byte.
  const prior=sha(original.join('\n')+'\n');
  eq(prior,'f79afd9626e48e194be7ed11ef48b197f5c1c7b59ae035c6da0dd2d75034fcf4');
  const pairs=decoded(paired,'Stroke'),approaches=decoded(paired,'Approach');
  eq(pairs.length,24);eq(approaches.map(r=>r.key),keys);
  const changed=[],routes=[];
  for(const [i,key] of keys.entries()){
    const all=pairs.filter(r=>r.key===key),a=approaches[i],b=base[i];
    const noisy=['brush','dash'].includes(key);
    eq([all.length,a.results,a.changed],[6,hash(all),[['right',200]]]);
    const order=hands.flatMap(hand=>[199,200,201].map(n=>[hand,n]));
    eq(all.map(r=>[r.hand,r.travel]),order);
    for(const r of all){
      const {hand,travel}=r;
      const match=lines.filter(l=>l.startsWith(['Pull',key,travel,hand,''].join(' ')));
      eq(match.length,1);
      const [,,,,raw,,used,lost,hidden,ok,seal]=match[0].split(' ');
      const correction=hand==='right'&&travel===200;
      const full=travel>=200,was=full&&!correction;
      eq([r.stock,r.old,r.corrected,r.stock!==r.trial,r.raw],[seal,was,correction,correction,+raw]);
      eq([used,lost,hidden,ok],[was,was&&noisy,was&&!noisy,!correction].map(String));
      eq(r.pulse,full?3298:null);eq(r.steps,[was&&noisy?3316:4066,full&&noisy?3316:4066]);
      const pre=key==='brush'?[[3180,'bump','N32'],[3180,'hunt','listener']]:
        key==='dash'?[[3165,'hunt','listener'],[3180,'bump','N32']]:[];
      const end=noisy?[3315,'caught','listener']:[3375,'hide','H23'];
      eq(r.events,full?[...pre,end]:pre);
      eq(r.change,full?(noisy?[[3301,'entering']]:[[3301,'entering'],[3376,'hidden']]):[]);
      if(travel===200){
        const through=all.find(t=>t.hand===hand&&t.travel===201);
        const fields=['rules','body','views','finish','end','path'];
        eq(scalar(r,fields),scalar(through,fields));assert(r.inputs!==through.inputs);
      }
      if(correction)changed.push([key,hand,travel,r.pulse,...end]);
    }
    const totals=[0,1].map(j=>sum(all.map(r=>r.steps[j])));
    eq([a.steps,b.steps,a.catches,a.hides,a.misses],[totals,totals[0],noisy?4:0,noisy?0:4,2]);
    routes.push({key,baseline:hash(b),pairs:hash(a),steps:totals});
  }
  eq(changed.length,4);eq(new Set(pairs.map(r=>r.inputs)).size,24);
  const totals=[0,1].map(j=>sum(routes.map(r=>r.steps[j])));
  const measured={prior,routes,changed,totals,stock:hash(base),paired:hash(pairs),
    before:['caught','hidden'].map(k=>sum(base.map(r=>r[k]))),
    after:['catches','hides','misses'].map(k=>sum(approaches.map(r=>r[k])))};
  eq([measured.before,measured.after],[[6,6],[8,8,8]]);
  return {measured,pairs};
}

// These numerical controls are NOT additional played nights. Use a real
// endpoint and remove one witness at a time. In particular, a ray cannot
// substitute for a lost grip, nor can an over-read grip rescue a short ray.
export function witnesses(r){
  // The guard is facing the stall, not the same way as at the title.
  // A pull toward the guard has positive local Z and negative world Z.
  const [g,z]=r.marks.start,[h,t]=r.marks.stop,hand=[36.697040371463835,1.0149999856948853,38.407000028627];
  assert(h>g&&t>z);
  const raw=(u,v)=>({pose:{grip:[.1,1.3,u],pos:[.1,1.28,v],rot:[0,0,0,1],turn:[0,0,0,1]},
    rig:{rx:36.49558957652861,ry:0,rz:37.8751756186653,yaw:-Math.PI}});
  const fresh=()=>({mode:'in',kind:'shut',given:true,open:true,d:0,need:.2,way:[0,0,-1]});
  const flags={closed:true,at:hand,tracking:raw(g,z)},start=at(r,3285)[1]/1000;
  const test=(edit,atEnd,yes=false)=>{
    const c=fresh(),f=structuredClone(flags);edit(c,f);
    c.reference=begin(c,hand,f,start);
    const end=raw(h,t);atEnd(end);
    eq(continueStroke(c,{tracking:end},at(r,3298)[1]/1000),yes);
  };
  const none=()=>{};
  test(none,none,true);
  const first=[c=>c.open=false,c=>c.mode='out',c=>c.d=.01,c=>c.given=false,
    (_,f)=>f.closed=false,(_,f)=>f.opened=true,(_,f)=>f.lost=true,(_,f)=>f.at=null,
    (_,f)=>f.tracking=null,(_,f)=>f.tracking.rig.yaw+=.03,(_,f)=>f.tracking.rig.yaw=0];
  const last=[s=>s.pose.grip[2]=neighbour(h,-1),s=>s.pose.pos[2]=neighbour(t,-1),
    s=>s.pose.gripLost=true,s=>s.pose.grip=null,s=>s.pose.pos=null,s=>s.pose.turn=null,
    s=>s.pose.grip[1]+=.001,s=>s.pose.pos[0]+=.001,s=>s.pose.pos[2]=NaN,
    s=>s.pose.rot[0]=.05,s=>s.rig.rx+=.001,s=>s.rig.yaw+=.01];
  for(const edit of first)test(edit,none);
  for(const edit of last)test(none,edit);
  const bad=fresh();eq(begin(bad,hand,flags,-.001),null);
  return {valid:1,rejected:first.length+last.length+1};
}

function readSide(file,hand){
  const rows=decoded(file,'Run');
  eq(rows.map(r=>r.name),programs);assert(rows.every(r=>r.hand===hand&&r.steps===4066));
  return Object.fromEntries(rows.map(r=>[r.name,r]));
}
function expected(r,trial){
  const {hand,name}=r,right=hand==='right',retry=name==='regrip';
  const tie=right&&['centre','alias','plus1','regrip','escape'].includes(name);
  const inPlay=adjacent.includes(name)?!name.startsWith('minus'):
    exits.includes(name)||retry||(!right&&['bent','wrist','stick'].includes(name));
  const entry=inPlay&&(!tie||trial);
  const out=entry&&(['exit151','escape'].includes(name)||right&&name==='exit150');
  const just=retry?3344:3298,begin=retry?3346:3301,arrive=retry?3421:3376;
  eq(r.calls,entry?[[just,'in'],...(out?[[3439,'out']]:[])]:[],hand+' '+name);
  eq(r.events,entry?[[arrive-1,'hide','H23']]:[]);
  eq(r.changes,entry?[[begin,'entering'],[arrive,'hidden'],...(out?[[3451,'exiting'],[3496,'free']]:[])]:[]);
  eq(r.finish.slice(0,2),entry&&!out?['hidden',22]:['free',-1]);
  if(entry){
    eq(stop(r,just).slice(1),[200,true,true,1]);
    eq(at(r,just-1).slice(3,6),[true,false,0]);
    assert(at(r,just-1)[2]<200);eq(at(r,just+1).slice(3,6),[false,false,1]);
    if(!out)eq(r.finish.slice(2),[36500,39100]);
  }
  if(retry){
    eq(at(r,3298).slice(3,6),[false,false,0]);
    eq(at(r,3330).slice(2,6),[0,false,false,0]);
    eq(at(r,3331).slice(2,6),[0,true,false,0]);
  }
  if(['grip','pad','gripGap','padGap'].includes(name)){
    const gap=name.endsWith('Gap');
    eq(r.faults,[[gap?3290:3291,gap?0:1,name.replace('Gap','')]]);
    eq([3285,3291,3292,3297,3298,3299].map(i=>at(r,i)[3]),[true,false,false,false,false,false]);
  }else eq(r.faults,[]);
  if(['still','sideways'].includes(name))eq(stop(r).slice(1),[0,true,false,0]);
  if(['outside','closedEarly','lostHold','release'].includes(name)){
    assert(stop(r)[0]>200);eq(stop(r).slice(2),[false,false,0]);
  }
  if(entry&&exits.includes(name)){
    eq(at(r,3426).slice(3,6),[true,false,1]);
    eq(at(r,3438).slice(3,6),[true,false,1]);assert(at(r,3438)[2]<150);
    eq(at(r,3439).slice(3,6),[true,out,out?2:1]);
    eq(at(r,3440).slice(3,6),[false,false,out?2:1]);
    if(out)eq(r.finish.slice(2),[36500,name==='exit150'?37950:36950]);
  }
  return tie;
}

export function pairedChecks(source,paired,...files){
  eq(files.length,4);const {measured,pairs}=approachChecks(source,paired),sides=[];
  const tests=[],changed=[],directions=[];
  let negative;
  for(const [i,hand] of hands.entries()){
    const stock=readSide(files[2*i],hand),trial=readSide(files[2*i+1],hand);
    const quiet=n=>pairs.find(s=>s.hand===hand&&s.key==='quiet'&&s.travel===n);
    for(const [name,b] of Object.entries(trial)){
      const a=stock[name],change=expected(a,false);
      eq(expected(b,true),change);
      const stable=['inputs','marks','poses','faults','steps'];
      eq(scalar(a,stable),scalar(b,stable));
      eq(hash(a)!==hash(b),change);
      if(change){
        const k=name==='regrip'?3344:3298;
        eq(a.facts.filter(r=>r[0]<k),b.facts.filter(r=>r[0]<k));
        assert(!a.calls.length&&stop(a,k)[0]<200);
        eq(stop(a,k)[0],stop(b,k)[0]);
        changed.push([hand,name,k]);
      }else eq(a,b);
      if(adjacent.includes(name)){
        const used=b.marks.ray>=200;
        eq(used,!name.startsWith('minus'));
        const q=quiet(used?201:199);eq([b.body,b.rules,b.seal],[q.body,q.rules,q.finish]);
      }
      tests.push([hand,name,hash(a),hash(b)]);
    }
    for(const set of [stock,trial]){
      const {name,inputs,...reported}=set.centre;
      assert(inputs!==set.alias.inputs);eq({...reported,name:'alias',inputs:set.alias.inputs},set.alias);
    }
    const readings=adjacent.map(n=>{
      const r=trial[n];return [n,r.marks.grip,r.marks.ray,stop(r)[0],!!stock[n].calls.length,!!r.calls.length];
    });
    eq(new Set(adjacent.map(n=>trial[n].poses)).size,5);
    if(hand==='right')negative=witnesses(trial.centre);
    const push=exits.slice(0,3).map(n=>[n,stop(trial[n],3439)[0],trial[n].calls.length===2]);
    eq(push[1].slice(1),hand==='left'?[149.9999702,false]:[150,true]);
    const fields=['rules','body','seal','finish','changes','events','calls'];
    eq(scalar(trial.escape,fields),scalar(stock.exit151,fields));
    directions.push(scalar(trial.escape,fields));
    sides.push({hand,readings,push,stock:hash(stock),trial:hash(trial),
      gaps:sum(Object.values(trial).map(x=>x.faults.length)),
      stillOutside:count(Object.values(trial),r=>!r.calls.length),return:hash(directions[i])});
  }
  eq(directions[0],directions[1]);
  eq(changed.map(r=>r[1]),['centre','alias','plus1','regrip','escape']);
  return {measured,sides,tests:hash(tests),changed,pairs:tests.length,steps:tests.length*2*4066,negative};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);
  if(args.length===1&&args[0]==='cases')console.log(programs.join(' '));
  else{
    const result=pairedChecks(...args);
    console.log('Verified',hash(result),JSON.stringify(result));
  }
}
