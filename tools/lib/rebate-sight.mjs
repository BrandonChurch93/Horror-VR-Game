// R789. Same Touch Plus commands, game, Listener and pair of lenses
// for both readings. No image-space fixes and no change to the fade.
// node tools/lib/rebate-sight.mjs brush left 200
// node tools/lib/rebate-sight.mjs dash right 201
// node tools/lib/rebate-sight.mjs controls
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {hash,sha} from './listener-walk.mjs';
import {room,visit} from './baffle-room.mjs';
import {control} from './baffle-check.mjs';
import {id} from './riser-depth.mjs';
import {tools,V,points,xyz,props,crossing} from './scuttle-scene.mjs';
import {distances} from './parallax-depth.mjs';
import {tag,board,liners,shut,last,fit,solid,interrupted} from './rebate-stall.mjs';

const eq=assert.deepStrictEqual,n=640,round=x=>+x.toFixed(7),inside='way edge inside';
const poses=q=>hash([q.lenses,q.actor.map(a=>a.world.elements)]);
export const pulls=[['left',200],['left',201],['right',201]];
const short=[['left',199],['right',199],['right',200]];
const here=k=>k-3316;
const sum=(o,labels)=>labels.reduce((s,k)=>s+(o[k]??0),0);
export const material=[shut,tag,board,...liners];
const depth=d=>sha(Buffer.from(d.depth.buffer,d.depth.byteOffset,d.depth.byteLength));

// The original snapshot reads the Service cupboard's band. Read H23
// directly, from the real rendered triangles and submitted cameras.
// Only the constant-dim central opening, not the soft border.
function capture(ctx,api,cache){
  const {state:s,scene,b,k}=ctx,h=s.hide;
  if(!h.on)return api.snapshot(ctx,cache);
  // The engine negates yaw. Both signs of exactly zero are straight ahead.
  eq([h.i,h.aimed,h.byBand,h.corner,h.side,Math.abs(h.look),h.dim,h.at,h.place,b.phase],
    [22,false,true,null,null,0,.25,[36.5,1.62,38.6],[36.5,1.62,39.1],'hidden']);
  const m=scene.getObjectByName('xr hide'),a=m.material,g=m.geometry;
  eq([m.visible,m.renderOrder,a.side,a.transparent,a.depthWrite,a.depthTest,a.vertexColors],
    [true,997,T.DoubleSide,true,false,false,true]);
  const ix=Array.from(g.index.array.slice(72,78));eq(ix,[14,15,20,15,21,20]);
  const p=ix.map(i=>{
    assert(Math.abs(g.attributes.color.getW(i)-h.dim)<1e-6);
    return m.getVertexPosition(i,V()).applyMatrix4(m.matrixWorld);
  });
  for(const [j,x,y] of [[0,-h.left,-h.under],[1,h.right,-h.under],[2,-h.left,h.over],[4,h.right,h.over]])
    assert(p[j].distanceTo(V(...h.at).add(V(x,y,0)))<2e-6);
  const triangles=[p.slice(0,3),p.slice(3)],grip=[];
  const pane=[...triangles,...triangles.map(t=>[...t].reverse())].map(tri=>({tri,name:'pane'}));
  const opaque={traverseVisible(fn){
    scene.traverseVisible(o=>{
      if(o.name!==inside)return fn(o);
      const a=o.material;
      eq([o.renderOrder,a.transparent,a.visible,a.depthTest,a.depthWrite,a.side,a.opacity],
        [998,true,true,false,false,T.FrontSide,1]);
      assert(V().setFromMatrixPosition(o.matrixWorld).distanceTo(V(...s.way.inner))<1e-6);
      grip.push(cache(o,o.matrixWorld,inside,-1));
    });
  }};
  eq(!!s.way.inner,k!==3376);
  const snap=api.snapshot({...ctx,scene:opaque,state:{hide:{on:false},way:{inner:false}}},cache);
  eq(grip.length,Number(!!s.way.inner));return {...snap,pane,grip};
}

