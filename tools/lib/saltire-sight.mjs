// R763. Compare an isolated projection of the actual relief to each
// complete depth frame. Never paste the isolated pixels into a picture.
// node --max-old-space-size=3400 tools/lib/saltire-sight.mjs left|right
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {Box3,Matrix4,Vector3} from 'three';
import {sha,hash} from './listener-walk.mjs';
import {id} from './riser-depth.mjs';
import {distances} from './parallax-depth.mjs';
import {load,trace,warning} from './bivouac-route.mjs';
import {counts,bars} from './bivouac-depth.mjs';
import {clean} from './bivouac-sight.mjs';
import {reader,neutral,pair as previousPair} from './crossbolt-sight.mjs';
import {trial as previous} from './crossbolt-cue.mjs';
import {trial,source,success,refusal} from './saltire-cue.mjs';
import {revision} from './saltire-check.mjs';

const eq=assert.deepStrictEqual,N=640,bar=id['way edge'];
const V=(...p)=>new Vector3(...p),M=()=>new Matrix4();
const held=k=>k>=33954&&k<33974;
const actor=i=>i>=id.body&&i<=id.rear1;
const times=[...Array.from({length:22},(_,i)=>33953+i),34143,34368,34623,34624,34771];
const withoutInk=({marks,colours,barBounds,hex,...rest})=>rest;
const range=a=>[Math.min(...a),Math.max(...a)];
const neighbours=[1,-1,N,-N],around=neighbours.concat([N+1,N-1,-N+1,-N-1]);
const same=(a,b)=>Math.abs(a-b)<1e-6;

// Find the real plank at the grip in the instanced night drawing.
// Use its axes and its real footprint, including the tilt. Each vertex
// must be inside the plank perimeter. Its rear face is seated on the
// board and the outside cap is 5 mm above it. This test is H12 only.
function board(scene,points){
  const boxes=scene.getObjectByName('night things: boxes'),matches=[];
  assert(boxes.isInstancedMesh&&boxes.visible&&boxes.material.depthWrite);
  for(let i=0;i<boxes.count;i++){
    const world=M();boxes.getMatrixAt(i,world);world.premultiply(boxes.matrixWorld);
    if(V().setFromMatrixPosition(world).distanceTo(V(13,1.045,28))<1e-5)matches.push(world);
  }
  eq(matches.length,1);
  const world=matches[0],size=V().setFromMatrixScale(world);
  assert(same(size.x,1)&&same(size.y,.14)&&same(size.z,.05));
  const inv=world.clone().invert(),rim=[],lift=[];
  for(const p of points){
    const {x,y,z}=p.clone().applyMatrix4(inv);
    rim.push(Math.min((.5-Math.abs(x))*size.x,(.5-Math.abs(y))*size.y));
    lift.push((-z-.5)*size.z);
  }
  const [low,high]=range(lift);
  assert(same(low,0)&&same(high,.005)&&lift.every(v=>same(v,0)||same(v,.005)));
  const edge=Math.min(...rim);
  assert(edge>0,'mark overhangs the board: '+edge);
  return {marginMm:Math.round(edge*1e6)/1000,board:hash(world.toArray())};
}

export function sample(frame,q,p,key){
  const shot=frame(q,p);
  if(key!=='trial'||!held(q.b.steps))return shot;
  const edge=q.scene.getObjectByName('way edge'),g=edge.geometry;
  eq([g.index,g.attributes.position.count,edge.visible,edge.material.depthTest,edge.material.depthWrite],
    [null,168,true,true,true]);
  assert(edge.matrixWorld.equals(shot.matrix)&&edge.matrixWorld.determinant()>0);
  // The first 36 vertices are the stock box. The other 132 are the
  // submitted triangles of the relief, not a reconstructed ideal X.
  const local=Array.from({length:132},(_,j)=>edge.getVertexPosition(j+36,V()));
  const points=local.map(a=>a.clone().applyMatrix4(edge.matrixWorld));
  const bounds=new Box3().setFromPoints(local),centre=bounds.getCenter(V()),half=bounds.getSize(V()).multiplyScalar(.5);
  const faces=Array.from({length:44},(_,j)=>({name:'relief',tri:points.slice(3*j,3*j+3)}));
  shot.mark={faces,centre,half,...board(q.scene,points)};
  return shot;
}

function connected(set){
  if(!set.size)return false;
  const head=set.values().next().value,seen=new Set([head]);
  for(const j of seen)for(const step of neighbours)if(set.has(j+step))seen.add(j+step);
  return seen.size===set.size;
}

