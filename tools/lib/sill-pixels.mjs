// R687. Keep three questions separate: is the padded plane in the eye,
// is the fill of the text in the eye, and what did the draw change?
// node tools/lib/sill-pixels.mjs [recording] [R686 directory]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {readInk,crop} from './valve-glance-pixels.mjs';
import {sample} from './diorama-eyes.mjs';
import {order} from './diorama-route.mjs';
import {control,open} from './sill-run.mjs';
import {schedule,extra} from './sill-live.mjs';
import {placement,enter,leave} from './sill-check.mjs';

const eq=assert.deepStrictEqual,n=640,eyes=[0,1];
const near=(a,b)=>assert(Number.isFinite(a)&&Math.abs(a-b)<1e-8,a+' vs '+b);
const changed=(x,y,i)=>x[i]!==y[i]||x[i+1]!==y[i+1]||x[i+2]!==y[i+2];
const clean=k=>+k.toFixed(6);
const round=v=>Math.round(v*1000)/1000;
const targets=['bareHands','bareGrip','barePursuer'];
const sum=(a,key)=>a.reduce((v,x)=>v+x[key],0);
const triple=(a,key)=>targets.map((_,i)=>a.reduce((v,x)=>v+x[key][i],0));
const misses=r=>r.inside.filter(x=>!x.whole).length;
const edge=q=>q.flatMap(x=>[...x.across,...x.down]);

export function comparePlanes(a,b){
  const mode=a.mode,rows=[];
  eq(b.mode,mode);eq(a.log.length,b.log.length);
  for(const [i,r] of b.log.entries()){
    const u=a.log[i],key=placement(u);eq(placement(r),key);
    if(!key){
      eq([r.board,r.inside],[u.board,u.inside]);continue;
    }
    const k=r.game.steps,t=r.board;
    eq([r.i,r.game.steps,r.inside.length,t.fits,r.prompt,r.veil,r.head,r.hide,r.cur],
      [i,u.game.steps,2,true,key==='in'?enter:leave,u.veil,u.head,u.hide,u.cur]);
    assert(r.inside.every(l=>l.ahead)&&edge(r.inside).every(Number.isFinite));
    if(key==='in'){
      eq([t.wall,t.wide,t.high,t.small],[null,.9,.225,u.board.small]);
    }else if(t.wide!==u.board.wide||t.high!==u.board.high){
      const h=r.hide;
      eq([t.wall,h.over],['front',.5]);
      near(t.wide,12*t.high);near(t.y+t.high/2,h.place[1]-h.under-h.soft.under-.0025);
      near(t.x,u.board.x);near(t.z,u.board.z);near(t.yaw,u.board.yaw);
      assert(t.high>0&&t.high<=.5*.075+1e-8);
    }else eq(t,u.board);
    const action=r.pulses>b.log[i-1].pulses;
    if(action)eq([r.cur.code,r.cur.mode,r.cur.held,r.cur.spent,r.pulses],['H16',key,true,true,key==='in'?1:2]);
    rows.push({mode,i,k,key,grip:!!r.cur?.held,action,available:r.cur?.mode===key,
      dark:r.veil.dark,lean:r.fit.body.lean,old:misses(u),now:misses(r),before:u.inside,after:r.inside,
      wide:t.wide,high:t.high});
  }
  return rows;
}

export function geometry(s,r,e){
  const d=s.draw,t=r.board,board=d.board,lens=d.eyes[e];
  eq([board.size,lens.vp],[[.9,.225],[n*e,0,n,n]]);
  const transform=board.world;
  for(const [j,axis] of ['x','y','z'].entries())near(transform[12+j],t[axis]);
  near(Math.hypot(...transform.slice(0,3))*board.size[0],t.wide);
  near(Math.hypot(...transform.slice(4,7))*board.size[1],t.high);
  const p=plane(lens,board,n),[l,u,h,f]=p.box.map(x=>round(x/n));
  eq(r.inside[e],{ahead:true,across:[l,h],down:[u,f],whole:p.worst<=1},s.label+' projection '+e);
  return p;
}

