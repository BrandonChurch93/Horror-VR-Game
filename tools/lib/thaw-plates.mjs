// R769. Diagnostic depth only. Start each recording at the title.
// Keep the installed glove, Listener stand-in and H21 opening; never
// pose a creature, put the guard at a mark or change a camera for a shot.
// node tools/lib/thaw-plates.mjs scout|eyes|labels
// node tools/lib/thaw-plates.mjs write|read|delivered out/work/plates526
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import * as T from 'three';
import {hash,sha} from './listener-walk.mjs';
import {tools,paint,round} from './scuttle-scene.mjs';
import {capture} from './strips-depth.mjs';
import {distances} from './parallax-depth.mjs';
import {id} from './riser-depth.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {trace,load} from './thaw-route.mjs';
import {diagram,maps} from './thaw-plan.mjs';

const eq=assert.deepStrictEqual,V=(...p)=>new T.Vector3(...p),size=640;
const renderer='Recorded controller poses on seed 19. Stereo depth and route plans, not game lighting, a catch animation or headset footage.';
const signal={'#ff2a1a':'red','#400000':'dim','#30d060':'green'};
const ink={reset:[128,219,221],dial:[252,188,91],red:[255,68,48],dim:[126,42,44],green:[78,255,134]};
const colorNames={'climate_reset__reset__metal':'reset','climate_dial__dial__metal':'dial'};

// Real hide.frame, the actual centre two triangles, both windings.
// The order-998 inside edge remains in its own pass in capture().
function opening({b,hide:{state:s,mesh:m},scene}){
  eq([s.on,m.visible],[b.phase==='hidden',s.on]);
  if(!s.on)return null;
  eq(b.hidden,20);assert(m===scene.getObjectByName('xr hide'));
  eq([m.renderOrder,m.material.depthTest,m.material.depthWrite],[997,false,false]);
  eq([s.i,s.look,s.byBand,s.dim,s.side,s.corner],[20,Math.PI/2,true,.25,null,null]);
  eq([s.place,s.at],[[33.4,1.62,35.85],[32.9,1.62,35.85]]);
  const g=m.geometry,ix=Array.from(g.index.array.slice(72,78));
  eq(ix,[14,15,20,15,21,20]);
  const v=ix.map(i=>{
    assert(Math.abs(g.attributes.color.getW(i)-s.dim)<1e-6);
    return m.getVertexPosition(i,V()).applyMatrix4(m.matrixWorld);
  });
  for(const [j,x,y] of [[0,-s.left,-s.under],[1,s.right,-s.under],[2,-s.left,s.over],[4,s.right,s.over]])
    assert(v[j].distanceTo(V(...s.at).add(V(0,y,-x)))<2e-6);
  const tri=[v.slice(0,3),v.slice(3)];
  return [...tri,...tri.map(t=>t.slice().reverse())].map(tri=>({name:'pane',tri}));
}
function take(f,q,cache){
  assert(!q.session.over&&!q.b.tablet&&!q.tablet.group.visible);
  eq(q.headMotion.dark,0);
  const alert=q.things.tellLight().tells.find(t=>t.code==='J3');
  const lamp=signal[alert.colour],pieces=[];
  assert(lamp&&alert.set===alert.colour);
  const scene=capture(f,q,(mesh,world,name,i)=>{
    const surface=cache(mesh,world,name,i);
    let part=colorNames[name];
    if(part)assert(mesh.parent===q.pool.api.propBody('climate_'+part+'@J3'));
    if(name==='night things: boxes'&&V().setFromMatrixPosition(world).distanceTo(V(40.2,1.37,.326))<1e-5){
      eq(V().setFromMatrixScale(world).toArray().map(round),[.12,.05,.012]);
      const c=new T.Color();mesh.getColorAt(i,c);eq('#'+c.getHexString(),alert.colour);
      part=lamp;
    }
    if(part)pieces.push([surface,part]);
    return surface;
  },opening,3346);
  eq(pieces.map(([,k])=>k).sort(),['reset','dial',lamp].sort());
  assert(pieces.every(([o])=>scene.world.includes(o)));
  return {...scene,lamp,pieces};
}

