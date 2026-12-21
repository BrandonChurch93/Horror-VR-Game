// R514 and R515. A change in the rules' location is not a change of
// that size in the drawing. Keep the rule, the session's interpolated
// place at every body step, and the actual browser pictures separate.
// node tools/lib/amphora-motion.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './egress-controls.mjs';
import {follow} from './dock-handoff.mjs';
import {defend,cases,twin} from './amphora-defend.mjs';
import {replay,base,ticks} from './amphora-beam.mjs';
import {hash,hz,per,dt,rules,sim,nav,world} from './listener-walk.mjs';
import {topSpeeds} from '../../src/game/session.js';

const eq=assert.deepEqual,round=x=>+x.toFixed(6);
const gap=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const at=(t)=>Math.round(t*hz)+1;
const speeds=rules.statue,limit=Math.max(speeds.patrol,speeds.chase)*rules.stage.follow.most;
const expected={
  ward:['9471c0ac0c04646d1452a4b5f0ae0615ede439f251cefea3f6bf231f20ba869e',
    '7c6184e7de9806ff9f2557b55b2f011a4d70a70a517a1915a4e8098bbd727d86',
    'f21591bcae998d46b6404bc14817142f4d85ed3e8a8897b279532bea00132e9b',56,31,185],
  dark:['70765669677f1516bb19ae5d0dddee232e59b88456df3e34add685b9c49181b7',
    'e7223f81313e14e0d6f0eff96c111e1c7ba5a4daa93792a25ff1adac9dd32a4d',
    '4692ca04f4688937c9c75d7bd08c62606f3f25546bf39ea68de6d0c07ba24348',0,0,0],
  withdraw:['c8586ae658bdf741e2bd9a5a19ae2df76b18fae73dd78563c125c152bd7fb89f',
    '09cc422c3d5c9b7dbb518857e7ce28fc4cb9fbd83da23cb044ffe6d8b459cd3a',
    'ac2244eea015d284429d07ff1ed97c6bfc71fc8aa66259dc2a62d6ccfe2c36ec',25,0,151]
};

// The adapter calls rest() immediately BEFORE a body step and again
// between packets. It calls way.frame AFTER the last step of a packet.
// Reading the previous completed step here records the whole movement
// without adding inputs, splitting the tape or replacing a body step.
async function positions(p){
  const env=await engine(),poses=new Map();
  function record(g){
    const b=g.body.state,k=b.steps;
    if(k<base||!g.session)return;
    const s=g.session,n=s.night,c=n.C[0],q=s.creature(0,0);
    eq([q.awake,q.id,q.up,q.lit,q.mode],[true,'statue',0,c.lit,c.mode]);
    eq(n.t,Math.floor((k-1)/per)*dt);
    const shot={k,t:n.t,guard:[b.x,b.z],pace:b.pace,torch:b.torch,lit:c.lit,
      centre:n.posOf(c),draw:[q.x,q.z],mode:q.mode,node:c.node,
      target:c.tgt,carry:c.budget,velocity:[q.vx,q.vz]};
    if(poses.has(k))eq(poses.get(k),shot,'stale observation '+k);
    else poses.set(k,shot);
  }
  function makeHands(o){
    const h=env.api.makeHands(o);
    return {...h,rest(...args){record(o.game);return h.rest(...args);}};
  }
  function makeWay(o){
    const h=env.api.makeWay(o);
    return {...h,frame(...args){record(o.game);return h.frame(...args);}};
  }
  const s=follow({...env,api:{...env.api,makeHands,makeWay}},p.payload.rows);
  eq(poses.size,s.end[0]-base+1);
  return {poses,s};
}

// Count actual changes rather than assuming either the nominal chase
// speed or a catch pose. The last frame is the end of the session,
// NOT the screen once the lunge takes over.
function separation(poses,rows){
  const lit=rows.filter(r=>r.on);
  let nearest,walked=0,furthest=0,top=0,still=0;
  for(const a of poses.values()){
    const b=poses.get(a.k+1);
    if(!b)break;
    const step=gap(a.draw,b.draw),foot=gap(a.guard,b.guard),err=gap(a.draw,a.centre);
    if(a.k>base){
      assert(Math.abs(step*hz-Math.hypot(...a.velocity))<1e-8);
      assert(step*hz<=limit+1e-8,'speed '+a.k);
    }
    top=Math.max(top,step*hz);furthest=Math.max(furthest,err);
    assert(foot*hz<=(rules.player[b.pace]??0)+1e-8);
    walked+=foot;
    if(a.lit){
      eq(step,0);still++;
      const d=gap(a.guard,a.draw);
      if(!nearest||nearest.distance>d)nearest={k:a.k,t:a.t,distance:d};
    }
    if((a.k-1)%per===0&&a.k>base){
      const r=rows[(a.k-1)/per-ticks];
      eq([r.t,r.body,r.mode,r.pos,r.on],[a.t,a.k,a.mode,a.centre.map(round),a.lit]);
    }
  }
  eq(still,lit.length*per);
  return {steps:poses.size,track:hash([...poses.values()]),walked:round(walked),still,
    nearestDraw:nearest??null,nearestTick:lit.length?Math.min(...lit.map(q=>q.distance)):null,
    maxStepRate:round(top),maxLag:round(furthest),limit};
}

