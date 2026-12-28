// R790. One successful input, two quiet outcomes at exactly the same
// time, the push back out, and a separate catch with the installed wood.
// node tools/lib/vernier-plates.mjs labels|framing
// node tools/lib/vernier-plates.mjs write|read|delivered out/work/plates547
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {hash,sha,hz} from './listener-walk.mjs';
import {fixtures} from './vernier-game.mjs';
import {plan,play} from './vernier-replay.mjs';
import {visit} from './baffle-room.mjs';
import {tools,paint,points,xyz} from './scuttle-scene.mjs';
import {id} from './riser-depth.mjs';
import {distances} from './parallax-depth.mjs';
import {assemble,labels} from './alms-plates.mjs';

const eq=assert.deepStrictEqual,n=640;
export const renderer='Restrooms, middle stall. Simulated right-hand inputs at 60 steps per second. Both submitted lenses; opaque depth with inspection colours, the central hiding opening and the exit grip. No game lighting, text overlay or headset recording. The Listener is a stand-in.';
export const spec=[
  [1753,'The same right hand pull outside and inside the middle stall in stereo depth',[
    ['pull','Right glove   /   200 mm pull','Stereo depth   ·   3298',false],
    ['miss','Installed   /   Still outside','Stereo depth   ·   3410',true],
    ['safe','Trial   /   Inside the stall','Stereo depth   ·   3410',false]]],
  [1754,'Quiet exit and the Listener catch on a separate noisy approach in stereo depth',[
    ['push','Quiet   /   151 mm push out','Stereo depth   ·   3439',false],
    ['free','One metre back in the room','Stereo depth   ·   3585',false],
    ['caught','Noisy run   /   Caught on entry','Stereo depth   ·   +24',true]]]
];
// Reuse R789's checks on the actual H23 hide mesh and draw order.
// No swinging front, cutaway, rearranged scene or new camera.
async function readStall(){
  const url=new URL('./rebate-sight.mjs?vernier',import.meta.url);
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
function eye(q,e,api,art){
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
  return {pixels,meta:{mask,depth:metres,rgb:sha(pixels),count,materials,opening,projected,overHead,through,rays}};
}
export async function study(){
  const f=await fixtures(),api=await tools(),art=await paint(),capture=await readStall();
  const images=new Map(),sessions=[],shots=[];
  const outside=plan('right','centre'),full=plan('right','escape');
  // Match every packet from title to the frame used for both outcomes.
  function prefix(rows){
    eq(rows.slice(0,2).map(r=>r.n),[0,hz]);
    let step=0;
    for(const [i,r] of rows.entries()){
      if(i>=2)step+=r.n;
      if(step===3410)return rows.slice(0,i+1);
      assert(step<3410);
    }
    assert.fail('missing matched sample');
  }
  const lead=prefix(outside.rows);eq(lead.length,495);eq(lead,prefix(full.rows));
  const pose=q=>hash([q.lenses,q.actor.map(a=>a.world.elements)]);
  function watch(run,choice){
    const batch=api.batches();
    return ctx=>{
      const {k,age,b,state:s,phase}=ctx;
      const key=choice[age===null?k:'+'+age];if(!key)return;
      assert(!images.has(key));
      const hidden=['safe','push'].includes(key);
      eq([s.veil.dark,s.hide.on,!!s.way.inner,phase],[0,hidden,hidden,key==='caught'?'caught':'night']);
      const q=capture(ctx,api,batch),before=pose(q),eyes=[0,1].map(e=>eye(q,e,api,art));
      const pixels=art.together(...eyes.map(d=>d.pixels)),pair=eyes.map(d=>d.meta);
      const info={run,k,age,phase,body:b.phase,hidden,calls:s.way.pulses,
        anchor:[b.x,b.z],eyes:points(q).map(xyz),pose:before,lenses:hash(q.lenses),pair};
      const after=capture(ctx,api,batch);eq(before,pose(after));eq(after.lenses,q.lenses);
      for(const a of pair){
        eq(Object.values(a.count).reduce((s,x)=>s+x,0),n*n);
        eq(!!a.opening,hidden);eq(!!a.count[inside],hidden);
        if(key==='caught')assert(a.count.head>0&&a.projected>=a.count.head);
      }
      const trace=hash(info);
      console.log('Eye',key,trace,sha(pixels),JSON.stringify([k,age,b.phase,info.calls,info.anchor,
        pair.map(p=>[p.count,p.opening,p.rays.length])]));
      images.set(key,{pixels,notes:{source:'stereo depth',trace,...info}});
      shots.push([key,run,k,age,trace,sha(pixels)]);
    };
  }
  const a=await play(f.stock,outside,watch('stock',{3410:'miss'}));
  const b=await play(f.trial,full,watch('trial',{3298:'pull',3410:'safe',3439:'push',3585:'free'}));
  const c=await visit(f.trial,'right','brush',watch('brush',{'+24':'caught'}),200);
  eq([a.calls,b.calls,c.calls],[[],[[3298,'in'],[3439,'out']],[[3298,'H23','in']]]);
  eq([a.events,b.events,c.events],[[],[[3375,'hide','H23']],
    [[3180,'bump','N32'],[3180,'hunt','listener'],[3315,'caught','listener']]]);
  eq([b.finish,c.stop,c.report.caughtBy,c.report.endT],[['free',-1,36500,36950],3316,'listener',3315/hz]);
  eq([a.steps,b.steps],[4066,4066]);
  eq(shots.map(a=>a[0]),['miss','pull','safe','push','free','caught']);
  const get=key=>images.get(key).notes;
  eq(get('miss').anchor,get('pull').anchor);
  eq([get('miss').calls,get('safe').calls,get('push').calls,get('free').calls],[0,1,2,2]);
  eq([get('miss').body,get('safe').body,get('push').body,get('free').body],['free','hidden','hidden','free']);
  eq(get('safe').anchor,get('push').anchor);
  eq(get('safe').lenses,get('push').lenses);
  eq(Math.round(get('free').anchor[1]*1000),36950);
  for(const [i,u] of [a,b,c].entries())
    sessions.push([['stock','trial','brush'][i],hash(u),u.inputs,u.calls,u.events,u.changes]);
  const evidence={renderer,palette:art.palette,colour,common:hash(lead),frames:lead.length,sessions,shots};
  console.log('Frames',hash(evidence),JSON.stringify(sessions.map(r=>r.slice(0,2))));
  return {images,evidence};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dest='out/work/plates547',...more]=process.argv.slice(2);eq(more,[]);
  if(op==='labels')spec.forEach(labels);
  else if(op==='framing')await study();
  else await assemble(op,dest,spec,study);
}
