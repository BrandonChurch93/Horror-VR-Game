// R567. node tools/lib/tree-xr-bay-check.mjs PRESS CENTER FIXED
// The grid on unmodified RGB is the criterion. The separate masks explain
// the misses; they are not new in-game renders or substitute thresholds.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {engine} from './dock-throw-replay.mjs';
import {hash,sha} from './listener-walk.mjs';
import {inputs,poses,skin} from './tree-xr-bay-poses.mjs';
import {architecture,profile} from './tree-xr-bay-room.mjs';
import {unpack,score} from './van-xr-pixels.mjs';
import {contrast,sensitivity} from './xr-booth-meter.mjs';

const eq=assert.deepEqual,n=640,size=n*n,width=n/4;
const pins={center:'90e4c1460fa01c6adea9d3fa7d349db2cbeffcc18a5e844ac114c1522c6c90af',
  fixed:'f05d4825a7ea7e2d6ccf8565227141edbd7bc2fd84cfa60356ce30a907db5032'};
const rgb=(j,e)=>3*(j+(Math.floor(j/n)+e)*n);
const lum=(a,k)=>.2126*a[k]+.7152*a[k+1]+.0722*a[k+2];
const one=x=>+x.toFixed(3);
const part=s=>s.split(' ')[0];
const sides=['outside','open','covered','contact','unmapped'];
const families=['head','hands','body','arms','legs'];
const sum=items=>items.reduce((a,b)=>a+b,0);
const make=()=>({n:0,normal:0,removed:0,abs:0,changed:0,bright:0,dark:0,over:0,minimum:0});
function add(r,a,b,q){
  const d=a-b;r.n++;r.normal+=a;r.removed+=b;r.abs+=Math.abs(d);
  r.changed+=+(Math.abs(d)>0);r.bright+=+(d>12);r.dark+=+(d< -12);
  r.over+=+(q===1);r.minimum+=+(q===0);
}
function finish(r){
  if(!r.n)return r;
  return {...r,normal:one(r.normal/r.n),removed:one(r.removed/r.n),abs:one(r.abs/r.n)};
}
const totals=t=>Object.fromEntries(Object.entries(t).map(([k,r])=>[k,finish(r)]));
const frame=(v,name)=>{const a=v.shots.filter(s=>s.label===name);eq(a.length,1);return a[0];};
async function pixels(t,s){
  return unpack(s,f=>{
    const p=join(t.dir,f);eq(realpathSync(p),resolve(p));return read(p);
  },n);
}

