// R500. No browser in this reader. Check the original observations against
// the post-encoding records and match each lossless frame to its GL probe.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,realpathSync,lstatSync} from 'node:fs';
import {resolve,join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {isDeepStrictEqual as same} from 'node:util';
import sharp from 'sharp';
import {unpack} from './van-xr-pixels.mjs';
import {driver} from './van-xr-live.mjs';
import {map,sha,hash} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';
import {cases,old,route} from './restart-beam-live.mjs';
const eq=assert.deepEqual;
const hex=s=>typeof s==='string'&&/^[0-9a-f]{64}$/.test(s);
const noHash=({image,...s})=>s.frames?{...s,frames:s.frames.map(noHash)}:s;
const d=(p,q)=>Math.hypot(...p.map((x,i)=>x-q[i]));
const close=(p,q,tol=1e-6)=>assert(d(p,q)<tol,JSON.stringify([p,q]));
const changes=(a,b)=>[...new Set([...Object.keys(a),...Object.keys(b)])].filter(k=>!same(a[k],b[k])).sort();
const delta=(a,b)=>a.map((x,k)=>x-b[k]);
const unit=p=>p.map(x=>x/Math.hypot(...p));
const start=[map.start.x,map.start.y];
export async function inspect(dir,name){
  const folder=join(dir,name),files=[];
  const get=f=>{
    const p=join(folder,f);
    eq(realpathSync(p),resolve(p));assert(lstatSync(p).isFile()&&!files.includes(f));
    files.push(f);return readFileSync(p);
  };
  const raw=get('visit.json.gz'),early=get('observations.json.gz');
  const v=JSON.parse(gunzipSync(raw)),o=JSON.parse(gunzipSync(early));
  eq({...v,shots:v.shots.map(noHash)},o,'capture before and after lossless encoding');
  eq(v.name,name);eq({setup:v.setup,query:v.query},route(name));
  const {summary:m,stop,script,failed,blocked,errors,requests,iwer}=v;
  eq([stop,script,failed,blocked,errors,iwer],[null,m.js,[],[],[],driver]);
  assert(v.card.includes('SwiftShader')&&hex(m.manifest)&&hex(m.js)&&hex(m.html));
  const requestsByKey=new Map();
  for(const r of requests){
    const url=r.key==='index.html'?'/?'+new URLSearchParams(v.query):'/'+r.key;
    eq([r.url,r.method,r.status,r.rejected],[url,'GET',200,null]);assert(r.n>0&&hex(r.hash));
    if(requestsByKey.has(r.key))eq(r.hash,requestsByKey.get(r.key));
    requestsByKey.set(r.key,r.hash);
  }
  eq(requestsByKey.get('index.html'),m.html);
  eq(requests.filter(r=>r.key===m.asset).map(r=>r.hash),[m.js]);
  const frames=new Map(),images=[];
  let last=-1;
  for(const s of v.shots){
    assert(s.index>last&&Number.isInteger(s.index)&&!frames.has(s.label));
    assert(/^[a-z0-9-]+$/.test(s.label));last=s.index;
    const row=v.rows[last];eq([row.kind,row.label],[s.kind,s.label]);
    let px,h;
    if(s.kind==='xr'){
      eq(s.frames.length,1);[px]=await unpack(s,get,v.setup.eye);h=s.frames[0].image;
    }else{
      const {width:w,height:hgt,image}=s;
      eq([s.kind,w,hgt],['flat',1280,720]);h=image;assert(hex(h.raw));
      const b=get(s.label+'.webp');eq(sha(b),h.webp);
      const im=sharp(b,{failOn:'warning',limitInputPixels:w*hgt});
      const md=await im.metadata();eq([md.format,md.width,md.height,md.depth],['webp',w,hgt,'uchar']);
      px=await im.removeAlpha().raw().toBuffer();eq(sha(px),h.rgb);eq(px.length,w*hgt*3);
      const probe=i=>[...px.subarray(i*3,i*3+3)];
      eq([probe((hgt-1)*w),probe((hgt/2-1)*w+w/2)],[s.corner,s.centre]);
    }
    frames.set(s.label,px);
    images.push({label:s.label,kind:s.kind,rgb:h.rgb,black:!px.some(x=>x!==0)});
  }
  eq(files.sort(),readdirSync(folder).sort());
  return {v,frames,images,pin:{name,visit:sha(raw),observations:sha(early),images:images.length,
    signature:hash(images),requests:requestsByKey.size,loaded:hash([...requestsByKey].sort())}};
}

// Compare pixels without relying on the average colour of a dark scene.
// No threshold is used for the identity tests. The extra 8-code count is
// descriptive only, not a test of what a player can perceive.
export function difference(a,b){
  eq(a.length,b.length);
  let changed=0,larger=0,absolute=0,highest=0,sumA=0,sumB=0;
  for(let i=0;i<a.length;i+=3){
    let peak=0;
    for(let j=i;j<i+3;j++){
      const x=Math.abs(a[j]-b[j]);peak=Math.max(peak,x);absolute+=x;
      sumA+=a[j];sumB+=b[j];
    }
    highest=Math.max(highest,peak);
    if(peak)changed++;
    if(peak>=8)larger++;
  }
  return {pixels:a.length/3,changed,larger,highest,absolute,mae:absolute/a.length,
    means:[sumA/a.length,sumB/b.length]};
}

// An input for the rule at t=0 is sampled BEFORE the first body step.
// The pose delivered by the first frame after it is a separate observation.
const staleFields=['fh','ftall','fup','fx','fy'];
const oldHand=from=>from==='right'||from==='left';
const beam=p=>[p.beam,p.from,p.hand];
const reset=[null,null,null];
const spot=p=>[p.on,p.pos,p.aim];
const look=b=>[b.input.fx,b.input.fy];
const row=(v,k)=>{const a=v.rows.filter(r=>r.label===k);eq(a.length,1,k);return a[0];};
const prior=v=>v.beats.slice(0,-3);
const next=v=>v.beats.slice(-3);
const firstPose=v=>row(v,v.setup.first?'restart':'one');
const section=v=>v.rows.slice(v.rows.indexOf(row(v,'restart')));
const emit=(name,line)=>console.log(name,JSON.stringify(line));
function checkKeys(v){
  const {from,to,release,walk}=v.setup,keys=[];
  const pair=(code,a,b,p='night')=>keys.push(['keydown',code,true,false,p,a],['keyup',code,true,false,'night',b]);
  if(from==='keys'){
    const k=row(v,'begin').clock.steps;
    pair('Enter',k,k,'title');pair('KeyW',k,k+walk);pair('KeyF',k+release,k+release);
  }
  if(to==='keys'){
    const k=row(v,'restart').clock.steps;
    pair('Enter',k,k,'title');pair('KeyW',k+1,k+31);
  }
  eq(v.keys,keys);
}
function checkPads(v){
  const {from,to,first,walk,height}=v.setup;
  const side=from==='fresh'?to:from;
  const rows=v.rows.filter(r=>r.kind==='xr');
  if(!oldHand(side)){eq(rows,[]);return [];}
  const pulled=[];
  for(const r of rows){
    const {label,xr,left,right}=r;
    eq([xr.light,xr.views,xr.wish.hands],[side,2,2]);eq(r.spot,xr.torch);
    const head=xr.head;close([head.y],[height]);
    const down=label==='begin'||label==='restart'||(label==='switch'&&from==='left');
    const walking=r.phase==='night'&&(r.seed===v.setup.seed?xr.steps>0&&xr.steps<=walk:xr.steps>1);
    eq(left.axes,[0,walking?-1:0]);eq(right.axes,[0,0]);
    for(const hand of ['left','right']){
      const c=r[hand];
      eq(c.buttons,[+(down&&hand===side),0,0,0,0,0,0],label+' '+hand);
      if(c.buttons[0])pulled.push(label);
    }
    if(label==='restart')eq([r.n,xr.steps],[first,first]);
  }
  const expected=from==='fresh'?[]:from==='left'?['begin','switch']:['begin'];
  if(to!=='keys')expected.push('restart');
  eq(pulled,expected);
  if(to!=='keys'){
    const a=row(v,'restart'),c=a[side];
    close(c.pos,[side==='left'?-.26:.26,height-.26,-.32]);
    const yaw=7*Math.PI/360,pitch=-4*Math.PI/360;
    close(c.rot,[Math.cos(yaw)*Math.sin(pitch),Math.sin(yaw)*Math.cos(pitch),
      -Math.sin(yaw)*Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)]);
    close([a.xr.veil.dark],[1-first/v.setup.hz/XR.dark.cut]);
  }
  return pulled;
}
function checkPrior(v){
  const {from,seed,hz,per,release,late,walk,end,black}=v.setup,beats=prior(v);
  if(from==='fresh'){eq([v.history,beats],[[],[]]);return null;}
  const h=v.history[0],caught=v.changes[2],report=v.changes[3],last=beats.at(-1);
  eq([v.history.length,h.night,h.seed,h.reason,h.caughtBy,h.win,h.jobsFixed],[1,1,seed,'caught','statue',false,0]);
  eq([h.endT,caught.result.endT,last.t],[59,59,59]);
  eq([last.done,last.events,beats.length],[true,[{type:'caught',who:'statue'}],h.endT*hz/per+1]);
  eq([caught.result.caughtBy,report.result,caught.inputs,report.inputs],['statue',caught.result,beats.length,beats.length]);
  eq([caught.person.steps,report.person.steps,report.clock.steps-caught.clock.steps],[last.steps+1,last.steps+1,end]);
  eq(last.sounds.slice(-2).map(s=>s.what),['scream','catch hit']);
  eq(row(v,'restart').report,h.line);
  for(const [i,b] of beats.entries()){
    eq([b.seed,b.steps,b.rule,b.t,b.done],[seed,i*per,Math.min(i+1,beats.length-1),i*per/hz,i===beats.length-1]);
    eq(b.input.pace,i>0&&b.steps<=walk?'walk':'still');
    eq(b.input.flash,from==='keys'?b.steps<=release:from!=='left'||b.steps<=late);
  }
  const pos=beats[walk/per].at.slice(0,2);
  close([d(start,pos)],[5]);
  for(const b of beats.slice(walk/per))eq(b.at.slice(0,2),pos);
  const held=beats.filter(b=>b.statue.lit);
  eq(held.map(b=>b.t),[55,55.25,55.5,55.75,56]);
  for(const b of held)eq(b.statue.position,held[0].statue.position);
  assert(d(held[0].statue.position,beats[release/per+1].statue.position)>0);
  if(oldHand(from)){
    const court=row(v,'court'),r=row(v,'report');
    eq([court.xr.steps,court.player.room,r.phase,r.report,r.xr.veil.dark],[walk,'sculpture','title',h.line,0]);
    eq(r.person,report.person);
    eq([r.person.torch.on,!!r.person.beam,!!r.person.from,!!r.person.hand],[from==='right',true,true,true]);
    for(const [label,steps] of [['held',release],['turn',release+per+1],['closer',late],['switch',late+1]]){
      const a=row(v,label);eq([a.phase,a.person.steps,a.player.room],['night',steps,'sculpture']);
    }
    const turn=row(v,'turn'),stop=row(v,'held');
    const rad=x=>x*Math.PI/360;
    for(const [r,deg] of [[turn,-68],[stop,-20]])close(r[from].rot,[0,Math.sin(rad(deg)),0,Math.cos(rad(deg))]);
    eq(beam(turn.person),beam(report.person));
    eq(row(v,'approach-'+(last.steps+1)).phase,'caught');
    for(const k of [12,24,42,60,black-1,black+1,2*hz,end-1]){
      const f=row(v,'catch-'+k);
      eq([f.phase,f.xr.catch.steps,f.xr.catch.who],['caught',k,0]);
    }
    eq([row(v,'catch-'+(black+1)).xr.veil.dark,row(v,'catch-'+end).phase],[1,'title']);
  }else eq(beam(report.person),reset);
  return {ended:h.endT,count:beats.length,steps:report.person.steps,held:held.map(b=>b.t),
    pos,light:report.person.torch.on,signature:hash(beats)};
}
export function study(r,mode){
  const {v,pin,images}=r,{seed,from,to,first,hz,per}=v.setup;
  assert(mode==='original'||mode==='clean');
  const fresh=from==='fresh',stale=mode==='original'&&oldHand(from);
  const count=fresh?1:2,run=next(v),[zero,two,three]=run;
  eq(pin.requests,120);eq(v.summary.files,130);
  eq(v.changes.map(s=>s.phase),fresh?['title','night']:['title','night','caught','title','night']);
  eq(v.changes.filter(s=>s.phase==='night').map(s=>[s.night,s.seed,s.inputs]),
    fresh?[[1,seed+1,0]]:[[1,seed,0],[2,seed+1,0]]);
  checkKeys(v);const pulls=checkPads(v),past=checkPrior(v);
  const arrived=v.changes.at(-1),restart=row(v,'restart'),one=firstPose(v);
  if(fresh)eq(arrived.person,null);else eq(arrived.person,zero.pose);
  if(!first)eq(restart.person,arrived.person);
  eq([zero.pose.x,zero.pose.z,zero.pose.steps,zero.pose.held,zero.pose.holding,zero.pose.torch.on],
    [...start,0,null,-1,true]);
  const before=v.changes.at(-2).person;
  eq(beam(zero.pose),stale?beam(before):reset);
  if(stale){
    eq(zero.pose.torch,{...before.torch,on:true});
    eq([zero.input.fh,zero.input.ftall],[before.from[1],map.creatures.map(c=>c.tall)]);
    const [x,y,z]=before.beam;
    close(look(zero),unit([x,z]));close([zero.input.fup],[y/Math.hypot(x,z)]);
  }else{
    eq(zero.pose.torch,{on:true,yaw:0,pitch:0});
    close(look(zero),[-Math.sin(zero.pose.yaw),-Math.cos(zero.pose.yaw)]);
    for(const k of ['fh','ftall','fup'])assert(!Object.hasOwn(zero.input,k));
  }
  for(const [i,b] of run.entries()){
    eq([b.seed,b.steps,b.rule,b.t,b.done,b.input.flash,b.input.pace,b.events],
      [seed+1,i*per,i+1,i*per/hz,false,true,i?'walk':'still',[]]);
    eq([b.statue.awake,b.statue.lit],[false,false]);
  }
  eq([v.last.seed,v.last.step,v.last.t,v.last.phase,v.story],[seed+1,3,2*per/hz,'night',[]]);
  const src=to==='keys'?'keyboard and mouse':'VR sticks and hands';
  for(const [p,k] of [[one,1],[row(v,'two'),per+1],[row(v,'three'),2*per+1]]){
    eq([p.source,p.person.steps,p.player.room,p.phase,p.night,p.seed,p.person.torch.on],
      [src,k,'office','night',count,seed+1,true]);
    if(to==='keys')eq(beam(p.person),reset);
    else {
      assert(beam(p.person).every(q=>Array.isArray(q)&&q.length===3));
      close(p.person.beam,unit(delta(p.spot.aim,p.spot.pos)));
    }
  }
  eq([one.person.x,one.person.z],start);
  if(to==='keys'){
    close([d(start,[restart.spot.pos[0],restart.spot.pos[2]])],
      [stale?d(start,[before.from[0],before.from[2]]):d(start,[one.spot.pos[0],one.spot.pos[2]])]);
    if(stale)eq(spot(restart.spot),spot(before.torch).map((p,i)=>i?p:true));
    else eq(restart.spot,one.spot);
  }else{
    close(one.person.from,one.spot.pos);
    eq(beam(row(v,'walk').person),beam(two.pose));
    eq(one.person.beam,two.pose.beam);
    assert(one.person.beam[1]<0&&two.input.fup<0&&three.input.fup<0);
    if(stale)assert(d(zero.pose.from,one.person.from)>4);
  }
  const labels=section(v).map(s=>s.label);
  eq(labels,['restart',...(!first?['one']:[]),...(to!=='keys'?['walk']:[]),'two','three']);
  eq(images.filter(f=>f.label.startsWith('catch-')&&f.black).map(f=>f.label),oldHand(from)?['catch-85']:[]);
  const shots=images.filter(f=>labels.includes(f.label));
  eq(shots.map(s=>s.label),labels.filter(k=>k!=='walk'));
  const result={...pin,past,pulls,keys:v.keys.length,stale,source:src,first,
    zero:look(zero),drawn:restart.spot.pos,one:one.spot.pos,hand:one.person.hand,aim:one.person.beam,
    last:three.at.slice(0,2),dark:shots.filter(f=>f.black).map(f=>f.label),
    rules:hash(v.beats.map(b=>b.input)),tail:hash([two,three]),story:hash(v.story)};
  return result;
}

