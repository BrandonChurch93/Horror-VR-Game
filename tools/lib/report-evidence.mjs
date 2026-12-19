// Lead 945. These checks consume the saved visits, not another launch.
// The local game package, display times, captured pixels and ending records
// must agree before the independent minute comparison is allowed to run.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {sha,digest} from './locker-night.mjs';
import {sight} from './static-night-package.mjs';
import {expected,hz,rate,per,route,seed,wide,keySteps,forecast} from './report-route.mjs';

const eq=assert.deepEqual;
const project='Horror VR Game';
const query={mode:'live',tier:'desktop',seed,sound:0};
export function page(r,key,{summary,files,site}){
  const {game}=summary,entry=site.asset,js=files.get(entry).hash;
  const xr=key==='xr'||key==='cut',size=xr?{width:1280,height:640}:key==='fit'?{width:390,height:844}:wide;
  const {identity:i,requests}=r;
  eq([r.key,r.query,r.size,r.errors,r.bad],[key,xr?{...query,tier:'quest',xrlight:'right'}:query,size,[],[]]);
  eq([i.game,i.served,i.manifest,i.files],[game,js,summary.manifest,summary.files]);
  assert(i.version&&i.card);
  eq(requests[0].url,'/?'+new URLSearchParams(r.query));
  eq(requests.filter(v=>v.key===entry).map(v=>v.hash),[js]);
  eq(requests.filter(v=>v.key==='index.html').length,1);
  // A new session can ask for the visibility table again. Check both
  // responses against the build, not only the last entry for this URL.
  const unique=requests.map(v=>v.key).filter(k=>k!==sight);
  eq(new Set(unique).size,unique.length);
  for(const {key:k,url,method,rejected,n,type,hash,status} of requests){
    const f=files.get(k);assert(f,k);
    eq([method,rejected,n,type,hash,status],['GET',null,f.b.length,f.type,f.hash,200]);
    if(k!=='index.html')eq(url,'/'+k);
  }
}
export async function native(base,key){
  const dir=join(base,key),bin=read(join(dir,'visit.json.gz')),r=JSON.parse(gunzipSync(bin));
  const names={edge:['first','lit','approach','face','black','return','report','next'],
    fit:['loss','win','catch'],xr:['ready','lit','approach','face','black','report','next'],
    cut:['black','after','lastDark']};
  eq(r.photos.map(a=>a.name),names[key]??['black','report']);
  eq(readdirSync(dir).sort(),['visit.json.gz',...r.photos.map(p=>p.name+'.webp')].sort());
  const pictures={};
  for(const p of r.photos){
    const cropped=p.name==='return'||(p.name==='report'&&['early','late'].includes(key));
    eq(p.crop,cropped?{left:270,top:140,width:740,height:236}:null);
    eq(p.size,r.size);
    const data=read(join(dir,p.name+'.webp')),im=sharp(data,{failOn:'warning'});
    const m=await im.metadata(),rgb=await im.removeAlpha().raw().toBuffer();
    const {width,height,left=0,top=0}=p.crop??p.size;
    eq([m.format,m.width,m.height,data.length,sha(data),sha(rgb),rgb.length],
      ['webp',width,height,p.length,p.stored,p.rgb,3*width*height]);
    if(!cropped)eq(p.full,p.rgb);
    for(const x of [p.full,p.png,p.rgb,p.stored])assert(/^[0-9a-f]{64}$/.test(x));
    pictures[p.name]={rgb,width,height,left,top,p};
  }
  return {key,r,pictures,receipt:sha(bin)};
}
// The measured ratio uses the 99th percentile in the text box against
// the 99th percentile of the neighbouring two-pixel bands. It describes
// the sampled image, not legibility for a particular reader or headset.
const linear=Array.from({length:256},(_,i)=>i<=10?i/3294.6:((i/255+.055)/1.055)**2.4);
const q99=a=>a.sort((a,b)=>a-b)[Math.floor(.99*a.length)];
export function ink(picture,part){
  const {width,height,left,top,rgb}=picture;
  assert(part.visible&&part.lines.length>0);
  const values=part.lines.map(([a,b,c,d])=>{
    const [x0,y0,x1,y1]=[Math.floor(a)-left,Math.floor(b)-top,Math.ceil(c)-left,Math.ceil(d)-top];
    assert(0<=x0&&x0<x1&&x1<=width&&2<=y0&&y0<y1&&y1+2<=height);
    const text=[],field=[];
    for(let y=y0-2;y<y1+2;y++)for(let x=x0;x<x1;x++){
      const i=3*(x+y*width);
      (y<y0||y>=y1?field:text).push(.2126*linear[rgb[i]]+.7152*linear[rgb[i+1]]+.0722*linear[rgb[i+2]]);
    }
    const fg=q99(text),bg=q99(field);
    assert(fg>bg,'no report ink');
    return +( (fg+.05)/(bg+.05) ).toFixed(3);
  });
  return {lines:values.length,px:part.px,ratios:values,min:Math.min(...values)};
}
export function title(v,isXR){
  eq([v.name,v.title,v.black,v.tablet,v.prompt,v.said,v.closing],[project,true,0,false,'','',false]);
  eq(v.start,isXR?'Pull a trigger to start the night':'Click to start the night');
  eq(v.help[0],'You are the night guard. Fix what breaks, stay away from what wakes, and be here at 6 AM.');
  eq(v.help.at(-1),'Grey-box stand-ins: nothing here is final.');
  assert(v.help[1].includes(isXR?'Left stick: walk':'W A S D: walk'));
}
export function parts(v,rows){
  eq(rows.map(p=>p.text),[project,v.last,v.start,v.help.join('\n'),'Settings']);
  eq(rows.map(p=>p.px),[56,16,20,14,14]);eq(rows[1].color,'rgb(230, 199, 154)');
  let floor=0;
  for(const p of rows){
    const [,t,,b]=p.rect;
    assert(t>=floor&&b>=t&&p.visible&&!!p.lines.length===!!p.text);
    floor=b;
  }
}
export function history(v,p,rows,original){
  const xr=!!v.counts,screen=xr?v.page:v;
  const {endT,caughtBy,reason,win,jobsFixed,jobs}=v.result;
  eq([v.seed,v.t,endT,caughtBy,reason,win,jobsFixed,jobs,v.history.length],
    [seed,(p.stop-1)/hz,v.t,'statue','caught',false,0,['J8'],1]);
  const [book]=v.history,correct=expected({...v.result,night:1});
  eq([book.night,book.seed,book.endT,book.caughtBy,book.jobs,book.reason,book.win,book.jobsFixed,book.clock],
    [1,seed,endT,caughtBy,jobs,reason,win,jobsFixed,v.clock]);
  eq(book.line,correct.line.replace(correct.clock,v.clock));
  // Screen and saved book must agree even on the known bad boundary.
  eq(screen.last,book.line);eq(rows.at(-1)[1],endT);eq(rows.at(-1)[11],[{type:'caught',who:caughtBy}]);
  if(original)eq(book,original);
  return {book,correct,wrong:book.clock!==correct.clock};
}