const possible=id=>id===1||id===3||id===4;
function near(mask,j){
  const x=j%n,y=Math.floor(j/n);
  for(let r=Math.max(0,y-2);r<=Math.min(y+2,n-1);r++){
    for(let c=Math.max(0,x-2);c<=Math.min(x+2,n-1);c++)if(possible(mask[r*n+c]))return true;
  }
  return false;
}
// Categorise complete changed cells (all 16 samples count, including
// empty ones). "Far" has no potentially open skin within 2 px of ANY
// changed pixel. No known backdrop does not mean no projected actor!
// This keeps shadow / background differences separate and does not
// mechanically credit them to the nearest projected body part.
export function groups(draw,g,e,a,b,official){
  const {front,names}=draw,{state,light,marks,surfaces}=g;
  const cross={},hits={},byPart={},bySurface={},cellKinds={},cellSigns={};
  const report=Object.fromEntries(sides.map(s=>[s,make()]));
  const cells=Array.from({length:width*width},()=>({a:0,b:0,mask:0,delta:0,rim:false,doubt:false}));
  const open=Buffer.from(b),other=Buffer.from(b),bronze=Buffer.from(b),suit=Buffer.from(b);
  const withDoubt=Buffer.from(b),rear=Buffer.from(b),gallery=Buffer.from(b);
  const label=names.map(k=>families.indexOf(part(k)));assert(label.every(i=>i>=0));
  for(let j=0;j<size;j++){
    const k=rgb(j,e),x=j%n,y=Math.floor(j/n),cell=cells[(y>>2)*width+(x>>2)];
    const A=lum(a,k),B=lum(b,k),id=sides[state[j]];
    cell.a+=A/16;cell.b+=B/16;
    add(report[id],A,B,light[j]);
    if(state[j]){
      const name=families[label[front[j]]],s=surfaces[marks[j]];
      assert(name&&s);eq(s==='none',state[j]===4);
      const key=[id,name,s].join(' ');
      add(cross[key]??=make(),A,B,light[j]);
      if(possible(state[j])){
        for(let d=k;d<k+3;d++)withDoubt[d]=a[d];
        if(state[j]!==1)cell.doubt=true;
      }
      if(state[j]===1){
        add(byPart[name]??=make(),A,B,light[j]);
        add(bySurface[s]??=make(),A,B,light[j]);
        cell.mask|=1<<label[front[j]];cell.delta+=(A-B)/16;
        for(let d=k;d<k+3;d++)open[d]=(label[front[j]]<2?bronze:suit)[d]=a[d];
        if(s.startsWith('rest_'))for(let d=k;d<k+3;d++)rear[d]=a[d];
        if(s.startsWith('paintings_'))for(let d=k;d<k+3;d++)gallery[d]=a[d];
        continue;
      }
    }
    if(A!==B){
      for(let d=k;d<k+3;d++)other[d]=a[d];
      if(!cell.rim&&near(state,j))cell.rim=true;
    }
  }
  let all=0,bright=0,independent=0;
  for(const c of cells){
    if(Math.abs(c.a-c.b)<=12)continue;
    all++;bright+=+(c.a>c.b);
    const list=families.filter((_,i)=>(c.mask&(1<<i))!==0);
    if(c.doubt)list.push('unknown');
    const key=list.length?list.join('+'):c.rim?'rim':'far';
    cellKinds[key]=(cellKinds[key]??0)+1;
    const dir=c.a>c.b?'bright':'dark';
    cellSigns[dir]=(cellSigns[dir]??0)+1;
    if(Math.abs(c.delta)>12)independent++;
    for(const k of list)hits[k]=(hits[k]??0)+1;
  }
  eq([all,bright],[official.changed,official.bright]);
  eq(sum(sides.slice(1).map(s=>report[s].n)),g.report.probes);
  eq(sum(Object.values(byPart).map(p=>p.n)),report.open.n);
  eq(sum(Object.values(cross).map(p=>p.n)),g.report.probes);
  const isolate=Object.fromEntries(Object.entries({open,withDoubt,other,bronze,suit,rear,gallery}).map(([k,m])=>{
    const q=contrast(m,b,n)[e];
    return [k,[q.changed,q.meanDifference,q.clears,q.bounds]];
  }));
  if(!report.unmapped.n&&!report.contact.n)eq(isolate.open,isolate.withDoubt);
  return {rays:g.report,masks:{parts:draw.summary.mesh,state:sha(state),rooms:hash([surfaces,sha(marks)]),light:sha(light)},
    counts:totals(report),byPart:totals(byPart),bySurface:totals(bySurface),cross:totals(cross),
    cellKinds,cellSigns,hits,independent,isolate};
}

async function triplet(t,s,h,eyeModels,visit,inspect){
  const row=t.v.log[s.index],p=await pixels(t,s);
  const [a,b]=p,measured=score(...p,n,h.head);
  const grid=measured.map(q=>q.grid),origins=sensitivity(a,b,n,grid);
  const tag=visit+' '+s.label;
  const view=measured.map(({strong,headStrong,changed,inside},e)=>{
    const {draw,g}=eyeModels[e],parts=groups(draw,g,e,a,b,grid[e]);
    return {grid:grid[e],origins:origins[e],strong,headStrong,changed,inside,...parts};
  });
  if(inspect)await inspect({tag,view,a,b,eyeModels,row});
  return {tag,index:s.index,step:s.step,catchStep:row.catch?.steps,torch:s.frames[0].torch.on,
    rgb:p.map(sha),head:h.head.map(hash),view};
}

