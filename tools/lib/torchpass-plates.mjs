// R792. Follow the in-cover control change through two different
// endings. No saved positions, relocated threats or invented cameras.
// node tools/lib/torchpass-plates.mjs labels|framing
// node tools/lib/torchpass-plates.mjs write|read|delivered out/work/plates549
import assert from 'node:assert/strict';
import {register} from 'node:module';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import * as T from 'three';
import {hash,sha,hz} from './listener-walk.mjs';
import {tools,paint,points,xyz,V,round} from './scuttle-scene.mjs';
import {id} from './riser-depth.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {fixtures} from './torchpass-game.mjs';
import {tape} from './torchpass-input.mjs';
import {options,play} from './torchpass-play.mjs';

const eq=assert.deepStrictEqual,n=640,inside='way edge inside';
export const renderer='Seed 19. Opaque depth in the two simulated eyes, with the centre of the hiding aperture and its grip. Inspection colours, not lighting, text, fade, a browser or a headset capture.';
export const spec=[
  [1757,'Changing flashlight hands and moving the exit grip inside the stall in stereo depth',[
    ['old','Installed   /   Left exit grip','Stereo depth   ·   3410',false],
    ['new','Trial   /   Right exit grip','Stereo depth   ·   3410',false]]],
  [1758,'The Listener stand-in closing in on the sprint out of the Restrooms in stereo depth',[
    ['sprint','Sprinting   /   Looking left','Stereo depth   ·   3555',false],
    ['near','A quarter second later','Stereo depth   ·   3570',false],
    ['last','Last stride before the catch','Stereo depth   ·   3585',true]]],
  [1759,'Right glove at the Workshop reset and dial after waiting in the stall in stereo depth at 4x',[
    ['reset','Holding Reset   /   1.25 s of 5','Depth 4x   ·   7245',false],
    ['dial','Turning the dial   /   4 s of 5','Depth 4x   ·   7426',false],
    ['green','Green   /   Alarm cleared','Depth 4x   ·   7486',false]]]
];

// Reuse the validated H23 aperture and the J3 hardware projection
// without changing either helper or swapping out the running game.
async function expose(file,pin,names){
  const url=new URL('./'+file+'.mjs?torchpass',import.meta.url);
  const source=readFileSync(url,'utf8');eq(sha(source),pin);
  const loader='let m;export function initialize(x){m=x}export function load(u,c,next){'+
    'return u===m.url?{format:"module",shortCircuit:true,source:m.source}:next(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(loader),
    {data:{url:url.href,source:source+'\nexport {'+names+'};'}});
  return import(url.href);
}
const stall=()=>expose('rebate-sight','606ab39f038c70a025414c62aac97fc9027b71a49431d2712e4198ac00d355e6','capture');
const workshop=()=>expose('thaw-plates','414bb3f12ffda35afaf033938de70015a96de5a46f5cd1cb420ebe2c66daf56c',
  'controls,detail,colorNames,signal,ink');
