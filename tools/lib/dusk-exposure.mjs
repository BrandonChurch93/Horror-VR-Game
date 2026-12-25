// R682. Compare the Statue with and without its skin in the recorded
// stereo views, not an isolated head render. A figure can change the
// picture even when almost all its head is above the player's view.
// node tools/lib/dusk-exposure.mjs  (retained R676/680 evidence)
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';
import {PerspectiveCamera,Raycaster,Vector2} from 'three';
import {open} from './casket-run.mjs';
import {current,recorded,match} from './keyway-id.mjs';
import {projection} from './tree-xr-bay-poses.mjs';
import {nearLoss} from './creature-camera.mjs';
import {score} from './van-xr-pixels.mjs';
import {hash,sha} from './listener-walk.mjs';
import {impact,pre,sampled,replay,sweep,edges,stride,lensAt,size as n} from './dusk-replay.mjs';

const eq=assert.deepStrictEqual,w='out/work/',r2=x=>+x.toFixed(2)||0;
const close=(x,y,e=1e-8)=>{
  eq(x.length,y.length);
  const err=Math.max(...x.map((value,i)=>Math.abs(value-y[i])));
  assert(err<e,'pose differs by '+err+'; '+x+' vs '+y);
  return err;
};
export const ages=[...pre.map(k=>k-impact),...sampled];
export const visit='97be64a5f9a7f45032bed11e16dba463ac1fa5b84d5b7f11085122929eab40ba';
export const store='1976df75835da260f5b3861f00a27c0581b487a0786b2744cb9a7a8e810ab5b5';
const modes=['live','held','pursuer','again'];
export function archive(){
  const git=(...args)=>execFileSync('git',args,{encoding:'utf8'}).trim();
  eq(git('rev-parse',current.game+'^{tree}'),current.tree);
  eq(git('diff','--name-only',current.game,'--','src','public','config','data','index.html','vite.config.js'),'');
  eq(JSON.parse(read(w+'trial528.package')),current);
  eq([match.played,match.proposed],[recorded.manifest,current.manifest]);
  const raw=gunzipSync(read(w+'clearance527-dash/observed.json.gz'));
  eq(sha(raw),visit);
  const v=JSON.parse(raw),lib=open('fresh',store),prior=lib.visits.dash;
  eq([v.summary,v.script,v.device,v.eye,v.query,v.card,v.mode,v.log.length,v.shots.length],
     [recorded,recorded.js,'Meta Quest 3',n,{mode:'live',tier:'quest',seed:12,sound:0,xrlight:'right'},prior.card,'dash',1261,20]);
  assert(v.card.includes('SwiftShader'));
  eq([v.stop,v.errors,v.failed,v.blocked],[null,[],[],[]]);
  eq([v.program,v.commands,v.version,hash(v.beats),hash(v.nextBeats)],
     [prior.program,prior.commands,prior.version,hash(prior.beats),hash(prior.nextBeats)]);
  const result=v.interruption.result;
  eq([result.reason,result.caughtBy,result.jobsFixed,result.hides,result.endT,result.faultsAtEnd],
     ['caught','statue',3,3,606.75,[]]);
  // Metadata was recorded on B; RGB was stored once, on identical bytes.
  // Never accept a layer because the player positions happen to agree.
  async function get(i){
    const s=v.shots[i],old=prior.shots[i],r=v.log[s.index];
    eq([old.step,old.age,old.index,old.head],[s.step,s.age,s.index,s.head]);
    eq([s.clock,s.draw.mode,s.draw.eyes.length,r.views,r.count,r.game.steps],
       [r.clock,'moving',2,2,s.frames[0].frame,s.step]);
    eq(s.frames.map(f=>f.mode),i<ages.length?modes:['live']);
    const b=await lib.layers('dash',old);
    for(const [j,f] of s.frames.entries()){
      const base=old.frames[j];
      eq([f.mode,f.rgb,f.copy,b[f.mode].length,sha(b[f.mode])],[base.mode,base.rgb,base.copy,6*n*n,f.rgb]);
    }
    if(i<ages.length)assert(b.live.equals(b.held)&&b.live.equals(b.again));
    return {s,r,b};
  }
  return {v,get};
}