export async function measure(dirs,inspect,report){
  eq(dirs.length,3);
  const tracks=inputs(...dirs);
  for(const [key,digest] of Object.entries(pins))eq(tracks[key].visit,digest,key+' visit');
  const {api}=await engine(),room=await architecture(api);
  const results=[],history=[],steps={};
  for(const key of ['center','fixed']){
    const model=await poses(api,tracks[key],key);steps[key]=model.summary;
    for(const [i,t] of model.saved){
      const name=i===878?'press':key,r=tracks[name],v=r.v;
      const h=v.shots.find(s=>s.index===i&&s.head),row=v.log[i];
      const eyeModels=[0,1].map(e=>{
        const draw=skin(model,row,h,e);
        return {draw,g:profile(room,draw,n)};
      });
      history.push({key,i,step:h.step,pose:hash(t),eyes:eyeModels.map(m=>m.draw.summary)});
      const run=async s=>{
        const q=await triplet(r,s,h,eyeModels,name,inspect);
        if(report)report(q);results.push(q);return q;
      };
      const q=await run(h);
      if(i===880){
        const a=tracks.press,actual=frame(a.v,h.label);
        const b=await pixels(a,actual);
        eq(b.map(sha),q.rgb);eq(actual.head,h.head);
        const off=frame(v,'dark-lobby'),on=frame(v,'relit-lobby');
        for(const test of [off,on])for(const [j,f] of test.frames.entries()){
          const dim=test===off;
          eq([test.index,test.step,test.clock,f.head,f.catch,f.glError,f.torch.on,f.mask],
            [i,h.step,h.clock,row.head,row.catch,0,!dim,j===1]);
          eq(f.omit,{words:false,hands:false,dim,parts:j===1?h.parts:0,n:0,prior:null});
        }
        const dark=await run(off);
        eq([on.frames.length,off.frames.length],[1,3]);
        assert((await pixels(r,on))[0].equals(b[0]));
        assert(q.rgb[0]!==dark.rgb[0]&&q.rgb[1]!==dark.rgb[1]);
        eq(q.view.map(v=>v.masks),dark.view.map(v=>v.masks));
      }
    }
  }
  const get=tag=>{const row=results.filter(r=>r.tag===tag);eq(row.length,1);return row[0];};
  eq(get('center last-safe').view.map(v=>v.masks),get('fixed last-safe').view.map(v=>v.masks));
  eq(hash(history),'319bd8d11e2ef29d83c92ae417b092d6d99df7901f657531d8309448476a5883');
  eq(results.map(r=>[r.tag,...r.view.map(v=>v.grid.changed)]),[
    ['press approach',8,7],['center beam-on',401,372],['center dark-lobby',7,6],
    ['center last-safe',857,1225],['center stopped',2078,2341],['center at-target',1711,1604],
    ['center straight',1691,1641],['fixed last-safe',0,0],['fixed caught',700,653],
    ['fixed lunge',272,491],['fixed impact',0,25]]);
  return {architecture:room.detail,steps,history:hash(history),results};
}

