// R647. Only a vertical translation of the returning notice is allowed.
// Compare the two T4 runs, not T4 against the separate software regression.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {Matrix4,Vector3} from 'three';
import {catalogue,decode,verify} from './valve-glance-cloud.mjs';
import {measure,readInk,crop} from './valve-glance-pixels.mjs';
import {evidence,recorded} from './valve-glance-evidence.mjs';
import {baseline} from './valve-ink-evidence.mjs';
import {line} from './valve-glance-route.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {identity} from './rail-return-run.mjs';
import {lifetime,clearance,warning,place} from './rail-return-fit.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const same=(a,b,k)=>eq(hash(a),hash(b),k);
const near=(a,b,k)=>assert(Number.isFinite(a)&&Math.abs(a-b)<1e-8,k+' '+a+' / '+b);
const moved=(m,k)=>m==='rail'&&k>=535&&k<=590;
const omit=(q,...keys)=>Object.fromEntries(Object.entries(q).filter(([k])=>!keys.includes(k)));
const tested=[...Array.from({length:17},(_,i)=>535+i),565,590];
const differs=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
const sameExcept=(a,b,k,...keys)=>same(omit(a,...keys),omit(b,...keys),k);

function compareLog(a,b){
  const m=a.mode;
  for(const k of ['mode','commands','program','query','eye','iwer','init','device','version','card',
    'first','before','beats','final','cameras','stop','interruption','errors','failed','blocked']){
    assert(Object.hasOwn(a,k)&&Object.hasOwn(b,k));same(a[k],b[k],m+' '+k);
  }
  const names=v=>v.assets.map(x=>x===v.summary.asset?'ENTRY':x).sort();
  eq(names(a),names(b));eq(a.shots.length,b.shots.length);
  eq(a.log.length,b.log.length);
  let changed=0;
  for(const [i,r] of a.log.entries()){
    const t=b.log[i],k=r.game.steps,label=m+' step '+k+' packet '+i;
    if(!moved(m,k)){same(r,t,label);continue;}
    changed++;
    sameExcept(r,t,label,'board','inside');
    eq([t.prompt,t.lines,t.said],[warning,[warning],warning],label);
    sameExcept(r.board,t.board,label,'x','y','z','yaw');
    for(const j of ['x','z','yaw'])near(r.board[j],t.board[j],label+' '+j);
    near(t.board.y-r.board.y,.58,label+' lift');
    eq(r.inside.length,2);eq(t.inside.length,2);
    for(const [e,q] of r.inside.entries()){
      eq(q.whole,true);eq(q.down,[.611,.705]);
      eq(t.inside[e],{...q,down:[.37,.464]},label+' lens '+e);
    }
    // This is the rules-grid sight control, not a rendered creature test.
    for(const actor of r.actors){
      eq(actor.mode,'dormant');assert(line(r.game.x,r.game.z,[actor.x,actor.z])!==null);
    }
  }
  eq(changed,m==='rail'?32:0);
  return changed;
}

// Count actual differences against the held no-text pass in each eye.
// Also test the entire visible tablet mask, including its housing, not
// only the picture, bottom strip and numbered faces of the camera screen.
function movedPixels(p,q,s,t,n,e){
  const original=plane(s.draw.eyes[e],s.draw.board,n);
  const raised=plane(t.draw.eyes[e],t.draw.board,n);
  let former=0,now=0,delta=0,unrelated=0,tablet=0,both=0,centre=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=3*((2*y+e)*n+x);
    const old=differs(p.live,p.bare,i),fresh=differs(q.live,q.bare,i);
    const different=differs(p.live,q.live,i);
    if(old)former++;
    if(fresh){
      now++;
      if(y>=n/2)centre++;
      if(q.clear&&differs(q.bare,q.clear,i))tablet++;
    }
    if(old&&fresh)both++;
    if(different)delta++;
    if(different!==(old||fresh)||(old&&!original.inside(x,y))||(fresh&&!raised.inside(x,y)))unrelated++;
  }
  assert(former>0&&now>0);
  eq([tablet,both,centre,unrelated,delta],[0,0,0,0,former+now],'only old and new warning pixels');
  return {former,now,delta,tablet,centre,unrelated};
}

