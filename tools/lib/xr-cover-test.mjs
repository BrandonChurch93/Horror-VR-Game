// No browser, no new game. The optional inputs are the earlier failed
// part, its four control photographs and the recorded logic comparison.
// node tools/lib/xr-cover-test.mjs [--archives]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Euler,Quaternion,PerspectiveCamera,Vector3} from 'three';
import {site,size,world,lens,board,column,meets,field,BAR,PANE,OUTER,BOARD} from './xr-cover-field.mjs';
import {older,control,meter,cover} from './xr-cover-read.mjs';
import {actionRecord,delta} from './xr-cover-plates.mjs';
import {schedule,names} from './van-xr-route.mjs';
import {angles,held,lookOnly,gaze,limits,lateral,room,shell,sideWindow,roomForRim,leanedStrip} from './van-xr-gaze.mjs';
import {hash} from './listener-walk.mjs';

const args=process.argv.slice(2),archives=args[0]==='--archives';
const eq=assert.deepEqual,close=(v,x,eps=1e-8)=>assert(Number.isFinite(v)&&Math.abs(v-x)<eps,v+' vs '+x);
eq(args,archives?['--archives']:[]);
const deg=a=>a*180/Math.PI,rad=d=>d*Math.PI/180,bad=[];
function refuse(label,fn) {
  assert.throws(fn,{name:'AssertionError'},label);
  bad.push(label);
}
const v=site('H2'),s=site('H5');
eq([s.orient,v.orient,s.yaw,v.yaw],['upright','across',0,-90]);
for(const h of [v,s]){
  eq(world(h,[0,0,0]),h.place);
  const sample=world(h,[.1,0,2]),row=column(h,[sample[0],sample[2]]);
  close(row.right,.1);close(row.forward,2);close(row.bearing,deg(Math.atan(.05)));
  assert(row.eyes.every(i=>i.inPane&&i.inOuter));
  const outside=world(h,[2,0,1]);
  assert(column(h,[outside[0],outside[2]]).eyes.every(i=>!i.inOuter));
  const soft=world(h,[h.halfWidth+.001,0,h.f]);
  assert(column(h,[soft[0],soft[2]]).eyes.every(i=>!i.inPane&&i.inOuter));
}
refuse('unsupported site',()=>site('H9'));
refuse('eye index',()=>lens(2));
refuse('vertical lens',()=>lens(1,0,-90));
refuse('nan turn',()=>lens(1,NaN));
refuse('centre column',()=>column(v,[3.8,4.95]));
refuse('wrong front',()=>board(s,180));
refuse('wall behind',()=>board(s,60,'back'));
refuse('past corner',()=>board(s,85,'front'));
refuse('unknown wall',()=>board(s,0,'rightward'));
const box=[[-1,1],[-1,1],[1,2]];
for(const [o,d,hit] of [
  [[0,0,0],[0,0,1],true],[[1,1,0],[0,0,1],true],[[1.001,0,0],[0,0,1],false],
  [[0,0,0],[0,0,-1],false],[[0,0,1.5],[1,0,0],true],[[0,0,3],[0,0,-1],true],
  [[0,0,1.5],[0,0,0],false],[[0,0,1],[0,0,-1],false],[[0,0,0],[1,2,1],false]
])eq(meets(o,d,box),hit);

