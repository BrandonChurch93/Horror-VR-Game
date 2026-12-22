// R584. Compare recorded hand, game and renderer state separately. The
// two additional samples are the last held pose and the true release.
// node tools/lib/sentry-exit-check.mjs PRIOR_PREFIX BEFORE_PREFIX [AFTER_PREFIX GAME TREE]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hash} from './listener-walk.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {lenses} from './court-xr-check.mjs';
import {grips} from './scaffold-xr-check.mjs';
import {itinerary,play,modes,visits} from './return-xr-route.mjs';
import {packets,history,walk,alternatives} from './return-xr-trace.mjs';
import {drawing,looking,patrol,inspectEyes,sight} from './return-xr-sight.mjs';
import {door,screen} from './return-xr-check.mjs';
import {base,load,baseline,candidate,layers} from './sentry-exit-live.mjs';
import {evidence,frame} from './sentry-exit-pixels.mjs';
import {score} from './van-xr-pixels.mjs';

const eq=assert.deepEqual;
const name='Left grip on the edge, pushed open: get out';
const close=(a,b)=>assert(Math.abs(a-b)<1e-7,'mismatch '+a+' / '+b);
const departure=(r)=>r.game.phase==='hidden'&&r.player.hidden==='H11'&&r.hide.on&&r.board?.wall==='front';

// Validate counters, all poses and omissions before discounting any of
// the additional pictures. Preserve the extra two normal triples here.
export function schedule(raw,p){
  const log=[],shots=[],extra=[],draw=drawing(raw,p);
  let at=0,cost=0,next=raw.log[0].count;
  for(const [i,r] of raw.log.entries()){
    eq(r.count,next++,'packet '+i);
    log.push({...r,count:r.count-cost});
    const s=raw.shots[at];
    if(!s||s.index!==i)continue;
    at++;
    eq([s.clock,s.step],[r.clock,r.game.steps]);
    for(const f of s.frames){
      eq(f.frame,next++,s.label);
      eq([f.rig,f.head,f.torch,f.veil,f.hide,f.catch,f.edge,f.words],
        [r.rig,r.head,r.torch,r.veil,r.hide,r.catch,r.edge,r.lines],s.label+' frozen');
    }
    shots.push({...s,frames:s.frames.map(f=>({...f,frame:f.frame-cost}))});
    if(!p.keys.includes(s.step))continue;
    eq([s.parts,s.frames.map(f=>f.mask),r.edgeShown,r.cur.code,r.cur.mode,r.torch.on,r.game.tablet],
      [11,[false,true,false],true,'H11','out',false,false]);
    assert(departure(r));
    const c=raw.shots[at++];assert(c);
    eq([c.label,c.index,c.clock,c.step,c.frames.map(f=>f.omit)],['check-'+s.label,i,s.clock,s.step,layers]);
    for(const f of c.frames){
      const id=c.label+' '+f.omit,omit=x=>f.omit.includes(x);
      eq([f.frame,f.draws.omit,f.draws.skipped,f.draws.other,f.draws.error],[next++,false,0,0,0],id);
      eq([f.rig,f.head,f.torch,f.veil,f.hide,f.catch,f.edge,f.words,f.hands,f.grip,f.panel,f.feed],
        [r.rig,r.head,r.torch,r.veil,r.hide,r.catch,r.edge,r.lines,r.hand,r.inner,r.panel,r.recorder.feed],id);
      eq(f.layers,['text','handle'].map(k=>omit(k)?2**31:1),id+' layers');
      eq(f.handParts,omit('hands')?44:0,id+' gloves');
      if(f.omit==='restored')eq([f.gl,f.draws,f.image.rgb],[s.frames[0].gl,s.frames[0].draws,s.frames[0].image.rgb],id);
      else assert(f.draws.canvas<r.draws.canvas,id+' omission');
      cost++;
    }
    extra.push(c);
  }
  eq(at,raw.shots.length);eq(extra.map(s=>s.step),p.keys);eq(cost,30);
  const v={...raw,log,shots};
  // The short baseline ends in the hall, not in a simulated capture.
  const timing=packets(v,p.stage==='before'?{...p,rows:p.payload.rows,late:false}:p);
  eq(draw.photos,timing.draws+cost);
  eq(next-raw.log[0].count,log.length+draw.photos);
  return {v,timing,draw:{...draw,cost,normal:timing.draws,displays:log.length}};
}

