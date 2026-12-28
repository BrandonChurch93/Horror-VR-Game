// R798. Read every step of the approach and lunge. The game draws
// the office metal front-sided. Also check the reverse of every local
// front triangle, without ever putting those copies into a picture.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {Box3} from 'three';
import {hash,sha} from './listener-walk.mjs';
import {stereo} from './matins-depth.mjs';
import {distances} from './parallax-depth.mjs';
import {solid} from './rebate-stall.mjs';
import {crossing} from './scuttle-scene.mjs';

const eq=assert.deepStrictEqual,N=640,rd=x=>+x.toFixed(6);
const faces=items=>items.flatMap(q=>q.faces);
const add=(o,k)=>o[k]=(o[k]??0)+1;
async function borrow(){
  await stereo();
  const url=new URL('./louvre-sight.mjs?grille',import.meta.url),src=readFileSync(url,'utf8');
  eq(sha(src),'79c83af389c2efd778e7f864ae93c05131b73b3cd1b47c0bef9b7b0b06346398');
  const hook='let x;export function initialize(d){x=d}export function load(u,c,n){return u===x.url?{format:"module",shortCircuit:true,source:x.code}:n(u,c)}';
  register('data:text/javascript,'+encodeURIComponent(hook),{data:{url:url.href,
    code:src+'\nexport {opening,panel,nearby,steel,picture};'}});
  return Promise.all([import(url.href),import('./redial-depth.mjs?reboot'),import('./redial-stills.mjs?reboot')]);
}
const [L,reader,art]=await borrow();
// Independent of projection. A recorded intersection needs an actual
// shared point on the two triangles, not a pair of overlapping boxes.
export function overlaps(q,front){
  const hands=q.world.filter(o=>['hand: left','hand: right','torch'].includes(o.name)).map(solid);
  const actor=q.actor.map(solid),hits={};
  function record(a,b){
    const hit=crossing(a,b);
    if(hit){assert(hit.point,a.name+'/'+b.name);hits[a.name+'/'+b.name]=hit.point;}
  }
  for(const a of [...actor,...hands])record(a,front);
  for(const a of actor)if(['jaw','head'].includes(a.name))for(const b of hands)record(a,b);
  return hits;
}
function study(raw,which,world,steel,grid,control){
  const eye=raw.lenses[which],units=faces(raw.actor),cast=distances(eye,units);
  const only=distances(eye,units.filter(f=>f.name==='head'));
  const against=list=>distances(eye,list,cast.bounds);
  const hard=against(world),plate=against(steel),grip=against(faces(raw.grip));
  const pass=grid?L.panel(eye,grid,N):()=>1;
  const [l,t,r,b]=cast.bounds;
  let area=0,visible=0;
  const m={solo:0,own:0,steel:0,other:0,grip:0,black:0,fringe:0,clear:0};
  const seen={},leak={},total={},lost={};
  for(let y=t;y<=b;y++)for(let x=l;x<=r;x++){
    const i=y*N+x;
    if(!cast.owner[i]){assert(!only.owner[i]);continue;}
    const name=cast.names[cast.owner[i]],head=name==='head',d=cast.depth[i];
    const wall=hard.depth[i]>=d,obstacle=hard.names[hard.owner[i]];
    const shield=plate.depth[i]>=d,g=grip.owner[i],a=pass(i);
    if(only.owner[i]){m.solo++;if(!head)m.own++;}
    if(head){
      assert(only.owner[i]);
      if(wall){if(shield)m.steel++;else m.other++;}
      else if(g)m.grip++;
      else if(a===0)m.black++;
      else if(a<1)m.fringe++;
      else m.clear++;
    }
    area++;add(total,name);
    if(wall)add(lost,obstacle);
    else if(g)add(lost,'grip');
    else if(a<1)add(lost,a?'rim':'mask');
    else{visible++;add(seen,name);if(shield)add(leak,name);}
  }
  eq(m.solo,m.own+m.steel+m.other+m.grip+m.black+m.fringe+m.clear);
  eq(m.clear,seen.head??0);
  eq(area,visible+Object.values(lost).reduce((s,v)=>s+v,0));
  // Cross-check against the older whole-scene renderer on saved marks.
  if(control)eq([area,visible,seen],[control.out.projected,control.out.visible,control.out.seen]);
  return {area,visible,seen,lost,total,leak,m};
}
export function scanner(){
  const cache=new WeakMap(),batch=reader.batches(),panels=new WeakMap();
  return (ctx,{pixels=false,check=false}={})=>{
    const {k,phase,elapsed,state:s}=ctx,fade=rd(s.veil.dark);
    const raw=reader.snapshot(ctx,batch,false),grid=raw.pane?L.opening(ctx):null;
    eq([raw.overlay.length,!!grid],[0,s.hide.on]);
    if(grid)eq(grid.gap,.01);
    const metal=raw.world.find(o=>o.name==='office_metal');
    if(!panels.has(metal)){
      const steel=L.steel(raw),front=steel.filter((_,j)=>!(j%2));
      panels.set(metal,{steel,face:solid({name:'front',faces:front,
        box:new Box3().setFromPoints(front.flatMap(f=>f.tri))})});
    }
    const {steel,face}=panels.get(metal),world=L.nearby(raw,cache);
    const images=[],controls=[];
    const eyes=raw.lenses.map((_,e)=>{
      const hard=pixels||check?reader.readEye(raw,e):null;
      if(hard)controls.push({mask:hard.out.mask,bounds:hard.out.bounds.head??null});
      if(pixels){
        eq(fade,0);
        images.push(grid?L.picture(reader,art,raw,e,grid,hard):art.eyePixels(hard));
      }
      return study(raw,e,world,steel,grid,hard);
    });
    const row={step:k,phase,elapsed,fade,slot:grid?.y.slice(1,5).map(rd)??null,
      eyes,contacts:overlaps(raw,face),view:hash(raw.lenses),actor:hash(raw.actor.map(q=>q.world.elements))};
    const pair=pixels?art.together(...images):null;
    return {row,pair,controls};
  };
}
export function ranges(rows,fn){
  const spans=[];
  for(const r of rows)if(fn(r)){
    const i=r.phase==='night'?r.step:r.elapsed;
    if(spans.at(-1)?.[1]===i-1)spans.at(-1)[1]=i;
    else spans.push([i,i]);
  }
  return spans;
}
