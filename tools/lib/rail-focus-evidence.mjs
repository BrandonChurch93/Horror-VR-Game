// R648. Measure each eye, both with and without the earlier reset.
// A board crossing the edge, clipped text, and occlusion are different
// questions. Do not use a crop or a JPEG to answer any of them.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {catalogue,decode} from './valve-glance-cloud.mjs';
import {evidence} from './valve-glance-evidence.mjs';
import {readInk,crop} from './valve-glance-pixels.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {hash,sha} from './listener-walk.mjs';
import {sides,earlier,routes} from './valve-glance-live.mjs';
import {protect} from './rail-return-evidence.mjs';
import {identity as prior} from './rail-return-run.mjs';
import {warning,place,clearance,lifetime as original} from './rail-return-fit.mjs';
import {cloud} from './rail-focus-run.mjs';
import {lifetime,compareLog,compareShots,expected} from './rail-focus-fit.mjs';
const eq=assert.deepStrictEqual,oldPin='f13ae83c6ac9e748c072fd72c189477cd87d955a429edbddd99374c156b81fdf';
const different=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
const sum=(a,key)=>a.reduce((n,x)=>n+x[key],0);
const get=(a,m,k)=>{const r=a.filter(x=>x.mode===m&&x.k===k);eq(r.length,1,m+' '+k);return r[0];};

// Probe the nontransparent edge as well as the letter cores. Include
// the thinnest antialiasing and black outline samples in this second set.
const cache=new Map();
async function texture(s){
  const b=Buffer.from(s.letters.png.split(',')[1],'base64'),id=sha(b);
  if(!cache.has(id)){
    const ink=await readInk(s),{w,h,light}=ink;
    eq(ink.seal,id);
    const rgba=await sharp(b).ensureAlpha().raw().toBuffer(),pts=[];
    eq(rgba.length,w*h*4);
    for(let i=0;i<w*h;i++)if(rgba[4*i+3]>0)pts.push([i%w,Math.floor(i/w)]);
    assert(pts.length>light&&light>0);
    cache.set(id,{ink,all:{w,h,light:pts.length,rows:[{pts}]}});
  }
  return cache.get(id);
}
async function lettering(s,n,v){
  const d=s.draw,{ink,all}=await texture(s);
  eq(v.ink,ink.seal);eq(d.prompt.join(' '),v.text);
  return d.eyes.map((lens,e)=>{
    const result=crop(d,lens,n,ink),edge=crop({...d,prompt:[v.text]},lens,n,all);
    eq(result,v.eyes[e].crop);
    const bounds=plane(lens,d.board,n).box.map(x=>+x.toFixed(5));
    const margin=+Math.min(bounds[0],bounds[1],n-bounds[2],n-bounds[3]).toFixed(5);
    eq(result.margin,edge.margin);assert(result.out<=edge.out);
    if(!result.margin)eq(edge.out,0,'all ink inside');
    return {bounds,margin,board:!result.margin,fill:result.all,lost:result.out,
      alpha:edge.all,missing:edge.out,span:edge.runs[0].extent,rows:result.runs};
  });
}

