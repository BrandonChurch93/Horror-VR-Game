// R667. One moving draw per view; the stopped, masked pair is only
// evidence for the pixels attributable to the Statue. A visible room
// does not imply the actor is on screen, or that a person recognises it.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash,hz} from './listener-walk.mjs';
import {endAge} from './daybreak-live.mjs';
import {times} from './shrine-check.mjs';
import {sample as observe} from './shrine-eyes.mjs';
import {cloud} from './threshold-run.mjs';
import {base,old,names,order,dense,ends} from './threshold-live.mjs';
import {XR} from '../../src/xr/numbers.js';
const eq=assert.deepStrictEqual,round=v=>+v.toFixed(6),length=XR.dark.cut*hz;
const seq=(n,start=0)=>Array.from({length:n},(_,i)=>i+start);
eq(length,18);

export async function sample(p,s,r,b){
  const q=await observe({...p,mode:base(p.mode)},s,r,b);
  return {...q,m:p.mode};
}
const actors=q=>q.eyes.map(e=>e.body?.strong??0);
const light=q=>q.range.map(r=>r.lit);
const pair=(a,b)=>[a,b].map(q=>[q.dark,light(q),actors(q)]);
const row=q=>[q.phase,q.cover,q.player,q.position,q.turn,q.t,q.action,q.nightClock,
  q.seed,q.night,q.screen,q.report,q.prompt,q.grip,q.pull,q.black,q.torch,q.tablet];
export function evaluate(views,stats){
  const id=(m,k,t=0)=>[m,k,t].join(':');
  const map=new Map(views.map(q=>[id(q.m,q.k,q.age),q]));
  eq([views.length,map.size],[347,347]);eq(stats.map(q=>q.mode),order);
  function at(m,k,t=0){
    const v=map.get(id(m,k,t));assert(v,id(m,k,t));return v;
  }
  const contact={},first={},cuts=[],outcome=[],clips=[],unchanged=[],reports=[];
  for(const m of names){
    const end=ends[m],victory=m==='save',limit=endAge[victory?'dawn':'caught'];
    const before=old(m),[,,grip,spent,entry,hidden]=times[m];
    const pairRows=views.filter(q=>q.m===m);
    const summary=stats.find(q=>q.mode===m);
    eq([pairRows.length,pairRows.length],[summary.shots,stats.find(q=>q.mode===before).shots]);
    for(const q of pairRows){
      const {k,age}=q,a=at(before,k,age);
      eq(row(q),row(a),id(m,k,age));
      if(!dense(m)||k!==end||age>limit){
        eq({...q,m:before},a,id(m,k,age)+' unchanged view');
      }
      if(q.prompt){
        for(const [i,e] of q.eyes.entries()){
          eq([e.words,e.ink],[a.eyes[i].words,a.eyes[i].ink]);
          if(e.words.out)clips.push([m,k,age,i,e.words.out,e.words.all]);
        }
      }
    }
    if(!dense(m))unchanged.push([m,pairRows.length,hash(pairRows.map(q=>q.live))]);
    for(const label of [before,m]){
      const view=(age=0)=>at(label,end,age);
      const hit=view(),show=view(limit),home=view(limit+hz);
      const press=at(label,0,limit+hz),fresh=at(label,15,limit+hz+15);
      eq([at(label,grip).grip.held,at(label,spent).grip.spent,at(label,spent).pull],[true,true,.2]);
      eq([at(label,end-1).phase,hit.phase,hit.cover,hit.player],
        ['night',victory?'dawn':'caught',hidden?'hidden':'entering',hidden?'H18':null]);
      eq([show.screen,home.screen,home.dark,home.summaryLine,home.report,fresh.report],
        ['title','title',0,summary.line,summary.line,summary.line]);
      eq([press.night,fresh.night,fresh.seed,fresh.room],[2,2,1181,'office']);
      for(const v of [show,home,fresh])assert(light(v).every(x=>x>0));
      assert(show.range.every(r=>r.bright>0));
      reports.push([label,show.cut,...show.range.map(r=>r.bright),home.live,fresh.live]);
      if(hidden){
        const open=at(label,summary.clear);
        eq([at(label,entry).dark,at(label,hidden).cut,open.dark,open.player,open.action],
          [1,round(1-1/length),0,'H18',victory?'patrol':'open']);
        assert(open.eyes.every(a=>a.words&&a.ink.changed>0));
      }
      if(victory){
        eq([hit.nightClock,hit.dark,at(label,end-1).nightClock],['6:00 AM',1,'5:59 AM']);
        for(const t of [60,90,120,180,210,240])assert(light(view(t)).every(n=>n>0));
      }else{
        for(const t of [0,22,72,85,145,179])eq(view(t).black,t>84);
        for(const t of [85,145,179]){
          const v=view(t);eq([v.dark,light(v),v.range.map(r=>r.peak)],[1,[0,0],[0,0]]);
          cuts.push([label,t,v.live]);
        }
        for(const t of [22,72])assert(actors(view(t)).every(n=>n>0));
        if(!dense(m)){
          eq([hit.cut,hit.dark],[0,0]);assert(actors(hit).every(n=>n>0));
        }
      }
      outcome.push([label,hit.phase,hit.cover,hit.nightClock,summary.line,actors(hit)]);
    }
    if(!dense(m))continue;
    const data=seq(23).map(t=>{
      const a=at(before,end,t),b=at(m,end,t),shade=round(Math.max(0,1-t/length));
      eq([a.cut,a.dark,a.black,b.cut,b.dark,b.black],[shade,shade,false,0,0,false],id(m,end,t));
      if(!t)eq(light(a),[0,0]);
      for(const q of [a,b])assert(q.eyes.every(e=>e.body&&e.ink===null));
      assert(light(b).every(n=>n>0),id(m,end,t)+' lost the room');
      return [t,a.live===b.live,...pair(a,b)];
    });
    contact[m]=data;
    for(const label of [before,m]){
      const both=field=>seq(23).find(t=>at(label,end,t).eyes.every(e=>e.body[field]>0))??null;
      const lit=seq(23).find(t=>light(at(label,end,t)).every(x=>x>0))??null;
      first[label]={lit,any:both('changed'),strong:both('strong'),headArea:both('headStrong')};
    }
    eq(first[m].lit,0);assert(first[before].lit>0);
  }
  eq(clips.map(a=>a.slice(0,4)),[41921,41922,41925].flatMap(k=>[0,1].map(e=>['miss',k,0,e])));
  eq(unchanged.map(([m,n])=>[m,n]),[['save',45],['seen',37]]);
  const findings={contact,first,cuts,outcome,clips,unchanged,reports};
  for(const [key,v] of Object.entries(findings))console.log(key,JSON.stringify(v));
  return findings;
}
export async function audit(w='out/work'){
  const {visits,views,...record}=await cloud(w,sample);
  eq(Object.keys(visits),order);
  const findings=evaluate(views,record.stats);console.log('Findings',hash(findings));
  return {...record,findings,views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...extra]=process.argv.slice(2);eq(extra,[]);assert(['scan','write','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const b=Buffer.from(JSON.stringify(await audit())+'\n'),file='out/work/pixels514.json';
  if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
  if(op!=='scan')assert(b.equals(fs.readFileSync(file)));
  console.log('Evidence',sha(b),b.length);
}
