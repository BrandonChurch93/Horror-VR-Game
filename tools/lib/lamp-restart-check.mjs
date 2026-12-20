// R474. The same Loading dock walk after a loss and after a clean title.
// node tools/lib/lamp-restart-check.mjs store|read|strict GAME VISITS RESULT
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {dirname,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {isDeepStrictEqual as same} from 'node:util';
import {Matrix4,Vector3} from 'three';
import {inspectBuild} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {wide} from './report-route.mjs';
import {actorOf,round} from './creature-geometry.mjs';
import {nearLoss} from './creature-camera.mjs';
import {identify,measure} from './lamp-jaw-shape.mjs';
import {readVisit} from './lamp-restart-read.mjs';
import {samples,photos,base,wake,hunt,stop,hit,cut,report,dark} from './lamp-restart-route.mjs';

const eq=assert.deepEqual,{width:w,height:h}=wide;
const vec=a=>new Vector3(...a),dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const mm=(a,b)=>round(1000*dist(a,b));
const near=(a,b)=>assert(a.length===b.length&&dist(a,b)<2e-7);
const world=m=>m.matrixWorld.toArray().slice(12,15);
const degrees=x=>round(x*180/Math.PI);
const details=({night,line,...v})=>v;
const zero=v=>same(v,[0,0]);
function setup(a,r){
  const nodes=[];a.r.root.traverse(o=>nodes.push(o));
  eq([a.ids,identify(a).bits],[r.parts.ids,r.parts.geometry]);
  eq(r.joints,[nodes.indexOf(a.r.n2),nodes.indexOf(a.r.n3)]);
  assert(a.r.maw&&a.r.n3.parent===a.r.n2&&a.r.glow.target.parent===a.r.root);
}
// Never compare an old matrixWorld from a hidden figure as if it were
// submitted. When the renderer did submit it, check the entire assembly.
function pose(a,f){
  const p=f.pose,d=f.draw;
  a.at(p.transforms);
  near([a.r.n2.rotation.z,a.r.n3.rotation.y],f.turns);
  if(!d)return null;
  eq(d.worlds.length,a.meshes.length);
  for(const [j,m] of a.meshes.entries())near(m.matrixWorld.toArray(),d.worlds[j]);
  eq(d.worlds[a.meshes.indexOf(a.piece('bulb').mesh)],d.bulb);
  eq(d.lenses[0].draws[a.meshes.indexOf(a.r.head)],p.calls);
  near(world(a.r.head),p.head);near(world(a.r.glow),f.source.lamp);
  near(world(a.r.glow.target),f.source.target);
  const {upright,...mouth}=measure(a); // upright is in body space, not skull space
  const dir=vec(f.source.target).sub(vec(f.source.lamp));
  assert(dir.length()>0);
  const inv=new Matrix4().fromArray(p.camera).invert(),projection=new Matrix4().fromArray(p.view);
  const onScreen=pos=>{
    const pt=vec(pos).applyMatrix4(inv).applyMatrix4(projection);
    return [w*(pt.x+1)/2,h*(1-pt.y)/2];
  };
  const pixel=onScreen(p.head);near(pixel,[w*p.centre[0],h*p.centre[1]]);
  return {mouth,upright,dir,pixel,lip:world(a.piece('jaw').mesh),lampPixel:onScreen(f.source.bulb)};
}
function mask(a,f){
  if(!f.visible||f.screen.black)return null;
  a.at(f.pose.transforms);
  const lens={...f.pose,viewport:[0,0,w,h]};
  let front,head,bulb;
  // The approach may be partly out of shot. Use the submitted lens,
  // not an ideal one or a bounding box around unclipped vertices.
  const {summary,surface}=nearLoss(a,lens,false,true,(actual,names)=>{
    front=actual.front;head=names.indexOf('head');bulb=names.indexOf('bulb');
    assert(head>=0&&bulb>=0&&front.length===w*h);
  });
  if(surface.front)assert(f.draw&&f.pose.calls);
  const proof={mask:sha(front),head:surface.front,bulb:front.reduce((n,i)=>n+(i===bulb),0),
    calls:f.pose.calls,rays:summary.clipped,lost:summary.lost};
  if(proof.bulb&&f.draw)eq(f.draw.lenses[0].draws[bulb],1);
  return {front,head,bulb,proof};
}
// A wall can hide the bright disk even with the bulb in the lens.
// Count actual yellow screen samples in the projected bulb, in addition
// to the geometric centre. This is not a threshold for human perception.
function amber(v,p){
  if(!v)return null;
  let x=0,y=0,n=0,x0=w,y0=h,x1=-1,y1=-1;
  for(let i=0;i<v.front.length;i++)if(v.front[i]===v.bulb){
    const j=i*3;
    if(p[j]<210||p[j+1]<155||p[j+2]>170)continue;
    const u=i%w,r=(i-u)/w;
    n++;x+=u+.5;y+=r+.5;
    x0=Math.min(x0,u);x1=Math.max(x1,u);y0=Math.min(y0,r);y1=Math.max(y1,r);
  }
  return {n,centre:n?[x/n,y/n].map(round):null,extent:n?[x0,y0,x1,y1]:null};
}
// The mask has no walls or illumination model. Independently test the
// unmodified web page pixels, including pixels outside BOTH silhouettes.
function rgb(l,r,a,b){
  eq([a.length,b.length],[w*h*3,w*h*3]);eq(!!l,!!r);
  const stats=()=>({changed:0,over9:0,peak:0,xor:0,edgeChanged:0});
  const head=stats(),bulb=stats(),outside=stats(),all=stats();
  const add=(v,d,s)=>{v.changed++;v.over9+=Number(s>9);v.peak=Math.max(d,v.peak);};
  let left=w,top=h,right=-1,bottom=-1;
  for(let j=0;j<w*h;j++){
    const i=j*3,L=l?l.front[j]:-1,R=r?r.front[j]:-1;
    const lh=L===l?.head,rh=R===r?.head,lb=L===l?.bulb,rb=R===r?.bulb;
    head.xor+=Number(lh!==rh);bulb.xor+=Number(lb!==rb);
    const x=a[i]-b[i],y=a[i+1]-b[i+1],z=a[i+2]-b[i+2];
    if(!(x||y||z))continue;
    const d=Math.max(Math.abs(x),Math.abs(y),Math.abs(z)),s=Math.abs(x+y+z);
    add(all,d,s);if(L<0&&R<0)add(outside,d,s);
    if(lh||rh)add(head,d,s);if(lb||rb)add(bulb,d,s);
    head.edgeChanged+=Number(lh!==rh);bulb.edgeChanged+=Number(lb!==rb);
    const u=j%w,v=(j-u)/w;
    left=Math.min(left,u);right=Math.max(right,u);top=Math.min(top,v);bottom=Math.max(bottom,v);
  }
  eq(a.equals(b),all.changed===0);
  return {changed:all.changed,over9:all.over9,peak:all.peak,extent:all.changed?[left,top,right,bottom]:null,
    head,bulb,outside:{changed:outside.changed,over9:outside.over9,peak:outside.peak},
    projection:l?[l.proof,r.proof]:null,amber:[amber(l,a),amber(r,b)]};
}
function jointIds(joints,x,y){
  const a=x.pose.transforms,b=y.pose.transforms;
  const changed=a.flatMap((p,i)=>same(p,b[i])?[]:[i]);
  // Do not attribute any changed translation, size or other local
  // rotation to the two components under test.
  for(const j of changed){
    assert(joints.includes(j),'unexpected joint '+j);
    eq([a[j].slice(0,3),a[j].slice(7)],[b[j].slice(0,3),b[j].slice(7)]);
  }
  return changed;
}
function seam(v,prior){
  const at=k=>v.frames.find(f=>f.offset===k).turns;
  const last=at(cut-1),black=at(cut),late=at(report-1),title=at(report),ready=at(report+2);
  eq(last,black);eq(last,late);eq(title,at(report+1));eq(title,ready);
  assert(last.every(x=>x!==0));
  const [start,loss,returning]=prior;
  eq(start[2],v.frames[0].turns);
  eq(loss[2],at(-1));eq(returning[2],late); // show('title') precedes reset
  return {start:start[2],loss:loss[2],first:at(0),impact:at(hit),last,black,late,
    beforeReset:returning[2],title,ready};
}
export async function comparison(pkg,shelf){
  const restart=await readVisit(pkg,shelf,'restart'),fresh=await readVisit(pkg,shelf,'fresh');
  const l=restart.r,r=fresh.r;
  eq([l.identity,l.joints,l.parts],[r.identity,r.joints,r.parts]);
  eq(l.history.ticks,r.history.ticks);eq(l.start.clock,r.start.clock);
  eq(l.end.trace,r.end.trace);eq(l.end.lights,r.end.lights);
  eq(details(l.end.result),details(r.end.result));
  for(const k of ['cookie','dust','wob'])assert.notEqual(l.optics[k],r.optics[k]);
  const a=actorOf((await pkg.site.load('src/creatures/standins.js')).buildCreatures,1);
  setup(a,l);
  const prior=seam(l.prior,l.history.seams.slice(1,4)),second=seam(l,l.history.seams.slice(-3)),
    clean=seam(r,r.history.seams.slice(-3));
  eq(prior.start,[0,0]);eq(prior.loss,[0,0]);eq(prior.ready,l.start.turns);
  eq(clean.start,[0,0]);eq(clean.loss,[0,0]);
  // No title report comparison across different night numbers. The report
  // is verified against each session by readVisit; compare the visible HUD.
  const control=f=>[f.clock,f.phase,f.body,f.t,f.visible,f.env,f.game,f.caught,f.screen.hidden,
    f.screen.title,f.screen.black,f.screen.starts,f.screen.dot,f.screen.closing];
  const lens=p=>[p.camera,p.view,p.eye,p.near,p.beam,p.spill,p.shown];
  const rows=[];
  for(const [i,k] of samples.entries()){
    const x=l.frames[i],y=r.frames[i];
    eq([x.k,y.k],[base+k,base+k]);
    eq(control(x),control(y),'view conditions at '+k);
    if(!x.pose){eq(y.pose,null);continue;}
    eq(lens(x.pose),lens(y.pose),'lens at '+k);
    const joints=jointIds(l.joints,x,y),m=pose(a,x),n=pose(a,y);
    if(k<stop){eq(x.turns,second.start);eq(y.turns,clean.start);}
    const row={k,t:x.t,phase:x.phase,torch:x.pose.beam,visible:x.visible,turns:[x.turns,y.turns],
      calls:[x.pose.calls,y.pose.calls],facts:x.game.facts,state:digest(control(x)),lens:digest(lens(x.pose)),
      pose:[digest(x.pose.transforms),digest(y.pose.transforms)],joints};
    if(m&&n){
      eq(x.source.target,y.source.target);
      eq(m.mouth,n.mouth,'jaw in skull space at '+k);
      row.motion={headMM:mm(x.pose.head,y.pose.head),jawMM:mm(m.lip,n.lip),bulbMM:mm(x.source.bulb,y.source.bulb),
        bulb:[x.source.bulb,y.source.bulb],target:x.source.target,candela:x.draw.glow,
        axisDeg:degrees(m.dir.angleTo(n.dir)),centre:[m.pixel.map(round),n.pixel.map(round)],
        screenPx:round(dist(m.pixel,n.pixel)),lampPx:round(dist(m.lampPixel,n.lampPixel)),
        lampCentre:[m.lampPixel.map(round),n.lampPixel.map(round)],mouth:digest(m.mouth),tilt:m.mouth.tilt,
        opening:m.mouth.opening,upright:[m.upright,n.upright]};
    }
    if(photos.includes(k)){
      const id='step'+k;
      row.rgb=rgb(mask(a,x),mask(a,y),restart.images[id],fresh.images[id]);
      if(!row.torch)eq([x.env.on,y.env.on],[0,0]);
      if(x.screen.black)eq(row.rgb.changed,0);
    }
    rows.push(row);
  }
  const at=k=>rows.find(t=>t.k===k);
  const asleep=rows.filter(t=>t.k<wake),patrol=rows.filter(t=>t.k>=wake&&t.k<hunt),
    chase=rows.filter(t=>t.k>=hunt&&t.k<stop),caught=rows.filter(t=>t.k>=stop);
  const unlit=rows.filter(t=>t.rgb&&!t.torch);
  eq(unlit.map(t=>t.k),photos.filter(dark));
  eq(rows.filter(t=>t.rgb).map(t=>t.k),photos);
  assert(!at(wake-1).visible&&at(wake).visible&&at(wake).motion&&at(hunt).motion);
  const still=rows=>rows.every(t=>!t.joints.length&&t.calls[0]===t.calls[1]);
  const checks={title:[prior,second,clean].every(v=>zero(v.title)),press:zero(second.start),
    dormant:still(asleep),patrol:still(patrol),chase:still(chase),catch:still(caught),
    beforeWake:at(wake-1).rgb.changed===0,
    unlitPatrol:unlit.filter(t=>t.k>=wake&&t.k<hunt).every(t=>!t.rgb.changed),
    unlitChase:unlit.filter(t=>t.k>=hunt).every(t=>!t.rgb.changed)};
  const counts=Object.fromEntries(Object.entries({asleep,patrol,chase,caught}).map(([k,v])=>
    [k,{samples:v.length,different:v.filter(t=>t.joints.length).length,pairedDraws:v.filter(t=>t.motion).length}]));
  const result={identity:l.identity,commands:l.commands,grid:digest(l.history.ticks),parts:digest(l.parts),
    records:[restart.record,fresh.record],reports:[...l.history.nights,r.end.result].map(v=>v.line),
    joints:l.joints,prior,second,clean,counts,checks,rows};
  return {result,restart,fresh};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [mode,dir,shelf,file,...extra]=process.argv.slice(2);
  eq(extra,[]);assert(['store','read','strict'].includes(mode));
  for(const p of [dir,shelf,file])eq(dirname(resolve(p)),resolve('out/work'));
  const pkg=inspectBuild(dir),{result}=await comparison(pkg,shelf);pkg.site.clean();
  const bytes=Buffer.from(JSON.stringify(result,null,2)+'\n');
  if(mode==='store')write(file,bytes,{flag:'wx',flush:true});
  assert(read(file).equals(bytes));
  for(const v of result.records)console.log('Visit',v.archive,v.steps,v.batches,v.pictures,v.requests);
  for(const k of ['prior','second','clean','counts'])console.log(k,JSON.stringify(result[k]));
  for(const v of result.rows)if(v.rgb){
    const m=v.motion,b=v.rgb;
    console.log('Step',v.k,v.t,v.torch,'mm',m?.headMM,m?.bulbMM,'px',m?.screenPx,
      'RGB',b.changed,'head',b.head.changed,'bulb',b.bulb.changed,'outside',b.outside.changed);
  }
  console.log('LAMP REPLAY',sha(bytes),bytes.length,'bytes');
  console.log('LAMP CONDITIONS',JSON.stringify(result.checks));
  if(mode==='strict')assert(Object.values(result.checks).every(Boolean),'Lamplighter restart differs from clean night');
}