// The archive uses a continuous ellipsoid. Independently find all of
// its ray runs, then a frontmost-part mask for the actual triangle skin.
// 'front' is within the Statue alone. The omission comparison includes
// the room and hands, so a covered or identical pixel need not change.
export function coverage(a,e){
  const lens={camera:e.view,view:e.proj,near:.05,viewport:e.vp};
  let front,cover,names;
  const check=nearLoss(a,lens,true,true,(d,labels)=>{({front,cover}=d);names=labels;});
  const id=names.indexOf('head');assert(id>=0&&id<16&&names.length<=16);
  const blocked={};
  for(let j=0;j<front.length;j++){
    if(!(cover[j]&(1<<id))||front[j]===id)continue;
    const name=names[front[j]];assert(name);
    blocked[name]=(blocked[name]??0)+1;
  }
  const {projected,front:seen}=check.surface;
  eq(Object.values(blocked).reduce((s,x)=>s+x,seen),projected);
  return {front,cover,names,id,check,blocked,edge:edges(a,e)};
}

// For the disputed last step, check every head ray, not just the
// standard sparse grid. Use the actual skinned mesh and camera. Include
// the extra strip the smooth outline claims around the polygonal chin.
function inspect(a,c,mask,{id,front,cover,names}){
  const ray=new Raycaster(),pos=new Vector2(),count={tested:0,head:0,exposed:0,first:{}};
  const inv=c.matrixWorld.clone().invert();
  const m=c.projectionMatrix.elements,near=m[14]/(m[10]-1),far=m[14]/(m[10]+1);
  for(let j=0;j<mask.length;j++){
    if(!mask[j]&&!(cover[j]&(1<<id)))continue;
    const x=j%n,y=(j-x)/n;
    ray.setFromCamera(pos.set(2*(x+.5)/n-1,1-2*(y+.5)/n),c);
    const hits=ray.intersectObjects(a.meshes,false).filter(h=>{
      const d=-h.point.applyMatrix4(inv).z;return d>=near&&d<=far;
    }).map(h=>a.meshIds.get(h.object)[h.face.a]);
    eq(hits.reduce((v,h)=>v|(1<<h),0),cover[j]);
    eq(hits[0]??-1,front[j]);
    const name=names[hits[0]]??'gap';
    count.tested++;count.head+=+hits.includes(id);count.exposed+=+(hits[0]===id);
    count.first[name]=(count.first[name]??0)+1;
  }
  return count;
}
export function skin(a,e,runs){
  const c=new PerspectiveCamera();
  c.matrixWorld.fromArray(e.view);c.projectionMatrix.fromArray(e.proj);
  c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
  const smooth=projection(a.r,c);
  eq(hash(smooth),hash(runs),'recorded head rays');
  const mask=Buffer.alloc(n*n);
  for(const [start,len] of smooth)mask.fill(1,start,start+len);
  const d=coverage(a,e);
  return {...d,mask,inspect:()=>inspect(a,c,mask,d)};
}
function quantiles(values){
  if(!values.length)return null;
  values.sort((x,y)=>x-y);
  return [.05,.5,.95].map(q=>r2(values[Math.floor((values.length-1)*q)]));
}
// Record *pairs* of lumas on the identical changed pixels. Also report
// the paired absolute delta; it is not a difference of two medians.
function compare(b,eye,inside){
  const shown=[],empty=[],delta=[],bounds=[n,n,-1,-1],edge=[0,0,0,0];
  const a=b.live,h=b.pursuer;
  let area=0,strong=0;
  for(let j=0;j<n*n;j++){
    if(!inside(j))continue;
    const x=j%n,y=(j-x)/n,k=3*((2*y+eye)*n+x);
    area++;
    if(x===0)edge[0]++;if(!y)edge[1]++;if(x===n-1)edge[2]++;if(y===n-1)edge[3]++;
    bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.min(bounds[1],y);
    bounds[2]=Math.max(bounds[2],x);bounds[3]=Math.max(bounds[3],y);
    const red=a[k]-h[k],green=a[k+1]-h[k+1],blue=a[k+2]-h[k+2];
    if(!red&&!green&&!blue)continue;
    if(Math.abs(red+green+blue)>9)strong++;
    const luma=p=>.2126*p[k]+.7152*p[k+1]+.0722*p[k+2];
    const u=luma(a),v=luma(h);
    shown.push(u);empty.push(v);delta.push(Math.abs(u-v));
  }
  return {area,box:area?bounds:null,edge,changed:delta.length,strong,
    luma:quantiles(shown),without:quantiles(empty),delta:quantiles(delta)};
}
function measure(a,s,b,e,i,base){
  eq(e.vp,[n*i,0,n,n]);
  const {front,mask,id,check,edge,blocked,inspect}=skin(a,e,s.head[i]);
  const smooth=compare(b,i,j=>mask[j]),head=compare(b,i,j=>front[j]===id);
  eq([smooth.area,smooth.changed,smooth.strong,head.area],
     [base.projected,base.inside,base.headStrong,check.surface.front]);
  const hidden=check.surface.projected-head.area;
  let overlap=0;
  for(let j=0;j<mask.length;j++)if(mask[j]&&front[j]===id)overlap++;
  assert(0<=overlap&&overlap<=Math.min(head.area,smooth.area));
  const direct=s.step===impact-1?inspect():undefined;
  if(direct)eq([direct.head,direct.exposed],[check.surface.projected,head.area]);
  return {eye:i,edge,lost:check.summary.lost,occludedBySelf:hidden,blocked,direct,overlap,
    checked:check.summary.clipped,mask:sha(front),smooth,head,
    figure:{changed:base.changed,strong:base.strong,grid:base.grid}};
}

