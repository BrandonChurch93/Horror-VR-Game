// R502. Read the original and corrected tap visits, then the two escape
// attempts. Compare what was actually drawn, not just requested input.
// node tools/lib/tap-cover-pair.mjs OLD NEW TURN RETAKE [ARCHIVED_TURN]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {review} from './wrist-read.mjs';
import {inspect,previous} from './tap-cover-read.mjs';
import {poses,prefix,seam} from './tap-cover-route.mjs';
import {hash,per,hz,dt} from './listener-walk.mjs';
import {changes} from './case-key-read.mjs';

const eq=assert.deepEqual;
const motion=r=>[r.controls,r.rig,r.head,r.game.x,r.game.z,r.game.phase,r.game.pace,
  r.game.crouch,r.torch.on,r.pulses,r.grip];
const state=r=>[r.t,r.game.steps,motion(r),r.actors,r.player,r.faults,r.job,r.prompt];
// R501 introduced these five fields on both the tap and its one part.
// They must be absent in the original and neutral in all new visits
// through first contact. Do not strip real state after the grip closes.
const neutral={paid:null,letAt:null,other:0,off:0,from:null};
function approach(v){
  const old=v.mode==='before';
  const shared=job=>{
    const q={...job};
    for(const [k,x] of Object.entries(neutral)){
      eq(Object.hasOwn(job,k),!old,k);
      if(!old){eq(job[k],x,k);delete q[k];}
    }
    return q;
  };
  return v.log.slice(0,551).map(r=>{
    eq(r.job.parts.length,1);
    const job={...shared(r.job),parts:r.job.parts.map(shared)};
    return state({...r,job});
  });
}
const fields=v=>[v.query,v.eye,v.first,v.device,v.version,v.card,v.iwer];
const counts=(a,b,n)=>changes(a,b,n).map(e=>e.count);
const shot=(run,i)=>run.v.shots.find(s=>s.index===i);

// The prompt itself changes when a repair finishes. A whole-eye delta
// alone would also pass with no visible change around the tap. Count
// contiguous runs of changed rows in the original eye buffers, before
// any caption, resize or JPEG conversion. These are not object masks.
export function tapBands(before,after,pair){
  const i=3,n=before.v.eye;
  const [a,b]=[before,after].map(({v,pixels},j)=>{
    const snap=v.shots[i],r=v.log[snap.index],part=r.job.parts[0];
    eq([v.eye,snap.step,part.takes,part.lets,part.held,part.turned,r.prompt],
      [320,22720,8,8,false,0,j?'Turn the tap off (1.8 s)':null]);
    eq(pixels[i].length,6*n*n);return pixels[i];
  });
  const ranges=[0,1].map(eye=>{
    const bands=[];
    for(let y=0;y<n;y++){
      let changed=0;
      for(let x=0;x<n;x++){
        const k=3*((2*y+eye)*n+x);
        if(a.readUIntBE(k,3)!==b.readUIntBE(k,3))changed++;
      }
      if(!changed)continue;
      const last=bands.at(-1);
      if(last&&last[1]===y-1){last[1]=y;last[2]+=changed;}
      else bands.push([y,y,changed]);
    }
    eq(bands.reduce((s,q)=>s+q[2],0),pair.contrast[i][eye+1].count);
    return bands;
  });
  eq(ranges,[[[155,164,207],[170,180,651]],[[155,164,209],[170,180,654]]]);
  return ranges;
}