// An unrelated camera implementation: right-handed, -z forward,
// WebGL view matrices and normalized device coordinates.
let rays=0,rotations=0;
for(const turn of [0,30,-40,90,-90,134,180,270])for(const pitch of [0,-48,23,-3.5]){
  const q=new Quaternion().setFromEuler(new Euler(rad(pitch),rad(turn),0,'YXZ'));
  for(const sign of [1,-1]){
    const a=angles([0,1.07,0,...q.toArray().map(x=>x*sign)]);
    close(a.pitch,pitch);close(a.roll,0);close(Math.cos(rad(a.yaw-turn)),1);
    rotations++;
  }
  for(const i of [0,1]){
    const cam=new PerspectiveCamera(90,1,.01,100);
    cam.quaternion.copy(q);cam.position.set((i-.5)*.063,0,0).applyQuaternion(q);
    cam.updateMatrixWorld(true);
    const model=lens(i,turn,pitch);
    model.origin.forEach((v,k)=>close(v,(k===2?-1:1)*cam.position.toArray()[k]));
    for(const [x,y] of [[0,0],[319,0],[0,319],[319,319],[127,96],[159.5,159.5],[160,161],[81,231]]){
      const d=model.ray(x,y);
      for(const t of [.035,.5,6]){
        const at=model.origin.map((v,k)=>v+d[k]*t),p=model.project(at);
        close(p[0],x+.5);close(p[1],y+.5);
        const point=new Vector3(at[0],at[1],-at[2]).project(cam);
        close(p[0],(1+point.x)*size/2);close(p[1],(1-point.y)*size/2);rays++;
      }
      eq(model.project(model.origin.map((v,k)=>v-d[k])),null);
    }
  }
}
eq(lens(1).extent([[0,0,1],[0,0,-1]]).ahead,false);
eq(lens(0).extent([[0,0,1],[100,0,1]]).whole,false);
const poses=[[0,'front'],[30,'front'],[-30,'front'],[45,'front'],[-45,'front'],[60,'left'],[-60,'right'],
  [90,'left'],[180,'back'],[270,'right'],[40,'front'],[-40,'front']];
let panels=0;
for(const [turn,wall] of poses)for(const i of [0,1]){
  const a=field(s,i,turn,0,wall).stats;
  assert(a.extent.whole&&a.textBox.n>0);eq(a.boardInOuter,0);
  if(turn===0)eq([a.clear.n,a.clear.rows,a.outer.rows,a.boardOverBar],[48960,[86,238],[72,252],i?0:180]);
  if(turn===180)eq([a.grip.n,a.clear.n,a.outer.n],[0,0,0]);
  panels++;
}
// Put a warm and a neutral patch at the two sides of the stereo seam.
// Place one just inside and one beyond each strict counting threshold.
const ref=Buffer.alloc(size*size*6),mask=new Uint8Array(size*size);
const rgb=Buffer.from(ref);
const pixel=(i,x,y,c)=>rgb.set(c,3*((2*y+i)*size+x));
pixel(0,319,0,[96,95,94]);mask[319]=BAR|BOARD|OUTER|PANE;
pixel(1,0,0,[138,143,150]);mask[0]=BAR|OUTER;
pixel(1,319,319,[3,3,3]);pixel(1,0,319,[3,3,4]);
pixel(0,0,50,[95,94,80]);pixel(1,15,1,[96,96,96]);
const left=meter(rgb,ref,mask,0),right=meter(rgb,ref,mask,1);
eq([left.n,left.changed,left.warm.n,left.warmOnBar,left.warm.pane,left.warm.off,left.grey.n],[2,2,1,1,1,0,0]);
eq([right.n,right.changed,right.warm.n,right.grey.n,right.grey.soft,right.grey.off],[3,4,0,1,1,0]);
eq([left.warm.bounds,right.grey.bounds],[[319,0,319,0],[0,0,0,0]]);
eq(meter(ref,ref,mask,1).mean,0);
refuse('wrong layout',()=>meter(rgb,ref,mask.subarray(1),0));
refuse('wrong channel',()=>meter(rgb,ref,mask,-1));
const seam=Buffer.from(ref);
seam[3*size-1]=1;
seam[3*size]=2;seam[3*size+1]=1;seam[3*size+2]=2;
const diffs=[0,1].map(i=>delta(seam,ref,i));
eq(diffs.map(d=>[d.changed,d.max,d.sad,d.firstMax.x,d.histogram]),
  [[1,1,1,319,[102399,1,0]],[1,2,5,0,[102399,0,1]]]);
refuse('truncated action frame',()=>delta(seam.subarray(1),ref,0));
refuse('unknown action eye',()=>delta(seam,ref,2));

