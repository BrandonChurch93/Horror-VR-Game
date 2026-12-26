// R715. Keep the first recording's independent checks and its exact
// answer. Check the second against the same controllers and rule clock.
// node tools/lib/quay-check.mjs [out/work/QUAY]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,hz,rules} from './listener-walk.mjs';
import {candidate,current} from './quay-build.mjs';
import {pair} from './quay-run.mjs';
import {check as baseline} from './amber-check.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {engine} from './dock-throw-replay.mjs';
import {loadingBay} from './trolley-pass-play.mjs';
import {observe} from './valve-glance-check.mjs';
import {matchPlay} from './lattice-check.mjs';
import {order} from './amber-route.mjs';
import {ages,schedule} from './amber-live.mjs';
import {scope} from './quay-scope.mjs';

const eq=assert.deepStrictEqual;
const near=(a,b,id)=>assert(Math.abs(a-b)<1e-10,id+': '+a+' vs '+b);
const oldCheck='b03427eff9dd753467edc6680dc52eb15064357219d1a9975ff4630db8a567cb';
const select=(r,fields)=>Object.fromEntries(fields.map(k=>[k,r[k]]));
const fixed=['i','controls','nightSteps','phase','t','rule','player','actors','caught','result','reports','source',
  'seen','present','views','tier','light','game','intent','asked','wish','cur','edge','pulses','last','panel',
  'bar','inner','tablet','hide','prompt','lines','board','inside','title'];
const unaltered=(mode,k)=>mode==='dark'||k<3466;