export function protect(v){
  const rows=v.filter(z=>moved(z.mode,z.k));eq(rows.map(x=>x.k),tested,'sampled times');
  for(const x of rows){
    eq([x.tab,x.draw,x.text,x.said,x.same],[false,x.k<551,warning,warning,true],'timed line');
    eq(x.eyes.length,2);
    for(const {crop:c,over:o} of x.eyes){
      eq([c.out,c.margin,c.runs.length,c.runs[0].row],[0,false,1,warning],'visible lettering');
      assert(c.all>0);
      if(!x.draw){eq(o,null);continue;}
      eq([o.picture,o.strip,o.tiles,o.buttons],[0,0,0,Array(9).fill(0)],'tablet faces');
    }
  }
  eq(new Set(rows.map(x=>x.ink)).size,1);assert(rows[0].ink);
}

// Change copies, never the captures. Require the specific guard being
// exercised to fail, not just some assertion later in the comparison.
export function regressions(w){
  const input=read(join(w,'pixels494.json')),report=JSON.parse(input);
  const {views,facts}=report,checks=[];
  eq(facts.table,hash(views));
  const open=(name,ref=false)=>{
    const path=join(w,ref?'glance492-cloud':'rail494-cloud'),k=name+'/visit.json.gz';
    const rec=read(join(path,'receipt.json')),b=read(join(path,k));
    eq(sha(rec),ref?facts.stock:facts.receipt);
    eq(JSON.parse(rec).entries[k],[b.length,sha(b)]);
    return JSON.parse(gunzipSync(b));
  };
  function reject(label,base,edit,test,reason){
    const copy=structuredClone(base);
    edit(copy);
    assert.throws(()=>test(copy),err=>err.code==='ERR_ASSERTION'&&reason.test(err.message),label);
    checks.push(label);
  }
  const lifted=views.filter(v=>moved(v.mode,v.k));
  protect(lifted);
  const sample=(step,e,f)=>v=>f(v.find(z=>z.k===step).eyes[e]);
  for(const [label,step,e,change] of [
    ['camera',535,0,o=>o.picture++],['strip',536,1,o=>o.strip++],
    ['tiles',536,0,o=>o.tiles++],['button 7',536,1,o=>o.buttons[6]++],
    ['button 9',535,0,o=>o.buttons[8]++]])
    reject(label,lifted,sample(step,e,z=>change(z.over)),protect,/tablet faces/);
  reject('one clipped sample',lifted,sample(550,1,z=>z.crop.out++),protect,/visible lettering/);
  reject('cropped board',lifted,sample(565,0,z=>z.crop.margin=true),protect,/visible lettering/);
  reject('missing warning',lifted,v=>v[0].text=null,protect,/timed line/);
  reject('missing last pose',lifted,v=>v.pop(),protect,/sampled times/);
  const rail=open('rail'),row=(v,k)=>v.log.find(r=>r.game.steps===k);
  lifetime(rail);
  reject('tablet leaves early',rail,v=>row(v,550).tablet=false,lifetime,/state 550/);
  reject('drop after tablet',rail,v=>row(v,551).board.y-=.58,lifetime,/offset 551/);
  reject('new timer',rail,v=>row(v,565).message[2]++,lifetime,/timer 565/);
  reject('hide accepted',rail,v=>row(v,441).game.hidden=20,lifetime,/state 441/);
  reject('smaller type board',rail,v=>row(v,535).board.wide-=.01,lifetime,/unchanged board 535/);
  for(const [name,k,edit] of [
    ['left',7203,r=>r.wheel.left.held=false],['catch',7291,r=>r.result.caughtBy='statue'],
    ['closed',535,r=>r.board.y+=.58]]){
    const a=open(name,true),b=open(name),test=v=>compareLog(a,v);
    eq(test(b),0);
    reject(name+' '+k,b,v=>edit(row(v,k)),test,new RegExp(name+' step '+k+' packet '));
  }
  eq(checks.length,17);
  assert(input.equals(read(join(w,'pixels494.json'))));
  console.log('Regression PASS',hash(checks),JSON.stringify(checks));
}