const plans=names.map(schedule);
const before=plans.map(hash),inputs=plans.map(held);
eq(inputs.map(a=>[a.samples,a.start,a.take,a.end]),[[62,3459,3460,4335],[59,3505,3506,4335]]);
const point=lookOnly(plans[0],3541);
eq([point.after,point.changed,point.pitch.map(p=>p[0])],[3552,53,[3567,3582,3597,3612]]);
point.pitch.forEach(([,a],i)=>close(a,[-40.5,-24,-7.5,0][i],1e-5));
eq(plans.map(hash),before);
refuse('plan for interrupted run',()=>lookOnly(plans[1],3541));
refuse('before reach',()=>lookOnly(plans[0],3430));
refuse('no later photo',()=>lookOnly(plans[0],4336));
refuse('bad quaternion',()=>angles([0,1,0,0,0,0,0]));
refuse('not a pose',()=>angles([0,1,0,0,0,0]));
refuse('singular',()=>angles([0,1,0,Math.SQRT1_2,0,0,Math.SQRT1_2]));
const tamper=[
  ['retimed hand',p=>p.payload.rows[241].n++],['extra clock',p=>p.timeline[251].k++],
  ['raised head',p=>p.payload.rows.at(-1).head[1]+=.05],['left grip',p=>p.payload.rows[241].left.buttons[1]=0],
  ['light',p=>p.payload.rows[253].right.buttons[0]=1],['twist',p=>p.payload.rows[241].head[3]*=-1],
  ['no release',p=>p.timeline[242].label='wait'],['short tail',p=>p.payload.rows.pop()],
  ['other tape',p=>p.tape=plans[1].tape],['lens size',p=>p.payload.eye++]
];
for(const [label,change] of tamper){
  const plan=structuredClone(plans[0]);change(plan);refuse(label,()=>held(plan));
}
const top=limits(-48,6);
close(top.floorAtTop,.3/Math.tan(rad(3)));assert(!top.interval);
close(limits(-48,3).interval[1],.3-3*Math.tan(rad(3)));
close(limits(0,3).interval[1],.3+3*.2/2.6);
close(limits(0,6).interval[1],.3+6*.2/2.6);
eq(limits(-45,3).floorAtTop,null);eq(limits(-45,3).interval,[0,.3]);
refuse('not beyond nose',()=>limits(-48,2));
refuse('bad pitch',()=>limits(1,6));
const glb=read('public/rooms/dock.glb');glb[glb.length-1]^=1;
await assert.rejects(()=>room(glb),{name:'AssertionError'});bad.push('changed dock');
const probe=await room();
try{
  for(const i of [0,1]){
    const at=world(v,lens(i).origin);
    const aim=y=>probe.first(at,[6.4+.01,y,at[2]]);
    eq(aim(.499).free,true);eq(aim(.502).free,false);eq(aim(.502).first,'dock_metal');
    const floor=probe.first(at,[9.8,-.01,at[2]]);
    eq([floor.first,floor.free],['dock_floor',false]);close(floor.at[1],0);
  }
  for(const turn of [0,-90]){
    const row=lateral(probe,1051,turn);
    eq(row.at,[3.75,6.45]);close(row.bearing,90+deg(Math.atan(.05/1.5)));
    for(const e of row.eyes)eq([e.inImage,e.inOuter,e.staticPathAtEyeHeight],[turn===-90,false,true]);
  }
  refuse('missing node',()=>lateral(probe,-1,0));
  // A zero-candidate room box is useful only if the same query sees
  // real obstructions elsewhere, including the floor and the van.
  const [l,r]=[[2.75,.001,4.95],[4.75,.49,6.45]];
  const n=(box,k)=>box.find(q=>q.name==='dock_'+k).possible;
  eq(probe.bounds(l,r).map(q=>q.possible),[0,0,0,0]);
  assert(n(probe.bounds([2.75,-.001,4.95],r),'floor')>0);
  assert(n(probe.bounds(l,[4.75,.501,6.45]),'metal')>0);
  refuse('reversed box',()=>probe.bounds(r,l));
  refuse('unbounded box',()=>probe.bounds(l,[4.75,Infinity,6.45]));
  refuse('wrong number of axes',()=>probe.bounds(l.slice(1),r));
  refuse('too little of the row',()=>sideWindow(probe,{rows:[{node:1051}],node:1051,turn:-90}));
}finally{probe.dispose();}
const rayCheck=await gaze(archives?'out/work/checks384-vanFlight.out':null);
eq(rayCheck.views.map(v=>v.eyes.map(e=>e.trace.distances.map(d=>d.count))),
  [[[19,14,0],[19,14,0]],[[30,28,20],[30,28,20]]]);
