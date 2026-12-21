// R446. Coverage of the phase accumulator, NOT a count of player visits.
// No memory, range, threat or result enters the audio dispatcher here.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {N} from '../../src/audio/numbers.js';
import {dt,hz,per,hash} from './listener-walk.mjs';
import {near} from './listener-geometry.mjs';
import {original,footfalls,checkTimes} from './stride-window.mjs';

const eq=assert.deepEqual,order=['sneak','walk','run'],units=p=>N.steps[p].rate*dt*40;
eq(order.map(units),[20,27,36]);
const round=x=>+x.toFixed(9);
function stream(names,water){
  const rows=[],feet=[];
  for(const [i,pace] of names.entries()){
    const step=i*per;
    feet[step]=[step,14,11.5,pace,'free',-1,i/hz];
    const wet=water==='alternate'?i%2===1:water;
    rows.push({step,t:i*dt,cues:pace==='still'?[]:[{what:'steps',pace,wet,x:14,z:11.5}]});
  }
  return footfalls({feet,rows});
}
export function sweep(before){
  const records=[],nonTimes=[],remainders=new Set(),miss={},count={},emit={};
  let starts=0,retimed=0,min=Infinity,max=0,changes=0,checks=0,wet=0,pulses=0;
  function check(names){
    const ref=original(names.map((p,i)=>[i*dt,p]));
    const floor=stream(names,false),water=stream(names,true),both=stream(names,'alternate');
    checkTimes(floor,ref,before);
    eq(floor.length,ref.length);eq(water.length,ref.length);eq(both.length,ref.length);
    const strip=({splash,wet,...r})=>r;
    eq(water.map(strip),floor.map(strip));eq(both.map(strip),floor.map(strip));
    const rows=[];
    let last=-Infinity;
    for(const [i,f] of floor.entries()){
      const a=ref[i];
      eq([f.t,f.pace],[a.t,a.pace]);
      assert(water[i].splash);if(both[i].splash)wet++;
      if(f.when>0)min=Math.min(min,f.when-last);
      assert(f.when>last);last=f.when;
      const delta=f.when-a.when;
      max=Math.max(max,delta);
      if(Math.abs(delta)>1e-8){
        assert(!before&&delta>0,'unexpected change');
        near(f.when,f.t+dt,'moved off an exact edge');
        retimed++;
      }
      rows.push([f.t,f.pace,f.id,water[i].splash.id,round(f.when)]);
    }
    for(const [k,name] of names.entries()){
      if(name==='still')continue;
      const t=k*dt,first=!k||names[k-1]==='still';
      const h=floor.findLast(r=>r.t<=t);
      assert(h);
      if(first){starts++;eq([h.t,h.when],[t,t]);}
      if(name==='run'&&!before)assert(h.when>=t,'uncovered run update');
      if(k===names.length-1){
        const pair=names[k-1]+'-'+name;
        count[pair]=(count[pair]??0)+1;
        if(h.when<t-1e-8)miss[pair]=(miss[pair]??0)+1;
        if(h.t<t)emit[pair]=(emit[pair]??0)+1;
      }
    }
    nonTimes.push(hash([names,rows.map(v=>v.slice(0,-1))]));
    records.push(hash([names,rows]));checks+=names.length;pulses+=rows.length;
  }
  // Walk 1..40 batches: 27 and 40 are coprime, so this visits all
  // possible carried phases before each ordered pace pair.
  for(let i=1;i<=40;i++){
    const head=Array(i).fill('walk');
    remainders.add(i*units('walk')%40);
    for(const a of order)for(const b of order){
      check([...head,a,b]);
      check([...head,a,'still',b]);
      check([...head,a,b,'still','still',b,a]);
      check([...head,a,...Array(40).fill(b)]);
      if(a!==b)changes++;
    }
  }
  eq(remainders.size,40);
  for(const a of order)for(const b of order){
    check(Array.from({length:400},(_,i)=>i%2?a:b));
  }
  assert(min>=dt-1e-8,'compressed double strike');
  eq(hash(nonTimes),'9e5b8a28877965c5ae4c90ac364d9d1653c7d5128fac20e3ba6e083c77bd3628');
  if(before)eq(hash(records),'c8cef4608697d1d3822ffa643c6745c29c4b71f2e247d47d2a9d421333213b38');
  else assert(retimed>0&&max<=dt*3/20+1e-9);
  return {patterns:records.length,residues:remainders.size,changes,steps:checks,pulses,wet,starts,
    retimed,min:round(min),maxShift:round(max),empty:emit,behind:miss,totals:count,
    selections:hash(nonTimes),timings:hash(records)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const a=process.argv.slice(2);assert(!a.length||a.length===1&&a[0]==='--before');
  const r=sweep(!!a.length);console.log(JSON.stringify(r));
}