// Compare what goes into the rules, what the body uses, and what is drawn,
// separately. A fresh page starts on a different display timeline. Do not
// require identity between those pictures or ascribe the difference to aim.
const controls={switch:'flat',right:'glove',left:'other',keys:'flat'};
export function control(a,b,mode){
  const {v:x}=a,{v:y}=b;
  eq([y.name,x.setup.to,x.setup.first,x.query.xrlight],[controls[x.name],y.setup.to,y.setup.first,y.query.xrlight]);
  eq([y.setup.from,y.query.seed,x.version,x.card],['fresh',x.query.seed+1,y.version,y.card]);
  const [mx,...tx]=next(x),[my,...ty]=next(y);
  const stale=oldHand(x.setup.from)&&mode==='original';
  const first=changes(mx.input,my.input);
  eq(first,stale?staleFields:[]);eq(changes(mx,my),stale?['input','pose']:[]);
  eq(tx,ty);eq(x.story,y.story);
  const views=section(x),fresh=section(y);eq(views.map(f=>f.label),fresh.map(f=>f.label));
  const xr=x.setup.to!=='keys';
  const pixels={},spotChanges=[];
  for(const [i,r] of views.entries()){
    const s=fresh[i];
    eq([r.phase,r.rule,r.t,r.player,r.creatures],[s.phase,s.rule,s.t,s.player,s.creatures]);
    if(xr){
      eq([r.left,r.right,r.xr.steps,r.xr.torch],[s.left,s.right,s.xr.steps,s.xr.torch]);
      eq([r.xr.wish,r.xr.rig,r.xr.head,r.xr.hands],[s.xr.wish,s.xr.rig,s.xr.head,s.xr.hands]);
    }
    if(!same(r.spot,s.spot))spotChanges.push(r.label);
    if(s.person)eq(r.person,s.person);
    if(a.frames.has(r.label))pixels[r.label]=difference(a.frames.get(r.label),b.frames.get(r.label));
  }
  eq(spotChanges,stale&&!xr?['restart']:[]);
  const before=row(x,'restart').spot,reference=row(y,'restart').spot;
  const gap=d(before.pos,reference.pos),diff=d(look(mx),look(my));
  eq(gap!==0,spotChanges.length!==0);eq(diff!==0,stale);
  if(stale&&!xr)assert(pixels.restart.changed>0);
  return {run:x.name,fresh:y.name,first,spotChanges,gap,dir:diff,tail:hash(tx),pixels};
}

