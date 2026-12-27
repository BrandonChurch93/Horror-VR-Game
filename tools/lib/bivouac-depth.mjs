// R761. The opaque Armour hall and the three actual H11 apertures.
// A diagnostic palette, not an estimate of game illumination. Preserve
// depth and the two overlay passes. Do not look at a creature for the player.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {register} from 'node:module';
import {hash,sha} from './listener-walk.mjs';
import {tools,paint,round} from './scuttle-scene.mjs';
import {capture} from './strips-depth.mjs';
import {distances} from './parallax-depth.mjs';
import {id} from './riser-depth.mjs';
import {source} from './bivouac-room.mjs';

const eq=assert.deepStrictEqual,eye=640;
// Same read-only module exposure as postern-fixture. The trial is a
// different URL: the installed control always uses the stock module.
async function expose(url,code){
  const hook='let d;export function initialize(x){d=x}export function load(u,c,n){return u===d.url?{format:"module",shortCircuit:true,source:d.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(hook),{data:{url:url.href,code}});
  return import(url.href);
}
export async function trial(pool){
  const url=new URL('../../src/xr/way.js?bivouac',import.meta.url);
  const {makeWay}=await expose(url,source('trial'));
  assert(makeWay!==pool.api.makeWay);
  return {...pool,api:{...pool.api,makeWay}};
}
// R738 has nine actor channels. Reuse the same depth and ray reader,
// but label this night's moving mesh, not the Listener. The two hand
// channels carry the Statue's bronze hands; for the Lamp, stalk + bulb.
const stone={body:'body',head:'head','hands 0':'ear0','hands 1':'ear1',
  'arms 0':'front0','arms 1':'front1','legs 0':'rear0','legs 1':'rear1'};
const lamp={body:'body','lower neck':'body','upper neck':'body',head:'head',jaw:'jaw',maw:'jaw',
  stalk:'ear0',bulb:'ear1','arm 0':'front0','arm 1':'front1','leg 0':'rear0','leg 1':'rear1'};
const relabel=(item,name)=>({...item,name,faces:item.faces.map(a=>({...a,name}))});
function isolate(raw,selected,sculpt){
  // Keep all nine Listener parts in the opaque pass, including any
  // occlusion they cause. Change labels only, never the triangle order
  // within the measured actor or the world positions of any corner.
  const other=raw.actor.map(o=>relabel(o,'other'));
  const members=new Set(selected.keys()),before=[...raw.actor,...raw.world];
  assert([...members].every(o=>raw.world.includes(o)));
  raw.actor=[...selected].map(([o,n])=>{
    if(n!=='statue')return relabel(o,lamp[n]);
    // sculpt checks the three bone indices and weights of every face.
    // Give it the existing, freshly skinned, uncached batch.
    const item=sculpt(selected.mesh,o.world,()=>o);
    return {...item,faces:item.faces.map(a=>({...a,name:stone[a.name]}))};
  });
  raw.world=[...raw.world.filter(o=>!members.has(o)),...other];
  assert(raw.actor.every(o=>o.faces.every(f=>id[f.name]>=id.body&&id[f.name]<=id.rear1)));
  const size=list=>list.reduce((n,o)=>n+o.faces.length,0);
  eq(size(before),size([...raw.actor,...raw.world]));
}
const inks={armour_floor:[67,90,108],armour_metal:[122,155,176],
  armour_plaster:[77,102,118],armour_wood:[167,119,84]};
// Change only the ink identifying a winning sample. Keep the relief
// and never colour through a nearer glove, glass framing or panel.
function tint(raw,i,d,pixels,hex){
  const room=raw.world.filter(o=>Object.hasOwn(inks,o.name));
  eq(room.map(o=>o.name).sort(),Object.keys(inks).sort());
  const pass=distances(raw.lenses[i],room.flatMap(o=>o.faces),null,eye);
  const edge=hex&&Buffer.from(hex,'hex'),used={};
  for(let j=0;j<d.mask.length;j++){
    const handle=d.mask[j]===id['way edge'];
    if(!handle&&(!pass.owner[j]||d.mask[j]!==id.other||pass.depth[j]!==d.depth[j]))continue;
    const name=handle?'way edge':pass.names[pass.owner[j]];
    const from=handle?[109,237,181]:[84,101,123],to=handle?edge:inks[name];assert(to);
    used[name]=(used[name]??0)+1;
    for(let c=0;c<3;c++){
      const m=j*3+c;pixels[m]=Math.min(255,Math.round(pixels[m]*to[c]/from[c]));
    }
  }
  eq(used['way edge']??0,d.out.count['way edge']??0);
  return used;
}
export const counts=a=>a.marks.map(m=>[m.through,m.count.head??0,m.count.ear0??0,m.count.ear1??0]);
export const bars=a=>a.marks.map(m=>[m.count['way edge']??0,m.count['way edge inside']??0,
  m.count['hand: left']??0,m.count['hand: right']??0]);
