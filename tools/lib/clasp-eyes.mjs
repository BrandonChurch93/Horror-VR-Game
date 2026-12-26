// R722. Score each moving eye against the exact same picture with only
// that one hunter removed. A callback distance is not a visible body,
// and a mesh in the frustum is not proof that the guard can see it.
// AMBER=out/work/amber561 node tools/lib/clasp-eyes.mjs out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import sharp from 'sharp';
import {sha,hash,per,dt} from './listener-walk.mjs';
import {gl} from './xr-edge-pair.mjs';
import {sampleCover} from './daybreak-eyes.mjs';
import {ink} from './shrine-eyes.mjs';
import {direction} from './hasp-eyes.mjs';
import {score} from './van-xr-pixels.mjs';
import {order,ends,schedule} from './clasp-live.mjs';
import {open} from './clasp-run.mjs';
const eq=assert.deepStrictEqual,n=640,sides=[0,1],round=a=>+a.toFixed(6);
const id=(mode,k,age=0)=>[mode,k,age].join(':');
const where=eye=>new Vector3().setFromMatrixPosition(new Matrix4().fromArray(eye.view));

async function sample(p,{s,b,r},v){
  const m=p.mode,k=s.step,age=s.age??0,key=id(m,k,age),{entry,last,enemy,who}=ends[m];
  const cover=k<entry?'free':k<39106?'entering':'hidden';
  // The rules process entry before the hand source sees the hidden
  // state. The very next step turns the torch off without a trigger.
  const torch=m==='beam'&&k>=38210&&k<=39106;
  const q=await sampleCover(p,s,r,b,cover,torch);
  const mask=r.night===1&&(r.phase==='night'||(r.phase==='caught'&&!q.black));
  eq([p.eye,s.actor,s.draw.mode,r.views,r.i,s.frames[0].mode,s.frames[0].frame,
    !!b.pursuer,!!b.held,!!s.head,q.actor,q.tablet,q.outage,q.cover],
    [n,enemy,'moving',2,s.index,'live',r.count,mask,mask,mask,who??'statue',false,false,cover],key);
  eq(s.frames.map(f=>f.mode),Object.keys(b),key);
  for(const f of s.frames)eq([sha(b[f.mode]),sides.map(e=>gl(b[f.mode],n,e))],[f.rgb,f.gl],key+' '+f.mode);
  const head=[r.head.x,r.head.y,r.head.z],eye=s.draw.eyes;
  const mid=where(eye[0]).lerp(where(eye[1]),.5);
  assert(mid.distanceTo(new Vector3(...head))<1e-5,key+' stereo origin');
  const actor=r.actors[enemy],figure=r.figures[enemy];
  if(q.night===1){
    const w=v.beats[Math.floor((k-1)/per)].witness,c=w.cast[enemy];
    eq([q.t,q.t,q.seed,q.torch,q.exposure,q.action,q.actor,q.room,q.black],
      [w.t,dt*Math.floor((k-1)/per),7,torch,9,c.mode,c.id,'antiq',q.phase==='caught'&&age>84],key);
    eq(r.alerts.map(j=>[j.code,j.fixedAt]),[['J2',359.5],['J9',314.5],['J7',632.75]],key);
    eq(r.player.hidden,cover==='hidden'?'H17':null,key);
    if(q.phase==='caught')eq([k,r.catch.steps,r.caught.who,q.prompt],[last,age,who,null],key);
  }else eq([q.night,q.room,q.t,q.seed,r.alerts,q.phase],[2,'office',0,8,[],'night'],key);
  if(mask){
    eq([q.same,q.redraw,figure.name,!!b.bare],[true,null,actor.id,!!q.prompt],key);
    assert(b.live.equals(b.again)&&b.live.equals(b.held),key+' moving view changed');
  }else eq(Object.keys(b),['live'],key);
  const counts=mask?score(b.live,b.pursuer,b.again,n,s.head):null;
  const eyes=q.eyes.map(({body,words},e)=>{
    const printed=ink(b,e,n);
    eq([!!body,!!words,!!printed],[mask,!!b.bare,!!b.bare],key);
    if(mask){
      for(const [f,x] of Object.entries(body))eq(x,counts[e][f],key+' eye '+e+' '+f);
      if(q.dark===1)eq(body.changed,0,key);
      assert(body.changed>=body.strong&&body.strong>=body.headStrong&&body.projected>=body.inside);
    }
    return {...q.range[e],body:body??null,grid:counts?.[e].grid??null,
      prompt:printed?{...printed,out:words.out,all:words.all,margin:words.margin}:null};
  });
  const c=r.cur,handle=c?.code==='H17'?[c.mode,round(c.d*1000),c.held,c.spent,r.pulses,!!r.intent.use]:null;
  return {mode:m,k,age,t:q.t,phase:q.phase,room:q.room,body:q.cover,cover:r.player.hidden,
    live:q.live,projection:q.lens,head:head.map(round),pace:q.pace,torch:q.torch,black:q.black,
    veil:q.dark,prompt:q.prompt,tablet:q.tablet,clock:q.nightClock,exposure:q.exposure,
    actor:actor.id,action:actor.mode,lit:actor.lit,root:mask?figure.at.map(round):null,
    bearing:mask?direction(r.head,figure):null,beam:r.caught?.beam??null,grip:r.controls.left.buttons[1],
    night:q.night,seed:q.seed,screen:q.screen,summary:q.summaryLine,report:q.report,handle,eyes};
}

