// R689. Strict comparison with the four independent R688 starts.
// Only AFTER the last contact may there be extra snapshots. No tick
// may be borrowed from the night to make the lunge start earlier.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Ray,Sphere,Vector3} from 'three';
import {order,contacts} from './crossing-route.mjs';
import {sensor} from './crossing-check.mjs';
import {current} from './gable-build.mjs';
import {schedule,extras,open,control} from './gable-run.mjs';
import {hash,hz} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const same=(a,b,id)=>eq(hash(a),hash(b),id);
const age=s=>s.age??0;
const arc=(m,s)=>m==='again'&&age(s)>0&&age(s)<41;
const skipped=(m,a)=>m==='again'&&extras.includes(a);
const fixed=[1,6,12,22];

// headIn(0,64,64) is about the moved joint, not the headset.
// Rebuild this low-resolution counter from each eye, separately from
// the 640-square visibility and oak tests. Do not borrow the old mask.
function coarse(s){
  const inv=new Matrix4().fromArray(s.drawnPose.head).multiply(new Matrix4().makeScale(.13,.2,.15)).invert();
  const ball=new Sphere(new Vector3(),1),n=64;
  return s.draw.eyes.map(e=>{
    const view=inv.clone().multiply(new Matrix4().fromArray(e.view));
    const matrix=view.clone().multiply(new Matrix4().fromArray(e.proj).invert());
    const ray=new Ray(new Vector3().setFromMatrixPosition(view));
    let count=0;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      ray.direction.set(2*(x+.5)/n-1,1-2*(y+.5)/n,.5).applyMatrix4(matrix).sub(ray.origin).normalize();
      if(ray.intersectsSphere(ball))count++;
    }
    return count;
  });
}

