// R598. The right follow shot is the older (R596) camera program. The
// other seven controls already have the R597 grip. Do not conflate them.
// node tools/lib/shard-check.mjs PACKAGE_JSON PROPS_DIR_OR_DASH [mode old new]...
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4} from 'three';
import {load} from './cover-audit.mjs';
import {card} from './locker-gap-live.mjs';
import {driver} from './van-xr-live.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {instance,frame} from './office-compare.mjs';
import {hash,sha} from './listener-walk.mjs';
import {hook,jobs} from './shard-live.mjs';
import {inspect,landing,stereoBounds} from './shard-model.mjs';

const eq=assert.deepEqual,json=x=>JSON.parse(JSON.stringify(x));
const pins={
  flight:'bcad06705469962e07bd47bda3f5190b6e9def97f6aeb727d61ad717045641a7',
  toss:'11d6f39d7ca7b3c434907dc629e3eee06644fbc2db1dad081644008ad1512572',
  left:'ad780fce893804cd0b18bb4a12a4619cb61c9966e116853460998c084df9713a',
  right:'e487ce98d7518819862db6ad14f539d56c6a5458aa2d76985f5854f59713a34e',
  low:'9c5a46e818c41a617f36909089341fc4584e78d93971041c2060f95c27987ea0',
  high:'cbabc2a4246ce772ca9e2b4c0e50bb35f9bfa5b5e703e2cc6f19883594bf6276',
  'tilt-left':'da2a7871b3456dbe60561c0b2cc4b01443fc26d501d9c0be57537b820ebc3a9a',
  'tilt-right':'c69ade17371a99904151543d939365d0805736714f1cdaa52b5c6d41f0fae18a'
};
const paths={
  flight:[555,604,615,7385],toss:[491,540,540,7385],low:[4091,4140,4140,7385],high:[4091,4172,4185,7385],
  'tilt-left':[501,530,540,7832],'tilt-right':[501,530,540,7832]
};
const identity=new Matrix4().toArray();
const close=(p,q)=>{eq(p.length,q.length);for(const [i,x] of p.entries())assert(Math.abs(x-q[i])<.000005);};
const same=(p,q,k)=>eq(hash(p),hash(q),k);

function records(v,r,pkg,model){
  eq(v.summary,pkg);eq(pkg.files,132);eq(r.summary.files,131);
  eq([v.script,v.version,v.card,v.iwer,v.errors,v.failed,v.blocked,v.stop],
     [pkg.js,'159.0.8154.6',card,driver,[],[],[],null]);
  const seen=k=>v.requests.filter(q=>q.key===k).map(q=>q.hash);
  eq([r.requests.length,v.requests.length,v.requests.filter(q=>q.key.startsWith('props/')).length],[122,123,37]);
  eq(seen(pkg.asset),[pkg.js]);eq(seen('index.html'),[pkg.html]);
  for(const p of Object.values(model.all))eq(seen(p.file),[p.sha256],p.file);
  for(const q of v.requests)eq([q.rejected,q.method,q.status],[null,'GET',200]);
  const rest=u=>u.requests.filter(q=>![u.summary.asset,'index.html','props/mugs_broken.glb'].includes(q.key))
    .map(q=>[q.key,q.n,q.hash,q.status,q.type]).sort();
  eq(rest(v),rest(r));eq(v.requests.length,r.requests.length+1);
  for(const k of ['scope','config','version','card','iwer','program','base','meter','first','initial','begin','events','stop','final'])
    same(v[k],r[k],v.config.name+' '+k);
}

function registry(z,model){
  const keys=['mugs','mugs_broken','shatter','shatter_broken'];
  const expected=keys.flatMap(kind=>model.all[kind].place.map(p=>({p,kind})));
  eq(z.lookup.length,18);eq(expected.length,18);
  for(const [i,{p,kind}] of expected.entries()){
    const q=z.lookup[i],rot=p.rot*Math.PI/180;
    eq([q.code,q.room,q.n,q.kind,q.shown,q.at],[p.code,p.room,0,kind,!kind.endsWith('_broken'),[p.x,p.y,p.z]]);
    close(q.turn,[rot,0,0]);close([q.home.rot,q.home.swing,q.home.x,q.home.y,q.home.z],[rot,0,...q.at]);
  }
  eq(z.kinds.map(k=>[k.kind,k.surfaces,k.copies,k.shown,k.triangles]),[
    ['mugs',['crock'],1,1,784],['mugs_broken',['crock'],1,0,504],
    ['shatter',['crock'],8,8,480],['shatter_broken',['crock'],8,0,288]]);
  same(z.mesh,model.mesh,'renderer submitted a different shard mesh');
}