// Validate and colour only material that actually wins the depth
// test, never an occluded part of the Listener. Preserve a separate
// bit mask for the head samples lost to each piece of the stall.
export function layers(q,e,d){
  const lens=q.lenses[e],wood=q.world.flatMap(a=>a.faces.filter(f=>material.includes(f.name)));
  const pass=distances(lens,wood,null,n),head=distances(lens,q.actor.find(a=>a.name==='head').faces,null,n);
  const areas={},over={},surface=Buffer.alloc(n*n),lost=Buffer.alloc(n*n);
  const lookup=pass.names.map(k=>material.indexOf(k)+1);
  for(let i=0;i<surface.length;i++){
    if(!pass.owner[i]||d.mask[i]!==id.other||d.depth[i]!==pass.depth[i])continue;
    const j=pass.owner[i],k=pass.names[j];assert(lookup[j]);
    surface[i]=lookup[j];areas[k]=(areas[k]??0)+1;
    if(head.owner[i]){
      assert(pass.depth[i]>=head.depth[i]);
      over[k]=(over[k]??0)+1;lost[i]=lookup[j];
    }
  }
  for(const k of material)eq(over[k]??0,d.out.overHead[k]??0,k);
  return {surface,lost,evidence:{areas,over,key:sha(surface),blocked:sha(lost),depth:depth(d)}};
}
function summary({out:o}){
  const head=o.count.head??0,block=sum(o.overHead,material),hands=sum(o.overHead,props);
  return {head,block,hands,face:o.projected,actor:o.through,jaw:o.overHead.jaw??0,
    door:sum(o.overHead,[tag,board]),fixed:o.overHead[shut]??0,lining:sum(o.overHead,liners),
    empty:o.count.background??0,opening:o.opening,grip:o.count[inside]??0,mask:o.mask,rays:o.rays.length};
}
const packed=e=>[e.head,e.block,e.hands,e.fixed,e.lining,e.empty];
const compact=r=>[r.t,r.k,r.fade,r.deg,r.stock.map(packed),r.swing.map(packed)];
function contacts(raw,pair){
  const {panel,door,walls,still}=pair;
  const gear=raw.world.filter(a=>props.includes(a.name));
  const person=[...raw.actor,...gear].map(solid);
  const obstacles=[solid(still),solid(panel),...door.map(solid),...walls,
    ...raw.world.filter(o=>o.name==='rest_floor').map(solid)];
  const hits={};
  for(const [i,w] of obstacles.entries())for(const a of person){
    const hit=crossing(a,w);
    if(hit){
      const name=a.name+'/'+(i===1?'installed':i===2?'swing':w.name);
      hits[name]=hit;
    }
  }
  return hits;
}
function rollup(rows){
  const seen={},intervals={};
  for(const {t,hits} of rows)for(const [k,v] of Object.entries(hits)){
    seen[k]??={t,...v};const ranges=intervals[k]??=[],p=ranges.at(-1);
    if(p&&p[1]+1===t)p[1]=t;else ranges.push([t,t]);
  }
  return {intervals,seen};
}
export const selected=[-18,0,4,5,6,8,9,10,12,16,17,18,20,24,48,84];
export async function replay(f,api,key,hand,travel,only=null,save=null){
  assert(['brush','dash'].includes(key));
  const cache=api.batches(),rows=[],seen=[],resets=[];
  let frame;
  const run=await visit(f,hand,key,ctx=>{
    const {age,k,state:s}=ctx,t=age??here(k);
    if(age!==null&&age>=85){
      assert(!interrupted(ctx));eq(s.veil.dark,1);
      if(age===85||age===179){
        const raw=capture(ctx,api,cache),v=frame.compare(raw,ctx);
        assert(!v.active&&v.before===v.after&&frame.model.leaf.matrixWorld.equals(new T.Matrix4()));
        resets.push(age);
      }
      return;
    }
    if(t< -19||only&&!only.includes(t))return;
    eq([s.hide.on,!!s.way.inner],[false,false]);
    const raw=capture(ctx,api,cache),pose=poses(raw);
    frame??=fit(raw,ctx.scene.getObjectByName(shut),cache);
    const pair=frame.compare(raw,ctx),{before,after,active,angle}=pair;
    eq(active,t>=0);
    const stock=[0,1].map(e=>api.readEye(before,e,n)),swing=active?[0,1].map(e=>api.readEye(after,e,n)):stock;
    const hits=contacts(raw,pair);
    for(const [i,a] of stock.entries()){
      const b=swing[i];eq(a.out.projected,b.out.projected);
      eq(a.out.through+a.out.behind,b.out.through+b.out.behind);
      if(!active||!angle)eq(a.out,b.out);
      if(t===17){
        const base=api.readEye(raw,i,n);eq(base.out.mask,a.out.mask);eq(depth(base),depth(a));
        eq(base.out.overHead[shut]??0,sum(a.out.overHead,[shut,tag]));
      }
    }
    const row={t,k,pose,fade:round(s.veil.dark),deg:round(angle*180/Math.PI),eyes:points(raw).map(xyz),
      stock:stock.map(summary),swing:swing.map(summary),hits,
      traces:[stock,swing].map(a=>hash(a.map(d=>d.out)))};
    if(selected.includes(t)){
      const beforeInk=stock.map((d,e)=>layers(before,e,d)),afterInk=swing.map((d,e)=>layers(after,e,d));
      row.surfaces=[beforeInk,afterInk].map(a=>a.map(p=>p.evidence));
      save?.({ctx,row,pair,stock,swing,beforeInk,afterInk,model:frame.model});
      console.log('Pose',key,hand,travel,JSON.stringify(compact(row)),hash(row));
    }
    eq(poses(capture(ctx,api,cache)),pose);
    rows.push(row);seen.push([t,age,round(s.veil.cut),ctx.torch.on]);
  },travel);
  const result=control(run);eq(result.loss,true);
  eq(rows.map(r=>r.t),only??Array.from({length:104},(_,i)=>i-19));
  eq(resets,[85,179]);assert(!frame.model.root.parent);frame.model.dispose();
  const evidence={key,hand,travel,result,mesh:frame.evidence,poses:hash(rows.map(r=>r.pose)),
    count:rows.length,cadence:hash(seen),resets,title:run.screens.at(-1),seal:hash(rows)};
  if(!only){
    const lit=rows.filter(r=>r.t>=last),first=lit[0];
    eq(lit.length,68);eq(first.t,17);eq(last,run.clear);
    assert(lit.every(r=>r.fade===0&&r.deg===90));
    assert(rows.filter(r=>r.t>=-15&&r.t<0).every(r=>r.fade===1));
    const both=[0,1].map(i=>{
      const values=lit.map(r=>[r.stock[i],r.swing[i]]);
      const headGain=values.map(([a,b])=>b.head-a.head);
      const n=test=>values.filter(([a,b])=>test(a,b)).length;
      return {blockedBefore:n(a=>a.block),blockedAfter:n((_,b)=>b.block),
        improved:n((a,b)=>b.head>a.head),worse:n((a,b)=>b.head<a.head),empty:n((_,b)=>b.empty),
        hands:n((_,b)=>b.hands),low:Math.min(...headGain),high:Math.max(...headGain),
        first:values[0].map(packed),end:values.at(-1).map(packed)};
    });
    const contact=rollup(rows),inView=rollup(lit);
    const firstOver=i=>rows.find(r=>r.swing[i].head)?.t;
    const unlit=rows.filter(r=>r.t>=0&&r.t<last);
    const faded=[0,1].map(i=>unlit.filter(r=>r.swing[i].block>0).map(r=>r.t));
    const totals=rows.reduce((s,r)=>s+sum(r.stock[0],['rays'])+r.stock[1].rays+
      (r.t>=0?r.swing[0].rays+r.swing[1].rays:0),0);
    Object.assign(evidence,{both,firstOver:[0,1].map(firstOver),faded,contact,crossed:inView.intervals,rays:totals,
      matched:hash(rows.map(r=>[r.t,r.pose,r.eyes,r.fade,r.stock.map(x=>x.face)]))});
    if(key==='brush'){
      eq(evidence.poses,'e168e5c6ada221a8921b3440de98fa17fb47750da5dd8244e94d8ad02c638a1f');
      eq(first.stock.map(a=>[a.head,a.block]),[[49951,14052],[49999,14073]]);
    }
    console.log('Result',hash(evidence),JSON.stringify(evidence));
  }
  return {evidence,rows};
}

