// R662. Player views come from the moving browser only. A silhouette is
// attributed to a creature only if hiding just that actor changes pixels
// and the original unaltered moving view is recovered at the same step.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {cloud} from './daybreak-run.mjs';
import {order,endAge,managed} from './daybreak-live.mjs';
import {choices,split,dawn} from './daybreak-route.mjs';
import {sample as probe} from './portico-eyes.mjs';
import {sample as screen} from './relay-eyes.mjs';
import {compareEye} from './stall-xr-pixels.mjs';

const eq=assert.deepStrictEqual,rd=fs.readFileSync,round=x=>+x.toFixed(6);
function range(b,n,e){
  let peak=0,lit=0,bright=0,sum=0;
  for(let y=0;y<n;y++){
    for(let i=3*n*(2*y+e),end=i+3*n;i<end;i+=3){
      const v=Math.max(b[i],b[i+1],b[i+2]);sum+=b[i]+b[i+1]+b[i+2];
      lit+=+(v>0);bright+=+(v>=128);peak=Math.max(peak,v);
    }
  }
  return {peak,lit,bright,mean:round(sum/(3*n*n))};
}

export async function sample(p,s,r,b){
  return sampleCover(p,s,r,b,'free');
}
// The original paths must remain outside. A caller testing an actual
// entry supplies the expected body phase from its independent timeline.
export async function sampleCover(p,s,r,b,cover,torch=false){
  if(p.mode==='probe')return probe(p,s,r,b);
  const m=p.mode,k=s.step,n=p.eye,age=s.age??0,at=m+' '+k+' +'+age;
  const actor=r.actors[s.actor],d=s.draw,live=sha(b.live);
  eq([n,r.game.steps,s.clock,s.actor,live,s.frames[0].frame],
    [640,k,r.clock,p.enemy,s.frames[0].rgb,r.count],at);
  const common={m,k,age,phase:r.phase,t:r.t,night:r.night,nightClock:r.nightClock,live,
    mode:r.actors[2].mode,position:[r.game.x,r.game.z].map(round),cam:r.game.cam,
    signal:r.signal?.set??null,outage:r.outage,summaryLine:r.summaryLine,closing:r.closing,
    report:r.reports.at(-1)?.line??null,started:r.started,seed:r.seed,
    actor:actor.id,action:actor.mode,room:r.player.room,screen:r.screen,
    torch:r.game.torch,tablet:d.drawn,cover:r.game.phase,pace:r.game.pace,prompt:r.prompt,
    dark:round(r.veil.dark),cut:round(r.veil.cut),black:r.caught?.black??false,
    range:[0,1].map(e=>range(b.live,n,e)),lens:hash(d.eyes),exposure:d.camera};
  if(d.drawn){
    eq([r.night,k>split,r.game.tablet,r.outage,r.nightClock],[1,false,true,false,'5:42 AM'],at);
    const a=await screen({...p,portico:true},s,r,b);
    eq([a.face,a.cam,a.strip,a.card],['picture',1,['5:42 AM    Camera 2 of 9: Great Hall','Nothing broken right now.'],null]);
    return {...a,...common};
  }
  if(b.held){
    assert(b.live.equals(b.held)&&b.held.equals(b.again),at+' unrecovered moving frame');
    assert(b.pursuer&&s.head.length===2);
    eq([r.night,r.game.torch,r.game.tablet,r.game.phase],[1,torch,false,cover],at);
    const a=await screen(p,s,r,b);
    for(const [e,eye] of a.eyes.entries()){
      const x=compareEye(b.held,b.pursuer,n,e,s.head[e]);
      assert(x.changed>=x.strong&&x.changed>=x.inside&&x.projected>=x.inside&&x.inside>=x.headStrong);
      if(!x.changed)eq(x.box,null);
      eye.body=x;
    }
    return {...a,...common};
  }
  // No mask for black, the door cut, title, or fresh start. Inspect the
  // entire eye and retain both the presentation age and the body counter.
  eq([Object.keys(b),s.head,d.drawn,r.prompt],[['live'],null,false,null],at);
  // The title board (order 1000) draws above the rig's cut (999).
  // A lift reset or interrupted entry can leave a full cut on the
  // first title frame. Verify the board, not the room behind it.
  const interrupted=p.third==='H17'&&p.seed===7&&p.caught&&cover==='entering';
  if((p.watchShrine||p.fourth==='H17'||interrupted)&&common.phase==='title'&&common.dark===1){
    eq([common.screen,common.cut,common.black,r.titleSteps,r.title[1]],
      ['title',1,false,1,common.report],at);
    assert(common.range.every(a=>a.bright>0),at);
  }else if(common.black||common.dark===1)eq(common.range.map(a=>[a.peak,a.lit]),[[0,0],[0,0]],at);
  return {...common,eyes:common.range.map(()=>({})),same:null};
}