// An XR presentation can occur between the armed title (or report) and
// the next trigger. It advances the display counter, not the simulation.
// Account for at most one extra display at that boundary only. Keep the
// original records, timestamps, alpha, input sequence and pixels intact.
function relativePictures(v){
  const extra=[],starts=[];
  const rows=v.rows.map((r,i)=>{
    if(r.kind!=='xr')return r;
    eq(r.clock.pictures,r.xr.count);
    const prev=v.rows[i-1];
    const gap=r.clock.pictures-(prev?.clock.pictures??0);
    if(r.label==='begin'||r.label==='restart'){
      eq([prev.phase,r.phase,prev.kind],['title','night','xr']);
      eq(prev.label,r.night===1?'armed':'report');
      const event=v.changes.find(t=>t.phase==='night'&&t.night===r.night);
      eq([event.clock.pictures,event.clock.steps,r.clock.steps],
        [r.clock.pictures,prev.clock.steps,prev.clock.steps+r.n]);
      assert(gap===1||gap===2);
      starts.push([r.label,gap]);
      if(gap===2)extra.push(r.clock.pictures);
    }else eq(gap,1);
    const pictures=r.clock.pictures-extra.length;
    return {...r,clock:{...r.clock,pictures},xr:{...r.xr,count:pictures}};
  });
  const events=v.changes.map(t=>{
    const pictures=t.clock.pictures-extra.filter(p=>p<=t.clock.pictures).length;
    return {...t,clock:{...t.clock,pictures}};
  });
  return {...v,rows,changes:events,starts};
}