// At time zero the glove assets may already be on, or still loading.
// The original recording has both poses at the same title location.
// Require exactly one of those two appearances, including draw counts.
// Never alter inputs, tracking, the world or any row after the first.
function titlePose(r,log){
  const [first,next]=log;
  for(const x of [r,first,next])eq([x.phase,x.game.steps,Object.hasOwn(x,'rule')],['title',0,false]);
  eq([first.gloves,next.gloves,first.draws.canvas,next.draws.canvas],['blocks','gloves',62,58]);
  if(r.gloves===first.gloves)return first;
  eq([r.gloves,r.drawn],[next.gloves,next.drawn]);
  return {...first,gloves:next.gloves,drawn:next.drawn,
    fit:{...first.fit,lowest:next.fit.lowest,curls:next.fit.curls},
    draws:{...first.draws,canvas:60}};
}

function compareRow(r,old,delta,cost,after){
  const {clock,count,board,inside,...a}=r,{clock:c,count:n,board:b,inside:e,...z}=old;
  const id='row '+old.i+' at '+old.game.steps;
  eq([clock-c,count-n],[delta,cost],id+' clock');
  eq(a,z,id+' state');
  if(!after||!departure(old)||old.game.tablet){
    eq([board,inside],[b,e],id+' board');return null;
  }
  eq([old.prompt,old.game.prompt,old.lines,old.game.holding,old.light],[name,name,[name],-1,'right']);
  eq(board,{...b,x:board.x},id+' size and height');
  eq([b.x,b.wide,b.high,b.fits,b.small,b.wall,inside.length],[.9,.375,.09375,true,1,'front',2]);
  assert(board.x<b.x,'did not move away from the left hand');
  close(board.y+board.high/2,r.hide.place[1]-r.hide.under-r.hide.soft.under-.01);
  const margins=inside.map((q,j)=>{
    const {across:[l,u],down:[t,k]}=q;
    eq(q.down,e[j].down);assert(l>e[j].across[0]&&u>e[j].across[1],id+' direction');
    assert(q.ahead&&q.whole&&l<u&&t<k&&l>0&&t>0&&u<1&&k<1,id+' clipped');
    return Math.min(l,1-u,t,1-k);
  });
  return {i:r.i,step:r.game.steps,x:board.x,margins};
}

export function unchanged(v,p,original){
  const old=original.v,after=p.stage==='after';
  for(const k of ['mode','device','query','card','version','iwer','eye','first','before'])eq(v[k],old[k],k);
  eq([v.version,/SwiftShader/.test(v.card)],['159.0.8154.6',true]);
  eq(p.timeline,original.plan.timeline);eq(p.rows,original.plan.rows);
  eq(p.payload.rows,old.log.slice(0,Math.min(v.interruption?.i+1||v.log.length,p.rows.length)).map(r=>r.controls)
    .concat(after&&v.interruption?p.rows.slice(v.interruption.i+1):[]));
  const delta=v.log[2].clock-old.log[2].clock,offset=v.log[0].count-old.log[0].count;
  if(after){
    eq(v.commands,old.commands);eq(v.final,old.final);
    eq(v.interruption,old.interruption?{...old.interruption,clock:old.interruption.clock+delta}:null);
    eq(v.log.length,old.log.length);eq(v.beats.length,old.beats.length);
  }else{
    eq(v.log.length,p.mode==='rush'?939:975);eq(v.interruption,null);
    eq(v.log.at(-1).game.steps,p.labels['outside-box']);
    eq(v.beats.length,v.log.at(-1).rule);
    eq(v.beats.at(-1).witness.t,v.log.at(-1).t);
  }
  const moved=[],during=[],extra=p.keys.slice(-2);
  let cost=offset;
  for(const [i,r] of v.log.entries()){
    const change=compareRow(r,i===0?titlePose(r,old.log):old.log[i],delta,cost,after);
    if(change)moved.push(change);
    if(departure(r)&&r.game.tablet)during.push(i);
    if(extra.includes(r.game.steps))cost+=3;
  }
  eq(during,Array.from({length:11},(_,i)=>889+i));
  eq(cost-offset,6);
  for(const [i,b] of v.beats.entries())eq(b,old.beats[i],'callback '+i);
  if(after){
    eq(moved.length,p.mode==='rush'?207:243);
    eq([moved[0].i,moved.at(-1).i],[711,p.mode==='rush'?928:964]);
    eq(new Set(moved.map(r=>r.x)).size,1);
  }else eq(moved,[]);
  return {delta,offset,extra,titleHands:v.log.slice(0,2).map(r=>r.gloves),
    preservedTablet:during.length,moved:moved.length,x:moved[0]?.x,
    margins:moved.length?[0,1].map(e=>Math.min(...moved.map(x=>x.margins[e]))):null,
    controls:hash(v.log.map(r=>r.controls)),callbacks:hash(v.beats)};
}