if(archives)eq(rayCheck.earlier.control,point);
const {rows,node,height,turn,onAxis}=rayCheck.side;
eq([node,height,turn],[1051,.3,-90]);
eq(rows.map(q=>q.node),Array.from({length:9},(_,i)=>1047+i));
eq(onAxis.map(h=>h.black),[.25,.25]);
const {gap,rim,lean}=rayCheck;
eq([gap.centre,gap.plane,gap.from,gap.to,gap.sill,gap.turn],[1051,6.45,2.75,4.75,.5,-90]);
eq(gap.eyes.map(q=>[q.columns,q.rows,q.samples,q.opaque,q.other]),[
  [[62,274],[139,191],11289,11289,0],[[55,268],[139,191],11342,11342,0]]);
eq([rim.room,rim.required],[true,.01]);
eq(roomForRim({...gap,to:6.5}).room,false);
eq(roomForRim({...gap,plane:6.1}).room,false);
refuse('wrong turn for side',()=>roomForRim({...gap,turn:90}));
refuse('flipped stereo pair',()=>roomForRim({...gap,eyes:[...gap.eyes].reverse()}));
refuse('strip behind eye',()=>roomForRim({...gap,plane:4.8}));
refuse('unset headset height',()=>leanedStrip(null,gap,NaN));
refuse('insufficient side room',()=>leanedStrip(null,{...gap,plane:6.1},1.6));
const obstacle={bounds:()=>[{possible:0},{possible:0},{possible:0},{possible:1}]};
refuse('obstruction in the leaned view',()=>leanedStrip(obstacle,gap,1.6));
eq([lean.move,lean.poses,lean.rays,lean.fades.length],[.2,27,216,4]);
close(lean.low,-.23*4/7);close(lean.high,.13*4/7);
assert(lean.along[0]<3.75&&lean.along[1]>3.75&&lean.height[0]<height&&lean.height[1]>height);
// A deliberately larger box than the rig's allowed disk. Check the
// corners by intersecting the actual triangles, not the inverse formula.
let extremes=0;
const outside=[];
const corners=[];
for(const i of [0,1]) {
  const e=gap.eyes[i];
  eq(e.meshes.map(m=>[m.triangles,m.possible]),[[22,0],[1976,0],[230,0],[2076,0]]);
  eq(Object.keys(e.faces),['52','53']);eq(e.faces[52]+e.faces[53],e.samples);
  const at=p=>rows.filter(q=>p(q.eyes[i])).map(q=>q.node);
  eq(at(e=>e.framed),[1049,1050,1051,1052,1053,1054]);
  eq(at(e=>!e.clear),[1047]);
  eq(at(e=>e.clear&&e.framed&&e.hit.black===1),[1049,1050,1051,1052,1053]);
  eq(at(e=>e.clear&&e.framed&&e.hit.black===v.dim),[1054]);
  const q=rows.find(q=>q.node===node).eyes[i];
  eq(q.hit.face,52);close(q.hit.at[2],v.place[2]+v.side,1e-7);
}
const aperture=shell();
try{
  for(const e of gap.eyes)for(const dx of [-lean.move,lean.move])
    for(const dy of [lean.low,lean.high])for(const dz of [-lean.move,lean.move]){
      const o=e.origin.map((t,k)=>t+[dx,dy,dz][k]);
      for(const X of lean.along)for(const Y of lean.height){
        const hit=aperture.opacity(o,[X,Y,gap.plane]);
        assert([52,53].includes(hit.face));eq(hit.black,1);extremes++;
        for(const [k,edges] of [rim.along,rim.height].entries()){
          const q=hit.at[k]-v.place[k];assert(q>=edges[0]-1e-7&&q<=edges[1]+1e-7);
        }
      }
      // The full strip cannot be promised even before any fade. This
      // checks the low eye, not a fictional change to the prompt.
      if(dy<0)outside.push(aperture.opacity([e.origin[0],e.origin[1]+dy,e.origin[2]],[3.75,0,gap.plane]).at[1]-height);
    }
  eq(extremes,64);assert(outside.length&&outside.every(y=>y<rim.top));
  for(const e of gap.eyes)for(const x of [gap.from,gap.to])for(const y of [0,gap.sill]){
    const hit=aperture.opacity(e.origin,[x,y,gap.plane]);
    eq(hit.black,1);assert([52,53].includes(hit.face));
    corners.push([hit.at[0]-v.place[0],hit.at[1]-v.place[1]]);
  }
  for(const [k,bounds] of [rim.along,rim.height].entries()){
    close(Math.min(...corners.map(p=>p[k])),bounds[0],1e-7);
    close(Math.max(...corners.map(p=>p[k])),bounds[1],1e-7);
  }
  const prompt=board(v,-90,'right');
  close(Math.max(...prompt.corners.map(q=>q[1])),rim.top);
  close(rim.spare,.006776568273645487);close(rim.front,.02023009572819251);
  const black=(x,y)=>aperture.opacity(v.place,world(v,[x,y,v.f])).black;
  for(const x of [-1,0,1]){
    for(const y of [0,v.floor+.001,v.top-.001])close(black(x*(v.halfWidth-.001),y),v.dim);
    close(black(x*.5,v.bottom-.001),1);close(black(x*.5,v.ceil+.001),1);
    for(const t of [.1,.25,.5,.75,.9]){
      close(black(x*.5,v.top+t*(v.ceil-v.top)),v.dim+t*(1-v.dim),1e-6);
      close(black(x*.5,v.floor+t*(v.bottom-v.floor)),v.dim+t*(1-v.dim),1e-6);
    }
  }
  for(const dir of [-1,1]){
    close(black(dir*(v.halfWidth+v.side)/2,0),(1+v.dim)/2,1e-6);
    close(black(dir*(v.side+.001),0),1);
  }
  refuse('zero length shell ray',()=>aperture.opacity(v.place,v.place));
}finally{aperture.dispose();}
refuse('retired shell',()=>aperture.opacity(v.place,world(v,[0,0,v.f])));

