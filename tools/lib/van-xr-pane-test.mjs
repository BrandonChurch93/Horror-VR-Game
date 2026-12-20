// R494: independent camera, face, fade and exit-board controls. Never
// alter an input module or an image. No browser or new game here.
// node tools/lib/van-xr-pane-test.mjs [out/work/words387]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {Vector3} from 'three';
import {makeBody} from '../../src/game/body.js';
import {makeHide} from '../../src/xr/hide.js';
import {XR} from '../../src/xr/numbers.js';
import {nav,map,rules,world,hash} from './listener-walk.mjs';
import {site,size,lens,world as position} from './xr-cover-field.mjs';
import {gaze} from './van-xr-gaze.mjs';
import {pair,start,rooms,shape,stereo,opacity,native,uniform,movement,boards,surveyBoard,outside} from './van-xr-pane.mjs';

const eq=assert.deepEqual,near=(x,y,e=1e-7)=>assert(Number.isFinite(x)&&Math.abs(x-y)<e,x+' ≠ '+y);
const [dir,...extra]=process.argv.slice(2);eq(extra,[]);
const errors=[];
function reject(label,check,why){
  assert(!errors.includes(label));
  assert.throws(check,e=>e.code==='ERR_ASSERTION'&&(!why||why.test(e.message)),label);
  errors.push(label);
}
const h=site('H2'),[x,y,z]=h.place,free=new Uint8Array(read('data/free.u8'));
const spot=makeBody({map,rules,nav,free,sight:world.sight}).hides[h.i];
const oracle=await gaze(),{gap,rim}=oracle;
const row=oracle.side.rows.find(q=>q.node===gap.centre);
eq([gap.centre,row.at],[1051,[3.75,6.45]]);
for(const [label,args] of [
  ['third eye',[2]],['eye not given',[]],['negative eye',[-1]],['zero distance',[0,0,0,0]],
  ['negative distance',[1,-90,0,-.063]],['NaN turn',[1,NaN]],['infinite pitch',[0,30,Infinity]],
  ['vertical pitch',[0,30,-90]],['incomplete head',[0,0,0,.063,[0,0]]],['missing eye height',[1,0,0,.063,[0,NaN,0]]]
])reject(label,()=>stereo(...args));

let projections=0;
for(const i of [0,1])for(const turn of [-180,-135,-105,-90,-65,-45,-1,0,45,90,180]){
  for(const pitch of [-48,-20,0,20]){
    const c=stereo(i,turn,pitch),k=lens(i,turn,pitch);
    const o=position(h,k.origin);
    c.position.toArray().forEach((v,j)=>near(v,o[j]));
    for(const col of [0,55,62,159,160,268,274,319])for(const row of [0,139,160,191,319]){
      const f=k.ray(col,row),p=position(h,f.map((v,j)=>v+k.origin[j]));
      const t=new Vector3(...p).project(c);
      near((1+t.x)*size/2,col+.5);near((1-t.y)*size/2,row+.5);
      projections++;
    }
  }
}
const a=start({makeHide,XR});
a.place(spot);
try{
  const o=h.place,t=[row.at[0],y,row.at[1]];
  near(opacity(a.mesh,o,t),1);
  reject('zero ray',()=>opacity(a.mesh,o,o));
  reject('bad ray',()=>opacity(a.mesh,o,[NaN,1,1]));
  reject('short of wall',()=>opacity(a.mesh,o,[x,y,z+h.side-.001]),/no interior crossing/);
  a.mesh.visible=false;reject('inactive shell',()=>opacity(a.mesh,o,t));a.mesh.visible=true;
  for(const [i,dims] of [[0,53],[107,0],[107.01,53],[321,1],[1,321]].entries())
    reject('bad grid '+i,()=>uniform(a,a,gap,...dims));
  reject('unchanged uniform',()=>uniform(a,a,gap,1,1));
  reject('unchanged side',()=>shape(a.mesh,a.mesh,rim));
}finally{a.end();}

