// Lead 945. Validate the headset inputs separately from the keyboard walk.
// The bitmap on a board, its placement, and the pixels actually in each
// emulated eye answer different questions. None measures a physical Quest.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gl} from './xr-edge-pair.mjs';
import {XR} from '../../src/xr/numbers.js';
import {digest,sha} from './locker-night.mjs';
import {history,title} from './report-evidence.mjs';
import {hz,rate,per,keySteps,route,seed} from './report-route.mjs';

const eq=assert.deepEqual,eye=640;
const clean=lines=>lines.join(' ').trim().replace(/\s+/g,' ');
const steps=XR.words.startAfter*hz;
function words(q,canvas){
  const {page:v,words:w}=q;
  title(v,true);
  const text=[v.name,v.last,v.start,...v.help].filter(Boolean);
  eq([w.screen,w.screenLines,w.prompt,w.promptLines],['title',text,null,[]]);
  const {fits,small,wide,high}=w.at.screen;
  eq([fits,wide,high],[true,XR.words.screen.width,XR.words.screen.height]);
  assert(Number.isFinite(small)&&small>0&&small<=1);
  eq(clean(canvas.map(r=>r.text)),clean(text));
  let last=0;
  for(const {x,y,ink:[l,t,r,b]} of canvas){
    eq(x,512);assert(y>=0&&t>=last&&b>t&&b<=576&&l>=0&&r>l&&r<=1024);
    last=b;
  }
  const start=canvas.findIndex(r=>r.text===v.start);
  assert(start>=1);
  const notice=canvas.slice(1,start);
  eq(clean(notice.map(r=>r.text)),clean([v.last]));
  return {small,lines:canvas.length,report:notice.map(r=>[r.text,r.ink,r.font]),canvas:digest(canvas)};
}
function both(pictures,r,m){
  const tags=r.key==='cut'?['black','after','lastDark']:['ready','lit','approach','face','black','report','next'];
  eq(r.views.map(v=>v.tag),tags);
  return r.views.map(({tag,gl:probe,steps,pic,unlike})=>{
    const {rgb,width,height}=pictures[tag];
    eq([width,height,steps],[eye*2,eye,m[tag].counts.steps]);
    assert(pic>m[tag].counts.pictures);
    eq([gl(rgb,eye,0),gl(rgb,eye,1)],probe);
    let total=0;
    for(let y=0;y<height;y++)for(let x=0;x<eye*3;x++){
      const i=y*width*3+x;
      total+=Math.abs(rgb[i]-rgb[i+eye*3]);
    }
    eq(total/(eye*eye)/3,unlike);
    if(tag==='after'||tag==='lastDark')assert(rgb.every(v=>v===0));
    else assert(unlike>0&&probe.every(p=>p.mean>0&&p.lit>0));
    return {tag,pic,steps,means:probe.map(p=>p.mean),unlike};
  });
}
// At this fixed head position the two lines are between the heading
// and the trigger prompt. Measure the ink as drawn, not the font size
// on the 1024-wide texture. The sample is not a legibility threshold.
function reportInk({rgb,width,height}){
  eq([width,height],[2*eye,eye]);
  return [[208,440],[840,1070]].map(([left,right])=>{
    const groups=[];
    for(let y=310;y<337;y++){
      let first=right,last=-1,count=0;
      for(let x=left;x<right;x++){
        const i=3*(y*width+x);
        if(Math.min(rgb[i],rgb[i+1],rgb[i+2])<128)continue;
        first=Math.min(first,x);last=x;count++;
      }
      if(!count)continue;
      const previous=groups.at(-1);
      if(!previous||previous.bottom!==y-1){
        groups.push({left:first,top:y,right:last,bottom:y,count});
      }else{
        previous.bottom=y;previous.left=Math.min(previous.left,first);
        previous.right=Math.max(previous.right,last);previous.count+=count;
      }
    }
    eq(groups.length,2,'report or trailing word missing in eye');
    assert(groups.every(g=>g.left>left&&g.right<right-1&&g.top>310&&g.bottom<336));
    assert(groups[0].right-groups[0].left>groups[1].right-groups[1].left);
    return groups;
  });
}
function inputs(r,p,m){
  const plan=[],at={};
  const advance=(tag,count,down,axes=[0,0])=>{
    do{
      const n=Math.min(count,hz);
      plan.push({n,axes,down});count-=n;
    }while(count>0);
    if(tag)at[tag]=plan.length-1;
  };
  advance('first',0,false);advance('early',1,true);
  advance('ready',steps-1,true);advance('held',1,true);
  advance('up',0,false);advance('start',0,true);
  for(const a of p.moves)advance(null,a.to-a.from,false,a.code==='KeyD'?[1,0]:[0,-1]);
  advance('arrive',0,false);advance('lit',p.off-p.arrive,false);
  advance('approach',p.stop-p.off-per,true);advance('hit',per,true);
  advance('face',53,true);advance('black',keySteps.cut-53,true);
  advance('lastDark',keySteps.return-keySteps.cut-1,true);
  advance('back',1,true);advance('guard',steps,true);advance('report',hz*5-steps,true);
  advance('release',1,false);advance('fresh',0,true);advance('next',hz/2,false);
  eq(r.marks.map(v=>v.tag),Object.keys(at));
  eq(r.feed.map(({n,axes,down})=>({n,axes,down})),plan);
  let time=0,picture=-1,walk=0;
  for(const [i,f] of r.feed.entries()){
    time+=f.n;eq(f.steps,time);assert(f.pic>picture);picture=f.pic;
    const phase=i<at.start?'title':i<at.hit?'night':i<at.back?'caught':i<at.fresh?'title':'night';
    eq(f.phase,phase);
    if(i>at.start&&i<at.arrive){
      eq(f.pace,'walk');walk+=f.n;
      eq(f.body,walk);
    }
    if(i>=at.start&&i<=at.hit)eq(f.body,time-steps-1);
  }
  eq(walk,p.arrive);
  for(const [tag,i] of Object.entries(at)){
    const f=r.feed[i],a=m[tag];
    eq([a.phase,a.counts.pictures,a.counts.steps,a.body.steps,a.down,a.axes,a.body.x,a.body.z,a.body.torch],
      [f.phase,f.pic,f.steps,f.body,f.down,f.axes,f.x,f.z,f.torch],tag);
  }
  eq([m.first,m.early,m.ready,m.held,m.up].map(q=>q.counts.titleSteps),[0,1,steps,steps+1,steps+1]);
  eq([m.back,m.guard,m.report,m.release].map(q=>q.counts.titleSteps),[1,steps+1,5*hz+1,5*hz+2]);
  return {walk,time,samples:plan.length,sha:digest(r.feed)};
}
export function helmet(r,pictures){
  const p=route('edge'),m=Object.fromEntries(r.marks.map(a=>[a.tag,a]));
  eq([r.iwer,r.p,r.wait],[sha(read('node_modules/iwer/build/iwer.min.js')),p,steps]);
  eq(r.changes,['title','night','caught','title','night']);
  const input=inputs(r,p,m);
  const {start,arrive,lit,approach,hit,face,black,lastDark,back,report,fresh,next}=m;
  for(const [v,n] of [[start,1],[fresh,2],[next,2]]){
    eq([v.phase,v.counts.started,v.page.night,v.page.title,v.seed,v.player.room,v.player.x,v.player.z],
      ['night',n,n,false,seed+n-1,'office',23,37.4]);
  }
  eq([start.body.steps,fresh.body.steps,next.body.steps,next.body.torch,next.clock],[0,0,hz/2,true,'12:00 AM']);
  for(const v of [arrive,lit,approach,hit]){
    assert(Math.hypot(v.body.x-13.9,v.body.z-33.9)<.001);
    eq(v.player.room,'sculpture');
  }
  eq([lit.body.torch,approach.body.torch,hit.result.caughtBy,face.cut.who,face.cut.steps,face.cut.shown],
    [true,false,'statue',0,53,true]);
  // Held XR has alpha 0. The frame at the cut boundary is still the
  // face (strict > in game.js); the desktop display uses half a step.
  eq([face,black,lastDark,back].map(v=>v.page.black),[0,0,1,0]);
  eq([black.cut.steps,lastDark.cut.steps,black.veil.dark,lastDark.veil.dark],[keySteps.cut,keySteps.return-1,0,1]);
  assert(pictures.face.rgb.equals(pictures.black.rgb));
  eq([r.rows.length,r.boards.length],[rate*(p.stop-1)/hz+1,2]);
  for(const [i,row] of r.rows.entries()){
    eq(row.slice(0,2),[i*per,i/rate]);
    if(row[0]>p.arrive)assert(Math.hypot(row[2]-13.9,row[3]-33.9)<.001);
    if(row[0]<p.off)assert(row[6]);
    if(row[0]>p.off)assert(!row[6]);
    if(i<r.rows.length-1)eq(row[11],[]);
  }
  const last=r.rows.at(-1);
  eq(last[12],[{what:'scream',who:'statue'}]);
  eq(last[7],true);eq(last[8],false);
  const result=history(report,p,r.rows);
  const prints=[];
  for(const v of r.marks){
    eq(v.history,v.counts.steps<hit.counts.steps?[]:[result.book]);
    if(v.phase==='title'){
      const prior=v.counts.steps>=back.counts.steps;
      eq([v.page.night,v.page.last],[Number(prior),prior?result.book.line:'']);
      if(prior)history(v,p,r.rows,result.book);
      const data=words(v,r.boards[Number(prior)]);
      if(v===m.ready||v===report)prints.push(data);
    }else eq([v.page.title,v.words.screen],[false,null]);
  }
  eq(prints.length,2);
  const eyes=both(pictures,r,m),bands=reportInk(pictures.report);
  return {...result,steps:p.stop,off:p.off/hz,readAfter:(report.counts.steps-back.counts.steps)/hz,
    releaseAfterSteps:m.release.counts.steps-back.counts.steps,print:prints[1],initial:prints[0],eyes,bands,
    input,callbacks:r.rows.length,trace:digest(r.rows),lit:r.rows.filter(v=>v[7]&&v[8]).map(v=>v[1])};
}