let report=null;
if(archives){
  const folder='out/work/302first',saved=older(),verify=v=>control(v,folder);
  const original=verify(saved);
  eq(actionRecord(saved,folder).shots,[['switch',8129],['holding',12494],['fixing',13022]]);
  for(const [label,modify] of [
    ['remote switch',r=>r.switch.litFar=true],['switch prompt',r=>r.switch.prompt=''],
    ['still held',r=>r.throw.after=2],['different item',r=>r.throw.i=1],
    ['repair incomplete',r=>r.job.fixed=false],['wrong duration',r=>r.job.took=5],
    ['wrong control',r=>r.job.byHand='lever'],['remote hoist',r=>r.job.farW=1],
    ['omitted picture',r=>r.pictures=r.pictures.filter(p=>p.tag!=='fixing')],
    ['wrong order',r=>r.pictures.find(p=>p.tag==='holding').step=8200],
    ['mixed action',r=>r.pictures.find(p=>p.tag==='switch').file='out/work/384first/eye-switch.png']
  ]){
    const copy=structuredClone(saved);modify(copy);refuse(label,()=>actionRecord(copy,folder));
  }
  eq([original.boardPoses,original.projectedEyes,original.directions,original.separate.length],[5,16,23,6]);
  const edits=[
    ['other part',r=>r.part.part=2],['wrong seed',r=>r.seed=2],['wrong width',r=>r.window.width++],
    ['reordered sites',r=>r.hideLook.rows.reverse()],['missing site',r=>r.hideLook.rows.pop()],
    ['invented aim',r=>r.hideLook.rows[0].aimed=true],['lost aim',r=>r.hideLook.rows[1].said=false],
    ['bad axis',r=>r.hideLook.rows[1].apart=89],['aim drift',r=>r.hideLook.rows[2].off=.011],
    ['wrong exit',r=>r.hideLook.rows[2].outOff=.011],['wrong name',r=>r.hide.name='van'],
    ['lit booth',r=>r.hide.inn.torch=true],['door still shut',r=>r.hideLook.lk.outPhase='hidden'],
    ['no cover',r=>r.hideLook.lk.shell.on=false],['wrong height',r=>r.hideLook.lk.shell.place[1]+=.01],
    ['wrong feather',r=>r.hideLook.lk.shell.soft.left+=.01],['moved window',r=>r.hideLook.lk.shell.at[0]+=.1],
    ['wrong eye distance',r=>r.hideLook.lk.to.far=.6],['exit drift',r=>r.hideLook.lk.outAt=.02],
    ['missing slide',r=>r.hide.inn.slides.pop()],['corner',r=>r.hide.inn.slides[2].wall='front'],
    ['flipped eyes',r=>r.hide.inn.slides[0].eyes.reverse()],['clipped edge',r=>r.hide.inn.slides[1].eyes[1].whole=false],
    ['board angle',r=>r.hide.inn.boards[0].turn=1],['board through',r=>r.hide.inn.boards[0].through=1],
    ['board span',r=>r.hide.inn.boards[3].right+=.001],['board gap',r=>r.hide.inn.boards[0].gap=0],
    ['board world',r=>r.hide.inn.boards[1].at[2]+=.001],['lower rim',r=>r.hide.inn.boards[2].box.y[0]-=.001],
    ['steered opening',r=>r.hide.inn.turned.same=false],
    ['missing picture',r=>r.pictures=r.pictures.filter(q=>q.tag!=='hidden')],
    ['catch picture',r=>r.pictures.find(q=>q.tag==='hidden-turned').catchStep=1],
    ['earlier step',r=>r.pictures.find(q=>q.tag==='hidden-turned-back').step=1],
    ['different visit',r=>r.pictures.find(q=>q.tag==='hidden-look-point').file='other.png']
  ];
  for(const [label,change] of edits){
    const v=structuredClone(saved);change(v);refuse(label,()=>verify(v));
  }
  const {test}=await cover(null,folder,'out/work/accept301/'+folder,'historical');
  eq(test.archive,original);
  for(const q of Object.values(test.frames))for(const {pixels:p} of q.eyes)
    eq([p.changed,p.grey.off,p.warm.off,p.warm.pane,p.warm.soft,p.warmOnBar,p.boardInOuter],[0,0,0,0,0,0,0]);
  const {forward,van}=test.frames;
  eq(van.eyes.map(q=>[q.pixels.grey.n,q.pixels.grey.pane,q.pixels.warm.n]),[[2479,2365,361],[2543,2428,362]]);
  const p=forward.eyes[0].pixels;
  eq([p.unclassified,p.other.nextToGrip,p.other.colours,p.other.first.x,p.other.last.x],[67,67,1,94,94]);
  report={prior:saved.verdict,controls:Object.keys(test.frames),mutations:edits.length};
}
eq(new Set(bad).size,bad.length);
console.log(JSON.stringify({rays,rotations,panels,sideNodes:rows.length,sideRays:gap.eyes.map(e=>e.samples),
  leanPoses:lean.poses,leanRays:lean.rays,extremes,
  corners:corners.length,archives,report,refused:bad.length,refusals:hash(bad),
  tapes:plans.map(r=>r.commands),control:point.control,scope:'geometry, inputs and optional archives, not a live result'}));
