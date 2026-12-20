// R480 handoff for the short Phase 5 game capture. This is an index of
// real steps in the two measured runs, not a finished cut or a new run.
// node tools/lib/last-beam-night.mjs VISITS ARC MOTION DECODE OUT [--verify]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {digest,sha} from './locker-night.mjs';
import {local,receipt} from './inset-saved.mjs';
import {arc,arcDigest} from './last-beam-arc.mjs';
import {load} from './last-beam-read.mjs';
import {hz,period,seed} from './last-beam-plan.mjs';

const eq=assert.deepEqual;
export function nightShots(){
  // Source times are rule labels in seconds. Hold on the first movement
  // after that callback. Only the very last range advances the dawn clock
  // instead of the player's body. End points are exclusive in the edit.
  const step=2,fps=hz/step;
  const windows=[
    ['midnight',0,1],['first-tablet',27.25,1.5],['amphora',36,1.5],
    ['breaker',46.25,1.5],['boilers',51.25,1.5],
    ['second-tablet',288.5,1.5],['tap',340.25,1.5],['stall',345,1.5],
    ['third-tablet',521,1.5],['sensor',570.25,1.5],
    ['escape',575.25,6],['clear-tablet',716.5,2],['doors',719.75,3.5]
  ];
  let total=0,last=-1;
  const shots=windows.map(([name,t,seconds])=>{
    const count=seconds*fps,from=t*hz+1,until=from+(count-1)*step,output=total;
    assert(Number.isInteger(t*hz/period)&&Number.isInteger(count)&&count>0&&from>last);
    last=until;total+=count;
    return {name,t,from,until,count,output,phase:name==='doors'?'dawn':'night',
      source:name==='escape'?'Preview 05':'to capture'};
  });
  return {fps,step,total,shots};
}

// Expand only from the saved index. The recorder needs clock targets,
// never transforms or game state. A reused frame is an edit point into
// the saved clip and must not be included in the new screenshot list.
export function nightFrames({base,step,total,shots}){
  const frames=[],last=shots.at(-1);
  eq(last.phase,'dawn');
  for(const s of shots){
    eq(s.output,frames.length);
    assert(['Preview 05','to capture'].includes(s.source));
    for(let i=0;i<s.count;i++){
      const tick=s.from+i*step,clock=base+tick;
      assert(Number.isSafeInteger(clock)&&clock>(frames.at(-1)?.clock??base));
      const f={output:frames.length,shot:s.name,clock,body:Math.min(tick,last.from),
        reuse:s.source==='Preview 05'?i:null};
      frames.push(f);
    }
    eq(frames.at(-1).clock,base+s.until);
    for(const m of s.markers)eq(frames[m.frame].clock,base+m.sample);
  }
  eq(frames.length,total);
  return frames;
}

// Preflight the proposed cuts using the recorded body, NOT a claim about
// what will be legible in the new pictures. Never compare across a cut
// or charge the game's hiding animation to the player's free turn.
function profile(shot,frames,trace){
  const poses=frames.map(f=>trace[f.body-1]);
  const tablet=poses.filter(p=>p[8]).length,torch=poses.filter(p=>p[7]).length;
  let peak=null;
  for(let i=1;i<poses.length;i++){
    const a=poses[i-1],b=poses[i];
    if(a[6]!=='free'||b[6]!=='free')continue;
    const turn=Math.abs(b[4]-a[4])*180/Math.PI;
    if(turn>(peak?.degrees??0))peak={output:frames[i].output,degrees:turn};
  }
  if(shot.name.endsWith('-tablet'))assert(tablet>0);
  return {tablet,torch,peakFreeYaw:peak};
}

