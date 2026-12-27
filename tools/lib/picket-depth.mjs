// R772. Replay lenses and posed meshes. Count actual front surfaces,
// the three H11 openings, the tablet in its opaque pass, then the
// inside grip. Not WebGL colour, darkness, text, audio or frame rate.
// node tools/lib/picket-depth.mjs left pad 21915 22036 31936
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,sha} from './listener-walk.mjs';
import {tools,round} from './scuttle-scene.mjs';
import {capture} from './strips-depth.mjs';
import {distances} from './parallax-depth.mjs';
import {trace,load} from './picket-route.mjs';

const eq=assert.deepStrictEqual,size=640;
// These two earlier readers are pinned controls, not editable imports.
// Expose only their pure functions under private module URLs.
async function expose(part,digest,names){
  const url=new URL('./redial-'+part+'.mjs?picket',import.meta.url);
  const code=readFileSync(url,'utf8');eq(sha(code),digest);
  const hook='let x;export function initialize(d){x=d}export function load(u,c,n){return u===x.url?{format:"module",shortCircuit:true,source:x.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(hook),{data:{url:url.href,code:code+'\nexport {'+names+'};'}});
  return import(url.href);
}
const card=['frame','feed','strip','warning','tiles'];
function overlay(q,cache){
  const g=q.tablet.group;
  if(!g.visible)return [];
  const dead=g.children[3].visible;
  eq([g.children.length,g.children[1].visible],[5,!dead]);
  if(q.b.tablet)eq(dead,!!q.tablet.words().noPicture);
  const out=[];
  g.traverseVisible(o=>{
    if(!o.isMesh)return;
    const j=g.children.indexOf(o),m=o.material;assert(card[j]);
    eq([m.visible,m.depthWrite,m.depthTest,m.transparent,m.depthFunc,m.side,o.renderOrder],
      [true,true,true,false,T.AlwaysDepth,T.FrontSide,j===0?1000:j===3?1002:1001]);
    out.push(cache(o,o.matrixWorld,card[j],-1));
  });
  eq(out.map(r=>r.name),card.filter(n=>n!==(dead?'feed':'warning')));
  return out;
}
// Leave all nine Listener meshes in the scene even when measuring
// the Statue. Move just the skinned batch, without rebaking its pose.
function statue(raw,mesh,sculpt){
  const other=raw.actor.map(r=>({...r,name:'other',faces:r.faces.map(f=>({...f,name:'other'}))}));
  const [batch,...extra]=raw.world.filter(r=>r.g===mesh.geometry);
  assert(batch&&batch.world.equals(mesh.matrixWorld));eq([extra.length,other.length],[0,9]);
  const count=list=>list.reduce((n,r)=>n+r.faces.length,0),before=count([...raw.world,...raw.actor]);
  raw.world=[...raw.world.filter(r=>r!==batch),...other];
  raw.actor=[sculpt(mesh,batch.world,()=>batch)];
  eq(count([...raw.world,...raw.actor]),before);
}

function panes(raw,i,d,id){
  const lens=raw.lenses[i],head=raw.actor.flatMap(o=>o.faces.filter(f=>f.name==='head'));
  assert(head.length);
  const solo=distances(lens,head),band=raw.pane&&distances(lens,raw.pane);
  const windows={},seenHead={},actor=new Set(raw.actor.flatMap(o=>o.faces.map(f=>id[f.name])));
  assert(!actor.has(undefined));
  let projectedHead=0,visible=0;
  for(let j=0;j<d.mask.length;j++){
    if(solo.owner[j])projectedHead++;
    const code=d.mask[j];if(!actor.has(code))continue;
    const hole=band?band.names[band.owner[j]]:'free';assert(hole);
    windows[hole]=(windows[hole]??0)+1;visible++;
    if(code===id.head){
      assert(solo.owner[j]);seenHead[hole]=(seenHead[hole]??0)+1;
    }
  }
  eq(visible,d.out.visible);eq(Object.values(seenHead).reduce((n,v)=>n+v,0),d.out.seen.head??0);
  return {projectedHead,windows,seenHead};
}