function compare({v:stock,observations:originals},{v,observations},p,verified,ref,build,shape){
  const mode=p.mode,stats=observe(v,p,build.summary),received=network(v,build);
  eq([v.card,v.iwer,v.program,v.commands,v.before,v.first,v.query,v.beats,v.final],
     [stock.card,stock.iwer,stock.program,stock.commands,stock.before,stock.first,stock.query,stock.beats,stock.final],mode);
  assert(v.card.includes('SwiftShader'));
  eq([stats.packets,stats.steps,stats.shots,stats.frames,stats.end,received],
     [verified.packets,verified.steps,verified.shots,verified.frames,verified.end,verified.received]);
  const match=matchPlay(v,p,ref,t=>t>=rules.wakes[0]+rules.wakeWait?['lamp']:[]);
  for(const k of ['orders','motions','clipped','errors'])eq(match[k],verified[k],k);
  eq([ref.summary.body,ref.summary.rules,ref.summary.changes,ref.summary.calls],
     [verified.body,verified.rules,verified.changes,verified.callbacks]);
  eq(v.log.length,stock.log.length);
  const rise=rules.hand.crouch-.3;
  const heights=[],poses=[],titleChanges=[];
  let samePackets=0;
  for(const [i,r] of v.log.entries()){
    const a=stock.log[i],id=mode+' packet '+i;
    eq(select(r,fixed),select(a,fixed),id);
    eq(r.clock-stats.start,a.clock-verified.start,id);
    eq(r.count-v.log[0].count,a.count-stock.log[0].count,id);
    if(unaltered(mode,r.game.steps)){
      // Check the entire packet, not just the fitted body. First title
      // draw only: hands.load() can finish before the fallback is drawn.
      // Verify that model against the installed second title packet and
      // the recorded draw counts. No night packet gets this exception.
      const expected={...a,clock:r.clock,count:r.count};
      if(r.gloves!==a.gloves){
        const next=stock.log[1];
        eq([i,r.phase,r.game.steps,a.gloves,r.gloves,next.phase,next.gloves],
           [0,'title',0,'blocks','gloves','title','gloves'],id);
        eq(a.draws,{omit:false,canvas:64,other:9,skipped:0,error:0},id);
        expected.gloves=next.gloves;expected.drawn=next.drawn;
        expected.draws={...a.draws,canvas:62};
        expected.fit={...a.fit,curls:next.fit.curls,lowest:next.fit.lowest};
        titleChanges.push([i,a.gloves,r.gloves]);
      }else samePackets++;
      eq(r,expected,id);continue;
    }
    const k=r.catch.steps;
    eq([r.phase,r.game.phase,r.game.hidden,r.result.caughtBy,r.t,r.hide.on,r.catch.who],
       ['caught','entering',1,'lamp',57.75,false,1],id);
    eq([r.veil.cut,r.veil.dark,r.fit.body.dark,r.fit.body.hideEye,r.fit.body.lift,r.fit.body.eye],
      [0,Number(r.caught.black),0,null,0,rules.hand.crouch],id);
    eq({...r.head,y:a.head.y},a.head,id);
    near(r.head.y-a.head.y,rise,id);
    eq(r.head.y,v.log[v.interruption.i-1].head.y);
    for(const field of ['lean','look','turned','hx','hz','standing','pace','following','followed'])
      eq(r.fit.body[field],a.fit.body[field],id+' '+field);
    eq([r.catch.aim?.yaw,r.catch.aim?.pitch],[a.catch.aim?.yaw,a.catch.aim?.pitch]);
    if(!r.caught.black){
      if(shape)shape.packet(k,r,a);
      else for(const j of [0,1,2])near(r.catch.head[j]-a.catch.head[j],j===1?rise:0,id);
    }
    heights.push([k,r.head.y,a.head.y,r.veil.dark,a.veil.dark]);
  }
  eq(heights.map(a=>a[0]),p.caught?[0,...ages]:[]);
  let unchanged=0,layers=0,kept=0;
  eq(observations.length,originals.length);
  for(const [index,{s,b,r}] of observations.entries()){
    const {s:a,b:was}=originals[index],id=[mode,s.step,s.age??0].join(':');
    eq([s.step,s.age,s.index,Object.keys(b)],[a.step,a.age,a.index,Object.keys(was)]);
    const same=unaltered(mode,s.step);
    if(same){
      eq([s.draw.eyes,s.source,s.head],[a.draw.eyes,a.source,a.head],id);unchanged++;
    }else{
      if(!r.caught.black&&shape)shape.shot(s.age??0,s,a);
      else if(!r.caught.black){
        // Same actor geometry relative to each lens, not necessarily
        // the same visible pixels: the fixed van did not move.
        eq(s.head,a.head,id);
        for(const key of ['root','bulb','light'])for(const j of [0,1,2])
          near(s.source[key][j]-a.source[key][j],j===1?rise:0,id+' '+key);
      }
      for(const [j,eye] of s.draw.eyes.entries()){
        const old=a.draw.eyes[j];
        eq([eye.proj,eye.vp],[old.proj,old.vp]);
        eye.view.forEach((x,i)=>near(x-old.view[i],i===13?rise:0,id+' view '+i));
      }
    }
    for(const key of Object.keys(b)){
      const identical=b[key].equals(was[key]);layers++;
      if(same||r.caught?.black){assert(identical,id+' '+key);kept++;}
    }
    if(!same){
      const black=r.caught.black;
      eq(black,(s.age??0)===ages.at(-1));
      eq(b.live.equals(was.live),black);
      if(black)eq(b.live.some(x=>x!==0),false);
    }
    poses.push([s.step,s.age??0,s.frames[0].rgb===a.frames[0].rgb]);
  }
  eq([samePackets+titleChanges.length,unchanged,kept,layers],mode==='dark'?[138,25,166,166]:[117,16,100,140]);
  return {...stats,received,events:verified.events,ruleTrace:hash(v.beats),rules:ref.summary.rules,
    orders:match.orders,samePackets,titleChanges,unchanged,kept,layers,heights,poses};
}

export async function check(data,verbose=false){
  return replay(data,verbose,{candidate,current,scope,shape:null});
}
// Share the controller, event, lens, unchanged-pixel and black-cut
// assertions. A non-rigid actor has its own verified shape at each age.
export async function replay({before,after},verbose,{candidate,current,scope,shape}){
  const control=await baseline(before);
  eq(hash(control),oldCheck);
  const unit=scope(),trial=await candidate(),{api}=await engine(),nights={};
  try{
    eq(trial.summary,current);
    for(const m of order){
      const p=schedule(m);
      nights[m]=compare(before.result[m],after.result[m],p,control.nights[m],loadingBay(api,p),trial,shape);
      if(verbose)console.log('Night',JSON.stringify(nights[m]));
    }
    return {oldCheck,store:after.store,unit,nights};
  }finally{trial.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const r=await check(await pair(process.argv[2]),true);
  console.log('Scope',hash(r.unit),JSON.stringify(r.unit));
  console.log('Verified Quay',hash(r));
}