// Compare at exactly the same simulation steps and capture labels.
export function changed(a,b){
  const x=relativePictures(a.v),y=relativePictures(b.v),fa=a.frames,fb=b.frames;
  const oldStart=oldHand(x.setup.from);
  eq(x.name,y.name);eq([x.version,x.card,x.query,x.setup,x.keys,x.history,x.last,x.story],
    [y.version,y.card,y.query,y.setup,y.keys,y.history,y.last,y.story]);
  eq(x.changes.slice(0,-1),y.changes.slice(0,-1));
  eq(changes(x.changes.at(-1),y.changes.at(-1)),oldStart?['person']:[]);
  eq(prior(x),prior(y));
  const [pre,...rest]=next(x),[post,...after]=next(y);
  eq(changes(pre,post),oldStart?['input','pose']:[]);
  eq(changes(pre.input,post.input),oldStart?staleFields:[]);
  eq(changes(pre.pose,post.pose),oldStart?['beam','from','hand','torch']:[]);
  eq(rest,after);
  eq(x.rows.length,y.rows.length);eq([...fa.keys()],[...fb.keys()]);
  const rows=[],frames=[];
  for(const [i,r] of x.rows.entries()){
    const s=y.rows[i],delta=changes(r,s);
    if(delta.length)rows.push([r.label,delta]);
    if(delta.includes('person'))eq(changes(r.person,s.person),['beam','from','hand','torch']);
  }
  const mixed=x.name==='switch';
  eq(rows,mixed?[['restart',['person','spot']]]:x.name==='right'?[['restart',['person']]]:[]);
  for(const [label,data] of fa){
    const cmp=difference(data,fb.get(label));
    if(cmp.changed!==0)frames.push([label,cmp]);
  }
  eq(frames.map(([name])=>name),mixed?['restart']:[]);
  return {name:x.name,starts:[x.starts,y.starts],rows,inputs:oldStart?[pre.steps]:[],frames,matches:fa.size-frames.length,
    prior:hash(prior(x)),tail:hash(rest),rowCount:x.rows.length,inputCount:x.beats.length};
}

