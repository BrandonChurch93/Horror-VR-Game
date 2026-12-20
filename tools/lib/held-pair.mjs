// R473. Compare independently observed game frames. The archived PNGs
// were decoded before storage; use their RGB, never the annotated JPGs.
// node tools/lib/held-pair.mjs BEFORE PREFIX REPORT TRIAL PREFIX REPORT write|read OUT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
import {inspectBuild,listenerReset,heldReturn} from './comfort-release.mjs';
import {local,receipt} from './inset-saved.mjs';
import {digest,sha} from './locker-night.mjs';
import {hands,modes,key,readOne,examine} from './held-audit.mjs';
import {prior,corrected} from './held-check.mjs';
import {changes} from './held-read.mjs';
const eq=assert.deepEqual;

const tape=['tag','frame','k','views','visibility','sources','pads','privatePads','masked'];
const setup=['hand','mode','device','size','version','query','card','title','entry','actions','errors'];
const fields=(o,keys)=>Object.fromEntries(keys.map(k=>[k,o[k]]));
const without=(o,keys)=>fields(o,Object.keys(o).filter(k=>!keys.includes(k)));

function pairFrames(a,b){
  eq(fields(a.a,setup),fields(b.a,setup));
  eq(a.a.history.screen,b.a.history.screen);
  const {hand,mode}=a.meta,play=mode==='play',changed={},same=[];
  const settings=/^(?:right|left)-gone-(?:back|lift|fresh)$/;
  let tablet=false;
  for(const [index,x] of a.a.frames.entries()){
    const y=b.a.frames[index],tag=x.tag;
    eq(fields(x,tape),fields(y,tape),tag+' input');
    eq(!!x.raw,!!y.raw);
    if(tag==='tab-gone-back')tablet=true;
    const menu=!play&&index>=a.frames.return.frame-1;
    if(!menu){
      const omit=['settings','gl','raw','png','tab','game','wish'];
      eq(without(x,omit),without(y,omit),tag+' clock, view and light');
      const counters=['paint','changes','writes'];
      if(!settings.test(tag))eq(without(x.settings,counters),without(y.settings,counters),tag+' settings');
      if(tablet){
        eq(without(x.game,['tablet']),without(y.game,['tablet']),tag+' body');
        eq(without(x.wish,['tablet']),without(y.wish,['tablet']),tag+' intent');
        eq(x.game.tablet,!y.game.tablet);eq(x.wish.tablet,!y.wish.tablet);
      }else eq([x.game,x.wish,x.tab],[y.game,y.wish,y.tab],tag+' play');
    }else{
      // Different start times make these two views different game
      // instants. The held selection itself must persist throughout.
      eq(x.settings,y.settings,tag+' saved selection');
      eq(x.game.steps-y.game.steps,tag==='return'?1:60,tag+' night lead');
    }
    if(!x.raw)continue;
    const old=a.rgb(tag),now=b.rgb(tag),equal=old.equals(now);
    eq(equal,x.raw===y.raw);
    // After a deliberate pull, both visits are in the same stationary
    // office but 60 steps apart. Only the light-hand pull has an extra
    // effect in the old visit: it switches off the already running light.
    const menuChange=menu&&(tag!=='confirm'||mode==='opposite');
    if(settings.test(tag)||tablet||menuChange){
      const diff=changes(old,now);
      assert(diff.every(e=>e.pixels>0),tag+' changed in each eye');
      changed[tag]=diff;
    }else{
      assert(equal,tag+' unrelated picture');
      eq(x.gl,y.gl);same.push(tag);
    }
  }
  const one={hand,mode,sessions:[a.meta.session,b.meta.session],inputs:digest(a.a.actions),
    frames:a.a.frames.length,same,changed};
  if(play){
    eq([same.length,Object.keys(changed).length],[45,7]);
    for(const side of hands){
      const tag=s=>side+'-gone-'+s;
      eq(a.frames[tag('first')].raw,b.frames[tag('back')].raw);
      eq(a.frames[tag('back')].raw,b.frames[tag('fresh')].raw);
    }
    const rows=['first','gap','back','wait','lift','fresh','end'].map(s=>'tab-gone-'+s);
    const state=t=>rows.map(k=>{const f=t.frames[k];return [f.game.steps,f.tab.tile,+f.tab.visible,f.tab.feeds];});
    one.tablet={tags:rows,was:state(a),now:state(b)};
    eq(one.tablet.now.map(x=>x[1]),[4,4,4,4,4,null,null]);
    eq(one.tablet.now.map(x=>x[2]),[1,1,1,1,1,1,0]);
  }else{
    const lightHand=mode==='opposite';
    eq(same,lightHand?['select']:['select','confirm']);
    eq(Object.keys(changed),lightHand?['return','held','confirm']:['return','held']);
    const ending=t=>['release','pull','confirm'].map(tag=>{
      const f=t.frames[tag];return [f.phase,f.game.steps,f.game.torch,f.light,f.ruleLight??null];
    });
    one.ending={was:ending(a),now:ending(b)};
    eq(one.ending.was,[['night',60,true,true,true],['night',61,!lightHand,!lightHand,true],
      ['night',120,!lightHand,!lightHand,!lightHand]]);
    eq(one.ending.now,[['title',0,true,true,null],['night',1,true,true,true],['night',60,true,true,true]]);
    const x=a.frames.held,y=b.frames.confirm;
    eq([x.game.steps,y.game.steps],[60,60]);eq(x.game,y.game,'first second of play');
    eq([x.head,x.rig,x.t,x.ruleLight],[y.head,y.rig,y.t,y.ruleLight]);
    // Not identical poses of the hands: the old visit still has the
    // trigger depressed; in the corrected visit the player has let go.
    one.at60={torch:x.game.torch,heldVersusReleased:changes(a.rgb('held'),b.rgb('confirm'))};
  }
  return one;
}

