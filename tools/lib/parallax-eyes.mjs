// R664. Attribute differences inside EACH eye, before the lunge. Use
// the drawn root, not AI coordinates; a projected head is not proof
// of visible pixels. All four exposures are from one stopped pose.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {cloud} from './parallax-run.mjs';
import {clocks,order} from './parallax-live.mjs';
import {split,packets,dawn} from './daybreak-route.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {sample as baseline} from './daybreak-eyes.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
const eq=assert.deepStrictEqual,rd=fs.readFileSync,round=x=>+x.toFixed(6);
const w='out/work',old=w+'/daybreak509-cloud/',now=w+'/parallax511-cloud/';
const ref='05020e291062f315af7222aee5f8e57411a4f379a7931c9cfdecb1df87461cea';
const samples='fc7d126c5740da5ccc43556df8c112e887ef368db5543ec9784e9f2072aa3aad';
const controls={look:[41985,42091],run:[41310,41476],bull:[null,dawn]};
const key=(m,k)=>m+':'+k;

// e.view is the eye's world transform. A horizontal bearing at eye
// height does not imply a head in the crop, even if the root is in front.
export function bearing(e,j,fig){
  const {view:a,proj:p,vp}=e;
  eq([vp,p[0],p[5],p[8],p[9],p[11]],[[640*j,0,640,640],1,1,0,0,-1]);
  assert(a.length===16&&a.every(Number.isFinite)&&p.length===16&&p.every(Number.isFinite));
  const world=new Matrix4().fromArray(a);
  assert(Math.abs(world.determinant()-1)<1e-6);
  const point=new Vector3(fig.at[0],a[13],fig.at[2]).applyMatrix4(world.invert());
  const dx=fig.at[0]-a[12],dz=fig.at[2]-a[14],right=a[0]*dx+a[2]*dz,back=a[8]*dx+a[10]*dz;
  assert(Math.abs(right-point.x)<1e-6&&Math.abs(back-point.z)<1e-6);
  const angle=180*Math.atan2(right,-back)/Math.PI;
  const inside=point.z<0&&Math.abs(point.x*p[0])<=-point.z;
  eq(inside,Math.abs(angle)<=45);
  return {degrees:round(angle),inside,depth:round(-point.z)};
}

