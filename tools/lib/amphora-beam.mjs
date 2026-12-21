// R514. Is a stop a true beam hold, an obstruction or a pause on patrol?
// Start a second night from the title using only controller-derived inputs.
// The guard can look one way and point the right hand another. Evaluate the
// cone against the PRE-advance body, not the mesh in the following picture.
import assert from 'node:assert/strict';
import {hash,nav,sim,world,rules,dt,per} from './listener-walk.mjs';
const eq=assert.deepEqual,round=x=>+x.toFixed(6);
const plain=x=>JSON.parse(JSON.stringify(x));
export const base=17476,ticks=Math.ceil(base/per);
eq([per,ticks,dt],[15,1166,.25]);

export function cone(h,[x,z]){
  const dx=x-h.x,dz=z-h.y,d=Math.hypot(dx,dz);
  const steps=Math.max(2,Math.ceil(d/.1));
  let wall=null;
  for(let j=1;j<steps;j++){
    const u=Math.floor((h.x+dx*(j/steps))/nav.res),v=Math.floor((h.y+dz*(j/steps))/nav.res);
    assert(u>=0&&v>=0&&u<nav.NX&&v<nav.NY);
    if(world.sight[v*nav.NX+u]){wall=[u,v];break;}
  }
  const len=Math.hypot(h.fx,h.fy);
  assert(len>.99&&len<1.01&&Number.isFinite(h.fup)&&Number.isFinite(h.fh)&&h.ftall[0]>0);
  const along=(dx*h.fx+dz*h.fy)/len;
  const y=Math.min(h.ftall[0],Math.max(0,h.fh+along*h.fup));
  const dot=(along+h.fup*(y-h.fh))/(Math.hypot(1,h.fup)*Math.hypot(d,y-h.fh));
  const angle=d<.01?0:Math.acos(Math.max(-1,Math.min(1,dot)))*180/Math.PI;
  return {distance:round(d),angle:round(angle),wall,
    on:h.flash&&!wall&&d<=rules.flash.range&&angle<=rules.flash.half};
}

const state=n=>plain({
  actors:n.C.map(c=>[c.id,c.awake,c.mode,c.node,c.knowsHide,c.heardHide,c.heardAt,c.sees]),
  statue:{lit:n.C[0].lit,spot:n.beamOn(n.C[0]),flash:n.P.flash,exposed:n.playerLit(),
    pos:n.posOf(n.C[0]),last:n.C[0].last,node:n.P.node,own:n.P.own},
  pipe:n.jobs.filter(j=>j.code==='J4').map(j=>[j.prog,j.fixedAt])
});

// Sample an entire night, including the already locked first repair and
// first hide. Don't restart at the mummy case or copy the simulation state.
export function replay(beats,observed){
  const n=sim.openNight(structuredClone(rules),null,1,{tell:true});
  const rows=[],actions=[];let start;
  for(const [i,b] of beats.entries()){
    const h=b.input,c=n.C[0],prior=n.posOf(c),from=c.node;
    assert(!n.done);
    n.tick(structuredClone(h));
    eq([b.step,b.witness.t,n.t],[i*per,i*dt,i*dt]);
    if(i<ticks-1)continue;
    const detail=state(n),{actors,statue:q,pipe}=detail;
    eq([actors.map(a=>a[0]),q.own,pipe[0],n.jobs[0].fixedAt],
       [['statue','lamp','listener'],true,[0,-1],122]);
    if(observed)eq({actors:b.actors,statue:b.statue,pipe:b.pipe},detail,'actor report '+i);
    if(i===ticks-1){start=detail;continue;}
    eq([h.node,h.tablet,h.fix,h.hide,h.leave,c.awake,n.P.hidden],[undefined,false,-1,-1,false,true,-1]);
    // No room light or strobe on this stretch. If that changes, reject
    // rather than count stops caused by the room as flashlight holds.
    assert(!n.roomLitEff(world.ROOM[from])&&!n.F.strobe);
    const ray=cone(h,prior),after=cone(h,q.pos);
    const d=Math.hypot(prior[0]-h.x,prior[1]-h.y);
    const range=q.exposed?rules.statue.seeLit:rules.statue.seeDark;
    const line=sim.los(from,q.node);
    eq([q.flash,q.lit,q.spot,c.sees],[h.flash,ray.on,after.on,line&&d<=range],'sight '+n.t);
    const moved=Math.hypot(prior[0]-q.pos[0],prior[1]-q.pos[1]);
    if(ray.on)eq(moved,0,'sliding in light at '+n.t);
    const cue=b.sounds.find(s=>s.what==='creature'&&s.who==='statue');
    if(cue)eq([cue.x,cue.z,cue.still,cue.mode],[...q.pos.map(x=>+x.toFixed(2)),q.lit,c.mode]);
    for(const e of b.events)actions.push([n.t,e.type,e.who??e.job??e.hide??e.what??null]);
    rows.push({t:n.t,body:b.step+1,pace:h.pace,guard:[h.x,h.y].map(round),pos:q.pos.map(round),
      mode:c.mode,seen:c.sees,light:q.flash,exposed:q.exposed,line,...ray,after:q.spot,
      moved:round(moved),listener:n.C[2].mode,lamp:n.C[1].mode});
  }
  assert(start);
  const segments=[];
  for(const r of rows){
    const key=[r.pace,r.mode,r.seen,r.light,r.on,r.listener,r.lamp].join(' ');
    if(segments.at(-1)?.key===key)segments.at(-1).end=r.t;
    else segments.push({start:r.t,end:r.t,key});
  }
  const hit=rows.filter(r=>r.on),fire=rows.filter(r=>r.light),steps=hit.filter(r=>r.pace!=='still');
  const summary={start:hash(start),updates:rows.length,trace:hash(rows),actions,segments,
    first:hit[0]?.t??null,last:hit.at(-1)?.t??null,held:hit.length,walking:steps.length,
    lit:fire.length,changed:rows.filter(r=>r.on!==r.after).map(r=>r.t),
    caught:n.result?.caughtBy??null,end:n.t};
  return {rows,summary};
}