async function load(mode,folders,ids){
  const sets={},results={};
  for(const name of Object.keys(cases)){
    const r=await inspect(folders(name),name);
    const {game,tree,manifest}=r.v.summary;
    eq([game,tree,manifest],ids);
    if(name!=='switch'){
      eq(r.v.summary,sets.switch.v.summary);eq(r.pin.loaded,sets.switch.pin.loaded);
      eq([r.v.version,r.v.card],[sets.switch.v.version,sets.switch.v.card]);
    }
    sets[name]=r;results[name]=study(r,mode);
    emit('Visit',{mode,...results[name]});
  }
  eq(prior(sets.switch.v),prior(sets.right.v));
  const pairs=Object.entries(controls).map(([n,c])=>control(sets[n],sets[c],mode));
  for(const cmp of pairs)emit('Control',{mode,...cmp});
  const list=Object.values(results);
  const summary={mode,ids,visits:list.length,pictures:list.reduce((k,s)=>k+s.images,0),
    stale:list.filter(s=>s.stale).map(s=>s.name),misplaced:pairs.filter(s=>s.gap>0).map(s=>s.run),
    browser:sets.switch.v.version,renderer:sets.switch.v.card,sign:hash([results,pairs])};
  eq(summary.stale,mode==='original'?['switch','right','left']:[]);
  eq(summary.misplaced,mode==='original'?['switch']:[]);
  emit('Set',summary);return sets;
}
// node tools/lib/restart-beam-read.mjs original OLD HANDS
// node tools/lib/restart-beam-read.mjs clean OLD HANDS NEW GAME TREE MANIFEST
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,flat,hands,folder,...ids]=process.argv.slice(2);
  assert(['original','clean'].includes(mode)&&flat&&hands);
  const a=await load('original',s=>s==='switch'||s==='flat'?flat:hands,old);
  if(mode==='original')eq([folder,ids],[undefined,[]]);
  else{
    eq(ids.length,3);assert(hex(ids[2])&&ids.every((id,i)=>id!==old[i]));
    const b=await load('clean',()=>folder,ids);
    const pairs=Object.keys(cases).map(n=>changed(a[n],b[n]));
    for(const p of pairs)emit('Paired',p);
    emit('Comparison',{matched:pairs.reduce((n,s)=>n+s.matches,0),
      differences:pairs.flatMap(p=>p.frames.map(([label])=>[p.name,label])),
      inputs:pairs.reduce((n,s)=>n+s.inputCount,0),sign:hash(pairs)});
  }
}
