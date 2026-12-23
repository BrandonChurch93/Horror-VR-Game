// R635: compare two complete title-start nights, not staged shots.
// node tools/lib/tent-lower-pair.mjs PREFIX PACKAGE_LOG [brief lean ...]
// PACKAGE_LOG is stdout from tent-lower-build.mjs package ... compare ...
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,hz} from './listener-walk.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {media} from './static-night-package.mjs';
import {open} from './tent-eyes.mjs';
import {stock} from './tent-sight.mjs';
import {exits} from './tent-pull.mjs';
import {game,unchanged} from './tent-lower-build.mjs';
import {model} from './gauntlet-build.mjs';
const eq=assert.deepStrictEqual,hex=/^[a-f0-9]{64}$/,abs=Math.abs;
const old=.24554463615326727,low=.30,border=.046039619278737676,fade=.025;
export const trial={game,tree:'c729876fb021b647968c5d2e8908fafc600ba65c',
  asset:'assets/index-CKiVo4ju.js',js:'f444da80680f413ee2276965b9d8425464b01562a4adec719ef5ebf68b5d861c',
  html:'258999ef36556f84b56335946e9c46c1c7831b45757fd74948ffcbecc7ac16dd',
  files:133,manifest:'866698b407787bd4c0167ee4e04d204723e90c8b42f6f6a9e547c7f17a754fbb'};
