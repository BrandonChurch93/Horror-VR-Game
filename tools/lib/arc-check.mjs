// Lead 961. Independent predictions from the fixed 60 Hz walk, with
// four rule ticks per second. A number here is the number of completed
// steps when the callback reads the *last* input, before stepping again.
import assert from 'node:assert/strict';
const eq=assert.deepEqual;
export function arcWork(before){
  // The control initially pays for two separate grips. The new build
  // must count the four distinct 22.5 degree movements, nothing else.
  return [...(before?[2775,2940,3030,3150]:[3015,3030,3150,3165]),
    3180,3195,3210,3225];
}

export function arcContact(q,ref,samples,errorMM){
  const {before,counts}=ref;
  eq(counts,arcWork(before));
  const xyz=(a,b)=>[a.xyz,a.grip].forEach((v,i)=>eq(v,[b.xyz,b.grip][i]));
  const parked=(a,b,n,w)=>{
    xyz(a,b);
    eq([a.held,b.held,a.grab,b.grab,b.k-a.k,b.worked],
      [[true,false],[true,false],true,true,n,w]);
    if(!before)eq([a.use,b.use,a.worked],[false,false,w]);
  };
  const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
  const checkMM=(a,b,w)=>assert(Math.abs(1000*dist(a,b)-w)<.002);
  checkMM(q.miss.grip,q.grip.grip,121);
  checkMM(q.cross.grip,q.grip.grip,150);
  checkMM(q.late.grip,q.grip.grip,500*Math.sin(Math.PI/16));
  xyz(q.high,q.miss);xyz(q.pass,q.grip);
  for(const x of [q.miss,q.pass]){
    eq([x.grab,x.held,x.use,x.worked],[true,[false,false],false,0]);
  }
  eq(q.grip.worked,0);
  for(const [x,t] of [[q.firstTick,15],[q.second,60],[q.park,120]])parked(q.grip,x,t,before?.25:0);
  eq([q.cross.worked,q.down.worked,q.let.worked],Array(3).fill(q.park.worked));
  xyz(q.late,q.reach);parked(q.late,q.lateStill,60,before?.5:0);
  eq(q.return.worked,q.lateStill.worked);xyz(q.return,q.grip);
  xyz(q.swing1,q.late);xyz(q.reverse,q.swing1);xyz(q.repeat,q.swing2);
  eq([q.swing1.worked,q.swing2.worked],before?[.5,.75]:[.25,.5]);
  const half=q.swing2.worked;
  for(const x of [q.reverse,q.repeat,q.loose,q.retake])eq(x.worked,half,x.tag);
  xyz(q.loose,q.retake);xyz(q.retake,q.swing2);parked(q.retake,q.half,60,half);
  eq(q.loose.held,[false,false]);
  eq([q.swing3.worked,q.swing4.worked,q.open.worked,q.open.turn],[before?1:.75,1,1,1]);
  eq([q.drop.grab,q.drop.held,q.open.grab,q.socket.held],[false,[false,false],false,[false,true]]);
  eq([q.socket.worked,q.out1.worked,q.out2.worked,q.out3.worked,q.out4.worked],[1,1.25,1.5,1.75,2]);
  eq([q.end.worked,q.release.worked,q.release.fixed,q.release.k],[2,2,53.75,3299]);
  return {observed:q,stats:{samples,errorMM,still:[q.grip.k,q.park.k],
    miss:q.miss.held[0],taken:q.grip.held[0],parked:q.park.worked,
    afterLate:q.lateStill.worked,afterReversal:q.reverse.worked,afterRepeat:q.repeat.worked,
    afterRetake:q.half.worked,at67_5:q.swing3.worked,afterSwing:q.open.worked,
    paid:counts,finished:q.release.fixed,release:q.release.k,realCupboardParts:false}};
}