// Test every sample where the actual image changes. A newly obscured
// surface could be an entirely different set of pixels even at equal area.
function surface(a,b,s,t,n,e){
  for(const key of ['bare','bareHands','bareCast'])assert(a[key].equals(b[key]),'unlettered '+key);
  const was=plane(s.draw.eyes[e],s.draw.board,n),now=plane(t.draw.eyes[e],t.draw.board,n);
  let original=0,current=0,delta=0,shared=0,other=0,bad=0,above=0;
  let hand=0,actor=0,beforeHand=0,afterHand=0,beforeActor=0,afterActor=0,edge=0;
  eq([s.draw.drawn,t.draw.drawn],[false,false]);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=3*((2*y+e)*n+x);
    const left=different(a.live,a.bare,i),right=different(b.live,b.bare,i);
    const changes=different(a.live,b.live,i);
    const glove=different(b.bare,b.bareHands,i),cast=different(b.bare,b.bareCast,i);
    hand+=+glove;actor+=+cast;
    if(left){original++;beforeHand+=+glove;beforeActor+=+cast;if(!was.inside(x,y))bad++;}
    if(right){
      current++;afterHand+=+glove;afterActor+=+cast;
      if(!now.inside(x,y))bad++;if(y<n/2)above++;
      if(!x||x===n-1||!y||y===n-1)edge++;
    }
    if(left&&right)shared++;
    if(changes){delta++;if(!left&&!right)other++;}
    else if(left!==right)other++;
  }
  assert(original>0&&current>0);
  eq([other,bad,above,edge,afterHand,afterActor],[0,0,0,0,0,0],'unrelated, outside, high, edge, hands, creature');
  return {original,current,delta,shared,other,bad,above,edge,hand,actor,beforeHand,afterHand,beforeActor,afterActor};
}
async function pair(folder,views,a,b){
  const m=b.mode,n=b.eye;
  const input=compareLog(a,b),frames=compareShots(a,b),before=lifetime(a),after=lifetime(b);
  assert(before.whole<after.whole);eq(after.whole,after.focused);
  eq(input,expected(m));eq(frames.moves.map(p=>p.k),input);
  const rows=[],timed=[];
  for(const [j,s] of a.shots.entries()){
    const t=b.shots[j],k=s.step,old=get(views,a.mode,k),next=get(views,m,k),changed=input.includes(k);
    eq(old.ink,next.ink);eq(old.text,next.text);
    if(!changed)eq({...old,mode:m},next,m+' preserved '+k);
    if(!next.text){eq(t.draw.board,null);continue;}
    const was=await lettering(s,n,old),now=await lettering(t,n,next);
    if(next.text===warning){
      eq(was,now);eq(changed,false);
      for(const z of next.eyes)if(z.over)eq([z.over.picture,z.over.strip,z.over.tiles],[0,0,0]);
      timed.push({k,eyes:now.map(x=>[x.margin,x.lost,x.missing])});continue;
    }
    eq(next.text,place);
    eq([t.hands,t.rigs.length,t.draw.drawn,old.same,next.same],[2,3,false,true,true]);
    const decodeHere=(v,shot)=>decode(shot,n,f=>read(join(folder,v.mode,f)));
    const p=await decodeHere(a,s),q=await decodeHere(b,t);
    const eyes=now.map((u,i)=>{
      eq([u.board,u.lost,u.missing],[true,0,0],m+' regular '+k+' eye '+i);
      const pixels=surface(p,q,s,t,n,i);
      eq(pixels.delta>0,changed,m+' moved '+k);
      return {was:was[i],now:u,pixels};
    });
    rows.push({k,changed,eyes});
  }
  eq(rows.filter(r=>r.k===579).length,1);
  return {m,before,after,input,frames,rows,timed};
}
function rollup(pairs){
  const rows=pairs.flatMap(p=>p.rows),eyes=rows.flatMap(x=>x.eyes),changed=rows.filter(x=>x.changed);
  const counts=r=>({poses:r.length,whole:r.filter(x=>x.eyes.every(z=>z.was.board)).length,
    now:r.filter(x=>x.eyes.every(z=>z.now.board)).length});
  const totals=k=>{
    const items=eyes.map(x=>x[k]);
    return {eyes:items.length,whole:items.filter(x=>x.board).length,fill:sum(items,'fill'),lost:sum(items,'lost'),
      alpha:sum(items,'alpha'),missing:sum(items,'missing'),minGap:Math.min(...items.map(x=>x.margin))};
  };
  const pixels=eyes.map(z=>z.pixels),stats=Object.fromEntries(Object.keys(pixels[0]).map(k=>[k,sum(pixels,k)]));
  const turned=rows.filter(r=>r.k===579);
  const result={focused:counts(rows),turned:counts(turned),changed:counts(changed),before:totals('was'),after:totals('now'),
    packets:sum(pairs.map(p=>p.before),'focused'),formerly:sum(pairs.map(p=>p.before),'whole'),
    current:sum(pairs.map(p=>p.after),'whole'),stats};
  eq([result.turned.poses,result.turned.whole,result.turned.now],[4,0,4]);
  eq(result.current,result.packets);eq(result.focused.now,rows.length);
  eq([result.changed.poses,result.after.lost,result.after.missing,stats.afterHand,stats.afterActor,stats.other],
    [12,0,0,0,0,0]);
  assert(stats.hand>0&&stats.delta>0&&result.after.minGap>0);
  return result;
}
export async function compare(w){
  const old=read(join(w,'pixels494.json'));eq(sha(old),oldPin);
  const base=JSON.parse(old),last=catalogue(join(w,'rail494-stage'),join(w,'rail494-cloud'),prior(w),'rail494');
  eq(last.receipt,base.facts.receipt);
  const dir=join(w,'focus495-cloud');
  const {visits,totals,views,receipt}=await cloud(w);
  eq(totals.logs,21);eq(totals.drift,0);
  const control=views.slice(0,base.views.length);
  eq(hash(control),base.facts.table,'original stereo table');eq(control,base.views);
  const cmp=evidence(dir,{receipt,views:control,totals:base.facts.totals});
  eq(hash(cmp),base.facts.evidence);eq(hash(cmp.trace),base.facts.trace);
  eq([original(visits.rail),original(visits.closed)].map(z=>z.high),[32,0]);
  eq(clearance(visits.rail),base.facts.gap);protect(control);
  const recorded=[];
  for(const m of Object.keys(routes)){
    const a=JSON.parse(gunzipSync(last.collect(m+'/visit.json.gz'))),b=visits[m];
    const packets=compareLog(a,b),shots=compareShots(a,b);
    eq(shots.moves,[]);eq(shots.frames,shots.identical);
    recorded.push({m,packets,...shots});
  }
  eq(sum(recorded,'identical'),base.facts.totals.frames);
  const pairs=[];
  for(const m of sides)pairs.push(await pair(dir,views,visits[earlier(m)],visits[m]));
  const report=rollup(pairs);
  const frames=pairs.map(p=>p.frames);
  const paired={total:sum(frames,'frames'),same:sum(frames,'identical'),bare:sum(frames,'bare')};
  eq(totals.frames,base.facts.totals.frames+2*paired.total);
  const other=pairs.flatMap(p=>p.timed.filter(r=>r.eyes.some(([gap,lost,edge])=>gap<0||lost||edge)).map(r=>[p.m,r]));
  const facts={receipt,stock:last.receipt,totals,recorded,paired,report,other,trace:hash(cmp.trace),
    table:hash(views),original:hash(control),witness:hash(pairs)};
  console.log('Original',recorded.length,sum(recorded,'frames'),hash(recorded),'paired',JSON.stringify(paired));
  console.log('Ordinary',JSON.stringify(report));
  console.log('Timed exceptions',JSON.stringify(other));
  for(const p of pairs){
    const missed=p.rows.filter(r=>r.changed).map(r=>[r.k,...r.eyes.map(z=>[z.was.margin,z.was.lost,z.was.missing,z.now.margin,z.pixels.delta])]);
    console.log('Edges',p.m,JSON.stringify(missed));
  }
  return {facts,pairs,views};
}