export async function measure({result,store}){
  eq(Object.keys(result),order);
  const rows=[],path=[],grips=[],words=[],miss=[],clipped=[],intersect=[],reports=[],cuts=[],starts=[],first={};
  const index=new Map(),at=(...args)=>{const k=id(...args);assert(index.has(k),k);return index.get(k);};
  for(const mode of order){
    const p=schedule(mode),{v,observations}=result[mode],{last,entry,offer,who}=ends[mode];
    const ages=[...Array(p.marks.length-p.ages.length).fill(0),...p.ages];
    eq(observations.map(o=>o.s.step),p.marks);eq(observations.map(o=>o.s.age??0),ages);
    const earliest=first[mode]={};
    for(const o of observations){
      const q=await sample(p,o,v),{k,age,eyes,handle,bearing}=q,key=id(mode,k,age);
      assert(!index.has(key));index.set(key,q);rows.push(q);
      if(handle)grips.push([key,q.body,q.cover,...handle]);
      if(bearing){
        path.push([key,q.t,q.body,q.action,q.lit,bearing.metres,bearing.degrees,q.veil,q.beam,
          ...eyes.map(({body:x,grid:y})=>[x.projected,x.changed,x.strong,x.headStrong,y.changed,y.meanDifference,y.clears])]);
        for(const field of ['changed','strong','headStrong']){
          const counts=eyes.map(e=>e.body[field]);
          if(!earliest[field]&&counts.every(Boolean))earliest[field]=[k,age,...counts];
        }
        if(eyes.some(e=>!e.grid.clears))miss.push([key,...eyes.map(e=>e.grid.clears)]);
      }
      if(q.prompt){
        const both=eyes.map(e=>e.prompt);
        words.push([key,...both.map(g=>[g.changed,g.bright,g.all,g.out,g.overlap])]);
        if(both.some(a=>a.out))clipped.push([key,...both.map(a=>a.out)]);
        if(both.some(a=>a.overlap))intersect.push([key,...both.map(a=>a.overlap)]);
      }
      if(eyes.some(e=>!e.lit))cuts.push([key,q.black,q.veil,...eyes.map(e=>e.peak)]);
      if(q.screen==='title'){
        assert(q.summary&&q.summary===q.report&&eyes.every(e=>e.bright>0),key);
        reports.push([mode,age,q.summary,eyes.map(e=>e.bright)]);
      }
    }
    const take=p.labels['H17-grasp'],limit=p.labels['H17-limit'];
    eq([at(mode,offer).body,at(mode,take).handle.slice(2),at(mode,limit-1).handle.slice(2),
      at(mode,limit).handle,at(mode,entry).body],
      ['free',[true,false,4,false],[true,false,4,false],['in',200,true,true,5,true],'entering']);
    const [show,wait,press,fresh]=rows.slice(-4);
    eq([show.phase,wait.phase,wait.veil,press.k,press.night,fresh.k,fresh.night,fresh.seed,fresh.report],
      ['title','title',0,0,2,15,2,8,wait.report]);
    assert(fresh.eyes.every(e=>e.lit>0));
    starts.push([mode,press.live,fresh.live]);
    if(who){
      eq([at(mode,last-1).phase,at(mode,last).phase,at(mode,last,84).black,at(mode,last,85).black],
        ['night','caught',false,true]);
      // Pin the interrupted entry as seen, including the outstanding
      // fade. Do not interpret an off-axis contact as occlusion.
      const contact=at(mode,last);
      eq([contact.body,contact.veil,contact.eyes.map(e=>e.body.changed)],
        ['entering',round(17/18),[0,0]]);
      assert(Math.abs(contact.bearing.degrees)>90);
      eq(earliest.headStrong.slice(0,2),[last,mode==='run'?12:72]);
      if(mode==='sneak'){
        const clear=at(mode,last,22),edge=at(mode,last,42);
        eq(clear.veil,0);
        assert(clear.eyes.every(e=>e.body.projected>0&&e.body.changed===0));
        eq(edge.eyes.map(e=>e.body.changed>0),[false,true]);
      }
      for(const age of [85,145,179])eq(at(mode,last,age).eyes.map(e=>e.peak),[0,0]);
    }else{
      eq([at(mode,39121).cover,at(mode,39121).torch,at(mode,last-1).clock,at(mode,last).phase,
        at(mode,last).clock,at(mode,last,180).screen],['H17',false,'5:59 AM','dawn','6:00 AM','words']);
      for(const age of [60,90,120,180,210,240])assert(at(mode,last,age).eyes.every(e=>e.lit>0));
      assert(at(mode,39121).eyes.every(e=>e.body.headStrong>0));
      assert(at(mode,39421).eyes.every(e=>e.body.strong>0&&e.body.headStrong===0));
    }
  }
  eq([rows.length,index.size,reports.length],[86,86,6]);
  eq(clipped,[]);
  eq(intersect.map(([key])=>key),[id('beam',38970),id('beam',38990)]);
  return {store,rows,path,grips,words,miss,clipped,intersect,reports,cuts,starts,first};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const result=await measure(await open(process.argv[2]));
  for(const row of result.rows)console.log('View',JSON.stringify(row));
  for(const [k,v] of Object.entries(result))if(!['store','rows'].includes(k))console.log(k,JSON.stringify(v));
  console.log('Measured Clasp',hash(result),result.rows.length);
}