export function evaluate(views){
  const key=(m,k,a)=>[m,k,a].join(':'),all=new Map(views.map(q=>[key(q.m,q.k,q.age),q]));
  eq([all.size,views.length],[0,0].map(()=>order.reduce((a,m)=>a+managed(m).marks.length,0)));
  function at(m,k,a=0){const q=all.get(key(m,k,a));assert(q,key(m,k,a));return q;}
  const chase=[],first={},ends=[],cuts=[],crops=[],plates=[],redraw=[];
  for(const m of choices){
    const {last,caught,phase}=managed(m),limit=endAge[phase],line=views.filter(r=>r.m===m);
    for(const q of line){
      const {eyes,k,age,actor,action,nightClock}=q;
      if(q.black||q.dark===1)cuts.push([m,k,age]);
      if(q.same===false)redraw.push([m,k,q.exposure,q.redraw]);
      if(q.tablet)plates.push([m,k,...eyes.map(e=>[e.face.parts[0].bright,...e.strip.parts.slice(0,2).map(r=>r.bright),
        e.tiles.parts.filter(t=>t.bright>0).length])]);
      for(const [i,e] of eyes.entries())if(e.words?.out)crops.push([m,k,age,i,e.words.out,e.words.all]);
      if(!eyes[0].body)continue;
      const pair=eyes.map(({body:b})=>[b.projected,b.changed,b.strong,b.headStrong]);
      chase.push([m,k,age,actor,action,nightClock,...pair]);
      const index=first[m]??={};
      for(const [field,test] of [['any',x=>x.changed],['contrast',x=>x.strong],['head',x=>x.headStrong]]){
        if(!index[field]&&eyes.every(a=>test(a.body)))index[field]=[k,age,...eyes.map(a=>test(a.body))];
      }
    }
    const before=at(m,last-1),end=at(m,last),wait=at(m,last,limit+hz),press=at(m,0,limit+hz),
      release=at(m,15,limit+hz+15);
    eq([before.phase,end.phase,wait.phase,wait.screen,wait.dark,press.night,release.night],
      ['night',phase,'title','title',0,2,2],m);
    for(const v of [wait,release])assert(v.range.every(a=>a.lit>0),m+' empty view');
    if(caught){
      eq([end.black,at(m,last,84).black,at(m,last,85).black,at(m,last,179).black],
        [false,false,true,true]);
      for(const age of [85,145,179])eq(at(m,last,age).range.map(a=>a.peak),[0,0]);
    }else{
      eq([last,before.nightClock,end.nightClock,at(m,last,180).screen],[dawn,'5:59 AM','6:00 AM','words']);
      for(const age of [60,90,120,180,210,240])assert(at(m,last,age).range.every(a=>a.lit>0));
    }
    ends.push([m,end.t,end.nightClock,end.phase,wait.range.map(a=>a.bright),release.range.map(a=>a.peak)]);
  }
  eq(plates.length,choices.length*2);
  // A new office start is not an image from the prior report. Keep
  // comparisons per path so a difference can be inspected, not erased.
  const starts=choices.map(m=>[m,...views.filter(q=>q.m===m&&q.night===2).map(q=>q.live)]);
  for(const [name,a] of Object.entries({first,ends,cuts,crops,plates,redraw,starts}))console.log(name,JSON.stringify(a));
  console.log('Approaches',JSON.stringify(chase.filter(a=>a[2]||a[4]==='hunt'||a.slice(-2).some(x=>x[1]))));
  return {first,ends,cuts,crops,plates,redraw,starts,chase};
}
export async function audit(w='out/work'){
  const {visits,views,...record}=await cloud(w,sample);
  eq(Object.keys(visits),order);
  const findings=evaluate(views);
  console.log('Pairs',JSON.stringify(record.pairs),'findings',hash(findings));
  return {...record,findings,views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...args]=process.argv.slice(2);eq(args,[]);assert(['scan','write','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const a=await audit(),b=Buffer.from(JSON.stringify(a)+'\n'),file='out/work/pixels509.json';
  if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
  if(op!=='scan')assert(b.equals(rd(file)));
  console.log('Evidence',sha(b),b.length);
}
