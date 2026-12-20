// R492. Read the CURRENT speed test, not the pre-R466/R467 visit. Normally:
// node tools/lib/xr-pace-read.mjs <replacement checkout>
// No renderer. The visit saves lap aggregates, not raw callback timestamps.
// Consistency of rate, count, elapsed time and printed words is testable;
// exact interval order and hardware performance are not.
import assert from 'node:assert/strict';
import { readFileSync as read } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { XR } from '../../src/xr/numbers.js';
import { probeView } from '../../src/core/probe.js';
import { candidate, sha } from './xr-split-evidence.mjs';

const eq=assert.deepEqual;
const cfg=JSON.parse(read('config/measure.json')).probe;
const {tiers}=JSON.parse(read('config/showcase.json'));
const clean=s=>s.trim().replace(/\s+/g,' ');
const eps=(a,b,d=1e-8)=>assert(Number.isFinite(a) && Number.isFinite(b) && Math.abs(a-b)<d);
const count=(x,min,max)=>assert(Number.isSafeInteger(x) && x>=min && x<=max);
const angle=(a,b)=>Math.abs(((a-b+540)%360)-180);

export function scale({p0,p1,p2,p3,fed}) {
  const t=tiers.quest, pace=t.draw.pace, set=[p1,p2,p3];
  assert(p0.play.on && !p0.presenting && p0.pictures===0);
  assert(p1.pictures>=5 && p2.pictures>=pace.window+6 && p3.pictures>=p2.pictures+3);
  for (const {play,xr,pictures,presenting} of set) {
    assert(presenting && xr.can && play.on);
    eq([xr.ticks,xr.asked,play.steps,play.share],[pictures,play.share,pace.steps,pace.steps[play.step]]);
    eps(play.paceMs,1000/t.targetFps);
    eq(xr.eyes.length,2);
    for (const pair of xr.eyes) assert(pair.length===2 && pair.every(v=>Number.isSafeInteger(v) && v>0));
  }
  assert(fed.share<p2.play.share && p3.xr.asked===fed.share && p3.xr.asks>p2.xr.asks);
  return {syntheticIntervals:pace.window,injectedMs:p2.play.paceMs*3,asks:set.map(p=>p.xr.asked),
    actualBefore:p2.xr.eyes,actualAfter:p3.xr.eyes};
}

export function timing(facts,n,commit) {
  const {text,setting,pace,paceIs,paceMs}=facts, target=tiers[setting].targetFps;
  eq([facts.done,facts.commit,paceIs,pace,paceMs],[true,commit,'target',target,+(1000/target).toFixed(1)]);
  const lines=text.split('\n').map(clean);
  assert(lines[0].includes('TARGET pace '+target+' a second ('+paceMs.toFixed(1)+' ms)'));
  assert(lines.includes('COMMIT '+commit));
  const results=['first','second'].map((key,i)=>{
    const l=facts[key],{pictures:k,fps,tookMs:ms,medianMs:med,p95Ms:p95,worstMs:worst}=l;
    eq(k,n-1); // neither lap includes the interval at the boundary
    assert([med,p95,worst,ms,fps].every(v=>Number.isFinite(v) && v>0));
    assert(med<=p95 && p95<=worst && worst<=ms+.05 && ms<=k*(worst+.05));
    // The lowest possible total given three reported rounded order statistics.
    const mid=Math.floor(.5*(k-1)), high=Math.floor(.95*(k-1));
    assert(ms>=(high-mid)*(med-.05)+(k-1-high)*(p95-.05)+worst-.05);
    eps(fps,1000*k/ms);
    for (const v of [l.slow,l.hitches]) count(v,0,k);
    for (const v of [l.callsAtPicture,l.atPicture]) count(v,0,n-1);
    for (const v of [l.mostTriangles,l.mostCalls,l.trianglesThere,l.callsThere]) count(v,1,Number.MAX_SAFE_INTEGER);
    assert(l.mostTriangles>=l.trianglesThere && l.mostCalls>=l.callsThere);
    eq(lines[1+2*i],'LAP '+(i+1)+' MEASURED '+fps.toFixed(1)+' a second middle '+med+
      ' ms 95 in 100 under '+p95+' ms worst '+worst+' ms');
    eq(lines[2+2*i],'slower than the pace: '+l.slow+' of '+k+' hitches: '+l.hitches);
    return {intervals:k,ms,calculatedRate:1000*k/ms};
  });
  const b=facts.budget,limit=tiers[setting].budget;
  eq([b.eyes,b.overTriangles,b.overCalls],[limit.eyes,b.triangles>limit.triangles,b.calls>limit.calls]);
  assert(lines.includes(clean(b.text)));
  return results;
}

