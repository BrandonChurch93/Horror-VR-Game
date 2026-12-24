// R668. Use actual prompt fill projected into each eye, not the padded
// board. Read the live prompt against the unlabelled world; separately
// remove the hands (including torch), grip or pursuer from THAT world.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha,hash,hz} from './listener-walk.mjs';
import {endAge} from './daybreak-live.mjs';
import {times} from './shrine-check.mjs';
import {sample as observe} from './shrine-eyes.mjs';
import {cloud} from './jamb-run.mjs';
import {instruction,moved} from './jamb-check.mjs';
import {base,old,names,order,turn,ends} from './jamb-live.mjs';
const eq=assert.deepStrictEqual;
const targets=['bareHands','bareGrip','barePursuer'];
const different=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
function mask(b,e,n,ink){
  const masks=targets.map(k=>b[k]);
  const sizes=[0,0,0],over=[0,0,0],solid=[0,0,0],hits=targets.map(()=>[]);
  let letters=0,fill=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const j=(2*y+e)*n+x,i=3*j;
    const text=different(b.bare,b.live,i);
    letters+=+text;
    const bright=text&&Math.min(b.live[i],b.live[i+1],b.live[i+2])>=128;
    fill+=+bright;
    for(let h=0;h<masks.length;h++){
      if(!different(b.bare,masks[h],i))continue;
      sizes[h]++;
      if(text){over[h]++;solid[h]+=+bright;hits[h].push(j);}
    }
  }
  eq([letters,fill],[ink.changed,ink.bright]);
  return {sizes,over,solid,hits};
}
export async function sample(p,s,r,b){
  const m=base(p.mode),q=await observe({...p,mode:m},s,r,b);
  const watched=p.jamb?.includes(s.step)&&r.phase==='night';
  eq(targets.map(k=>!!b[k]),targets.map(()=>!!watched));
  if(watched){
    eq([s.hands,q.prompt,s.draw.board.size,r.board.fits,r.bar,r.edge.code,r.edge.mode],
       [2,instruction,[.9,.225],true,r.edge.handle,'H18','in']);
    for(const [e,eye] of q.eyes.entries()){
      // A single prompt wraps into three rows on the actual board.
      // Match all the text and all its ink, not just the longest row.
      const {runs,all,out}=eye.words;
      eq([runs.map(v=>v.row).join(' '),runs.map(v=>v.all),all,runs.reduce((n,v)=>n+v.out,0)],
         [instruction,[8782,8255,1707],18744,out]);
      assert(eye.ink.bright>0);
      eye.masks=mask(b,e,p.eye,eye.ink);
    }
    q.type=r.board.small;q.letters=sha(s.letters.png);q.board=s.draw.board.world;
  }
  return {...q,m:p.mode};
}
const actors=q=>q.eyes.map(e=>e.body?.strong??0);
const light=q=>q.range.map(r=>r.lit);
const row=q=>[q.phase,q.cover,q.player,q.position,q.turn,q.t,q.action,q.nightClock,
  q.seed,q.night,q.screen,q.report,q.prompt,q.grip,q.pull,q.black,q.torch,q.tablet,q.lens,q.letters,q.type];
export function evaluate(views,stats){
  const id=(m,k,t=0)=>[m,k,t].join(':');
  const map=new Map(views.map(q=>[id(q.m,q.k,q.age),q]));
  eq([views.length,map.size],[187,187]);eq(stats.map(q=>q.mode),order);
  function at(m,k,t=0){
    const v=map.get(id(m,k,t));assert(v,id(m,k,t));return v;
  }
  const cuts=[],outcome=[],clips=[],unchanged=[],reports=[],coverage=[],gained=[];
  const first=[null,null],clear=[null,null];
  let same=0,changed=0;
  for(const m of names){
    const end=ends[m],victory=m==='save',limit=endAge[victory?'dawn':'caught'];
    const before=old(m),[,,grip,spent,entry,hidden]=times[m];
    const pairRows=views.filter(q=>q.m===m);
    const summary=stats.find(q=>q.mode===m);
    eq([pairRows.length,pairRows.length],[summary.shots,stats.find(q=>q.mode===before).shots]);
    for(const q of pairRows){
      const {k,age}=q,a=at(before,k,age);
      eq(row(q),row(a),id(m,k,age));
      const move=m==='miss'&&moved.includes(k);
      if(!move){
        eq({...q,m:before},a,id(m,k,age)+' unaffected image');
        same++;
      }else{
        assert(q.live!==a.live);changed++;
      }
      if(!q.prompt)continue;
      for(const [i,e] of q.eyes.entries()){
        const last=a.eyes[i];
        if(last.words.out)clips.push([before,k,age,i,last.words.out,last.words.all]);
        if(e.words.out)clips.push([m,k,age,i,e.words.out,e.words.all]);
        if(!e.masks)continue;
        eq(e.masks.sizes,last.masks.sizes);
        const added=e.masks.hits.map((xs,j)=>{
          const was=new Set(last.masks.hits[j]);return xs.filter(x=>!was.has(x)).length;
        });
        if(added.some(Boolean))gained.push([m,k,i,added]);
        if(m==='miss'){
          if(last.words.out)first[i]??=k;
          if(e.words.out)clear[i]??=k;
        }
        const bounds=e.words.runs.map(v=>v.extent);
        coverage.push([m,k,i,last.words.out,e.words.out,last.ink.bright,e.ink.bright,
          e.masks.sizes,last.masks.over,e.masks.over,added,
          [Math.min(...bounds.map(v=>v[0])),Math.max(...bounds.map(v=>v[1]))]]);
      }
    }
    if(m!=='miss')unchanged.push([m,pairRows.length,hash(pairRows.map(q=>q.live))]);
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
          [1,0.944444,0,'H18',victory?'patrol':'open']);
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
        eq([hit.cut,hit.dark],[0,0]);
        if(m==='seen'){
          assert(actors(hit).every(n=>n>0));
        }
      }
      outcome.push([label,hit.phase,hit.cover,hit.nightClock,summary.line,actors(hit)]);
    }
  }
  const resets=x=>turn.slice(1).filter(k=>hash(at(x,k).board)!==hash(at(x,k-1).board));
  eq(resets('oldMiss'),[]);eq(resets('miss'),[41918]);
  eq([same,changed,coverage.length],[85,8,24]);
  eq(unchanged.map(([m,n])=>[m,n]),[['early',17],['save',25],['seen',22]]);
  for(const k of turn)eq(at('miss',k).letters,at('miss',41915).letters);
  const clean=clips.every(([m])=>m==='oldMiss')&&first.every(Boolean)&&clear.every(k=>k===null)&&!gained.length;
  const findings={same,changed,first,clear,coverage,gained,clips,cuts,outcome,unchanged,reports,clean};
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
  const b=Buffer.from(JSON.stringify(await audit())+'\n'),file='out/work/pixels515.json';
  if(op==='write')fs.writeFileSync(file,b,{flag:'wx',flush:true});
  if(op!=='scan')assert(b.equals(fs.readFileSync(file)));
  console.log('Evidence',sha(b),b.length);
}