// Start from the actual graph state, including the saved partial
// link. Verify the measured distance and the two bearings separately.
export function release(poses){
  const k=at(338),a=poses.get(k-1),b=poses.get(k),c=poses.get(k+per);
  eq([a.t,b.t,c.t,a.mode,b.mode,a.lit,b.lit],[337.75,338,338.25,'chase','chase',true,false]);
  const node=i=>[world.X[i],world.Y[i]];
  function costOf(i,j){
    for(let l=world.IP[i];l<world.IP[i+1];l++)if(world.IX[l]===j)return world.WT[l];
    assert.fail('not an adjacent navigation node');
  }
  const along=(i,j,d)=>{
    const o=node(i),p=node(j),s=d/costOf(i,j);assert(s>=0&&s<1);
    return [o[0]+s*(p[0]-o[0]),o[1]+s*(p[1]-o[1])];
  };
  const old=sim.nextHop(a.node,a.target),next=sim.nextHop(a.node,b.target);
  assert(old!==next);
  // A previous partial link need not fit on the new first link.
  // Spend that distance along the NEW path, not beyond the new edge.
  let pivot=a.node,left=a.carry;
  for(let j=0;;j++){
    const to=sim.nextHop(pivot,b.target),cost=costOf(pivot,to);
    assert(j<24);
    if(left<cost)break;
    left-=cost;pivot=to;
  }
  const retarget=along(pivot,sim.nextHop(pivot,b.target),left);
  const start=along(a.node,old,a.carry);
  const path=[];
  let pos=a.node,cost=a.carry+speeds.chase*dt;
  while(pos!==b.node){
    const to=sim.nextHop(pos,b.target);assert(to!==pos&&path.length<24);
    path.push([pos,to,costOf(pos,to)]);
    cost-=costOf(pos,to);pos=to;
  }
  const stop=along(pos,sim.nextHop(pos,b.target),b.carry);
  const origins=[gap(start,a.centre),gap(stop,b.centre),Math.abs(b.carry-cost)];
  assert(Math.max(...origins)<1e-10,'navigation cost or coordinate disagreement '+origins);
  const line=[];
  for(let j=0;j<=per;j++){
    const f=poses.get(k+j);
    line.push([f.k,...f.draw.map(round)]);
    if(j<per)eq(f.centre,b.centre);
    const expected=b.draw.map((x,i)=>x+(c.draw[i]-x)*j/per);
    assert(gap(expected,f.draw)<1e-8);
  }
  const actual=round(gap(a.centre,b.centre)),advance=round(gap(b.draw,c.draw));
  eq(actual,1.722601);
  assert(advance<actual&&advance<=limit*dt+1e-8);
  return {k,previous:a,next:b,old,nextHop:next,pivot,left,retarget,graph:path,costErrors:origins,
    paid:speeds.chase*dt,turn:round(gap(start,retarget)),actual,advance,line};
}

export function spans(rows){
  const ranges=[];
  for(const r of rows.filter(r=>r.on)){
    const prev=ranges.at(-1);
    if(prev&&prev.last+dt===r.t){eq(r.pos,prev.pos);prev.last=r.t;prev.n++;}
    else ranges.push({first:r.t,last:r.t,n:1,pos:r.pos});
  }
  return ranges;
}
export function passage(rows){
  const gap=rows.filter(r=>r.t>=328.5&&r.t<=330);
  eq(gap.map(r=>r.wall),[232,234,237,236,234,233,230].map(z=>[430,z]));
  for(const r of gap){
    const [x,z]=r.wall;
    assert(world.sight[z*nav.NX+x]);
    assert(r.light&&r.moved>0&&!r.on&&r.distance<rules.flash.range&&r.angle<rules.flash.half);
  }
  const d=nav.doors.find(d=>d.code==='D14');
  eq([d.a,d.b,d.kind,d.wall],['antiq','hall','arch','v']);
  assert(gap.every(q=>q.wall[0]*nav.res===d.x&&q.wall[1]*nav.res>=d.y+d.w/2));
  return {door:d,metres:nav.res,from:gap[0].t,to:gap.at(-1).t,ticks:gap.length,
    total:round(gap.reduce((n,r)=>n+r.moved,0)),wall:gap.map(r=>r.wall),
    largestAngle:Math.max(...gap.map(r=>r.angle)),after:gap.at(-1).after};
}

