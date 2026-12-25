// R707. DIORAMA=out/work/diorama532 node tools/lib/daylight-check.mjs before
// The message is translucent. A nonzero chain signal does not imply that
// the chain is clear. Compare four draws of the SAME pose in each eye.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3} from 'three';
import sharp from 'sharp';
import {ages,plan,start,finish,turn,words} from './daylight-live.mjs';
import {visit,prior} from './daylight-run.mjs';
import {visit as race} from './breakaway-run.mjs';
import {hash,sha,hz,per,rules} from './listener-walk.mjs';
import {chain} from './tent-xr-check.mjs';
import {gl} from './xr-edge-pair.mjs';
import {current} from './unveil-build.mjs';
const eq=assert.deepStrictEqual,eye=640,round=x=>+x.toFixed(5);
const close=(x,y)=>assert(Number.isFinite(x)&&Math.abs(x-y)<1e-5,x+' vs '+y);
const first='6 AM. The chain drops from the front doors.';
const line='Night 1: you made it to 6 AM with all 3 faults fixed. The chain dropped from the front doors.';
export const control='e9a552544da61f4cbe5160bc99b040e4f525a98943b7a4695a70f72350527f7c';
export const heights=[.35,.4,.47];
export const corners=(x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const outline=corners(-.8,.45,.8,-.45);
const matrix=a=>new Matrix4().fromArray(a);
const margin=points=>Math.min(...points.flatMap(([x,y])=>[x,y,eye-x,eye-y]));

// Use the full camera-to-world inverse for each eye. A centred,
// symmetric crop gives the wrong limiting margin during a head turn.
export function project({view,proj},world,offset=0){
  const board=matrix(world);board.elements[13]+=offset;
  const m=matrix(proj).multiply(matrix(view).invert()).multiply(board);
  return ([x,y])=>{
    const q=new Vector3(x,y,0).applyMatrix4(m);
    assert(q.z>-1&&q.z<1);
    return [(1+q.x)*eye/2,(1-q.y)*eye/2];
  };
}
export async function lettering(png){
  const bytes=Buffer.from(png.split(',')[1],'base64');
  const {data,info:{width:w,height:h,channels:c}}=await sharp(bytes).ensureAlpha().raw().toBuffer({resolveWithObject:true});
  eq([w,h,c],[1024,576,4]);
  let left=w,top=h,right=-1,bottom=-1,count=0;const bands=[];
  for(let y=0;y<h;y++){
    let row=0;
    for(let x=0;x<w;x++){
      const k=c*(y*w+x);
      // The dark face and its pale one-pixel outline are not letters.
      if(data[k]<128||data[k+1]<128||data[k+2]<128||data[k+3]<240)continue;
      left=Math.min(x,left);right=Math.max(right,x);row++;count++;
    }
    if(row){
      if(y>bottom+1||!bands.length)bands.push([y,y]);
      bands.at(-1)[1]=y;top=Math.min(top,y);bottom=y;
    }
  }
  assert(count>0&&left>0&&top>0&&right<w-1&&bottom<h-1);
  return {texture:sha(bytes),count,bands,box:[left,top,right,bottom],
    points:corners(left,top,right+1,bottom+1).map(([x,y])=>[1.6*(x/w-.5),.9*(.5-y/h)])};
}

// Signed perpendicular distance below the lower edge, not the
// bounding box of a tilted panel. Use pixel centres for the chain.
export function footprint(lens,world,ink,offset=0){
  const transform=project(lens,world,offset),board=(ink.backing??outline).map(transform);
  const [[x1,y1],[x0,y0]]=board.slice(2),dx=x1-x0,dy=y1-y0,len=Math.hypot(dx,dy);
  assert(dx>0&&len>0);
  return {board:round(margin(board)),text:round(margin(ink.points.map(transform))),
    gap:(x,y)=>(dx*(y+.5-y0)-dy*(x+.5-x0))/len};
}
const delta=(a,b,k)=>Math.max(Math.abs(a[k]-b[k]),Math.abs(a[k+1]-b[k+1]),Math.abs(a[k+2]-b[k+2]));
export function pixels(b,e,layouts=[]){
  const {live,emptyDoors}=b,bare=b.noBoard??live,back=b.noChain??emptyDoors;
  for(const a of [live,bare,back,emptyDoors])assert(Buffer.isBuffer(a)&&a.length===eye*eye*6);
  let area=0,shared=0,absent=0,dim=0,base=0,signal=0,letters=0,face=0,extra=0;
  const gaps=layouts.map(()=>Infinity);
  for(let y=0;y<eye;y++)for(let x=0;x<eye;x++){
    const k=3*((2*y+e)*eye+x),raw=delta(bare,emptyDoors,k),seen=delta(live,back,k);
    const text=delta(live,bare,k),panel=text||delta(back,emptyDoors,k);
    if(panel)face++;
    if(text&&Math.min(live[k],live[k+1],live[k+2])>=128)letters++;
    if(!raw){if(seen)extra++;continue;}
    area++;base+=raw;signal+=seen;
    if(panel)shared++;
    if(!seen)absent++;
    if(seen<raw)dim++;
    for(let j=0;j<layouts.length;j++)gaps[j]=Math.min(gaps[j],layouts[j].gap(x,y));
  }
  assert(area>0&&base>0);
  return {area,shared,absent,dim,extra,base,signal,kept:round(signal/base),face,letters,
    fit:layouts.map(({board,text},j)=>({board,text,gap:round(gaps[j])}))};
}
export function frames({s,r,b}){
  eq([r.views,s.index,s.draw.eyes.map(x=>x.vp),s.frames[0].frame],[2,r.i,[[0,0,640,640],[640,0,640,640]],r.count]);
  eq(Object.keys(b),s.frames.map(f=>f.mode));
  for(const f of s.frames){
    const a=b[f.mode];eq(f.rgb,sha(a));eq(f.gl,[0,1].map(e=>gl(a,eye,e)));
    if(f.copy)assert(b[f.copy].equals(a));
  }
  if(b.held)assert(b.live.equals(b.held)&&b.live.equals(b.again));
}
export function sameRace(v,ref){
  for(const k of ['mode','eye','device','version','card','query','iwer','first','beats','nextBeats','interruption','final','cameras'])
    eq(hash(v[k]),hash(ref[k]),k);
  eq([v.errors,v.blocked,v.failed,v.stop],[[],[],[],null]);
  const strip=({count,draws,...state})=>state;
  // Draw counts differ because the new probe does not stop at the
  // old portraits of the pursuit. No game or input field is removed.
  for(let i=0;i<=ref.interruption.i;i++)eq(hash(strip(v.log[i])),hash(strip(ref.log[i])),'at input '+i);
  eq([v.first.night,v.first.seed,v.final.night,v.final.seed,v.final.phase],[1,9,2,10,'night']);
  const [show,wait,press,release]=v.log.slice(-4);
  eq([show.phase,show.titleSteps,wait.phase,wait.titleSteps,wait.clock-show.clock],['title',1,'title',hz+1,hz]);
  eq([wait,press,release].map(r=>[r.controls.left.buttons[0],r.controls.n,r.game.steps]),
    [[0,hz,v.interruption.step],[1,0,0],[0,per,per]]);
  for(const r of [press,release])eq([r.phase,r.night,r.seed,r.player.room,r.result,r.reports,r.alerts,r.game.phase],
    ['night',2,10,'office',null,wait.reports,[],'free']);
  return {packets:ref.interruption.i+1,events:hash(v.beats),next:[press.night,press.seed,release.game.steps]};
}
export async function measure(group,ref,key='before'){
  const {v,observations,store}=group,p=plan(),test=key==='after';
  eq(hash(ref.store),prior.beat);
  if(!test){eq(hash(store),control);eq(v.summary,current);}
  eq([v.mode,v.device,v.eye,v.program,v.commands,v.log.length,observations.length],
    ['beat','Meta Quest 3',eye,p.program,p.commands,1464,31]);
  const from=sameRace(v,ref.v),h=v.interruption;
  eq([h.phase,h.step,h.result.win,h.result.jobs,h.result.jobsFixed,h.result.faultsAtEnd,h.t],
    ['dawn',43186,true,['J6','J2','J8'],3,[],rules.night-rules.dt]);
  const before=v.log[h.i-1];
  eq([before.game.steps,before.nightClock,before.result,before.player.room],[43185,'5:59 AM',null,'lobby']);
  close(before.game.x,30);close(before.game.z,38.5);
  eq(observations.slice(2).map(o=>o.s.age),ages);
  const posed=observations.filter(o=>o.r.phase==='dawn');
  const texture=posed.find(o=>o.s.age===words).s.display.texture,ink=await lettering(texture);
  const rows=[],proposed=test?[]:heights,up=test?.47:-.05;
  for(const o of observations)frames(o);
  for(const {s,r,b} of posed){
    const k=s.age??0,d=s.display,active=k>=words,a=turn.find(([n])=>n===k)?.[1]??0;
    eq([r.clock-h.clock,r.game.steps,r.nightClock,r.reports[0].line,r.result,r.rig.yaw],
      [k,h.step,'6:00 AM',line,h.result,180]);
    close(r.head.yaw,180-a);close(r.head.pitch,-12);close(r.head.y,1.62);
    eq([r.game,r.actors,r.player,r.alerts],[v.log[h.i].game,v.log[h.i].actors,v.log[h.i].player,v.log[h.i].alerts]);
    eq([d.visible,r.screen,d.key,d.lines,r.closing],[active,active?'words':null,r.screen,active?[first]:[],active?first:'']);
    eq(s.chain.matrices,r.links);eq(s.chain.world,new Matrix4().toArray());eq(s.chain.count,337);
    const link=chain(r,k);
    if(active){
      eq([d.at.fits,d.at.wide,d.at.high,d.at.small],[true,1.6,.9,1]);eq(d.texture,texture);
      close(d.at.y,r.head.y+up);close(d.at.x,30);close(d.at.z,r.rig.z+2);
      eq(d.world.slice(12,15),[d.at.x,d.at.y,d.at.z]);
    }else eq([d.texture,d.world],[null,null]);
    const layers=active?['noBoard','noChain']:[];
    eq(Object.keys(b),['live','held',...layers,'emptyDoors','again']);
    const eyes=s.draw.eyes.map((lens,e)=>{
      const sets=active?[up,...proposed].map(t=>footprint(lens,d.world,ink,t-up)):[];
      const q=pixels(b,e,sets);
      if(active){
        assert(q.face>0&&q.fit[0].text>0&&q.fit[0].board>0);
        if(k<=hz*rules.stage.dawn.doors)assert(q.letters>0);
        if(test){eq([q.shared,q.absent,q.dim,q.extra,q.signal],[0,0,0,0,q.base]);assert(q.fit[0].gap>0);}
      }else eq([q.face,q.signal],[0,q.base]);
      return q;
    });
    rows.push({k,yaw:180-a,dark:r.veil.dark,first:link.first,lock:link.lock,eyes});
  }
  const at=k=>rows.find(q=>q.k===k),visible=rows.filter(q=>q.k>=words);
  eq([at(start).first,at(finish).first],[1.15,.05]);assert(at(start+1).first<1.15&&at(finish-1).first>.05);
  const fit=[up,...proposed].map((t,i)=>{
    const pairs=visible.flatMap(q=>q.eyes.map(e=>e.fit[i]));
    return {up:t,...Object.fromEntries(['board','text','gap'].map(f=>[f,Math.min(...pairs.map(a=>a[f]))]))};
  });
  const contact=rows.filter(q=>q.eyes.some(e=>e.shared)).map(q=>q.k);
  if(!test){
    eq(contact,[74,82,90,96,102,108,114,120,126]);
    for(const e of at(words).eyes)assert(e.shared===e.area&&e.kept<.15&&e.absent===0);
  }
  return {visit:group.visit,archive:hash(store),from,ink,rows,fit,contact};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const key=process.argv[2]??'before';eq(key,'before');
  const ref=await race('beat'),base=await visit('before',false,ref);
  const report=await measure(base,ref,key);
  console.log('Report',JSON.stringify(report));
  console.log('Fit',JSON.stringify(report.fit));
  console.log('Shared',report.contact.join(','),'Check',hash(report));
}
