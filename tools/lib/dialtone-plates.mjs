// R796. Observe the headset cameras during title-started controller
// runs. No seeking, new lights, lens substitution or game writes.
// node tools/lib/dialtone-plates.mjs labels|framing
// node --max-old-space-size=3900 tools/lib/dialtone-plates.mjs write|read|delivered out/work/plates553
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {register} from 'node:module';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {round,xyz,V} from './scuttle-scene.mjs';
import {fixtures,seal} from './dialtone-room.mjs';
import {input,run,id} from './dialtone-check.mjs';

const eq=assert.deepStrictEqual,n=640,inside='way edge inside';
const total=o=>Object.values(o).reduce((a,b)=>a+b,0);
export const renderer='Seed 19. Opaque stereo depth in inspection colours from both replayed eyes. Includes the exit mask and grip. The tablet is the feed surface, not its image or type. No WebGL lighting, glass, display timing or hardware claim.';
export const spec=[
  [1772,'Right grip exit from the sentry box and sprint to the office recorder in stereo depth',[
    ['push','Sentry box   /   Push to leave','Stereo depth   ·   32164',false],
    ['court','Sprint through the court','Stereo depth   ·   32774',false],
    ['restart','Right hand   /   Hold Restart','Stereo depth   ·   33360',false]]],
  [1773,'Two presses on Restart and Camera 3 back on the tablet in stereo depth',[
    ['miss','After 5 mm   /   Still offline','Depth 4x   ·   33601',true],
    ['fix','After 8 mm   /   Repaired','Depth 4x   ·   33601',false],
    ['camera','Camera 3   /   Feed requested','Stereo depth   ·   4:40 AM',false]]],
  [1774,'Facing Restart or looking back at the Statue on the same step in stereo depth',[
    ['ahead','Facing the recorder','Stereo depth   ·   36600',false],
    ['turn','Same step   /   Look back','Stereo depth   ·   36600',true],
    ['struck','Statue   /   Caught at Restart','Depth   ·   0.30 s into catch',true]]],
  [1775,'Looking back at the Listener on the delayed sprint to the office in stereo depth',[
    ['sprint','Office doorway   /   Look back','Stereo depth   ·   37500',false],
    ['close','Listener   /   Closing in','Stereo depth   ·   37560',true],
    ['caught','Listener   /   The lunge','Depth   ·   0.40 s into catch',true]]]
];
const plans=[
  ['run',{32164:'push',32774:'court',33360:'restart',33601:'fix',33707:'camera'}],
  ['shallow',{33601:'miss'}],['stone',{36600:'ahead'}],
  ['turn',{36600:'turn',catch18:'struck'}],
  ['rear',{37500:'sprint',37560:'close',catch24:'caught'}]
];
// The same observers as the earlier J11 run. Expose the three functions
// on private module URLs; keep their source and assertions pinned.
async function expose(part,digest,names){
  const url=new URL('./redial-'+part+'.mjs?dialtone',import.meta.url);
  const code=readFileSync(url,'utf8');eq(sha(code),digest);
  const hook='let x;export function initialize(d){x=d}export function load(u,c,n){return u===x.url?{format:"module",shortCircuit:true,source:x.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(hook),{data:{url:url.href,code:code+'\nexport {'+names+'};'}});
  return import(url.href);
}
const crop=[278,292,160,4];
function pixels(src,detail){
  if(!detail)return src;
  const [x,y,w,z]=crop;
  eq([w*z,src.length],[n,n*n*3]);assert(x>=0&&y>=0&&x+w<=n&&y+w<=n);
  const out=Buffer.alloc(src.length);
  for(let v=0;v<n;v++)for(let u=0;u<n;u++){
    const i=((y+Math.floor(v/z))*n+x+Math.floor(u/z))*3;
    out.set(src.subarray(i,i+3),3*(v*n+u));
  }
  return out;
}
const count=(a,key)=>a.count[key]??0;
const pose=q=>hash([q.lenses,q.actor.map(a=>a.faces.map(f=>f.tri))]);
export const summary=a=>[a.k,a.age,a.guard,a.at,a.mode,a.grip,a.recorder,
  a.pair.map(t=>[t.projected,t.visible,...['head','ear0','ear1','hand: left',inside,'restart','ring J11',
    a.signal,'lens','feed'].map(k=>count(t,k))])];
