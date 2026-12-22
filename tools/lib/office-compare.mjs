// R596. Compare the saved production-page probes and the original R595
// recordings. Never relabel an R595 recording as having drawn a mug.
// Run this reader on the R596 checkout. Commands and paths in FLOWS.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {Box3,Triangle,Vector3} from 'three';
import sharp from 'sharp';
import {load} from './cover-audit.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {observeCopies,original,setup} from './office-crockery.mjs';
import {card,observe} from './locker-gap-live.mjs';
import {plan} from './cover-plan.mjs';
import {inspectModel,contacts} from './office-model.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepEqual,json=o=>JSON.parse(JSON.stringify(o));
const same=(a,b,name)=>eq(hash(a),hash(b),name);
const near=(p,q)=>{eq(p.length,q.length);p.forEach((x,i)=>assert(Math.abs(x-q[i])<.00001,x+' != '+q[i]));};
const old='9e9a97fd5a8693b46eb3c349bb7e748e19793c7d4c380340a5aa83d9b6465a92';
const current='52be59a22c8234ef3216c8596c1a71c5462e04067066350354d93e5a3d9e1644';
const binary='72b6ddb857d9f4d6cd75a9d9e390ec61ce481e55c60cd24ef2b1785c5e4434e3';
const candidate='89c523203152dbb042401def3fbed9366f995a5b';
const tree='6c39d5d62a7141969831899b7a6dfd99790c9d23';
const keys=['left','right','toss','low','high'];
// The references are fixed, not just the labels that happen to be in a directory.
const refs=[
  '2d953c09b771b551f6d713c726d191c6d9ee96df87069820b5730e3b4a46151d',
  '28c6a2a8cdd736fdc57ba6721c09a50e9015e16536e03360241b46f09d9a5d32',
  'ff9f372551456f69cce515839139f022c3df69c6baad039d5a41703db4dfa19d',
  '567a01267127dc10e4dac3c815be160abba7dd9c6fb4e338c2f4d1d4d7d42830',
  'aac0419921e952449f34e272a62af379a08f4a280cd340c5d61df2480a2ab4a5'
];
export function requests(v,before){
  const {summary:s,requests:r}=v;
  eq([s.game,s.tree,s.manifest,s.files],before?
    [original,'13c4212750522bc626f5cfc764f6d38604ff9679',old,130]:[candidate,tree,current,131]);
  eq([v.version,v.errors,v.failed,v.blocked],['159.0.8154.6',[],[],[]]);
  for(const q of r)eq([q.rejected,q.method,q.status],[null,'GET',200]);
  const versions=k=>r.filter(q=>q.key===k).map(q=>q.hash);
  eq(versions('props/mugs.glb'),before?[]:[binary]);
  eq(versions('index.html'),[s.html]);eq(versions(s.asset),[s.js]);
  // Apart from the new file and HTML/script that identify this build,
  // demand byte-for-byte identity even of items outside the player's view.
  return r.filter(q=>![s.asset,'index.html','props/mugs.glb'].includes(q.key))
    .map(q=>[q.key,q.n,q.hash]).sort();
}
async function lightPage(folder,before,tier){
  const b=read(join(folder,'report.json.gz')),v=JSON.parse(gunzipSync(b)),{width,height,start,shots}=v;
  const quest=tier==='quest',all=['shelf','top','unlit','under','handle','back'];
  eq([width,height,v.query.tier,v.query.frames,v.query.warm],[1280,720,tier,quest?60:5,+quest]);
  eq(shots.map(s=>s.id),all.slice(0,quest?6:3));
  const {probe:p}=start;
  eq([p.done,p.card,p.budget.overCalls,p.budget.overTriangles],[true,card,false,false]);
  eq(p.drew,[480,270]);
  if(quest){
    eq([p.loaded.ran,!!p.loaded.lost],[true,false]);
    eq(p.programs,[365,365,365]);
    assert(p.budget.calls<195);
  }
  const visible=start.kinds.filter(k=>['mugs','shatter','shatter_broken'].includes(k.kind));
  const list=visible.map(k=>[k.kind,k.surfaces,k.copies,k.shown,k.triangles]).sort();
  eq(list,[['shatter',['crock'],before?9:8,before?9:8,480],['shatter_broken',['crock'],9,0,288],
    ...before?[]:[['mugs',['crock'],1,1,784]]].sort());
  const files=['report.json.gz'];
  for(const s of shots){
    const [on,off,again]=s.result;
    eq(on,again,s.id+' did not restore');
    eq([on.shown,off.shown,on.cast,on.receive],[true,false,true,true]);
    for(const v of s.result){
      eq(v.copy.kind,before?'shatter':'mugs');
      eq(v.count,before?9:1);eq(v.copy.shown,v.shown);
      if(v.shown)near(v.copy.at,v.matrix.slice(12,15));
      else eq(v.matrix.slice(0,15),Array(15).fill(0));
      const {calls,triangles,shadowCalls,shadowTriangles}=v.stats;
      eq([v.frameCalls,v.frameTriangles],quest?[2*calls-shadowCalls,2*triangles-shadowTriangles]:[calls,triangles]);
      assert(v.frameCalls<(quest?195:1000)&&v.frameTriangles<=(quest?1300000:2000000));
    }
    assert(on.rgb!==off.rgb&&s.strong>0&&s.pixels>=s.strong);
    if(s.webp){
      const f=s.id+'.webp',file=read(join(folder,f));files.push(f);eq(sha(file),s.webp);
      const {data,info}=await sharp(file).removeAlpha().raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,sha(data)],[width,height,on.rgb]);
    }
  }
  eq(readdirSync(folder).sort(),files.sort());
  return {v,sum:sha(b),assets:requests(v,before)};
}
export async function light(before,after,tier){
  const a=await lightPage(before,true,tier),b=await lightPage(after,false,tier);
  const A=a.v,B=b.v,walk=B.start.probe,programs={};
  eq(a.assets,b.assets);
  for(const k of ['query','view','points','version'])eq(A[k],B[k]);
  for(const k of ['warm','after']){
    same(A[k].programs,B[k].programs,'shader key set changed '+k);
    const {programs:n,textures:t,geometries:g}=A[k].built;
    eq(B[k].built,{programs:n,textures:t,geometries:g+1});
    programs[k]={count:n,keys:hash(B[k].programs),textures:t,geometries:[g,g+1]};
  }
  eq(A.start.probe.programs,walk.programs);
  const rows=[];
  for(const [i,s] of B.shots.entries()){
    const prev=A.shots[i],a=prev.result[0],b=s.result[0],off=s.result[1];
    eq(a.matrix,b.matrix);eq(a.air,b.air);eq(a.copy.home,b.copy.home);
    eq(a.copy.turn,b.copy.turn);eq(a.programs,b.programs);
    eq([a.air.length,a.air.flat().length],[6,18]);
    assert(a.rgb!==b.rgb);
    // The other eight jars remain on. The empty view has to agree,
    // not merely become darker. Compare the real colour and depth work.
    eq(prev.result[1].rgb,off.rgb,s.id+' different with N31 removed');
    const shadow=+!!b.stats.shadowCalls;
    const delta=(f,g)=>['calls','triangles','shadowCalls','shadowTriangles'].map(k=>f.stats[k]-g.stats[k]);
    const fromOld=delta(b,a),fromEmpty=delta(b,off);
    eq(fromEmpty,[1+shadow,784*(1+shadow),shadow,784*shadow],s.id+' mug submission');
    eq(fromOld,[1+shadow,304*(1+shadow),shadow,304*shadow],s.id+' replaced jar');
    rows.push({id:s.id,changed:[prev.strong,s.strong],before:a.stats,after:b.stats,
      calls:[a.frameCalls,b.frameCalls],triangles:[a.frameTriangles,b.frameTriangles],
      empty:off.rgb,old:a.rgb,new:b.rgb,air:hash(b.air),matrix:hash(b.matrix)});
  }
  const budget=p=>[p.budget.calls,p.budget.triangles];
  const report={tier,before:a.sum,after:b.sum,programs,requests:[A.requests.length,B.requests.length],
    walk:[budget(A.start.probe),budget(walk)],rows};
  console.log('Lighting',tier,JSON.stringify(report));console.log('Lighting verified',tier,hash(report));
  return report;
}