// Only colour real hardware where its opaque surface wins the full
// depth test. A knuckle over the dial remains a knuckle in both eyes.
function controls(shot,eye,scan,pixels,n){
  const zero=Object.fromEntries(shot.pieces.map(([,key])=>[key,0]));
  const keep={...zero},alone={...zero},glove={...zero};
  const list=shot.pieces.flatMap(([o,name])=>o.faces.map(f=>({...f,name})));
  const sample=distances(shot.lenses[eye],list,null,n);
  for(let i=0;i<n*n;i++){
    const k=sample.names[sample.owner[i]];
    if(!k)continue;
    alone[k]++;
    const what=scan.mask[i];
    if(what===id['hand: left']||what===id['hand: right'])glove[k]++;
    if(what!==id.other||scan.depth[i]!==sample.depth[i])continue;
    keep[k]++;
    if(pixels)for(let c=0;c<3;c++)
      pixels[3*i+c]=Math.min(255,Math.round(pixels[3*i+c]*ink[k][c]/[84,101,123][c]));
  }
  for(const k of Object.keys(zero))assert(keep[k]+glove[k]<=alone[k]);
  return {keep,alone,glove,bounds:sample.bounds};
}
function detail(pixels,zoom){
  if(zoom===1)return pixels;
  assert([2,4].includes(zoom));
  const out=Buffer.alloc(pixels.length),first=(size-size/zoom)/2;
  for(let i=0;i<size*size;i++){
    const x=first+Math.floor(i%size/zoom),y=first+Math.floor(i/size/zoom),a=3*(y*size+x);
    for(let c=0;c<3;c++)out[3*i+c]=pixels[a+c];
  }
  return out;
}
function frame(f,art,q,key,cache,n,zoom){
  const shot=take(f,q,cache),images=[],marks=[];
  for(const e of [0,1]){
    const scan=f.readEye(shot,e,n),pixel=n===size?art.eyePixels(scan):null;
    eq(sha(scan.mask),scan.out.mask);
    const hardware=controls(shot,e,scan,pixel,n);
    if(shot.pane)assert(scan.out.opening&&scan.out.count.mask);
    marks.push({...scan.out,hardware,full:pixel&&sha(pixel)});
    if(pixel)images.push(detail(pixel,zoom));
  }
  const {b,hand,session:s}=q;
  const notes={source:'stereo depth',key,step:b.steps,hand,phase:b.phase,pace:b.pace,guard:[b.x,b.z],
    head:q.row.head,lenses:shot.lenses,mode:s.night.C[2].mode,actor:hash(shot.actor.map(a=>a.world.elements)),
    band:shot.pane?hash(shot.pane):null,lamp:shot.lamp,paid:s.night.jobs[0].prog,n,zoom,marks};
  return {notes,pixels:images.length?art.together(...images):null};
}

