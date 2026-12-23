// R626. From the seed-425 title, take cover under the trolley, use
// the tablet, leave, turn east and head for the Plant room breaker.
// node tools/lib/after-cover-live.mjs plan
// node tools/lib/after-cover-live.mjs record sneak out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz} from './listener-walk.mjs';
import {compile} from './between-build.mjs';
import {compose,recordPinned,readPinned} from './between-live.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {prefix,tape,start} from './after-cover-route.mjs';

export const game='eba1dbeda718f15ee782dd6705612d5aa6355940';
export const manifest='26be88b01e9b0c8a9be33d45c35907cfdb9a79d557fdaf835a8360e9a3e85431';
const eq=assert.deepStrictEqual,pin={game,manifest};
export async function build(){
  const b=await compile('.',game);
  eq([b.summary.files,b.summary.js,b.summary.manifest],
    [132,'01b14a56f0660e18d5f9be7acd777d66b8e9581c7a9dd9cf880ffe6923344d93',manifest]);
  return b;
}
const takes={
  glare:['run',0,0,'lamp',18886,'694de14e414ab89a21e575fd33eaa38b9974a59b31a5a9177a70abb96c82e5ce'],
  sprint:['run',16,0,'listener',20251,'b97cd57257871952ab66fe9a0420bd4354a757cabefe0eae302a91d9499e37c2'],
  sneak:['sneak',16,0,null,null,'d3f3f71efd1823b1e9296349720f5ac78df2028072e9b7fc9cd1c5c5cc987e40'],
  held:['run',16,5,null,null,'b6e6d3c9f457caafbc827ab11d5b35d29c2f9a63ec2dad663619af9d3209fbea']
};
export const visits=Object.keys(takes);
export function original(mode){
  assert(visits.includes(mode));
  const [pace,watch,wait,,,expected]=takes[mode];
  const p=tape(pace,{watch:hz*watch,wait:hz*wait});
  eq([p.commands,hash(p.rows.slice(0,361)),p.timeline[360].k],[expected,prefix,start]);
  return p;
}

export function schedule(mode){
  const p=original(mode),L=p.labels,[,,,who,contact]=takes[mode];
  // Never subdivide the common prefix at a new display step. The
  // original hidden transition and the player's own heading survive.
  const marks=[L.inside,16942,start,L.firstUp,L.firstUp+15,L.firstRead,L.firstAway,
    L.reachOut,L.takeOut,L.heldOut,L.backOut,L.takeOut+60,L.out,L.rise];
  if(mode==='glare')marks.push(18865,18878,18882,18884,18885,18886);
  else{
    marks.push(18960,L.watch,L.lane,L.after,L.turned-58,L.turned,L.settled);
    if(mode==='sprint')marks.push(L.click,20146,20176,20206,20236,20246,20250,20251);
    else{
      if(mode==='held')marks.push(L.delay,L.click);
      else marks.push(20250,20566);
      // Sample on the original scouting schedule. The installed
      // breaker on 'held' can pay later: also capture the end of lift.
      const fixed=mode==='held'?21151:22276;
      marks.push(L.corner1,L.corner2,L.corner4,L.corner7,L.corner8,L.corner9,L.atLever,
        L.reachLever,L.reachLever+1,L.takeLever,L.takeLever+100,fixed-1,fixed,
        L.lifted,L.letLever,L.doneLever,L.secondRead,L.secondAway);
    }
  }
  const draw=marks.filter(k=>contact===null||k<=contact);
  const cut=markPackets(p,[...new Set(draw)].sort((a,b)=>a-b));
  eq(cut.rows.slice(0,361),p.rows.slice(0,361));
  assert(!cut.timeline.some(q=>q.k===16921));
  const plan=compose(mode,{...cut,original:p.commands,contact},who);
  let code=plan.code;
  function extend(a,b){
    eq(code.split(a).length,2,a);code=code.replace(a,()=>a+b);
  }
  // Read-only observations via the same interfaces as the breaker
  // and tablet tests. These never become controller inputs.
  extend('direct:c.eP,guardNode:n.P.node,',`
    breaker:{job:n.jobs.find(j=>j.code==='J1'),fixing:n.P.fixing,exiting:n.P.exiting,dark:n.F.dark},
    alarms:n.jobs.map(j=>[j.code,j.brokeAt,j.fixedAt,j.prog]),`);
  extend('boardState:t.tablet,',`
    breaker:{panel:t.fix?.pieces?.J1,hand:t.fix?.hand,grips:a.player?G.things().grips.filter(q=>q.code==='J1'):[],
      dark:a.effects?.dark,clock:a.clock},faults:a.faults,`);
  extend('tabletState:screen.tablet,',`
    page:screen.tablet?{words:screen.tabletWords,tiles:screen.tabletTiles,face:screen.tabletFace,
      feed:screen.feed,onGlove:t.hands.tabletOnHand}:null,`);
  // An active CCTV surface need not be stationary through four redraws.
  // Keep the actual stereo image and its own GL read, without resampling
  // the feed, omitting an actor, or claiming any occlusion measurement.
  extend('async function photograph(r,label,shot,probe){',`
    if(r.tabletState){
      const a=shot.state;
      for(const v of [a,probe.state])check(v.step===r.clock&&v.counts.pictures===r.count&&
        v.phase===r.phase&&v.phase==='night'&&v.game.steps===r.game.steps&&
        v.game.phase===r.game.phase&&v.views===2&&v.words.prompt===r.prompt&&
        v.way.pulses===r.pulses,'live tablet drift '+label);
      shots.push({index:log.length-1,label,clock:r.clock,step:r.game.steps,
        display:{gl:probe.eyes,frame:r.count,identical:null,liveTablet:true},
        frames:[{mask:0,draws:r.draws,url:shot.url,gl:probe.eyes,frame:r.count,
          head:a.head,rig:a.rig,torch:a.torch,veil:a.veil,hide:a.hide,catch:a.catch,
          edge:a.way.drawn,words:a.words.promptLines}]});
      return;
    }`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye|handsOut|feedAgain)\(/.test(code));
  new Function('return '+code);
  return {...plan,code};
}
export function load(dir,mode){
  return readPinned(dir,schedule(mode),pin);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,key,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='plan'){
    assert(!key&&!dir);
    for(const k of visits){
      const p=schedule(k);
      console.log(k,p.rows.length,p.commands,sha(p.code),p.payload.marks.length,p.who,p.after.length);
    }
  }else{
    eq(op,'record');assert(dir);
    await recordPinned(dir,schedule(key),await build(),pin);
    load(dir,key);
  }
}
