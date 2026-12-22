// R558. Inspect the geometry actually selected by makeWay, not a second
// implementation of it. Replays exercise real controller timing; the
// separate state matrix isolates switching, disappearance and boarding.
// node tools/lib/tree-xr-fold.mjs
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {engine} from './dock-throw-replay.mjs';
import {route,modes} from './tree-xr-route.mjs';
import {run} from './tree-xr-replay.mjs';
import {hash,map,rules,nav,world} from './listener-walk.mjs';
import {makeBody} from '../../src/game/body.js';
import {XR,readOptions} from '../../src/xr/numbers.js';

const eq=assert.deepEqual,W=XR.way,near=(a,b)=>assert(Math.abs(a-b)<1e-7,a+' versus '+b);
const mm=x=>Math.round(x*1e6)/1000;
function shape(panel,hand){
  panel.updateWorldMatrix(true,false);
  const g=panel.geometry,p=g.attributes.position,n=g.attributes.normal;
  eq([p.count,n.count,g.index.count,panel.material.map,panel.material.side],[36,36,60,null,T.FrontSide]);
  const nm=new T.Matrix3().getNormalMatrix(panel.matrixWorld);
  const vertices=Array.from({length:p.count},(_,i)=>new T.Vector3().fromBufferAttribute(p,i).applyMatrix4(panel.matrixWorld));
  const bounds=new T.Box3().setFromPoints(vertices),{min,max}=bounds;
  near(min.x,20.28);near(max.x,20.46);near(min.y,.8);near(max.y,1.31);
  const wide=panel.scale.x;
  near(max.z-min.z,wide);near(hand==='left'?max.z:min.z,hand==='left'?28.58:28.22);
  assert(min.z>28.21999&&max.z<28.58001);
  const welded=new Map(),edges=new Map();
  const ids=vertices.map(v=>{
    const key=v.toArray().map(mm).join(',');
    if(!welded.has(key))welded.set(key,welded.size);
    return welded.get(key);
  });
  let volume=0;
  for(let j=0;j<g.index.count;j+=3){
    const tri=[0,1,2].map(k=>g.index.getX(j+k));
    const [a,b,c]=tri.map(k=>vertices[k]);
    const normal=T.Triangle.getNormal(a,b,c,new T.Vector3());
    for(const [k,v] of tri.entries()){
      const saved=new T.Vector3().fromBufferAttribute(n,v).applyNormalMatrix(nm);
      near(normal.dot(saved),1);
      const x=ids[v],y=ids[tri[(k+1)%3]],edge=x+'_'+y;
      assert(x!==y&&!edges.has(edge));edges.set(edge,y+'_'+x);
    }
    volume+=a.clone().sub(min).dot(b.clone().sub(min).cross(c.clone().sub(min)))/6;
  }
  eq([welded.size,edges.size],[12,60]);
  for(const [k,v] of edges)eq(edges.get(v),k);
  near(volume,wide*(.51*.02+.16*.02));
  return {wide:mm(wide),x:[min.x,max.x].map(mm),y:[min.y,max.y].map(mm),
    z:[min.z,max.z].map(mm),litres:+(volume*1000).toFixed(6)};
}
function panels(way){
  const [p,b,i]=way.group.children;
  eq(way.group.children.map(x=>x.name),['way panel','way edge','way edge inside']);
  eq([p.geometry,b.geometry],[b.geometry,i.geometry]);
  eq([b.geometry.type,b.geometry.attributes.position.count,b.geometry.index.count],['BoxGeometry',24,36]);
  return [p,b,i];
}
function observe(api,mode){
  const plan=route(mode),{hand}=plan,seen=[],switches=[];
  const wrapped={...api,makeWay(args){
    const way=api.makeWay(args),[panel,bar,inner]=panels(way);
    let fold;
    return {...way,frame(opts){
      way.frame(opts);
      const {b}=opts,{drawn,pulses}=way.state();
      const present=way.group.visible,show=present&&panel.visible;
      const at=show&&drawn.code==='H15';
      if(show&&!at)assert(panel.geometry===bar.geometry);
      if(at){
        fold??=panel.geometry;
        assert(panel.geometry===fold&&fold!==bar.geometry);
        eq([b.phase,drawn.kind,drawn.mode,bar.visible,inner.visible],['free','soft','in',true,false]);
        const d=shape(panel,hand);
        const edge=hand==='left'?d.z[0]:d.z[1];
        eq(bar.position.toArray().map(mm),[20450,1050,edge]);
        seen.push({k:b.steps,d:mm(drawn.d),pulses,...d});
      }
      if(b.phase!=='free')assert(!show);
      const name=at?'fold':show?'box':present&&inner.visible?'inside':'none';
      if(switches.at(-1)?.[1]!==name)switches.push([b.steps,name]);
    }};
  }};
  const {summary:s}=run(wrapped,plan);
  assert(seen.some(v=>v.wide===360)&&seen.some(v=>v.wide===160&&v.pulses===1));
  eq(seen.filter(r=>r.d>0&&r.k<=plan.slide).map(r=>r.d),[20,40,60,80,100,120,140,160,199,200]);
  eq(s.uses,plan.late?[[2536,'free']]:[[2535,'free'],[3761,'hidden']]);
  eq(s.result?.caughtBy??null,plan.late?'listener':null);
  if(!plan.late)assert(switches.some(x=>x[1]==='inside'));
  return {mode,summary:s,switches,seen};
}
function matrix(api,hand){
  const scene=new T.Scene(),body=makeBody({nav,map,rules,sight:world.sight,free:new Uint8Array(read('data/free.u8'))});
  const {hides}=body,hideOpen=hides.map(()=>1),game={body,session:{night:{hideOpen}}};
  readOptions('?xrlight='+(hand==='left'?'right':'left'));
  const way=api.makeWay({game,scene,lookOut:()=>0}),[p,bar,inside]=panels(way);
  const trunk=hides.find(h=>h.code==='H15'),others=hides.filter(h=>h!==trunk);
  eq([hides.length,trunk.kind],[23,'soft']);
  const active=(h,open=true)=>({phase:'free',focus:{kind:'hide',o:h,open}});
  const draw=(b,presenting=true,head=null)=>{
    way.step(b,null,{grab:false});way.frame({b,presenting,head,dt:0});
  };
  const results=[];
  for(const h of others)for(const open of [true,false]){
    hideOpen[h.i]=+open;
    draw(active(trunk));assert(p.visible&&p.geometry!==bar.geometry);
    shape(p,hand);
    draw(active(h,open));
    const gone=!open&&h.coverGoneWhenShut,leaf=h.kind==='shut'||h.kind==='soft';
    eq([way.state().drawn?.code??null,bar.visible,p.visible,inside.visible],
      [gone?null:h.code,!gone,!gone&&leaf,false],h.code+' open='+open);
    if(p.visible)assert(p.geometry===bar.geometry);
    results.push([h.code,open,bar.visible,p.visible]);
    hideOpen[h.i]=1;
  }
  const idle={phase:'free',focus:null};
  draw(idle,true,[trunk.ex,trunk.ez]);assert(p.visible&&p.geometry!==bar.geometry);shape(p,hand);
  draw(idle,true,[map.start.x,map.start.y]);assert(!p.visible||p.geometry===bar.geometry);
  draw(active(trunk));draw({phase:'hidden',hidden:trunk.i});
  eq([inside.visible,p.visible,bar.visible],[true,false,false]);
  draw(active(trunk));draw(idle,false);assert(!way.group.visible&&!p.visible);
  way.hide();eq(way.state().cur,null);
  try{
    readOptions('?xrway=0');draw(active(trunk));
    eq([way.state().on,way.group.visible,p.visible,way.atEdge('H15')],[false,false,false,false]);
  }finally{W.on=true;}
  eq(results.filter(q=>q[0]==='H4'),[['H4',true,true,false],['H4',false,true,false]]);
  return {hand,other:results.length,gone:results.filter(q=>!q[2]),key:hash(results)};
}
export async function verifyFold(){
  const {api}=await engine(),light=XR.hands.light;assert(W.on);
  try{
    const routes=modes.map(m=>observe(api,m)),cases=['left','right'].map(h=>matrix(api,h));
    eq(cases[0].key,cases[1].key);
    return {routes,cases};
  }finally{readOptions('?xrlight='+light);}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const result=await verifyFold();
  console.log(JSON.stringify(result));console.log('Verified fold and switching',hash(result));
}
