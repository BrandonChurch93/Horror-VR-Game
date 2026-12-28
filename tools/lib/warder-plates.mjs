// R794. Replay the installed controls from the title. Each labelled
// row is a matched pair of depth reads from the original eye matrices.
// node tools/lib/warder-plates.mjs labels|framing
// node tools/lib/warder-plates.mjs write|read|delivered out/work/plates551
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {round,xyz,V} from './scuttle-scene.mjs';
import {fixtures,seal} from './warder-room.mjs';
import {input,run} from './warder-check.mjs';

const eq=assert.deepStrictEqual,n=640;
const total=o=>Object.values(o).reduce((a,b)=>a+b,0);
export const renderer='Seed 19. Two simulated eyes. Inspection colours on opaque surfaces, not game lighting, a browser image or a headset recording. Keypad details use the same 4x crop in each eye.';
export const spec=[
  [1764,'The Listener ahead on the walk and catching the sprint from behind in stereo depth',[
    ['walk','Walking   /   Listener ahead','Stereo depth   ·   18495',true],
    ['sprint','Separate sprint   /   Last stride','Stereo depth   ·   17940',false],
    ['strike','Caught from behind   /   Listener','Depth   ·   0.30 s into catch',true]]],
  [1765,'Right glove on 9 and the alarm after two Enter presses in stereo depth at 4x',[
    ['nine','Right glove   /   Holding 9','Depth 4x   ·   20356',false],
    ['shallow','Enter   /   5 mm left it red','Depth 4x   ·   20461',true],
    ['fixed','Enter   /   10 mm turned it green','Depth 4x   ·   20536',false]]],
  [1766,'Facing the keypad or turning toward the Lamplighter after the camera check in stereo depth',[
    ['panel','After cameras   /   Still facing west','Stereo depth   ·   20835',false],
    ['back','After cameras   /   Turning back','Stereo depth   ·   20835',true],
    ['off','No camera check   /   Same turn','Stereo depth   ·   20835',false]]],
  [1767,'The Lamplighter at the last step and lunging in the Armour hall in stereo depth',[
    ['last','Lamplighter   /   Last free step','Stereo depth   ·   20850',true],
    ['lunge','Caught   /   At the keypad','Depth   ·   0.30 s into catch',true]]]
];

// Reuse the pinned R739 surface classifier and painter without writing
// into any module. The eyes are those of the controller replay itself.
async function expose(part,digest,names){
  const url=new URL('./backtrack-'+part+'.mjs?warder',import.meta.url);
  const text=readFileSync(url,'utf8');eq(sha(text),digest);
  const loader='let x;export function initialize(d){x=d}export function load(u,c,n){return u===x.url?{format:"module",shortCircuit:true,source:x.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(loader),{
    data:{url:url.href,code:text+'\nexport {'+names+'};'}
  });
  return import(url.href);
}
const pose=q=>hash([q.lenses,q.actor.map(o=>o.world.elements)]);
const count=(p,k)=>p.count[k]??0;
export const summary=a=>[a.k,a.age,a.who,a.mode,a.guard,a.at,a.distance,a.lightOn,a.signal,a.work,a.pressed,
  a.pair.map(p=>[p.projected,p.visible,...['head','bulb','ear0','maw','hand: left','ring J6',a.signal].map(k=>count(p,k))])];

function project(ctx,api,art,batch,idx,detail){
  const {game,k,b,age,state:s,phase,vr}=ctx,ear=idx===2;
  const device=role=>Array.from(vr.session.session.inputSources)
    .find(q=>q.gamepad===vr.input.wish.pads[role])?.handedness;
  eq([s.settings.light,s.settings.mirrored,device('left'),device('right')],['left',[-1,-1],'right','left']);
  eq([b.phase,b.hidden,b.tablet,game.tablet.group.visible,s.hide.on,s.veil.dark],['free',-1,false,false,false,0]);
  eq(phase,age===null?'night':'caught');
  const shot=()=>api.snapshot({...ctx,rig:game.creatures.rigs[idx],mode:ear?'quiet':'walk',api:ctx.pool.api},batch);
  const raw=shot(),before=pose(raw),pair=[],eyes=[];
  for(const e of [0,1]){
    const scan=api.readEye(raw,e,n),rgb=art.draw(scan,detail?'fixed':'hall');
    const {projected,visible,blocked,count,bounds,mask,rays}=scan.out;
    eq([total(count),visible+total(blocked),sha(scan.mask)],[n*n,projected,mask]);
    const depth=sha(Buffer.from(scan.depth.buffer,scan.depth.byteOffset,scan.depth.byteLength));
    pair.push({mask,depth,rgb:sha(rgb),count,projected,visible,blocked,bounds,rays:rays.length});
    eyes.push(rgb);
  }
  eq(pose(shot()),before);
  const c=game.session.creature(idx,0),j=game.session.night.jobs[1],pad=s.fix.pieces.J6;
  const notes={source:'stereo depth',k,age,phase,body:b.phase,pace:b.pace,freeHand:device('left'),light:s.settings.light,
    lightOn:ctx.torch.on,guard:[b.x,b.z].map(round),yaw:round(b.yaw),pitch:round(b.pitch),pad:hash(ctx.row),
    who:ear?'listener':'lamp',mode:c.mode,at:[c.x,c.z].map(round),distance:round(Math.hypot(c.x-b.x,c.z-b.z)),
    head:xyz(V().setFromMatrixPosition(raw.actor.find(a=>a.name==='head').world)),pose:before,lenses:hash(raw.lenses),
    crop:detail?art.crop:null,work:j.prog,signal:raw.signal,strobe:game.session.night.F.strobe,pressed:pad.pressed,
    turn:pad.turn,tip:s.fix.hand?.tip?.map(round)??null,prompt:b.prompt,pair};
  return {notes,pixels:art.together(...eyes)};
}

