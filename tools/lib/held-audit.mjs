// R473. One build, two flashlight assignments, three separate sessions
// per assignment. The default demands a correction. --witness is allowed
// only for the exact control release, and only if all three faults recur.
// node tools/lib/held-audit.mjs CHECKOUT PREFIX write|read OUT [--witness]
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {inspectBuild,listenerReset,pins} from './comfort-release.mjs';
import {local,receipt} from './inset-saved.mjs';
import {digest} from './locker-night.mjs';
import {observe,changes} from './held-read.mjs';
import {sequence,checkPictures,prior,corrected} from './held-check.mjs';
import {other} from './held-controls.mjs';

const eq=assert.deepEqual;
export const hands=['right','left'],modes=['play','double','opposite'];
export const key=(hand,mode)=>mode==='play'?hand:hand+'-'+mode;
export async function readOne(pkg,prefix,hand,mode){
  const release=pins(pkg.summary.game);
  return observe(prefix+'-'+key(hand,mode),pkg,release,hand,mode);
}

// Each guard changes one recorded fact, never the game or the archive.
function guards(v,expected){
  const {a,meta:{hand,mode}}=v,names=[],work=other(hand);
  const bad=(label,edit)=>{
    const copy=structuredClone(a),frames=Object.fromEntries(copy.frames.map(f=>[f.tag,f]));
    edit(frames,copy);
    assert.throws(()=>sequence(copy,hand,mode,expected),assert.AssertionError,label);
    names.push(label);
  };
  bad('wrong hand',f=>f.open.pads[work][2]=0);
  bad('extra step',f=>f.title.k++);
  bad('stale saved value',f=>f.leftward.settings.stored='{"turn":"snap"}');
  bad('painted words',(_,q)=>q.history.inks[1][2][0]='smoothly');
  bad('changed head',f=>f.open.head.x+=.1);
  if(mode==='play'){
    const stem=work+'-gone-',at=stem+'back';
    bad('pose is not a lost controller',f=>f[work+'-pose-gap'].masked=0);
    bad('source reported zero',f=>f[stem+'gap'].pads[work]=[0,0,0,0]);
    bad('opposite trigger released',f=>f[hand+'-gone-back'].pads[hand][0]=0);
    bad('unseen release',f=>f[stem+'lift'].pads[work][0]=1);
    bad('hidden row',f=>f[at].settings.mesh=false);
    bad('extra write',f=>f[at].settings.writes++);
    bad('active preference',f=>f[at].settings.active='other');
    bad('skipped deliberate selection',f=>f[stem+'fresh'].settings.changes--);
    bad('interruption became an up sample',f=>f['tab-gone-gap'].pads[work]=[0,0,0,0]);
    bad('lost tablet request',f=>f['tab-gone-back'].wish.tablet=!f['tab-gone-back'].wish.tablet);
    bad('body ignores button',f=>f['tab-gone-back'].game.tablet=!f['tab-gone-back'].game.tablet);
    bad('camera tile',f=>f['tab-gone-first'].tab.tile=3);
    bad('camera feed',f=>f['tab-gone-first'].tab.words.name='Lobby');
    bad('tablet height',f=>f['tab-gone-wait'].tab.world[1]-=.05);
    bad('surface did not move',f=>f['tab-plain-fresh'].tab.local[1]=-.02);
    bad('one eye clipped',f=>f['tab-pose-wait'].tab.eyes[1].worst=1.1);
    bad('lost next press',f=>f['tab-up-fresh'].pads[work][1]=0);
    bad('changed flashlight',f=>f['tab-gone-back'].game.torch=false);
    bad('second start',(_,q)=>q.history.screen.push('night'));
    for(const k of ['selection','tablet']){
      assert.throws(()=>sequence(a,hand,mode,{...expected,[k]:!expected[k]}),assert.AssertionError,k);
      names.push('wrong '+k+' outcome');
    }
  }else{
    const side=mode==='double'?work:hand;
    bad('missing blur',f=>f.again.visibility.resting=false);
    bad('trigger up on return',f=>f.return.pads[side][0]=0);
    bad('lost release',f=>f.release.pads[side][0]=1);
    bad('lost next pull',f=>f.pull.pads[side][0]=0);
    bad('wrong start',f=>f.return.night=1-f.return.night);
    assert.throws(()=>sequence(a,hand,mode,{...expected,start:!expected.start}),assert.AssertionError);
    names.push('wrong start outcome');
  }
  eq(new Set(names).size,names.length);
  return names;
}

