// Decode the GPU-facing transforms, separately from the recorded target.
// The rig is still while the controller moves. Project into each eye's
// own viewport, never the flat game camera. No assertion of finger contact.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {Matrix4,Vector3} from 'three';
import {outage,pins} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {gl} from './xr-edge-pair.mjs';
import {eye} from './xr-shelter-screen.mjs';
import {loadNight,near,distance,wrap} from './xr-shelter-stick.mjs';
import {planHinge,sequence,path} from './hinge-path.mjs';

const eq=assert.deepEqual,mm=x=>+(1000*x).toFixed(5);
const same=(a,b,t=1e-7)=>{eq(a.length,b.length);near(distance(a,b),0,t);};
const point=(p,v,d)=>p.map((x,i)=>x+v[i]*d);
const one=(a,f)=>{const m=a.filter(f);eq(m.length,1);return m[0];};
const hit=(a,label)=>one(a,x=>x.label===label);
const matrix=a=>{eq(a.length,16);assert(a.every(Number.isFinite));return new Matrix4().fromArray(a);};
const world=(m,x=0)=>new Vector3(x,0,0).applyMatrix4(m).toArray();
const size=m=>new Vector3().setFromMatrixScale(m).toArray();
const toWorld=q=>{
  const {x,y,z,yaw}=q.rig,t=yaw*Math.PI/180,c=Math.cos(t),s=Math.sin(t),[u,v,w]=q.raw;
  return [x+u*c+w*s,y+v,z+w*c-u*s];
};
function project(d,at){
  const p=new Vector3(...at).applyMatrix4(matrix(d.view));assert(p.z<0);
  p.applyMatrix4(matrix(d.projection));
  assert(Math.max(...p.toArray().map(Math.abs))<1,'centre outside lens '+d.name+' '+d.step);
  return [(1+p.x)*eye/2,(1-p.y)*eye/2];
}
function stereo(r,v,e,W,corrected){
  const b=v.edge,inner=b.mode==='out',{draws,serial}=r;
  eq([serial>0,r.edge,v.drawn,draws.length],[true,b,b,inner?2:4]);
  const {arc,line,side}=path(e,W),centre=inner?point(b.rest,b.way,b.d):arc(b.d);
  const target=!inner&&!corrected?line(b.d):centre;
  same(b.handle,target);
  const eyes=[],seen=[];
  for(const i of [0,1]){
    const emitted=name=>one(draws,m=>m.name===name&&m.eye===i&&m.step===v.step);
    const bar=emitted(inner?'way edge inside':'way edge'),pose=matrix(bar.matrix),at=world(pose);
    eq(bar.viewport,[i*eye,0,eye,eye]);same(at,centre);
    same(size(pose),[W.bar.thick,W.bar.long,W.bar.thick]);
    if(!inner){
      const leaf=emitted('way panel'),m=matrix(leaf.matrix);
      eq([bar.viewport,bar.view,bar.projection],[leaf.viewport,leaf.view,leaf.projection]);
      same(size(m),[2*W.aside,W.leaf.tall,W.leaf.thick]);
      same(world(m,-.5),point(e.rest,side,-2*W.aside));
      same(world(m,.5),at);same(project(leaf,world(m,.5)),project(bar,at));
    }
    const a=project(bar,at),p=project(bar,b.handle),px=distance(a,p);
    if(corrected||inner)near(px,0,1e-6);
    const color=b.spent?0x58c070:b.held||v.near?0xe6a23c:0x8a8f96;
    eq(bar.color,color);
    const from=world(matrix(bar.view).invert());
    eyes.push({centre:a,target:p,px:+px.toFixed(5),from});
    seen.push(at);
  }
  same(seen[0],seen[1]);assert(distance(eyes[0].from,eyes[1].from)>0);
  return {gap:mm(distance(seen[0],b.handle)),d:mm(b.d),held:b.held,at:seen[0],eyes};
}

