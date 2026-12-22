// R566–567. New game, old scripted controller tapes. Check unsaved packets too.
// Run from this game's checkout: node tools/lib/tree-xr-cue-check.mjs
//   PRIOR_PRESS PRIOR_CENTER PRIOR_FIXED CENTER FIXED
import assert from 'node:assert/strict';
import {readFileSync,realpathSync,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {engine} from './dock-throw-replay.mjs';
import {playOffice} from './tree-xr-office.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {load as earlier} from './tree-xr-dawn-live.mjs';
import {ending} from './tree-xr-dawn-check.mjs';
import {packets,outcomes} from './tree-xr-turn-check.mjs';
import {unpack,score} from './van-xr-pixels.mjs';
import {apart,sensitivity} from './xr-booth-meter.mjs';
import {load,controls,candidate} from './tree-xr-cue-live.mjs';
const eq=assert.deepEqual,round=x=>+x.toFixed(6),d=Math.PI/180;
const pins={
  press:'56923c118b06a9645d2b16ec76cf9f5393f691b6b23954a1ae6d47baa800cf8c',
  center:'6ac10bb0018c2d4f3828c626eee2726a7533ef9f1300c74edd0bc03d098f5b8e',
  fixed:'21a788f693a8126ee3e972f1eb5cc503943645362e0b207293cebc2c0488679d'
};
const at=(v,key)=>{const q=v.shots.filter(s=>s.label===key);eq(q.length,1,key);return q[0];};
const rgb=(v,key)=>at(v,key).frames[0].image.rgb;
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>i+a);
export function baseline(dir,mode){
  const record=earlier(dir,mode);eq(record.visit,pins[mode]);
  return record;
}
function measure(r){
  const id='board '+r.i,{board:b,inside:eyes,fit:{body:h}}=r;
  const j=r.alerts.find(q=>q.code==='J11'),text='Hold the recorder button until the timer ends ('+(8-j.worked).toFixed(1)+' s)';
  eq([r.game.focus,r.game.tablet,r.prompt,r.lines,r.hide.on,r.screen,r.out],
     [{kind:'job',i:10},false,text,[text],false,null,true],id+' focus');
  eq([b.wall,b.wide,b.high,b.small,b.fits,eyes.length],[null,.9,.225,1,true,2],id+' size');
  for(const e of eyes){
    const [[l,u],[t,m]]=[e.across,e.down];
    assert(e.ahead&&e.whole&&l>0&&t>0&&l<u&&t<m&&u<1&&m<1,id+' outside');
  }
  const yaw=round(b.yaw/d),look=round(h.look);
  // The board is placed in world space, not glued to the gaze.
  eq(yaw,r.i<952?-82.5:r.i<955?-60:-37.5,id+' yaw');
  eq([b.x,b.y,b.z].map(round),[h.hx-1.2*Math.sin(b.yaw),h.eye-.38,h.hz-1.2*Math.cos(b.yaw)].map(round),id+' location');
  return {i:r.i,t:r.t,look,yaw,shown:round(r.head.yaw),left:eyes[0].across,right:eyes[1].across,down:eyes.map(e=>e.down)};
}
function tablet(r){
  eq([r.i,r.game.steps,r.t,r.out,r.prompt,r.inside,r.board,r.onGlove,r.game.tablet,r.feed.drawn],
    [1004,37590,626.25,false,null,null,null,true,true,6],'tablet');
  eq([r.tabletWords.camera,r.tabletWords.name,r.tabletWords.sheet,r.tabletWords.noPicture,r.tabletWords.jobs],
    [1,'Lobby','Nothing broken right now.',null,[]],'tablet feed');
  eq(r.boardState.eyes.length,2);
  return r.boardState.eyes.map(e=>{assert(e.front&&e.worst>0&&e.worst<1,'tablet edge');return round(e.worst);});
}
function fields(a,b,origin,prior){
  const take=(r,start)=>{
    // Separately prove display counts, masks, projection and draw schedule.
    // Keep the entire game, player, poses, inputs, prompts and camera feed.
    const {clock,count,draws,label,board,inside,...row}=r;
    if(!(r.i>=949&&r.i<=994))Object.assign(row,{board,inside});
    return {instant:clock-start,...row};
  };
  eq(take(a,origin),take(b,prior),'state '+b.i);
}
export function unchanged(v,p,base,press){
  const old=base.v;
  for(const k of ['mode','commands','device','card','version','iwer','eye','query','before','first','final'])eq(v[k],old[k],k);
  eq(p.rows,base.plan.rows);
  eq([v.log.length,v.beats.length],[old.log.length,old.beats.length]);
  const origin=v.log[2].clock,prior=old.log[2].clock;
  eq({...v.interruption,clock:v.interruption.clock-origin},{...old.interruption,clock:old.interruption.clock-prior});
  for(const [i,r] of v.log.entries())fields(r,old.log[i],origin,prior);
  for(const [i,b] of v.beats.entries())eq(b,old.beats[i],'rules '+i);
  eq(v.beats.slice(0,2507),press.beats.slice(0,2507));
  const oldEdge=old.log[953];
  eq(oldEdge.inside.map(e=>[e.whole,e.across[1]]),[[false,1.095],[false,1.058]]);
  const rows=v.log.filter(r=>r.prompt?.includes('recorder')).map(measure);
  eq(rows.map(r=>r.i),range(949,994));eq(v.log[995].prompt,null);
  const shifts=rows.filter((r,i)=>r.yaw!==rows[i-1]?.yaw).map(r=>[r.i,r.yaw]);
  eq(shifts,[[949,-82.5],[952,-60],[955,-37.5]]);
  const worst=[0,1].map(e=>Math.min(...rows.map(({i})=>{
    const {across:[l,r],down:[t,b]}=v.log[i].inside[e];return Math.min(l,t,1-r,1-b);
  })).toFixed(3)).map(Number);
  const screen=tablet(v.log[1004]);
  eq(rgb(v,'restored'),rgb(press,'read-recorder'));
  const same=[],different=[];
  for(const s of old.shots){
    const now=at(v,s.label);eq(now.index,s.index);
    const moved=s.index>=952&&s.index<=994;
    eq(rgb(old,s.label)!==rgb(v,s.label),moved,'image '+s.label);
    if(!moved)eq(now.frames.map(f=>f.image.rgb),s.frames.map(f=>f.image.rgb),s.label);
    (moved?different:same).push(s.label);
  }
  return {rows:rows.length,shifts,worst,range:rows.filter(r=>r.i<=956||[963,979,994].includes(r.i)),
    same,different,screen,restored:rgb(v,'restored'),controls:hash(v.log.map(r=>r.controls)),beats:hash(v.beats)};
}