export function indexNight(visit,proof,movie,comparison){
  const {r,v,page,views}=visit,{measured:m}=proof;
  eq([page,views,v.identity.seed,v.identity.tier],[m.page,m.views,seed,'desktop']);
  eq([digest(arc().commands),v.commands,proof.commands,movie.commands],Array(4).fill(arcDigest));
  eq(r.history,[movie.result]);
  eq([movie.result.line,r.final.result.win,movie.result.jobsFixed],[m.ending.line,true,3]);
  eq(r.phases.map(p=>p[0]),['title','night','dawn','title']);
  for(const key of ['traces','beats','inputs','senses','story','history','final'])eq(digest(r[key]),movie.same[key],key);
  const {fps,step,total,shots}=nightShots(),base=v.entry.clock.steps;
  eq([movie.fps,movie.step,movie.identity],[fps,step,m.identity]);
  eq([movie.clip.dawn.steps,movie.clip.continuedTo.steps],[base+r.traces.length,r.ending.steps]);
  const escape=shots.find(s=>s.name==='escape'),doors=shots.at(-1);
  eq([escape.from,escape.until,escape.count],[movie.from,movie.clip.until,movie.frames.length]);
  eq([movie.count,comparison.hashes.length,comparison.summary.video],[escape.count,escape.count,movie.sha]);
  eq([digest(comparison.hashes),new Set(comparison.hashes).size],[comparison.summary.frames,escape.count]);
  eq(movie.frames.map(f=>f.body),Array.from({length:escape.count},(_,i)=>escape.from+i*step));
  eq(doors.from,r.traces.length);assert(doors.until-doors.from<m.ending.limit);
  eq(m.ending.links.slice(0,3).map(([age,y])=>[age,y]),[[0,1.15],[108,.834311],[180,.05]]);
  const rows=new Map(shots.map(s=>[s.name,{...s,markers:[]}]));
  function mark(name,t,label,check){
    const shot=rows.get(name),row=r.beats[t*hz/period],k=t*hz+1;
    eq([row.t,row.body,r.traces[k-1][0]],[t,k-1,k]);
    assert(k>=shot.from&&k<=shot.until,label);
    const picture=Math.ceil((k-shot.from)/step),sample=shot.from+picture*step;
    assert(sample<=shot.until&&sample>=k&&sample-k<step);
    check(row,r.traces[k-1]);
    shot.markers.push({label,t,clock:row.clock,body:k,sample,frame:shot.output+picture});
  }
  function cue(name,t,what,key,value){
    mark(name,t,what+' '+value,b=>eq(b.cues.filter(c=>c.what===what).map(c=>c[key]),[value]));
  }
  mark('midnight',0,'office',b=>eq([b.clock,v.start[5]],['12:00 AM','office']));
  for(const [name,t,job,n] of [['first',28,'J1',1],['second',289,'J12',2],['third',521.5,'J6',3],['clear',717.5,null,3]]){
    mark(name+'-tablet',t,job??'all fixed',(b,p)=>{
      eq([p[8],b.pose[8],b.jobs.length],[true,true,n]);
      eq(b.jobs.filter(j=>j[3]===-1).map(j=>j[0]),job?[job]:[]);
    });
  }
  cue('amphora',36.75,'knocked','thing','N22');
  cue('amphora',36.75,'hunt starts','who','listener');
  for(const [name,t,job] of [['breaker',47.25,'J1'],['tap',341.25,'J12'],['sensor',571.5,'J6']])
    cue(name,t,'fault fixed','job',job);
  for(const [name,t,spot] of [['boilers',52,'H7'],['stall',345.75,'H23'],['escape',580.25,'H12']]){
    cue(name,t,'in hiding','spot',spot);
    eq(r.traces[t*hz].slice(6,10),['hidden',false,false,Number(spot.slice(1))-1]);
  }
  cue('sensor',571,'hunt starts','who','lamp');
  mark('escape',576,'first running step',(b,p)=>eq([b.pose[6],p[0],r.senses[b.body/period].seen],['sneak',proof.prefix.firstDifferent,true]));
  cue('doors',719.75,'dawn','chain',true);
  const indexed=[...rows.values()];
  for(const shot of indexed){
    assert(shot.markers.length);shot.markers.sort((a,b)=>a.frame-b.frame);
    if(shot.phase==='night')assert(shot.until<doors.from);
    for(const e of shot.markers)assert(e.frame>=shot.output&&e.frame<shot.output+shot.count);
  }
  const [breakAway,hidden]=rows.get('escape').markers.map(m=>m.frame-escape.output);
  eq([breakAway,hidden],[comparison.summary.transitions.turns[0],comparison.summary.transitions.hide]);
  eq(movie.frames[hidden].spot,'H12');
  const index={kind:'Phase 5 source index, not rendered',game:m.identity.game,seed,commands:arcDigest,
    base,step,fps,total,seconds:total/fps,unrecorded:total-escape.count,reuse:movie.sha,
    shots:indexed,reportAfterCut:movie.result.line};
  const frames=nightFrames(index),needed=frames.filter(f=>f.reuse===null);
  eq(needed.length,index.unrecorded);
  eq(frames.filter(f=>f.reuse!==null).map(f=>[f.reuse,f.body,f.clock]),
    movie.frames.map(f=>[f.i,f.body,f.clock.steps]));
  for(const s of indexed){
    const part=frames.slice(s.output,s.output+s.count);
    if(s.phase==='night')s.profile=profile(s,part,r.traces);
    else assert(part.every(f=>f.body===r.traces.length&&f.clock<r.ending.steps));
  }
  return {...index,captureList:digest(needed)};
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [dir,arcFile,clip,decoded,out,mode,...args]=process.argv.slice(2);
  eq(args,[]);assert(!mode||mode==='--verify');local(dir,arcFile,clip,decoded,out);
  const raw=read(arcFile),z=read(join(clip,'frames.json.gz')),data=read(decoded);
  const movie=JSON.parse(gunzipSync(z)),record=JSON.parse(data);
  eq([sha(raw),sha(z)],[movie.compared,record.summary.source]);
  eq([record.summary.recording,record.summary.input],[sha(raw),arcDigest]);
  eq(sha(read(join(clip,movie.name))),movie.sha);
  const index=indexNight(load(dir,'arc'),JSON.parse(raw),movie,record);
  for(const s of index.shots)console.log(s.name,s.output,s.count,s.source,JSON.stringify(s.markers),JSON.stringify(s.profile??null));
  console.log('Pending frame list',index.captureList);
  console.log('Planned',index.total,'frames at',index.fps,'fps,',index.unrecorded,'not recorded');
  receipt(mode?'read':'write',out,{...index,walk:sha(raw),motion:sha(z),decode:sha(data)},'R480 night index');
}
