// R476. The last sprint, the four stopped steps and the descent,
// through the first catch poses. A zero count from the clipping check
// is meaningless if the head isn't in front of the viewer at all.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {approach,approachC,clearance,inspectBuild} from './comfort-release.mjs';
import {readVisit} from './lamp-clear-read.mjs';
import {run,schedule} from './lamp-clear-plan.mjs';
import {hit,modes} from './lamp-jaw-route.mjs';
import {digest,sha} from './locker-night.mjs';
import {actorOf} from './creature-geometry.mjs';
import {nearLoss} from './creature-camera.mjs';
import {lensClearance,lensReport} from './lamp-approach-starts.mjs';

const eq=assert.deepEqual;
const files=['src/creatures/standins.js','src/game/game.js'];
export function builds(old,trial){
  const a=inspectBuild(old),b=trial?inspectBuild(trial):null;
  eq(a.summary.game,clearance.game);
  if(b){
    // C starts one records commit later. Each trial has its own parent,
    // but both must differ from the same playable game in just two files.
    const c=b.summary.game===approachC.game;
    if(!c)eq(b.summary.game,approach.game);
    const baseline=c?'HEAD^^^':'HEAD^^';
    const {git,read:bytes}=b.site;
    eq(git('log','-1','--format=%P'),c?'248c960d71b5c85c693cbad73fa02bac858a4a0a':'d599d1ac20d29f90b4df5171cb8bef23ba7c2d3c');
    eq(git('rev-parse',baseline),a.summary.game);
    eq(git('diff','--name-only','HEAD^','HEAD').split('\n'),files);
    eq(git('diff','--name-only',baseline,'HEAD','--','data','src','public','pipeline',
      'config','package.json','package-lock.json','index.html','vite.config.js').split('\n'),files);
    const game=a.site.read(files[1]).toString();
    eq(game.split('creatures.place(drawn);').length,2);
    eq(bytes(files[1]).toString(),game.replace('creatures.place(drawn);','creatures.place(drawn, v.pos);'));
  }
  return {a,b};
}

const length=(a,b)=>Math.hypot(...a.map((x,j)=>x-b[j]));
const actors=['eyes','body','head'];
function motion(v){
  const frames=v.r.frames.filter(f=>f.offset>=run-1&&f.offset<=12);
  const list=frames.map(({offset:k,pose:t})=>{
    const eyes=[12,13,14].map(i=>t.lenses.reduce((n,c)=>n+c.camera[i],0)/t.lenses.length);
    const head=t.head.slice(),body=t.transforms[0].slice(0,3);
    const ground=Math.hypot(eyes[0]-body[0],eyes[2]-body[2]);
    return {k,eyes,head,body,ground};
  });
  eq(list.map(t=>t.k),Array.from({length:14-run},(_,j)=>j+run-1));
  const deltas=list.slice(1).map((o,i)=>{
    const p=list[i],d={k:o.k,retreat:o.ground-p.ground};
    for(const name of actors)d[name]=length(o[name],p[name]);
    return d;
  });
  const transition=deltas.find(d=>d.k===0);
  const peaks={};
  for(const name of [...actors,'retreat']){
    peaks[name]=deltas.filter(d=>d.k<=6).reduce((p,r)=>r[name]>p[name]?r:p);
  }
  return {list,deltas,transition,peaks};
}

function describe(v,baseline){
  const {info:i}=v,{key}=i,xr=key==='stereo';
  const rows=[...i.approach,...i.masks].map(m=>{
    const [,,y,distance,depth,behind,draws]=i.records.find(r=>r[0]===m.k&&r[1]===m.eye);
    // The first flat interval may aggregate many smaller draws. Start
    // scoring after that warm-up, with one new callback per pose.
    return {k:m.k,eye:m.eye,y,distance,depth,behind,draws,size:m.dimensions,
      ...m.surface,lost:m.lost,mask:m.sha};
  });
  const groups=[];
  for(let eye=0;eye<(xr?2:1);eye++){
    const items=rows.filter(m=>m.eye===eye&&m.k>=run);
    eq(items.map(m=>m.k),[...Array.from({length:13-run},(_,j)=>run+j),hit]);
    const gaps=items.filter(m=>!m.draws||!m.front).map(m=>m.k);
    const cuts=items.filter(m=>m.lost).map(m=>[m.k,m.lost]);
    const behind=items.filter(m=>m.behind).map(m=>[m.k,m.behind]);
    if(baseline){
      const last=items.find(m=>m.k===-1),four=items.find(m=>m.k===-4),eight=items.find(m=>m.k===-8);
      eq([last.behind,last.draws,last.front,last.lost],[221,0,0,0]);
      eq([four.behind,four.front],[xr?162:191,0]);
      eq(eight.front,xr?[45513,25954][eye]:4263);
    }
    for(const m of items){
      assert(m.front<=m.projected);
      if(m.lost===0)eq(m.mask,sha(Buffer.alloc(m.size[0]*m.size[1])));
    }
    groups.push({eye,gaps,cuts,behind});
  }
  const path=motion(v),step=path.transition;
  if(baseline){
    eq([step.body,step.head,step.eyes].map(n=>Math.round(n*1e6)),
      xr?[387031,375874,86111]:[384771,381196,76289]);
    assert(i.masks.every(m=>!m.lost&&m.surface.front>0));
  }
  console.log('Approach',i.game,key,i.archive,i.path,i.requests,'local responses');
  console.log('Eyes',JSON.stringify(groups),'step into catch',JSON.stringify(step));
  console.log('Peak motion to +6',JSON.stringify(Object.entries(path.peaks).map(([s,v])=>[s,v.k,v[s]])));
  console.log('At -1 0 2',JSON.stringify(rows.filter(m=>[-1,0,2].includes(m.k)).map(
    ({k,eye,y,depth,behind,draws,front,lost})=>[k,eye,y,depth,behind,draws,front,lost])));
  return {groups,path,rows,info:i};
}

