// R675. Measure the actor against the unmoving background at this
// exact pose. Neither an AI sight flag nor an outline is a visible face.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {inspect} from './effigy-run.mjs';
import {order,managed,pictures} from './effigy-live.mjs';
import {sample as probe} from './chiller-eyes.mjs';
import {sampleCover} from './daybreak-eyes.mjs';
import {ink} from './shrine-eyes.mjs';
import {direction} from './hasp-eyes.mjs';
import {score} from './van-xr-pixels.mjs';
const eq=assert.deepStrictEqual,id=(m,k,a=0)=>[m,k,a].join(':'),round=x=>+x.toFixed(6);

export async function sample(p,s,r,b){
  if(p.mode==='probe')return probe(p,s,r,b);
  const k=s.step,cover=k<37891?'free':k<37966?'entering':'hidden';
  const torch=p.mode==='veil'&&k>=36380&&k<37951;
  const q=await sampleCover(p,s,r,b,cover,torch);
  const key=id(q.m,k,q.age),edge=r.cur,model=r.figures[s.actor];
  eq([q.actor,q.cover,q.tablet,q.exposure],['statue',cover,false,10],key);
  if(q.night===1){
    eq(r.alerts.map(j=>[j.code,j.fixedAt]),[['J1',116.75],['J11',343.5],['J7',602.25]],key);
    if(q.phase==='night'||q.phase==='caught')eq([q.room,q.torch],['antiq',torch],key);
  }else eq([q.night,q.room,q.t,q.seed,r.alerts],[2,'office',0,13,[]]);
  const counts=b.pursuer?score(b.live,b.pursuer,b.again,p.eye,s.head):null;
  for(const [side,row] of q.eyes.entries()){
    row.ink=ink(b,side,p.eye);
    if(!counts){eq(row.body,undefined);continue;}
    for(const [f,x] of Object.entries(row.body))eq(x,counts[side][f],key+' eye '+side+' '+f);
    row.grid=counts[side].grid;
    if(q.dark===1)eq(row.body.changed,0,key);
  }
  const handle=edge?.code==='H17'?[edge.mode,round(edge.d*1000),edge.held,edge.spent,r.pulses,r.intent.use]:null;
  const angle=counts?direction(r.head,model):null;
  if(counts)eq(model.name,'statue');
  return {...q,handle,grip:r.controls.left.buttons[1],hide:r.player.hidden,beam:r.caught?.beam??null,
    direction:angle,root:counts?model.at:null,head:counts?[r.head.x,r.head.y,r.head.z]:null};
}

export function evaluate(views){
  const map=new Map(views.map(q=>[id(q.m,q.k,q.age),q]));eq(map.size,views.length);
  const get=(...args)=>{const key=id(...args);assert(map.has(key),key);return map.get(key);};
  const figures=[],grips=[],words=[],clipped=[],dark=[],reports=[],overlaps=[],miss=[];
  for(const m of order.slice(1)){
    const {last,ages,marks}=managed(m),rows=views.filter(q=>q.m===m);
    eq(rows.map(q=>q.k),marks,m);eq(rows.map(q=>q.age),[...pictures[m].map(()=>0),...ages],m);
    for(const q of rows){
      const {k,age,eyes,range}=q,key=id(m,k,age);
      if(q.direction){
        const signal=eyes.map(({body,grid})=>[body.projected,body.changed,body.strong,body.headStrong,
          grid.changed,grid.meanDifference,grid.clears]);
        figures.push([key,q.direction.metres,q.direction.degrees,q.torch,q.beam,q.dark,...signal]);
        if(eyes.some(a=>!a.grid.clears))miss.push([key,...eyes.map(a=>a.grid.clears)]);
      }
      if(q.handle)grips.push([key,q.cover,q.hide,...q.handle]);
      if(q.prompt){
        const out=eyes.map(a=>a.words.out),over=eyes.map(a=>a.ink.overlap);
        if(out.some(Boolean))clipped.push([key,...out]);
        if(over.some(Boolean))overlaps.push([key,...over]);
        words.push([key,...eyes.map(a=>[a.ink.changed,a.ink.bright,a.ink.overlap,a.words.out])]);
      }
      if(range.some(a=>!a.lit))dark.push([key,q.black,q.dark,...range.map(a=>a.peak)]);
      if(q.screen==='title'){
        assert(q.summaryLine&&q.summaryLine===q.report&&range.every(a=>a.bright>0),key);
        reports.push([m,age,q.summaryLine,range.map(a=>a.bright)]);
      }
    }
    const [wait,press,release]=rows.slice(-3);
    eq([wait.phase,wait.dark,press.k,press.night,release.k,release.night,release.seed,release.report],
      ['title',0,0,2,15,2,13,wait.report]);
    assert(release.range.every(a=>a.lit>0));
    if(m==='dash'){
      eq([get(m,last-1).phase,get(m,last).phase,get(m,last,84).black,get(m,last,85).black],
        ['night','caught',false,true]);
      for(const a of [85,145,179])eq(get(m,last,a).range.map(e=>e.lit),[0,0]);
    }else{
      eq([get(m,37876).handle[3],get(m,37877).handle,get(m,37951).torch,get(m,37966).hide],
        [false,['in',200,true,true,7,true],false,'H17']);
      eq([get(m,last-1).nightClock,get(m,last).phase,get(m,last).nightClock,get(m,last,180).screen],
        ['5:59 AM','dawn','6:00 AM','words']);
      for(const a of [60,90,120,180])assert(get(m,last,a).range.every(r=>r.lit>0));
    }
  }
  eq(reports.length,4);
  const out={figures,grips,words,clipped,overlaps,miss,dark,reports};
  for(const [name,a] of Object.entries(out))console.log(name,JSON.stringify(a));
  return out;
}
export async function audit(w='out/work'){
  const {visits,views,...record}=await inspect(w,sample);
  eq(Object.keys(visits),order);eq([views.length,record.totals.drift],[58,0]);
  return {...record,findings:evaluate(views),views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...extra]=process.argv.slice(2);eq(extra,[]);assert(['write','read','scan'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const r=await audit(),b=Buffer.from(JSON.stringify(r)+'\n'),file='out/work/pixels522.json';
  if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
  if(op!=='scan')assert(fs.readFileSync(file).equals(b));
  console.log('Evidence',sha(b),b.length,hash(r.findings));
}
