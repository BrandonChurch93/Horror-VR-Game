// R494. Three real passages: the original downward sprint and a matched
// deliberate right glance in the unmodified and proposed games.
// node tools/lib/van-right-pair.mjs GAME TRIAL SPRINT OLD NEW
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {inspect as prior} from './van-xr-read.mjs';
import {inspect,at,view,row,bands} from './van-right-read.mjs';
import {aperture,prompts} from './van-right-field.mjs';
import {search,samples,exitHandle} from './van-right-route.mjs';
import {hash,sha,hz,per} from './listener-walk.mjs';
import {XR} from '../../src/xr/numbers.js';

const eq=assert.deepEqual;
const id='f170152a6d1fbe41e4c7b3b128bc1cbdb4a5083ace60d4283f40d7e70e2a00d6';
const originalTape='39a568e2ad7295df0938f26960efaa28f7773f0ffc85a98a8c287a48f5f3edc3';
const originalCommands='0eb1d0c551ef8a0e39ce48f830539fd87b5a3dd120dc8484d53a86d86ed3b80e';
const turnCommands='411ef0032ea0048be110b6ffe84b552c13ba881d94abfb791acc65c7c39e2b80';
const near=(a,b,e=2e-6)=>assert(Number.isFinite(a)&&Math.abs(a-b)<e,a+' vs '+b);
const span=r=>[Math.min(...r),Math.max(...r)];
const dist=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const same=(a,b,why)=>eq(hash(a),hash(b),why);
const changed=r=>r.inside?.some(s=>!s.whole);