export async function readApproach(pkg,dir,keys=modes){
  const result={},old=pkg.summary.game===clearance.game;
  assert(keys[0]==='flat'&&keys.every(k=>modes.includes(k)));
  for(const key of keys){
    const v=await readVisit(pkg,dir,key,result.flat?.r,true);
    v.metrics=describe(v,old);
    if(key==='desktop'){
      const flat=result.flat;
      eq(v.info.records,flat.info.records);
      eq(v.info.approach,flat.info.approach);eq(v.info.masks,flat.info.masks);
      eq(v.info.witness,flat.info.witness);eq(v.metrics.path,flat.metrics.path);
      eq(v.info.path,flat.info.path);
    }
    result[key]=v;
  }
  pkg.site.clean();
  return result;
}

// Compare the screen-space test to an independent geometric question:
// does *any* front triangle enter the gap between this eye and its lens?
async function lenses(pkg,dir){
  const {buildCreatures}=await pkg.site.load('src/creatures/standins.js');
  const actor=actorOf(buildCreatures,1),visits=await readApproach(pkg,dir),all=[];
  for(const key of modes){
    const {r,metrics}=visits[key];
    for(const {eye} of metrics.groups){
      const rows=metrics.rows.filter(row=>row.k>=run&&row.eye===eye).map(({k,depth,lost})=>{
        const {pose}=r.frames.find(t=>t.offset===k);
        actor.at(pose.transforms);
        const data=lensClearance(actor,pose.lenses[eye]);
        eq(data.head,depth);
        if(lost)assert(data.cut.length>0,'pixel lost without a front triangle at '+k);
        return {k,...data};
      });
      eq(rows.length,14-run);
      console.log('Lens',key,eye,JSON.stringify(lensReport(rows)));
      all.push({key,eye,rows});
    }
  }
  eq(all.length,4);pkg.site.clean();
  console.log('LENSES',pkg.summary.game,digest(all));
}

// An underside and an open mouth are not interchangeable. Count the
// frontmost part of *this actor* at the native screen samples. A region
// can run off an edge, be in shadow or be hidden by the environment:
// this is not a claim that the guard recognises it.
export async function features(pkg,dir){
  const {buildCreatures}=await pkg.site.load('src/creatures/standins.js');
  const actor=actorOf(buildCreatures,1),visits=await readApproach(pkg,dir);
  const names=['head','jaw','maw','stalk','bulb'],rows=[];
  for(const key of modes){
    const {r,metrics,pictures}=visits[key];
    for(const k of [run,-1,0,2,hit]){
      const {pose}=r.frames.find(t=>t.offset===k);
      actor.at(pose.transforms);
      for(const [eye,lens] of pose.lenses.entries()){
        const [x,y,w,h]=lens.viewport;
        eq([y,h],[0,r.size.height]);eq(x,eye*w);
        eq(pictures.get(k).length,3*r.size.width*h);
        const {at,surface,summary}=nearLoss(actor,lens,key==='stereo',true);
        const record=metrics.rows.find(m=>m.k===k&&m.eye===eye);
        eq([surface.front,surface.projected,summary.lost],[record.front,record.projected,record.lost]);
        const counts=Object.fromEntries([...names,'other','none'].map(n=>[n,0]));
        let x0=w,x1=-1,y0=h,y1=-1;
        for(let v=0;v<h;v++)for(let u=0;u<w;u++){
          const name=at(u,v)[1];
          counts[Object.hasOwn(counts,name)?name:'other']++;
          if(name==='head'){
            x0=Math.min(x0,u);x1=Math.max(x1,u);
            y0=Math.min(y0,v);y1=Math.max(y1,v);
          }
        }
        eq(counts.head,record.front);
        eq(Object.values(counts).reduce((s,n)=>s+n),w*h);
        const row={key,k,eye,counts,box:counts.head?[x0,y0,x1,y1]:null};
        console.log('Feature',JSON.stringify(row));rows.push(row);
      }
    }
  }
  eq(rows.length,20);pkg.site.clean();
  console.log('FEATURES',pkg.summary.game,digest(rows));return rows;
}

