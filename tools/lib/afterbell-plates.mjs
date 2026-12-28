// R793. Project the actual scene at the observed controller frames.
// node tools/lib/afterbell-plates.mjs labels|framing
// node tools/lib/afterbell-plates.mjs write|read|delivered out/work/plates550
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {tools,paint,points,xyz,V,round} from './scuttle-scene.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {fixtures} from './torchpass-game.mjs';
import {route} from './afterbell-input.mjs';
import {run} from './afterbell-check.mjs';

const eq=assert.deepStrictEqual,n=640,inside='way edge inside';
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
export const renderer='Seed 19. Both simulated eyes, opaque depth with the central hiding opening and grip. Inspection colours, not gameplay lighting, text, a browser capture or a headset recording.';
export const spec=[
  [1760,'Looking ahead and back at the Listener on the same sprint in stereo depth',[
    ['ahead','Facing the cupboard','Stereo depth   ·   8880',false],
    ['back','Same stride   /   Looking back','Stereo depth   ·   8880',false],
    ['brake','Slowing down   /   Last step','Stereo depth   ·   8940',true]]],
  [1761,'Three routes from the Workshop at the same instant in stereo depth',[
    ['early','Early sprint   /   In cover','Stereo depth   ·   8950',false],
    ['quiet','Sneaking   /   On patrol','Stereo depth   ·   8950',false],
    ['late','Late sprint   /   In pursuit','Stereo depth   ·   8950',true]]],
  [1762,'The Listener stand-in at the cupboard turn and during the catch in stereo depth',[
    ['turn','Late sprint   /   Cupboard turn','Stereo depth   ·   8985',true],
    ['strike','Caught   /   Lunge','Depth   ·   0.30 s into catch',true]]],
  [1763,'Right grip on the Riser cupboard and the five metre escape in stereo depth',[
    ['pull','Second pull   /   Right glove','Stereo depth   ·   9705',false],
    ['push','After the alert   /   Pushing out','Stereo depth   ·   17275',false],
    ['west','Five metres back down the lane','Stereo depth   ·   17580',false]]]
];

const pose=q=>hash([q.lenses,q.actor.map(a=>a.world.elements)]);
export const summary=a=>[a.k,a.age,a.mode,a.body,a.guard,a.listener,a.distance,a.lightOn,
  a.pair.map(t=>[t.projected,t.count.head??0,t.through,t.count['hand: left']??0,
    t.count['way edge']??0,t.count[inside]??0,t.opening])];
function project(ctx,api,batch,art){
  const {b,game,k,state:s,phase,age,vr}=ctx;
  const hidden=b.phase==='hidden',pads=vr.input.wish.pads;
  const device=role=>Array.from(vr.session.session.inputSources)
    .find(q=>q.gamepad===pads[role])?.handedness;
  eq([s.settings.light,s.settings.mirrored,device('left'),device('right')],['left',[-1,-1],'right','left']);
  eq([s.veil.dark,b.tablet,game.tablet.group.visible,s.hide.on,!!s.way.inner],[0,false,false,hidden,hidden]);
  eq(phase,age===null?'night':'caught');
  const shot=api.snapshot(ctx,batch),initial=pose(shot),eyes=[],pair=[];
  for(const e of [0,1]){
    const scan=api.readEye(shot,e,n),raw=art.eyePixels(scan);
    const {count,opening,through,projected,overHead,mask,rays}=scan.out;
    eq([sum(count),!!opening,!!count[inside]],[n*n,hidden,hidden]);
    eq(projected,(count.head??0)+sum(overHead));
    const depth=sha(Buffer.from(scan.depth.buffer,scan.depth.byteOffset,scan.depth.byteLength));
    pair.push({mask,depth,rgb:sha(raw),count,opening,through,projected,overHead,rays:rays.length});
    eyes.push(raw);
  }
  // Geometry checks are observers. Do not bend the rig, move a camera,
  // turn on a light, remove the grille or advance the simulation to draw.
  eq(initial,pose(api.snapshot(ctx,batch)));
  const actor=game.session.creature(2,0),g=s.way.cur;
  const notes={source:'stereo depth',k,age,phase,body:b.phase,light:s.settings.light,
    guard:[b.x,b.z].map(round),listener:[actor.x,actor.z].map(round),
    distance:round(Math.hypot(actor.x-b.x,actor.z-b.z)),mode:game.session.night.C[2].mode,
    head:xyz(V().setFromMatrixPosition(shot.actor.find(a=>a.name==='head').world)),
    freeHand:device('left'),mirrored:s.settings.mirrored,lightOn:ctx.torch.on,
    grip:g?[g.mode,g.held,g.spent,round(g.d*1000)]:null,pulses:s.way.pulses,
    eyes:points(shot).map(xyz),pose:initial,lenses:hash(shot.lenses),pair};
  return {notes,pixels:art.together(...eyes)};
}

