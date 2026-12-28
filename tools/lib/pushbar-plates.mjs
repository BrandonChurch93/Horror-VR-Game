// R791. The left push and the installed and trial views at one instant,
// then three stick choices from that same trial position.
// node tools/lib/pushbar-plates.mjs labels|framing
// node tools/lib/pushbar-plates.mjs write|read|delivered out/work/plates548
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {fixtures} from './pushbar-game.mjs';
import {plan} from './pushbar-replay.mjs';
import {play} from './vernier-replay.mjs';
import {tools,paint,points,xyz} from './scuttle-scene.mjs';
import {id} from './riser-depth.mjs';
import {distances} from './parallax-depth.mjs';
import {assemble,labels} from './alms-plates.mjs';

const eq=assert.deepStrictEqual,n=640;
export const renderer='Middle stall, Restrooms. Left grip and left stick, 60 steps per second. Opaque depth in both simulated eyes with inspection colours, not game lighting, prompts or headset footage.';
export const spec=[
  [1755,'Left hand push from inside the middle stall before and after in stereo depth',[
    ['push','Left grip   /   150 mm push','Stereo depth   ·   3439',false],
    ['miss','Installed   /   Still hidden','Stereo depth   ·   3525',true],
    ['free','Trial   /   Back in the room','Stereo depth   ·   3525',false]]],
  [1756,'One metre left forward or right after leaving the stall in stereo depth',[
    ['west','Stick left   /   One metre','Stereo depth   ·   3585',false],
    ['ahead','Forward   /   One metre','Stereo depth   ·   3585',false],
    ['east','Stick right   /   One metre','Stereo depth   ·   3585',false]]]
];
// Reuse R789's checks on the actual H23 hide mesh and draw order.
// No swinging front, cutaway, rearranged scene or new camera.
async function readStall(){
  const url=new URL('./rebate-sight.mjs?pushbar',import.meta.url);
  const source=readFileSync(url,'utf8');
  eq(sha(source),'606ab39f038c70a025414c62aac97fc9027b71a49431d2712e4198ac00d355e6');
  const loader='let m;export function initialize(x){m=x}export function load(u,c,next){'+
    'return u===m.url?{format:"module",shortCircuit:true,source:m.source}:next(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(loader),
    {data:{url:url.href,source:source+'\nexport {capture};'}});
  return (await import(url.href)).capture;
}
const inside='way edge inside';
const colour={rest_wood:[151,105,73],rest_metal:[129,156,166],
  rest_plaster:[119,137,142],rest_floor:[80,114,126]};