// The bare-stage pair keeps other actors, the hands, the light, the
// veil and text. Classify rays, not counts subtracted from other counts.
// Restored support is evidence of scenery dependence, not of which mesh
// was in front; occlusion and a change of background can both matter.
export function support(b,j,n,runs,live,stage){
  const mask=new Uint8Array(n*n);
  for(const [start,length] of runs)mask.fill(1,start,start+length);
  const counts=()=>({visible:0,stripped:0,shared:0,sameRGB:0,stageOnly:0,liveOnly:0,
    faint:0,strong:0,stageStrong:0,stageOnlyStrong:0});
  const all=counts(),head=counts();
  const {live:a,pursuer:z,scenery:c,sceneryEnemy:d}=b;
  function score(u,v,i){
    const r=u[i]-v[i],g=u[i+1]-v[i+1],b=u[i+2]-v[i+2];
    return !(r||g||b)?0:Math.abs(r+g+b)>9?2:1;
  }
  function add(q,L,S,i){
    if(L){
      q.visible++;
      if(L===2)q.strong++;else q.faint++;
      if(!S)q.liveOnly++;
      else{q.shared++;if(!score(a,c,i))q.sameRGB++;}
    }
    if(S){
      q.stripped++;if(S===2)q.stageStrong++;
      if(!L){q.stageOnly++;if(S===2)q.stageOnlyStrong++;}
    }
  }
  for(let y=0;y<n;y++)for(let x=0,i=3*n*(2*y+j);x<n;x++,i+=3){
    const L=score(a,z,i),S=score(c,d,i);
    if(!(L||S))continue;
    add(all,L,S,i);if(mask[y*n+x])add(head,L,S,i);
  }
  for(const q of [all,head]){
    eq(q.shared+q.stageOnly,q.stripped);eq(q.shared+q.liveOnly,q.visible);
    eq(q.strong+q.faint,q.visible);assert(q.sameRGB<=q.shared);
  }
  for(const [f,q,s,k] of [['visible',live,'strong','strong'],['stripped',stage,'stageStrong','strong']]){
    eq([all[f],head[f],all[s],head[s]],[q.changed,q.inside,q[k],q.headStrong]);
  }
  eq(live.projected,stage.projected);
  return {all,head};
}
function pose(s,r){
  const actor=r.actors[s.actor],fig=r.figures[s.actor];
  eq([s.draw.mode,r.phase,r.game.steps,r.night,r.game.torch,r.game.tablet,
    r.game.phase,r.veil.dark,fig.name,fig.shown,s.draw.eyes.length],
    ['moving','night',s.step,1,false,false,'free',0,actor.id,true,2]);
  const [x,,z]=fig.at;
  return {actor:actor.id,shown:fig.shown,root:fig.at,rule:[actor.x,actor.z],sees:actor.sees,
    offset:round(Math.hypot(x-actor.x,z-actor.z)),yaw:round(r.game.yaw),pitch:round(r.game.pitch),
    distance:round(Math.hypot(x-r.game.shownX,z-r.game.shownZ)),lens:hash(s.draw.eyes)};
}
export async function sample(p,s,r,b){
  const q=await baseline(p,s,r,b);
  if(!s.audit)return q;
  const n=p.eye;
  eq([s.actor,s.omitted,s.audit.reads,s.audit.meshes,s.audit.counts],
    [0,11,2,169,{rooms:81,joined:21,greybox:3,props:46,'night things':18}]);
  const data=pose(s,r);
  eq([r.night,s.frames.at(-1).copy,q.same,data.actor],[1,'live',true,'statue']);
  for(const [j,e] of q.eyes.entries()){
    e.bearing=bearing(s.draw.eyes[j],j,r.figures[0]);
    e.stage=compareEye(b.scenery,b.sceneryEnemy,n,j,s.head[j]);
    e.support=support(b,j,n,s.head[j],e.body,e.stage);
  }
  return {...q,pose:data,audit:s.audit,omitted:s.omitted};
}