// Compare pixels at exactly the same ray. The three masks all start
// with the *unlabelled* scene, including both the glove and its shadow.
// A projected corner beyond a lens need not cost a single bright pixel.
export function mask(b,e,board,ink){
  const pieces=targets.map(key=>b[key]);
  assert(pieces.every(t=>t?.length===n*n*6));
  const sizes=[0,0,0],over=[0,0,0],solid=[0,0,0];
  let count=0,bright=0,margin=n,lo=n,hi=-1,top=n,foot=-1,extreme=0;
  const ends=ink.rows.map(()=>[0,0]);
  const yRows=ink.rows.map(q=>[(q.pts[0][1]-.5)/ink.h,(q.end+.5)/ink.h]);
  const xBounds=ink.rows.map(q=>{
    let min=ink.w,max=0;
    for(const [x] of q.pts){min=Math.min(min,x);max=Math.max(max,x);}
    return [min/ink.w,(max+1)/ink.w];
  });
  for(let y=0;y<n;y++)for(let x=0,i=3*n*(2*y+e);x<n;x++,i+=3){
    const text=changed(b.bare,b.live,i);
    const fill=text&&Math.min(b.live[i],b.live[i+1],b.live[i+2])>=128;
    if(text){
      count++;
      const edge=Math.min(x,y,n-1-x,n-1-y);
      margin=Math.min(margin,edge);
      if(edge===0)extreme++;
      const uv=board.inside(x,y);
      assert(uv,'pixel outside the submitted prompt plane: '+x+','+y);
      if(fill){
        bright++;lo=Math.min(lo,x);hi=Math.max(hi,x);top=Math.min(top,y);foot=Math.max(foot,y);
        for(const [j,[a,z]] of yRows.entries()){
          if(uv[1]<a||uv[1]>z)continue;
          const [left,right]=xBounds[j],part=(uv[0]-left)/(right-left);
          if(part<.1)ends[j][0]++;
          if(part>.9)ends[j][1]++;
        }
      }
    }
    for(let z=0;z<3;z++){
      if(!changed(b.bare,pieces[z],i))continue;
      sizes[z]++;if(text)over[z]++;if(fill)solid[z]++;
    }
  }
  return {count,bright,box:bright?[lo,top,hi,foot]:null,margin:count?margin:null,extreme,ends,sizes,over,solid};
}

// On shared shots removing the letters must restore the R686 world
// byte for byte. On the diagnostic without the lining, permit changes
// only within the two board footprints (old and new).
export function sameWorld(old,now){
  const {b,s}=now,was=old.b;
  eq([old.s.index,old.s.draw.eyes,old.s.drawnPose],[s.index,s.draw.eyes,s.drawnPose]);
  if(!s.draw.board){
    eq(Object.keys(b),Object.keys(was));
    for(const k of Object.keys(b))assert(was[k].equals(b[k]),k);
    return;
  }
  for(const k of ['bare','barePursuer'])assert(b[k].equals(was[k]),s.label+' '+k);
  for(const e of eyes){
    const before=geometry(old.s,old.r,e),after=geometry(s,now.r,e);
    for(const k of ['slot','slotPursuer']){
      if(!b[k])continue;
      for(let y=0;y<n;y++)for(let x=0,i=3*n*(2*y+e);x<n;x++,i+=3)
        if(changed(was[k],b[k],i))assert(before.inside(x,y)||after.inside(x,y),k+' changed outside words');
    }
  }
}
function previous(old,e){
  if(!old)return null;
  const {live,bare}=old.b;let changedCount=0,bright=0,edge=0,border=0;
  for(let y=0;y<n;y++)for(let x=0,i=3*n*(2*y+e);x<n;x++,i+=3){
    if(!changed(live,bare,i))continue;
    changedCount++;
    const solid=Math.min(live[i],live[i+1],live[i+2])>=128;
    if(solid)bright++;
    if(x===0||y===0||x===n-1||y===n-1){edge++;if(solid)border++;}
  }
  return {count:changedCount,bright,edge,border};
}