// A positive finding requires both eyes. Never pool counts, swap in a
// different grid origin, or mark a new view good because its projection
// is large. Check the original observations before trying any change.
export function pair(eyes){
  eq(eyes.map(v=>v.grid.eye),['left','right'],'eye order');
  for(const v of eyes){
    const {changed,bright,darker,meanDifference,clears}=v.grid;
    eq(changed,bright+darker,'sign total');
    eq(clears,changed>=12&&meanDifference>=16,'grid verdict');
  }
  return eyes.every(v=>v.grid.clears);
}
export function retained({architecture:a,steps,results}){
  eq([a.roomFaces,a.total-a.roomFaces],[14386,316],'four rooms and slabs');
  eq(Object.values(steps).map(s=>[s.steps,s.result.jobsFixed,s.result.hides,s.result.reason,s.result.tCatch]),
     [[43186,3,1,'dawn',-1],[37621,3,1,'caught',627]],'both endings');
  const lookup=new Map(results.map(r=>[r.tag,r]));eq(lookup.size,11,'pictures');
  const views=tag=>lookup.get(tag).view;
  const all=results.filter(r=>r.tag!=='center dark-lobby').flatMap(r=>r.view);
  const probes=sum(all.map(v=>v.rays.probes)),witness=sum(all.map(v=>v.rays.tested));
  eq([all.length,probes,witness],[20,588094,862],'independent poses');
  for(const v of all)eq([v.counts.contact.n,v.counts.unmapped.n],[0,0],'ambiguous depth');
  const failures=results.filter(r=>!pair(r.view)).map(r=>r.tag);
  eq(failures,['press approach','center dark-lobby','fixed last-safe','fixed impact'],'both eyes required');
  for(const tag of ['press approach','center beam-on','center dark-lobby']){
    for(const v of views(tag)){
      eq([v.counts.open.n,v.counts.covered.n],[v.rays.probes,0],'open approach');
      eq(Object.keys(v.bySurface).sort(),['lobby_floor','lobby_plaster'],'Lobby surfaces');
      if(tag!=='center beam-on'){
        eq(v.origins.originsClearing,0,'shifted grid');
        eq(v.cellKinds,{head:v.grid.changed},'head only');
        eq([v.isolate.suit[0],v.isolate.other[0]],[0,0],'other cells');
      }
    }
  }
  const lit=views('center beam-on'),dark=views('center dark-lobby');
  eq(lit.map(v=>v.masks),dark.map(v=>v.masks),'matched backdrop');
  eq(dark.map(v=>[v.counts.open.n,v.counts.open.minimum]),[[4662,4662],[4669,4669]],'baked minimum');
  eq(lit.map(v=>v.isolate.open[0]),[259,255],'visible body');
  const still=views('fixed last-safe'),turn=views('center last-safe');
  eq(still.map(v=>v.masks),turn.map(v=>v.masks),'same skin');
  eq(turn.map(v=>[v.counts.open.n,v.counts.covered.n,v.cross['covered head lobby_plaster'].n]),
     [[17008,638,638],[23638,1448,1448]],'lintel');
  for(const v of turn){
    const {1:open,2:top}=v.rays.span;
    assert(top.inWidth===top.n&&top.y[0]>open.y[1],'top not jamb');
  }
  const loss=lookup.get('fixed impact'),[l,r]=loss.view;
  eq([loss.index,loss.step,loss.catchStep,loss.torch],[1014,37621,18,false],'flicker timing');
  eq([l.grid.clears,r.grid.clears,l.grid.changed,r.grid.darker,r.grid.bright],[false,true,0,25,0],'one eye only');
  eq(r.cellKinds,{body:9,arms:13,'body+arms':3},'suit not head');
  eq(['bronze','other','open','suit','rear','gallery'].map(k=>r.isolate[k][0]),[0,0,23,23,6,17],'rear rooms');
  return {probes,witness,failures};
}

// Fault injections operate on detached records, never on a visit.
export function controls(rows){
  const tests=[];
  function reject(name,change){
    const copy=structuredClone(rows);
    change(tag=>copy.results.find(t=>t.tag===tag),copy);
    assert.throws(()=>retained(copy),e=>e.code==='ERR_ASSERTION'&&e.message.includes(name),name);
    tests.push(name);
  }
  reject('eye order',get=>get('fixed impact').view.reverse());
  reject('grid verdict',get=>{get('fixed impact').view[0].grid.clears=true;});
  reject('both eyes required',get=>{get('fixed impact').view[0].grid={...get('fixed impact').view[1].grid,eye:'left'};});
  reject('ambiguous depth',get=>{get('fixed lunge').view[0].counts.unmapped.n++;});
  reject('head only',get=>{get('press approach').view[1].cellKinds={hands:7};});
  reject('matched backdrop',get=>{get('center dark-lobby').view[0].masks.light='wrong';});
  reject('baked minimum',get=>{get('center dark-lobby').view[1].counts.open.minimum--;});
  reject('lintel',get=>{get('center last-safe').view[0].counts.covered.n--;});
  reject('flicker timing',get=>{get('fixed impact').catchStep=36;});
  reject('suit not head',get=>{get('fixed impact').view[1].cellKinds={far:25};});
  reject('rear rooms',get=>{get('fixed impact').view[1].isolate.gallery[0]=0;});
  reject('both endings',(_,q)=>{q.steps.fixed.result.jobsFixed--;});
  return tests;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const rows=await measure(process.argv.slice(2),null,r=>console.log(JSON.stringify(r)));
  console.log('Original stereo results',JSON.stringify(retained(rows)),'Rejected',JSON.stringify(controls(rows)));
  const {results,...meta}=rows;
  console.log('Resources',JSON.stringify(meta));
  console.log('Stereo architecture and contrast',hash(rows));
}