// Inspect the position of the actual glove without drawing it over
// the shell. The depth reader excludes the whole soft border, so this
// measures only the central window, not what the eye sees in the dark.
function atGrip(q,e,d){
  const name='hand: left',hand=q.world.filter(a=>a.name===name);
  eq(hand.length,1);
  const project=meshes=>distances(q.lenses[e],meshes.flatMap(a=>a.faces),null,n);
  const glove=project(hand),full=project([...q.world,...q.actor]);
  let masked=0,underBar=0;
  for(let i=0;i<n*n;i++)if(glove.owner[i]){
    eq(full.names[full.owner[i]],name);
    eq(glove.depth[i],full.depth[i]);
    if(d.mask[i]===id.mask)masked++;
    else {eq(d.mask[i],id[inside]);underBar++;}
  }
  eq([masked,underBar],e?[2862,1624]:[2321,1543]);
  eq(d.out.count[name]??0,0);
  return {projected:masked+underBar,masked,underBar};
}
function eye(q,e,api,art,key){
  const d=api.readEye(q,e,n),pixels=art.eyePixels(d);
  const {count,mask,opening,overHead,projected,through,rays}=d.out;
  // Keep the independent depth and label checks. Only tint the nearest
  // Restrooms triangles, never the mask, grip, hand or hidden samples.
  const hit=distances(q.lenses[e],q.world.flatMap(a=>a.faces),null,n);
  const materials={};
  for(let i=0;i<n*n;i++){
    if(d.mask[i]!==id.other)continue;
    eq(d.depth[i],hit.depth[i]);
    const name=hit.names[hit.owner[i]],tint=colour[name];
    if(!tint)continue;
    const light=pixels[3*i+2]/123;
    for(let j=0;j<3;j++)pixels[3*i+j]=Math.round(tint[j]*light);
    materials[name]=(materials[name]??0)+1;
  }
  const metres=sha(Buffer.from(d.depth.buffer,d.depth.byteOffset,d.depth.byteLength));
  const glove=key==='push'?atGrip(q,e,d):null;
  return {pixels,meta:{mask,depth:metres,rgb:sha(pixels),count,materials,opening,projected,overHead,through,rays,glove}};
}
export async function study(){
  const f=await fixtures(),api=await tools(),art=await paint(),capture=await readStall();
  const images=new Map(),sessions=[],shots=[];
  const takes=[
    ['stock','forward150',f.stock,{3525:'miss'}],
    ['trial','forward150',f.trial,{3439:'push',3525:'free',3585:'ahead'}],
    ['west','west150',f.trial,{3585:'west'}],
    ['east','east150',f.trial,{3585:'east'}]
  ].map(([run,key,host,watch])=>({run,program:plan('left',key),host,watch}));
  // The comparison uses identical plans all the way to the end.
  // All three stick choices share the same packets through step 3525.
  eq(takes[0].program,takes[1].program);
  function prefix(rows){
    eq(rows.slice(0,2).map(r=>r.n),[0,hz]);
    let step=0;
    for(const [i,r] of rows.entries()){
      if(i>=2)step+=r.n;
      if(step===3525)return rows.slice(0,i+1);
      assert(step<3525);
    }
    assert.fail('missing matched sample');
  }
  const lead=prefix(takes[0].program.rows);
  for(const {program} of takes)eq(prefix(program.rows),lead);
  const pose=q=>hash([q.lenses,q.actor.map(a=>a.world.elements)]);
  function watch(run,choice){
    const batch=api.batches();
    return ctx=>{
      const {k,age,b,state:s,phase}=ctx;
      const key=choice[age===null?k:'+'+age];if(!key)return;
      assert(!images.has(key));
      const hidden=['miss','push'].includes(key);
      eq([s.veil.dark,s.hide.on,!!s.way.inner,phase],[0,hidden,hidden,'night']);
      if(key==='push'){
        const c=s.way.cur;
        eq([c.code,c.mode,c.d,c.held,c.spent,s.way.inner],['H23','out',.15,true,true,[36.35,1.32,38.6]]);
        assert(Math.hypot(...b.hand.map((v,i)=>v-c.handle[i]))<1e-6);
      }
      const q=capture(ctx,api,batch),before=pose(q),eyes=[0,1].map(e=>eye(q,e,api,art,key));
      const pixels=art.together(...eyes.map(d=>d.pixels)),pair=eyes.map(d=>d.meta);
      const info={run,k,age,phase,body:b.phase,hidden,calls:s.way.pulses,
        anchor:[b.x,b.z],eyes:points(q).map(xyz),pose:before,lenses:hash(q.lenses),pair};
      const after=capture(ctx,api,batch);eq(before,pose(after));eq(after.lenses,q.lenses);
      for(const a of pair){
        eq(Object.values(a.count).reduce((s,x)=>s+x,0),n*n);
        eq(!!a.opening,hidden);eq(!!a.count[inside],hidden);
        if(key==='push')assert(a.glove.projected>0&&a.count[inside]>0);
      }
      const trace=hash(info);
      console.log('Eye',key,trace,sha(pixels),JSON.stringify([k,age,b.phase,info.calls,info.anchor,
        pair.map(p=>[p.count,p.opening,p.rays.length])]));
      images.set(key,{pixels,notes:{source:'stereo depth',trace,...info}});
      shots.push([key,run,k,age,trace,sha(pixels)]);
    };
  }
  for(const {run,program,host,watch:cuts} of takes){
    const r=await play(host,program,watch(run,cuts)),stock=run==='stock';
    eq(r.calls,stock?[[3298,'in']]:[[3298,'in'],[3439,'out']]);
    eq(r.events,[[3375,'hide','H23']]);eq(r.steps,4066);
    eq(r.finish,stock?['hidden',22,36500,39100]:
      ['free',-1,run==='west'?35500:run==='east'?37500:36500,run==='trial'?36950:37950]);
    sessions.push([run,hash(r),r.inputs,r.calls,r.events,r.changes]);
  }
  eq(shots.map(a=>a[0]),['miss','push','free','ahead','west','east']);
  const get=key=>images.get(key).notes;
  eq(get('miss').anchor,get('push').anchor);
  eq(get('miss').lenses,get('push').lenses);
  eq([get('push').calls,get('miss').calls,get('free').calls],[2,1,2]);
  eq([get('push').body,get('miss').body,get('free').body],['hidden','hidden','free']);
  const at=key=>get(key).anchor.map(x=>Math.round(1000*x));
  eq(at('miss'),[36500,39100]);eq(at('free'),[36500,37950]);
  for(const key of ['west','ahead','east']){
    eq([get(key).k,get(key).body,get(key).calls],[3585,'free',2]);
    eq(Math.hypot(...at(key).map((x,i)=>x-at('free')[i])),1000);
  }
  eq(['west','ahead','east'].map(at),[[35500,37950],[36500,36950],[37500,37950]]);
  const evidence={renderer,palette:art.palette,colour,common:hash(lead),frames:lead.length,sessions,shots};
  console.log('Frames',hash(evidence),JSON.stringify(sessions.map(r=>r.slice(0,2))));
  return {images,evidence};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dest='out/work/plates548',...more]=process.argv.slice(2);eq(more,[]);
  if(op==='labels')spec.forEach(labels);
  else if(op==='framing')await study();
  else await assemble(op,dest,spec,study);
}