// Each inner array is one extra draw: remove words, hands, Statue, beam.
// These are separate from the ordinary shot's own complete triplet.
function expected(r,mode){
  if(mode!=='center')return [];
  if(r.i===880)return [['dark-lobby','0001','0011','0001'],['relit-lobby','0000']];
  if(!controls.includes(r.i))return [];
  return [['words-'+r.label,'1000','1100','0100'],['guard-'+r.label,'1010','0000']];
}
function frame(f,r,count,code){
  const id=r.label+' frame '+count;
  const [words,hands,mask,dim]=code.split('').map(c=>c==='1');
  eq([f.frame,f.mask,f.refresh,f.glError,f.draws.omit,f.draws.skipped,f.draws.canvas>0],
    [count,mask,false,0,false,0,true],id+' draw');
  eq([f.head,f.rig,f.veil,f.catch,f.hide,f.edge,f.words,f.feed],
    [r.head,r.rig,r.veil,r.catch,r.hide,r.edge,r.lines,r.feed],id+' pose');
  eq(f.torch,dim?{...r.torch,on:false}:r.torch,id+' beam');
  if(f.omit){
    const {n}=f.omit;assert(Number.isSafeInteger(n)&&n>=0);
    eq(f.omit,{words,hands,dim,parts:mask?11:0,n,prior:words?1:null},id+' masks');
    eq(n>0,hands,id+' gloves');
  }
}
export function schedule(v,p){
  let extra=0,pic=0,count=v.log[0].count,gloves;
  const log=[],shots=[];
  for(const [i,r] of v.log.entries()){
    eq(r.count,count,'display counter '+i);
    // Only the original turn check receives this derived index. Account
    // for every additional draw here, then remove its cost, not its state.
    log.push({...r,count:count-extra});
    if(!r.label){count++;continue;}
    const actor=p.payload.compare.includes(r.label);
    const groups=[[r.label,...(actor?['0000','0010','0000']:['0000'])],...expected(r,v.mode)];
    for(const [j,[label,...codes]] of groups.entries()){
      const s=v.shots[pic++];assert(s,label);
      eq([s.label,s.index,s.clock,s.step,s.frames.length],[label,i,r.clock,r.game.steps,codes.length],label);
      if(!j)shots.push(s);else extra+=codes.length;
      if(actor&&!j)eq([s.parts,s.head.length,r.actors[0].id],[11,2,'statue']);
      else eq([s.parts,s.head],[undefined,undefined]);
      for(const [k,f] of s.frames.entries()){
        eq(!!f.omit,j>0,label+' extra');
        frame(f,r,count++,codes[k]);
        if(f.omit?.hands){gloves??=f.omit.n;eq(f.omit.n,gloves,'glove part count');}
      }
    }
  }
  eq(pic,v.shots.length);eq(extra,v.mode==='center'?29:0);
  return {ordinary:{...v,log,shots},extra,gloves};
}