const pose=q=>hash([q.lenses,q.actor.map(a=>a.world.elements)]);
const total=a=>Object.values(a).reduce((v,x)=>v+x,0);
function take(ctx,api,batch,capture,art,j,zoom){
  const {b,scene,game,pool,k,state:s,phase,age}=ctx;
  const {light,mirrored}=s.settings,hidden=b.phase==='hidden',pieces=[];
  // hands.js keeps the mesh names attached to *roles* when it mirrors
  // the shapes. Read the physical device assigned to each mesh here.
  const pads=ctx.vr.input.wish.pads;
  const device=role=>Array.from(ctx.vr.session.session.inputSources)
    .find(src=>src.gamepad===pads[role])?.handedness;
  const freeHand=device('left');
  eq([device('right'),freeHand,mirrored],light==='left'
    ?['left','right',[-1,-1]]:['right','left',[1,1]]);
  eq([phase,age,s.veil.dark,b.tablet,game.tablet.group.visible,s.hide.on,!!s.way.inner],
    ['night',null,0,false,false,hidden,hidden]);
  const alert=game.things.tellLight().tells.find(t=>t.code==='J3'),lamp=j.signal[alert.colour];
  assert(lamp&&alert.colour===alert.set);
  const shot=capture(ctx,api,(mesh,world,name,i)=>{
    const surface=batch(mesh,world,name,i);
    let part=j.colorNames[name];
    if(part)assert(mesh.parent===pool.api.propBody('climate_'+part+'@J3'));
    if(name==='night things: boxes'&&V().setFromMatrixPosition(world).distanceTo(V(40.2,1.37,.326))<1e-5){
      eq(V().setFromMatrixScale(world).toArray().map(round),[.12,.05,.012]);
      const c=new T.Color();mesh.getColorAt(i,c);eq('#'+c.getHexString(),alert.colour);
      part=lamp;
    }
    if(part)pieces.push([surface,part]);
    return surface;
  });
  eq(pieces.map(x=>x[1]).sort(),['dial','reset',lamp].sort());
  assert(pieces.every(([o])=>shot.world.includes(o)));
  const original=pose(shot),eyes=[],pair=[];
  for(const e of [0,1]){
    const scan=api.readEye(shot,e,n),raw=art.eyePixels(scan);
    const {count,opening,through,projected,overHead,mask,rays}=scan.out;
    eq([total(count),!!opening,!!count[inside]],[n*n,hidden,hidden]);
    eq(projected,(count.head??0)+total(overHead));
    const bar=[];
    if(hidden){
      for(let i=0;i<n*n;i++)if(scan.mask[i]===id[inside])bar.push(i%n);
      eq(bar.length,count[inside]);
    }
    // Tint just the winning triangles. Count any part hidden by the
    // glove on the untouched 640-square view before the detail crop.
    const hardware=zoom===4?j.controls({...shot,pieces},e,scan,raw,n):null;
    if(hardware){
      // The crop must actually show the lamp and the active glove.
      // The full lens alone is not enough to establish this.
      const test=art.eyePixels(scan);
      const crop={tinted:0,working:0,torchHand:0};
      for(let y=240;y<400;y++)for(let x=240;x<400;x++){
        const i=y*n+x;
        if(scan.mask[i]===id['hand: left'])crop.working++;
        if(scan.mask[i]===id['hand: right'])crop.torchHand++;
        if([0,1,2].some(c=>test[3*i+c]!==raw[3*i+c]))crop.tinted++;
      }
      hardware.crop=crop;
    }
    const pixels=j.detail(raw,zoom);eyes.push(pixels);
    const depth=sha(Buffer.from(scan.depth.buffer,scan.depth.byteOffset,scan.depth.byteLength));
    pair.push({mask,depth,full:sha(raw),rgb:sha(pixels),count,opening,through,projected,overHead,
      gripX:hidden?[Math.min(...bar),Math.max(...bar)]:null,hardware,rays:rays.length});
  }
  assert(scene===ctx.scene);eq(original,pose(capture(ctx,api,batch)));
  const actor=game.session.creature(2,0);
  const notes={source:'stereo depth',k,age,phase,body:b.phase,light,lamp,zoom,
    listener:[actor.x,actor.z].map(round),distance:round(Math.hypot(actor.x-b.x,actor.z-b.z)),
    head:xyz(V().setFromMatrixPosition(shot.actor.find(a=>a.name==='head').world)),
    freeHand,mirrored,lightOn:ctx.torch.on,
    guard:[b.x,b.z].map(round),hand:s.way.inner??null,eyes:points(shot).map(xyz),lenses:hash(shot.lenses),
    pose:original,progress:game.session.night.jobs[0].prog,mode:game.session.night.C[2].mode,pair};
  return {notes,pixels:art.together(...eyes)};
}
export async function study(){
  const f=await fixtures(),api=await tools(),art=await paint(),{capture}=await stall(),j=await workshop();
  const images=new Map(),shots=[],sessions=[];
  const runs=[
    ['stock','exit',{3410:'old'}],
    ['trial','leftward',{3410:'new',3555:'sprint',3570:'near',3585:'last'}],
    ['trial','escape',{7245:'reset',7426:'dial',7486:'green'}]
  ];
  let common;
  for(const [host,key,picks] of runs){
    const p=tape('left',options[key]),batch=api.batches(),run=host+':left:'+key;
    let k=0;
    const prefix=p.rows.filter((r,i)=>{if(i>=2)k+=r.n;return k<=3410;});
    if(common)eq(prefix,common);else common=prefix;
    const r=await play(f[host],p,{watch:ctx=>{
      if(ctx.phase!=='night')return;
      const row=picks[ctx.k];if(!row)return;
      assert(!images.has(row));
      const frame=take(ctx,api,batch,capture,art,j,key==='escape'?4:1);
      const {notes:a,pixels}=frame;
      const trace=hash([run,a]),rgb=sha(pixels);
      shots.push([row,run,a.k,trace,rgb]);
      images.set(row,{pixels,notes:{run,trace,...a}});
      console.log('Eye',row,trace,rgb,JSON.stringify([a.k,a.mode,a.lamp,a.progress,
        a.guard,a.listener,a.distance,a.lightOn,a.pair.map(t=>[t.count.head??0,t.through,t.gripX,
          t.hardware?.keep,t.hardware?.crop,t.count['hand: left']??0,t.count.torch??0])]));
    }});
    eq(r.calls,key==='exit'?[[3298,'H23','in']]:[[3298,'H23','in'],[p.marks.push,'H23','out']]);
    sessions.push([run,hash(r),r.inputs,r.events,r.changes,r.jobs]);
  }
  eq(shots.map(r=>r[0]),spec.flatMap(s=>s[2].map(r=>r[0])));
  const get=r=>images.get(r).notes;
  const a=get('old'),b=get('new');
  eq(a.pose,b.pose);eq(a.guard,b.guard);eq(a.lenses,b.lenses);
  eq([a.light,a.hand,b.light,b.hand],['right',[36.35,1.32,38.75],'left',[36.65,1.32,38.75]]);
  for(const i of [0,1]){
    eq(a.pair[i].opening,b.pair[i].opening);
    assert(a.pair[i].gripX[1]<b.pair[i].gripX[0]);
  }
  for(const name of ['sprint','near','last']){
    const s=get(name);eq([s.body,s.mode,s.light],['free','hunt','left']);
    for(const e of s.pair)assert(e.count.head>0&&e.through>=e.count.head);
  }
  for(const i of [0,1]){
    const seq=['sprint','near','last'].map(key=>get(key).pair[i].count.head);
    assert(seq[0]<seq[1]&&seq[1]<seq[2]);
  }
  // k is the body step after updating the game. At k=7245 the
  // credit for rule beat 7245 is not yet in the pictured frame.
  for(const [row,paid] of [['reset',1.25],['dial',4],['green',5]]){
    const s=get(row);eq([s.progress,s.light,s.freeHand,s.lamp==='green'],[paid,'left','right',paid===5]);
    for(const eye of s.pair){
      const {crop,keep}=eye.hardware;
      assert(crop.working>0&&keep[s.lamp]>0&&keep.dial>0&&keep.reset>0);
      eq(crop.tinted,total(keep));
    }
  }
  const evidence={renderer,hz,n,palette:art.palette,ink:j.ink,common:hash(common),sessions,shots};
  console.log('Frames',hash(evidence),JSON.stringify(sessions.map(r=>r.slice(0,2))));
  return {images,evidence};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dest='out/work/plates549',...more]=process.argv.slice(2);eq(more,[]);
  if(op==='labels')spec.forEach(labels);
  else if(op==='framing')await study();
  else await assemble(op,dest,spec,study);
}