// A body step is not a recorded display frame. At the endpoints use the
// submitted eyes themselves. Elsewhere only the deterministic geometry
// is available, with the last controller pose and last-step interpolation.
export function approach({a,saved,height},lenses=new Map()){
  return stride.map(step=>{
    const k=step-impact,q=saved.get(k),[x,z]=q.centre;
    eq([q.pace,q.mode,q.lit,q.beam,q.folded],['run','chase',false,false,false]);
    a.at(q.pose);
    const eyes=[0,1].map(i=>{
      const model=lensAt([x,height,z],...q.aim,i),actual=lenses.get(k)?.[i];
      if(actual){
        close(actual.view,model.view,1e-6);close(actual.proj,model.proj,1e-6);
        eq(actual.vp,model.vp);
      }
      const {edge,blocked,check}=coverage(a,actual??model);
      eq(check.summary.lost,0);
      return {...check.surface,blocked,edge};
    });
    return {k,step,recorded:lenses.has(k),eyes};
  });
}

export async function measureAll(tell){
  const {v,get}=archive(),m=await replay(),{a,saved,trace}=m;
  eq([trace.commands,trace.program],[v.commands,v.program]);
  const rows=[],lenses=new Map(),earlier=new Map(),errors=[];
  for(const [i,k] of ages.entries()){
    const {s,r,b}=await get(i),q=saved.get(k);
    eq([r.night,s.step,s.age,r.phase,r.player.room,r.player.hidden,r.game.phase,r.game.tablet,r.game.torch,r.veil.dark],
       [1,q.step,k>0?k:undefined,k<0?'night':'caught','antiq',null,'free',false,false,0]);
    eq([s.actor,r.figures[0].name,r.figures[0].at,r.figures[0].shown,r.torch.on],
       [0,'statue',q.actor,true,q.beam]);
    eq(r.alerts.map(x=>x.fixedAt),[116.75,343.5,602.25]);
    if(k<0){
      eq([r.catch,r.caught,r.game.pace],[null,null,q.pace]);
      close([r.head.x,r.head.z],q.centre);
      if(stride.includes(s.step))earlier.set(k,s.draw.eyes);
    }else{
      const c=r.catch,g=r.caught;
      eq([c.steps,c.who,c.shown,g.black,g.beam,g.since,g.k,g.from,g.who],
         [k,0,true,false,q.beam,q.seconds,q.u,trace.turnFrom,'statue']);
      close([r.head.x,r.head.y,r.head.z],q.centre);
      const f=r.fit.body;
      close([f.hx,f.eye,f.hz],saved.get(1).centre);
      errors.push(close(c.head,q.head),close([c.aim.yaw,c.aim.pitch],q.aim));
      eq(c.head,c.aim.head);
      lenses.set(k,s.draw.eyes);
    }
    a.at(q.pose);
    const measured=score(b.live,b.pursuer,b.again,n,s.head);
    const eyes=s.draw.eyes.map((e,j)=>measure(a,s,b,e,j,measured[j]));
    const row={k,frame:r.count,step:s.step,clock:r.clock,beam:r.torch.on,head:q.head.map(r2),
      live:sha(b.live),removed:sha(b.pursuer),eyes};
    rows.push(row);tell?.(row);
  }
  const run=approach(m,earlier);
  eq([...earlier.keys()],[-12,-1]);
  for(const {k,eyes,recorded} of run)if(recorded){
    const fromImage=rows.find(x=>x.k===k).eyes;
    for(const [i,{front,projected,blocked,edge}] of eyes.entries()){
      const t=fromImage[i];
      eq([front,projected,blocked,edge],[t.head.area,t.head.area+t.occludedBySelf,t.blocked,t.edge]);
    }
  }
  // Check the fixed-view extrapolation on EVERY recorded catch view.
  // The first one is from the previous stride. The rest share a lens.
  for(const k of sampled.slice(1))eq(lenses.get(k),lenses.get(1));
  const dense=sweep(m,kLens),approx=sweep(m);
  function kLens(k,i){return lenses.get(k?1:0)[i];}
  eq(dense.periods,approx.periods);
  const residual=[];
  for(const row of dense.rows)for(const [j,z] of row.eyes.entries()){
    const y=approx.rows[row.k].eyes[j];
    residual.push(close([...z.margins,z.near],[...y.margins,y.near],.0001));
    if(lenses.has(row.k))eq(z,rows[ages.indexOf(row.k)].eyes[j].edge);
  }
  const control=[];
  for(const [j,[age,phase,night,step]] of [
    [85,'caught',1,impact],[145,'caught',1,impact],[179,'caught',1,impact],
    [180,'title',1,impact],[240,'title',1,impact],[240,'night',2,0],[255,'night',2,15]].entries()){
    const {s,r,b}=await get(j+ages.length);
    eq([s.age,r.phase,r.night,s.step],[age,phase,night,step]);
    const black=b.live.every(x=>x===0);
    eq(black,r.veil.dark===1);
    if(phase==='caught')eq([r.caught.black,r.catch.shown,black],[true,true,true]);
    control.push({age,phase,night,step,black,live:sha(b.live)});
  }
  return {visit,store,recorded,current,match,renderer:v.card,trace,
    poseError:Math.max(...errors),modelError:Math.max(...residual),
    sweep:{periods:dense.periods,near:dense.near,hash:hash(dense.rows)},run,rows,control};
}
// These are observations of the installed stand-in, NOT pass thresholds
// for the replacement. Preserve the failure even if a coarse test passes.
export function verify(out){
  const {rows,run,sweep,control}=out;
  eq(rows.map(r=>r.k),ages);eq(run.map(r=>r.step),stride);
  const row=k=>rows[ages.indexOf(k)];
  eq(row(-87).live,row(-87).removed);
  for(const {k,eyes} of rows){
    eq(eyes.length,2);
    for(const e of eyes){
      eq(e.lost,0);eq(e.figure.grid.clears,k!==-87);
      if(k>=0)assert(!e.edge.whole&&e.edge.margins[1]<0&&e.head.changed>0);
    }
  }
  for(const e of row(-12).eyes)eq([e.edge.whole,e.head.area,e.head.changed],[true,1824,1824]);
  for(const [i,e] of row(-1).eyes.entries()){
    const outline=[208,205][i];
    eq([e.smooth.area,e.smooth.changed,e.head.area,e.head.changed],[outline,outline,0,0]);
    eq(e.direct,{tested:outline,head:191,exposed:0,first:{body:outline}});
    eq(e.blocked,{body:191});
    eq(e.figure.changed,[61991,60394][i]);assert(e.figure.grid.meanDifference>0);
  }
  for(const {k,eyes} of run)for(const e of eyes){
    eq(e.edge.whole,k<=-6);eq(e.front===0,k===-1);
    eq(Object.keys(e.blocked),k<=-4?[]:['body']);
  }
  eq(row(0).eyes.map(e=>e.head.changed),[860,833]);
  eq(row(1).eyes.map(e=>e.head.changed),[368,342]);
  eq(row(22).eyes.map(({head:h})=>[h.changed,h.luma[1],h.without[1],h.delta[1]]),
    [[12339,13.73,10.59,3.14],[12349,13.73,10.38,3.14]]);
  eq(row(42).eyes.map(e=>e.head.changed),[207325,208133]);
  eq(row(72).live,row(84).live);
  eq(sweep.periods,[{first:0,last:44,id:'T/T',lit:22},{first:45,last:84,id:'TR/LT',lit:35}]);
  eq(sweep.near,.020761);
  eq(control.map(r=>r.black),[true,true,true,false,false,true,false]);
  eq(hash(out),'38bfd9ff24d3af4ffeb90fb608f6c75139d7ff685f077227707bcd37bc5ee28a');
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const out=await measureAll(row=>console.log('View',JSON.stringify(row)));
  verify(out);
  const {rows,...summary}=out;
  console.log('Evidence',JSON.stringify(summary));
  console.log('Head check',hash(out));
}