export const cases=['brief','down','lean','ahead','short','quiet',...exits];
const without=(a,...field)=>Object.fromEntries(Object.entries(a).filter(([k])=>!field.includes(k)));
export function receipts(path){
  eq(realpathSync(path),resolve(path));
  const lines=read(path,'utf8').split('\n');
  function load(key,pin){
    const tag=key+' receipt ',raw=lines.filter(l=>l.startsWith(tag));eq(raw.length,1);
    const {summary,rows}=JSON.parse(raw[0].slice(tag.length));
    eq([summary,hash(rows),rows.length],[pin,pin.manifest,pin.files]);
    const files=new Map();
    for(const [name,length,digest,type] of rows){
      assert(!files.has(name)&&hex.test(digest)&&Number.isSafeInteger(length)&&length>0);
      eq(media(name),type);files.set(name,{b:{length},hash:digest,type});
    }
    eq(files.get('index.html').hash,summary.html);
    eq(files.get(summary.asset).hash,summary.js);
    const glove=files.get('props/gauntlet.glb');
    eq([glove.b.length,glove.hash],[116004,model]);
    const same=rows.filter(([p])=>p!==summary.asset&&p!=='index.html');
    eq([same.length,hash(same.map(([p,,h])=>[p,h]))],[131,unchanged]);
    return {summary,files,site:{asset:summary.asset},same};
  }
  const a=load('Stock',stock),b=load('Trial',trial);
  eq(a.same,b.same);return [a,b];
}
// When the shell is taken down it clears its index, placement and flag
// but retains its last dimensions. Restrict that allowance to AFTER H12.
function packet(r,i,under,seen){
  const {hide,board,inside,...rest}=r;
  let out=rest;
  if(i===0){
    // The two glove meshes can still be arriving on the title callback.
    eq([rest.i,rest.phase],[0,'title']);assert(['blocks','gloves'].includes(rest.gloves));
    eq(rest.drawn.drawn,rest.gloves);
    out=without(out,'gloves','drawn','draws');out.fit=without(rest.fit,'lowest','curls');
    eq(rest.draws.error,0);
  }
  if(!seen)return {...out,hide,board,inside};
  const soft=under===old?border:fade;
  eq([hide.under,hide.i,hide.soft.under,hide.over],[under,hide.on?11:-1,soft,.2301980963936881]);
  assert(abs(hide.tall-hide.over-under)<1e-12);
  const shape={...without(hide,'tall','under'),soft:without(hide.soft,'under')};
  if(!hide.on){
    eq([hide.at,hide.place],[null,null]);
    return {...out,hide:shape,board,inside};
  }
  eq([r.player.hidden,r.game.phase,r.lines,r.views],['H12','hidden',['Left grip on the edge, drawn aside: get out'],2]);
  eq([board.fits,board.small,board.wall,board.wide,board.high],[true,1,'front',.375,.09375]);
  // Panel hangs a centimetre below the *end* of the lower fade.
  assert(abs(board.y+under+soft-1.2715407445679952-old-border)<1e-12);
  assert(abs(board.y+board.high/2+under+soft+.01-1.62)<1e-6);
  eq(inside.length,2);
  for(const eye of inside){
    eq([eye.ahead,eye.whole],[true,true]);
    for(const [a,b] of [eye.across,eye.down])assert(0<=a&&a<b&&b<=1);
  }
  return {...out,hide:shape,board:without(board,'y'),
    inside:inside.map(q=>without(q,'down','across'))};
}
function photograph(s,v){
  const r=v.log[s.index],part=s.part;
  eq(s.frames.length,part?3:1);
  if(!part){
    eq([s.frames[0].gl,s.display.frame,s.frames[0].draws,s.display.identical],
      [s.display.gl,r.count,r.draws,s.ink?true:null]);
  }else{
    eq(s.frames.map(f=>f.mask),[0,part,0]);
    eq(s.frames[0].gl,s.frames[2].gl);eq(s.frames[0].image.raw,s.frames[2].image.raw);
  }
  const frames=s.frames.map(f=>{
    eq([f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
      [r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines]);
    eq([f.draws.error,f.draws.omit,r.views,r.game.steps,r.clock],[0,false,2,s.step,s.clock]);
    assert(f.draws.canvas>0);
    eq(f.gl.map(q=>[q.eye,q.x,q.y,q.width,q.height]),[['left',0,0,640,640],['right',640,0,640,640]]);
    assert(hex.test(f.image.raw)&&hex.test(f.image.rgb));
    return without(f,'gl','image','hide');
  });
  let panel=null;
  if(s.ink){
    const {pose,texture,size,eyes}=s.ink;
    eq(pose[0].matrix.slice(12,15),[r.board.x,r.board.y,r.board.z]);
    eq(eyes.length,2);eq(size,[.9,.225]);
    const matrix=pose[0].matrix.slice();matrix[13]=0;
    panel={texture,size,pose:[{...pose[0],matrix},...pose.slice(1)]};
  }
  return {top:without(s,'frames','display','ink'),display:s.display&&without(s.display,'gl'),frames,panel};
}
function conduct(v,key,p){
  const exit=exits.includes(key),short=['short','quiet','soon','late'].includes(key),lost=exit&&!short;
  const n=v.interruption,log=v.log.filter(r=>r.i!==null);
  eq([n.t,n.phase,n.result.win,n.result.caughtBy,n.result.jobs,n.result.faultsAtEnd],
    [lost?689.25:719.75,lost?'caught':'dawn',!lost,lost?'statue':null,['J1','J12','J6'],[]]);
  eq([v.device,v.eye,v.first.seed,v.final.phase,v.beats.length],['Meta Quest 3',640,32,'title',lost?2758:2880]);
  const hand=log.filter(r=>r.game.holding===15),release=log.find(r=>r.throw?.thing===15);
  eq([hand.length,hand[0].game.steps,hand.at(-1).game.steps,release.game.steps,release.pickup.air],[23,39315,39337,39338,true]);
  for(const r of hand)eq([r.pickup.code,r.pickup.takes,r.carried.carries,r.copy.kind],['N16','a gauntlet','N16','gauntlet']);
  const fixed=[],covers=[],hits=[],leaves=[],contact=[];
  for(const b of v.beats){
    eq(b.track.map(a=>a.id),['statue','lamp','listener']);
    for(const e of b.events){
      const t=b.step/hz;
      if(e.type==='fixed')fixed.push([t,e.job]);
      if(e.type==='hide')covers.push([t,e.hide]);
      if(e.type==='thrown')hits.push([t,e.what,e.x,e.y]);
      if(e.type==='unhide'&&b.step>39480)leaves.push(t);
      if(['hunt','caught'].includes(e.type)&&b.step>=40635)contact.push([t,e.type,e.who]);
    }
  }
  eq(fixed,[[46,'J1'],[376,'J12'],[618.75,'J6']]);
  eq(covers,[[52.25,'H7'],[381.75,'H23'],[658,'H12']]);
  eq(hits,[[656.5,'N16',short?12.83:13.30,24.43]]);
  const part=v.beats.filter(b=>b.step>=39300&&b.step<=40410);
  const mode=b=>[b.track[2].mode,b.track[2].last];
  const changes=part.filter((b,i)=>!i||mode(b).join()!==mode(part[i-1]).join()).map(b=>[b.step/hz,...mode(b)]);
  eq(changes,[[655,'patrol',403],...short?[]:[[656.5,'hunt',4715],[661.25,'search',4715],[671.25,'patrol',4715]]]);
  const near=part.find(b=>b.step===40200),listener=near.track[2];
  if(!short){
    eq([listener.mode,near.phase],['search',key==='before'?'free':'hidden']);
    if(!exit)eq(+listener.direct.toFixed(2),2.2);
  }
  const at=k=>log.find(r=>r.game.steps===k);
  eq([at(39406).game.phase,at(39481).player.hidden],['entering','H12']);
  let stroke=null;
  if(exit){
    const {t,request,free}=p,held=at(t.closes),partial=at(t.full-1),full=at(t.full);
    eq([at(t.closes-1).edge.held,held.edge.held,held.edge.d,held.pulses,held.edge.code],[false,true,0,5,'H12']);
    eq([partial.edge.held,partial.pulses,full.edge.held,full.edge.d,full.pulses,at(t.opens).edge.held],[true,5,true,.15,6,false]);
    assert(partial.edge.d>0&&partial.edge.d<full.edge.need);
    eq([at(request).game.phase,at(free).game.phase,at(free).player.hidden,at(free+30).veil.dark],['exiting','free',null,0]);
    eq(leaves,[(free-1)/hz]);eq(log.at(-1).player.hidden,null);
    stroke={closed:t.closes,partial:partial.edge.d,full:t.full,opens:t.opens,request,free,unhide:leaves[0]};
  }else{
    eq(leaves,[]);eq(log.at(-1).player.hidden,'H12');
  }
  if(lost)eq(contact,[[689,'hunt','statue'],[689.25,'caught','statue']]);
  const look=at(40201);
  return {hits,changes,at670:{phase:near.phase,mode:listener.mode,direct:listener.direct,path:listener.path,
    head:look?.head,drawn:look?.figures[2].at},stroke,contact,outcome:n.phase,end:n.t};
}
export function compare(prefix,key,builds){
  assert(cases.includes(key));const [a,b]=builds.map((t,i)=>open(prefix+(i?'-trial-':'-stock-')+key,key,t.summary));
  const [x,y]=[a.v,b.v];
  for(const [i,v] of [x,y].entries())eq(network(v,builds[i]),{requests:124,distinct:123});
  const top=v=>without(v,'script','summary','requests','log','beats','shots');
  eq(top(x),top(y),key+' root');eq(x.beats,y.beats,key+' all rules, events, sounds and actors');
  eq([x.log.length,x.shots.length],[y.log.length,y.shots.length]);
  let seen=false,inside=0,bottom=0;
  for(const [i,r] of x.log.entries()){
    const t=y.log[i];seen||=r.hide.on&&r.hide.i===11;
    const first=packet(r,i,old,seen),second=packet(t,i,low,seen);
    eq(first,second,key+' callback '+i);
    if(r.hide.i===11){
      inside++;bottom=Math.max(bottom,...t.inside.map(l=>l.down[1]));
    }
  }
  assert(seen&&inside>0);
  const changed=[],outside=[],live=[];
  for(const [i,s] of x.shots.entries()){
    const t=y.shots[i],r=x.log[s.index];
    eq(photograph(s,x),photograph(t,y),key+' sample '+s.label);
    const delta=s.frames[0].image.rgb!==t.frames[0].image.rgb;
    if(s.part){
      if(s.part==='bare')eq(s.frames.map(f=>f.image),t.frames.map(f=>f.image),'same room and Listener behind the shell');
      continue;
    }
    live.push(s.label);
    if(r.hide.i!==11){
      outside.push(s.label);eq(delta,false,key+' changed outside H12 '+s.label);
    }
    if(delta)changed.push(s.label);
    else eq([s.display.gl,s.frames[0].image],[t.display.gl,t.frames[0].image]);
  }
  assert(outside.includes('step-39338')&&outside.includes('end-240')&&changed.length);
  return {key,before:a.visit,after:b.visit,inputs:y.commands,program:y.program,initial:[x.log[0].gloves,y.log[0].gloves],
    packets:y.log.length,callbacks:y.beats.length,inside,bottom,stereo:live.length,outside:outside.length,
    layers:y.shots.length-live.length,changed:changed.length,diff:changed,facts:conduct(y,key,b.p)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [prefix,receipt,...keys]=process.argv.slice(2),builds=receipts(receipt);
  const rows=[];
  for(const key of keys.length?keys:cases){
    const r=compare(prefix,key,builds);rows.push(r);console.log('Pair',JSON.stringify(r));
  }
  const totals={};
  for(const k of ['packets','callbacks','inside','stereo','outside','layers','changed'])totals[k]=rows.reduce((s,r)=>s+r[k],0);
  console.log('Totals',JSON.stringify(totals));console.log('Verified',rows.length,hash(rows));
}