// Second measurement: shoot rays from each eye through the changed
// pixel centres. This does not use the original planar homography
// for the hit test. Verify all 16 samples, not just the two bad ones.
export async function rayCounts(dir,flag){
  assert(['before','after'].includes(flag));
  const w=join(dir,'/');
  const old=flag==='before',root=w+(old?'glance492':'rail494')+'-cloud/';
  const manifest=JSON.parse(read(root+'receipt.json')),record=JSON.parse(read(w+(old?'pixels492':'pixels494')+'.json'));
  eq(manifest.game,JSON.parse(read(w+(old?'trial491':'trial494')+'.package')).game);
  eq(old?record.receipt:record.facts.receipt,sha(read(root+'receipt.json')));
  const bytes=p=>{const b=read(root+p);eq(manifest.entries[p],[b.length,sha(b)]);return b;};
  const get=m=>JSON.parse(gunzipSync(bytes(m+'/visit.json.gz')));
  const a=get('rail'),b=get('closed');
  eq([a.eye,b.eye,a.shots.length,b.shots.length],[320,320,27,27]);
  const n=a.eye,notice='Cloakroom rail: rail empty.',at=(v,k)=>{
   const s=v.shots.find(t=>t.step===k);assert(s);const r=v.log[s.index];
   eq([r.game.steps,r.phase,r.game.phase,r.game.hidden,r.hide.on,r.message],
     [k,'night','free',-1,false,[notice,'shut spot',591]],v.mode+' '+k);
   return [s,r];
  };
  const ks=[441,443,534,...Array.from({length:16},(_,j)=>535+j),551,565,590,591];
  for(const k of ks)for(const v of [a,b]){
   const [s,r]=at(v,k),lift=v===a&&k>=443&&k<=534,shown=v===a&&k>=443&&k<=550;
   eq([!!r.game.tablet,s.draw.drawn,r.tablet],[lift,shown,shown],v.mode+' draw '+k);
   eq(r.lines.length,lift||k===591?0:1,v.mode+' lines '+k);
   if(k>=535)eq([r.said,r.prompt],[k===591?'':notice,k===591?null:notice],v.mode+' expiry '+k);
  }
  const V=t=>new Matrix4().fromArray(t);
  function shoot(eye,face){
   const t=V(face.world).invert().multiply(V(eye.view)),P=t.clone().multiply(V(eye.proj).invert());
   const o=new Vector3().applyMatrix4(t),p=new Vector3(),[w,h]=face.size;
   return (x,y)=>{
     p.set((2*x+1)/n-1,1-(2*y+1)/n,0).applyMatrix4(P).sub(o);
     const t=-o.z/p.z;if(!(t>0))return null;
     const u=.5+(o.x+t*p.x)/w,v=.5-(o.y+t*p.y)/h;
     return u>=0&&u<1&&v>=0&&v<1?u:null;
   };
  }
  const evidence=[];
  for(let k=535;k<=550;k++){
   const [s,r]=at(a,k),[c,q]=at(b,k);
   eq(r.game.cam,0);eq(r.lines,[notice]);eq(q.lines,r.lines);
   eq(s.draw.eyes,c.draw.eyes);eq(r.game.hidden,q.game.hidden);
   const saved=record.views.find(z=>z.k===k&&z.mode==='rail');
   const {live,held,bare,again}=await decode(s,n,file=>bytes('rail/'+file));
   assert(live.equals(held)&&held.equals(again));
   const both=[];
   for(const e of [0,1]){
     const counts={picture:0,strip:0,tiles:0,buttons:Array(9).fill(0)};
     const rays=['picture','strip','tiles'].filter(key=>s.draw.calls.some(([t,j])=>key===t&&e===j))
       .map(key=>[key,shoot(s.draw.eyes[e],s.draw.faces[key])]);
     const wanted=saved.eyes[e].over;eq(rays.map(([z])=>z),wanted.shown);
     let hits=0;
     for(let y=0;y<n;y++)for(let x=0;x<n;x++){
       const i=3*(y*n*2+e*n+x);
       if(live[i]===bare[i]&&live[i+1]===bare[i+1]&&live[i+2]===bare[i+2])continue;
       hits++;
       for(const [id,ray] of rays){
         const u=ray(x,y);if(u===null)continue;
         counts[id]++;if(id==='tiles')counts.buttons[Math.floor(9*u)]++;
       }
     }
     assert(hits>0);eq(saved.eyes[e].crop.out,0);
     for(const key of Object.keys(counts))eq(counts[key],wanted[key],k+' '+e+' '+key);
     both.push(counts);
   }
   evidence.push([k,...both]);
  }
  const crossed=evidence.filter(([k,...s])=>s.some(p=>p.picture+p.strip+p.tiles));
  eq(crossed.map(([k])=>k),old?[535,536]:[]);
  const rows=crossed.map(([k,...s])=>[k,...s.map(v=>[v.picture,v.strip,v.tiles,v.buttons])]);
  eq(rows,old?[[535,[626,0,0,Array(9).fill(0)],[826,0,0,Array(9).fill(0)]],
   [536,[404,0,76,[2,10,10,18,27,9,0,0,0]],[481,0,143,[9,10,6,19,24,31,44,0,0]]]]:[]);
  const report={steps:evidence.length,eyes:evidence.length*2,rows,seal:hash(evidence)};
  console.log('H21 ray check',JSON.stringify(report));
  return report;
}