// Each key edge is checked at the step on which Chromium received it.
// The player simulation never receives the "ideal" time.
export function controls(r,p){
  const click=p.button==='Click',b=p.button,end=p.stop+keySteps.return;
  const all=r.events;
  for(const e of all)assert(e.trusted&&e.focus);
  const moves=all.filter(e=>e.locked&&e.type==='mousemove');
  eq(moves.map(e=>[e.steps,e.phase,e.value]),[[0,'night',p.first],[p.arrive,'night',p.aim]]);
  const use=all.filter(e=>['KeyF','KeyD','KeyW'].includes(e.value));
  const walk=p.moves.flatMap(q=>[['keydown',q.code,q.from],['keyup',q.code,q.to]]);
  eq(use.map(e=>[e.type,e.value,e.steps]),[...walk,['keydown','KeyF',p.off],['keyup','KeyF',p.off]]);
  for(const e of use)assert(e.locked&&!e.repeat&&e.phase==='night'&&e.night===1);
  const input=all.filter(e=>!use.includes(e)&&e.type!=='mousemove');
  const edges=input.map(e=>[e.type,e.value,e.steps,e.phase]);
  if(click){
    const tap=k=>['mousedown','mouseup','click'].map(t=>[t,0,k,'title']);
    eq(edges,[...tap(0),['mousedown',0,p.stop+keySteps.cut,'caught'],['mouseup',0,end+1,'title'],
      ...(input.length===9?[['click',0,end+1,'title']]:[]),...tap(end+5*hz)]);
    for(const e of [input[0],input[2],input.at(-3),input.at(-1)])assert(e.over&&e.starts.click);
    assert(!input[3].over&&!input[3].starts.click);
  }else{
    const press=(t,k,where='title')=>['key'+t,b,k,where];
    eq(edges,[press('down',0),press('down',0),press('up',0),press('down',0),press('up',0,'night'),
      press('down',p.stop+keySteps.cut,'caught'),press('down',end),press('down',end+1),press('up',end+1),
      press('down',end+hz*5),press('up',end+hz*5,'night')]);
    eq(input.map(e=>Number(e.repeat)),[0,1,0,0,0,0,1,1,0,0,0]);
    eq(input.filter(e=>e.type==='keydown').map(e=>Number(e.starts.key)),[0,1,1,0,0,1,1]);
  }
}
export function flat(r,pictures){
  const {key,draws,changes,marks,rows}=r,p=route(key),check=forecast(key),click=key==='late';
  eq(r.p,p);eq(r.loss,0);eq(digest(rows),digest(check.rows),'full rule callback sequence');
  eq(changes.map(a=>a.slice(0,2)),[['title',0],['night',0],['caught',p.stop-1],
    ['title',p.stop+keySteps.return-1],['night',p.stop+keySteps.return+5*hz]]);
  // The page exposes a game "name", so anchor samples by order AND by
  // independent step / phase checks, not by an overwritten alias of name.
  const labels=['first',...click?[]:['ready','repeated','released'],'start','aim','lit','approach','hit','face',
    'black','lastDark','return','held','repeatAfter','upAfter','report','next'];
  eq(marks.length,labels.length);
  const m=Object.fromEntries(labels.map((k,i)=>[k,marks[i]]));
  const back=p.stop+keySteps.return;
  const steps=[0,...click?[]:[0,0,0],0,p.arrive+2,p.off,p.stop-per,p.stop,p.stop+53,p.stop+keySteps.cut,
    back-1,back,back+1,back+1,back+1,back+5*hz,back+5*hz+1];
  eq(marks.map(a=>a.page.steps),steps);
  controls(r,p);
  let last=0;
  draws.forEach(([k,n,w,phase,show,,black],i)=>{
    assert(k>=last&&k-last<=58&&[320,wide.width].includes(w));eq(n,i+1);last=k;
    if(k>0)eq(phase,k<p.stop||k>back+5*hz?'night':k<back?'caught':'title');
    eq(show,phase==='title');eq(black,Number(k>=p.stop+keySteps.cut&&k<back));
  });
  eq([m.first.page.pictures,m.first.starts,m.start.phase,m.start.night,m.start.seed,m.start.mouse.locked],
    [1,{click:true,key:false},'night',1,seed,true]);
  if(!click)for(const a of [m.ready,m.repeated,m.released])eq([a.page.pictures,a.phase,a.starts.key],[2,'title',true]);
  eq([m.aim.player.room,m.aim.player.x,m.aim.player.z,m.lit.player.flashlight,m.approach.player.flashlight],
    ['sculpture',13.899,33.903,true,false]);
  eq([m.approach.t,m.face.caught.who,m.face.caught.black,m.face.caught.beam],
    [check.t-per/hz,'statue',false,true]);
  eq([m.hit.t,m.hit.clock,m.hit.result],[check.t,check.clock,check.result]);
  eq([m.hit.caught.who,m.black.black,m.lastDark.black,m.return.starts,m.held.starts],
    ['statue',1,1,{click:true,key:false},{click:true,key:true}]);
  assert(pictures.black.rgb.every(c=>c===0));
  const result=history(m.report,p,rows);
  for(const a of marks){
    const k=a.page.steps;
    eq(a.history,k<p.stop?[]:[result.book]);
    if(a.title){
      title(a,false);
      eq([a.night,a.last,a.layout.fit,a.layout.scroll],[k===0?0:1,k===0?'':result.book.line,'as built',0]);
      parts(a,a.layout.parts);
      for(const q of a.layout.parts)if(q.text)assert(q.front);
    }
    if(k>=back&&k<=back+5*hz){
      eq([a.phase,a.title,a.mouse.locked],['title',true,false]);history(a,p,rows,result.book);
    }
  }
  eq([m.next.night,m.next.phase,m.next.seed,m.next.clock,m.next.t,m.next.title,m.next.mouse.locked,
    m.next.player.room,m.next.player.x,m.next.player.z,m.next.player.flashlight],[2,'night',seed+1,'12:00 AM',0,false,true,'office',23,37.4,true]);
  const print=ink(pictures.report,m.report.layout.parts[1]);
  if(key==='edge'){
    eq(m.return.layout.parts[1],m.report.layout.parts[1]);
    ink(pictures.return,m.return.layout.parts[1]);
  }
  eq(rows.length,check.t*rate+1);
  return {...result,print,steps:p.stop,off:p.off/hz,readAfter:(m.report.page.steps-back)/hz,
    releaseAfterSteps:m.upAfter.page.steps-back,
    events:r.events.length,callbacks:rows.length,draws:draws.length,trace:digest(rows)};
}