// A change test, not an OCR or a guaranteed body-part mask. Count any RGB
// change, including a text shadow. Compare the text without the gloves as
// well: opaque letters could otherwise hide changes in the hand underneath.
const differs=(a,b,k)=>a[k]!==b[k]||a[k+1]!==b[k+1]||a[k+2]!==b[k+2];
export function lettering(r,n,[normal,noActor,restored],[noText,neither,noHands],[empty,final]){
  assert(normal.equals(restored)&&normal.equals(final),'failed restoration');
  return [0,1].map(e=>{
    const rect=r.inside[e],bounds=[n,n,-1,-1];
    let words=0,glove=0,overlap=0,off=0,without=0,strong=0,actor=0,covered=0;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const k=3*((2*y+e)*n+x);
      const ink=differs(normal,noText,k),alone=differs(noHands,neither,k);
      const hand=differs(noText,neither,k);
      // At 952 the Statue affects a strip at the edge of both eyes.
      // It must not lose even one changed pixel behind the instruction.
      // Do not require the rest of the *scene* to be free of the Statue.
      const seen=differs(normal,noActor,k),behind=differs(noText,empty,k);
      if(seen||behind){
        actor++;
        if(!seen||!behind||ink||alone||differs(noActor,empty,k))covered++;
      }
      if(hand)glove++;
      if(alone)without++;
      if(!ink&&!alone)continue;
      if(ink)words++;
      if(hand)overlap++;
      if(x===0||y===0||x===n-1||y===n-1)off++;
      if(ink&&normal[k]>135&&normal[k+1]>130&&normal[k+2]>100)strong++;
      bounds[0]=Math.min(bounds[0],x);bounds[2]=Math.max(bounds[2],x);
      bounds[1]=Math.min(bounds[1],y);bounds[3]=Math.max(bounds[3],y);
    }
    const [l,t,u,b]=bounds,id='ink '+r.i+' '+e;
    assert(words>0&&without>0&&strong>0,id+' absent');
    eq(off,0,id+' border');
    // promptIn reports normalized corners rounded to 0.001. Use outward
    // integer bounds, expanded by half that rounding unit.
    const min=x=>Math.floor(n*(x-.0005)),max=x=>Math.ceil(n*(x+.0005));
    assert(l>=min(rect.across[0])&&u<=max(rect.across[1])&&t>=min(rect.down[0])&&b<=max(rect.down[1]),id+' bounds '+bounds);
    eq(covered,0,id+' Statue under cue');
    eq(overlap,0,id+' glove under cue');
    eq(words,without,id+' changed when gloves removed');
    return {words,strong,without,glove,overlap,actor,covered,bounds,off,right:n-1-u};
  });
}
function lobby(v,press,get){
  const s=at(v,'beam-on'),r=v.log[s.index];
  eq([s.index,s.step,r.t,r.player.room,r.actors[0].id,r.actors[0].lit,r.game.torch,r.torch.on],
     [880,36554,609,'lobby','statue',false,true,true]);
  // First match the drawn beam AND omitted-actor views to the saved full
  // visit. Removing the beam for these three extra frames is a visual
  // counterfactual, never a new flashlight input or a rules observation.
  eq(s.frames.map(f=>f.image.rgb),at(press,'beam-on').frames.map(f=>f.image.rgb));
  const on=get('beam-on'),off=get('dark-lobby'),back=get('relit-lobby');
  assert(on[0].equals(back[0]),'beam not restored');
  assert(!on[0].equals(off[0])&&!on[1].equals(off[1]),'beam had no effect');
  const meters=triple=>{
    const [a,b,c]=triple,checks=score(a,b,c,v.eye,s.head);
    const sensitivityTest=sensitivity(a,b,v.eye,checks.map(q=>q.grid));
    return checks.map((q,e)=>({strong:q.strong,head:q.headStrong,grid:q.grid,sensitivity:sensitivityTest[e]}));
  };
  const bright=meters(on),dark=meters(off);
  eq(bright.map(q=>[q.grid.changed,q.grid.clears]),[[401,true],[372,true]]);
  const change=apart(on[0],off[0],v.eye,[on[1],off[1]]);
  // session.js exposes the rules distance as far. It is not the direct
  // distance to the interpolated position supplied to the renderer.
  const pos=r.figures[0].at;
  eq([r.figures[0].name,r.figures[0].shown,pos.length],['statue',true,3]);
  const range=Math.hypot(pos[0]-r.head.x,pos[2]-r.head.z);
  assert(Number.isFinite(range)&&Number.isFinite(r.actors[0].far));
  return {pose:[r.head.x,r.head.z,r.head.yaw].map(round),at:pos,range,rulesRange:r.actors[0].far,
    steps:s.step,head:hash(s.head),rgb:[on[0],off[0],back[0]].map(b=>sha(b)),bright,dark,change};
}

