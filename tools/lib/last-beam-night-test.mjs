// R481. One error at a time, in memory. No playback, disk edits or
// injection into a running game. Require the unmodified records at both ends.
// node tools/lib/last-beam-night-test.mjs GAME VISITS ARC CHASE DECODE INDEX TAKE AUDIT MOVIE REPORT
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join,basename} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {sha,digest} from './locker-night.mjs';
import {local} from './inset-saved.mjs';
import {model} from './last-beam-plan.mjs';
import {load} from './last-beam-read.mjs';
import {auditClock,screens} from './last-beam-night-check.mjs';
import {atoms,recover} from './last-beam-night-edit.mjs';
const [game,visits,arc,clip,decode,file,takeDir,audit,dest,report,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,get=p=>JSON.parse(read(p)),zip=p=>JSON.parse(gunzipSync(read(p)));
eq(extra,[]);local(visits,arc,clip,decode,file,takeDir,audit,dest,report);
const prior=load(visits,'arc'),limit=get(arc).measured.ending.limit,index=get(file);
const compared=get(decode),chase=zip(join(clip,'frames.json.gz'));
const take=zip(join(takeDir,'screens.gz')),r=zip(join(takeDir,'page.gz'));
const obs=get(audit),proof=get(report),s=proof.summary;
eq(basename(s.name),s.name);
const movie=read(join(dest,s.name)),{payload}=atoms(movie);
eq([s.video,s.audit,s.source,s.index,s.chase],
  [sha(movie),sha(read(audit)),sha(read(join(takeDir,'screens.gz'))),sha(read(file)),compared.summary.frames]);
const refused=[];
function reject(label,check,obj,key,value){
  assert(Object.hasOwn(obj,key)&&!refused.includes(label),label);
  const before=obj[key];assert.notDeepEqual(value,before,label);
  try{
    obj[key]=value;
    assert.throws(check,{code:'ERR_ASSERTION'},label);
    refused.push(label);
  }finally{obj[key]=before;}
}
const m=await model(game);
try{
  const clock=()=>auditClock(index,take,r,prior,limit);
  const view=()=>screens(index,take,r,m.data,chase,compared);
  const frame=i=>take.frames.find(f=>f.output===i);
  const media=()=>{
    for(const part of proof.parts)recover(movie,part);
    eq(sha(payload),s.payload);
    eq(digest(proof.hashes.slice(435,615)),s.chase);
    eq(digest(proof.hashes),s.frames);
  };
  function intact(){
    eq(clock(),obs.clock);eq(view(),obs.view);media();
    for(const k of Object.keys(take.same))eq(digest(r[k]),take.same[k],k);
    eq([take.same,obs.same],[chase.same,chase.same]);
  }
  intact();
  reject('key delivered without pointer lock',clock,r.keys[2],4,false);
  reject('missing body step',clock,r,'traces',r.traces.slice(0,-1));
  reject('gap visited at export size',clock,r.draws.find(t=>t[4]===take.width/4),4,take.width);
  reject('rule read on the wrong picture',clock,r.ticks[100],1,r.ticks[100][1]+1);
  reject('reused frame zero skipped',clock,index.shots[10],'source','to capture');
  reject('wrong sample after chase',clock,frame(615).clock,'steps',frame(615).clock.steps-1);
  reject('return to title too late',clock,r.phases[3],1,r.phases[3][1]+1);
  reject('false title text',clock,take.end.dom,'text','No repairs.');
  reject('title cannot restart',clock,take.end.screen.starts,'key',false);
  reject('wrong alarm',view,frame(53).tablet.jobs[0],'code','J6');
  reject('no camera feed',view,frame(53).feed,'drawn',0);
  reject('wrong camera number',view,frame(225).tablet,'camera',1+frame(225).tablet.camera%9);
  reject('wrong tablet time',view,frame(360).tablet,'clock','6:00 AM');
  reject('no third alert line',view,frame(360).tablet.lines,1,'Nothing broken right now.');
  reject('false job at dawn',view,frame(645).tablet.lines,1,'Broken: Tap (Restrooms)');
  reject('turn displaced',view,frame(90).eye,0,frame(90).eye[0]+.2);
  reject('edited view matrix',view,frame(98).viewMatrix,3,.5);
  reject('hidden breaker instruction',view,frame(149).dom,'visible',false);
  reject('tap text on a finished job',view,frame(285).screen,'prompt',frame(284).screen.prompt);
  reject('flashlight toggle reversed',view,frame(413),'torch',!frame(413).torch);
  reject('boiler hide moved',view,frame(188),'spot','H23');
  reject('middle stall prompt missing',view,frame(335).screen,'prompt','');
  reject('chase order changed',view,chase.frames[0],'i',1);
  reject('false shelter in the tent',view,chase.frames[150],'cover',0);
  reject('dawn caption missing',view,frame(779).screen,'words','');
  reject('chain did not fall',view,frame(729).links.at,1,frame(675).links.at[1]);
  reject('wrong last link',view,frame(779).links.m,157,frame(779).links.m[157]+.1);
  for(const p of proof.parts){
    reject('changed media at '+p.frame,media,payload,p.offset,payload[p.offset]^1);
    reject('changed image at '+p.frame,media,proof.hashes,p.frame,'0'.repeat(64));
  }
  intact();
  console.log('R481 refusals',refused.length,digest(refused),JSON.stringify(refused));
}finally{m.pkg.site.clean();}
