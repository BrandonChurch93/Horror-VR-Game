// R795. No camera substitution, seek or moving the actor into shot.
// Compare the same controller run forward and turned, then the two
// adjacent torch cutoffs. Inspection colours, not a game render.
// node tools/lib/bastion-plates.mjs labels|framing
// node tools/lib/bastion-plates.mjs write|read|delivered out/work/plates552
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import * as T from 'three';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {round,xyz,V} from './scuttle-scene.mjs';
import {fixtures,seal} from './warder-room.mjs';
import {input,run,id} from './bastion-check.mjs';

const eq=assert.deepStrictEqual,n=640,inside='way edge inside';
const total=o=>Object.values(o).reduce((a,b)=>a+b,0);
export const renderer='Seed 19. Both replayed eyes, inspection colours on opaque surfaces. The box includes the hide mask and the inside grip. The camera feed and outage card are solid areas, not the text or feed pixels. Not game lighting or a headset recording.';
export const spec=[
  [1768,'Looking ahead and back at the Lamplighter on the same sprint in stereo depth',[
    ['ahead','Armour hall   /   Looking ahead','Stereo depth   ·   20950',false],
    ['look','Same stride   /   Looking back','Stereo depth   ·   20950',true]]],
  [1769,'Right glove on the sentry box and the escape after the early switch in stereo depth',[
    ['take','Sentry box   /   Right grip','Stereo depth   ·   21115',false],
    ['pull','201 mm   /   Door opens','Stereo depth   ·   21134',false],
    ['safe','Hidden   /   It is still searching','Stereo depth   ·   21235',true]]],
  [1770,'One step later on the flashlight and the Lamplighter catch in stereo depth',[
    ['found','Light off   /   Spotted again','Stereo depth   ·   21091',false],
    ['strike','Caught on the way in','Depth   ·   0.30 s into catch',true],
    ['end','Lamplighter   /   Before black','Depth   ·   1.40 s into catch',true]]],
  [1771,'Camera 3 at the outage and the view from the sentry box in stereo depth',[
    ['feed','4:26 AM   /   Camera 3 selected','Stereo depth   ·   31935',false],
    ['card','No picture   /   Security office','Stereo depth   ·   31936',true],
    ['clear','Tablet down   /   Still hidden','Stereo depth   ·   32105',false]]]
];
// Expose the pinned observers without editing their source files or
// loading the isolated settings variant. The stand-ins stay animated.
async function expose(part,digest,names){
  const url=new URL('./'+part+'.mjs?bastion',import.meta.url);
  const text=readFileSync(url,'utf8');eq(sha(text),digest);
  const loader='let x;export function initialize(d){x=d}export function load(u,c,n){return u===x.url?{format:"module",shortCircuit:true,source:x.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(loader),{
    data:{url:url.href,code:text+'\nexport {'+names+'};'}
  });
  return import(url.href);
}
const pose=q=>hash([q.lenses,q.actor.map(o=>o.world.elements)]);
const count=(p,k)=>p.count[k]??0;
export const summary=a=>[a.k,a.age,a.mode,a.guard,a.at,a.distance,a.lightOn,a.grip,
  a.pair.map(p=>[p.projected,p.visible,...['head','bulb','jaw','hand: left','way edge',inside,'feed','warning','mask'].map(k=>count(p,k))])];