// For the original recording, use the original reader with no relaxation.
// For its replacement, compare everything except the model and instance
// slot which changed. All the old placements and transforms must match.
export function drawn(f){
  const z=f.pad.visual,b=f.thing.broken;
  eq([f.as,z.whole.kind,z.whole.index,z.whole.count,z.whole.visible,z.whole.shown],
    ['copy','mugs',0,1,!b,!b]);
  eq([z.broken.kind,z.broken.index,z.broken.count,z.broken.shown,z.broken.visible],
    ['mugs_broken',0,1,b,b]);
  eq(z.group,identity);eq(z.surface,{part:'crock',world:identity,hidden:!b});
  eq(z.debris,b?{as:'shape',at:f.thing.at}:null);
  if(b){
    eq([f.drawn,f.thing.holding,f.thing.air,f.model],['broken',-1,false,null]);
    eq(z.broken.at,f.thing.at);close(z.broken.matrix.slice(12,15),f.thing.at);
    const a=17*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
    close(z.broken.matrix.slice(0,12),[c,0,-s,0,0,1,0,0,s,0,c,0]);
  }
}

function endpoint(k,rows,v,model){
  const releases=rows.filter(f=>f.n&&f.release),air=rows.filter(f=>f.thing.air);
  const broken=rows.filter(f=>f.thing.broken);
  const events=v.events.filter(e=>e.input.throws.length);
  const noise=v.events.flatMap(e=>e.noise.filter(n=>n.what==='thrown'));
  const land=v.events.flatMap(e=>e.sounds.filter(s=>s.what==='landed'));
  if(!Object.hasOwn(paths,k)){
    eq([releases.length,air.length,broken.length,events.length,noise.length,land.length],[0,0,0,0,0,0]);
    eq(v.visits.map(x=>[x.id,x.entry.continued,x.exit.continued]),
      [['ray',false,false],['source',false,false],['intact',true,true]]);
    eq([v.final.player.holding,rows.at(-1).pulses],['N31',6]);
    return null;
  }
  eq([releases.length,events.length,noise.length,land.length],[1,1,1,1]);
  const f=broken[0],first=air[0],m=f.pad.visual.broken.matrix;
  eq([first.step,f.step,events[0].step,noise[0].node],paths[k]);
  eq([releases[0].step,land[0].kind,land[0].thing,noise[0].loud],[first.step,'shatter','N31',true]);
  eq([air.at(-1).step,rows[rows.indexOf(f)-1].thing.air],[f.step-1,true]);
  eq(air.length,f.step-first.step);
  for(const g of rows.slice(rows.indexOf(f)))eq(g.pad.visual.broken.matrix,m);
  const check=landing(model,m);
  eq([check.rays,check.minUM,check.maxUM,check.zero,check.nearby,check.pairs,check.candidates],
     [1008,0,40000,72,[],0,0]);
  assert(check.zExtentMM<=138);
  if(k.startsWith('tilt'))assert(check.frontGapMM>10);
  else eq(check.at,[23.920000076293945,0,36.604000091552734]);
  if(k==='low'||k==='high'){
    const high=k==='high',tick=t=>v.events.find(e=>e.t===t);
    eq([v.final.phase,v.final.t,v.final.player.hidden,v.final.result?.caughtBy??null],
      high?['night',82,'H22',null]:['caught',70.5,'H22','listener']);
    eq(tick(69.75).ear.slice(0,3),high?['hunt',7385,-1]:['hunt',7832,21]);
    if(high)eq([tick(71.25).ear[0],tick(81.25).ear[0]],['search','patrol']);
  }
  return {release:first.step,air:air.length,impact:f.step,sound:events[0].step,noise:noise[0],land:land[0],
    matrix:hash(m),onFloor:broken.length,...check};
}