// Independent placement: protect already selected canonical views BEFORE
// assigning either heavy view. Search outward, with the lower slot winning
// ties. A shared triangle and draw maximum is one place, not two.
export function plan(n,hold,heavy) {
  const width=Math.floor(n/hold), base=Array.from({length:width},(_,i)=>i*hold);
  const open=new Set(base.flatMap((v,i)=>heavy.includes(v)?[]:[i]));
  for (const v of new Set(heavy)) {
    count(v,0,n-1);
    if (base.includes(v)) continue;
    const want=Math.min(width-1,Math.floor(v/hold));
    let slot;
    for (let d=0;d<width && slot===undefined;d++) {
      if (open.has(want-d)) slot=want-d;
      else if (open.has(want+d)) slot=want+d;
    }
    assert(open.delete(slot),'Not enough distinct slots');
    base[slot]=v;
  }
  return base;
}

export function intro(p) {
  const rows=p.startLines.map(l=>l.text);
  eq(rows,[
    'This page measures what the building costs to draw in this headset.',
    'Keep your head still while it runs.',
    p.glide?'The view is moved through the building by itself the whole time.':
      'You see one still view after another. The screen goes black between them.',
    'How long it takes depends on the drawing speed. The result follows.',
    'Pull a trigger to start.'
  ]);
  return rows;
}

export function route(p,ipd,minimum=8) {
  const {trail,glide,hold,places,total}=p, n=total/2;
  const initial=trail.findIndex(row=>row[0]===0);
  eq([p.armed,p.done,p.phase,p.n],[true,true,'done',total]);
  eq([total,hold,p.black,p.rise],glide?[12,1,0,0]:[24,4,1,1]);
  assert(initial>=minimum && trail.length>=initial+total);
  intro(p);
  const views=glide?Array.from({length:n},(_,i)=>i):places;
  if (glide) eq([p.places,p.heavy],[[],[]]);
  else eq(places,plan(n,hold,p.heavy));
  const moves=[],eyes=[];
  let maxMetres=0,maxDegrees=0;
  for (const [idx,row] of trail.entries()) {
    assert(row.length===6 && row.every(Number.isFinite));
    const [at,dark,x,y,z,yaw]=row, j=idx-initial, walking=j>=0 && j<total;
    const k=Math.max(0,Math.min(total-1,j))%n;
    eq([at,dark],[walking?j:-1,walking&&!glide?[1,.5,0,0][k%hold]:0]);
    const v=probeView(cfg,views[Math.floor(k/hold)],n);
    // The XR matrix in THIS emulator matches the left eye. Never infer
    // the right eye, user motion or comfort from this pose.
    const err=Math.hypot(x-v.pos[0]+Math.cos(v.yaw)*ipd/2,y-v.pos[1],z-v.pos[2]-Math.sin(v.yaw)*ipd/2);
    const deg=angle(yaw,v.yaw*180/Math.PI);
    assert(err<.00009 && deg<.0006,'reported view is not the planned eye');
    maxMetres=Math.max(maxMetres,err); maxDegrees=Math.max(maxDegrees,deg);
    if (walking) eyes.push(row.slice(1));
    if (!idx) continue;
    const [,d0,x0,y0,z0,yaw0]=trail[idx-1], degrees=angle(yaw,yaw0);
    const metres=Math.hypot(x-x0,y-y0,z-z0);
    if (metres>.0005 || degrees>.01) {
      assert(walking && (glide || dark===1),'motion visible during a fixed-place visit');
      moves.push({at,degrees,metres,black:dark===1,seen:d0<1 && dark<1});
    }
  }
  eq(eyes.slice(n),eyes.slice(0,n),'laps followed different views');
  eq(moves.length,p.cuts);
  eq(moves.map(m=>m.at),Array.from({length:2*views.length-1},(_,i)=>(i+1)*hold));
  if (glide) assert(!p.text.includes('PLACES'));
  else assert(p.text.endsWith("\nPLACES  "+views.length+" a lap, 4 pictures from each, black for 1 at each change: the walk's pictures "+views.join(', ')));
  eq(p.lines,p.text.split('\n').map(clean).filter(Boolean));
  return {moves,views,maxMetres,maxDegrees,heldBefore:initial,after:trail.length-initial-total};
}

export function leftSamples(seen,p) {
  eq(seen.length,p.total); assert(!p.glide);
  const frames=p.trail.filter(row=>row[0]>=0);
  const dark=[],fading=[],lit=[];
  for (const [k,s] of seen.entries()) {
    assert(s.length===4 && s.every(Number.isFinite));
    const [after,fade,share,mean]=s;
    eq([after,fade],[k+1,frames[k][1]]);
    assert(share>=0 && share<=1 && mean>=0 && mean<=255);
    if (fade===1) { eq([share,mean],[0,0]); dark.push(k); }
    else if (fade===0) { assert(share>.02 && mean>0); lit.push(k); }
    else { assert(mean>0 && mean<seen[k+1][3]); fading.push(k); }
  }
  eq([dark.length,fading.length,lit.length],[6,6,12]);
  return {black:dark,fading,clear:lit.length,minClear:Math.min(...lit.map(k=>seen[k][2]))};
}

