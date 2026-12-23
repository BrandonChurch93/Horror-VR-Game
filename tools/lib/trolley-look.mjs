// R604, job 461. Input only: the seed 20, 55 s wait trolley tape with one
// predeclared tracked head turn to the left while crouched in H9, to watch
// the close pass. Only the head's orientation changes, and only by a yaw
// about the up axis: no head offset, no pitch change, the hands, sticks,
// buttons, approach, grip and timing are the base plan's own. Packets are
// split, never joined: every base packet end and label is kept.
// node tools/lib/trolley-look.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash} from './listener-walk.mjs';
import {pair} from './trolley-pass.mjs';
const f=Math.fround,d=Math.PI/180,eq=assert.deepStrictEqual,J=JSON.stringify;
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),smooth=u=>u*u*(3-2*u);
// deg: left is positive. from: last step at the base look. ease: steps of
// each ease. hold: last step at the full turn (86.25 s frame, step 5178).
export const turn={deg:90,from:4936,ease:90,hold:5178};
// The degrees of turn the head holds during body step k.
export const angle=(k,{deg,from,ease,hold}=turn)=>k<=from?0:k<from+ease?deg*smooth((k-from)/ease):
  k<=hold?deg:k<hold+ease?deg*smooth((hold+ease-k)/ease):0;
const yawed=([x,y,z,qx,qy,qz,qw],a)=>{
  const c=Math.cos(a*d/2),s=Math.sin(a*d/2);
  return [x,y,z,f(c*qx+s*qz),f(c*qy+s*qw),f(c*qz-s*qx),f(c*qw-s*qy)];
};
// The head's yaw and pitch as the game reads them (Euler YXZ).
export const read=([,,,x,y,z,w])=>[Math.atan2(2*(x*z+w*y),1-2*(x*x+y*y)),Math.asin(Math.max(-1,Math.min(1,-2*(y*z-w*x))))];
// One entry per body step: all that the game is given on that step.
export const perStep=p=>p.rows.flatMap((r,j)=>j>2?Array(r.n).fill(J({...r,n:0})):[J(r)]);

// base: pair()[0], or the same plan cut into windows by the recordings.
export function look(base=pair()[0],o={}){
  const t={...turn,...o},{inside,end}=base.labels;
  assert(Object.values(t).every(Number.isSafeInteger)&&t.ease>0&&t.hold>=t.from+t.ease&&Math.abs(t.deg)<=90);
  // not before the first hidden picture and its turn to face out; back at the base look before the tape ends
  assert(t.from>=inside+17&&t.hold+t.ease<=end,'the turn must lie between the hide and the end');
  const rows=[],timeline=[];
  for(const [j,row] of base.rows.entries()){
    const {k:last,label}=base.timeline[j];
    if(j<=2){rows.push(row);timeline.push({i:rows.length-1,k:last,label});continue;}
    assert(row.n>0);
    let from=last-row.n,a=angle(from+1,t);
    for(let k=from+1;k<=last;k++){
      const next=k<last?angle(k+1,t):null;
      if(next===a)continue;
      const part=a?{...row,n:k-from,head:yawed(row.head,a)}:k-from===row.n?row:{...row,n:k-from};
      eq({...part,n:row.n,head:row.head},row);eq(part.head.slice(0,3),row.head.slice(0,3));
      const [y0,p0]=read(row.head),[y1,p1]=read(part.head);
      assert(Math.abs(wrap(y1-y0)-a*d)<1e-6&&Math.abs(p1-p0)<1e-6,'yaw only');
      rows.push(part);timeline.push({i:rows.length-1,k,label:k===last?label:''});
      from=k;a=next;
    }
  }
  const ends=x=>x.filter((q,i)=>i>2).map(q=>J([q.k,q.label])),mine=new Set(ends(timeline));
  assert(ends(base.timeline).every(q=>mine.has(q)),'every base packet end is kept');
  eq(timeline.filter(q=>q.label).map(q=>[q.k,q.label]),base.timeline.filter(q=>q.label).map(q=>[q.k,q.label]));
  eq(rows.reduce((n,r)=>n+r.n,0),base.rows.reduce((n,r)=>n+r.n,0));
  const was=perStep(base),now=perStep({rows}),moved=was.flatMap((q,i)=>q===now[i]?[]:[i-2]);
  eq(was.length,now.length);
  eq([moved[0],moved.at(-1),moved.length],[t.from+1,t.hold+t.ease-1,t.hold+t.ease-1-t.from]);
  return {...base,rows,timeline,commands:hash(rows),turn:t,base:base.commands,moved:[moved[0],moved.at(-1)]};
}