function outline(shot,e,gray){
  const {faces,centre,half,marginMm,board}=shot.mark,lens=shot.notes.lenses[e];
  const view=M().fromArray(lens.view),clip=M().fromArray(lens.proj).multiply(view.clone().invert());
  const local=shot.matrix.clone().invert().multiply(view);
  for(const {tri} of faces)for(const p of tri){
    const {x,y,z}=p.clone().applyMatrix4(clip);
    assert(Math.max(Math.abs(x),Math.abs(y),Math.abs(z))<1,'clipped relief');
  }
  const projected=distances(lens,faces,null,N),d=shot.data[e];
  const keep=new Set(),miss={},arms=[0,0,0,0],notches=[],bits=Buffer.alloc(N*N);
  let middle=0,total=0,perimeter=0,coveredRim=0,adjacent=0;
  const {owner,depth,bounds:[l,t,r,b]}=projected;
  assert(l>1&&t>1&&r<N-2&&b<N-2);
  for(let y=t;y<=b;y++)for(let x=l;x<=r;x++){
    const j=N*y+x;if(!owner[j])continue;
    const rim=neighbours.some(k=>!owner[j+k]);
    total++;if(rim)perimeter++;
    if(d.mask[j]!==bar||d.depth[j]!==depth[j]){
      assert(d.depth[j]>=depth[j]);if(rim)coveredRim++;
      const key=Object.keys(id).find(k=>id[k]===d.mask[j]);miss[key]=(miss[key]??0)+1;
      continue;
    }
    keep.add(j);bits[j]=1;
    const at=3*(y*2*N+e*N+x);eq(gray.readUIntBE(at,3),0xe6e6e6);
    // Test the central crossing and all four remote tips separately.
    // The coordinates come from the winning depth, not from the crop.
    const z=depth[j],p=V(((2*x+1)/N-1)/z,(1-(2*y+1)/N)/z,-1/z)
      .applyMatrix4(local).sub(centre).divide(half);
    if(Math.abs(p.x)+Math.abs(p.y)<.35)middle++;
    if(Math.min(Math.abs(p.x),Math.abs(p.y))>.55)arms[2*+(p.y>0)+ +(p.x>0)]++;
    if(around.some(k=>!owner[j+k]&&d.mask[j+k]===bar))adjacent++;
  }
  // A blob or + would also have plenty of pixels. Check the four open
  // notches on the front plane of the X, in the full scene, not just
  // on the isolated mesh. Each probe must remain clear of the handle.
  for(const [u,v] of [[-.8,0],[.8,0],[0,-.8],[0,.8]]){
    const p=V(u,v,1).multiply(half).add(centre).applyMatrix4(shot.matrix).applyMatrix4(clip);
    const j=N*Math.floor((1-p.y)*N/2)+Math.floor((1+p.x)*N/2);
    notches.push(!owner[j]&&d.mask[j]!==bar);
  }
  const whole=connected(keep);
  const complete=keep.size===total&&whole&&!!middle&&arms.every(Boolean)&&notches.every(Boolean)&&!adjacent;
  return {bits,stats:{total,kept:keep.size,perimeter,coveredRim,miss,whole,middle,arms,
    notches,adjacent,complete,marginMm,board,bounds:[l,t,r,b],map:sha(bits)}};
}

// A change in material can also modify the four-neighbour relief ink.
// Account for that separately. An unchanged view must agree in depth,
// label, metadata, neutral samples and all three channels, everywhere.
export function pair(a,b){
  const s=a.notes,t=b.notes,k=s.step,denied=held(k);
  eq(withoutInk(s),withoutInk(t));eq(counts(s),counts(t));
  if(denied)eq([s.hex,t.hex,t.prompt,t.grip],[success,refusal,warning,['H12','in',false,true,true,0]]);
  else{
    eq(s,t);assert(a.pixels.equals(b.pixels));
    if(k===34624)eq([t.grip,t.hex],[['H11','in',true,true,true,.2],success]);
    if(k===34771)eq([t.phase,t.actor],['hidden','lamp']);
  }
  const gray=neutral(b),base=neutral(a);
  const eyes=[0,1].map(e=>{
    const first=a.data[e],last=b.data[e],x=first.mask,y=last.mask;
    const old=bars(s)[e][0],now=bars(t)[e][0];
    const {bits,stats}=denied?outline(b,e,gray):{stats:null};
    let gain=0,loss=0,changed=0,halo=0,overlap=0,grey=0;
    eq([x.length,y.length],[N*N,N*N]);
    for(let j=0;j<x.length;j++){
      const X=j%N,Y=Math.floor(j/N),i=3*(Y*2*N+e*N+X);
      const before=x[j]===bar,after=y[j]===bar;
      if(x[j]!==y[j]||first.depth[j]!==last.depth[j]){
        assert(denied&&(before||after)&&!actor(x[j])&&!actor(y[j]),'outside edge '+[k,e,j]);
        if(!before){gain++;assert(bits[j]);}
        if(!after)loss++;
        if(before&&after&&!bits[j])assert(Math.abs(first.depth[j]-last.depth[j])<1e-10);
      }
      if(denied&&bits[j]&&before)overlap++;
      if(a.pixels.readUIntBE(i,3)!==b.pixels.readUIntBE(i,3)){
        assert(denied);changed++;
        if(!before&&!after){
          assert(neighbours.some(d=>x[j+d]===bar||y[j+d]===bar));halo++;
        }
      }
      if(base[i]!==gray[i]){
        grey++;
        assert(denied&&(bits[j]||neighbours.some(d=>bits[j+d])));
      }
    }
    eq(old+gain,now+loss);
    if(denied){eq(loss,0);eq(stats.kept,gain+overlap);assert(grey>=gain);}
    else eq([gain,loss,changed,grey,halo],[0,0,0,0,0]);
    return {old,now,gain,loss,changed,grey,halo,overlap,mark:stats};
  });
  return {k,denied,eyes,stock:[hash(s),sha(a.pixels)],trial:[hash(t),sha(b.pixels)],
    neutral:[sha(base),sha(gray)]};
}

