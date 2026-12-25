// R700. DIORAMA=out/work/diorama532 node tools/lib/parting-eyes.mjs [near|passed|clear ...]
// Compare the player frames, never a simulation distance in place of a
// picture. The extra layers are redraws with the same eyes AFTER the live
// draw. In particular, "unveiled" is not footage the player received.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {sample} from './diorama-eyes.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {contrast} from './xr-booth-meter.mjs';
import {difference} from './awning-eyes.mjs';
import {order,contacts,stop} from './parting-route.mjs';
import {program,read} from './parting-run.mjs';

const eq=assert.deepStrictEqual,n=640,fade=XR.dark.cut*hz;
eq(fade,18);
const round=x=>+x.toFixed(6);
// Count substitutions at the same coordinates. Comparing two totals
// alone can miss a covered pixel and a newly exposed pixel elsewhere.
function layers(b,e,layer){
  const [on,off,blank,both]=[b.live,b['no'+layer],b.bare,b['bare'+layer]];
  eq(!!blank,!!both);
  const shown=difference(on,off,e);
  if(!blank)return {shown};
  const alone=difference(blank,both,e);
  let lost=0,added=0,repainted=0;
  const diff=(a,c,j)=>a[j]!==c[j]||a[j+1]!==c[j+1]||a[j+2]!==c[j+2];
  for(let y=0;y<n;y++)for(let j=3*n*(2*y+e),end=j+3*n;j<end;j+=3){
    const now=diff(on,off,j),then=diff(blank,both,j);
    if(then&&!now)lost++;
    if(now&&!then)added++;
    if(now&&then&&(diff(on,blank,j)||diff(off,both,j)))repainted++;
  }
  eq(alone.pixels-lost+added,shown.pixels);
  return {shown,alone,lost,added,repainted};
}
function observe(p,o,release){
  // sample() projects the head ellipsoid through each actual lens,
  // checks the runs against headIn(), compares all pixels to removing
  // just the Statue and matches live, held and restored byte for byte.
  const {s,r,b}=o,k=s.step,a=s.age??0;
  const q=sample(p,o),grip=p.hands.includes(k),dark=r.veil.dark>.001&&!q.black;
  // Ages continue after the catch even though the rule and game clocks
  // have stopped. Do not attribute the intentional final black to H19.
  const released=release&&p.mode==='near'&&k===contacts.near;
  const expectedCut=released||k<p.opts.exit?0:k<p.opts.free?1:Math.max(0,1-(k-p.opts.free+1+a)/fade);
  eq([q.cut,q.dark,r.fit.body.dark],[round(expectedCut),q.black?1:round(expectedCut),0],
    p.mode+' '+k+'+'+a+' exit fade');
  eq([s.frames[0].mode,s.frames[0].copy,s.frames.at(-1).mode],['live',null,'again']);
  eq([!!b.noInner,!!b.noGloves,!!b.unveiled,!!b.unveiledPursuer],[grip,grip,dark,dark]);
  eq([r.game.tablet,r.game.torch,s.draw.drawn],[false,false,false]);
  const noFade=dark?contrast(b.unveiled,b.unveiledPursuer,n):null;
  const eyes=q.eyes.map(({seen,mean,state,bare,grid},e)=>{
    const lens=s.draw.eyes[e].view,head=s.drawnPose.head;
    const z=round(-[0,1,2].reduce((v,i)=>v+lens[i+8]*(head[i+12]-lens[i+12]),0));
    const hand=grip?{handle:layers(b,e,'Inner'),gloves:layers(b,e,'Gloves')}:null;
    // Only covers the last screen-space dark mesh. Does not switch on
    // any light, remove scenery or turn the headset toward the hunter.
    let test=null;
    if(dark){
      const alt=compareEye(b.unveiled,b.unveiledPursuer,n,e,s.head[e]);
      eq(alt.projected,seen.projected);
      const unobscured=s.frames.find(f=>f.mode==='unveiled').gl[e];
      test={mean:round(unobscured.mean),changed:alt.changed,strong:alt.strong,headStrong:alt.headStrong,grid:noFade[e],
        different:difference(b.live,b.unveiled,e).pixels};
      // A mean is not evidence that the hunter was visible. Verify the
      // veil attenuates these same eyes, then test Statue pixels apart.
      assert(test.mean>0&&test.different>0&&mean<test.mean);
      assert(Math.abs(mean-(1-r.veil.dark)*test.mean)<1,'attenuation '+k+' eye '+e);
    }
    return {state,z,mean,seen,grid,bare,hand,test};
  });
  const guard=[r.game.x,r.game.z],feet=q.heading.feet;
  const gap=round(Math.hypot(guard[0]-feet[0],guard[1]-feet[2]));
  const beam=r.torch.on;
  // The switch stayed off. After contact it is the lunge's own
  // flickering light that the renderer aims at the Statue's head.
  eq(beam,r.caught?.beam??r.game.torch,p.mode+' actual beam '+k+'+'+a);
  const {t,phase,cover,mode,black,cut,prompt,live,lens,view}=q;
  return {k,a,t,phase,cover,mode,black,cut,dark:round(r.veil.dark),bodyDark:r.fit.body.dark,
    prompt,beam,live,lens,view,guard:guard.map(round),feet,gap,eyes};
}
export function measure(mode,{v,observations,store,visit},log=false,release=false){
  const p=program(mode);
  assert.equal(typeof release,'boolean');
  eq([v.mode,v.commands,v.program,v.eye,store.records[mode],v.first.night,v.first.seed],
    [mode,p.commands,p.program,n,visit,1,9]);
  eq(observations.map(o=>o.s.step),p.marks);
  const shots=observations.map(o=>observe(p,o,release));
  eq(shots.filter(q=>q.phase==='caught').map(q=>[q.k,q.a,q.black]),
    p.caught?[0,...p.ages].map(a=>[contacts[mode],a,a===85]):[]);
  if(p.caught)eq(shots.filter(q=>q.phase==='caught').map(q=>[q.a,q.beam]),
    [[0,true],[1,true],[6,true],[12,false],[22,false],[42,true],[84,true],[85,true]],
    mode+' sampled Statue flicker');
  eq(shots.filter(q=>q.eyes[0].hand).map(q=>q.k),p.hands);
  eq(shots.filter(q=>q.a===0).map(q=>q.k),[...new Set(p.marks)]);
  const at=k=>shots.find(q=>q.k===k);
  for(const k of p.hands)eq([at(k).cover,at(k).phase,at(k).dark],['hidden','night',0]);
  eq([at(p.opts.exit).cover,at(p.opts.free-1).cover,at(p.opts.free).cover],
    ['exiting','exiting','free']);
  if(mode==='near'){
    const hit=at(p.opts.free);
    eq([hit.phase,hit.a,hit.dark],['caught',0,release?0:round(17/18)]);
    for(const e of hit.eyes){
      assert(e.mean>0&&e.seen.changed>0);
      if(release)eq([e.test,e.seen.strong>0],[null,true]);
      else assert(e.test.strong>e.seen.strong,'no Statue loss under first-contact fade');
    }
  }
  const trace=shots.map(({k,a,t,cover,dark,beam,gap,eyes})=>
    [k,a,t,cover,dark,beam,gap,...eyes.map(({seen:s,grid:g,bare,test,hand,z})=>
      [s.changed,s.strong,s.projected,s.headStrong,g.changed,bare?.gained,test?.strong,
        hand?.handle.shown.pixels,hand?.gloves.shown.pixels,z])]);
  const summary={mode,visit,archive:hash(store),count:shots.length,layers:v.shots.reduce((n,o)=>n+o.frames.length,0),
    digest:hash(shots),first:at(stop).live,exit:at(p.opts.free).live,last:shots.at(-1).live};
  if(log){
    for(const row of trace)console.log('Stereo',mode,JSON.stringify(row));
    for(const q of shots)console.log('Focus',mode,JSON.stringify(q));
    console.log('Eyes',JSON.stringify(summary));
  }
  return {summary,shots};
}