// Re-project the managed lettering without the plane homography or the
// matrix library used by the primary reader. Each eye matrix encodes
// the head basis and origin. Resolve the world point against its
// reciprocal axes, then apply the recorded projection. The stored
// float axes are close to orthonormal, not exactly orthonormal.
// This also yields the old outline-only loss, distinct from lost fill.
async function crosscheck(w,doc){
  const dir=join(w,'focus495-cloud'),raw=read(join(dir,'receipt.json'));
  eq(sha(raw),doc.facts.receipt);
  const receipt=JSON.parse(raw),checks=[],trials=[];
  function open(m){
    const key=m+'/visit.json.gz',b=read(join(dir,key));eq([b.length,sha(b)],receipt.entries[key]);
    return JSON.parse(gunzipSync(b));
  }
  function project(eye,board,n){
    const {view:v,proj:p}=eye,{size:[wide,high],world:q}=board;
    eq([v[3],v[7],v[11],v[15]],[0,0,0,1]);
    for(let j=0;j<3;j++)for(let k=0;k<3;k++){
      const dot=[0,1,2].reduce((s,i)=>s+v[j*4+i]*v[k*4+i],0);
      assert(Math.abs(dot-Number(j===k))<1e-7);
    }
    const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
    const [u0,u1,u2]=[0,4,8].map(i=>v.slice(i,i+3));
    const [l,tall,depth]=[cross(u1,u2),cross(u2,u0),cross(u0,u1)];
    const det=u0.reduce((s,val,i)=>s+val*l[i],0);
    assert(Math.abs(1-det)<2e-7);
    return (u,t)=>{
      const a=(u-.5)*wide,b=(.5-t)*high;
      const x=q[0]*a+q[4]*b+q[12]-v[12],y=q[1]*a+q[5]*b+q[13]-v[13],z=q[2]*a+q[6]*b+q[14]-v[14];
      const along=axis=>(x*axis[0]+y*axis[1]+z*axis[2])/det;
      const r=along(l),s=along(tall),d=along(depth);
      const c=i=>p[i]*r+p[4+i]*s+p[8+i]*d+p[12+i];
      const W=c(3);assert(W>0&&Math.abs(c(2))<W);
      return [(1+c(0)/W)*n/2,(1-c(1)/W)*n/2];
    };
  }
  function reject(label,sample,edit,test,guard){
    const v=structuredClone(sample);edit(v);
    assert.throws(()=>test(v),err=>err.code==='ERR_ASSERTION'&&guard.test(err.message),label);
    trials.push(label);
  }
  const getRow=(v,k)=>v.log.find(r=>r.game.steps===k);
  const time=(k,key,edit,re)=>[key,v=>edit(getRow(v,k)),re];
  for(const pair of doc.pairs){
    const m=pair.m,a=open(earlier(m)),b=open(m);
    eq(compareLog(a,b),pair.input);eq(compareShots(a,b),pair.frames);
    eq(lifetime(a),pair.before);eq(lifetime(b),pair.after);
    for(const [side,v] of [['was',a],['now',b]]){
      const n=v.eye;
      for(const r of pair.rows){
        const k=r.k,shot=v.shots.find(s=>s.step===k),d=shot.draw;
        const {ink,all}=await texture(shot),cnv=Buffer.from(shot.letters.png.split(',')[1],'base64');
        const rgb=await sharp(cnv).ensureAlpha().raw().toBuffer();
        eq(sha(cnv),get(doc.views,v.mode,k).ink);eq(ink.w,all.w);
        for(const [i,lens] of d.eyes.entries()){
          const at=project(lens,d.board,n),obs=r.eyes[i][side];
          const poly=[[0,0],[1,0],[1,1],[0,1]].map(([u,t])=>at(u,t));
          const X=poly.map(p=>p[0]),Y=poly.map(p=>p[1]);
          const ext=[Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)];
          assert(ext.every((z,j)=>Math.abs(z-obs.bounds[j])<.00001),m+' '+side+' '+k+' eye '+i);
          let fill=0,alpha=0,lost=0,missing=0;
          for(let h=0;h<rgb.length;h+=4){
            if(!rgb[h+3])continue;
            const core=[0,1,2,3].every(j=>rgb[h+j]>=128),idx=h/4;
            const [x,y]=at((idx%ink.w+.5)/ink.w,(Math.floor(idx/ink.w)+.5)/ink.h);
            const cut=x<0||x>=n||y<0||y>=n;
            alpha++;fill+=+core;lost+=+(core&&cut);missing+=+cut;
          }
          eq([fill,alpha,lost,missing],[obs.fill,obs.alpha,obs.lost,obs.missing]);
          checks.push([m,k,side,i,fill,lost,alpha,missing]);
        }
      }
    }
    for(const [key,edit,guard] of [
      time(441,'let in',r=>r.game.hidden=20,/still out 441/),
      time(572,'missed second trigger',r=>r.controls.left.buttons[0]=0,/buttons/),
      time(579,'wrong focus',r=>r.game.focus.i=21,/deep-equal/),
      time(579,'doubled',r=>r.lines.push(place),/text 579/),
      time(579,'smaller board',r=>r.board.wide-=.01,/size 579/),
      time(579,'height',r=>r.board.y+=.1,/height 579/),
      time(591,'lost extension',r=>r.message[2]=591,/timer 591/),
      time(721,'too early',r=>r.prompt=null,/text 721/),
      time(722,'stale',r=>r.prompt=warning,/text 722/),
    ])reject(m+' '+key,b,edit,lifetime,guard);
    for(const [k,key,edit,guard] of [
      [543,'tablet',r=>r.tablet=!r.tablet,/packet .* at 543/],
      [579,'stick',r=>r.controls.left.axes[0]=1,/packet .* at 579/],
      [579,'orientation',r=>r.head.yaw+=.5,/packet .* at 579/],
      [579,'edge',r=>r.inside[1].whole=false,/crop/],
      [579,'anchor',r=>r.board.yaw+=.2,/yaw/]
    ])reject(m+' '+key,b,v=>edit(getRow(v,k)),v=>compareLog(a,v),guard);
  }
  const old=join(w,'rail494-cloud');
  for(const [m,k,label,edit] of [
    ['left',7203,'hand',r=>r.wheel.left.held=false],
    ['catch',7291,'catch',r=>r.result.caughtBy='statue'],
    ['closed',535,'return',r=>r.board.y+=.58]
  ]){
    const a=JSON.parse(gunzipSync(read(join(old,m,'visit.json.gz')))),b=open(m);
    eq(compareLog(a,b),expected(m));
    reject(label,b,v=>edit(getRow(v,k)),v=>compareLog(a,v),new RegExp('packet .* at '+k));
  }
  eq(checks.length,4*doc.facts.report.focused.poses);
  eq(trials.length,59);
  console.log('Independent projection',checks.length,hash(checks));
  console.log('Regression PASS',trials.length,hash(trials));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  sharp.cache(false);sharp.concurrency(1);
  if(dest==='--guard'){
    const f=join(w,'pixels495.json'),b=read(f);await crosscheck(w,JSON.parse(b));assert(read(f).equals(b));
  }else{
    const result=await compare(w);
    if(dest)writeFileSync(dest,JSON.stringify(result)+'\n',{flag:'wx',flush:true});
    console.log('Stereo PASS',hash(result));
  }
}