// The old recording ran the client before the title-board-only change.
// Replay isn't inferred from the final catch. Check all readings up to
// AND INCLUDING first contact, ignoring presentation-only redraw counters.
export function match(a,b){
  const m=b.mode,[first,end]=clocks[m],stop=b.interruption.i;
  eq([a.mode,a.device,a.card,a.version,a.iwer,a.eye,a.query,a.interruption.i,a.interruption.step],
    [m,b.device,b.card,b.version,b.iwer,640,b.query,stop,end]);
  const stamp=h=>[h.step,h.phase,h.t,h.result,h.catch.who,h.catch.steps];
  eq(stamp(a.interruption),stamp(b.interruption));
  eq([a.beats.length,a.log.length-b.log.length],[b.beats.length,6]);
  let drift=0,shown=0,tick=0,direction=0,view=0,prompts=0;
  const log=r=>[r.i,r.nightSteps,r.game.steps,r.asked,r.phase,r.night,r.t,r.seed,r.rule,
    r.player,r.actors,r.figures,r.result,r.reports,r.alerts,r.outage,r.water,r.nightClock,
    r.game.eye,r.game.phase,r.game.pace,r.game.torch,r.game.tablet,r.game.cam,r.game.crouch,
    r.game.hidden,r.game.holding,r.controls.n];
  for(let i=0;i<=stop;i++){
    const r=a.log[i],s=b.log[i],x=r.game,y=s.game,at=m+' display '+i;
    eq(r.clock-a.log[2].clock,s.clock-b.log[2].clock,at);
    eq(log(r),log(s),at);
    if(i<packets)eq(r.controls,s.controls,at);
    drift=Math.max(drift,Math.hypot(x.x-y.x,x.z-y.z));
    shown=Math.max(shown,Math.hypot(x.shownX-y.shownX,x.shownZ-y.shownZ));
    const turn=Math.abs(x.yaw-y.yaw)>1e-6||Math.abs(x.pitch-y.pitch)>1e-6;
    if(turn){assert(i>=packets&&!x.torch&&!y.torch,at);view++;}
    if(r.prompt!==s.prompt)prompts++;
  }
  const events=[];
  for(const [i,s] of b.beats.entries()){
    const r=a.beats[i],at=m+' callback '+i;
    const pick=o=>[o.step,o.rule,o.phase,o.events,o.jobs,o.outage,o.broken,o.caught,o.awake,
      o.storageOpen,o.progress,o.wet,o.holding,o.input.pace,o.input.flash,o.input.tablet,
      o.input.hide,o.input.leave,o.input.fix,o.input.sw,o.input.bumps,o.input.throws,o.input.lures];
    eq(pick(r),pick(s),at);
    const x=r.input,y=s.input;
    tick=Math.max(tick,Math.hypot(x.x-y.x,x.y-y.y));
    if(Math.hypot(x.fx-y.fx,x.fy-y.fy,x.fup-y.fup)>1e-6){
      assert(r.step>split&&!x.flash&&!y.flash,at);direction++;
    }
    if(s.step>split)for(const e of s.events)if(e.type!=='aware')events.push([s.step,e.type,e.who]);
  }
  eq(events,[[first,'hunt','statue'],[end-1,'caught','statue']]);
  assert(Math.max(drift,shown,tick)<1e-6&&view>0&&direction>0,m);
  return {rows:stop+1,beats:a.beats.length,drift,shown,tick,view,direction,prompts,events,
    poseLog:hash(b.log.slice(0,stop+1).map(log)),result:b.interruption.result};
}
const packet=(v,k)=>v.shots.find(s=>s.step===k&&!s.age);
const previous=(q,m,k)=>q.views.find(x=>x.m===m&&x.k===k&&!x.age);
function original(m,receipt){
  const get=name=>{
    const path=m+'/'+name,b=rd(old+path);
    eq(receipt.entries[path],[b.length,sha(b)],path);
    return b;
  };
  const v=JSON.parse(gunzipSync(get('visit.json.gz')));
  eq([v.mode,v.eye,v.card,v.summary.game,v.errors,v.failed,v.blocked],
    [m,640,receipt.test.name,'da3dbcd4b1168befa57a5d65c0e06099e1c55837',[],[],[]]);
  return {v,get};
}
async function readOld(m,rec,proof,marks){
  const {v,get}=original(m,rec),stat=proof.stats.find(x=>x.mode===m);
  const [first,end]=clocks[m]??controls[m];
  eq([stat.steps,v.interruption.step,v.interruption.result.jobsFixed],[end,end,3]);
  if(m==='bull'){
    eq([stat.events,v.interruption.phase,v.interruption.result.win],[[],'dawn',true]);
    const s=packet(v,dawn),b=await decode(s,640,get),q=previous(proof,m,dawn);
    eq([q.live,q.phase,q.nightClock,sha(b.live)],[s.frames[0].rgb,'dawn','6:00 AM',q.live]);
    return {v,rows:[{m,k:dawn,live:q.live,win:true}]};
  }
  eq([stat.events[0],stat.caughtBy],[ [first,'hunt',m==='run'?'listener':'statue'],v.interruption.result.caughtBy ]);
  const rows=[];
  for(const s of v.shots){
    const k=s.step;if(s.age||k>=end||!(marks?marks.includes(k):k>first))continue;
    const q=previous(proof,m,k),r=v.log[s.index],b=await decode(s,640,get);
    const data=pose(s,r);
    eq([q.lens,q.actor,q.live,q.age],[data.lens,data.actor,sha(b.live),0]);
    assert(b.live.equals(b.held)&&b.held.equals(b.again));
    const eyes=s.draw.eyes.map((e,j)=>{
      const body=compareEye(b.live,b.pursuer,640,j,s.head[j]);
      eq(body,q.eyes[j].body);
      return {body,bearing:bearing(e,j,r.figures[s.actor])};
    });
    rows.push({m,k,live:q.live,pose:data,eyes});
  }
  if(marks)eq(rows.map(r=>r.k),marks);
  eq(rows.at(-1).k,end-1);
  return {v,rows};
}
function summarize(rows){
  const both=fn=>rows.filter(row=>row.eyes.every(fn)).map(r=>r.k);
  return {pairs:rows.length,axis:both(e=>e.bearing.inside),changed:both(e=>e.body.changed),
    stronger:both(e=>e.body.strong),projected:both(e=>e.body.projected),head:both(e=>e.body.headStrong),
    stage:both(e=>e.stage?.strong),stageHead:both(e=>e.stage?.headStrong),
    noLive:both(e=>!e.body.changed),faintOnly:both(e=>e.body.changed&&!e.body.strong)};
}
export async function audit(){
  const receipt=rd(old+'receipt.json'),pixels=rd(w+'/pixels509.json');
  eq([sha(receipt),sha(pixels)],[ref,samples]);
  const prior=JSON.parse(receipt),proof=JSON.parse(pixels),current=JSON.parse(rd(now+'receipt.json'));
  eq([prior.ok,prior.errors,prior.test.name,prior.browser,proof.receipt],
    [true,[],current.test.name,current.browser,ref]);
  const {visits,views,...record}=await cloud(w,sample);
  eq(Object.keys(visits),order);eq(record.receipt,sha(rd(now+'receipt.json')));
  const paired={},before={},after={},oldControls={},matched={},shared=[];
  for(const m of Object.keys(clocks)){
    const [hunt,end]=clocks[m],b=visits[m],line=views.filter(q=>q.m===m);
    const rows=line.filter(q=>q.pose),marks=rows.map(q=>q.k);
    const a=await readOld(m,prior,proof,marks);
    paired[m]=match(a.v,b);
    before[m]=a.rows;
    for(const k of [41073,41103,split]){
      const p=previous(proof,m,k),q=previous({views},m,k);
      eq([p.live,p.lens],[q.live,q.lens],key(m,k));shared.push([m,k,p.live]);
    }
    for(const [i,q] of rows.entries()){
      const o=a.rows[i];
      eq([q.k,q.phase,q.pose.root,q.pose.rule,q.pose.shown,q.pose.sees],
         [o.k,'night',o.pose.root,o.pose.rule,true,o.pose.sees]);
      assert(q.pose.lens!==o.pose.lens,key(m,q.k));
    }
    const approach=r=>r.k>hunt&&r.k<end;
    const from=a.rows.filter(approach),to=rows.filter(approach);
    eq(from.map(q=>q.k),to.map(q=>q.k));
    assert(from.every(q=>q.eyes.every(e=>!e.bearing.inside&&!e.body.projected&&!e.body.changed)));
    eq([to[0].k,to.at(-1).k],[hunt+1,end-1]);
    const count={old:summarize(from),turned:summarize(to)};
    after[m]=count;
    console.log('Matched',m,JSON.stringify({...paired[m],result:undefined}));
    console.log('Approach',m,JSON.stringify(count));
    for(const q of rows)console.log('Pair',m,q.k,q.pose.distance,...q.eyes.map(e=>
      [e.bearing.degrees,e.body.projected,e.body.changed,e.body.strong,e.body.inside,e.body.headStrong,
        e.stage.changed,e.stage.strong,e.stage.headStrong,e.support.all.stageOnly,e.support.all.sameRGB].join('/')));
  }
  for(const m of Object.keys(controls)){
    const {v,rows}=await readOld(m,prior,proof);
    oldControls[m]=rows;
    if(m==='bull')continue;
    const s=summarize(rows);matched[m]=s;
    if(m==='look')for(const row of rows){
      const k=row.k,a=v.log[packet(v,k).index],b=visits.hold.log[packet(visits.hold,k).index];
      eq([a.game.steps,a.player,a.actors,a.figures,a.t],[b.game.steps,b.player,b.actors,b.figures,b.t]);
    }
    console.log('Control',m,JSON.stringify(s));
  }
  eq(Object.values(after).map(c=>c.old.pairs),[8,4,5,9]);
  eq([matched.look.pairs,matched.look.stronger.length,matched.run.pairs,matched.run.stronger.length],[8,7,10,6]);
  eq([hz,shared.length],[60,12]);
  const findings={paired,shared,after,matched};
  console.log('Findings',hash(findings));
  return {...record,ref,samples,findings,views,before,oldControls};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...args]=process.argv.slice(2);eq(args,[]);assert(['scan','write','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const a=await audit(),b=Buffer.from(JSON.stringify(a)+'\n'),file=w+'/pixels511.json';
  if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
  if(op!=='scan')assert(b.equals(rd(file)));
  console.log('Evidence',sha(b),b.length);
}