// Only pair like times or poses. From contact onward the Statue's
// lunge can turn the view; a held controller is not a fixed lens.
export function match(groups){
  const at=(m,k)=>groups[m].shots.find(q=>q.k===k&&q.a===0);
  const frames=[];
  function compare(a,b,ka,kb,pixels){
    const l=at(a,ka),r=at(b,kb);assert(l&&r);
    eq([l.lens,l.view,l.guard,l.prompt,l.cover,l.dark],[r.lens,r.view,r.guard,r.prompt,r.cover,r.dark]);
    if(pixels)eq([l.live,l.feet,l.t],[r.live,r.feet,r.t]);
    frames.push([a,b,ka,kb,l.lens,pixels]);
  }
  const p=Object.fromEntries(order.map(m=>[m,program(m)]));
  for(const m of ['passed','clear']){
    compare('near',m,stop,stop,true);
    compare('near',m,631*hz+1,631*hz+1,true);
    for(const key of ['closeToGrip','grip0','grip75','grip149','grip151','releaseGrip','tryExit','dropGlove','insideEnd'])
      compare('near',m,p.near.labels[key],p[m].labels[key],false);
  }
  for(const k of p.passed.watch.slice(0,-1))compare('passed','clear',k,k,true);
  const free=p.passed.opts.free;
  for(const k of p.passed.marks.filter(k=>k>=free&&k<p.passed.last))
    compare('passed','clear',k,k+p.clear.opts.free-free,false);
  return {matched:frames.length,identical:frames.filter(a=>a.at(-1)).length,trace:hash(frames)};
}
export async function inspect(modes=order,log=false){
  const groups={};
  for(const m of modes)groups[m]=measure(m,await read(m),log);
  if(order.every(k=>groups[k])){
    const paired=match(groups);
    if(log)console.log('Paired',JSON.stringify(paired),hash(groups));
  }
  return groups;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const modes=process.argv.slice(2);
  await inspect(modes.length?modes:order,true);
}
