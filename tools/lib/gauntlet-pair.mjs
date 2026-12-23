// R629-632. Offline check of two builds against identical controller inputs.
// node tools/lib/gauntlet-pair.mjs PREFIX OLD_RECEIPT NEW_RECEIPT [case ...]
// Use the stock and trial receipts printed by gauntlet-build package ... compare.
// This also accepts stock480.json, which keeps the rows in insertion order.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {byName,media} from './static-night-package.mjs';
import {hash,hz} from './listener-walk.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {load,visits,original} from './gauntlet-lure.mjs';
import {trial} from './gauntlet-stage.mjs';
import {model} from './gauntlet-build.mjs';
import {load as turned,turns} from './gauntlet-turn.mjs';
const eq=assert.deepStrictEqual,hex=/^[0-9a-f]{64}$/;
export function reopen(path,pin){
  eq(realpathSync(path),resolve(path));
  const data=JSON.parse(read(path)),rows=(data.rows??data.files).slice().sort(byName);
  eq([data.summary,rows.length,hash(rows)],[pin,pin.files,pin.manifest]);
  const files=new Map();
  for(const [name,length,digest,type] of rows){
    assert(!files.has(name)&&Number.isSafeInteger(length)&&length>0&&hex.test(digest));
    eq(media(name),type);files.set(name,{b:{length},hash:digest,type});
  }
  eq(files.get(pin.asset).hash,pin.js);eq(files.get('index.html').hash,pin.html);
  if(pin.game===trial.game){
    const f=files.get('props/gauntlet.glb');eq([f.hash,f.b.length],[model,116004]);
  }else assert(!files.has('props/gauntlet.glb'));
  return {summary:pin,files,site:{asset:pin.asset}};
}
const without=(x,...names)=>Object.fromEntries(Object.entries(x).filter(([key])=>!names.includes(key)));
function checkDraw(x){
  const {canvas,other,skipped,...rest}=x;
  for(const n of [canvas,other,skipped])assert(Number.isInteger(n)&&n>=0);
  eq(rest.error,0);return rest;
}
// The allocator can still be loading the glove meshes on the FIRST title
// callback. Do not ignore a single hand field during a playable frame.
function stable(r,i,kind){
  let {copy,draws,...out}=r;
  if(copy){
    // If it was never released the display copy still follows the hand
    // on the game's dawn and title stages. Compare the room AND transform.
    const stage=r.game.holding===15&&({dawn:'lobby',title:'office'})[r.phase];
    eq([copy.code,copy.kind,copy.room],['N16',kind,stage||'armour']);
    copy=without(copy,'kind');
  }
  if(i===0){
    eq([out.i,out.phase],[0,'title']);assert(['blocks','gloves'].includes(out.gloves));
    eq(out.drawn.drawn,out.gloves);
    out=without(out,'gloves','drawn');out.fit=without(out.fit,'lowest','curls');
  }
  return {...out,copy,draws:checkDraw(draws)};
}
function frame(s,v){
  eq(s.frames.length,1);const f=s.frames[0],r=v.log[s.index];
  eq([f.mask,f.gl,f.draws,f.draws.omit,f.draws.error,f.frame,r.views,r.clock,r.game.steps],
    [0,s.display.gl,r.draws,false,0,s.display.frame,2,s.clock,s.step]);
  eq([r.count,s.display.identical],[f.frame,null]);assert(f.draws.canvas>0);
  eq(f.gl.map(q=>[q.eye,q.x,q.y,q.width,q.height]),[['left',0,0,640,640],['right',640,0,640,640]]);
  for(const k of ['rgb','raw','webp'])assert(hex.test(f.image[k]));
  return [without(s,'display','frames'),without(s.display,'gl'),without(f,'gl','image','draws')];
}
function conduct(v,key){
  const lost=key==='early',later=key==='watch',hold=['flap','carry'].includes(key);
  const no=['stock','open'].includes(key),still=['fall','drop'].includes(key);
  const long=['reach','right'].includes(key),short=['short','quiet'].includes(key);
  const log=v.log.filter(r=>r.i!==null),n=v.interruption;
  const hand=log.filter(r=>r.game.holding===15),first=lost?37515:39315;
  eq([n.t,n.phase,n.result.win,n.result.caughtBy,n.result.jobs,n.result.faultsAtEnd],
    [lost?626:719.75,lost?'caught':'dawn',!lost,lost?'statue':null,['J1','J12','J6'],[]]);
  eq([v.device,v.eye,v.first.seed,v.final.phase,v.beats.length],['Meta Quest 3',640,32,'title',lost?2505:2880]);
  eq(hand.length,no?0:hold?144:23);
  if(hand.length){
    eq(hand[0].game.steps,first);
    for(const r of hand)eq([r.pickup.code,r.pickup.takes,r.carried.carries],['N16','a gauntlet','N16']);
  }
  const release=log.find(r=>r.throw?.thing===15),fly=log.filter(r=>r.pickup?.air);
  if(no||hold){eq(release,undefined);eq(fly.length,0);}
  else{
    eq([release.game.steps,release.game.holding,release.pickup.air],[first+23,-1,true]);
    eq(release.throw.speed===0,still);eq(fly[0].game.steps,first+23);
  }
  const hits=[],fixed=[],covers=[];
  for(const b of v.beats){
    eq(b.track.map(a=>a.id),['statue','lamp','listener']);
    for(const e of b.events){
      if(e.type==='fixed')fixed.push([b.step/hz,e.job]);
      if(e.type==='hide')covers.push([b.step/hz,e.hide]);
      if(e.type==='thrown'){
        const q=b.input.throws;eq(q.length,1);
        eq([q[0].i,e.what,e.x,e.y],[15,'N16',+q[0].x.toFixed(2),+q[0].y.toFixed(2)]);
        eq(b.pickup.at,[q[0].x,0,q[0].y]);hits.push([b.step/hz,...b.pickup.at]);
      }
    }
  }
  eq(fixed,[[46,'J1'],[376,'J12'],[618.75,'J6']]);
  eq(covers,[[52.25,'H7'],[381.75,'H23'],...lost?[]:[[later?659:658,'H12']]]);
  const entry=log.find(r=>r.game.steps>37000&&r.game.phase==='entering')?.game.steps;
  const hidden=log.find(r=>r.player?.hidden==='H12')?.game.steps;
  eq([entry,hidden],lost?[undefined,undefined]:[later?39466:39406,later?39541:39481]);
  eq([log.at(-1).pickup.air,log.at(-1).player.hidden],[lost,lost?null:'H12']);
  const rounded=hits.map(t=>t.map(x=>+x.toFixed(2)));
  eq(rounded,lost||hold||no?[]:still?[[656.25,11.58,0,28.27]]:
    [[656.5,long?13.30:short?12.83:11.73,0,later?24.42:24.43]]);
  // witness is the Lamplighter. track[2] is the Listener. Keep the
  // game's path, straight-line and cover distances separately labelled.
  const part=v.beats.filter(b=>b.step>=(lost?37500:39300)&&b.step<=40410);
  const mode=b=>[b.track[2].mode,b.track[2].last];
  const changes=part.filter((b,i)=>!i||mode(b).join()!==mode(part[i-1]).join())
    .map(b=>[b.step/hz,...mode(b)]);
  eq(changes,[[lost?625:655,'patrol',403],...long?[[656.5,'hunt',4715],[661.25,'search',4715],[671.25,'patrol',4715]]:[]]);
  const nearest=part.reduce((a,b)=>b.track[2].direct<a.track[2].direct?b:a),a=nearest.track[2];
  if(long){
    const near=part.find(b=>b.step===40200);eq([near.phase,near.track[2].mode],['hidden','search']);
    eq(+near.track[2].direct.toFixed(2),2.20);
    assert(near.sounds.some(x=>x.what==='creature'&&x.who==='listener'&&x.mode==='search'));
  }
  return {first:hand[0]?.game.steps,held:hand.length,release:release?.game.steps,speed:release?.throw.speed,
    hits,entry,hidden,changes,closest:[nearest.step/hz,a.direct,a.path,a.fromCover],result:n.phase,end:n.t};
}
export function compare(prefix,key,stock,now){
  const a=load(prefix+'-stock-'+key,key,original),b=load(prefix+'-trial-'+key,key,trial);
  const x=a.v,y=b.v;
  eq(network(x,stock),{requests:123,distinct:122});eq(network(y,now),{requests:124,distinct:123});
  const top=v=>without(v,'summary','script','requests','log','beats','shots');
  eq(top(x),top(y),key+' root');eq(x.beats,y.beats,key+' all rules, sounds, events and actors');
  eq([x.log.length,x.shots.length],[y.log.length,y.shots.length]);
  for(const [i,r] of x.log.entries()){
    eq(stable(r,i,'clang'),stable(y.log[i],i,'gauntlet'),key+' packet '+i);
  }
  const diff=[];
  for(const [i,s] of x.shots.entries()){
    const t=y.shots[i];eq(frame(s,x),frame(t,y),key+' shot '+s.label);
    if(s.frames[0].image.rgb!==t.frames[0].image.rgb)diff.push(s.label);
    else eq([s.frames[0].image,s.display.gl],[t.frames[0].image,t.display.gl]);
  }
  if(key==='watch')eq(diff,y.shots.slice(0,25).map(s=>s.label));
  const facts=conduct(y,key);
  return {key,initial:[x.log[0].gloves,y.log[0].gloves],before:a.visit,after:b.visit,program:y.program,inputs:y.commands,
    packets:y.log.length,callbacks:y.beats.length,stereo:y.shots.length,changed:diff.length,diff,facts};
}
export function look(prefix,key,now){
  const ref=key==='right'?'reach':'short',a=load(prefix+'-trial-'+ref,ref,trial),b=turned(prefix+'-trial-'+key,key);
  eq(network(b.v,now),{requests:124,distinct:123});
  const {v}=b;for(const s of v.shots)frame(s,v);
  // Look input changes; no teleport, hand, light, thrown position or
  // enemy path is permitted to move in response to this new photograph.
  const events=v=>v.beats.map(r=>[r.step,r.phase,r.input.x,r.input.y,r.input.flash,r.pickup,r.track,r.events,r.sounds]);
  eq(events(a.v),events(v),key+' turns must preserve the route and all three creatures');
  eq(v.interruption.result,a.v.interruption.result);
  const head=v.log.find(r=>r.game.steps===40201).head;
  eq([head.x,head.z,Math.round(head.yaw),Math.round(head.pitch)],[14.6,28,48,-12]);
  return {key,visit:b.visit,head,facts:conduct(v,key)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,oldPath,newPath,...select]=process.argv.slice(2);
  const stock=reopen(oldPath,original),now=reopen(newPath,trial);
  const list=select.length?select:visits,pairs=[];
  for(const key of list){
    if(turns.includes(key)){console.log('Look',JSON.stringify(look(prefix,key,now)));continue;}
    assert(visits.includes(key));const r=compare(prefix,key,stock,now);
    pairs.push(r);console.log('Pair',JSON.stringify(r));
  }
  if(!select.length)eq(pairs.map(p=>p.key),visits);
  console.log('Verified',pairs.length,hash(pairs));
}