// Count only solid foreground in the report. Dark room pixels underneath
// the translucent title and the antialiasing fringe need not match. If the
// final digit changes, constrain every changed sample to its own glyph.
export function digits(set){
  const mask=(key,tag)=>{
    const {pictures,r}=set[key];
    const {width,height,rgb,left,top}=pictures[tag];
    const box=r.marks.at(-2).layout.parts[1],[[l,t,u,b]]=box.lines;
    eq(box.lines,set.edge.r.marks.at(-2).layout.parts[1].lines);
    assert(l>=left&&u<=left+width&&t>=top&&b<=top+height);
    const full=[];
    for(let y=Math.floor(t);y<b;y++)for(let x=Math.floor(l);x<u;x++){
      const i=3*((y-top)*width+x-left);
      if(rgb[i]===230&&rgb[i+1]===199&&rgb[i+2]===154)full.push(y*wide.width+x);
    }
    assert(full.length>0);
    return full;
  };
  const a=mask('early','report'),b=mask('edge','report'),c=mask('late','report');
  eq(a,b);eq(b,mask('edge','return'));
  const changed=[...b.filter(i=>!c.includes(i)),...c.filter(i=>!b.includes(i))];
  assert(changed.length);
  const x=changed.map(i=>i%wide.width),y=changed.map(i=>Math.floor(i/wide.width));
  const bounds=[Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)];
  assert(bounds[2]-bounds[0]<12&&bounds[3]-bounds[1]<17);
  return {pixels:[a.length,b.length,c.length],changed:changed.length,bounds,sha:[a,b,c].map(digest)};
}