// Keep every state field except the extra observer and the number of GL
// submissions. Check that unsaved colour buffers alone may skip draws.
export function frame(f,take){
  const {draws,pad,...rest}=f;
  eq([draws.omit,draws.canvas>0,draws.skipped>0,draws.error],[!take,take,!take,0]);
  if(!pad)return rest;
  const {visual,...input}=pad;
  return {...rest,pad:input};
}
const none=Array(15).fill(0).concat(1);
export function instance(f){
  const {whole:w,broken:b,glove}=f.pad.visual,t=f.thing;
  eq([f.as,w.kind,w.index,w.count,w.visible,b.kind,b.index,b.count],
     ['copy','mugs',0,1,!t.broken,'shatter_broken',8,9]);
  eq([w.shown,b.shown],[!t.broken,t.broken]);
  for(const obj of [w,b]){
    if(!obj.shown){eq(obj.matrix,none);continue;}
    eq(obj.visible,true);near(obj.at,obj.matrix.slice(12,15));
    const angle=17*Math.PI/180,cos=Math.cos(angle),sin=Math.sin(angle);
    near(obj.turn,[angle,0,0]);near(obj.matrix.slice(0,12),[cos,0,-sin,0,0,1,0,0,sin,0,cos,0]);
  }
  if(t.broken){
    eq([f.drawn,t.holding,f.model,t.air],['broken',-1,null,false]);near(b.at,t.at);
  }else if(t.holding===30){
    eq([f.model.carries,f.drawn,t.air],['N31','in the hand',false]);
    const [x,y,z]=f.model.at;near(w.at,[x,y-f.tall/2,z]);
    if(glove)assert(f.shown,'observer saw a hidden hand');
  }else if(t.air){
    eq(f.model,null);near(w.at,t.at);
  }else{
    eq([f.drawn,t.moved,w.at],['standing',false,[25.1,.9,39.5]]);
  }
}
function changed(a,b){
  const count=[0,0];
  for(let i=0;i<a.length;i+=3){
    if(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2])count[(i/3%1280)>=640?1:0]++;
  }
  return count;
}
async function one(which,control,trial,model,p){
  const ix=keys.indexOf(which),carry=ix<2,high=ix===4;
  assert(ix>=0);
  const a=load(control),b=load(trial),r=a.v,v=b.v;
  eq(a.visit,refs[ix]);
  const [cfg,code]=setup(p,carry?'carry':which)[ix===1?1:0];
  eq(v.config,json(cfg));eq(v.hook,sha(observeCopies));eq(r.hook,sha(observe.toString()));
  eq([v.card,v.stop,v.program,v.script,v.config.eye],[card,null,sha(code),v.summary.js,640]);
  eq(requests(r,true),requests(v,false));
  for(const k of ['scope','config','version','card','iwer','program','base','meter','first','initial','begin','events','stop','final'])
    same(v[k],r[k],which+' '+k);
  eq([v.initial.code,v.initial.name,v.initial.kind,v.initial.takes,v.initial.tall,v.initial.on],
     ['N31','Mugs on the shelf','shatter','mugs',.3,.9]);
  eq(v.shots.map(s=>s.label),cfg.photos);eq(v.visits.length,r.visits.length);
  const labels=new Map(),hits=[],rows=[],pictures=[],series=[];
  for(const [n,rec] of v.visits.entries()){
    const {log,watch=[],...meta}=rec,{log:l,watch:w=[],...old}=r.visits[n];
    eq(meta,old);eq([log.length,watch.length],[l.length,w.length]);
    for(const [list,ref] of [[log,l],[watch,w]])for(const [i,f] of list.entries()){
      const key=rec.id+'-'+f.key,take=cfg.photos.includes(key);
      const state=frame(f,take);same(state,frame(ref[i],take),which+' / '+key);
      assert(!labels.has(key));labels.set(key,f);series.push(state);
      if(list!==log)continue;
      instance(f);rows.push(f);
      const g=f.pad.visual.glove;
      if(g){
        eq(g.hand,cfg.hand);const count=contacts(g,model);
        hits.push({key,step:f.step,pose:hash(g.points),...count});
      }
    }
  }
  eq(hits.length,10);eq(hits[0].step,ix>=3?3829:229);
  const breaks=rows.filter(q=>q.thing.broken),flying=rows.filter(q=>q.thing.air);
  const held=rows.filter(q=>q.thing.holding===30),release=rows.filter(q=>q.n&&q.release);
  const crash=v.events.filter(e=>e.input.throws.length),noise=v.events.flatMap(e=>e.noise.filter(n=>n.what==='thrown'));
  const cues=v.events.flatMap(e=>e.sounds.filter(n=>n.what==='landed'));
  const result=[v.final.phase,v.final.t,v.final.player.hidden,v.final.result?.caughtBy??null];
  if(carry){
    eq([held.length,release.length,breaks.length,flying.length,crash.length,noise.length,cues.length],[95,0,0,0,0,0,0]);
    eq([v.final.player.holding,rows.at(-1).pulses,rows.at(-1).step],['N31',6,1385]);
  }else{
    eq([release.length,crash.length,cues.length,noise.length],[1,1,1,1]);
    eq([cues[0].kind,cues[0].thing,noise[0].node,noise[0].loud],['shatter','N31',7385,true]);
    eq([release[0].step,breaks[0].step,crash[0].step],ix===2?[491,540,540]:high?[4091,4172,4185]:[4091,4140,4140]);
    eq(flying.length,breaks[0].step-release[0].step);
    if(ix>=3)eq(result,high?['night',82,'H22',null]:['caught',70.5,'H22','listener']);
  }
  for(const [i,s] of v.shots.entries()){
    const t=r.shots[i],f=labels.get(s.label);
    eq([s.label,s.step,s.frames.length,s.frames[0].frame,f.cut],[t.label,t.step,1,f.frame,0]);
    eq(s.frames[0].rig,t.frames[0].rig);eq(s.step,f.step??f.elapsed);
    const [x]=await unpack(t,a.part,640),[y]=await unpack(s,b.part,640);
    const pixels=changed(x,y);
    if(['ray-offer','ray-take','ray-across','ray-at-door','toss-wind','toss-release'].includes(s.label))
      assert(pixels.every(n=>n>0),s.label+' should change both eyes');
    // The left throw faces the locker, not the landing lane. At +5 and
    // +8 the moving object is still submitted, but neither model contributes
    // any different pixels. The right-hand lane probe checks the visible arc.
    if(which==='toss'&&['toss-flight','toss-in-half'].includes(s.label)){
      eq([s.step,f.thing.air,f.thing.broken,f.pad.visual.whole.shown],
        [s.label==='toss-flight'?496:499,true,false,true]);
      eq(pixels,[0,0],s.label+' changed the locker view');
    }
    if(f.thing?.broken||!f.thing)eq(pixels,[0,0],s.label+' changed after break');
    pictures.push({label:s.label,step:s.step,pixels,rgb:sha(y)});
  }
  a.complete();b.complete();
  const report={which,control:a.visit,verified:b.visit,requests:v.requests.length,frames:series.length,
    matched:hash(series),packets:v.events.length,night:hash(v.events),instances:rows.length,held:held.length,
    hits,pictures,result,flight:carry?null:[release[0].step,breaks[0].step,crash[0].t]};
  console.log('Office replay',which,JSON.stringify(report));
  return report;
}
export async function replay(args){
  assert(args.length&&args.length%3===0);
  const model=inspectModel(),p=await plan(),reports=[];
  for(let i=0;i<args.length;i+=3)reports.push(await one(...args.slice(i,i+3),model,p));
  const result={game:candidate,tree,model:model.summary,reports};
  console.log('Replays verified',reports.map(r=>r.which).join(','),hash(result));
  return result;
}
// A count of zero crossing faces does not prove a grip. Certify a gap by
// finding a separating plane for every pair of glove and mug triangles.
// First try the three box axes, then face normals and edge cross products.
// Absence of a certificate does NOT certify contact.
function separated(model,sample,gap){
  const {points,scale}=sample,verts=model.glove.points.map((_,i)=>
    new Vector3(points[3*i],points[3*i+1],points[3*i+2]).divideScalar(scale));
  const edges=p=>p.map((v,i)=>new Vector3().subVectors(p[(i+1)%3],v));
  const axis=new Vector3(),box=new Box3(),tri=new Triangle(),idx=model.glove.indices;
  function apart(a,b,n){
    if(n.lengthSq()<1e-24)return false;
    const u=a.map(p=>p.dot(n)),v=b.map(p=>p.dot(n));
    return Math.max(Math.min(...u)-Math.max(...v),Math.min(...v)-Math.max(...u))>gap*n.length();
  }
  for(let i=0;i<idx.length;i+=3){
    const a=[verts[idx[i]],verts[idx[i+1]],verts[idx[i+2]]];
    if(tri.set(...a).getArea()<1e-12)continue; // Same surface filter as contacts().
    box.setFromPoints(a).expandByScalar(gap);
    for(const {coords:b,t,box:other} of model.mugs){
      if(!box.intersectsBox(other))continue;
      if(apart(a,b,tri.getNormal(axis))||apart(a,b,t.getNormal(axis)))continue;
      const right=edges(b);
      if(!edges(a).some(e=>right.some(f=>apart(a,b,axis.crossVectors(e,f)))))return false;
    }
  }
  return true;
}
// Read saved samples only. Never offset a tracked hand or an object in play.
export function fit(left,right){
  const model={...inspectModel(),jar:[]},rows=[],clear=[],lifts=[0,20,30,40,45];
  const pins=['cfd69ffd0ee4bce0b85dc8d665b0c5e431710172fe4b21d316b9d8e0d3063e20',
    '90fbab6970794cb8175cf77f29c0a5e3e92a339608c4acfee5ca49881e71d41e'];
  const top=Math.max(...model.mugs.map(t=>t.box.max.y)),gap=.0001;
  for(const [i,dir] of [left,right].entries()){
    const {v,visit}=load(dir);eq(visit,pins[i]);requests(v,false);
    const poses=v.visits.flatMap(r=>r.log.filter(f=>f.pad.visual.glove));
    eq(poses.length,10);
    for(const f of poses){
      const {glove:g,whole}=f.pad.visual;
      eq([g.hand,g.scale],[keys[i],100000]);instance(f);
      for(const m of [g.world,whole.matrix])near(m.slice(4,7),[0,1,0]);
      const y=Math.min(...g.points.filter((_,j)=>j%3===1))/g.scale;
      for(const lift of lifts){
        const moved={...g,points:g.points.map((p,j)=>j%3===1?p+lift*100:p)};
        const {cup,handle}=contacts(moved,model);
        const proved=separated(model,moved,gap);
        if(cup||handle)eq(proved,false);
        rows.push([g.hand,f.step,lift,cup,handle,+((y-top)*1000+lift).toFixed(3)]);
        clear.push(proved);
      }
    }
  }
  eq(hash(rows),'abee9a86cccb8e1988b2bb09e24dea57ccf57cad2a8db7769d7c553ad4386c71');
  eq(hash({rows,gap,clear}),'1fa21b0eadbd0331e2b2fcc6377345128ad24bc0d278879bfad274e98fab1e4c');
  for(const lift of lifts){
    const group=rows.filter(r=>r[2]===lift);
    const range=j=>[Math.min(...group.map(r=>r[j])),Math.max(...group.map(r=>r[j]))];
    console.log('Grip check',JSON.stringify({lift,poses:group.length,cup:range(3),handle:range(4),
      crossings:group.filter(r=>r[3]||r[4]).length,lowestPointAboveRimMM:range(5),
      provedGapMM:gap*1000,separated:rows.filter((r,j)=>r[2]===lift&&clear[j]).length}));
  }
  console.log('Grip comparisons',hash(rows),hash({rows,gap,clear}));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [kind,...args]=process.argv.slice(2);
  if(kind==='light'){eq(args.length,3);await light(...args);}
  else if(kind==='fit'){eq(args.length,2);fit(...args);}
  else {eq(kind,'replay');await replay(args);}
}