export async function unturned(game,dir){
  const pkg=await prior(game,dir,'sprint');
  const saved=read(join(dir,'visit.json.gz'));
  eq([pkg.record,sha(saved)],[id,id]);
  const v=JSON.parse(gunzipSync(saved));
  eq([v.log.length,v.tape,v.commands,v.beats.length,v.shots.length],[302,originalTape,originalCommands,289,18]);
  eq(hash(v.log.map(r=>r.controls)),originalCommands);
  return {v,photos:pkg.photos,dir,record:pkg.record};
}
// Clock origin and picture ordinal belong to a browser visit. The expected
// advances (including EVERY extra photo) were checked in packets(). Strip
// those two counters, and only the proposed new shell field, before pairing.
function comparable(r,newShell){
  const {clock,count,hide,...rest}=r;
  if(!newShell){assert(!Object.hasOwn(hide,'side'));return {...rest,hide};}
  const {side,...common}=hide;
  if(hide.on)eq(side?.wall,'right');else eq(side,null);
  return {...rest,hide:common};
}
// The first title packet is not identical. One run is still showing the
// fallback blocks while the other has the asynchronous glove mesh. Keep
// both measurements; never discard a title input, hide a later difference,
// or transfer this exception to a different pair of recordings.
function titleDrawing(a,b,x,y){
  eq([a.record,b.record],[
    '66dd7a418ca1143faf5853be26f014024bcfa59d4723a8c9583ba4ccabaee050',
    'aa525b8b758871fd9ace6833d6569ea80b05eb4b913151b3bbc1abe2f2a92c2c'
  ]);
  for(const {v} of [a,b]){
    eq(v.shots[0].index,165);assert(v.shots.every(s=>s.index>2));
    eq(v.log.slice(0,3).map(r=>[r.i,r.phase,r.game.steps,r.t,r.fit.floor]),
      [[0,'title',0,undefined,null],[1,'title',0,undefined,null],[2,'night',0,0,null]]);
    assert(v.log.slice(1).every(r=>r.gloves==='gloves'));
  }
  const split=({gloves,fit,...common})=>{
    const {lowest,curls,...fitCommon}=fit,{left,...otherHeight}=lowest,{right,...otherCurl}=curls;
    return {common:{...common,fit:{...fitCommon,lowest:otherHeight,curls:otherCurl}},
      drawing:{gloves,left,right}};
  };
  const control=split(x),proposal=split(y);
  eq(control.common,proposal.common,'other title differences');
  eq(control.drawing,{gloves:'blocks',left:.9416421242058277,right:[.45,1]});
  eq(proposal.drawing,{gloves:'gloves',left:.9409421274069661,right:[.5,.65]});
  eq(split(b.v.log[1]).drawing,proposal.drawing);
  return {packet:0,fullMatch:false,control:control.drawing,proposal:proposal.drawing,
    firstMatched:1,nightFrom:2,firstPhoto:a.v.shots[0].index};
}
export function together(a,b,{strictTitle=false}={}){
  eq([a.mode,b.mode],['right-old','right-new']);
  const v=a.v,w=b.v;
  for(const k of ['tape','commands','version','card','iwer','query','eye','before','first','final','device'])
    eq(v[k],w[k],k);
  eq([v.commands,v.eye,v.interruption,w.interruption,v.log.length,w.log.length,
    v.shots.length,w.shots.length,v.beats.length,w.beats.length],
    [turnCommands,320,null,null,344,344,82,82,306,306]);
  eq(a.route.payload,b.route.payload);eq(a.route.timeline,b.route.timeline);
  eq(a.reach,b.reach);
  const units=[];
  let title;
  for(const [i,r] of v.log.entries()){
    const q=w.log[i],u=comparable(r,false),other=comparable(q,true);
    if(i===0&&!strictTitle)title=titleDrawing(a,b,u,other);
    else eq(u,other,'observations at packet '+i);
    eq(r.clock-a.timing.offset,q.clock-b.timing.offset);
    eq(r.count-v.log[0].count,q.count-w.log[0].count);
    units.push(i===0?[hash(u),hash(other)]:hash(u));
  }
  same(v.beats,w.beats,'rule updates, sounds or events changed');
  const off=[],inCover=[],faces=[];
  for(const [i,s] of v.shots.entries()){
    const t=w.shots[i];
    const key=({index,step,label,parts,head})=>({index,step,label,parts,head});
    same(key(s),key(t),'different frame or projection: '+s.label);
    faces.push(hash(key(s)));
    const r=v.log[s.index];
    const A=s.frames.map(f=>f.image.rgb),B=t.frames.map(f=>f.image.rgb);
    eq([A.length,B.length,A[2],B[2]],[3,3,A[0],B[0]]);
    const p=view(a,s.step),q=view(b,s.step);
    eq([p.black,p.rgb,q.rgb],[q.black,A[0],B[0]],s.label);
    if(!r.hide.on||p.black){
      eq(A,B,'outside the van or black: '+s.label);off.push(s.step);
    }else inCover.push({step:s.step,with:A[0]!==B[0],without:A[1]!==B[1]});
  }
  return {packets:v.log.length,commands:v.commands,evidence:hash(units),title,beats:v.beats.length,
    rules:hash(v.beats),projections:hash(faces),matchingOffOrBlack:off,inside:inCover,
    compared:v.shots.length,restored:v.shots.length+w.shots.length};
}
// The earlier run does not have the added floor probes or the deliberate
// turn. Compare everything in common through the first entry, then compare
// rule updates and the controller inputs that were NOT deliberately changed.
export function baseline(o,a){
  const v=o.v,w=a.v;
  eq([o.record,v.commands,w.commands],[id,originalCommands,turnCommands]);
  for(const k of ['summary','script','version','card','iwer','query','eye','tape','before','first','device'])
    eq(v[k],w[k],k);
  const {length}=v.log;
  let unaltered=0,turned=0;
  for(const [i,r] of v.log.entries()){
    const q=w.log[i],k=r.game.steps;
    eq(q.game.steps,k);eq(q.i,r.i);
    if(k<=3477){
      const strip=({count,clock,fit,...u})=>u;
      eq(strip(q),strip(r),'before glance: '+i);unaltered++;
    }else{
      const rest=({head,...c})=>[head.slice(0,3),c];
      eq(rest(r.controls),rest(q.controls),'only orientation may change');
      for(const f of ['rig','hand','raw','held','gloves','edge','cur','near','pulses','last','hide','veil',
        'torch','player','actors','t','rule','prompt','source','jar','phase','light','tier','views'])
        eq(r[f],q[f],f+' at '+k);
      if(hash(q.controls.head)!==hash(r.controls.head))turned++;
    }
  }
  eq([length,unaltered,turned],[302,244,58]);
  same(v.beats,w.beats.slice(0,v.beats.length),'original sprint through 72 seconds');
  const shared=[];
  for(const s of v.shots.filter(s=>s.step<=3477)){
    const t=w.shots.find(t=>t.step===s.step);
    const triplet=s=>s.frames.map(f=>f.image.rgb);
    eq(triplet(s),triplet(t),'common view at '+s.step);
    shared.push(s.step);
  }
  const downward=samples.map(k=>{
    const p=row(view(o,k));near(at(o,k).head.pitch,-48,1e-4);
    eq([p.actor,p.diff],['search',[0,0]]);return p;
  });
  return {id,unaltered,turned,shared,through:v.log.at(-1).game.steps,ruleUpdates:v.beats.length,
    lastTime:v.beats.at(-1).witness.t,trace:hash(v.beats),downward};
}
function transitions(log,get){
  const out=[];
  for(const r of log){
    const value=get(r);
    if(!out.length||out.at(-1).value!==value)out.push({step:r.game.steps,t:r.t,value});
  }
  return out;
}
// Read out all transition times, not just selected frames. A cut measured
// at a packet isn't evidence about an unobserved intermediate display.
export function behavior(item){
  const {v,reach,mode}=item;
  const log=v.log.slice(3),inSpot=log.filter(r=>r.hide.on);
  const floorRows=log.filter(r=>r.fit.floor!==null);
  const shell=at(item,3582).hide;
  eq([shell.on,shell.place,shell.i,shell.look,shell.dim],[true,[3.8,.3,4.95],1,-90,.25]);
  eq([XR.hide.handFloor,XR.words.inSpot.gap],[.05,.01]);
  const lowest=[[],[]],gaps=[],rightBoards=[],obscured=[];
  for(const r of floorRows){
    const f=r.fit;
    eq([f.leftShown,f.rightShown,r.gloves],[true,true,'gloves']);
    near(f.floor+r.rig.y,XR.hide.handFloor);
    for(const [i,key] of ['left','right'].entries()){
      const y=f.lowest[key];
      assert(Number.isFinite(y)&&y>=XR.hide.handFloor-2e-6,key+' at '+r.game.steps+' y='+y);
      lowest[i].push(y);
    }
  }
  for(const r of inSpot){
    eq(r.hide,shell,'shell moved');eq(r.game.phase,'hidden');
    eq([r.player.hidden,r.cur?.code,r.cur?.mode,r.board?.fits,r.prompt],
      ['H2','H2','out',true,'Left grip on the edge: get out']);
    near(dist(r.edge.handle,exitHandle),0);
    assert(r.fit.floor!==null);
    near(r.head.eyesApart,.063);near(r.fit.body.hideEye,.3);
    if(changed(r))obscured.push(r.game.steps);
    if(r.board.wall!=='right')continue;
    rightBoards.push(r.game.steps);
    if(mode==='right-new'){
      const s=r.hide.side;
      eq(s.wall,'right');near(r.board.z,r.hide.place[2]+r.hide.room);
      const gap=r.hide.place[1]+s.y[0]-s.soft.under-r.board.y-r.board.high/2;
      near(gap,XR.words.inSpot.gap);gaps.push(gap);
    }
  }
  assert(rightBoards.length>=search.length);
  eq(gaps.length,mode==='right-new'?rightBoards.length:0);
  const snapshots=search.map((k,j)=>{
    const r=at(item,k),p=row(view(item,k));
    eq([p.t,p.actor,p.black,r.game.phase,r.hide.on,r.board.wall,r.veil.dark,r.player.flashlight,r.pulses],
      [59.5+j*per/hz,'search',false,'hidden',true,'right',0,false,1]);
    near(r.head.x,3.8);near(r.head.y,.3);near(r.head.z,4.95);
    near(Math.abs(r.head.yaw),180,1e-4);near(r.head.pitch,0,1e-4);
    assert(!changed(r));
    return p;
  });
  const held=v.beats.filter(r=>r.witness.mode==='search'&&r.witness.hidden===1);
  eq(held.map(r=>r.witness.t),snapshots.map(p=>p.t));
  const lean=[[4365,.12],[4380,.18],[4395,.24],[4425,0],[4440,0]].map(([k,drop])=>{
    const r=at(item,k),p=view(item,k);
    near(r.head.x,3.8);near(r.head.y,.3-drop);near(r.head.z,4.95+(drop ? .16 : 0));
    near(r.fit.body.lean,drop ? .16 : 0);
    eq(r.game.phase,'hidden');
    return {step:k,height:r.head.y,toward:r.fit.body.lean,dark:r.veil.dark,
      allBlack:p.black,whole:r.inside.map(e=>e.whole),listener:p.actor,diff:p.eyes.map(e=>e.changed)};
  });
  const entry=at(item,3460),open=at(item,4500),take=at(item,4501),release=at(item,4502);
  eq([entry.pulses,open.pulses,take.pulses,release.pulses],[1,1,2,2]);
  eq([open,take,release].map(r=>r.controls.left.buttons[1]),[0,1,0]);
  near(dist(open.hand,exitHandle),0);eq(open.near,true);
  eq([entry.last.mode,take.last.mode,take.last.code],['in','out','H2']);
  const phases=transitions(log,r=>r.game.phase),last=log.at(-1);
  eq(phases.map(q=>q.value),['free','entering','hidden','exiting','free']);
  eq([last.game.steps,last.t,last.veil.dark,last.player.hidden,last.player.room,last.result],
    [4590,76.25,0,null,'dock',null]);
  const press=v.beats.filter(b=>b.input.hide>=0||b.input.leave)
    .map(b=>({step:b.step,t:b.witness.t,hide:b.input.hide,leave:b.input.leave}));
  eq(press.map(b=>[b.hide,b.leave]),[[1,false],[-1,true]]);
  const out=v.beats.flatMap(b=>b.events.filter(e=>e.type==='unhide'||e.what==='unhide')
    .map(e=>({step:b.step,t:b.witness.t,event:e})));
  return {mode,phases,press,out,entry:entry.last,exit:take.last,gripError:dist(open.hand,exitHandle),
    shell,boards:{samples:inSpot.length,right:rightBoards.length,margin:gaps.length?span(gaps):null,
      notWhole:obscured,where:transitions(inSpot,r=>r.board.wall)},reach,
    hands:{samples:floorRows.length,lowest:lowest.map(v=>Math.min(...v))},lean,
    fade:transitions(log.filter(r=>r.game.steps>=3460),r=>r.veil.dark),
    black:item.photos.filter(p=>p.black).map(p=>p.step),end:[last.game.steps,last.t,last.player.room,last.game.phase],
    glance:samples.map(k=>row(view(item,k))),patrol:[4182,4335].map(k=>row(view(item,k))),
    search:bands(snapshots),snapshots};
}