export async function inspect(p,o,old){
  const {s,r,b}=o;
  if(old)sameWorld(old,o);else assert(extra[p.mode]?.includes(s.step));
  const q=sample(p,o),mark={mode:p.mode,i:s.index,k:s.step,a:s.age??0,stage:r.phase,
    dark:r.veil.dark,lean:r.fit.body.lean,pose:hash(s.drawnPose),state:hash(q),grip:!!r.cur?.held,
    head:q.eyes.map(x=>x.seen.headStrong),visible:q.eyes.map(x=>x.seen.strong)};
  if(!s.draw.board){
    eq([placement(r),s.letters,...targets.map(k=>!!b[k])],[null,undefined,false,false,false]);
    return mark;
  }
  const key=placement(r),ink=await readInk(s);
  eq([!!key,s.draw.prompt.join(' '),s.hands,s.edges,ink.w,ink.h],
    [true,r.prompt,2,[!!r.bar,!!r.inner],1024,256]);
  const box=s.draw.eyes.map((l,e)=>{
    const g=geometry(s,r,e),text=crop(s.draw,l,n,ink),d=mask(b,e,g,ink);
    const alt=q.eyes[e].bare;
    eq([text.runs.map(x=>x.row),alt.total,d.count>0&&r.veil.dark===1],
      [s.draw.prompt,d.count,false]);
    if(old){
      const bare=sampleUnlabelled(old,b,e);
      eq(bare,alt.changed,'Statue mask changed below prompt');
    }
    return {...d,was:previous(old,e),out:text.out,extent:text.runs.map(x=>x.extent),
      full:!text.margin,plane:g.box.map(clean),statue:[alt.gained,alt.lost,alt.repainted]};
  });
  return {...mark,key,line:r.prompt,ink:ink.light,seal:ink.seal,runs:ink.rows.map(v=>v.pts.length),box};
}
function sampleUnlabelled(o,b,e){
  let count=0;
  for(let y=0;y<n;y++)for(let i=3*n*(2*y+e),end=i+3*n;i<end;i+=3){
    if(changed(o.b.bare,o.b.barePursuer,i))count++;
    if(changed(b.live,b.bare,i))assert(!changed(b.bare,b.barePursuer,i),'the text touches the Statue');
  }
  return count;
}
export async function visit(a,b,log=false){
  const mode=b.v.mode,p=schedule(mode),frames=[],range=comparePlanes(a.v,b.v);
  const source=new Map(a.observations.map(o=>[o.s.index,o]));
  for(const o of b.observations){
    const q=await inspect(p,o,source.get(o.s.index));frames.push(q);
    if(log&&q.box)console.log('Words',JSON.stringify(q));
  }
  eq(frames.map(x=>x.k),p.marks);
  if(log)for(const key of ['in','out'])for(const fade of [false,true]){
    const rows=range.filter(x=>x.key===key&&(x.dark>0)===fade);
    console.log('Planes',mode,key,fade?'fade':'clear',rows.length,
      rows.filter(x=>x.old).length,rows.filter(x=>x.now).length,JSON.stringify(rows.filter(x=>x.now).map(x=>x.k)));
  }
  return {mode,range,frames};
}
export function accept(rows){
  const all=rows.flatMap(x=>x.frames),planes=rows.flatMap(x=>x.range);
  const samples=all.filter(x=>x.box),plain=samples.filter(x=>!x.dark),eyes=plain.flatMap(x=>x.box);
  const scan=rows=>({n:rows.length,was:rows.filter(x=>x.old).length,now:rows.filter(x=>x.now).length,
    oldEyes:sum(rows,'old'),newEyes:sum(rows,'now')});
  const active=planes.filter(x=>x.available);
  const entry=scan(active.filter(x=>x.key==='in')),exit=scan(active.filter(x=>x.key==='out'));
  const tilt=active.filter(x=>x.mode==='lean'&&x.key==='out');
  const forward=scan(tilt.filter(x=>!x.dark)),fade=scan(tilt.filter(x=>x.dark));
  const grips=active.filter(x=>x.action&&x.grip),inGrips=grips.filter(x=>x.key==='in');
  const stats={all:scan(planes),clear:scan(planes.filter(x=>!x.dark)),entry,exit,forward,fade,
    inGrips:scan(inGrips),outGrips:scan(grips.filter(x=>x.key==='out')),
    frames:all.length,withWords:samples.length,plain:plain.length,eyes:eyes.length,
    sizes:triple(eyes,'sizes'),over:triple(eyes,'over'),solid:triple(eyes,'solid'),
    lost:sum(eyes,'out'),fewest:Math.min(...eyes.map(x=>x.bright)),margin:Math.min(...eyes.map(x=>x.margin)),
    types:[...new Set(samples.map(x=>x.seal))],faded:samples.filter(x=>x.dark).length};
  eq([all.length,samples.length,active.length,tilt.length,entry.was,forward.was,fade.was],[73,47,347,81,31,32,18]);
  eq(stats.clear.now,0,'unfaded board crossing an edge');
  eq([stats.inGrips.n,stats.inGrips.was,stats.inGrips.now,stats.outGrips.n,stats.outGrips.now],[5,5,0,4,0]);
  eq(grips.map(r=>r.k),[4189,5281,4189,5281,4189,5281,4204,4189,4681]);
  for(const q of plain)for(const x of q.box){
    const id=[q.mode,q.k].join(':');
    eq([x.full,x.out,x.extreme,x.over,x.statue],[true,0,0,[0,0,0],[0,0,0]],id);
    assert(x.bright>0&&x.ends.every(v=>v.every(z=>z>0)),id+' no bright pixels at one end of a row');
  }
  for(const q of samples){
    if(q.dark===1)for(const x of q.box)eq([x.count,x.bright,x.sizes],[0,0,[0,0,0]]);
    if(!q.dark)eq(q.runs.length,q.key==='out'?1:2);
  }
  assert(stats.sizes.every(x=>x>0));
  const centre=k=>all.find(q=>q.mode===k&&q.k===5250);
  eq(centre('lean').box.map(x=>x.box),centre('still').box.map(x=>x.box));
  const pass=plain.filter(q=>q.k===5041);
  eq(pass.length,3);assert(pass.every(q=>q.head.every(x=>x>0)));
  return stats;
}
export async function measure(a,b,log=false){
  const rows=[];
  for(const k of order)rows.push(await visit(a.result[k],b.result[k],log));
  const stats=accept(rows);
  return {before:hash(a.store),after:hash(b.store),stats,views:hash(rows)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,from,...rest]=process.argv.slice(2);eq(rest,[]);sharp.cache(false);sharp.concurrency(1);
  const a=await control(from),b=await open(dir,a);
  const q=await measure(a,b,true);
  console.log('Eyes',hash(q),JSON.stringify(q));
}
