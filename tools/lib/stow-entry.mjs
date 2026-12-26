// R730. An observer, not a change to src. First check the approach to
// the moving lid. Then try the timing rule on all three recorded nights.
// node tools/lib/stow-entry.mjs [out/work/ledge574]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {nav,hz,per,hash,sha} from './listener-walk.mjs';
import {buildCreatures} from '../../src/creatures/standins.js';
import {actorOf,round} from './creature-geometry.mjs';
import {engine} from './dock-throw-replay.mjs';
import {order,ends,first,before,rehearsal,schedule as inputs} from './clasp-live.mjs';
import {schedule} from './ledge-live.mjs';
import {current} from './ledge-build.mjs';
import {ending,displays} from './daybreak-check.mjs';
import {folder,contact,surface} from './rush-replay.mjs';
import {entry,release} from './stow-grips.mjs';
import {hands,paths,pose,width,duration} from './stow-sweep.mjs';

const eq=assert.deepStrictEqual;
const wait=hz/4,offset=paths.C.keys[0][0];
eq([per,wait,offset,duration],[15,15,entry-release,offset+wait]);

async function pursuit(run){
  // In session.creature the root position interpolates linearly within
  // one fixed step. Joint motion uses step(), not alpha. Thus the union
  // of the endpoint bounds covers every vertex at every display alpha.
  const {api}=await engine();
  let game,actors,last=0;
  const a=actorOf((m,r)=>actors=buildCreatures(m,r),2),track=[];
  function step(){
    const s=game.session,b=game.body.state;
    if(!s||b.steps===last)return;
    eq(b.steps,++last);
    const at=[0,1,2].map(i=>s.creature(i,1)),h=at[2].heard;
    actors.step(at,h<0?null:[nav.x[h],nav.y[h]],b.phase==='free'?[b.x,b.eye,b.z]:null);
    if(last<entry||last>=contact)return;
    eq([b.phase,b.hidden,at[2].awake],['entering',16,true]);
    const t=last-release;
    const row=run.log.find(r=>r.night===1&&r.game.steps===last);
    const bounds=[0,1].map(alpha=>{
      const state=[0,1,2].map(i=>s.creature(i,alpha));
      actors.place(state);
      actors.group.updateMatrixWorld(true);
      const root=a.r.root.matrixWorld.elements;
      eq([root[12],root[14]],[state[2].x,state[2].z]);
      const {parts,stamp}=surface(a);
      if(!alpha&&row)eq(a.r.root.position.toArray().map(x=>+x.toFixed(2)),row.figures[2].at);
      const near=parts.map(q=>[q.name,Math.max(...q.pts.map(p=>p.z))]).sort((a,b)=>b[1]-a[1])[0];
      assert(near[1]>root[14]&&near[1]<root[14]+1.5);
      return {stamp,near};
    });
    // Slide and angle never change on the same interval. Both endpoints
    // of the panel have monotone z. Include all shoulder cut-outs too.
    const back=Math.max(...bounds.map(t=>t.near[1]));
    const gaps=hands.map(h=>{
      const limits=[t,t+1].map(k=>pose('C',h,k));
      assert(limits[0].angle===limits[1].angle||limits[0].z===limits[1].z);
      const near=Math.min(...limits.flatMap(p=>[p.point(0).z,p.point(width).z]));
      return round(near-back-.00001);
    });
    track.push({k:last,bounds,gaps});
  }
  const {u}=await rehearsal({...api,makeHands(o){
    game=o.game;
    const hand=api.makeHands(o);
    return {...hand,rest(...args){const out=hand.rest(...args);step();return out;}};
  }},inputs('run'));
  step();
  eq([last,track.length],[contact,wait]);
  const min=hands.map((_,i)=>Math.min(...track.map(t=>t.gaps[i])));
  console.log('Approach',JSON.stringify(track.map(t=>[t.k,...t.gaps,t.bounds[1].near[0]])));
  assert(min.every(g=>g>0));
  return {body:u.body,rules:u.rules,poses:track.length,track:hash(track),min};
}