export async function study(){
  const f=await fixtures();
  const api=await expose('depth','8327b1f317aa40cf9d9e85eb28ced6264396dc4b0105e645d9959593fb409f4c',
    'batches,snapshot,readEye');
  const art=await expose('stills','c58743f22c3a1c31796463e44881867dbe352253e26ea1a4c01441a317854119',
    'draw,together,crop,palette');
  const images=new Map(),sessions=[],rows=spec.flatMap(s=>s[2].map(r=>r[0]));
  const plans=[
    ['turn',1,{20356:'nine',20461:'shallow',20536:'fixed',20835:'back',20850:'last',catch18:'lunge'}],
    ['walk',2,{18495:'walk'}],['run',2,{17940:'sprint',catch18:'strike'}],
    ['panel',1,{20835:'panel'}],['off',1,{20835:'off'}]
  ];
  for(const [key,idx,targets] of plans){
    const p=input(key),batch=api.batches(),id=[key,p.hand,p.action].join(':');
    const {r,trace:t}=await run(f,p,ctx=>{
      const row=targets[ctx.age===null?ctx.k:'catch'+ctx.age];
      if(!row)return;
      assert(!images.has(row));
      const {notes:a,pixels}=project(ctx,api,art,batch,idx,['nine','shallow','fixed'].includes(row));
      const trace=hash([id,a]),rgb=sha(pixels);
      images.set(row,{pixels,notes:{run:id,trace,...a}});
      console.log('Eye',row,trace,rgb,JSON.stringify(summary(a)));
    });
    for(const tag of Object.values(targets))assert(images.has(tag),'Missing view '+tag);
    sessions.push([id,hash(r),r.inputs,hash(t),r.events,r.changes,r.jobs,r.stop]);
  }
  eq(images.size,rows.length);
  const get=k=>images.get(k).notes;
  const shots=rows.map(row=>{
    const a=get(row);return [row,a.run,a.k,a.trace,sha(images.get(row).pixels)];
  });
  const a=get('panel'),b=get('back'),o=get('off');
  eq([a.k,a.guard,a.at,a.mode,a.head],[b.k,b.guard,b.at,'chase',b.head]);
  assert.notEqual(a.lenses,b.lenses);
  eq([b.k,b.guard,b.lenses,b.pad],[o.k,o.guard,o.lenses,o.pad]);
  assert.notDeepEqual(b.at,o.at);eq(o.mode,'patrol');
  eq(['nine','shallow','fixed'].map(k=>{
    const s=get(k);return [s.work,s.pressed,s.turn,s.strobe,s.signal];
  }),[[2.5,2,2,true,'dim'],[3,-1,3,true,'red'],[4,-1,-1,false,'green']]);
  eq(get('shallow').lenses,get('fixed').lenses);
  eq([get('strike').age,get('lunge').age,get('last').k],[18,18,20850]);
  for(const i of [0,1]){
    const eye=k=>get(k).pair[i];
    for(const row of ['panel','sprint'])eq(eye(row).projected,0);
    for(const row of ['walk','strike','back','last','lunge'])assert(eye(row).count.head>0,row);
    for(const row of ['nine','shallow','fixed']){
      const p=eye(row),signal=get(row).signal;
      assert(p.count['hand: left']>0&&p.count[signal]>0,row);
      eq(!!p.count['ring J6'],row!=='fixed',row);
    }
  }
  const evidence={renderer,hz,n,seal,palette:art.palette,crop:art.crop,sessions,shots};
  console.log('Frames',hash(evidence),JSON.stringify(sessions.map(r=>r.slice(0,2))));
  return {images,evidence};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dest='out/work/plates551',...more]=process.argv.slice(2);eq(more,[]);
  if(op==='labels')spec.forEach(labels);
  else if(op==='framing')await study();
  else await assemble(op,dest,spec,study);
}