export async function travel(p){
  const {poses,s}=await positions(p),{rows,summary}=replay(s.beats,false);
  eq([s.commands,s.end,s.result.caughtBy],[p.commands,[at(cases[p.mode].caught),cases[p.mode].caught,'free',-1,false],'statue']);
  eq([s.track,s.inputs,summary.trace,summary.held,summary.walking,summary.lit],expected[p.mode]);
  const out={mode:p.mode,commands:s.commands,track:s.track,inputs:s.inputs,rules:hash(s.beats),
    end:s.end,trace:summary.trace,actions:summary.actions,holds:spans(rows),separation:separation(poses,rows)};
  if(p.mode==='ward'){
    out.gap=passage(rows);out.release=release(poses);
  }
  return {out,poses,s,rows,summary};
}

// R515. Keep this observer independent of the asserted end times in
// travel(). Replaying a controller plan to its last instruction is NOT
// reaching dawn. The unrounded rule location, the start of the drawn
// step and the end of its interpolation are three different quantities.
export async function rates(p){
  const env=await engine(),sample=[],maximum=topSpeeds(rules),over=[],stalled=[];
  const selected=new Set([32.75,192.25,325.5,337.75,338,338.25,338.5]);
  const markers=[];
  function record(g){
    const b=g.body.state,k=b.steps;
    if(!g.session||k%per!==1||sample.length*per>=k)return;
    const s=g.session,n=s.night;
    eq([k,n.t],[sample.length*per+1,sample.length*dt]);
    const point=n.C.map((c,i)=>{
      const [x,z]=n.posOf(c),q=s.creature(i,0);
      const start=[q.x,q.z],end=[q.x+dt*q.vx,q.z+dt*q.vz],pos=[x,z];
      const a=sample.at(-1)?.[i];
      const r={id:c.id,t:n.t,awake:c.awake,mode:c.mode,lit:!!c.lit,node:c.node,target:c.tgt??null,
        carry:c.budget??0,pos,start,end,up:q.up,guard:[b.x,b.z]};
      if(a?.awake&&c.awake){
        const speed=i!==0?maximum[i]:c.mode==='patrol'?speeds.patrol:c.mode==='search'?speeds.patrol*1.5:speeds.chase;
        const change=gap(pos,a.pos),motion=gap(start,end),lag=gap(pos,end);
        const spent=Math.max(0,Math.hypot(world.X[c.node]-world.X[a.node],world.Y[c.node]-world.Y[a.node])+r.carry-a.carry);
        const m={t:n.t,id:c.id,move:round(change),ceiling:round(speed*dt),spent:round(spent),
          motion:round(motion),lag:round(lag),node:c.node,budget:round(r.carry),lit:r.lit};
        if(change>speed*dt+.001)over.push(m);
        if(spent===0&&change>.001&&q.up===0)stalled.push(m);
        if(selected.has(n.t)&&(n.t<300?i===2:i===0))markers.push(m);
        assert(gap(a.end,start)<1e-7);
        if(i===0&&c.lit&&q.up===0)assert(motion<1e-7);
      }
      return r;
    });
    sample.push(point);
  }
  function makeHands(o){
    const h=env.api.makeHands(o);
    return {...h,rest(...args){record(o.game);return h.rest(...args);}};
  }
  function makeWay(o){
    const h=env.api.makeWay(o);
    return {...h,frame(...args){record(o.game);return h.frame(...args);}};
  }
  const s=follow({...env,api:{...env.api,makeHands,makeWay}},p.payload.rows);
  eq(s.commands,p.commands);eq(sample.length,s.beats.length);
  const r=sample.at(-1)[0],summary={mode:p.mode,plan:s.commands,steps:sample.length,track:s.track,
    rules:hash(s.beats),inputs:s.inputs,last:s.end,alive:s.result.alive,caught:s.result.caughtBy,
    range:round(gap(r.guard,r.pos)),over,stalled,markers,sample:hash(sample)};
  return {summary,sample};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  if(process.argv[2]==='--rate'){
    for(const p of twin())console.log('Rate',JSON.stringify((await rates(p)).summary));
  }else for(const p of [...twin(),defend('withdraw')]){
    const {out}=await travel(p);
    console.log('Motion',JSON.stringify(out));
  }
}