// R648 control. The ordinary rail prompt breaks at a different word on
// each browser. Measure the T4 texture ONLY with the T4 eyes at 440.
// Nothing here purports to be a T4 play of the second press at 579.
export async function wrapStudy(w){
  const receipt=JSON.parse(read(join(w,'pixels494.json'))).facts;
  function shot(folder,id){
    const root=join(w,folder),vpath='rail/visit.json.gz';
    const data=read(join(root,'receipt.json')),bytes=read(join(root,vpath));
    eq(sha(data),id);eq(JSON.parse(data).entries[vpath],[bytes.length,sha(bytes)]);
    const v=JSON.parse(gunzipSync(bytes)),s=v.shots.find(a=>a.step===440),r=v.log[s.index];
    eq([v.mode,v.eye,r.game.steps,r.prompt,r.said,r.game.hidden,s.draw.prompt],
      ['rail',320,440,place,'',-1,['Cloakroom rail: rail','empty']]);
    assert(v.card.includes('NVIDIA Tesla T4'));eq(s.draw.eyes.length,2);
    return {draw:s.draw,head:r.head,letters:s.letters};
  }
  const t=shot('rail494-cloud',receipt.receipt);
  same(t,shot('glance492-cloud',receipt.stock),'same T4 rail at 440');
  for(const root of ['rail494-return','rail494-stock']){
    const b=JSON.parse(gunzipSync(read(join(w,root,'return-visit.json.gz'))));
    assert(b.card.includes('SwiftShader'));
    for(const k of [572,579])eq(b.shots.find(x=>x.step===k).draw.prompt,[place]);
  }
  const {head:h,draw:d,letters}=t,{board,eyes}=d,ink=await readInk(t);
  eq([board.size,h.pitch,h.roll,ink.light],[[.9,.225],0,0,12744]);
  const data=Buffer.from(letters.png.split(',')[1],'base64');eq(sha(data),ink.seal);
  const pixels=await sharp(data).ensureAlpha().raw().toBuffer(),pts=[];
  eq(pixels.length,4*ink.w*ink.h);
  for(let i=0;i<ink.w*ink.h;i++)if(pixels[i*4+3])pts.push([i%ink.w,Math.floor(i/ink.w)]);
  assert(pts.length>ink.light);
  const stroke={w:ink.w,h:ink.h,light:pts.length,rows:[{pts}]};
  const sweep=[-35,-31,-30,-24,-23,0,23,24,30,31,35].map(deg=>{
    const y=(h.yaw-deg)*Math.PI/180;
    const world=new Matrix4().makeRotationY(y)
      .setPosition(h.x-1.2*Math.sin(y),h.y-.38,h.z-1.2*Math.cos(y)).toArray();
    if(!deg)for(const [j,x] of world.entries())near(x,board.world[j],'T4 centre '+j);
    const q={board:{world,size:board.size},prompt:d.prompt};
    const samples=eyes.map(e=>{
      const light=crop(q,e,320,ink),all=crop({...q,prompt:[place]},e,320,stroke);
      assert(all.out>=light.out);
      if(Math.abs(deg)<=24)eq(all.out,0);
      if(Math.abs(deg)===30)eq(light.out,0);
      if(Math.abs(deg)===35)assert(light.out>0);
      return [light.out,all.out];
    });
    return [deg,...samples];
  });
  const result={step:440,canvas:ink.seal,fill:ink.light,includingStroke:pts.length,sweep};
  console.log('H21 wrap study',hash(result),JSON.stringify(result));
  return result;
}