function diff(a,b){
  eq([a.length,b.length],[1280*640*3,1280*640*3]);
  const eyes=[0,1].map(()=>({pixels:0,box:null}));
  for(let i=0;i<a.length;i+=3){
    if(a[i]===b[i]&&a[i+1]===b[i+1]&&a[i+2]===b[i+2])continue;
    const x=i/3%1280,y=Math.floor(i/3840),e=eyes[+(x>=640)];
    const [lo,top,hi,bot]=e.box??[x,y,x,y];
    e.pixels++;e.box=[Math.min(x,lo),Math.min(y,top),Math.max(x,hi),Math.max(y,bot)];
  }
  return eyes;
}
// The Listener watch records the guard and actor, not a second copy of
// body.makers. A missing thing in the watch is *not* an unbroken stack.
// Its first saved view has a new head angle. Pin the observed screen
// footprint after the turn separately from the straight-ahead view.
const slat={
  low:{4230:[0,0],4231:[32,7],4243:[291,312],4265:[0,0]},
  high:{4230:[251,173],4231:[251,173],4276:[249,172],4321:[222,145],4921:[251,173]}
};
async function pictures(a,b,frames,k,floor,model){
  const results=[];
  const last=b.v.visits.at(-1).log.at(-1);
  const project=floor?await stereoBounds(model,last.pad.visual.broken.matrix):null;
  eq(a.v.shots.length,b.v.shots.length);
  for(const [i,s] of b.v.shots.entries()){
    const t=a.v.shots[i],f=frames.get(s.label);
    eq([s.label,s.step,s.frames.length,s.frames[0].frame,f.cut],[t.label,t.step,1,f.frame,0]);
    eq(s.frames[0].rig,t.frames[0].rig);eq(s.step,f.step??f.elapsed);
    const [u]=await unpack(t,a.part,640),[v]=await unpack(s,b.part,640);
    const eyes=diff(u,v),wanted=['outside-lane-49','toss-floor'].includes(s.label);
    if(!f.thing){
      assert(Object.hasOwn(slat,k)&&Object.hasOwn(slat[k],s.step));
      eq([last.step,last.thing.broken,last.pad.visual.broken.shown],[4205,true,true]);
      eq(hash(last.pad.visual.broken.matrix),floor.matrix);
      assert(s.step===f.elapsed&&s.step>last.step&&last.step>=floor.impact);
      assert(Math.abs(f.pose.yaw+28)<.00001&&Math.abs(f.pose.pitch+15)<.00001);
      eq(eyes.map(e=>e.pixels),slat[k][s.step],s.label);
      for(const [eye,{box}] of eyes.entries())if(box){
        const [l,t,r,bottom]=box,offset=eye*640;
        assert(l-offset>=(eye?379:384)&&r-offset<=(eye?416:421)&&t>=356&&bottom<=371);
      }
    }else if(wanted){
      eq(f.thing.broken,true);assert(eyes.every(e=>e.pixels>0));
    }else if(!f.thing.broken)eq(eyes.map(e=>e.pixels),[0,0],s.label);
    else if(k in slat){
      eq(s.step,4205);eq(eyes.map(e=>e.pixels),[494,548]);
      eq(eyes.map(e=>e.box),[[590,484,639,505],[1223,484,1279,505]]);
    }
    if(eyes.some(e=>e.pixels)){
      assert(project&&s.step>=floor.impact);
      const bounds=project(f.head??f.pose);
      for(const [i,{box}] of eyes.entries())if(box){
        const [l,t,r,d]=bounds[i],[x,y,u,w]=box;
        assert(x>=l&&y>=t&&u<=r&&w<=d,
          JSON.stringify({label:s.label,i,box,projected:bounds[i]}));
      }
    }
    results.push({label:s.label,step:s.step,eyes,rgb:sha(v)});
  }
  a.complete();b.complete();return results;
}
export async function visit(k,old,current,model,pkg){
  const a=load(old),b=load(current),r=a.v,v=b.v;
  eq(a.visit,pins[k]);const flight=k==='flight',wrist=k.startsWith('tilt');
  const mode=wrist?'tilt':['left','right'].includes(k)?'carry':k;
  const [cfg,code]=(await jobs(mode))[k.endsWith('right')?1:0];
  eq([v.config,v.hook,v.program],[json(cfg),sha(hook),sha(code)]);
  eq([v.config.seed,v.config.eye,v.initial.code,v.initial.kind,v.initial.takes],[1,640,'N31','shatter','mugs']);
  records(v,r,pkg,model);eq(v.shots.map(s=>s.label),cfg.photos);
  eq(v.visits.length,r.visits.length);
  const tape=[],rows=[],frames=new Map(),hands=[],beams=[];
  for(const [j,x] of v.visits.entries()){
    const {log,watch=[],...meta}=x,{log:l,watch:w=[],...ref}=r.visits[j];
    eq(meta,ref);eq([log.length,watch.length],[l.length,w.length]);
    for(const [src,base] of [[log,l],[watch,w]])for(const [i,f] of src.entries()){
      const name=x.id+'-'+f.key,save=cfg.photos.includes(name),u=base[i];
      const snap=frame(f,save);same(snap,frame(u,save),k+' '+name);tape.push(snap);
      if(save){assert(!frames.has(name));frames.set(name,f);}
      if(src!==log)continue;
      drawn(f);instance(u);
      const z=f.pad.visual,y=u.pad.visual;
      if(!rows.length)registry(z,model);else eq([z.lookup,z.mesh,z.kinds],[undefined,undefined,undefined]);
      eq(z.whole,y.whole);eq(z.broken,{...y.broken,kind:'mugs_broken',index:0,count:1});
      if(!flight)eq([z.glove,z.anchor,z.lamp],[y.glove,y.anchor,y.lamp],k+' grip '+name);
      if(z.glove)hands.push([f.step,hash(z.glove),f.thing.holding===30]);
      beams.push([f.beam,f.torch,f.lit]);rows.push(f);
    }
  }
  const held=rows.filter(f=>f.thing.holding===30),shown=hands.filter(s=>s[2]);
  const grip=hash(rows.map(f=>{
    const {glove,anchor,lamp}=f.pad.visual;
    return [f.step,glove,anchor,lamp];
  }));
  // A's additional follow shot already had the R597 grip, unlike the
  // archived R596 shot used to check the controller, timing and pixels.
  // Pin all 89 observations, including the three known crossing poses.
  if(flight)eq(grip,'1ef3549bf30d59b5724eec2555a7e0b16ba744a36e20451bc8c254366310ae89');
  const inHand=flight?15:wrist?21:mode==='carry'?95:12;
  eq([held.length,shown.length,hands.length],[inHand,mode==='carry'?91:inHand,mode==='carry'?91:inHand+12]);
  eq(held[0].step,['low','high'].includes(k)?3829:229);
  const floor=endpoint(k,rows,v,model),shots=await pictures(a,b,frames,k,floor,model);
  return {which:k,control:a.visit,verified:b.visit,requests:v.requests.length,frames:tape.length,instances:rows.length,
    packets:v.events.length,events:hash(v.events),matched:hash(tape),held:held.length,shown:shown.length,
    hands:hash(hands),grip,beams:hash(beams),floor,shots,
    result:[v.final.phase,v.final.t,v.final.player.hidden,v.final.result?.caughtBy??null]};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [description,dir,...args]=process.argv.slice(2);assert(args.length&&args.length%3===0);
  const pkg=JSON.parse(description),model=await inspect(dir==='-'?undefined:dir);
  console.log('Model verified',hash(model.summary),JSON.stringify(model.summary));
  const runs=[];
  for(let i=0;i<args.length;i+=3){
    const k=args[i];assert(Object.hasOwn(pins,k)&&!runs.some(r=>r.which===k));
    const report=await visit(k,args[i+1],args[i+2],model,pkg);
    console.log('Shard visit '+k,JSON.stringify(report));runs.push(report);
  }
  console.log('Shards verified',runs.map(r=>r.which).join(','),hash(runs));process.exit(0);
}
