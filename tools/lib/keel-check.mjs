// R775. One cold game process per version and handedness. Within each,
// return to the title, check the next night, then make a new game for
// each different input tape. Do not run these tests in parallel.
// node tools/lib/keel-check.mjs left|right|both [escape dark late back]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {hash,hz,per} from './listener-walk.mjs';
import {begin,stop} from './shackle-contact.mjs';
import {clean,stock,revision} from './keel-drop.mjs';
import {open,playOne,routes} from './keel-room.mjs';
const eq=assert.deepStrictEqual;
const kinds=['installed','supported'],hands=['left','right'];
const fresh='a04c99f6613d67bc8dc2f13efbaffcd1bd062e6782f3cbf004598b453b89ffc8';
const control=['2d69c06267feabb5bc83a06890568416bd21ee93587e0e35f009f05ba67345ae',
  '55658ac70691138770399e35e27a1fb209b391f69355d6bcaca37f46e3255889'];
const flat=['c2a9a9bcdc84d9f54372a47f83dbd066124476ea2fc3544fd810c38a1cf6372f',
  'fec00e68b85efd737ac146cde473edc8c61eadc28471903ec52f2c5627ac572a'];
const floor='300e06cf4075822b2163f9d97fd8d78aac9c8f07b5f832c32fb4195ff86f49f0';
const day='da72f79b08b3ba24163300febcf7465bfc3a2a6235de0addf62e43ad84d0d175';

export function pair(a,b,hand,key){
  const win=key==='escape',lost=key==='dark',caught=!win&&!lost;
  const {detail:x,fixed}=a,{detail:y}=b;
  eq([a.which,b.which,a.js,b.js],[...kinds,stock,revision]);
  eq([fixed.hand,fixed.key,fixed.next,fixed.floor],[hand,key,fresh,floor]);
  eq(fixed,b.fixed,'something outside the ten instances changed on '+hand+' '+key);
  eq([fixed.reset,fixed.phases.title,fixed.phases.dawn??0,fixed.phases.caught??0],
    [2,4,caught?0:215,caught?180:0]);
  eq(fixed.count,Object.values(fixed.phases).reduce((a,b)=>a+b,0));
  eq(fixed.rules,Math.ceil(fixed.steps/per));
  eq([x.tested,x.reset,x.changes,x.phases,x.timing],[y.tested,y.reset,y.changes,y.phases,y.timing]);
  eq([x.first,y.first,x.rest,y.rest],[control[0],flat[0],win?control[1]:null,win?flat[1]:null]);
  assert(x.checks!==y.checks&&x.floor===y.floor);
  eq(x.wall,win?[-55.3817,'328:west pane',18]:[-45,'336:slab',18]);
  eq(x.pair,[win?-15.0027:-15,'331:336',1]);
  for(const gap of [y.pair,y.wall])assert(gap[0]>.24&&gap[2]===0);
  eq([x.firstBelow,y.firstBelow,x.changes],[win?141:null,null,win?stop-begin:0]);
  if(win){
    eq(x.timing,day);
    eq(x.land,[180,-100.3596,-100.3596,-48.0196,0,6,0]);
    eq(y.air,[146,11.5463,11.5463,18.0037,0,0,0]);
    eq(y.land,[180,0,0,0,10,0,4]);
    eq(y.tested,92);
  }else if(lost){
    assert(x.land[1]>0&&y.land[1]>0);
    eq([x.land[4],y.land[4]],[0,0]);
    assert(y.timing!==day);
  }else{
    eq([x.tested,x.timing,a.heights],[3,hash([]),hash([])]);
    assert(!x.land&&!y.land);
  }
  // On a catch there should be no dawn table in the frame log. On
  // either dawn, that table records different link heights, even if
  // it records NO movement on the loss.
  eq([a.heights===b.heights,a.full===b.full],[caught,caught]);
  return {hand,key,fixed,control:x,trial:y,records:[hash(a),hash(b)]};
}
export function compare(rows){
  assert(rows.length&&rows.length<=hands.length*routes.length);
  const seen=new Set(),byRoute=new Map(),totals={nights:0,steps:0,beats:0,views:0,frames:0,
    measurements:0,changed:0,wins:0,locked:0,caught:0};
  for(const r of rows){
    const {hand,key,fixed:f,control:x,trial:y}=r;
    assert(hands.includes(hand)&&routes.includes(key)&&!seen.has(hand+key));seen.add(hand+key);
    const prev=byRoute.get(key);
    if(prev){
      assert(hand!==prev.hand);
      eq([x,y],[prev.control,prev.trial]);
      for(const k of ['count','phases','timing','steps','rules','beats','events','report','next'])
        eq(f[k],prev.fixed[k],k+' for '+key);
      assert(f.pad!==prev.fixed.pad);
    }
    byRoute.set(key,r);
    totals.nights+=2;totals.steps+=2*f.steps;totals.beats+=2*f.rules;totals.views+=4*f.count;
    totals.frames+=2*f.count;totals.measurements+=2*x.tested;totals.changed+=2*x.changes;
    totals[key==='escape'?'wins':key==='dark'?'locked':'caught']+=2;
  }
  for(const hand of hands){
    const find=key=>rows.find(r=>r.key===key&&r.hand===hand)?.fixed;
    const forward=find('late'),turn=find('back'),success=find('escape'),failure=find('dark');
    if(forward&&turn){
      eq([forward.report,forward.events,forward.steps],[turn.report,turn.events,turn.steps]);
      assert(forward.eyes!==turn.eyes&&forward.pad!==turn.pad);
    }
    if(success&&failure){
      assert(success.camera!==failure.camera&&success.report!==failure.report);
      eq(success.steps,failure.steps);
    }
  }
  eq([hz,begin,stop],[60,63,147]);
  return {totals,proof:hash(rows),next:fresh};
}
function run(which,side,keys){
  const b=execFileSync(process.execPath,[fileURLToPath(import.meta.url),'sample',which,side,...keys]);
  const out=JSON.parse(b);
  eq(out.map(x=>[x.which,x.fixed.hand,x.fixed.key]),keys.map(k=>[which,side,k]));
  return out;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...args]=process.argv.slice(2);
  if(op==='sample'){
    const [which,side,...keys]=args,lab=await open(which),rows=[];
    assert(hands.includes(side)&&keys.length);
    for(const k of keys)rows.push(await playOne(lab,side,k));
    process.stdout.write(JSON.stringify(rows));
  }else{
    const keys=args.length?args:routes,rows=[];
    assert((op==='both'||hands.includes(op))&&keys.every(k=>routes.includes(k))&&new Set(keys).size===keys.length);
    for(const side of op==='both'?hands:[op]){
      const a=run(kinds[0],side,keys);
      console.log('Original',side,keys.join('/'),hash(a));
      const b=run(kinds[1],side,keys);
      for(const [i,k] of keys.entries()){
        const row=pair(a[i],b[i],side,k);rows.push(row);
        console.log('Pair',side,k,JSON.stringify(row));
      }
    }
    clean();console.log('Summary',JSON.stringify(compare(rows)));
  }
}