function matchMoves(observed,expected) {
  eq(observed.length,expected.length);
  for (const [k,m] of observed.entries()) {
    const want=expected[k];
    eq([m.at,m.black,m.seen],[want.at,want.black,want.seen]);
    eps(m.metres,want.metres); eps(m.degrees,want.degrees);
  }
}

function walk(visit,tier,commit,ipd) {
  const {flat,vr,probe:p}=visit;
  eq(visit.errors,[]);
  eq([flat.setting,vr.setting,p.loadedFor,p.glide],[tier,'quest',tier,false]);
  eq([p.flat.done,p.flat.setting,p.flat.programs],[true,tier,flat.programs]);
  const heavy=[...new Set([flat.second.atPicture,flat.second.callsAtPicture])];
  eq(p.heavy,heavy); eq(p.places,plan(12,4,heavy));
  const trip=route(p,ipd);
  eq([vr.drew,vr.programs[0],vr.text.includes('LOADING')],[[640,320],p.started,tier==='quest']);
  assert(p.text.startsWith(vr.text+'\nPLACES'));
  const l=vr.second,b=vr.budget;
  eq([b.eyes,b.basis,b.triangles,b.calls],[2,'counted',l.mostTriangles,l.mostCalls]);
  eq(flat.budget.basis,tier==='quest'?'estimated':'one view');
  const screen=timing(flat,12,commit),headset=timing(vr,12,commit);
  const where=i=>[i,p.places[Math.floor(i/p.hold)]];
  return {trip,screen,headset,entered:p.entered,programs:vr.programs,
    trianglesAt:where(l.atPicture),callsAt:where(l.callsAtPicture),budget:b};
}

export async function inspect(c) {
  const {result,runs:[r],pictures}=c.reports(3);
  eq([r.verdict,r.passed,r.failed,r.notJudged],['PASS',4,0,0]);
  const device=read(join(c.root,'node_modules/iwer/lib/device/XRDeviceBase.js'),'utf8');
  eq(sha(device),'aac61d81560ab879323248d29b59822787da3123f32783632d63ef356716ecef');
  const ipd=Number(device.match(/const DEFAULTS = \{\s*ipd:\s*([0-9.]+),/)[1]); eq(ipd,.063);
  const {quest:q,desktop:d,person,glide}=r.probe;
  const quest=walk(q,'quest',r.commit,ipd),desktop=walk(d,'desktop',r.commit,ipd);
  const left=leftSamples(q.seen,q.probe);
  matchMoves(q.moves,quest.trip.moves); assert(Number.isFinite(q.board.off) && q.board.off<15);
  eq(glide.errors,[]); eq(glide.probe.glide,true);
  const diagnostic=route(glide.probe,ipd);
  matchMoves(glide.moves,diagnostic.moves);
  const full=person.probe;
  eq(person.errors,[]); eq(person.words,intro(full));
  eq([full.armed,full.phase,full.n,full.done,full.glide,full.total],[true,'board',0,false,false,2*cfg.frames]);
  for (const key of ['hold','black','rise']) eq(full[key],XR.probe[key]);
  eq(pictures.map(v=>v.path.split('/').at(-1)),['eye-probe.png','eye-probe-start.png']);
  const boards=[];
  for (const p of pictures) {
    const b=read(join(c.root,p.path)); eq(sha(b),p.sha256);
    const im=sharp(b),{width,height,format}=await im.metadata();
    eq([width,height,format],[640,320,'jpeg']);
    const eyes=[];
    for (const left of [0,320]) {
      const data=await im.clone().extract({left,top:0,width:320,height:320}).removeAlpha().raw().toBuffer();
      assert(data.length===320*320*3 && data.some(v=>v>0)); eyes.push(sha(data));
    }
    assert.notEqual(eyes[0],eyes[1]); boards.push({...p,format,eyes});
  }
  return {identity:c.identity,result,scale:scale(r.pace),quest,desktop,left,diagnostic,boards,
    normal:{scheduled:full.total,completed:full.n},
    scope:'Part 3. Short emulator visits. Lap totals checked, not individual timestamps. Cut brightness in the left eye only. The normal test waited on its board.'};
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href)
  console.log(JSON.stringify(await inspect(candidate(process.argv[2])),null,2));