// Offline body and rules: the base tape against the same tape with the look.
export async function check(){
  const {engine}=await import('./dock-throw-replay.mjs'),{run,windows}=await import('./trolley-pass-play.mjs');
  const {api}=await engine(),base=pair()[0],p=look(base),cut=look(windows(base));
  eq(hash(perStep(cut)),hash(perStep(p)));
  const a=run(api,base),b=run(api,p),c=run(api,cut);
  const fields=['x','z','yaw','pitch','pace','phase','hidden','torch','tablet','use'],off={};
  for(const [i,q] of b.steps.entries())for(const [j,v] of q.entries())if(J(v)!==J(a.steps[i][j])){
    const o=off[fields[j]]??=[i+1,i+1,0,0];o[1]=i+1;o[2]++;o[3]=Math.max(o[3],Math.abs(wrap(v-a.steps[i][j]))/d);
  }
  const keys={};
  for(const [i,q] of b.beats.entries())for(const k of Object.keys(q))if(J(q[k])!==J(a.beats[i][k])){
    const o=keys[k]??=[q.t,q.t,0];o[1]=q.t;o[2]++;
  }
  const inputs=new Set();
  for(const [i,q] of b.beats.entries())for(const k of Object.keys(q.input??{}))if(J(q.input[k])!==J(a.beats[i].input?.[k]))inputs.add(k);
  // where the Lamp of the last rules beat stands against the guard's yaw (left positive)
  const bear=(v,k)=>{
    const q=v.beats.findLast(e=>e.step<k),l=q.actors.find(e=>e.id==='lamp').at,[x,z,yaw]=v.steps[k-1];
    return Math.round(wrap(Math.atan2(-(l[0]-x),-(l[1]-z))-yaw)/d*100)/100;
  };
  const sum=({summary:s})=>({result:s.result,t:s.t,steps:s.steps,offer:s.offer,uses:s.uses,changes:s.changes,calls:s.calls});
  const out={base:base.commands,tape:p.commands,rows:[base.rows.length,p.rows.length],turn:p.turn,moved:p.moved,
    windows:{tape:cut.commands,rows:cut.rows.length,body:c.summary.body===b.summary.body,rules:c.summary.rules===b.summary.rules},
    body:[a.summary.body,b.summary.body],rules:[a.summary.rules,b.summary.rules],
    same:{summary:J(sum(a))===J(sum(b)),events:J(a.events)===J(b.events),offers:J(a.offers)===J(b.offers),
      actors:J(a.beats.map(q=>q.actors))===J(b.beats.map(q=>q.actors)),sounds:J(a.beats.map(q=>q.sounds))===J(b.beats.map(q=>q.sounds)),
      frames:J(a.frames.filter(q=>q.label))===J(b.frames.filter(q=>q.label))},
    result:b.summary.result,stepFieldsOff:off,beatKeysOff:keys,inputKeysOff:[...inputs],
    lampLeftOfGuard:{5131:[bear(a,5131),bear(b,5131)],5178:[bear(a,5178),bear(b,5178)]}};
  const fk=new Set();
  for(const [i,q] of b.frames.entries()){const w=a.frames.find(e=>e.k===q.k);if(w)for(const k of Object.keys(q))if(k!=='i'&&J(q[k])!==J(w[k]))fk.add(k);}
  out.frameKeysOff=[...fk];
  // MEASURED Dec 22, build c817a31a: the look moves the body's yaw and nothing else; every rules callback is the base's
  eq([out.tape,out.windows,out.rules[1],out.result,Object.keys(off),out.beatKeysOff,out.inputKeysOff,out.frameKeysOff],
    ['f27b49c029bbfa6666ac8b52ee170000816a36d4f4c043933d1312fa5a52eac7',
     {tape:'97a023c84146233049ddd48988db4b7e2413d3887d5ff9a8801e881321908f34',rows:326,body:true,rules:true},out.rules[0],null,['yaw'],{},[],['yaw']]);
  eq(off.yaw.slice(0,3),[p.moved[0],p.moved[1],p.moved[1]-p.moved[0]+1]);assert(Math.abs(off.yaw[3]-p.turn.deg)<1e-5);
  eq(out.same,{summary:true,events:true,offers:true,actors:true,sounds:true,frames:false});
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)console.log('Trolley look',J(await check()));