export async function compare(before,prefix,baseReport,trial,after,nextReport){
  local(before,prefix,baseReport,trial,after,nextReport);
  const games=[before,trial].map(dir=>inspectBuild(dir));
  const reports=[baseReport,nextReport].map(p=>read(p));
  const [base,next]=reports.map(b=>JSON.parse(b));
  eq([base.release,next.release],[listenerReset,heldReturn]);
  eq([base.result,next.result],['faults reproduced, not a pass','corrected on these routes']);
  eq(games.map(g=>g.summary.game),[listenerReset.game,heldReturn.game]);
  const companions=games.map(g=>g.list.filter(([k])=>k!==g.site.asset&&k!=='index.html'));
  eq(companions[0],companions[1]);eq(companions[0].length,128);
  const pairs={};
  for(const hand of hands)for(const mode of modes){
    const id=key(hand,mode);
    const a=await readOne(games[0],prefix,hand,mode);
    const b=await readOne(games[1],after,hand,mode);
    eq(JSON.parse(JSON.stringify(examine(a,prior))),base.records[id]);
    eq(JSON.parse(JSON.stringify(examine(b,corrected))),next.records[id]);
    const row=pairs[id]=pairFrames(a,b);
    console.log('PAIR',id,row.frames,row.same.length,JSON.stringify(row.changed));
  }
  for(const g of games)g.site.clean();
  const rows=Object.values(pairs),sum=f=>rows.reduce((s,r)=>s+f(r),0);
  eq(new Set(rows.flatMap(r=>r.sessions)).size,12);
  const totals={frames:sum(r=>r.frames),same:sum(r=>r.same.length),changed:sum(r=>Object.keys(r.changed).length)};
  eq(totals,{frames:270,same:96,changed:24});
  return {games:games.map(g=>g.summary),reports:reports.map(sha),companions:digest(companions[0]),totals,pairs};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const args=process.argv.slice(2);eq(args.length,8);
  const [op,out]=args.splice(6);local(out);assert(['read','write'].includes(op));
  const result=await compare(...args);
  receipt(op,out,result,'R473 paired SHA-256');
  console.log('Paired totals',JSON.stringify(result.totals));
}
