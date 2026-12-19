// Lead QA for R442. Compare a held frame with and without a figure, then
// restore the figure. One RGB quantum counts; a grille of bright squares or
// a person's ability to recognise the figure are different questions.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { frameReader } from './xr-edge-storage.mjs';
import { original, measured } from './comfort-release.mjs';

export { sha } from './xr-edge-storage.mjs';
const near = (x,y,eps=1e-4) => assert(Number.isFinite(x) && Math.abs(x-y)<eps, x+' vs '+y);
const rgbAt = (n,e,x,y) => 3*((2*y+e)*n+x);
const sum = (b,k) => b[k]+b[k+1]+b[k+2];
const same = (a,b,k) => a[k]===b[k] && a[k+1]===b[k+1] && a[k+2]===b[k+2];
export const actors = ['statue','lamp','listener'];
// In a held frame the drawing interpolates at alpha zero: the rig on the
// preceding body step, not the one just requested by the right stick.
export const pose = { x:26, z:25, distance:6, eye:1.62, step:28, degrees:40.5, speed:90, seed:1 };

// Check the independent GL probe: readPixels starts at the bottom, a PNG
// at the top. The probe only hashes sums so we also check the raw RGB.
export function gl(data,n,e) {
  let total=0,lit=0,h=2166136261>>>0;
  for(let y=n-1;y>=0;y--) for(let x=0;x<n;x++) {
    const m=sum(data,rgbAt(n,e,x,y));
    total+=m; lit+=Number(m>24);
    h=Math.imul(h^m,16777619);
  }
  return {eye:e?'right':'left',x:e*n,y:0,width:n,height:n,mean:total/(n*n)/3,
    lit:lit/(n*n),hash:(h>>>0).toString(16)};
}

// A count of zero with the ring on is not informative if there was no
// measurable figure without it. Compare only matched pixels. Also require
// the same nonempty background in the core of both views and exact repeats.
export function compare(off,on,n) {
  assert(Number.isSafeInteger(n) && n>=16 && n%2===0);
  for(const row of [off,on]){
    assert.equal(row.length,3);
    for(const frame of row) assert(Buffer.isBuffer(frame) && frame.length===6*n*n);
    assert(row[0].equals(row[2]),'Restoring the figure did not restore the original RGB');
  }
  return [0,1].map(e=>{
    let visible=0, edged=0, blackened=0, bright=0, center=0, nonzero=0;
    let left=n,right=-1,top=n,bottom=-1;
    for(let y=0;y<n;y++) for(let x=0;x<n;x++) {
      const p=rgbAt(n,e,x,y);
      const ordinary=!same(off[0],off[1],p), optional=!same(on[0],on[1],p);
      if(ordinary) {
        visible++;
        if(sum(on[0],p)===0 && sum(on[1],p)===0) blackened++;
        if(Math.abs(sum(off[0],p)-sum(off[1],p))>9) bright++;
        left=Math.min(left,x); right=Math.max(right,x);
        top=Math.min(top,y); bottom=Math.max(bottom,y);
      }
      if(optional) edged++;
      // Radius 1/4 of the vertical half field is interior to both openings.
      if(Math.hypot(x+.5-n/2,y+.5-n/2)<n/8) {
        for(const i of [0,1]) {
          assert(same(off[i],on[i],p),'Unmatched centre of the view');
          if(sum(off[i],p)>0) nonzero++;
        }
        center++;
      }
    }
    assert(center>0 && nonzero>0,'No lit centre for comparison');
    return {eye:e?'right':'left',changedOff:visible,over9Off:bright,changedOn:edged,blackened,
      changedBounds:visible?[left,top,right,bottom]:null,center,nonzero,
      result:!visible?'no control signal':!edged&&blackened===visible?'all signal under black':'not established'};
  });
}

function checkState(s,index,turned,edge) {
  const a=pose, yaw=turned?a.degrees:0;
  assert.equal(s.figure.name,actors[index]);
  assert.deepEqual(s.figure.at,[a.x,0,a.z-a.distance]);
  assert(s.figure.shown && s.seed===a.seed && s.awake===false);
  assert.equal(s.phase,'night'); assert.equal(s.player,'free');
  assert.equal(s.source,'VR sticks and hands');
  assert.equal(s.mode,'smooth'); assert.equal(s.speed,a.speed);
  assert.equal(s.option,edge); assert.equal(s.turn,turned?-1:0);
  assert(!s.tablet && s.hands===2 && s.views===2 && s.presenting);
  near(s.head.x,a.x); near(s.head.z,a.z); near(s.head.y,a.eye);
  near(s.head.yaw,yaw); near(s.head.roll,0); near(s.head.pitch,0);
  near(s.head.eyesApart,.063); near(s.bodyYaw,turned?a.step*a.speed/60:0);
  near(s.veil.edge,Number(edge&&turned)); near(s.veil.dark,0); near(s.veil.cut,0);
  assert(Number.isInteger(s.steps) && s.steps>0 && s.steps===s.asked);
  return { ...s, option:undefined, veil:undefined };
}