export function examine(v,expected){
  const {a,meta:{hand,mode}}=v;
  const actions=sequence(a,hand,mode,expected),visual=checkPictures(v,expected);
  const reject=guards(v,expected);
  const photos=a.frames.filter(f=>f.raw).map(f=>({tag:f.tag,k:f.k,raw:f.raw,png:f.png,
    eyes:f.gl.map(e=>e.hash),phase:f.phase,board:f.settings.mesh,tile:f.tab.tile,visible:f.tab.visible}));
  // Compare the clock in role order. Each physical side has already been
  // verified against the complete tape and remains in photos and actions.
  const role=t=>t.replace(/^(left|right)-/,(_,s)=>s===hand?'light-':'work-');
  const steps=a.frames.map(f=>[role(f.tag),f.k,f.phase,f.night,f.game.steps,f.t??null,f.visibility.now]);
  const focus=mode==='play'?null:a.frames.slice(5).map(f=>({tag:f.tag,board:f.settings.mesh,
    phase:f.phase,steps:f.game.steps,stored:f.settings.stored,torch:f.game.torch,visible:f.visibility.now}));
  return {...v.meta,clock:digest(steps),actions,visual,photos,reject,focus};
}

function linked(play,test,expected){
  const {hand,mode}=test.meta,side=mode==='double'?other(hand):hand;
  const name=side+'-menu-',p=play.frames,m=test.frames;
  // Same held selection, before the two interruptions, down to the
  // framebuffer. Compare duration only in display frames, not seconds.
  eq(m.select.raw,p[name+'first'].raw);
  eq(m.select.settings.row,p[name+'first'].settings.row);
  for(const k of ['select','return','held'])eq(m[k].pads[side][0],1);
  for(const k of ['blur','again'])eq(m[k].pads[side],null);
  eq([p[name+'gap'].phase,p[name+'back'].phase,p[name+'back'].settings.open],['title','title',false]);
  eq([m.select.settings.open,m.blur.settings.open,m.again.settings.open],[true,false,false]);
  eq([m.blur.k,m.again.k],[m.select.k,m.select.k]);
  eq([m.held.k-m.select.k,m.release.k-m.held.k,m.confirm.k-m.release.k],[60,0,60]);
  const now=changes(play.rgb(name+'back'),test.rgb('return'));
  if(expected.start)assert(now.every(x=>x.pixels>0));
  else eq(now.map(x=>x.pixels),[0,0]);
  return {trigger:side,select:m.select.raw,one:p[name+'back'].raw,two:m.return.raw,now};
}

export async function audit(dir,prefix,witness=false){
  local(dir,prefix);
  const pkg=inspectBuild(dir),release=pins(pkg.summary.game);
  if(witness)eq(release,listenerReset,'only Night 203 can be a fault witness');
  const expected=witness?prior:corrected,records={},menus={};
  let setup;
  for(const hand of hands){
    let play;
    for(const mode of modes){
      const id=key(hand,mode),v=await readOne(pkg,prefix,hand,mode);
      const {meta}=v;
      const identity=[meta.version,meta.card,meta.device];
      setup??=identity;eq(identity,setup);
      records[id]=examine(v,expected);
      if(mode==='play')play=v;
      else menus[id]=linked(play,v,expected);
      console.log('VISIT',id,meta.session,meta.draws,meta.pairs,meta.requests,records[id].actions.start);
    }
  }
  for(const mode of modes){
    const [r,l]=hands.map(h=>records[key(h,mode)]);
    eq(r.clock,l.clock);eq(r.actions.start,l.actions.start);
    eq(r.actions.paint,l.actions.paint);
    eq(r.actions.tabletAt,l.actions.tabletAt);
    eq(r.actions.selections.map(({trigger,...s})=>s),l.actions.selections.map(({trigger,...s})=>s));
    eq(r.actions.tablets.map(({height,eyes,...t})=>t),l.actions.tablets.map(({height,eyes,...t})=>t));
    assert.notEqual(r.photos.at(-1).raw,l.photos.at(-1).raw);
  }
  const rows=Object.values(records),sum=fn=>rows.reduce((s,r)=>s+fn(r),0);
  eq(new Set(rows.map(r=>r.session)).size,rows.length);
  const counts={sessions:rows.length,draws:sum(r=>r.draws),pairs:sum(r=>r.pairs),requests:sum(r=>r.requests),
    guards:sum(r=>r.reject.length),extraSelections:sum(r=>r.actions.selections.filter(s=>s.gap==='gone'&&s.values[1]!==s.values[0]).length),
    droppedFeeds:sum(r=>r.actions.tablets.filter(t=>t.gap==='gone'&&t.visible[2]===0).length),
    unintendedNights:sum(r=>+(r.actions.start==='return'))};
  eq([counts.sessions,counts.draws,counts.pairs],[6,270,120]);
  eq([counts.extraSelections,counts.droppedFeeds,counts.unintendedNights],witness?[4,2,4]:[0,0,0]);
  pkg.site.clean();
  return {release,result:witness?'faults reproduced, not a pass':'corrected on these routes',counts,records,menus};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,prefix,op,out,switcher,...args]=process.argv.slice(2);
  assert(!args.length&&[undefined,'--witness'].includes(switcher));
  local(out);assert(['write','read'].includes(op));
  const result=await audit(dir,prefix,switcher==='--witness');
  receipt(op,out,result,'R473 SHA-256');
  console.log('R473',result.result,JSON.stringify(result.counts));
}
