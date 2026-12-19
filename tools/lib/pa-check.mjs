// R454: independent reader of the live J9 route. This test deliberately
// distinguishes the signal from the two temporary XR controls.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {museum} from './shelter-route.mjs';
import {visits,run} from './fault-route.mjs';
import {digest,sha} from './locker-night.mjs';
import {replies,timeline,samePose} from './mist-check.mjs';
import {decode} from './mist-save.mjs';
import {gl} from './xr-edge-pair.mjs';
import {relayed,swung,mounted} from './comfort-release.mjs';
import {reference,controller,rules} from './plug-check.mjs';
import {arcShots} from './arc-path.mjs';
import {courtSHA,oak,wall,plaster,verifyWood,support} from './pa-wood.mjs';

const eq=assert.deepEqual;
export const modes=['quest','desktop','left','right'];
export const mount={code:'J9',tell:[.421,1.83,36.742],face:[1,0]};
export const onWall={code:'J9',tell:[.15,1.315,36.37],face:[1,0]};
export async function plan(dir,release){
  const m=await museum(dir,release),{site}=m.pkg;
  m.xr=(await site.load('src/xr/numbers.js')).XR;
  const {commands,row,trace}=run(m,visits.find(t=>t.code==='J9'));
  eq(digest(row),'69e727c774c0fb76fcda9797440c88c8a38d8df535ceca427ed01005f839c6b5');
  eq(digest(commands),row.stats.commands);eq(digest(trace),row.trace);
  const rooms=JSON.parse(site.read('data/rooms.json')),room=rooms.sculpture;
  const expected=release===mounted?onWall:mount;
  eq(room.own_things,release===relayed?undefined:[expected]);
  const {ownThings}=await site.load('src/game/own.js');
  const all=Object.keys(rooms),{map,rules}=m.data;
  const load=ids=>ownThings(rooms,ids,map,rules.stage.switchAt);
  const live=load(all),waiting=load(all.filter(k=>k!=='sculpture'));
  eq(live.refused,[]);eq(waiting.refused,[]);
  eq(live.by.has('J9'),release!==relayed);assert(!waiting.by.has('J9'));
  eq(waiting.waiting.some(t=>t.room==='sculpture'&&t.code==='J9'),release!==relayed);
  if(release!==relayed){
    const j=live.by.get('J9');
    eq([j.tell,j.face],[expected.tell,expected.face]);assert(!j.move);
  }
  eq(JSON.parse(site.read('config/showcase.json')).look.bake.level,3);
  return {m,release,row,trace,commands,rooms,wood:oak(m.pkg,room),wall:wall(m.pkg,room)};
}

const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
function hands(a){
  const {history:h,entry,rest,travel,view}=a;
  eq([entry.from,entry.to,h.moves,h.keys],[2664,2684,2664,[]]);
  // [target, pictures, uses, new grabs, off path, dark]. In particular
  // the controller really changes parts, rather than simply waiting.
  eq(travel,[[.5,3,3,[],0,0],[1,10,10,[],0,0],
    [1.5,7,7,[{part:1,kind:'slide',t:47.25,worked:1}],0,0],[2,10,9,[],0,0]]);
  const held=[0,1].map(i=>h.hand.filter(s=>s.held[i]));
  assert(held[0].length&&held[1].length&&held[0].at(-1).k<held[1][0].k);
  for(const [i,s] of h.hand.entries()){
    eq(s.k,2714+3*(i+1));assert(s.grip&&s.grip.every(Number.isFinite));
    eq([s.kinds,s.hand,s.light,s.real,s.adopted,s.drawn,s.shown],
      [['leaf','slide'],view,view==='left'?'right':'left',false,false,true,[]]);
    if(i){
      const b=h.hand[i-1];
      assert(s.worked>=b.worked&&s.worked<=b.worked+.25);
    }
  }
  eq(rest.start,h.hand[2]);eq(rest.end,h.hand[27]);eq(rest.count,25);
  const still=h.hand.slice(1,28);
  for(const s of still)eq(s.grip,rest.start.grip,'stationary test moved');
  const closures=still.filter((s,i)=>i&&s.grab&&!still[i-1].grab);
  eq(closures.map(s=>s.k),[2723,2756,2786]);
  const gains=still.filter((s,i)=>i&&s.worked>still[i-1].worked);
  // Reproduce the outstanding initial-squeeze defect. A test of a
  // future motion repair MUST change this expectation, not bless it.
  eq(gains.map(s=>[s.k,s.worked]),[[2732,.25]]);
  assert(still.filter(s=>s.k>=2741).every(s=>!s.use&&s.worked===.25));
  eq([rest.start.worked,rest.end.worked,rest.end.travel],[0,.25,[.25,0]]);
  const range=held.map(r=>Math.max(...r.map(s=>distance(r[0].grip,s.grip))));
  assert(range.every(x=>x>0));
  return {updates:h.hand.length,held:held.map(x=>x.length),range,still:still.length,
    grip:rest.start.grip,closures:closures.map(s=>s.k),early:gains[0].k,
    firstCredit:gains[0].worked,retakeCredit:rest.end.worked-closures[1].worked,real:false};
}

