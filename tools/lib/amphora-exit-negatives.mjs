// R511: change a single fact in a private copy, call the same checker
// on both sides of that change and prove that the original still passes.
// node tools/lib/amphora-exit-negatives.mjs WALK SHORT PUSH OPEN
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {pick,record} from './egress-read.mjs';
import {screen} from './sarcophagus-check.mjs';
import {packets} from './van-xr-read.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {extended} from './amphora-pipe.mjs';
import {gripAndFeet,paper} from './amphora-return.mjs';
import {paperState,tablet} from './amphora-strip.mjs';
import {matched,readGrip} from './amphora-grip.mjs';
import {saved,path,cues,returnLight,measure} from './amphora-exit.mjs';

const eq=assert.deepEqual,refused={code:'ERR_ASSERTION'};
export async function challenge(all,i){
  const {v:original,mode,p,dir,proof,pixels}=all[i],input=extended(mode);
  const v=structuredClone(original),initial=hash(v),full=mode==='push';
  const at=k=>pick(v,k),beat=k=>v.beats.find(q=>q.step===k),d=k=>v.displays[at(k).i];
  const rejected=[];
  function change(label,obj,key,bad,check){
    assert(Object.hasOwn(obj,key)&&!rejected.includes(label),label);
    const old=obj[key];assert.notDeepEqual(old,bad,label);
    check();
    try{obj[key]=bad;assert.throws(check,refused,label);}
    finally{obj[key]=old;}
    check();rejected.push(label);
  }
  const ctrl=()=>packets(v,input),display=()=>screen(v),job=()=>paper(v,p);
  const grip=()=>gripAndFeet(v,p),walk=()=>path(v,p),sound=()=>cues(v,mode);
  const sheet=()=>paperState(at(17100),17100),peers=all.map(q=>q.v);
  peers[i]=v;
  const match=()=>matched(peers,p.push);
  const r=at(p.push),s=at(p.ready),t=at(17100),j=beat(17025);
  change('lost tablet press',at(17056).controls.left.buttons,4,0,ctrl);
  change('invented torch',t.game,'torch',true,job);
  change('missing job',t.words,'jobs',[],job);
  change('clock one minute late',t.words,'clock','2:23 AM',sheet);
  change('wrong camera',t.words,'camera',9,sheet);
  change('wrong repair location',t.words.lines,1,'Broken: Burst pipe (Lobby)',job);
  change('first job undone',at(17026).faults[0],'fixedAt',-1,job);
  change('unearned repair time',s.faults[1],'worked',.25,job);
  change('slab lost on release',at(17161),'tablet',false,job);
  change('missing alert cue',j,'sounds',j.sounds.filter(x=>x.what!=='fault starts'),sound);
  change('different hand',r.controls.left.buttons,1,mode==='open'?1:0,ctrl);
  change('incorrect grip travel',r.hand,2,r.hand[2]+.003,grip);
  change('incorrect acceptance',r.cur,'spent',!full,grip);
  change('moved bar',r.cur.handle,2,r.cur.handle[2]+.003,match);
  change('moved head',r.head,'x',r.head.x+.01,match);
  change('missing exit words',r,'prompt',null,walk);
  change('right edge clipped',r.inside[1],'whole',false,walk);
  change('wrong pulse count',r,'pulses',full?3:4,walk);
  change('leave state',beat(17250).input,'leave',!full,sound);
  change('late picture',d(p.push),'clock',d(p.push).clock+1,display);
  change('right eye duplicated',d(17100).eyes,0,d(17100).eyes[1],display);
  change('inconsistent screenshot',d(17056),'samePNG',false,display);
  change('spurious cutoff',at(p.leave).veil,'cut',full?0:1,walk);
  change('wrong phase',s.game,'phase',full?'hidden':'free',walk);
  change('unasked step',at(p.release).game,'z',at(p.release).game.z-.1,walk);
  change('wrong direction',at(p.release+10).controls.left.axes,3,.5,ctrl);
  change('late drift',at(p.end).head,'z',at(p.end).head.z-.01,walk);
  if(full){
    for(const [k,eye] of [[17251,0],[17275,1],[17295,0]])
      change('not black '+k,d(k).eyes[eye],'mean',.001,walk);
    change('instant jump',at(17251).game,'z',28.3,walk);
    change('head one step early',at(17275).rig,'z',at(17275).game.z,walk);
    change('missing cloth',beat(17295),'sounds',beat(17295).sounds.filter(x=>x.what!=='cloth'),sound);
    change('unhide event missing',beat(17295),'events',[],sound);
    change('entry words too early',at(17295),'prompt',s.prompt,walk);
    change('entry words too late',s,'prompt',null,walk);
    change('stuck veil',at(17297).veil,'dark',1,walk);
    change('reversed fade',d(17300).eyes[1],'mean',.5,walk);
    change('extra step into case',at(17416).game,'z',27.3,walk);
    change('still sneaking into wall',at(17416).game,'pace','sneak',walk);
    change('missing final step cue',beat(17415),'sounds',beat(17415).sounds.filter(x=>x.what!=='steps'),sound);
  }else{
    change('unearned step',at(17416).game,'pace','sneak',walk);
    change('false door cue',beat(17295),'sounds',[{what:'out of hiding'}],sound);
  }
  // Leave metadata untouched. An actual black right eye on the tablet,
  // a missing bar, or blank return words must not pass on metadata alone.
  function erase(label,k,e,y0,y1,check){
    const image=Buffer.from(pixels.get(k)),next=new Map(pixels);
    next.set(k,image);check(next);
    for(let y=y0;y<y1;y++)image.fill(0,(y*640+e*320)*3,(y*640+e*320+320)*3);
    assert.throws(()=>check(next),refused,label);check(pixels);rejected.push(label);
  }
  erase('right eye job strip absent',17100,1,162,180,m=>tablet(v,m));
  erase('no left grip colour',p.push,0,0,320,m=>
    readGrip(r,pick(all[2].v,p.push),m.get(p.push),all[2].pixels.get(p.push),0));
  if(full)erase('no right eye prompt',p.ready,1,176,207,m=>returnLight(m,v));
  const get=f=>read(join(dir,f)),shot=v.shots.find(q=>q.step===p.push);
  const bytes=f=>{const b=Buffer.from(get(f));b[b.length-1]^=1;return b;};
  await assert.rejects(()=>unpack(shot,bytes,320),refused);
  rejected.push('last byte changed in WebP');
  const fake=structuredClone(shot);fake.frames[2].image.rgb='0'.repeat(64);
  await assert.rejects(()=>unpack(fake,get,320),refused);
  rejected.push('wrong restoration digest');
  for(const c of await unpack(shot,get,320))eq(sha(c),sha(pixels.get(p.push)));
  eq(hash(v),initial);eq(v,original);eq(hash(record(dir).data),initial);
  eq([record(dir).record,record(dir,'observations').record],[proof.visit,proof.observations]);
  return {mode,initial,rejected,number:rejected.length};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [walk,...dirs]=process.argv.slice(2),all=await saved(walk,dirs),before=measure(all),tests=[];
  for(const i of all.keys()){
    const test=await challenge(all,i);tests.push(test);
    console.log('Refused',JSON.stringify(test));
  }
  eq(measure(all),before);
  const sum=tests.reduce((s,q)=>s+q.number,0);
  console.log('Unchanged',before.seal,'Rejected',sum,'Seal',hash({proof:before.seal,tests}));
}