// The reusable J11 observer expects the full court and its own room
// set. Here take only meshes actually submitted in the seven-room run.
// Keep the opaque tablet, shell and inside edge as three separate passes.
function boxShot(ctx,api,batch){
  const {scene,cameras,state:s,game}=ctx,rig=game.creatures.rigs[1],cast=api.hall.creature(rig,false);
  const pane=api.box.aperture(ctx),plate=game.tablet.group,world=[],actor=[],grip=[],overlay=[];
  const card=['frame','feed','strip','warning','tiles'],wm=new T.Matrix4();
  const names=new Set(['way panel','way edge','hand: left','hand: right']);
  function take(o,w,i){
    if(!w.determinant())return;
    let group=world,tag=o.name;
    if(o.parent===plate){
      const j=plate.children.indexOf(o);tag=card[j];assert(tag);
      eq([o.material.depthFunc,o.renderOrder],[T.AlwaysDepth,j===0?1000:j===3?1002:1001]);
      group=overlay;
    }else if(tag===inside)group=grip;
    else if(cast.has(o)){
      // The box palette distinguishes the face and jaw. Leave the
      // whole rest of the Lamplighter, including its stalk, in body ink.
      const part=cast.get(o);tag=['head','jaw'].includes(part)?part:'body';group=actor;
    }else if(tag==='copies: torch metal')tag='torch';
    else if(!names.has(tag)&&!/^(armour|office|lobby|corridor)_/.test(tag))tag='other';
    group.push(batch(o,w,tag,i));
  }
  scene.traverseVisible(o=>{
    if(!o.isMesh||!o.material.visible||o.isInstancedMesh&&!o.count)return;
    const m=o.material;
    if(o.name===inside){
      assert(pane&&o.renderOrder===998&&m.transparent&&m.opacity===1&&!m.depthWrite&&!m.depthTest);
      assert(V().setFromMatrixPosition(o.matrixWorld).distanceTo(V(...s.way.inner))<1e-6);
    }else if(!m.depthWrite)return;
    else assert(m.depthTest&&!m.transparent&&m.opacity===1,o.name);
    assert(!Array.isArray(m)&&m.side===T.FrontSide&&!m.alphaTest&&!m.polygonOffset&&!m.displacementMap,o.name);
    if(o.isInstancedMesh)for(let i=0;i<o.count;i++){o.getMatrixAt(i,wm);take(o,wm.premultiply(o.matrixWorld),i);}
    else take(o,o.matrixWorld,-1);
  });
  eq(actor.length,cast.size);eq(grip.map(b=>b.name),s.way.inner?[inside]:[]);
  eq(pane?.length??0,s.hide.on?12:0);
  const have=world.map(o=>o.name);
  for(const part of ['hand: left','hand: right','torch','armour_wood','armour_metal','armour_plaster','armour_floor'])
    eq(have.filter(k=>k===part).length,1,part);
  eq([have.includes('way edge'),have.includes('way panel')],[!!s.way.bar,!!s.way.panel]);
  eq(overlay.map(o=>o.name),plate.visible?card.filter(tag=>tag!==(plate.children[3].visible?'feed':'warning')):[]);
  const lenses=cameras.map((c,i)=>{
    eq([c.name,c.viewport.toArray(),c.far],[i?'right':'left',[i*n,0,n,n],140]);
    return {view:c.matrixWorld.toArray(),proj:c.projectionMatrix.toArray().map(Math.fround)};
  });
  const eyes=cameras.map(c=>V().setFromMatrixPosition(c.matrixWorld));
  assert(Math.abs(eyes[0].distanceTo(eyes[1])-.063)<1e-6);
  return {lenses,world,actor,pane,grip,overlay};
}