// Compare every ordinary draw, not only samples named by the new test.
// Read the old C5 refresh with the original tablet verifier. The equal
// frames include its mid-triple change, which is not a direct sighting.
async function images(v,p,src,dir,original,state){
  const originalShots=original.v.shots.filter(s=>s.index<v.log.length);
  const retained=v.shots.filter(s=>!state.extra.includes(s.step));
  eq(retained.map(s=>s.label),originalShots.map(s=>s.label));
  const same=[],changes=[],look=p.mode==='wait'?[34681]:[];
  const shifted=[...look,...p.keys.slice(0,3)];
  for(const [i,s] of retained.entries()){
    const a=originalShots[i],changed=p.stage==='after'&&shifted.includes(s.step);
    if(changed)assert(departure(v.log[s.index])&&!v.log[s.index].game.tablet);
    eq([s.index,s.clock,s.step,s.parts,s.head],[a.index,a.clock+state.delta,a.step,a.parts,a.head]);
    eq(s.frames.length,a.frames.length);
    for(const [j,f] of s.frames.entries()){
      const {image,frame:count,gl,...q}=f,{image:b,frame:k,gl:g,...u}=a.frames[j];
      eq(q,u,s.label+' pose');
      eq(count-k,state.offset+(s.step>p.keys[4]?6:0),s.label+' extra draws');
      if(!changed)eq([gl,image],[g,b],s.label+' framebuffer');
      else assert(image.rgb!==b.rgb,s.label+' unmoved');
    }
    const rgb=await frame(dir,src,v,s);
    (changed?changes:same).push(s.label);
    if(changed){
      const old=await frame(src,src,original.v,a);
      // score().rgb hashes the entire eye, including the moved words.
      // Require that change in each eye; still compare all measures of
      // the Statue and account for every changed channel below.
      const now=score(...rgb,v.eye,s.head,v.log[s.index].rays);
      const then=score(...old,v.eye,a.head,original.v.log[a.index].rays);
      for(const e of [0,1]){
        const {rgb:current,...afterStats}=now[e],{rgb:prior,...beforeStats}=then[e];
        assert(current!==prior,s.label+' unmoved in eye '+e);
        eq(afterStats,beforeStats,s.label+' threat in eye '+e);
      }
      // Include the level view before the delayed push. The opening and
      // the entire visible contribution of the Statue must remain intact.
      const ends=[v.log[s.index].inside,original.v.log[a.index].inside];
      const n=v.eye;
      for(let j=0;j<3;j++)for(let k=0;k<rgb[j].length;k++){
        if(rgb[j][k]===old[j][k])continue;
        const px=Math.floor(k/3),eye=Math.floor(px/n)%2,x=px%n,y=Math.floor(px/(2*n));
        assert(ends.some(eyes=>{
          const {across:[l,u],down:[top,bottom]}=eyes[eye];
          return x>=Math.floor((l-.0005)*n)&&x<=Math.ceil((u+.0005)*n)
             &&y>=Math.floor((top-.0005)*n)&&y<=Math.ceil((bottom+.0005)*n);
        }),s.label+' outside both boards');
        assert(rgb[0][k]===rgb[1][k]&&old[0][k]===old[1][k],s.label+' changed the Statue');
      }
    }
  }
  eq(changes,p.stage==='after'?shifted.map(k=>'step-'+k):[]);
  return {same:same.length,unchanged:hash(same),changes};
}