// The presentation counter and duration since the previous tap
// necessarily differ when we subdivide an interval of held inputs.
function key(r,moving){
  const v=structuredClone(r);
  delete v.count;delete v.i;delete v.controls.n;
  if(moving){
    delete v.catch.head;delete v.catch.aim.head;delete v.figures[0].at;
    delete v.torch.aim;delete v.rays;
  }
  return v;
}
export function compare(v,ref){
  const m=v.mode,p=schedule(m),control=ref.v;
  eq(v.summary,current);eq(v.script,current.js);
  eq([v.errors,v.failed,v.blocked,v.stop],[[],[],[],null]);
  eq([v.program,v.commands],[p.program,p.commands]);
  for(const f of ['mode','version','device','card','query','eye','iwer','commands','before','first',
    'beats','interruption','cameras','final'])same(v[f],control[f],m+' '+f);
  eq(v.shots.map(s=>s.step),p.marks);
  eq(v.shots.filter(s=>s.age).map(age),p.ages??[]);
  const last=v.interruption?.i??v.log.length-1,hit=v.log[last];
  eq([hit.game.steps,hit.t,hit.phase],[p.last,{quiet:94.25,dash:112,clear:121,again:117.5}[m],
    contacts[m]?'caught':'night']);
  eq([hit.game.phase,hit.game.hidden],['free',-1]);
  if(contacts[m])eq([hit.caught.who,hit.catch.steps],['statue',0]);
  eq([v.log.length,last+1],[last+1+(p.ages?.length??0),p.rows.length]);
  for(let i=0;i<=last;i++)same(v.log[i],control.log[i],m+' packet '+i);
  let j=last,prev=0;
  const contact=v.shots.find(s=>s.index===last);
  if(m!=='again'){
    same(v.log,control.log,m+' entire run');
    same(v.shots,control.shots,m+' complete pictures');
  }
  for(const [index,t] of (p.ages??[]).entries()){
    const i=last+1+index,r=v.log[i],s=v.shots.find(s=>s.index===i);
    eq([r.i,s.age,r.clock,s.clock,r.catch.steps,r.controls.n,r.caught.black],
      [i,t,hit.clock+t,hit.clock+t,t,t-prev,t===85]);
    eq(r.count,hit.count+4*(index+1));prev=t;
    eq(r.torch.on,r.caught.beam);eq(r.game,hit.game);
    if(m==='again'){
      for(const k of ['head','rig','player','hand','rule','actors','result','reports','fit','t','intent'])
        same(r[k],hit[k],m+' hold '+t+' '+k);
      eq({...r.controls,n:0},{...hit.controls,n:0});
      eq(s.draw.eyes,contact.draw.eyes);
      if(t<41){
        eq(r.rays,coarse(s));
        eq(r.catch.head,s.drawnPose.head.slice(12,15));eq(r.catch.aim.head,r.catch.head);
        eq(r.draws,s.frames[0].draws);
        eq([r.swing.far,r.swing.speed,r.swing.v],[0,0,[0,0,0]]);
      }
    }
    if(!skipped(m,t)){
      const old=control.log[++j];
      const now=key(r,arc(m,s)),then=key(old,arc(m,s));
      // A different beam direction changes the offscreen draw count
      // once. The number of main-view draws and all error flags stay.
      if(m==='again'&&t===6){
        eq([then.draws.other,now.draws.other],[21,18]);
        delete now.draws.other;delete then.draws.other;
      }
      // The extra photograph at 38 keeps the stationary hand's input
      // history alive at 42 (the original gap from 22 restarted it).
      if(m==='again'&&t===42){
        eq(then.swing,{v:[0,0,0],speed:0,far:0,over:0});
        assert(Math.abs(now.swing.over-(42-38)/hz)<1e-9);
        delete now.swing.over;delete then.swing.over;
      }
      eq(now,then,m+' catch '+t);
    }
  }
  eq(j+1,control.log.length);
  let poses=0,layers=0,common=0;const changed=[],protectedLayers=[];
  for(const s of v.shots){
    const r=v.log[s.index];
    eq([r.game.steps,r.i,r.count,r.views,s.clock],[s.step,s.index,s.frames[0].frame,2,r.clock]);
    assert(s.frames.every(f=>f.draws.error===0));
    if(skipped(m,s.age))continue;
    const prior=control.shots[common++];
    eq([s.step,s.age,s.actor,s.label],[prior.step,prior.age,prior.actor,prior.label]);
    eq(s.draw.eyes,prior.draw.eyes);
    eq(s.frames.map(f=>f.mode),prior.frames.map(f=>f.mode));
    if(arc(m,s)){
      assert.notEqual(hash(s.drawnPose),hash(prior.drawnPose));
      changed.push(s.age);
    }else{
      eq(s.drawnPose,prior.drawnPose);eq(s.head,prior.head);poses++;
      for(const [i,f] of s.frames.entries()){
        const q=prior.frames[i];
        eq([f.rgb,f.gl],[q.rgb,q.gl],m+' '+s.step+' '+age(s)+' '+f.mode);
        layers++;protectedLayers.push(f.rgb);
      }
    }
  }
  eq(changed,m==='again'?fixed:[]);eq(common,control.shots.length);
  const fault=sensor(v);
  return {m,body:p.last,packets:v.log.length,beats:v.beats.length,cameras:v.cameras.length,
    at:hit.t,end:hit.phase,black:v.log.at(-1).caught?.black??false,
    calls:hash(v.beats),inputs:v.commands,fault:fault.trace,sharedPackets:last+1,
    shots:v.shots.length,total:v.shots.reduce((n,s)=>n+s.frames.length,0),common,poses,layers,changed,
    eyes:hash(v.shots.map(s=>s.draw.eyes)),exact:hash(protectedLayers)};
}
export function verify(data,earlier,log=false){
  const rows=order.map(k=>{
    const row=compare(data.result[k].v,earlier.result[k]);
    if(log)console.log('Paired',k,JSON.stringify(row));return row;
  });
  const sum={};
  for(const f of ['body','packets','beats','cameras','sharedPackets','shots','total','common','poses','layers'])
    sum[f]=rows.reduce((n,r)=>n+r[f],0);
  eq([sum.common,sum.poses,sum.shots,sum.total,sum.layers],[70,66,75,350,314]);
  return {rows,sum};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [d,previous,...rest]=process.argv.slice(2);eq(rest,[]);
  const a=await control(previous),b=await open(d,a),test=verify(b,a,true);
  console.log('Pairs',hash(test),JSON.stringify(test.sum));
}
