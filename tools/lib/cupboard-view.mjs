// R496. Separate a board outside the lens, a fully black entry cut, and
// a creature obscured in a lit frame. A projected head is not a sighting.
import assert from 'node:assert/strict';
import {corners} from './van-right-field.mjs';
import {hash,per,rules} from './listener-walk.mjs';

const eq=assert.deepEqual;
const where=s=>s.phase==='night'?s.body:s.phase;
const both=(p,ok)=>p.eyes?.length===2&&p.eyes.every(ok);

export function boards(v,plan){
  const seen=[],cutHandles=[];
  for(const [i,r] of v.log.entries()){
    if(r.phase!=='night'||(r.cur?.code!=='H8'&&!r.hide?.on))continue;
    // On the later pull the handle persists into the first covered
    // packet. The interaction is still active but there is no board.
    if(r.game.phase==='entering'){
      eq([r.veil.cut,r.veil.dark,r.board,r.prompt,r.lines,r.hide.on],[1,1,null,null,[],false]);
      cutHandles.push(r.game.steps);
      continue;
    }
    const hidden=r.game.phase==='hidden';
    eq([r.game.phase,r.player.room,r.board.fits,r.veil.edge,r.hide.on],
      [hidden?'hidden':'free','corridor',true,0,hidden]);
    assert(r.prompt.endsWith(hidden?'get out':"(Cleaner's cupboard)"));
    const pair=[0,1].map(e=>corners(r,e));
    seen.push({i,step:r.game.steps,hidden,grip:!!r.cur?.held,shot:v.shots.some(s=>s.index===i),
      yaw:r.head.yaw,pitch:r.head.pitch,margin:pair.map(p=>p.within),err:Math.max(...pair.map(p=>p.err))});
  }
  const outside=seen.filter(r=>!r.hidden),inside=seen.filter(r=>r.hidden);
  const short=seen.filter(r=>Math.min(...r.margin)<0);
  eq(outside.slice(0,27).map(r=>r.step),[plan.arrived,...Array.from({length:26},(_,i)=>plan.pull-25+i)]);
  // After a pull the hand can lower before the rules read the request.
  const next=Math.ceil(plan.pull/per)*per;
  eq(outside.slice(27).map(r=>r.step),Array.from({length:Math.floor((next-plan.pull)/3)},(_,i)=>plan.pull+3*i+3));
  eq(cutHandles,v.mode==='late'?[2146]:[]);
  eq(outside.filter(q=>q.grip).map(q=>q.step),Array.from({length:13},(_,i)=>plan.pull-12+i));
  // Report geometry only. A board corner off screen need not cut any ink.
  eq(short.map(r=>r.step),[plan.pull-21,plan.pull-16]);
  assert(short.every(r=>!r.shot&&!r.hidden&&!r.grip&&r.margin.every(x=>x<0)));
  return {outside:outside.length,inside:inside.length,held:outside.filter(r=>r.grip).length,
    short,cutHandles,largestError:Math.max(...seen.map(q=>q.err)),projection:hash(seen)};
}

export function warning(v){
  const near=v.beats.filter(b=>b.sounds.some(e=>e.what==='music'&&e.near.some(x=>x.who==='listener')));
  const cues=v.beats.flatMap(b=>b.sounds.filter(s=>s.who==='listener'&&['hunt starts','sting'].includes(s.what))
    .map(s=>[b.witness.t,s.what]));
  eq(near.map(b=>b.witness.t),Array.from({length:v.beats.length-33/rules.dt},(_,i)=>33+rules.dt*i));
  eq(cues,[[33.25,'sting'],[33.25,'hunt starts']]);
  const end=near.at(-1),toCatch=v.interruption?end.witness.t-cues[0][0]:null;
  if(v.interruption){
    eq(end.step,v.interruption.step-1);
    eq([end.caught,end.witness.heard,end.witness.hide],['hidden',end.witness.t,7]);
    eq(v.beats.at(-2).step+per,end.step);
    eq(end.sounds.filter(e=>e.what==='scream').map(e=>e.who),['listener']);
  }
  return {music:near[0].witness.t,through:end.witness.t,updates:near.length,cues,toCatch};
}

export function exposure(v,photos){
  const samples={};
  for(const kind of ['free','entering','hidden','caught','title']){
    const group=photos.filter(p=>where(p)===kind);
    const rows=group.filter(p=>p.eyes);
    const keys=rows=>rows.map(p=>p.label);
    samples[kind]={count:group.length,compared:rows.length,black:keys(group.filter(p=>p.black)),
      changed:keys(rows.filter(p=>both(p,e=>e.changed>0))),
      head:keys(rows.filter(p=>both(p,e=>e.inside>0))),
      contrast:keys(rows.filter(p=>both(p,e=>e.grid.clears)))};
  }
  const entering=photos.filter(p=>where(p)==='entering');
  assert(entering.length&&entering.every(p=>p.black&&p.cut===1));
  const cut=v.log.filter(r=>r.phase==='night'&&r.game.phase==='entering');
  assert(cut.every(r=>r.veil.dark===1&&r.veil.cut===1&&!r.hide.on));
  const first=photos.find(p=>['hidden','caught'].includes(where(p))&&!p.black);
  const row=v.log[v.shots.find(s=>s.label===first.label).index];
  const emerging={label:first.label,phase:first.phase,cut:first.cut,torch:row.torch?.on,
    batch:row.controls.n,body:row.game.steps,at:row.t,catchStep:row.catch?.steps??null};
  const compared=photos.filter(p=>p.eyes);
  const restored=compared.length;
  eq(photos.length,v.shots.length);
  eq(photos.map(p=>p.label),v.shots.map(s=>s.label));
  eq([samples.free.count,entering.length,cut.length,restored],v.interruption?[8,5,6,23]:[14,4,9,28]);
  eq(samples.free.changed,[]);
  assert(photos.filter(p=>where(p)==='free').every(p=>p.eyes.every(e=>!e.changed)&&!p.black));
  eq([emerging.torch,emerging.batch],[true,per]);
  eq(entering.map(p=>p.label),samples.entering.black);
  assert(entering.every(p=>p.eyes.every(e=>e.changed===0)));
  if(v.interruption){
    eq(samples.hidden.count,0);
    eq([first.label,first.catchStep,first.step],['interrupted',0,v.interruption.step]);
    eq(samples.caught.black,['end-85','end-120','end-179']);
    const lit=['interrupted',...[3,6,12,18,24,36,54,72,84].map(k=>'end-'+k)];
    for(const key of ['changed','head','contrast'])eq(samples.caught[key],lit);
    // The veil is back on at the title, but the title board is drawn over
    // it. Check the final decoded RGB rather than treating the veil as RGB.
    const last=v.log.at(-1);
    eq([samples.title.count,samples.title.black,photos.at(-1).label,last.title[1]],
      [1,[],'end-180',last.reports[0].line]);
  }else{
    eq([samples.caught.count,samples.title.count],[0,0]);
    eq(v.log.filter(r=>r.game.phase==='hidden'&&r.torch.on).map(r=>r.game.steps),[2206]);
    eq([first.label,first.t,samples.hidden.count],['step-2206',36.75,10]);
    eq(samples.hidden.changed,[2206,2221,2266,2281,2311,2640].map(k=>'step-'+k));
    eq(samples.hidden.contrast,[2206,2281,2311,2640].map(k=>'step-'+k));
    eq(samples.hidden.head,samples.hidden.contrast);
  }
  return {enteringPackets:cut.length,restored,emerging,samples};
}