export async function compare(w){
  const old=join(w,'glance492-cloud'),next=join(w,'rail494-cloud');
  const raw=read(join(w,'pixels492.json')),base=JSON.parse(raw);
  eq(sha(raw),'836e0093bfc7c6349eb23979a804284db37af770ab009d9b40af1b5f759a4cb8');
  const prior=evidence(old,base);recorded(base,prior);
  const stock=catalogue(join(w,'glance492-stage'),old);
  eq(stock.receipt,base.receipt);
  const {visits,totals,views,receipt}=await verify(join(w,'rail494-stage'),next,measure,identity(w),'rail494');
  const result=evidence(next,{receipt,totals,views});
  eq(totals,base.totals,'same recordings');
  for(const k of ['trace','pairs','held','meet','threat','light','wheel'])eq(result[k],prior[k],k);
  eq(baseline(views),baseline(base.views),'Storage unchanged');
  const rail=[lifetime(visits.rail),lifetime(visits.closed)];
  const gap=clearance(visits.rail);
  eq([gap.eyes,gap.withTablet],[38,32]);protect(views);
  let row=0,packets=0,canvas=0;
  const frames={all:0,identical:0,changed:0,unlettered:0},fixes=[];
  for(const [m,v] of Object.entries(visits)){
    const a=JSON.parse(gunzipSync(stock.collect(m+'/visit.json.gz')));
    packets+=compareLog(a,v);
    for(const [i,t] of v.shots.entries()){
      const s=a.shots[i],x=base.views[row],z=views[row++],label=m+' '+s.step;
      const lifted=moved(m,s.step);
      sameExcept(s,t,label+' pose','draw','frames');
      if(s.letters)canvas++;
      eq(x.ink,z.ink,label+' ink');
      sameExcept(s.draw,t.draw,label+' tablet, camera and eyes','board');
      eq(s.frames.map(f=>f.mode),t.frames.map(f=>f.mode));
      for(const [j,f] of s.frames.entries()){
        const g=t.frames[j],bare=/^(bare|clear)/.test(f.mode),identical=f.rgb===g.rgb;
        frames.all++;frames[identical?'identical':'changed']++;
        if(bare)frames.unlettered++;
        eq([f.frame,f.copy,f.draws],[g.frame,g.copy,g.draws],label+' '+f.mode);
        eq(identical,!lifted||bare,label+' '+f.mode+' RGB');
        if(identical)eq(f.gl,g.gl,label+' GL');
      }
      if(!lifted){
        same(s.draw.board,t.draw.board,label+' board');eq(x,z,label+' unchanged view');continue;
      }
      eq(s.draw.board.size,t.draw.board.size);
      for(const [j,u] of s.draw.board.world.entries())near(t.draw.board.world[j],u+(j===13?.58:0),label+' transform '+j);
      sameExcept(x,z,label+' pose','eyes');
      const p=await decode(s,v.eye,k=>stock.collect(m+'/'+k));
      const q=await decode(t,v.eye,k=>read(join(next,m,k)));
      const eyes=x.eyes.map((r,e)=>{
        const now=z.eyes[e];
        eq(r.crop,now.crop,label+' projected letters');
        sameExcept(r,now,label+' eye','over');
        const changed=movedPixels(p,q,s,t,v.eye,e);
        return {before:r.over,after:now.over,changed};
      });
      fixes.push({k:t.step,eyes});
    }
  }
  eq(fixes.map(r=>r.k),tested);eq(row,views.length);eq(packets,32);
  eq([frames.all,frames.changed,frames.identical],[1024,73,951]);
  const facts={stock:base.receipt,receipt,totals,frames,packets,canvas,rail,gap,fixes,
    table:hash(views),evidence:hash(result),trace:hash(result.trace)};
  console.log('Comparison',JSON.stringify({...facts,fixes:fixes.length,gap:omit(gap,'eyesAt')}));
  return {facts,views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,dest]=process.argv.slice(2);
  sharp.cache(false);sharp.concurrency(1);
  if(dest==='--regression')regressions(w);
  else if(dest==='--wrap')await wrapStudy(w);
  else if(dest==='--rays'){
    await rayCounts(w,'before');
    await rayCounts(w,'after');
  }
  else{
    const report=await compare(w);
    if(dest)writeFileSync(dest,JSON.stringify(report)+'\n',{flag:'wx'});
    console.log('Stereo PASS',hash(report));
  }
}