// A trial and its precise failing control, not arbitrary saved runs.
export function turnBuild(rev) {
  const found=[original,measured].find(x=>x.game===rev);
  assert(found,'Not a pinned movement-border run');
  return found;
}
export async function readPair(dir,visit) {
  const m=JSON.parse(read(join(dir,'study.json')));
  const pin=turnBuild(m.rev);
  assert.equal(m.script,pin.js);
  if(pin===measured)assert.equal(m.tree,pin.tree);
  else if(m.tree!==undefined)assert.equal(m.tree,pin.tree);
  assert.deepEqual(m.pose,pose); assert.deepEqual(m.actors,actors);
  assert.deepEqual(m.visits.map(v=>v.edge),[false,true]);
  assert(['aligned','live',undefined].includes(m.title));
  const n=m.eyePixels;
  assert([320,800].includes(n));
  const load=frameReader(dir,n,m.storage);
  for(const v of m.visits){
    assert.deepEqual(v.errors,[]); assert.deepEqual(v.network,[]);
    assert.equal(v.bundle,m.script); assert.equal(v.cases.length,actors.length*2);
    if(m.title==='aligned')assert.equal(v.titleSteps,0);
  }
  const rows=[];
  for(const [j,p] of m.visits[0].cases.entries()){
    const index=Math.floor(j/2),turned=j%2===1;
    let state,parts;
    const data=[];
    for(const v of m.visits) {
      const c=v.cases[j], a=checkState(c.state,index,turned,v.edge);
      if(m.title){
        assert.equal(a.pageStep,v.titleSteps+a.steps);
        assert.equal(a.alpha,0);
        assert(a.beam.on && a.torch && [a.beam.pos,a.beam.aim].every(v=>v.length===3 && v.every(Number.isFinite)));
      }
      state??=a; parts??=c.parts;
      assert.deepEqual(state,a,'Visit mismatch'); assert(parts>0 && c.parts===parts);
      if(turned) assert.equal(c.state.steps-v.cases[j-1].state.steps,pose.step);
      assert.deepEqual(c.frames.map(f=>f.masked),[false,true,false]);
      const triplet=[];
      for(const f of c.frames) {
        assert.equal(f.step,c.state.steps); assert.match(f.png,/^[a-f0-9]{64}$/);
        const b=await load(f);
        assert.deepEqual(f.gl,[gl(b,n,0),gl(b,n,1)],'Framebuffer and PNG differ');
        triplet.push(b);
      }
      data.push(triplet);
    }
    if(!turned) for(let i=0;i<3;i++) assert(data[0][i].equals(data[1][i]),'Facing control differs');
    rows.push({actor:actors[index],yaw:turned?pose.degrees:0,steps:p.state.steps,
      eyes:compare(...data,n)});
    if(visit)await visit(rows.at(-1),data,n);
  }
  return {rev:m.rev,eyePixels:n,title:m.title,titleSteps:m.visits.map(v=>v.titleSteps),rows,
    limit:'Staged, not hunting. RGB signal, not human recognition.'};
}

function selfTest() {
  const n=32, empty=Buffer.alloc(n*n*6,8),fig=Buffer.from(empty),dark=Buffer.from(empty);
  for(const [e,x,y] of [[0,28,15],[1,26,16],[1,27,17]]){
    const k=rgbAt(n,e,x,y);
    if(y===17) {fig[k]++;fig[k+1]--;} // equal sums but different colours
    else fig[k+e]+=y===15?10:1;
    dark.fill(0,k,k+3);
  }
  const off=[fig,empty,fig],on=[dark,dark,dark];
  const both=compare(off,on,n);
  assert.deepEqual(both.map(r=>[r.changedOff,r.over9Off,r.changedOn,r.blackened]),
    [[1,1,0,1],[2,0,0,2]]);
  assert(both.every(r=>r.result==='all signal under black'));
  assert(compare(off,off,n).every(r=>r.result==='not established'));
  assert(compare(on,on,n).every(r=>r.result==='no control signal'));
  const lost=Buffer.from(dark); lost[rgbAt(n,1,26,16)]=1;
  assert.equal(compare(off,[lost,dark,lost],n)[1].result,'not established');
  assert.throws(()=>compare(off,[lost,dark,dark],n),/Restoring/);
  lost[rgbAt(n,1,16,16)]++;
  assert.throws(()=>compare(off,[lost,dark,lost],n),/Unmatched/);
  assert.throws(()=>compare(off,on,n+2));
  assert.notEqual(gl(fig,n,0).hash,gl(fig,n,1).hash);
  const flat=Buffer.alloc(empty.length);
  assert.throws(()=>compare([flat,flat,flat],[flat,flat,flat],n),/No lit centre/);
  const swap=Buffer.alloc(empty.length);
  for(let y=0;y<n;y++) fig.copy(swap,rgbAt(n,0,0,n-1-y),rgbAt(n,0,0,y),rgbAt(n,0,0,y)+6*n);
  assert.notEqual(gl(fig,n,0).hash,gl(swap,n,0).hash);
  console.log('Stereo RGB: one level, equal sums, exact black, missing control, residual signal, restoration, mismatched and blank centres, sizes, eye order and vertical orientation checked.');
}
if(process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) {
  if(process.argv[2]==='--self-test') selfTest();
  else console.log(JSON.stringify(await readPair(process.argv[2]),null,2));
}