function verify(s,lab,a,r){
  const {test,commands,shots,watch,query}=a,release=pins(lab.identity.game),next=release!==outage;
  const W=lab.api.XR.way,{trace,start,finish}=s;
  eq([s.plan,s.identity,s.served,s.key,s.eye,s.test,s.query,s.iwer,s.margin,s.bad,s.errors],
    [digest(a),lab.identity,release.js,a.key,eye,test,query,sha(read('node_modules/iwer/build/iwer.min.js')),0,[],[]]);
  eq([start.game.steps,start.first.player.room,start.first.seed,start.eyes,start.source,start.hand],
    [0,'office',test.seed,2,'VR sticks and hands',query.xrlight]);
  eq(start.first.hides.shut,lab.flat.nights.find(q=>q.seed===test.seed).shut);
  const origin=lab.m.data.map.start;
  same([start.game.x,start.game.z],[origin.x,origin.y]);
  eq(s.requests.filter(q=>q.dest==='document').map(q=>q.key),['index.html']);
  eq(s.requests.filter(q=>q.key===release.asset).map(q=>q.hash),[release.js]);
  for(const q of s.requests){
    const f=lab.m.pkg.files.get(q.key);assert(f);
    eq([q.method,q.rejected,q.status,q.hash,q.n,q.type],['GET',null,200,f.hash,f.b.length,f.type]);
  }
  eq(trace.length,commands.length);
  const m=lab.m;
  const measures={},capture=[];
  let serial=0;
  for(const [i,k] of commands.entries()){
    const q=trace[i],label=k.label;
    eq([q.label,q.step,q.phase,q.pace,q.grab,q.trigger,q.pulses,q.torch,q.rest,q.gloves,q.room],
      [label,k.step,k.phase,k.pace,k.grab,false,k.pulses,k.lit,0,'on','office']);
    eq(q.t,Math.floor((q.step-1)/m.period)*m.data.rules.dt);
    eq([q.code,q.entering,q.exiting],[k.hidden===-1?null:test.code,k.phase==='entering',k.phase==='exiting']);
    same(q.raw,k.raw,1e-5);same(q.raw.map((x,j)=>x-q.pad[j]),s.offset,1e-5);
    same([q.x,q.z],[k.x,k.z],1e-5);near(wrap(q.look*Math.PI/180-k.look),0,1e-5);
    if(q.entering||q.exiting)eq(q.cut,1);
    if(!watch.includes(label)){eq(q.render,undefined);continue;}
    const e=q.edge;
    eq([e.held,e.kind,e.code,e.open,e.need,e.spent],[k.held,'shut',test.code,true,e.mode==='in'?.2:.15,q.use]);
    near(e.d,k.d,1e-6);same(toWorld(q),q.world,1e-5);
    const base=e.mode==='in'?r.offer.edge:r.push;
    same(e.rest,base.rest);same(e.way,base.way??base.direction);
    const v=measures[label]=stereo(q.render,q,r.offer.edge,W,next);
    assert(q.render.serial>serial);serial=q.render.serial;
    if(shots.includes(label)){
      const f=hit(s.views,label);assert(f.frame>serial);eq(f.frame,f.render.serial);
      eq(stereo(f.render,q,r.offer.edge,W,next),v);
      serial=f.frame;
    }
  }
  eq(trace.filter(q=>q.use).map(q=>[q.label,q.step,q.last.step,q.last.code,q.last.mode]),
    r.stats.uses.map((u,i)=>[u.label,u.step,u.step-1,test.code,i?'out':'in']));
  eq([finish.room,finish.hidden,finish.gettingIn,finish.gettingOut,finish.flashlight,finish.holding],
    ['office',null,false,false,false,null]);
  const offer=hit(trace,'offer'),hidden=hit(trace,'in-settle'),outside=hit(trace,'out-settle');
  eq([offer.focus.kind,offer.edge.code,offer.edge.open,hidden.shell,hidden.code,hidden.cut,hidden.torch,
    outside.phase,outside.shell,outside.cut],['hide',test.code,true,true,test.code,0,false,'free',false,0]);
  assert(offer.prompt.includes('hide in here')&&hidden.prompt.includes('get out'));
  const fall=hit(trace,'fall'),recatch=hit(trace,'recatch'),back=hit(trace,'draw-back');
  eq([fall.edge.held,recatch.near,recatch.edge.held,back.edge.held],[false,next,next,next]);
  const atContact=distance(recatch.world,measures.fall.at);
  near(atContact,.12,.000001);
  const prior=distance(recatch.world,fall.edge.handle);
  eq(prior<=W.grip,next);near(back.edge.d,next?.08:.165,.000001);
  eq([measures['pull-199'].held,measures['in-cross'].d,measures['out-cross'].d],[true,200,150]);
  eq(s.views.map(v=>v.label),shots);
  for(const v of s.views){
    const q=hit(trace,v.label);
    eq([v.step,v.rig,v.prompt],[q.step,q.rig,q.prompt]);
    assert(v.unlike>0&&v.gl.every(x=>x.mean>0));
    if(watch.includes(v.label))assert(v.render);else eq(v.render,undefined);
    capture.push([v.label,v.step,v.stored,v.rgb]);
  }
  const positions=Object.values(measures);
  const poses=trace.map(({label,step,x,z,look,raw,pad,world,grab,trigger,pulses,phase,use,torch,rig,cut})=>
    ({label,step,x,z,look,raw,pad,world,grab,trigger,pulses,phase,use,torch,rig,cut}));
  return {game:release.game,hand:test.hand,commands:trace.length,inputs:r.raw,actual:digest(poses),
    steps:r.stats.steps,phases:r.stats.phases.map(q=>[q.step,q.phase]),requests:s.requests.length,
    signals:r.stats.uses.map(u=>u.step),positions:positions.length,eyes:2*positions.length,
    actualReach:mm(atContact),logicalReach:mm(prior),caught:recatch.edge.held,
    short:mm(hit(trace,'pull-199').edge.d),exitShort:mm(hit(trace,'out-short-by-mm').edge.d),
    back:mm(back.edge.d),peak:Math.max(...positions.map(q=>q.gap)),
    across:measures['in-cross'].eyes.map(v=>v.px),measures,capture};
}