export function compare(a,b,o){
  const matched=together(a,b),start=baseline(o,a);
  const angles=[prompts(a),prompts(b)];eq(angles[0],angles[1]);
  const [old,trial]=[a,b].map(behavior);
  const fixes=r=>r.snapshots.filter(s=>s.clears.every(Boolean)).map(s=>s.step);
  const prev=fixes(old),next=fixes(trial);
  const changes={
    gained:next.filter(k=>!prev.includes(k)),lost:prev.filter(k=>!next.includes(k)),
    repeat:next.filter(k=>prev.includes(k)),weak:trial.snapshots.filter(
      s=>s.diff.some(x=>x>0)&&!s.clears.every(Boolean)).map(s=>s.step)
  };
  return {matched,start,angles:angles[0],old,trial,changes};
}
export async function pair(game,trial,sprint,control,proposal){
  const a=await inspect(game,control,'right-old');
  const b=await inspect(trial,proposal,'right-new');
  const o=await unturned(game,sprint);
  const result=compare(a,b,o),field=await aperture(a,b);
  const evidence=[a,b].map(r=>({mode:r.mode,visit:r.record,original:r.observations,
    game:r.v.summary,card:r.v.card,version:r.v.version,served:r.network,timing:r.timing,
    photographs:hash(r.photos)}));
  return {result:{evidence,...result,field},a,b,o};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.length,7);
  const {result}=await pair(...process.argv.slice(2));
  console.log(JSON.stringify(result));
}
