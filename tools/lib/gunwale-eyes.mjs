// R717. The same running pose does not guarantee the same monster.
// Measure the actual two eyes, not a sight rule or a top-down map.
// node tools/lib/gunwale-eyes.mjs out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,per,dt} from './listener-walk.mjs';
import {sample} from './amber-eyes.mjs';
import {order,schedule,ages} from './gunwale-live.mjs';
import {open} from './gunwale-run.mjs';
const eq=assert.deepStrictEqual;

function view(p,raw,beats){
  // The route leaves the dock. Project the bulb without using any
  // room triangles; keep just XY and in-frame, NOT a clear-line claim.
  // sample() separates live, actor absent and glass absent and checks
  // both bookends. All three retain the actual spot illumination.
  const {eyes,...meta}=sample(p,raw,[]),{r,s}=raw;
  const beat=beats[Math.floor((s.step-1)/per)],w=beat.witness;
  eq([meta.t,meta.t,meta.lamp,r.game.torch,r.game.tablet],
     [dt*Math.floor((s.step-1)/per),w.t,w.mode,false,false]);
  const room=r.player.room,looking=meta.phase==='night'&&r.game.pace==='run';
  const measures=eyes.map(({centre,spot,crate,shell,...counts})=>{
    eq([spot,crate,shell],[null,null,null]);
    if(!counts.all)eq([counts.body,counts.bodyStrong,counts.head],[0,0,0]);
    return {...counts,bulbCentre:centre?[centre.inFrame,...centre.xy]:null};
  });
  return {...meta,room,looking,sees:w.sees,eyes:measures};
}

export async function measure({store,result},verbose=false){
  const rows=[];
  for(const m of order){
    const p=schedule(m),{observations,v}=result[m];
    eq(observations.map(q=>q.s.step),p.marks);
    for(const raw of observations){
      const q=view(p,raw,v.beats);rows.push(q);
      if(verbose)console.log('View',JSON.stringify(q));
    }
  }
  const key=(m,k,age=0)=>[m,k,age].join(':'),index=new Map(rows.map(q=>[key(q.mode,q.k,q.age),q]));
  eq([rows.length,index.size],[21,21]);
  function at(...args){const q=index.get(key(...args));assert(q,key(...args));return q;}
  const brief=q=>q.eyes.map(e=>[e.bodyStrong,e.head,e.bulb.strong]);
  const pairs=[];
  for(const k of [3452,3571,3797,3916,3946,3976,4081]){
    const a=at('rush',k),b=at('slip',k+(k>=3797?per:0));
    eq([a.projection,a.head,a.body,a.room],[b.projection,b.head,b.body,b.room]);
    if(k<3797)eq([a.live,a.eyes],[b.live,b.eyes]);
    if(k>=3916&&k<4081)eq([a.looking,b.looking,a.sees,b.sees],[true,true,true,false]);
    pairs.push([k,b.k,a.live===b.live,brief(a),brief(b)]);
  }
  const lunge=[0,...ages].map(age=>{
    const q=at('rush',4081,age);
    eq([q.t,q.phase,q.black],[68,'caught',age===85]);
    if(q.black)for(const e of q.eyes)eq([e.mean,e.all,e.bulb.changed],[0,0,0]);
    return [age,brief(q)];
  });
  const finish=at('slip',4785);
  eq([finish.phase,finish.room,finish.t,finish.lamp],['night','sculpture',79.5,'patrol']);
  return {store,rows,pairs,lunge};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const result=await measure(await open(process.argv[2]),true);
  console.log('Pairs',JSON.stringify(result.pairs));
  console.log('Lunge',JSON.stringify(result.lunge));
  console.log('Measured Gunwale',hash(result));
}
