// R492 · independent check of the three releases in a *completed* part 1.
// node tools/lib/xr-landing-read.mjs <replacement checkout>
// This does not launch the game or read another visit to fill a missing row.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { BODY_HZ as hz } from '../../src/core/time.js';
import { XR } from '../../src/xr/numbers.js';
import { items, range, settle } from './floor-contact.mjs';
import { candidate } from './xr-split-evidence.mjs';

const eq = assert.deepEqual;
const json = name => JSON.parse(read(name));
const {gravity,throwMax} = json('config/rules.json').hand;
const {noise,NX,NY,res} = json('data/nav.json');
const sight = read('data/sight.u8');
eq(sight.length,NX*NY);
eq(hz,60);
const span = Math.hypot(.18,.52); // fixture swing, metres. Not an input to the trajectory.
const list = [
  ['N3', 'throw', 'the left grip takes a thing within reach, and letting go throws it'],
  ['N7', 'drop', 'a thing let go with a still hand falls where the hand is'],
  ['N12', 'late', 'a hand that moved between two pictures far apart throws nothing (R83)']
];
const gap = (a,b) => Math.hypot(...a.map((v,k)=>v-b[k]));
const triple = a => assert(Array.isArray(a) && a.length===3 && a.every(Number.isFinite),'invalid vector');
const close = (a,b,eps=1e-8) => assert(Number.isFinite(a) && Number.isFinite(b) && Math.abs(a-b)<eps,
  'different values ' + a + ' / ' + b);
const near3 = (a,b,eps) => { triple(a); triple(b); close(gap(a,b),0,eps); };
const below = (v,h) => [v[0],v[1]-h,v[2]];
const flat = ([x,,z]) => [x,z];
function blocked(x,z) {
  const i=Math.floor(x/res), j=Math.floor(z/res);
  return i<0 || j<0 || i>=NX || j>=NY || sight[j*NX+i]!==0;
}

// The body applies gravity BEFORE each displacement. At step n, sum the
// n impulses with weights 1..n. Do not use the owner's landing(), fly,
// want, recorded duration, contact or a continuous-time approximation.
export function arc(origin,t,wall=blocked) {
  triple(origin); triple(t.dir);
  const [x,y,z] = origin, length = Math.hypot(...t.dir);
  assert(y>0 && Number.isFinite(length) && length>1e-6 && Number.isFinite(t.speed) && t.speed>=0);
  const capped = Math.min(throwMax,t.speed);
  const [dx,dy,dz] = t.dir.map(d => d/length*capped/hz);
  const h = n => y + n*dy - gravity*n*(n+1)/(2*hz*hz);
  const plane = n => [x+n*dx,z+n*dz];
  // Positive root supplies a candidate index. Test the actual discrete
  // inequalities on either side, including a root exactly on a step.
  const g = gravity/(2*hz*hz), b = dy-g;
  let n = Math.ceil((b+Math.sqrt(b*b+4*g*y))/(2*g));
  assert(Number.isSafeInteger(n) && n>=1 && n<=6000);
  if (h(n)>0) n++;
  if (h(n-1)<=0) n--;
  assert(n>0 && n<=6000 && h(n-1)>0 && h(n)<=0);
  let stop = null;
  if (dx || dz) for (let k=1;k<=n;k++) if (wall(...plane(k))) { stop=k; break; }
  const at = k => {
    assert(Number.isSafeInteger(k) && k>=0);
    const [px,pz] = plane(Math.min(k,n,stop===null?n:stop-1));
    return [px,k>=n?0:h(k),pz];
  };
  return {at,n,free:plane(n),go:[dx,dz],stop,capped};
}

// Check every row, not just the last. Neither a held object nor a straight
// fall at constant XZ is at rest. A later valid row cannot repair a bad one.
// The report serializes identity for held, release and contact, but not
// per flying tuple: use the owner's checked identity for those rows only.
export function samples(code,t,held,from,seen,per) {
  const {i,height} = items[code];
  eq(t.thing,i);
  assert(Number.isSafeInteger(held) && held>0);
  eq(per,10,'not the default visit');
  const first = code==='N12'?12:Math.ceil(2/Math.min(3,per))*Math.min(3,per);
  eq(from,held+first,'wrong release interval');
  const stride = Math.ceil(15/per)*per;
  assert(Array.isArray(seen) && seen.length>=3 && seen.length<=40);
  triple(t.from); triple(t.foot);
  near3(t.foot,below(t.from,height));
  const p = arc(t.foot,t);
  eq(p.stop,null,'wall interrupted the required clear throw');
  const rows=[],errors=[];
  for (const [k,row] of seen.entries()) {
    assert(Array.isArray(row) && row.length===6);
    const [step,x,y,z,air,holding] = row;
    eq(step,from+k*stride,'missing or stale observation');
    eq(holding,-1,'held or taken again');
    triple([x,y,z]);
    const elapsed = step-held, want = p.at(elapsed);
    eq(air,elapsed<p.n,'wrong side of calculated contact');
    // The independent replay of stick inputs and the emulated poses can
    // differ below one micrometre. This is a numerical cross-check, NOT a
    // replacement for the original strict 15 and 5 cm gameplay criteria.
    const error = gap([x,y,z],want);
    close(error,0,1e-6);
    errors.push(error);
    rows.push({step,holding,item:{i,code,x,y,z,air}});
  }
  const landed = settle(code,rows);
  eq([landed.step,landed.confirmed], [rows.at(-2).step,rows.at(-1).step]);
  const firstContact = held+p.n;
  assert(rows.at(-3).step<firstContact && firstContact<=landed.step);
  const target = code==='N3'?p.free:flat(t.from);
  const {travel,off} = range(code,t.from,landed.point,target);
  return {p,landed,travel,off,firstContact,maxResidualM:Math.max(...errors)};
}