function project(ctx,api,batch){
  const {game,k,b,age,state:s,phase,vr}=ctx;
  const device=role=>Array.from(vr.session.session.inputSources)
    .find(q=>q.gamepad===vr.input.wish.pads[role])?.handedness;
  eq([s.settings.light,s.settings.mirrored,device('left'),device('right')],['left',[-1,-1],'right','left']);
  eq([s.hide.on,s.veil.dark],[phase==='night'&&b.phase==='hidden',0]);
  eq(phase,age===null?'night':'caught');
  const box=s.hide.on||phase==='night'&&s.way.cur?.code==='H11',rig=game.creatures.rigs[1];
  const shot=()=>box?boxShot(ctx,api,batch):api.hall.snapshot({...ctx,rig,mode:'walk',api:ctx.pool.api},batch);
  const raw=shot(),before=pose(raw),pair=[],eyes=[];
  for(const e of [0,1]){
    const scan=box?api.box.readEye(raw,e):api.hall.readEye(raw,e,n);
    const rgb=box?api.panel.eyePixels(scan):api.art.draw(scan,'hall');
    const {projected,visible,blocked,count,bounds,mask,rays,over,tablet,aperture}=scan.out;
    eq([total(count),visible+total(blocked),sha(scan.mask)],[n*n,projected,mask]);
    const depth=sha(Buffer.from(scan.depth.buffer,scan.depth.byteOffset,scan.depth.byteLength));
    pair.push({mask,depth,rgb:sha(rgb),count,projected,visible,blocked,bounds,rays:rays.length,
      over:over??null,tablet:tablet??null,aperture:aperture??null});
    eyes.push(rgb);
  }
  eq(pose(shot()),before);
  const c=game.session.creature(1,0),g=s.way.cur,w=game.tablet.words();
  const notes={source:'stereo depth',k,age,phase,body:b.phase,pace:b.pace,freeHand:device('left'),light:s.settings.light,
    lightOn:ctx.torch.on,guard:[b.x,b.z].map(round),yaw:round(b.yaw),pitch:round(b.pitch),pad:hash(ctx.row),
    mode:c.mode,at:[c.x,c.z].map(round),distance:round(Math.hypot(c.x-b.x,c.z-b.z)),
    head:xyz(V().setFromMatrixPosition(rig.head.matrixWorld)),pose:before,lenses:hash(raw.lenses),
    grip:g?[g.code,g.mode,g.held,g.spent,round(g.d)]:null,prompt:b.prompt,
    words:w?[w.camera,w.clock,w.lines,w.noPicture]:null,palette:box?'box':'hall',pair};
  return {notes,pixels:api.art.together(...eyes)};
}
export async function study(){
  const f=await fixtures(),api={};
  api.hall=await expose('backtrack-depth','8327b1f317aa40cf9d9e85eb28ced6264396dc4b0105e645d9959593fb409f4c',
    'batches,creature,snapshot,readEye');
  api.art=await expose('backtrack-stills','c58743f22c3a1c31796463e44881867dbe352253e26ea1a4c01441a317854119','draw,together,palette');
  api.box=await expose('redial-depth','f46f5863284482a0c7223ccd28eb263962b67dcdbe7d7c18371f0f2b2aa6cb5b','aperture,readEye');
  api.panel=await expose('redial-stills','ad58ebab4ec0e98b8b9f8cc914047c7b53b0b84fb07d5edcad6a082c5af2abfa','eyePixels,palette');
  eq(Object.keys(api.box.id),Object.keys(api.panel.palette));
  const images=new Map(),sessions=[],rows=spec.flatMap(s=>s[2].map(r=>r[0]));
  // At the instant both grips fire the creature is behind the guard.
  // Keep the second identical pair as evidence, not a second picture.
  let witness;
  const plans=[
    ['early',{21115:'take',21134:'pull',21235:'safe',31935:'feed',31936:'card',32105:'clear'}],
    ['next',{21091:'found',21134:'witness',catch18:'strike',catch84:'end'}],
    ['look',{20950:'look'}],['ahead',{20950:'ahead'}]
  ];
  for(const [key,targets] of plans){
    const p=input(key),batch=api.hall.batches(),name=id(p);
    const {r,trace:t,log}=await run(f,p,ctx=>{
      const row=targets[ctx.age===null?ctx.k:'catch'+ctx.age];if(!row)return;
      assert(!images.has(row));
      const {notes:a,pixels}=project(ctx,api,batch),trace=hash([name,a]),rgb=sha(pixels);
      if(row==='witness'){
        eq(witness,undefined);assert(pixels.equals(images.get('pull').pixels));
        witness={run:name,trace,input:rgb,...a};
        console.log('Witness',row,trace,rgb,JSON.stringify(summary(a)));return;
      }
      images.set(row,{pixels,notes:{run:name,trace,...a}});
      console.log('Eye',row,trace,rgb,JSON.stringify(summary(a)));
    });
    for(const tag of Object.values(targets))assert(tag==='witness'?witness:images.has(tag),'Missing view '+tag);
    if(key==='next'){
      const k=images.get('found').notes.k-1;
      eq(log.beats.find(b=>b[0]===k).slice(0,5),[21090,'chase',true,false,false]);
    }
    sessions.push([name,hash(r),r.inputs,hash(t),r.events,r.changes,r.jobs,r.stop]);
  }
  eq(images.size,rows.length);
  const get=k=>images.get(k).notes;
  const shots=rows.map(row=>{
    const a=get(row);return [row,a.run,a.k,a.trace,sha(images.get(row).pixels)];
  });
  const a=get('ahead'),b=get('look'),u=get('pull'),v=witness;
  eq([a.k,a.at,a.mode,a.head],[b.k,b.at,'chase',b.head]);
  assert(Math.hypot(...a.guard.map((x,i)=>x-b.guard[i]))<2e-6);assert.notEqual(a.lenses,b.lenses);
  eq([u.k,u.guard,u.lenses,u.pad,u.grip],[v.k,v.guard,v.lenses,v.pad,v.grip]);
  eq(v.input,sha(images.get('pull').pixels));eq(v.pair.map(p=>p.rgb),u.pair.map(p=>p.rgb));
  eq([get('found').mode,get('found').lightOn,get('found').run],['chase',false,v.run]);
  eq([u.mode,v.mode,get('safe').body,get('strike').age,get('end').age],['search','chase','hidden',18,84]);
  eq([get('feed').words.at(-1),get('card').words.at(-1),get('clear').words],
    [null,['No picture.','The camera server is down.'],null]);
  for(const i of [0,1]){
    const eye=k=>get(k).pair[i];
    for(const row of ['take','pull'])assert(count(eye(row),'hand: left')>0,row);
    assert(count(v.pair[i],'hand: left')>0);
    for(const row of ['safe','feed','card','clear'])assert(count(eye(row),'mask')>0,row);
    eq([count(eye('feed'),'warning'),count(eye('card'),'feed')],[0,0]);
  }
  const evidence={renderer,hz,n,seal,palette:{hall:api.art.palette,box:api.panel.palette},sessions,shots,witness};
  console.log('Frames',hash(evidence),JSON.stringify(sessions.map(r=>r.slice(0,2))));
  return {images,evidence};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dest='out/work/plates552',...more]=process.argv.slice(2);eq(more,[]);
  if(op==='labels')spec.forEach(labels);
  else if(op==='framing')await study();
  else await assemble(op,dest,spec,study);
}