function negative(raw,v,p,prior){
  const names=[];
  function reject(id,fn){assert.throws(fn,{name:'AssertionError'},id);names.push(id);}
  function change(k,fn){
    const log=v.log.slice(),i=log.findIndex(r=>r.game.steps===p.labels[k]);
    assert(i>0);log[i]=structuredClone(log[i]);fn(log[i]);return {...v,log};
  }
  for(const [label,key,fn] of [
    ['controller','let-go-out',r=>r.controls.left.buttons[1]=1],
    ['second exit','open-out',r=>r.pulses++],['moved handle','hold-short',r=>r.inner[0]+=.02],
    ['narrowed view','push-away',r=>r.hide.wide*=.8],['hand moved','push-away',r=>r.hand[2]-=.01],
    ['shifted patrol','grip-out',r=>r.actors[0].x++],['shrink','open-out',r=>r.board.small=.9],
    ['skip fade','outside-box',r=>r.veil.cut=0],['wrong eye','hold-short',r=>r.inside[1].whole=false]
  ])reject(label,()=>unchanged(change(key,fn),p,prior));
  for(const [i,label,edit] of [
    [0,'first hand pose',r=>r.fit.inRig.left[0]+=.01],
    [0,'unrelated draw',r=>r.draws.canvas++],
    [1,'missing glove',r=>r.gloves='blocks'],
    [2,'start position',r=>r.drawn.end[1]+=.01]
  ]){
    const log=v.log.slice();log[i]=structuredClone(log[i]);edit(log[i]);
    reject(label,()=>unchanged({...v,log},p,prior));
  }
  const shots=raw.shots.slice(),i=shots.findIndex(s=>s.label.startsWith('check-'));
  reject('missing group',()=>schedule({...raw,shots:shots.filter((_,j)=>j!==i)},p));
  shots[i]=structuredClone(shots[i]);shots[i].frames[2].layers[1]=1;
  reject('wrong mask',()=>schedule({...raw,shots},p));
  return names;
}
export async function check(prior,before,mode,after,target=base,build,ref){
  const src=prior+'-'+mode,dir=(after||before)+'-'+mode,original=baseline(src,mode);
  const {v:raw,plan:p,visit,observations}=load(dir,mode,after?'after':'before',target);
  const {v,timing,draw}=schedule(raw,p),state=unchanged(v,p,original);
  eq(timing.controls,state.controls);
  const net=build?network(raw,build):null;
  const same=await images(v,p,src,dir,original,state);
  const pixels=await evidence(dir,src,mode,p.stage,target,after?before+'-'+mode:null);
  eq(pixels.visit,visit);
  const rows=pixels.measurements;
  eq(rows.map(a=>[a.hand,a.edge,a.held,a.pulses]),[
    [0,0,true,5],[149,149,true,5],[151,150,true,6],[151,150,true,6],[151,143.75,false,6]]);
  const counts=[[0,0],[100,130],[103,131],[103,131],[87,108]];
  for(const [j,a] of rows.entries()){
    for(const [e,eye] of a.eyes.entries()){
      eq([eye.grip.overlap,eye.full.overlap],Array(2).fill(after?0:counts[j][e]));
      eq([eye.lost,eye.hand.overlap,eye.statue.overlap],[0,0,0]);
      if(after)assert(eye.grip.gap>1&&eye.hand.gap>1);
    }
  }
  const result={mode,visit,observations,tape:p.commands,original:original.visit,net,version:v.version,card:v.card,
    timing,draw,state,same,rows,tests:negative(raw,v,p,original)};
  if(after){
    const q=original.plan;eq(ref.plan,q);
    const route=history(v,q,ref),cover=door(v,q),panel=screen(v,q,ref),danger=patrol(v,q);
    const hands=grips(v,q),view=lenses(v),roots=looking(v,q,ref),{line,...travel}=walk(ref,q);
    const photos=await inspectEyes(original.v,q,src),warning=sight(original.v,q,photos);
    eq(route.callbacks,state.callbacks);
    Object.assign(result,{route,cover,panel,danger,hands,view,roots,travel,warning});
  }
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prior,before,after,game,tree,...other]=process.argv.slice(2);
  assert(prior&&before);eq(other,[]);eq([!!game,!!tree],[!!after,!!after]);
  const target=after?{game,tree}:base,build=await candidate(target),results=[],models={};
  try{
    if(after){
      const {api}=await engine();
      for(const mode of modes)models[mode]=await play(api,itinerary(mode));
    }
    const choices=after?alternatives(models):null;
    for(const mode of visits)results.push(await check(prior,before,mode,after,target,build,models[mode]));
    const report={build:build.summary,choices,results};
    console.log(JSON.stringify(report));console.log('Verified sentry exit',after?'after':'before',hash(report));
  }finally{build.site.clean();}
}