// Negative controls go through the same gate at EVERY rendered
// sample from the turn onward. Test the actual hide and grip in
// both eyes at arrival, during the fade, when clear and at the end.
export async function controls(f,api){
  const result=[];
  for(const key of ['brush','dash','wide','quiet']){
    const dark=key==='wide'||key==='quiet';
    for(const [hand,travel] of dark?[...pulls,...short]:short){
      const cache=api.batches(),views=[],ticks=[];
      let frame;
      const run=await visit(f,hand,key,ctx=>{
        const {k,age,state:s}=ctx;assert(!interrupted(ctx));eq(age,null);
        ticks.push([k,s.hide.on,s.way.inner,round(s.veil.dark)]);
        if(!(s.hide.on?[3376,3377,3393,4066]:[3298,3316,4066]).includes(k))return;
        const raw=capture(ctx,api,cache);
        frame??=fit(raw,ctx.scene.getObjectByName(shut),cache);
        const p=frame.compare(raw,ctx);assert(!p.active&&p.before===p.after);
        const tests=[0,1].map(e=>{
          const a=api.readEye(raw,e,n),b=api.readEye(p.after,e,n);
          eq(a.out.mask,b.out.mask);eq(depth(a),depth(b));
          if(s.hide.on){
            assert(a.out.opening>0&&a.out.opening<n*n);
            eq((a.out.count[inside]??0)>0,!!s.way.inner);
          }
          return [a.out.opening,a.out.count[inside]??0,a.out.mask,depth(a)];
        });
        views.push([k,round(s.veil.dark),tests]);
      },travel);
      frame.model.dispose();
      const check=control(run);eq(check.loss,false);
      eq(views.map(a=>a[0]),check.hidden?[3298,3316,3376,3377,3393,4066]:[3298,3316,4066]);
      const row={key,hand,travel,check,ticks:ticks.length,off:hash(ticks),views:hash(views),
        frames:views.length,first:views.find(r=>r[0]===3393)?.[2].map(v=>v.slice(0,2))??null};
      result.push(row);console.log('Control',hash(row),JSON.stringify(row));
    }
  }
  eq([result.length,result.filter(a=>a.check.hidden).length],[18,6]);
  console.log('Controls',hash(result),result.length,result.reduce((s,r)=>s+r.frames,0),result.reduce((s,r)=>s+r.ticks,0));
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [key='brush',hand='left',travel='200',...extra]=process.argv.slice(2);eq(extra,[]);
  const api=await tools(),f=await room();
  if(key==='controls')await controls(f,api);
  else await replay(f,api,key,hand,Number(travel));
}