function compare(l,r){
  const {info:i,metrics:before}=l,{info:j,metrics:after}=r,{key}=i;
  for(const name of ['key','model','path','cue','result','cut','steps'])eq(i[name],j[name],key+' '+name);
  for(const name of ['query','size','input','entry','p','device','end','parts'])eq(l.r[name],r.r[name],name);
  for(const name of ['version','card'])eq(l.r.identity[name],r.r.identity[name]);
  const changed=[];
  for(const [n,f] of l.r.frames.entries()){
    const t=r.r.frames[n],k=f.offset;eq(t.offset,k);
    if(!f.pose){eq(t,f);continue;}
    for(const [eye,c] of f.pose.lenses.entries()){
      const other=t.pose.lenses[eye];
      for(const field of ['view','camera','near','viewport'])eq(c[field],other[field]);
    }
    for(const field of ['glow','spill'])eq(t.pose[field],f.pose[field]);
    eq(t.pose.transforms[0].slice(7),f.pose.transforms[0].slice(7));
    if(digest(f.pose)!==digest(t.pose))changed.push(k);
    if(k>=hit)eq(t.pose,f.pose,'changed impact or later pose');
  }
  const shots=[];
  for(const [k,a] of l.pictures){
    const b=r.pictures.get(k);eq(a.length,b.length);
    let different=0;
    for(let n=0;n<a.length;n+=3)if(a[n]!==b[n]||a[n+1]!==b[n+1]||a[n+2]!==b[n+2])different++;
    shots.push([k,different]);
    if(k>=hit)eq(different,0,'impact or black changed');
  }
  eq(shots.map(a=>a[0]),schedule(key==='stereo',true).shots);
  const index=x=>x.rows.map(m=>[m.k,m.eye,m.size]);
  eq(index(before),index(after));
  eq(before.path.list.map(f=>f.eyes),after.path.list.map(f=>f.eyes));
  const late=after.rows.filter(m=>m.k>=run);
  const results={
    submitted:late.every(m=>m.draws===1),exposed:late.every(m=>m.front>0),
    whole:late.every(m=>m.behind===0),noLostSamples:late.every(m=>m.lost===0),
    smallerHeadStep:after.path.transition.head<before.path.transition.head,
    smallerBodyStep:after.path.transition.body<before.path.transition.body,
    smallerPeakHead:after.path.peaks.head.head<before.path.peaks.head.head,
    smallerPeakBody:after.path.peaks.body.body<before.path.peaks.body.body,
    smallerRetreat:after.path.peaks.retreat.retreat<before.path.peaks.retreat.retreat};
  console.log('Paired',key,JSON.stringify({changed,shots,results}));
  return {key,changed,shots,results,before,after};
}

export async function pair(old,from,trial,to,file,save=false){
  const {a,b}=builds(old,trial);
  const left=await readApproach(a,from),right=await readApproach(b,to);
  const report=modes.map(k=>compare(left[k],right[k]));
  const bytes=Buffer.from(JSON.stringify(report)+'\n');
  if(save)write(file,bytes,{flag:'wx'});
  assert(read(file).equals(bytes));
  const ok=report.every(r=>Object.values(r.results).every(Boolean));
  console.log('PAIRED REPLAY',sha(bytes),ok?'ALL TESTED CONDITIONS MET':'OPEN FINDINGS');
  return {report,ok,left,right};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [mode,old,from,...rest]=process.argv.slice(2);
  const control=mode==='control';
  for(const p of [old,from,...control?[]:rest])eq(dirname(resolve(p)),resolve('out/work'));
  if(mode==='lenses'){
    eq(rest,[]);await lenses(inspectBuild(old),from);
  }else if(mode==='features'){
    eq(rest,[]);await features(inspectBuild(old),from);
  }else if(control){
    const {a}=builds(old);
    const set=await readApproach(a,from,rest.length?rest:modes);
    console.log('CONTROL ONLY',digest(Object.values(set).map(v=>v.metrics)));
  }else{
    assert(['write','read','require'].includes(mode)&&rest.length===3);
    const {ok}=await pair(old,from,...rest,mode==='write');
    if(mode==='require')assert(ok,'approach has open findings');
  }
}