export function tally(rows){
  const all=rows.flatMap(a=>a.eyes),eyes=all.filter(e=>e.mark),marks=eyes.map(e=>e.mark);
  const count=f=>marks.filter(f).length,sum=f=>marks.reduce((s,m)=>s+f(m),0);
  return {all:all.length,held:eyes.length,complete:count(m=>m.complete),whole:count(m=>m.whole),
    expected:sum(m=>m.total),visible:sum(m=>m.kept),rim:sum(m=>m.perimeter),rimMissing:sum(m=>m.coveredRim),
    seen:range(marks.map(m=>m.kept)),middle:range(marks.map(m=>m.middle)),tip:range(marks.flatMap(m=>m.arms)),
    width:range(marks.map(m=>m.bounds[2]+1-m.bounds[0])),height:range(marks.map(m=>m.bounds[3]+1-m.bounds[1])),
    clearNotches:sum(m=>m.notches.filter(Boolean).length),adjacent:sum(m=>m.adjacent),marginMm:range(marks.map(m=>m.marginMm)),
    halo:range(eyes.map(e=>e.halo)),gain:range(eyes.map(e=>e.gain)),loss:range(eyes.map(e=>e.loss)),
    prior:eyes.filter(e=>e.prior.every(Boolean)).length};
}

// An aggregate count can hide a new failure at one eye if another
// happens to improve. Pin the old failing eyes and require a complete
// mark on every held step, including all seven of those controls.
export function checkTent(hand,rows){
  eq(rows.map(r=>r.k),times);
  const missed=[];
  for(const {k,denied,eyes} of rows){
    eq(denied,held(k));eq(eyes.length,2);
    for(const [eye,{mark:m,prior}] of eyes.entries()){
      if(!denied){eq(m,null);continue;}
      eq(prior.length,4);if(!prior.every(Boolean))missed.push([k,eye]);
      const where=hand+' grip, '+['left','right'][eye]+' eye at '+k;
      assert(m.total>0&&m.perimeter>0&&m.marginMm>0,where);
      eq([m.kept,m.coveredRim,m.whole,m.complete,m.adjacent],[m.total,0,true,true,0],where);
      assert(m.middle>0&&m.arms.length===4&&m.arms.every(n=>n>0),where);
      eq(m.notches,[true,true,true,true],where);
    }
  }
  eq(missed,{
    left:[[33958,1],[33959,0],[33959,1]],
    right:[[33957,0],[33958,0],[33958,1],[33959,1]]
  }[hand]);
  const report=tally(rows);
  eq([report.all,report.held,report.complete,report.clearNotches],[54,40,40,160]);
  return report;
}

export async function inspect(hand){
  assert(['left','right'].includes(hand));eq(sha(source()),revision);
  const pool=await load(),old=await previous(pool),alt=await trial(pool),frame=await reader();
  const stock=new Map(),control=new Map(),rows=[];
  const runs={};
  for(const [key,instance] of [['stock',pool],['prior',old],['trial',alt]]){
    const r=await trace(instance,hand,'back',(q,p)=>{
      const k=q.b.steps;if(!times.includes(k))return;
      const shot=sample(frame,q,p,key);
      if(key==='stock'){assert(!stock.has(k));stock.set(k,shot);return;}
      if(key==='prior'){control.set(k,previousPair(stock.get(k),shot));return;}
      const row=pair(stock.get(k),shot),before=control.get(k);
      eq(before.stock,row.stock);row.prior=before.trial;
      if(row.denied)for(const [i,e] of row.eyes.entries())e.prior=before.eyes[i].added;
      rows.push(row);stock.delete(k);
    });
    eq([r.result.win,r.result.jobsFixed,r.steps,r.uses,r.enter],[true,3,43186,[33954,34624],34636]);
    if(key!=='stock')eq(clean(r),clean(runs.stock));runs[key]=r;
  }
  eq(stock.size,0);
  const a=runs.stock,summary=checkTent(hand,rows);
  const record={hand,game:hash(a),prior:hash(runs.prior),trial:hash(runs.trial),assets:hash(pool.assets),
    module:revision,steps:a.steps,metres:a.metres,patrol:a.patrol,feet:a.feet,tally:summary,rows};
  console.log('Range',hand,JSON.stringify(summary));
  console.log('Sight',hand,hash(record),JSON.stringify(record));
  return record;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url)await inspect(process.argv[2]);