function observe(ctx,api,batch,key,row){
  const {game,b,vr,state:s,k,age,phase}=ctx;
  const role=side=>Array.from(vr.session.session.inputSources)
    .find(q=>q.gamepad===vr.input.wish.pads[side])?.handedness;
  eq([s.settings.light,s.settings.mirrored,role('left'),role('right')],['left',[-1,-1],'right','left']);
  eq([phase,s.hide.on,s.veil.dark],[age===null?'night':'caught',row==='push',0]);
  const actor=key==='rear'?2:0,rig=game.creatures.rigs[actor],mode=actor?'wait':'locker';
  const shot=()=>api.depth.snapshot({...ctx,rig,mode,api:ctx.pool.api},batch,false);
  const q=shot(),before=pose(q),detail=row==='miss'||row==='fix';
  const pair=[],eyes=[];
  for(const i of [0,1]){
    const data=api.depth.readEye(q,i),full=api.art.eyePixels(data),rgb=pixels(full,detail);
    const {projected,visible,blocked,count,bounds,mask,rays,over,tablet,aperture}=data.out;
    eq([total(count),visible+total(blocked),sha(data.mask)],[n*n,projected,mask]);
    const depth=sha(Buffer.from(data.depth.buffer,data.depth.byteOffset,data.depth.byteLength));
    pair.push({mask,depth,rgb:sha(rgb),full:sha(full),count,bounds,projected,visible,blocked,
      rays:rays.length,over,tablet,aperture});
    eyes.push(rgb);
  }
  eq(pose(shot()),before);
  const c=game.session.creature(actor,0),g=s.way.cur,w=game.tablet.words();
  const h=s.fix.pieces.J11,j=game.session.night.jobs[2];
  const notes={source:'stereo depth',k,age,phase,body:b.phase,pace:b.pace,freeHand:role('left'),light:s.settings.light,
    lightOn:ctx.torch.on,guard:[b.x,b.z].map(round),yaw:round(b.yaw),pitch:round(b.pitch),pad:hash(ctx.row),
    actor,mode:c.mode,at:[c.x,c.z].map(round),distance:round(Math.hypot(c.x-b.x,c.z-b.z)),
    root:xyz(V().setFromMatrixPosition(rig.root.matrixWorld)),pose:before,lenses:hash(q.lenses),
    grip:g?[g.code,g.mode,g.held,g.spent,round(g.d)]:null,prompt:b.prompt,
    words:w?[w.camera,w.clock,w.lines,w.noPicture]:null,signal:q.signal,
    recorder:[j.prog,j.fixedAt,h.broken,h.use,round(-1000*h.parts[0].value)],
    tip:s.fix.hand.tip?.map(round)??null,crop:detail?crop:null,pair};
  return {notes,pixels:api.art.together(...eyes)};
}
export async function study(){
  const f=await fixtures(),api={};
  api.depth=await expose('depth','f46f5863284482a0c7223ccd28eb263962b67dcdbe7d7c18371f0f2b2aa6cb5b','snapshot,readEye,batches');
  api.art=await expose('stills','ad58ebab4ec0e98b8b9f8cc914047c7b53b0b84fb07d5edcad6a082c5af2abfa','eyePixels,together,palette');
  eq(Object.keys(api.depth.id),Object.keys(api.art.palette));
  const images=new Map(),sessions=[],rows=spec.flatMap(s=>s[2].map(r=>r[0]));
  for(const [key,targets] of plans){
    const p=input(key),batch=api.depth.batches(),name=id(p);
    const {r,trace:t}=await run(f,p,ctx=>{
      const row=targets[ctx.age===null?ctx.k:'catch'+ctx.age];if(!row)return;
      assert(!images.has(row));
      const {notes:a,pixels}=observe(ctx,api,batch,key,row),trace=hash([name,a]);
      images.set(row,{pixels,notes:{run:name,trace,...a}});
      console.log('Eye',row,trace,sha(pixels),JSON.stringify(summary(a)));
      if(a.crop)console.log('Detail',row,JSON.stringify(a.pair.map(e=>e.bounds)));
    });
    for(const tag of Object.values(targets))assert(images.has(tag),'Missing view '+tag);
    sessions.push([name,hash(r),r.inputs,hash(t),r.events,r.changes,r.jobs,r.stop]);
  }
  eq(images.size,rows.length);
  const get=k=>images.get(k).notes;
  const shots=rows.map(row=>{
    const a=get(row);return [row,a.run,a.k,a.trace,sha(images.get(row).pixels)];
  });
  const a=get('ahead'),b=get('turn'),x=get('miss'),y=get('fix');
  eq([a.k,a.guard,a.at,a.mode],[b.k,b.guard,b.at,'chase']);assert.notEqual(a.lenses,b.lenses);
  eq([x.k,x.lenses,x.guard,x.tip,x.pad,x.crop],[y.k,y.lenses,y.guard,y.tip,y.pad,y.crop]);
  eq([x.recorder.slice(0,4),y.recorder.slice(0,4),y.signal],[[0,-1,true,false],[8,560,false,false],'green']);
  eq(get('camera').words,[3,'4:40 AM',['4:40 AM    Camera 3 of 9: Armour hall','Nothing broken right now.'],null]);
  eq(get('push').grip,['H11','out',true,true,.15]);
  eq(get('restart').recorder.slice(0,4),[3.75,-1,true,true]);
  for(const i of [0,1]){
    const eye=row=>get(row).pair[i];
    // On the inside push the shell leaves only the overlaid grip
    // at the hand, not a view of the glove. Keep that missing view
    // as a finding. The very same physical right hand is visible
    // (logical left when the flashlight is swapped) at the recorder.
    eq(count(eye('push'),'hand: left'),0);
    eq(count(eye('push'),inside),[3383,3086][i]);
    assert(count(eye('push'),'mask')>0);
    assert(count(eye('restart'),'hand: left')>0&&count(eye('restart'),'restart')>0);
    assert(count(eye('camera'),'feed')>0&&!count(eye('camera'),'warning'));
    for(const k of ['turn','struck','close','caught'])assert(count(eye(k),'head')>0,k);
    for(const k of ['miss','fix']){
      const [x,y,w]=crop;
      for(const name of ['restart','lens',get(k).signal]){
        const box=eye(k).bounds[name];assert(box,k+' '+name);
        assert(box[0]>=x&&box[1]>=y&&box[2]<x+w&&box[3]<y+w,k+' '+name);
      }
    }
  }
  const evidence={renderer,hz,n,seal,palette:api.art.palette,crop,sessions,shots};
  console.log('Frames',hash(evidence),JSON.stringify(sessions.map(r=>r.slice(0,2))));
  return {images,evidence};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dest='out/work/plates553',...more]=process.argv.slice(2);eq(more,[]);
  if(op==='labels')spec.forEach(labels);
  else if(op==='framing')await study();
  else await assemble(op,dest,spec,study);
}