// This trial keeps *only* a clock under black. No draw while entering,
// no prediction, no change at all for ordinary hiding or the Statue.
// It can lose an opportunity if the first display has been dropped.
// It must never replace a visible, partially-open door with a parked one.
export function watch(){
  let arm=null;
  return ({phase,game:g,veil,caught,light,night})=>{
    const k=g.steps;
    if(g.phase!=='entering'||g.hidden!==16||!hands.includes(light)||
       arm&&(k<arm.k||night!==arm.night||light!==arm.light))arm=null;
    else if(phase==='night'&&veil.dark===1)arm??={k,night,light};
    else if(!arm||phase!=='caught'||caught?.who!=='listener'||caught.black!==false||
            k-arm.k<wait)arm=null;
    if(!arm)return null;
    return {step:Math.min(wait,k-arm.k),hand:light==='right'?'left':'right',draw:phase==='caught'};
  };
}
function check(v){
  const {mode,log}=v,p=schedule(mode),{entry:lastFree,last,who}=ends[mode];
  // The R727 flashlight visit carries extra zero-step stock/hem probes.
  // Validate its complete saved log (including those probes) rather than
  // feeding the extra draws into a legacy counter which never saw them.
  const stats=mode==='beam'?{log:log.length,shots:v.shots.length,frames:v.shots.reduce((n,r)=>n+r.frames.length,0)}
    :displays(v,p,current,{seed:7,count:first,tape:before});
  if(mode==='beam')eq(sha(JSON.stringify(v)+'\n'),'3cd018f60ac90d29793ae8365dc3ae317dcffb4bc550ad04bef87ff2952b2db8');
  const {line,next,clock,caughtBy}=ending(v,p,{seed:7,hide:p.caught?null:'H17'});
  eq([caughtBy,next],[who,[2,8,15]]);
  const observer=watch(),signs=log.map(r=>observer(r));
  const armed=signs.flatMap((q,i)=>q?[[i,log[i].game.steps,q.step,q.draw]]:[]);
  const at=armed[0][0],frame=log[at],end=log[v.interruption.i];
  eq([frame.game.steps,frame.phase,frame.veil.dark,frame.game.phase,frame.game.hidden],
     [lastFree,'night',1,'entering',16]);
  const visible=[];
  for(const [i,r] of log.entries()){
    const q=signs[i];
    const show=mode==='run'&&r.phase==='caught'&&!r.caught.black;
    eq(!!q?.draw,show);
    if(!q)continue;
    if(!show){
      eq([r.night,r.phase,r.veil.dark],[1,'night',1]);
      continue;
    }
    eq([r.night,r.caught.who,q.hand,q.step,r.game.steps,r.caught.beam],
      [1,'listener','left',wait,last,true]);
    visible.push(r.clock-end.clock);
  }
  eq(signs.at(-1),null);
  eq([end.game.steps,end.result.jobsFixed,end.result.caughtBy],[last,3,who]);
  if(mode==='run'){
    eq([visible[0],visible.at(-1)],[0,84]);
    eq(armed.filter(a=>!a[3]).map(a=>a[2]),[0,5,10,14]);
    const black=log.find(r=>r.caught?.black);
    eq([black.clock-end.clock,black.veil.dark],[85,1]);
    // Deliberately withhold the entry, shorten the gap, switch hands or
    // change visit. None may arm or uncover a lid on the first catch.
    const short={...end,game:{...end.game,steps:last-1}};
    for(const after of [short,{...end,night:2},{...end,light:'left'},
      {...end,game:{...end.game,hidden:17}},{...end,game:{...end.game,phase:'hidden'}},
      {...end,caught:{...end.caught,who:'statue'}},black]){
      const f=watch();f(frame);eq(f(after),null);eq(f(end),null);
    }
    eq(watch()(end),null);
    const missing=watch();missing(log[at+1]);eq(missing(end),null);
    const mirror=watch();
    for(const r of [frame,end])eq(mirror({...r,light:'left'}).hand,'right');
  }
  return {mode,stats,visit:sha(JSON.stringify(v)+'\n'),clock,line,next,
    entering:lastFree,last,armed:hash(armed),visible};
}
export async function timing(dir=folder){
  const b=readFileSync(join(dir,'room.json.xz'));
  eq(sha(b),'f134c7de9a2f00aca8284ae382566b774d15ec2b0d3bd37b82f4fe36b8c54a55');
  const db=JSON.parse(execFileSync('xz',['-dc'],{input:b,maxBuffer:240*1024**2}));
  const get=m=>db.visits.find(v=>v.mode===m);
  const pursuitTest=await pursuit(get('run'));
  const routes=order.map(m=>{
    const r=check(get(m));eq(r.visit,db.records[m]);return r;
  });
  return {pursuit:pursuitTest,routes,wait,offset};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const proof=await timing(process.argv[2]);
  console.log('Timing',hash(proof),JSON.stringify(proof));
}