export function release(code,o,per) {
  const {i,name,height,kind,room} = items[code], m=noise[i];
  eq([m.code,m.kind,m.name,m.room,m.throw],[code,kind,name,room,true]);
  const {thrown:t,foot:f,landing:l} = o;
  eq([o.i,o.name,o.held,o.after,t.thing,o.counted],[i,name,i,-1,i,true]);
  eq([f.ok,f.why,l.ok,l.why,f.tall],[true,'',true,'',height]);
  for (const v of [f.off,f.handOff]) assert(Number.isFinite(v) && v>=0 && v<1e-6);
  triple(f.at); triple(t.foot); triple(t.from);
  close(f.off,gap(f.at,t.foot));
  close(f.under,t.from[1]-t.foot[1]); close(f.under,height);
  const {p,landed,travel,off,firstContact,maxResidualM} = samples(code,t,f.held,l.from,l.seen,per);
  const [x,y,z] = landed.point, step = landed.step;
  eq(l.at,{i,x,y,z,air:false,tall:height,step});
  eq(o.landed,l.at);
  eq(l.land,{...l.at,stillAt:landed.confirmed});
  let controller;
  if (code==='N3') {
    eq([o.farCan,o.notHeld,o.nearCan],[false,-1,true]);
    assert(Number.isFinite(o.handFar) && o.handFar>=0 && o.handFar<.01);
    assert(Number.isFinite(o.dirOff) && o.dirOff>=0 && o.dirOff<.5);
    close(o.swung,span); close(t.far,span,.002);
    assert(Number.isFinite(t.over) && t.over>0);
    close(t.speed,(span/t.over)*XR.swing.gain,.01);
    close(t.speed,Math.hypot(...t.dir)*XR.swing.gain);
    // Tilt is independent of the rig yaw. Check it from the vector as
    // well as retaining the owner's full 3-D angle gate.
    close(Math.atan2(t.dir[1],Math.hypot(t.dir[0],t.dir[2])),Math.atan2(.18,.52),.5*Math.PI/180);
    eq(l.fly.held,f.held); eq(l.fly.foot,t.foot); eq(l.fly.fall,p.n);
    assert(Array.isArray(l.fly.go) && l.fly.go.length===2 && l.fly.go.every(Number.isFinite));
    close(gap(l.fly.go,p.go),0); close(o.cut,p.capped);
    near3(o.want,[...p.free,p.n]); close(o.miss,off); close(o.flew,travel);
    assert(o.miss<.15 && o.flew>.10);
    const hand = arc(t.from,t);
    near3(o.wantHand,[...hand.free,hand.n]);
    const error = gap([x,z],hand.free);
    close(o.missHand,error);
    controller = {steps:hand.n,missM:error,usedForVerdict:false};
  } else {
    eq(l.fly,null);
    eq([t.speed,t.far,t.dir],[0,0,[0,-1,0]]);
    near3(o.hand,t.from);
    close(o.off,off);
    assert(o.off<.05);
    if (code==='N7') {
      eq([o.swing.v,o.swing.speed,o.swing.far],[[0,0,0],0,0]);
      close(t.over,o.swing.over); assert(t.over>=XR.swing.over);
    } else {
      close(o.apart,(l.from-f.held)/hz);
      assert(o.apart>XR.swing.late);
      close(o.moved,span,.002); eq(t.over,0);
    }
  }
  return {code,name,lastHeld:f.held,sampledAfterRelease:l.from,samples:l.seen.length,
    airborne:l.seen.slice(0,-2).map(([step,,y])=>[step,y]),computedFlightSteps:p.n,
    computedFirstContact:firstContact,firstObservedFloor:step,confirmed:landed.confirmed,
    samplingLagSteps:step-firstContact,footHeightM:t.foot[1],travelM:travel,missM:off,
    maxResidualM,controller};
}

export function inspect(run) {
  eq(run.part.part,1);
  let last=0;
  return list.map(([code,k,check]) => {
    const hits = run.checks.filter(c => c.check===check);
    eq(hits.length,1,check);
    eq([hits[0].judged,hits[0].pass],[true,true],check);
    const data=release(code,run[k],run.hold.per);
    assert(last<data.lastHeld,'overlapping object visits');
    last=data.confirmed;
    const words=hits[0].measured;
    assert(words.startsWith(data.name+':'));
    assert(words.includes('on the floor at step '+data.firstObservedFloor+
      ' of the body and there still at step '+data.confirmed+', held last at step '+data.lastHeld+';'));
    return data;
  });
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  const c=candidate(process.argv[2]);
  const {result,runs:[run],pictures}=c.reports(1);
  console.log(JSON.stringify({identity:c.identity,result,pictures:pictures.length,
    units:{gravity,hz,throwMax},releases:inspect(run),
    scope:'Part 1 only. First contact is calculated; floor observations and confirmation are sampled. No Quest hardware verdict.'},null,2));
}