// A later comparison has the repaired hand reader on BOTH sides.
// Test all 37 grips and every quarter-second update, even on steps on
// which we took no picture. Keep the legacy first-squeeze check above.
function swingHands(a,plan){
  eq([a.hand,a.test,a.rest,a.travel],[a.view,'arc',undefined,undefined]);
  const ref=reference(plan,'arc');
  eq(ref.before,false);
  const {observed,stats}=controller(a,ref,{sampleBlink:true});
  const work=rules(a,ref);
  for(const [action,tag] of Object.entries(arcShots)){
    const {n,xyz,asked,lightAt,body,fixed,tag:name,...xr}=observed[action];
    const {state:s}=a.frames.find(f=>f.tag===tag);
    eq(s.xr,xr,tag+' controller');
    const prompt=plan.row.prompt.replace('E, held: ','').replace('2.0 s',(2-s.job.worked).toFixed(1)+' s');
    eq(s.message,s.job.fixedAt>=0?'':prompt,tag);
    eq([s.k,s.job.worked,s.job.fixedAt],[xr.k,xr.worked,fixed]);
  }
  return {...stats,...work};
}

export async function visit(dir,plan,view,wide=false,trialWood=null){
  const bytes=read(join(dir,'session.json.gz')),a=JSON.parse(gunzipSync(bytes,{maxOutputLength:8e6}));
  const {history:h,frames,size,release}=a,{row}=plan,stereo=['left','right'].includes(view),old=plan.release===relayed;
  // A local model substitution is never a release capture. The caller
  // must independently rebuild and supply the altered triangle sample.
  eq(!!a.hatch,!!trialWood,'wrong PA visit type');
  if(trialWood)eq(release,mounted);
  if(wide)eq([view,release],['quest',mounted]);
  const width=stereo||wide?1280:640,height=stereo?640:wide?720:360;
  eq(size,{width,height});eq(a.row,row);eq(a.commands,row.stats.commands);
  eq([a.view,release,a.served,a.errors,a.title],[view,plan.release,plan.release.js,[],[true,'statue',true,0]]);
  eq(a.query,{mode:'live',tier:stereo?'quest':view,seed:54,sound:0,...(view==='right'?{xrlight:'left'}:{})});
  eq(a.device,stereo?sha(read('node_modules/iwer/build/iwer.min.js')):null);
  assert(a.card&&a.version);replies(a.requests,plan);
  eq(a.requests.filter(x=>x.key==='rooms/sculpture.glb').map(x=>x.hash),[courtSHA]);
  const {shots}=row;
  const tags=['red','dim','ready',...(stereo?['take']:[]),'swing','half','pull','fixed','green',...(stereo?[]:['clear','end'])];
  eq(frames.map(f=>f.tag),tags);
  const arc=stereo&&[swung,mounted].includes(plan.release),fixedSeat=plan.release===mounted;
  const hand=arc?swingHands(a,plan):stereo?hands(a):null;
  if(!stereo){
    eq(h.moves,shots.ready);
    eq(h.keys,[['keydown','KeyE',true,shots.ready],['keyup','KeyE',true,shots.fixed],
      ...[shots.green,shots.clear].flatMap(k=>[['keydown','Tab',true,k],['keyup','Tab',true,k]])]);
    eq([h.hand,h.poses],[[],[]]);
  }
  eq(h.steps.length,Math.ceil(frames.at(-1).state.k/plan.m.period));
  const common=stereo?Math.ceil(shots.ready/plan.m.period):h.steps.length;
  const units=timeline(h.steps.slice(0,common),plan.trace);
  const wood=verifyWood(a,trialWood??plan.wood);
  const keys=Object.keys(a.files),cache=new Map(),pixels={},rows={};
  eq(readdirSync(dir).sort(),['session.json.gz',...keys.map(k=>a.files[k].path)].sort());
  for(const id of keys)await decode(dir,a.files,id,cache);
  let frame=0;
  const first=frames[0].state;
  samePose(first.pose,[.95,36.85,1.63321513679,-.08710860577,1.62]);
  const ready=['red','dim','ready'];
  for(const f of frames){
    const {tag,state:s,raw}=f,p=cache.get(raw),q=s.piece;
    assert(p&&/^[0-9a-f]{64}$/.test(f.png));
    eq([f.width,f.height,a.files[raw].width,a.files[raw].height],[width,height,width,height]);
    const rule=Math.ceil(s.k/plan.m.period),beat=h.steps[rule-1];
    eq([s.t,s.rule,s.lit,s.fx,[s.job]],[beat[1],rule,beat[9],beat[7],beat[6]],tag);
    eq([s.room,s.tablet,s.torch,s.beam[0],s.views.length],['sculpture',tag==='clear',true,true,stereo?2:1]);
    eq([s.job.code,s.job.brokeAt,s.job.secs],['J9',29,2]);
    const done=s.job.fixedAt>=0;
    eq(q.colour,done?'#30d060':(s.t*2%1<.5?'#ff2a1a':'#400000'));
    eq(done,['fixed','green','clear','end'].includes(tag));eq(s.fx.pa,!done);
    if(done)eq([s.job.worked,s.message],[2,'']);
    if(tag in shots&&(!stereo||ready.includes(tag)))eq(s.k,shots[tag]);
    if(ready.includes(tag)){
      eq(s.job.worked,0);
      eq(s.message,stereo?row.prompt.replace('E, held: ',''):row.prompt);
    }
    if(!stereo){
      eq(s.print.length,done?0:1);
      if(tag==='clear'){
        eq(s.panel,[true,true,true,true,false,true]);
        eq([s.words.sheet,s.words.jobs,s.words.camera],['Nothing broken right now.',[],1]);
      }else eq(s.panel.slice(0,2),[false,false]);
      if(done)eq(s.job.fixedAt,47);
    }
    if(view!=='desktop')assert(s.calls<195);
    eq([q.grips,q.actual,q.glow,q.lamp],[[],[null,null,null],1,[null,[0,-50,0],0,null]]);
    eq(q.marks,[{index:q.index,matrix:q.matrix,glow:q.glow}]);
    eq(q.marks,first.piece.marks);
    samePose(q.matrix,old?[.36,0,0,0,0,.1,0,0,0,0,.36,0,.15,1.37,36.9,1]:
      fixedSeat?[0,0,-.12,0,0,.05,0,0,.012,0,0,0,.156,1.315,36.37,1]:
      [0,0,-.12,0,0,.05,0,0,.012,0,0,0,.427,1.83,36.742,1]);
    if(stereo){
      eq(f.gl,[gl(p,height,0),gl(p,height,1)]);
      eq([f.eyes.step,f.eyes.views,f.eyes.beam,s.xr.k],[s.k,2,true,s.k]);
      if(arc)eq([f.eyes.head,f.eyes.settings],[a.entry.pose,s.xr.light]);
      assert(f.eyes.frame>frame&&f.eyes.head.eyesApart>0);frame=f.eyes.frame;
      assert(f.gl.every(v=>v.lit>0&&v.mean>0));
      assert.notDeepEqual(s.views[0].world,s.views[1].world);
      eq([s.xr.real,s.xr.adopted,s.xr.shown,s.xr.worked,s.xr.hand],[false,false,[],s.job.worked,view]);
      if(tag==='green')eq(s.xr.travel,[1,1]);
    }else eq([f.gl,f.eyes,s.xr],[undefined,undefined,null]);
    eq(s.views,first.views,'view moved: '+tag);eq(s.pose,first.pose,'guard moved: '+tag);
    rows[tag]=f;pixels[tag]=p;
  }
  const seat=fixedSeat&&!trialWood?plaster(h,first.piece.matrix,plan.wall,plan.wood):undefined;
  if(!fixedSeat)eq(h.wall,undefined);
  const backing=old?null:seat?.backing??support(first.piece.matrix,(trialWood?plan.wall:plan.wood).triangles);
  const metadata={dir,view,game:release.game,session:sha(bytes),size,rules:h.steps.length,
    common,trace:digest(h.steps),units,requests:a.requests.length,draws:frames.length,files:keys.length,
    images:Object.fromEntries(frames.map(f=>[f.tag,f.raw])),card:a.card,version:a.version,hand,wood,backing,seat};
  return {a,rows,pixels,metadata};
}