function controls(s,lab,a,r){
  const edits={
    controller:t=>hit(t.trace,'recatch').raw[1]+=.01,
    regrip:t=>hit(t.trace,'recatch').edge.held=!r.caught,
    eye:t=>hit(t.trace,'in-cross').render.draws.pop(),
    pivot:t=>hit(t.trace,'fall').render.draws.find(d=>d.name==='way panel').matrix[12]+=.003,
    bar:t=>hit(t.trace,'reverse').render.draws.find(d=>d.name==='way edge').matrix[12]+=.003,
    contact:t=>hit(t.trace,'in-cross').edge.handle[0]+=.005,
    recorded:t=>hit(t.views,'draw-back').render.draws[0].matrix[14]+=.003,
    eyeMask:t=>hit(t.trace,'recatch').render.draws[0].eye=9,
    timing:t=>hit(t.trace,'in-cross').step++,
    exit:t=>hit(t.trace,'out-cross').use=false,
    package:t=>t.requests[0].hash='0'.repeat(64),
    origin:t=>t.start.game.x+=1,
  };
  for(const [name,fn] of Object.entries(edits)){
    const copy=structuredClone(s);fn(copy);
    assert.throws(()=>verify(copy,lab,a,r),assert.AssertionError,name);
  }
  return Object.keys(edits);
}

export async function readVisit(lab,base,hand,negative=false){
  const plan=planHinge(lab,hand),source=sequence(lab,plan.test),folder=join(base,plan.key);
  const bytes=read(join(folder,'visit.json')),s=JSON.parse(bytes),report=verify(s,lab,plan,source);
  eq(readdirSync(folder).sort(),['visit.json',...plan.shots.map(l=>l+'.png')].sort());
  for(const f of s.views){
    const b=read(join(folder,f.label+'.png'));eq(sha(b),f.stored);
    const image=sharp(b,{limitInputPixels:2*eye*eye,failOn:'warning'}),m=await image.metadata();
    eq([m.format,m.width,m.height,m.channels],['png',eye*2,eye,3]);
    const rgb=await image.raw().toBuffer();eq(sha(rgb),f.rgb);
    eq([gl(rgb,eye,0),gl(rgb,eye,1)],f.gl);
    let delta=0;
    for(let y=0;y<eye;y++)for(let i=0;i<3*eye;i++){
      const k=y*eye*6+i;delta+=Math.abs(rgb[k]-rgb[k+3*eye]);
    }
    // index.js takes the mean per pixel, then per channel. Combining
    // those divisions can round to the neighbouring double. Match the
    // actual readback order so all decoded bytes and the mean stay exact.
    eq(delta/(eye*eye)/3,f.unlike);
  }
  return {...report,log:sha(bytes),controls:negative?controls(s,lab,plan,source):[]};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,id,walk,folder,hand,mode,file,...opts]=process.argv.slice(2);
  assert(file&&['--read','--save'].includes(mode)&&opts.length<=1&&(!opts.length||opts[0]==='--strict'));
  const lab=await loadNight(dir,walk,pins(id));
  try{
    const result=await readVisit(lab,folder,hand,true);
    if(mode==='--save')write(file,JSON.stringify(result)+'\n',{flag:'wx'});
    eq(digest(result),digest(JSON.parse(read(file))));
    const {measures,capture,controls,...data}=result;
    console.log('MEASURED',JSON.stringify(data),'frames',capture.length,'controls',controls.length,sha(read(file)));
    if(opts.length&&(!result.caught||result.peak>0)){
      console.error('R462: missed the moving bar in the compiled game.');process.exitCode=2;
    }
  }finally{await lab.close();}
}