export function features(d){
  // The two mesh names describe duties, not physical hands. With a
  // left flashlight, hands.js mirrors the same models. Count the glove
  // that takes the handle first, then the lamp glove and lamp separately.
  return d.marks.map(m=>[m.projected,m.visible,m.seen.head??0,(m.seen.ear0??0)+(m.seen.ear1??0),
    m.count['way edge']??0,m.count['way edge inside']??0,m.count['hand: left']??0,
    m.count.warning??m.count.feed??0,m.count.strip??0,m.count.tiles??0,m.blocked.mask??0,
    m.count['hand: right']??0,m.count.torch??0]);
}
export async function stereo(){
  const f=await tools();
  const a=await expose('depth','f46f5863284482a0c7223ccd28eb263962b67dcdbe7d7c18371f0f2b2aa6cb5b','aperture,sculpt,readEye');
  const art=await expose('stills','ad58ebab4ec0e98b8b9f8cc914047c7b53b0b84fb07d5edcad6a082c5af2abfa','eyePixels,together,palette');
  eq(Object.keys(a.id),Object.keys(art.palette));
  return function setup(){
    const cache=f.batches();
    return function frame(q,p,key,t,{pixels=true}={}){
      const {scene,hide,actors,hand,b,way,tablet,session:s,headMotion:h}=q,k=b.steps;
      const hidden=b.phase==='hidden',stone=k>=30601,index=stone?0:2;
      assert(k>=p.marks.start&&!s.over);eq([hide.state.on,b.torch,h.dark],[hidden,false,0]);
      if(hidden)eq([b.hidden,hide.state.i,s.night.P.hidden,!!hide.state.corner],[10,10,10,true]);
      // R738 receives exactly the world's opaque triangles. Do not
      // change visibility or parenting while observing the session.
      const solids={traverseVisible(fn){scene.traverseVisible(o=>{
        if(o.parent!==tablet.group)fn(o);
      });}};
      const shell=()=>a.aperture({scene,state:{hide:hide.state}});
      const raw=capture(f,{...q,scene:solids},cache,shell,t.hidden);
      raw.overlay=overlay(q,cache);
      eq([raw.pane?.length??0,raw.grip.length],[hidden?12:0,+(hidden&&k!==t.hidden)]);
      const rig=actors.rigs[index];
      if(stone)statue(raw,rig.root.getObjectByName('the Statue, one mesh'),a.sculpt);
      for(const name of ['armour_wood','armour_plaster','armour_floor','armour_metal'])
        eq(raw.world.filter(o=>o.name===name).length,1);
      const data=[0,1].map(i=>a.readEye(raw,i));
      const marks=data.map((d,i)=>{
        eq(sha(d.mask),d.out.mask);
        return {...d.out,...panes(raw,i,d,a.id)};
      });
      const w=way.state(),g=w.cur,at=rig.root.position;
      const notes={source:'stereo depth',n:size,posture:p.posture,motion:[round(h.lean),round(h.rise),round(h.dark)],
        key,step:k,time:s.night.t,hand,phase:b.phase,pace:b.pace,who:s.night.C[index].id,
        mode:s.night.C[index].mode,guard:[b.x,b.z],at:at.toArray(),distance:round(Math.hypot(at.x-b.x,at.z-b.z)),
        pose:hash(raw.actor.map(o=>o.faces.map(f=>f.tri))),lenses:raw.lenses,head:q.row.head,yaw:round(b.yaw),pitch:round(b.pitch),
        pane:raw.pane?hash(raw.pane):null,controller:hash(q.row),words:tablet.words(),prompt:b.prompt,
        grip:g?[g.code,g.mode,g.open,g.held,g.spent,round(g.d)]:null,marks};
      return {notes,pixels:pixels?art.together(...data.map(d=>art.eyePixels(d))):null};
    };
  };
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,key,...steps]=process.argv.slice(2);
  const pool=await load(),make=await stereo(),frame=make(),wanted=new Set(steps.map(Number));
  assert(wanted.size>0&&wanted.size===steps.length);
  const result=await trace(pool,hand,key,(q,p,name,t)=>{
    if(!wanted.delete(q.b.steps))return;
    const {notes:d}=frame(q,p,name,t,{pixels:false});
    console.log('Eyes',hand,name,d.step,d.phase,d.mode,d.distance,JSON.stringify(features(d)),
      JSON.stringify(d.marks.map(m=>[m.projectedHead,m.windows,m.seenHead,m.over])));
  });
  eq(wanted.size,0);
  console.log('Session',hand,key,hash(result));
}