export async function images(v,p,dir,press){
  const files=new Set(['visit.json.gz','observations.json.gz']),raw=new Map(),views=[],checks=[],black=[];
  const get=key=>{const a=raw.get(key);assert(a,key);return a;};
  const read=name=>{
    const f=join(dir,name);eq(realpathSync(f),resolve(f));assert(!files.has(name));
    files.add(name);return readFileSync(f);
  };
  let total=0;
  for(const s of v.shots){
    const r=v.log[s.index],a=await unpack(s,read,v.eye),id=s.label;
    total+=a.length;
    if(s.frames[0].omit||controls.includes(s.index)||s.index===880)raw.set(id,a);
    if(s.frames[0].omit)continue;
    views.push([id,s.index,s.frames[0].image.rgb]);
    if(a[0].every(x=>x===0))black.push(id);
    if(!p.payload.compare.includes(id))continue;
    const pair=score(a[0],a[1],a[2],v.eye,s.head);
    checks.push({id,t:r.t,stats:pair.map(q=>[q.changed,q.strong,q.headStrong,q.grid.changed,q.grid.clears])});
  }
  eq([...files].sort(),readdirSync(dir).sort());
  const win=v.mode==='center';
  eq([views.length,total,checks.length,black],win?[24,77,12,[]]:[14,24,5,['black']]);
  const result={views:hash(views),total,files:files.size,checks,black};
  if(!win)return result;
  const ink=controls.map(i=>{
    const r=v.log[i],name=r.label;
    const eyes=lettering(r,v.eye,get(name),get('words-'+name),get('guard-'+name));
    return {i,t:r.t,eyes};
  });
  for(const e of [0,1]){
    assert(ink.every(q=>q.eyes[e].glove>0),'no glove comparison for eye '+e);
    assert(ink[0].eyes[e].actor>0,'no Statue control at 952 in eye '+e);
  }
  // Make the removed-Statue and removed-glove views disagree under
  // one real letter. These are in-memory copies of the lossless RGB.
  const row=v.log[952],base=get(row.label),hands=get('words-'+row.label),guard=get('guard-'+row.label);
  const pixel=base[0].findIndex((b,i)=>b!==hands[0][i]);assert(pixel>=0);
  function alter(a){const b=Buffer.from(a);b[pixel]^=1;return b;}
  assert.throws(()=>lettering(row,v.eye,base,hands,[alter(guard[0]),guard[1]]),/Statue under cue/);
  assert.throws(()=>lettering(row,v.eye,base,[hands[0],alter(hands[1]),hands[2]],guard),/glove under cue/);
  const matched=lobby(v,press,get);
  return {...result,ink,matched,maskRejections:['Statue under cue','glove under cue']};
}