function turn(a,b){
  const x=a.v,y=b.v,{idx}=b.p;
  const moves=[],views=[];
  eq(b.p.delay,per);
  for(let i=0;i<=607;i++){
    const f=x.log[i],r=y.log[idx(i)];
    eq(motion(f),motion(r),'body or pose at '+i);
    const gap=i<seam?0:per;
    eq([r.game.steps,r.clock-b.proof.timing.offset],[f.game.steps+gap,f.clock-a.proof.timing.offset+gap]);
    if(i>=2)eq(r.t,f.t+gap/hz);
    if(i<seam){
      eq(state(f),state(r));
      eq(x.displays[i].eyes,y.displays[i].eyes);
    }
    moves.push(motion(f));
    if(!a.p.timeline[i].sample)continue;
    const l=shot(a,i),q=shot(b,idx(i));
    eq([l.step+gap,q.index],[q.step,r.i]);
    const different=counts(a.pixels.get(i),b.pixels.get(idx(i)),x.eye);
    if(i<seam)eq(different,[0,0]);
    views.push({i,fast:l.step,late:q.step,different});
  }
  const first=x.beats.findIndex((t,i)=>y.beats[i].input.fix!==t.input.fix);
  assert(first>0);eq(x.beats.slice(0,first),y.beats.slice(0,first));
  eq([x.beats[first].witness.t,x.beats[first].input.fix,y.beats[first].input.fix],[375.25,1,-1]);
  const routes=[a,b].map(run=>{
    const {p,v,proof:{cover,projections}}=run;
    const rows=poses.map((i,j)=>{
      const r=v.log[p.idx(i)],s=shot(run,r.i);
      const [label,...areas]=projections.find(q=>q[0]===s.label);
      eq(label,'step-'+r.game.steps);eq(areas.length,2);
      eq(!!r.prompt,j>=4);
      return {i:r.i,step:s.step,t:r.t,angle:cover.turn[j][2],head:areas.map(t=>t[0]),
        promptOverlap:areas.map(t=>t[1]),whole:r.inside?.map(t=>t.whole)??null,
        untilPull:cover.request-s.step};
    });
    eq(rows[4].step,cover.offer[0]);
    eq(cover.result.step-cover.accept,5*per);
    eq((cover.result.at-cover.firstClearSample)/dt,-2);
    return {mode:p.mode,rows,doorToRead:cover.accept-cover.request,
      readToCover:cover.result.step-cover.accept,atEntry:cover.result};
  });
  const lastCommon=a.proof.cover.result.at;
  let samePatrol=0;
  for(const [i,b] of x.beats.entries()){
    if(b.witness.t>lastCommon)break;
    eq(b.actors[0],y.beats[i].actors[0],'Statue at '+b.witness.t);samePatrol++;
  }
  eq([samePatrol,(samePatrol-1)*dt],[lastCommon/dt+1,381.75]);
  return {unchanged:seam,firstRule:first,firstDifference:x.beats[first].witness.t,
    samePatrol,through:lastCommon,motions:moves.length,track:hash(moves),views,routes};
}

export async function paired(old,next,quick,late,archive){
  const {runs:[before,after],pair}=await review('J12',old,next);
  const a=await inspect('turn',quick),b=await inspect('retake',late);
  const all=[before,after,a,b];
  const common=approach(before.v),eyes=before.v.displays.slice(0,551).map(d=>d.eyes);
  eq(hash(common),'88242c58693a7c483419b31118d32b2ff2a0b35f46bb060586034a73de6e8091');
  eq(hash(eyes),'7b3c84b4517ab5f402aefa4aa22c97947261ad107c2157f07d27bd8b4def0bf4');
  for(const {v} of all){
    eq(fields(v),fields(a.v));
    const rows=v.log.slice(0,551);
    eq(hash(rows.map(r=>r.controls)),prefix);
    const states=approach(v);
    for(const [i,q] of states.entries()){
      eq(q,common[i],v.mode+' at approach '+i);
      eq(v.displays[i].eyes,eyes[i],v.mode+' eyes at approach '+i);
    }
    if(v!==before.v)eq(v.summary,a.v.summary);
  }
  const controls=all.map(({v})=>v.log[551].controls);
  eq(controls[0],controls[1]);eq(controls[2],controls[3]);
  const report={prefix,approach:{packets:common.length,states:hash(common),eyes:hash(eyes)},
    visits:[before.info.visit,after.info.visit,a.proof.visit,b.proof.visit],
    weighted:[before,after].map(q=>[q.result.stationary.work,q.result.finished]),pair,
    tapBands:tapBands(before,after,pair),
    comparison:turn(a,b)};
  if(archive){
    // An omission result without both matching normal views has no
    // bearing on this playthrough. Require every shared pose and check
    // the warning window against the actual pull, not the finish time.
    const comparison=await previous(a,archive);
    eq(comparison.different,[]);
    eq(comparison.same.length,18);
    const samples=comparison.same.filter(s=>s.label.startsWith('turn-'));
    eq(samples.map(s=>[s.step,s.t,s.untilPull]),report.comparison.routes[0].rows
      .map(r=>[r.step,r.t,r.untilPull]));
    for(const [i,s] of samples.entries()){
      const row=report.comparison.routes[0].rows[i];
      for(const [eye,area] of row.head.entries()){
        assert(s.head[eye]<=area&&s.head[eye]<=s.changed[eye]);
        if(!row.whole||!s.changed[eye])eq(s.overlap[eye],null);
        else eq(typeof s.overlap[eye],'boolean');
      }
    }
    report.archive=comparison;
  }
  return {before,after,a,b,report};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);assert([4,5].includes(args.length));
  const {report}=await paired(...args);
  console.log('Paired',JSON.stringify(report));
}