export async function study(){
  const f=await fixtures(),api=await tools(),art=await paint();
  const images=new Map(),sessions=[],rows=spec.flatMap(s=>s[2].map(r=>r[0]));
  const plans=[
    ['ahead',{8880:'ahead'}],
    ['brake',{8880:'back',8940:'brake'}],
    ['sprint',{8950:'early'}],
    ['quiet',{8950:'quiet',9705:'pull',17275:'push',17580:'west'},'right','same'],
    ['burst',{8950:'late',8985:'turn','catch18':'strike'}]
  ];
  for(const [key,targets,hand='left',action='switch'] of plans){
    const p=route(hand,key,action),batch=api.batches(),id=[key,hand,action].join(':');
    const {r,trace:t}=await run(f,p,ctx=>{
      const row=targets[ctx.age===null?ctx.k:'catch'+ctx.age];
      if(!row)return;
      assert(!images.has(row));
      const {notes:a,pixels}=project(ctx,api,batch,art);
      const trace=hash([id,a]),rgb=sha(pixels);
      images.set(row,{pixels,notes:{run:id,trace,...a}});
      console.log('Eye',row,trace,rgb,JSON.stringify(summary(a)));
    });
    for(const name of Object.values(targets))assert(images.has(name),'No submitted view for '+name);
    sessions.push([id,hash(r),r.inputs,hash(t),r.events,r.changes,r.jobs,r.stop]);
  }
  eq(images.size,rows.length);
  const get=k=>images.get(k).notes;
  const shots=rows.map(row=>{
    const a=get(row);return [row,a.run,a.k,a.trace,sha(images.get(row).pixels)];
  });
  const a=get('ahead'),b=get('back');
  eq([a.k,a.guard,a.listener,a.mode,a.eyes.at(-1)],[b.k,b.guard,b.listener,'hunt',b.eyes.at(-1)]);
  assert.notEqual(a.lenses,b.lenses);
  // The Listener is behind the player, not hidden by the game. Require
  // the head itself in each eye on the reverse view, not just an ear.
  for(const e of [0,1]){
    eq([a.pair[e].projected,a.pair[e].through],[0,0]);
    for(const name of ['back','brake','quiet','late','turn','strike']){
      const view=get(name).pair[e];
      assert(view.count.head>0&&view.through>=view.count.head,name);
    }
    for(const [name,edge] of [['pull','way edge'],['push',inside]]){
      const {count}=get(name).pair[e];
      assert(count[edge]>0&&count['hand: left']>0,name);
    }
  }
  eq(get('early').listener,get('quiet').listener);
  eq(rows.filter(row=>get(row).lightOn),['strike']);
  eq(['early','quiet','late'].map(k=>{const s=get(k);return [s.k,s.body,s.mode];}),
    [[8950,'hidden','patrol'],[8950,'free','patrol'],[8950,'free','hunt']]);
  eq([get('pull').grip,get('push').grip,get('west').guard],
    [['in',true,true,200],['out',true,true,150],[43.95,11.65]]);
  eq([get('turn').k,get('strike').age],[8985,18]);
  const evidence={renderer,hz,n,palette:art.palette,sessions,shots};
  console.log('Frames',hash(evidence),JSON.stringify(sessions.map(r=>r.slice(0,2))));
  return {images,evidence};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dest='out/work/plates550',...more]=process.argv.slice(2);eq(more,[]);
  if(op==='labels')spec.forEach(labels);
  else if(op==='framing')await study();
  else await assemble(op,dest,spec,study);
}