const guide=[
  ['left','arch',[3724,3736,4751,4764,4855,5260,5375,5738,5752,5763,5771,5775]],
  ['left','runSix',[4265,4295,4312,4321,4325]],
  ['right','dash',[6388,6460,6530,6579,6591,6616,6640,6930,7050,7455,7470,7510,7570,7611,7710,7810,7906,7981,8041,8072]],
  ['left','dash',[7800,7960,7981,8041,8072]],
  ['right','split',[8641,8642,8702,8762,8776]]
];
export const spec=[
  [1696,'The Listener stand-in searching the coats and catching the early sprint in stereo depth',[
    ['coats','Hiding   /   The Listener searches','Stereo depth   ·   3736',false],
    ['chase','After the sprint at the arch','Stereo depth   ·   5752',false],
    ['caught','Last stride before the catch','Stereo depth   ·   5775',true]]],
  [1697,'Sneaking past the Listener stand-in and sprinting into the Workshop in stereo depth',[
    ['pass','Sneaking   /   Closest pass','Stereo depth   ·   6591',false],
    ['dash','Sprint   /   Workshop doors','Stereo depth   ·   7455',false],
    ['inside','Past the table to the controls','Stereo depth   ·   7611',false]]],
  [1698,'Right hand on Reset and the dial as the Workshop signal turns green in stereo depth at 4x',[
    ['reset','Pressing Reset   /   1.5 s of 5','Depth 4x   ·   7810',false],
    ['dial','Dial halfway   /   4 s of 5','Depth 4x   ·   7981',false],
    ['green','Green   /   Alarm cleared','Depth 4x   ·   8041',false]]],
  [1699,'Three sprint starts from the Lobby coats to the Workshop on the museum map',maps]
];
const runs=[
  ['left','arch',[[3736,'coats'],[5752,'chase'],[5775,'caught']]],
  ['right','dash',[[6591,'pass'],[7455,'dash'],[7611,'inside'],[7810,'reset',4],[7981,'dial',4],[8041,'green',4]]],
  ['right','three',[]]
];
function check(images){
  const row=k=>images.get(k).notes;
  for(const [label,mode,pace] of [['coats','search','still'],['chase','hunt','still'],
    ['caught','hunt','run'],['pass','patrol','sneak'],['dash','patrol','run'],['inside','patrol','run']]){
    const d=row(label);
    eq([d.phase,d.mode,d.pace,!!d.band,d.zoom],[label==='coats'?'hidden':'free',mode,pace,label==='coats',1]);
    for(const e of d.marks){
      if(['dash','inside'].includes(label))eq(e.through,0);
      else assert(e.through>0&&e.count.head>0);
      if(label==='coats')assert(e.count['way edge inside']>0);
    }
  }
  for(const i of [0,1]){
    const early=row('chase').marks[i],late=row('caught').marks[i];
    assert(late.through>early.through&&late.count.head>early.count.head);
  }
  for(const [label,paid,lamp] of [['reset',1.5,'red'],['dial',4,'red'],['green',5,'green']]){
    const d=row(label);
    eq([d.hand,d.phase,d.pace,d.paid,d.lamp,d.zoom],['right','free','still',paid,lamp,4]);
    for(const {count,hardware:h} of d.marks){
      const [a,b,c,e]=h.bounds;
      assert(a>=240&&b>=240&&c<400&&e<400);
      assert(count['hand: right']>0&&h.keep.reset>0&&h.keep.dial>0&&h.keep[lamp]>0);
      console.log('Surface',label,JSON.stringify([h.alone,h.glove,h.keep]));
      eq(h.glove[lamp],0);
    }
  }
}
async function replay(op){
  const f=await tools(),art=await paint(),pool=await load(),images=new Map(),sessions=[];
  eq(art.palette.other,'54657b');
  const scout=op==='scout',sets=scout?guide:runs;
  for(const [hand,key,poses] of sets){
    const cache=f.batches(),steps=new Map(poses.map(a=>scout?[a,[String(a),1]]:[a[0],a.slice(1)]));
    const feet=[],report=await trace(pool,hand,key,(q,p)=>{
      const k=q.b.steps;
      if(!scout&&k>=p.marks.go)feet.push([round(q.b.x),round(q.b.z),q.b.pace]);
      if(k===p.marks.start&&scout)console.log('Marks',hand,key,JSON.stringify(p.marks));
      if(!steps.has(k))return;
      const [label,zoom=1]=steps.get(k);steps.delete(k);
      const image=frame(f,art,q,key,cache,scout?160:size,zoom),d=image.notes;
      const pair=d.marks.map(({through,count:c,hardware:h})=>[through,c.head??0,c['way edge inside']??0,
        c['hand: '+hand]??0,h.keep.reset,h.keep.dial,h.keep[d.lamp],...h.bounds]);
      console.log('Eyes',key,hand,k,label,d.mode,d.pace,d.lamp,d.paid,JSON.stringify(pair));
      if(!scout){assert(!images.has(label));images.set(label,image);}
    });
    eq(steps.size,0,[...steps.keys()].join(' '));sessions.push([hand,key,hash(report)]);
    if(!scout)images.set('plan-'+key,await diagram(report,feet));
  }
  if(!scout)check(images);
  return {images,evidence:{renderer,sessions,runs,assets:pool.assets}};
}
export function plates(op,dest='out/work/plates526'){
  if(op==='labels'){for(const page of spec)console.log('Labels',page[0],labels(page).length);return;}
  if(['scout','eyes'].includes(op))return replay(op);
  return assemble(op,dest,spec,()=>replay());
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest,...args]=process.argv.slice(2);eq(args,[]);
  await plates(op,dest);
}
