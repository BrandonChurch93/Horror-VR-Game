// R663. Count lines in each actual moving eye, not in the larger
// canvas, a synthetic report or the flat mirror of a VR session.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {cloud} from './folio-run.mjs';
import {base,old,names,order,ends} from './folio-live.mjs';
import {cover} from './folio-check.mjs';
import {sample as shared} from './daybreak-eyes.mjs';
import {plane} from './tablet-motion-pixels.mjs';
const eq=assert.deepStrictEqual,read=fs.readFileSync;
const both=fn=>[0,1].map(fn),round=x=>+x.toFixed(5);

// The same cutoff as R662. Reject the frame around the board, not dim
// anti-aliased pixels selectively by label. Classify warm ink only after
// counting each full row, so the old and new headlines use one measure.
export function lines(rgb,eye,face,e,n=640){
  eq([rgb.length,eye.vp],[6*n*n,[n*e,0,n,n]]);
  const p=plane(eye,{size:face.size,world:face.matrix},n),[l,t,r,b]=p.box;
  assert(p.worst<1,'cropped title plane');
  const rows=[];
  for(let y=Math.floor(t);y<b;y++){
    let count=0,gold=0,first=n,last=-1;
    for(let x=Math.floor(l);x<r;x++){
      const uv=p.inside(x,y);
      if(!uv||uv.some(k=>k<.02||k>.98))continue;
      const i=3*(n*(2*y+e)+x),R=rgb[i],G=rgb[i+1],B=rgb[i+2];
      if(Math.min(R,G,B)<=90)continue;
      count++;first=Math.min(first,x);last=x;
      gold+=+(R-B>45&&R>G&&G>B);
    }
    if(!count)continue;
    if(rows.at(-1)?.bottom!==y-1)rows.push({top:y,bottom:y,left:n,right:-1,ink:0,gold:0});
    const a=rows.at(-1);a.bottom=y;a.left=Math.min(a.left,first);
    a.right=Math.max(a.right,last);a.ink+=count;a.gold+=gold;
  }
  for(const a of rows){a.height=a.bottom-a.top+1;a.width=a.right-a.left+1;}
  const edge=Math.min(l,t,n-r,n-b);
  return {bounds:p.box.map(round),edge:round(edge),rows};
}
async function sample(p,s,r,b){
  const m=p.mode,q=await shared({...p,mode:base(m)},s,r,b);
  if(m==='probe')return q;
  eq(s.draw.mode,'moving');eq(q.k,r.game.steps);
  const settled=r.phase==='title'&&r.titleSteps===61;
  if(settled){
    eq([s.index,r.veil.dark,r.summaryLine,r.screen,s.frames.length,s.frames[0].mode],
      [r.i,0,r.reports[0].line,'title',1,'live']);
    q.ink=both(e=>lines(b.live,s.draw.eyes[e],r.face,e,p.eye));
  }
  return {...q,m,frame:r.count};
}
function summarize(one,isOld,loose){
  const {rows,edge}=one;
  // The previous layout used two lines even for the short Statue loss.
  // The highlighted lines in the new layout must be consecutive, below
  // the heading and above the trigger instruction. No gold in the help.
  const report=isOld?rows.slice(1,3):rows.filter(a=>a.gold>a.ink/2);
  const widths=report.map(a=>a.width),heights=report.map(a=>a.height);
  const start=rows[report.length+1],help=rows.slice(report.length+2);
  const compact={edge,heights,widths,ink:report.reduce((s,a)=>s+a.ink,0),
    warm:report.reduce((s,a)=>s+a.gold,0),start:start?.height,help:help.map(a=>a.height)};
  if(!loose){
    assert(edge>0&&rows.length>=8&&report.length>=1&&report.length<=3);
    eq(report,rows.slice(1,1+report.length));assert(start.ink>0&&help.length>=5);
    assert(rows.every(a=>a.left>one.bounds[0]&&a.right<one.bounds[2]&&a.top>one.bounds[1]&&a.bottom<one.bounds[3]));
    assert(rows.every(a=>report.includes(a)||a.gold<a.ink/10));
    if(isOld)assert(compact.warm<compact.ink/10);
    else assert(compact.warm>compact.ink*.8);
  }
  return compact;
}
export async function audit(w='out/work',loose=false){
  const {visits,views,...record}=await cloud(w,sample);
  eq(Object.keys(visits),order);eq(views.length,93);
  const first=[],results=[],unchanged=[];
  for(const m of names){
    const pair=[],captures=[];
    for(const key of [old(m),m]){
      const v=visits[key],[r,press,release]=v.log.slice(-3);
      const [title,start,next]=v.shots.slice(-3);
      const frames=views.filter(x=>x.m===key),q=frames.at(-3);
      eq([title.index,start.index,next.index,v.log.length-3],[r.i,press.i,release.i,r.i]);
      eq([q.live,q.k,q.age,q.phase,q.report,r.reports[0].jobsFixed,r.titleSteps],
        [title.frames[0].rgb,ends[m],m==='bull'?450:240,'title',r.title[1],3,61]);
      eq([press.night,release.seed,release.game.steps,release.screen,release.result,release.nightClock],
        [2,1181,15,null,null,'12:00 AM']);
      eq(frames.slice(-2).map(x=>x.live),[start,next].map(s=>s.frames[0].rgb));
      assert(frames.at(-1).range.every(x=>x.lit>0));
      if(m==='bull'){
        const {rgb}=await cover(v);first.push({key,rgb,frame:v.log[1].count,help:v.log[1].title});
        eq(frames.find(a=>a.age===180).closing,'6 AM. The chain drops from the front doors.');
      }
      const eyes=q.ink.map(a=>summarize(a,key!==m,loose));
      if(loose)console.log('Bands',key,JSON.stringify(q.ink));
      console.log('Report',key,JSON.stringify(eyes));
      pair.push({key,eyes,line:q.report,rgb:q.live});
      captures.push(frames.filter(a=>a.phase!=='title').map(a=>[a.k,a.age,a.live]));
    }
    const [before,now]=pair;eq(captures[0],captures[1]);
    eq(before.line,now.line);assert.notEqual(before.rgb,now.rgb);
    if(!loose)for(const e of [0,1]){
      const a=before.eyes[e],b=now.eyes[e];
      assert(Math.min(...b.heights)>Math.max(...a.heights)&&b.ink>a.ink);
      assert(Math.min(...b.widths)>Math.min(...a.widths)&&b.start>=a.start);
    }
    results.push({m,before,now});unchanged.push([m,captures[0].length,hash(captures[0])]);
  }
  eq(first.length,2);eq(first[0].help,first[1].help);assert.notEqual(first[0].rgb,first[1].rgb);
  eq(unchanged.map(a=>a[1]),[12,12,16]);
  const findings={first,results,unchanged};
  console.log('Titles',hash(findings),'first pair',first.map(a=>a.rgb).join(' '));
  return {...record,findings,views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,...rest]=process.argv.slice(2);eq(rest,[]);assert(['scan','write','read'].includes(op));
  sharp.cache(false);sharp.concurrency(1);
  const data=await audit('out/work',op==='scan'),buf=Buffer.from(JSON.stringify(data)+'\n'),path='out/work/pixels510.json';
  if(op==='write')fs.writeFileSync(path,buf,{flag:'wx',flush:true});
  if(op!=='scan')assert(read(path).equals(buf));
  console.log('Evidence',sha(buf),buf.length);
}
