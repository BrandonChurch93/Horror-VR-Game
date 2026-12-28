// R808. Compare the same R807 visit twice, not two different reaches.
// node --max-old-space-size=3900 tools/mug-palm-check.mjs left keep board
// node --max-old-space-size=3900 tools/mug-palm-check.mjs grid
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector3,Quaternion} from 'three';
import {grip} from './lib/crosshand-live.mjs';
import {sha,hash} from './lib/listener-walk.mjs';
import {borrow} from './lib/knuckle-front.mjs';
import {extend,fixture,side,seals} from './mug-palm.mjs';

const eq=assert.deepStrictEqual,V=(...v)=>new Vector3(...v),mm=x=>+(1000*x).toFixed(3);
const {points,faces,box,tree,touches,spans}=await borrow('../mug-timber',
  '0b9de7f6086a0e69c6b9cb57658c6b4a204d22c195d6606f6f8e17d1c41e4034','points,faces,box,tree,touches,spans');
eq(seals,['7885ef6ac453352df1aaee06f5518f737bbe2440b50f335e84e1a26863a1b116',
          '236a07545b7f2df2a5cdbe1d26267c065cfcb698265ba0c22cdc840e85f0adbd']);
function xyz(pts){
  const a=new Float64Array(3*pts.length);
  for(let j=0;j<pts.length;j++)pts[j].toArray(a,3*j);
  assert(a.every(Number.isFinite));return sha(Buffer.from(a.buffer));
}
// Cache an obstacle only while ALL of its posed vertices match.
function collider(){
  let last,root;
  return (mesh,pts,key)=>{
    if(key!==last){
      const tris=faces(mesh,pts).filter(t=>t.getArea()>1e-14);
      assert(tris.length);root=tree(tris.map(t=>({t,bb:box(t)})));last=key;
    }
    return root;
  };
}
function shown(ctx,name){
  const o=ctx.scene.getObjectByName(name);assert(o?.isMesh,name);
  for(let p=o;p;p=p.parent)assert(p.visible,name);
  assert(o.material.visible&&o.material.opacity>0&&(o.layers.mask&1),name);
  return o;
}
function anchor(o){
  while(o&&o.name!=='xr hand')o=o.parent;
  eq(o?.parent?.name,'xr rig');return o;
}
const close=(a,b,where)=>assert(a.distanceTo(b)<1e-6,where);
function meter(p,which){
  const records=[],obstacles=[collider(),collider()],cache=new Map();
  let prev;
  function see(ctx,obj){
    const {scene,k,state:s,row,torch,hand}=ctx,h=s.hands;
    eq([k,hand,s.settings.light,h.drawn,h.leftShown,h.rightShown,s.wish.hands],
      [209+records.length,p.work,p.hand,'gloves',true,true,2]);
    const work=shown(ctx,'hand: left'),light=shown(ctx,'hand: right'),lamp=shown(ctx,'copies: torch metal');
    eq([work.isSkinnedMesh,light.isSkinnedMesh,lamp.isInstancedMesh,lamp.count],[true,true,true,1]);
    eq([work,light,lamp].map(o=>o.geometry.index.count/3),[2160,2160,504]);
    const rig=scene.getObjectByName('xr rig').matrixWorld,a=anchor(work),b=anchor(light);
    const pads=['left','right'].map(id=>V(...grip(row[id],id)).applyMatrix4(rig));
    const point=pads[+(hand==='right')],space=point.distanceTo(pads[+(hand==='left')]);
    // Work anchors at grip space; flashlight at target-ray space.
    // Checking both against the grip would erase the controller offset.
    const source=row[p.hand],ray=V(...source.pos).applyMatrix4(rig);
    const dir=V(0,0,-1).applyQuaternion(new Quaternion(...source.rot)).transformDirection(rig);
    const rule=s.intent.beam;
    close(point,V(...h.left),'working grip '+k);
    close(point,V().setFromMatrixPosition(a.matrixWorld),'working anchor '+k);
    close(ray,V().setFromMatrixPosition(b.matrixWorld),'light anchor '+k);
    for(const v of [h.rightAt,rule.from,torch.pos])close(ray,V(...v),'origin '+k);
    for(const v of [V(...rule.dir),V(...torch.aim).sub(V(...torch.pos)).normalize()])close(dir,v,'beam '+k);
    const m=new Matrix4();lamp.getMatrixAt(0,m);m.premultiply(lamp.matrixWorld);
    assert(Math.abs(m.determinant()-1)<1e-5&&ctx.api.copyAt('torch').shown);
    assert(V().setFromMatrixPosition(m).distanceTo(V(...h.torch.at))<4e-6);
    const poses=[work,light,lamp].map((o,i)=>points(o,i===2?m:o.matrixWorld));
    const [w,r,l]=poses.map(xyz),key=hash([w,r,l]);
    if(!cache.has(key)){
      const roots=[light,lamp].map((o,i)=>obstacles[i](o,poses[i+1],[r,l][i]));
      const count=[0,0];
      for(const t of faces(work,poses[0])){
        if(t.getArea()<=1e-14)continue;
        const bounds=box(t);
        for(let i=0;i<2;i++)if(touches(roots[i],t,bounds))count[i]++;
      }
      cache.set(key,count);
    }
    const [other,metal]=cache.get(key),local=poses[0].map(v=>v.clone().sub(point));
    // Worst displacement of ANY corresponding vertex in one step,
    // with the tracking translation removed. The wrist does not turn
    // on these tapes. This is not speed, comfort or a swept test.
    eq(row[hand].rot,[0,0,0,1]);
    const move=prev?mm(Math.max(...local.map((v,j)=>v.distanceTo(prev[j])))):null;
    prev=local;
    const atRest=k>=221&&k<=361;
    if(atRest){
      eq([s.game.holding,row[hand].buttons[0],row[hand].buttons[1]],[-1,0,0]);
      if(which==='palm')eq(h.curls.left,[0,0],'empty glove '+k);
    }
    // The controller frames, poses of the opposite glove and metal,
    // drawn cups, simulated beam and view request must agree exactly.
    const fixed=hash([k,row,pads,a.matrixWorld,b.matrixWorld,rig,light.matrixWorld,
      work.layers.mask,light.layers.mask,lamp.layers.mask,r,l,m,h.curls.right,h.torch,
      torch,rule,s.wish,s.game,s.intent,obj.at,obj.m,obj.broken]);
    records.push({k,fixed,space:mm(space),w,move,other,metal,curl:h.curls.left.slice()});
  }
  function finish(){
    eq(records.length,278);
    const at=k=>records[k-209],range=(x,y)=>records.slice(x-209,y-208);
    const cross=name=>[spans(records.filter(r=>r[name]>0).map(r=>r.k)),Math.max(...records.map(r=>r[name]))];
    const peak=(x,y)=>{
      const a=range(x,y).reduce((a,b)=>a.move>=b.move?a:b);
      return [a.k,a.move];
    };
    eq([at(221).space,at(359).space,at(362).space],[80,80,80]);
    const v={touchGlove:cross('other'),touchMetal:cross('metal'),
      relativeMm:[peak(212,212),peak(221,221),peak(282,305),peak(336,359),peak(362,362)],
      open:range(221,361).filter(q=>q.curl.every(x=>x===0)).length,
      fixed:hash(records.map(r=>r.fixed)),all:hash(records)};
    return {records,v};
  }
  return {see,finish};
}
export async function pair(f,hand,key,where,each=()=>{}){
  const p=extend(hand,key,where),both=[];
  for(const which of ['prior','palm']){
    const q=meter(p,which);
    const visit=await side(f,p,which,(ctx,obj)=>{q.see(ctx,obj);each(ctx,obj,which);});
    both.push({...q.finish(),...visit});
  }
  const [a,b]=both;
  eq(a.same,b.same);eq(a.v.fixed,b.v.fixed);
  const changed=[];
  for(const [i,u] of a.records.entries()){
    const v=b.records[i];eq(u.fixed,v.fixed,'non-working change '+u.k);
    if(u.w!==v.w){assert(u.k>=221&&u.k<=361,'outside return '+u.k);changed.push(u.k);}
  }
  for(const k of ['wood','hits','supported','lightHand','torch','heldGap','heldHits'])
    eq(a.contacts[k],b.contacts[k],k);
  const {lightHand,torch,supported}=b.contacts;
  eq(a.contacts.grip,[[[353,361]],p.work==='right'?143:148]);
  eq([b.contacts.grip,b.contacts.hits,b.contacts.heldGap,b.v.open],[[[],0],[],.05,141]);
  // Once the intact stack has left the shelf, count the broken copy
  // too. Only the board drop ends with fragments resting on the oak.
  const onBoard=where==='board';
  eq(supported,onBoard?[[209,365],[436,486]]:[[209,365]]);
  eq([b.same.hit,b.same.cue[0][0],b.same.at[1]],onBoard?[436,450,.9]:[452,465,0]);
  const gaps=[221,359,361,362].map(k=>b.contacts.samples.find(r=>r[0]===k)[6]);
  eq(gaps,[15.009,15.009,15.009,.05]);
  assert(lightHand[1]>0&&torch[1]>0);
  const s=b.same;
  const result={hand,work:p.work,key,where,stop:s.stop,flight:s.flight,impact:s.impact,
    low:s.low,hit:s.hit,cue:s.cue,inputs:[hand,key,where,p.work,p.stop,p.prefix,p.controls],
    same:hash(s),changed:spans(changed),gaps,lightHand,torch,
    prior:{...a.v,mugs:a.contacts.grip,visit:hash([a.trace,a.contacts])},
    palm:{...b.v,mugs:b.contacts.grip,visit:hash([b.trace,b.contacts])}};
  return result;
}
export function grid(){
  const rows=[];
  for(const hand of ['left','right'])for(const key of ['keep','short','cast']){
    const tapes=['board','edge'].map(where=>extend(hand,key,where));
    eq(tapes[0].next.length,487);eq(tapes[1].next.length,487);
    eq(tapes[0].next.findIndex((v,i)=>hash(v)!==hash(tapes[1].next[i])),388);
    for(const p of tapes)rows.push([hand,key,p.where,p.work,p.stop,p.prefix,p.controls]);
  }
  eq([new Set(rows.map(r=>r[5])).size,new Set(rows.map(r=>r[6])).size],[6,12]);
  eq(hash(rows),'d72eec1de89aae347395bdce6175518b9156dfd5152d5457fdb5bc6176cba85b');
  return rows;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const args=process.argv.slice(2);
  if(args[0]==='grid'){eq(args.length,1);console.log('Inputs',hash(grid()));}
  else{
    eq(args.length,3);
    const result=await pair(await fixture(),...args);
    console.log('R808 pair',hash(result),JSON.stringify(result));
  }
}