// Only the exposed part of the grip may determine a detail crop. Use
// the union across both eyes, never a different crop for each lens.
function bounds(pair){
  let x=eye,y=eye,r=-1,b=-1;
  for(const {mask} of pair)for(let j=0;j<mask.length;j++)if(mask[j]===id['way edge']){
    const u=j%eye,v=Math.floor(j/eye);
    x=Math.min(x,u);y=Math.min(y,v);r=Math.max(r,u);b=Math.max(b,v);
  }
  return r<0?null:[x,y,r,b];
}
export async function stereo(){
  const url=new URL('./redial-depth.mjs?bivouac',import.meta.url),code=read(url,'utf8');
  eq(sha(code),'f46f5863284482a0c7223ccd28eb263962b67dcdbe7d7c18371f0f2b2aa6cb5b');
  const {aperture,sculpt,creature}=await expose(url,code+'\nexport {aperture,sculpt,creature};');
  const f=await tools(),{eyePixels,together,palette}=await paint(),cache=f.batches();
  eq([palette.other,palette['way edge']],['54657b','6dedb5']);
  return function frame(q,p,n=eye){
    const {b,session:s,headMotion:h,scene,hide,actors,way}=q,k=b.steps;
    assert((n===160||n===eye)&&k>=33445&&!s.over);
    eq([b.tablet,q.tablet.group.visible,h.dark,b.torch],[false,false,0,false]);
    assert(['free','hidden'].includes(b.phase));
    const hidden=b.phase==='hidden',subject=hidden?1:0,rig=actors.rigs[subject];
    if(hidden)eq([b.hidden,hide.state.i,s.night.P.hidden,!!hide.state.corner],[10,10,10,true]);
    eq(hide.state.on,hidden);
    const cast=hidden?creature(rig,false):new Map([[rig.root.getObjectByName('the Statue, one mesh'),'statue']]);
    const selected=new Map();
    function label(o,w,name,i){
      const data=cache(o,w,name,i);
      if(cast.has(o)){
        assert(!selected.has(data));
        selected.set(data,cast.get(o));if(!hidden)selected.mesh=o;
      }
      return data;
    }
    const raw=capture(f,q,label,()=>hidden?aperture({scene,state:{hide:hide.state}}):null,p.hide===null?null:p.hide+1);
    eq([selected.size,raw.pane?.length??0],[hidden?12:1,hidden?12:0]);
    isolate(raw,selected,sculpt);
    const data=[0,1].map(i=>f.readEye(raw,i,n)),marks=data.map(x=>x.out);
    for(const [i,d] of data.entries())eq(sha(d.mask),marks[i].mask);
    const w=way.state(),edge=scene.getObjectByName('way edge');
    const hex=edge.visible?edge.material.color.getHexString():null;
    const rgb=n===eye?data.map(d=>eyePixels(d)):null;
    const colours=rgb?data.map((d,i)=>tint(raw,i,d,rgb[i],hex)):null;
    const c=w.cur;
    const notes={step:k,time:s.night.t,phase:b.phase,mode:s.night.C[subject].mode,actor:subject?'lamp':'statue',
      guard:[b.x,b.z],at:rig.root.position.toArray(),head:q.row.head,lenses:raw.lenses,
      pose:hash(raw.actor.map(o=>o.faces.map(a=>a.tri))),yaw:round(b.yaw),lean:round(h.lean),
      pane:raw.pane?hash(raw.pane):null,pad:hash(q.row),hand:b.hand.map(round),marks,colours,hex,
      barBounds:rgb?bounds(data):null,
      grip:c?[c.code,c.mode,c.open,c.held,c.spent,round(c.d)]:null,prompt:b.prompt};
    return {notes,pixels:rgb?together(...rgb):null};
  };
}