// Second, shorter visit. It must be the same catch and the same input
// until the boundary. The extra observation splits the next batch.
export function cut(r,pictures,original){
  const o=original.r;
  eq([r.key,r.p,r.iwer,r.wait,r.changes],['cut',o.p,o.iwer,o.wait,o.changes.slice(0,-1)]);
  eq(r.rows,o.rows);eq(r.boards,o.boards);
  const before=o.marks.find(q=>q.tag==='black'),limit=before.counts.steps;
  const upto=v=>v.feed.filter(q=>q.steps<=limit).map(({pic,...rest})=>rest);
  eq(upto(r),upto(o));
  eq(r.feed.filter(q=>q.steps>limit).map(q=>[q.n,q.down,...q.axes,q.steps-limit,q.phase,q.body]),
    [[1,true,0,0,1,'caught',r.p.stop],[60,true,0,0,61,'caught',r.p.stop],
      [34,true,0,0,95,'caught',r.p.stop],[1,true,0,0,96,'title',r.p.stop]]);
  const marks=v=>Object.fromEntries(v.marks.map(q=>[q.tag,q])),m=marks(r),old=marks(o);
  eq(Object.keys(m),[...Object.keys(old).slice(0,12),'after','lastDark','back']);
  const tags=['black','after','lastDark','back'];
  for(const tag of tags){
    const v=m[tag];
    eq([v.phase,v.down,v.axes,v.t,v.clock,v.history,v.result],
      [tag==='back'?'title':'caught',true,[0,0],62,before.clock,before.history,before.result]);
    if(tag!=='after')eq([v.counts.steps,v.body,v.page,v.cut,v.veil],
      [old[tag].counts.steps,old[tag].body,old[tag].page,old[tag].cut,old[tag].veil]);
  }
  eq(tags.map(t=>m[t].counts.steps-limit),[0,1,95,96]);
  eq(tags.map(t=>m[t].counts.caughtSteps),[84,85,179,0]);
  eq(tags.map(t=>m[t].page.black),[0,1,1,0]);
  eq([m.black.veil.dark,m.after.veil.dark,m.lastDark.veil.dark],[0,1,1]);
  assert(pictures.black.rgb.equals(original.pictures.black.rgb));
  assert(pictures.after.rgb.equals(pictures.lastDark.rgb));
  return {trace:digest(r.rows),input:digest(upto(r)),eyes:both(pictures,r,m),
    offsets:tags.map(t=>m[t].counts.steps-m.hit.counts.steps)};
}
