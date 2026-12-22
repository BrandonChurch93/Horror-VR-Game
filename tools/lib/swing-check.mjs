// R599. Replay the R598 inputs without editing the controller, rules or
// prop. Let only the actual glove mesh differ, not the tracked hand.
// node tools/lib/swing-check.mjs controls|PACKAGE_JSON [mode old new]...
import assert from 'node:assert/strict';
import {load} from './cover-audit.mjs';
import {programs,previous} from './swing-live.mjs';
import {hook,shape} from './shard-live.mjs';
import {card} from './locker-gap-live.mjs';
import {driver} from './van-xr-live.mjs';
import {frame} from './office-compare.mjs';
import {drawn} from './shard-check.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {hash,sha} from './listener-walk.mjs';
import {Matrix4,Vector3,Quaternion} from 'three';
const eq=assert.deepEqual;
const pins={
  "flight-right": "6c174837f0fabf9f82b6a4828d8e701a91ffee391c209d21c607bd6de7d8e456",
  "toss-left": "819afbe72a1a39047581ace112b92d59c300f0720c4f23fb35fa4887b5d91820",
  "carry-left": "5dabe16ecd0db16394dfdbe6b676cec02c52e49445ca0e5b1214fc0d65e9b84b",
  "carry-right": "0abebfdfcb679cdccc81caf168057b92a67cbce847481a61c6cee39f424df0f1",
  "low": "b55119263b4fd7da7d0ab1c8c2dbed947ed55e2b9c99d147d1855772863e4da7",
  "high": "ce7d9c8658b9bc47356d8de2e58971924ca6ca4ce159c98e0d0af3c5b231b242",
  "tilt-left": "da1e42e14ed43016e2327387e8fceed14ec2b8718685684c622469edec14e49c",
  "tilt-right": "a0885d767768a93495f3f0d2b126b4146bd0160a235cfe10e91234e2268c812f",
  'detail-right': '6e58f3840aff06a47e4b8bb433bc83fb2358e771d40de2bdf3b25e9947081259',
  'reverse-right':'04a504286862108351e9bf686d555ca52a16207d78a6876ecedcc3b3c48a267c'
};
const limits={
  flight:[89,42,5,15,555,604,615],toss:[256,49,7,12,491,540,540],
  left:[101,93,7,91,null,null,null],right:[101,93,6,91,null,null,null],
  low:[197,283,5,12,4091,4140,4140],high:[207,329,6,12,4091,4172,4185],
  'tilt-left':[69,37,4,21,501,530,540],'tilt-right':[69,37,4,21,501,530,540],
  detail:[89,42,8,15,555,604,615],reverse:[88,42,2,14,554,603,615]
};
const json=x=>JSON.parse(JSON.stringify(x));
const same=(p,q,name)=>eq(hash(p),hash(q),name);
function requests(v){
  const t=v.summary;
  eq([v.script,v.card,v.version,v.iwer,v.errors,v.failed,v.blocked,v.stop],
     [t.js,card,'159.0.8154.6',driver,[],[],[],null]);
  const find=k=>v.requests.filter(r=>r.key===k).map(r=>r.hash);
  eq(find('index.html'),[t.html]);eq(find(t.asset),[t.js]);
  eq(find('props/mugs_broken.glb'),[shape]);
  eq([t.files,v.requests.length,v.requests.filter(q=>q.key.startsWith('props/')).length],[132,123,37]);
  for(const q of v.requests)eq([q.rejected,q.status,q.method],[null,200,'GET']);
  return v.requests.filter(r=>!['index.html',t.asset].includes(r.key))
    .map(q=>[q.key,q.hash,q.n,q.type]).sort();
}
function relative(z){
  const m=new Matrix4().fromArray(z.anchor).invert().multiply(new Matrix4().fromArray(z.glove.world));
  return [new Vector3().setFromMatrixPosition(m),new Quaternion().setFromRotationMatrix(m)];
}
function delta(z,y){
  const [p,q]=relative(z),[a,b]=relative(y);
  return [+(p.distanceTo(a)*1e3).toFixed(5),+(q.angleTo(b)*180/Math.PI).toFixed(5)];
}
function rgb(a,b){
  eq([a.length,b.length],[1280*640*3,1280*640*3]);
  const n=[0,0];
  for(let i=0;i<a.length;i+=3)
    if(a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2])n[+(i/3%1280>=640)]++;
  return n;
}
async function compare(k,from,to,pkg,control){
  const a=load(from),b=load(to),r=a.v,v=b.v;
  const mode=k.startsWith('tilt')?'tilt':['left','right'].includes(k)?'carry':k;
  // The live pivot in the other direction finishes one simulation step
  // sooner. Compare to its own control, not a time-shifted first throw.
  const follow=['flight','detail','reverse'].includes(k),releaseStep=limits[k][4];
  const [cfg,code]=(await programs(mode))[k.endsWith('right')?1:0];
  eq([a.visit,r.summary.game,r.summary.manifest],[pins[cfg.name],previous,'84f4c78b80c6a4399f71efff7bbae61506c7e430fa4f1c07714300e848a8089b']);
  eq([v.config,v.program,v.hook,v.summary],[json(cfg),sha(code),sha(hook),pkg]);
  if(control)eq(a.visit,b.visit);else assert(v.summary.game!==r.summary.game);
  eq(requests(v),requests(r));
  for(const key of ['scope','config','program','base','hook','meter','first','initial','begin','events','stop','final'])
    same(v[key],r[key],k+' '+key);
  eq(v.visits.length,r.visits.length);
  eq(v.shots.map(s=>s.label),cfg.photos);eq(v.shots.length,r.shots.length);
  const tape=[],solid=[],light=[],grip=[],changed=[],photos=[],rows=[],swing=[];
  const byLabel=new Map();
  for(const [j,x] of v.visits.entries()){
    const {log,watch=[],...meta}=x,{log:l,watch:w=[],...ref}=r.visits[j];
    eq(meta,ref);eq([log.length,watch.length],[l.length,w.length]);
    for(const [src,base] of [[log,l],[watch,w]])for(const [i,f] of src.entries()){
      const key=x.id+'-'+f.key,take=cfg.photos.includes(key),u=base[i];
      const snap=frame(f,take);
      same(snap,frame(u,take),k+' '+key);tape.push(snap);
      if(take){assert(!byLabel.has(key));byLabel.set(key,f);}
      if(src!==log){eq(f.pad?.visual,u.pad?.visual);continue;}
      drawn(f);
      const {glove:g,...z}=f.pad.visual,{glove:h,...y}=u.pad.visual;
      same(z,y,k+' fixed instances, grip and light '+key);solid.push(hash(z));
      eq(Boolean(g),Boolean(h));light.push([f.beam,f.torch,f.lit,z.lamp]);
      grip.push([f.gripWorld,z.anchor]);
      if(g){
        eq([g.hand,g.mesh,g.scale,g.points.length],[h.hand,h.mesh,h.scale,h.points.length]);
        if(hash(g)!==hash(h))changed.push([f.step,...delta(f.pad.visual,u.pad.visual)]);
        if(follow&&f.step>=releaseStep-4&&f.step<=releaseStep)
          swing.push([f.step,...delta(f.pad.visual,rows.at(-1).pad.visual)]);
      }
      rows.push(f);
    }
  }
  const held=rows.filter(f=>f.pad.visual.glove&&f.thing.holding===30);
  const loose=rows.filter(f=>f.n&&f.release),broken=rows.filter(f=>f.thing.broken);
  const sounds=v.events.filter(e=>e.input.throws.length);
  const noise=v.events.flatMap(e=>e.noise.filter(n=>n.what==='thrown'));
  const land=v.events.flatMap(e=>e.sounds.filter(s=>s.what==='landed'));
  eq([tape.length,v.events.length,v.shots.length,held.length,loose[0]?.step??null,
      broken[0]?.step??null,sounds[0]?.step??null],limits[k]);
  const n=mode==='carry'?0:1;
  eq([noise.length,land.length,sounds.length,loose.length],[n,n,n,n]);
  if(n){
    eq([land[0].kind,land[0].thing,noise[0].loud],['shatter','N31',true]);
    const matrix=broken[0].pad.visual.broken.matrix;
    for(const f of broken)eq(f.pad.visual.broken.matrix,matrix);
  }
  if(follow){
    eq(swing.map(s=>s[0]),[-4,-3,-2,-1,0].map(j=>releaseStep+j));
    assert(swing.at(-1).slice(1).every(x=>x<.005));
    if(!control&&k!=='reverse')assert(changed.some(([s])=>s===releaseStep-1));
    eq(hash(rows.map(r=>[r.thing,r.thrown,r.gripWorld,r.rig])),k==='reverse'?
      '04ac9f20d05c579662292b97fe6901dce3ab53efc39d34340948957b604d63c1':
      '65312439985b86ad8952dbca69bf5aba689bf247ca13ffbcc856e0503eab9e6f');
    const poses=rows.filter(r=>r.step>=releaseStep-4&&r.step<=releaseStep);
    eq(poses.map(r=>Math.round(r.rig.yaw)),Array(5).fill(k==='reverse'?90:270));
    for(const [i,cur] of poses.entries())if(i)
      eq(cur.gripWorld.map((x,j)=>Math.round(1000*(x-poses[i-1].gripWorld[j]))),[50,45,-44]);
    eq(broken[0].thing.at.map(x=>Math.round(x*1000)),[23920,0,36604]);
  }
  if(k==='low'||k==='high'){
    const high=k==='high',tick=t=>v.events.find(e=>e.t===t);
    eq([v.final.phase,v.final.t,v.final.player.hidden,v.final.result?.caughtBy??null],
      high?['night',82,'H22',null]:['caught',70.5,'H22','listener']);
    eq(tick(69.75).ear.slice(0,3),high?['hunt',7385,-1]:['hunt',7832,21]);
    if(high)eq([tick(71.25).ear[0],tick(81.25).ear[0]],['search','patrol']);
  }
  for(const [i,s] of v.shots.entries()){
    const t=r.shots[i],f=byLabel.get(s.label);
    eq([s.label,s.step,s.frames.length,s.frames[0].frame,f.cut],[t.label,t.step,1,f.frame,0]);
    eq(s.step,f.step??f.elapsed);eq(s.frames[0].rig,t.frames[0].rig);
    const [old]=await unpack(t,a.part,640),[now]=await unpack(s,b.part,640),pixels=rgb(old,now);
    if(!changed.some(([step])=>step===s.step))eq(pixels,[0,0],s.label);
    if(!control&&k==='detail'&&s.label==='outside-release')assert(pixels.every(n=>n>0));
    photos.push([s.label,s.step,pixels,sha(now)]);
  }
  a.complete();b.complete();
  return {k,control:a.visit,verified:b.visit,requests:v.requests.length,count:limits[k],
    tape:hash(tape),solid:hash(solid),grip:hash(grip),light:hash(light),events:hash(v.events),swing,changed,
    throw:loose[0]?.thrown??null,impact:broken[0]?.thing.at??null,
    result:[v.final.phase,v.final.t,v.final.player.hidden,v.final.result?.caughtBy??null],photos};
}
const [arg,...args]=process.argv.slice(2),control=arg==='controls';
assert(args.length&&args.length%3===0);
const pkg=control?load(args[1]).v.summary:JSON.parse(arg);
const reports=[];
for(let i=0;i<args.length;i+=3){
  const report=await compare(...args.slice(i,i+3),pkg,control);
  console.log('Matched release',JSON.stringify(report));reports.push(report);
}
console.log('Releases verified',reports.map(r=>r.k).join(','),hash(reports));