function negative(v,old,p){
  const row=v.log[953],copy=structuredClone(row),bad=[];
  function reject(name,run,stage){
    assert.throws(run,stage,name+' was not detected');bad.push(name);
  }
  reject('old edge',()=>measure(old.log[953]),/outside/);
  for(const e of [0,1]){
    const cut=structuredClone(row);cut.inside[e].whole=false;
    reject('clip '+e,()=>measure(cut),/outside/);
  }
  reject('wrong cue',()=>measure({...row,prompt:''}),/focus/);
  reject('stale timer',()=>measure({...v.log[979],prompt:row.prompt}),/focus/);
  copy.controls.right.axes[2]=.875;
  reject('turn',()=>fields(copy,row,0,0),/state/);
  reject('early tablet',()=>tablet(v.log[1003]),/tablet/);
  const eye=structuredClone(v.log[1004]);eye.boardState.eyes[1].worst=1.01;
  reject('tablet outside',()=>tablet(eye),/tablet edge/);
  const draw=structuredClone(at(v,'edge'));draw.frames[0].glError=1280;
  const replace=s=>({...v,shots:v.shots.map(old=>old.label===s.label?s:old)});
  reject('GL error',()=>schedule(replace(draw),p),/draw/);
  if(v.mode==='center'){
    const dark=structuredClone(at(v,'dark-lobby'));
    dark.frames[0].torch.on=true;
    reject('unchanged light',()=>schedule(replace(dark),p),/beam/);
    const restored=structuredClone(at(v,'guard-edge'));
    restored.frames[1].omit.words=true;
    reject('missing text restore',()=>schedule(replace(restored),p),/masks/);
  }
  return bad;
}
export async function verify(first,priorCenter,priorFixed,center,fixed){
  const {v:press}=baseline(first,'press'),build=await candidate(),{api}=await engine();
  const all=[],results=[];
  try{
    for(const [mode,dir,prior] of [['center',center,priorCenter],['fixed',fixed,priorFixed]]){
      const {v,plan:p,visit,observations}=load(dir,mode),base=baseline(prior,mode);
      const net=network(v,build),state=unchanged(v,p,base,press);
      const {ordinary,extra,gloves}=schedule(v,p);
      const replay=await playOffice(api,p);
      const timing=packets(ordinary,p,replay),rules=outcomes(v,p,replay);
      if(mode==='center')eq(ending(v).report,ending(press).report);
      const pixels=await images(v,p,dir,press),rejected=negative(v,base.v,p);
      if(pixels.maskRejections)rejected.push(...pixels.maskRejections);
      results.push({mode,visit,observations,program:v.program,locator:v.locator,commands:v.commands,net,
        state,timing,extra,gloves,rules,pixels,rejected});all.push(v);
    }
    eq(results.map(r=>r.rules.lit),[443,71]);
    for(const k of ['edge','restored','lowered'])eq(rgb(all[0],k),rgb(all[1],k),k);
    for(let i=0;i<1006;i++){
      fields(all[0].log[i],all[1].log[i],all[0].log[2].clock,all[1].log[2].clock);
      for(const key of ['board','inside'])eq(all[0].log[i][key],all[1].log[i][key]);
    }
    const {summary,card,version}=all[0];return {summary,card,version,pins,results};
  }finally{build.site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,7);
  const report=await verify(...process.argv.slice(2));
  console.log(JSON.stringify(report));console.log('Verified recorder and light',hash(report));
}