let candidate=null;
if(dir){
  const modules=await pair(dir),r=start(modules.base),p=start(modules.pane);
  try{
    const {geometry:g,digest}=rooms(r,p,rim);
    eq(g.collapsed.length,10);
    const original=hash([r.state,p.state,g]),grid=p.mesh.geometry;
    // Change only a fresh in-memory copy of the triangle buffers.
    function broken(label,edit){
      const q=p.mesh.clone();q.geometry=grid.clone();
      try{edit(q.geometry);reject(label,()=>shape(r.mesh,q,rim));}
      finally{q.geometry.dispose();}
    }
    broken('drop a face from draw range',q=>q.setDrawRange(3,q.index.count-3));
    broken('opaque corner',q=>q.attributes.color.setW(54,1));
    broken('transparent edge',q=>q.attributes.color.setW(53,.25));
    broken('unwanted glow',q=>q.attributes.color.setY(55,.1));
    broken('corner leak',q=>q.attributes.color.setW(52,.25));
    broken('stretched plane',q=>q.attributes.position.setX(43,.74));
    broken('front change',q=>q.attributes.position.setX(15,0));
    broken('back change',q=>q.attributes.position.setY(77,0));
    broken('wrong winding pair',q=>q.index.array.copyWithin(77*3,76*3,77*3));
    broken('swap duplicate columns',q=>q.index.setX(52*3,41));
    broken('wrong diagonal',q=>q.index.setX(77*3+2,54));
    broken('bad index',q=>q.index.setX(52*3,65535));
    broken('lost prompt protection',q=>{for(let i=46;i<52;i++)q.attributes.position.setY(i,rim.top);});
    broken('soft inside clear',q=>{for(let i=52;i<58;i++)q.attributes.position.setY(i,-.1);});
    broken('narrow strip',q=>{for(let i=42;i<76;i+=6)q.attributes.position.setZ(i,-.45);});
    broken('third column at front',q=>{for(let i=42;i<76;i+=6)q.attributes.position.setZ(i,-h.f);});
    eq(shape(r.mesh,p.mesh,rim),g);
    for(const [i,mutate] of [
      d=>d.eyes.reverse(),d=>d.eyes[0].meshes[0].possible++,d=>d.eyes[0].columns[0]++,
      d=>d.eyes[0].rows[1]--,d=>d.eyes[0].origin[0]+=.001,d=>d.eyes[0].opaque--,
      d=>d.eyes[0].samples--,d=>d.sill=.3,d=>d.to-=.2,d=>d.plane+=.2
    ].entries()){
      const d=structuredClone(gap);mutate(d);
      reject('wrong evidence '+i,()=>native(r,p,d,g));
    }
    reject('same shell twice',()=>native(r,r,gap,g));
    const pixels=native(r,p,gap,g),uniformRows=uniform(r,p,gap);
    eq(pixels.map(q=>[q.count,q.blocked,q.through,q.over]),[[11289,11289,11289,0],[11342,11342,11342,0]]);
    eq(uniformRows.map(q=>q.n),[5671,5671]);
    const move=movement(r,p,oracle,g);
    eq([move.poses,move.rays,move.extra,move.panels,move.walls.right],[27,216,64,9747,4293]);
    eq(move.lowFloor,[1,1]);move.clearance.forEach(v=>near(v,XR.words.inSpot.gap));
    for(const i of [0,1]){
      for(const d of [0,90,180])for(const pitch of [-48,0])assert(outside(stereo(i,d,pitch),g));
      assert(!outside(stereo(i,-90),g));
    }
    const words=boards(),pose={head:h.place,yaw:-Math.PI};
    try{
      const q=surveyBoard(words,p.state,pose,g);eq(q.panel.wall,'right');near(q.gap,.01);
      // Measure real board corners. Moving the entire prompt a millimetre
      // too high should fail even if every painted glyph would still fit.
      const shifted=delta=>({...words,frame:v=>{
        words.frame(v);
        const m=words.boards.small.mesh;
        m.position.add(new Vector3(...delta));
      }});
      reject('board 1 mm too high',()=>surveyBoard(shifted([0,.001,0]),p.state,pose,g),/soft edge/);
      reject('board displaced into room',()=>surveyBoard(shifted([0,0,.001]),p.state,pose,g));
      reject('board crosses corner',()=>surveyBoard(shifted([1,0,0]),p.state,pose,g));
      const wrong=structuredClone(g);wrong.outer[1][0]-=.001;
      reject('lower fade 1 mm too low',()=>surveyBoard(words,p.state,pose,wrong),/soft edge/);
      near(surveyBoard(words,p.state,pose,g).gap,.01);
    }finally{
      words.hide();
      for(const {mesh,tex} of Object.values(words.boards)){mesh.geometry.dispose();mesh.material.dispose();tex.dispose();}
    }
    // Verify the clipped corner remains opaque on the exact joint and
    // that the neighbouring fade interpolates, rather than cutting off.
    let seams=0;
    for(const yy of [-.14,-.1,0,.075]){
      const from=h.place,side=(u,v)=>opacity(p.mesh,from,[x+u*2,y+v*2,z+g.plane*2]);
      for(const f of [0,.1,.25,.5,.75,.9,1]){
        near(side(g.clear[0][1]+f*(h.f-g.clear[0][1]),yy),h.dim+f*(1-h.dim),2e-6);
        seams++;
      }
    }
    for(const xx of [-.4,0,.4])for(const f of [0,.125,.5,.875,1]){
      const y0=g.clear[1][0]+f*(g.outer[1][0]-g.clear[1][0]);
      near(opacity(p.mesh,h.place,[x+xx*2,y+2*y0,z+2*g.plane]),h.dim+f*(1-h.dim),2e-6);
      seams++;
    }
    eq(original,hash([r.state,p.state,shape(r.mesh,p.mesh,rim)]));
    eq(digest,'aa89fb0fd7314c64ac10d2e07d91216c4dc726e179e7eab058f061b3406b4eae');
    candidate={native:pixels.map(x=>x.count),uniform:uniformRows.map(x=>x.n),seams,collapsed:g.collapsed,placements:move.panels,digest};
  }finally{r.end();p.end();}
}
assert(!('document' in globalThis));
console.log('Projected',projections,'eye coordinates. Refused',errors.length,'bad controls.',candidate?'Trial included.':'Base only.');
console.log(JSON.stringify({projections,errors,candidate}));
