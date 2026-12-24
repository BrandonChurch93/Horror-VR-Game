// R668. The shrine's instruction is the only permitted difference.
// Never accept a new pose, hand path, shorter pull or later contact.
import assert from 'node:assert/strict';
import {verifyVisit} from './daybreak-check.mjs';
import {replay as probe} from './relay-office-check.mjs';
import {course,pairs as branches} from './shrine-check.mjs';
import {game,manifest} from './hinge-id.mjs';
import {game as prior,manifest as before} from './threshold-id.mjs';
import {base,old,names,order,ends,turn} from './jamb-live.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const instruction='Left grip on the edge, pulled open: hide in here (Gilded shrine in the tomb)';
export const moved=turn.slice(3);
export async function replay(v,p,e,expected){
  const m=base(p.mode),old=m!==p.mode;
  eq([v.mode,p.program,expected.game,expected.manifest],[p.mode,sha(p.code),old?prior:game,old?before:manifest]);
  if(m==='probe')return probe(v,p,e,expected);
  eq([p.watchShrine,p.trackedTurn],[true,true]);
  const next=v.log[v.interruption.i+1];
  function entry(a,b,c){
    eq([a.game.phase,a.phase,a.veil.dark,b.phase,b.game.phase,b.player.hidden,c.catch.steps],
      ['free','night',0,'caught','entering',null,22]);
    for(const r of v.log.slice(b.i,-4)){
      eq([r.fit.body.lift,r.fit.body.hideEye,r.fit.body.dark,r.head.y,r.veil.cut,r.veil.dark],
        [0,null,0,Math.fround(1.62),0,Number(r.caught.black)]);
      eq([r.catch.steps,r.caught.who,r.game.steps],[r.clock-b.clock,'statue',p.last]);
    }
  }
  const rec=await verifyVisit({...v,mode:m},{...p,mode:m},e,expected,(...args)=>course(...args,next,entry));
  eq([rec.steps,rec.next],[ends[m],[2,1181,15]]);
  if(m==='miss'){
    const strip=v.log.filter(r=>r.game.steps>=41891&&r.game.steps<=41925&&r.phase==='night');
    eq(strip.length,35);
    const jumps=[];
    for(const [i,r] of strip.entries()){
      eq([r.game.steps,r.controls.n,r.prompt,r.lines,r.game.focus,r.board.fits],
        [41891+i,1,instruction,[instruction],{kind:'hide',i:17},true]);
      const a=strip[0].board;
      if(i&&hash(r.board)!==hash(strip[i-1].board))jumps.push(r.game.steps);
      eq({...r.board,x:a.x,y:a.y,z:a.z,yaw:a.yaw},a);
    }
    eq(jumps,old?[]:[41918]);
  }
  return rec;
}
export function paired(visits){
  eq(Object.keys(visits),order);
  const branch=fn=>branches({probe:visits.probe,...Object.fromEntries(names.map(m=>[m,visits[fn(m)]]))});
  const path=branch(m=>m);eq(branch(old),path);
  const pairs=names.map(m=>{
    const a=visits[old(m)],b=visits[m],active=k=>m==='miss'&&moved.includes(k);
    eq([a.summary.game,b.summary.game],[prior,game]);
    for(const k of ['card','version','program','commands','query','eye','beats','nextBeats','first','final','cameras'])
      eq(hash(a[k]),hash(b[k]),m+' '+k);
    eq([a.log.length,a.shots.length],[b.log.length,b.shots.length]);
    const stable=v=>hash(v.log.map(r=>{
      if(!active(r.game.steps))return r;
      const {board,inside,...state}=r;
      return state;
    }));
    const trace=stable(a);eq(trace,stable(b),m+' unchanged controls, eyes, hand, game and clocks');
    const changed=[];
    for(const [i,s] of a.shots.entries()){
      const t=b.shots[i],k=s.step;
      eq([s.index,k,s.age,s.draw.eyes,s.head,s.letters],[t.index,t.step,t.age,t.draw.eyes,t.head,t.letters]);
      eq(s.frames.map(f=>f.mode),t.frames.map(f=>f.mode));
      if(s.frames[0].rgb!==t.frames[0].rgb)changed.push(k);
      const plane=q=>q.frames.filter(f=>!active(k)||f.mode.startsWith('bare')).map(f=>f.rgb);
      eq(plane(s),plane(t),m+' scene at '+k);
    }
    eq(changed,m==='miss'?moved:[]);
    return {m,trace,changed};
  });
  return {path,pairs};
}
