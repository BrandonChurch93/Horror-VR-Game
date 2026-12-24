// R656. Check the saved signals against their controls. The map rectangle
// contains air. Only count intersections with the actual staged metal.
// node tools/lib/flood-guards.mjs out/work
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {Box3,Matrix4,Ray,Vector3} from 'three';
import {map,sha,hash} from './listener-walk.mjs';
import {original} from './rail-stride-fit.mjs';
import {managed,order} from './flood-live.mjs';

const [w,...rest]=process.argv.slice(2),eq=assert.deepStrictEqual;
eq([w,rest],['out/work',[]]);
const box=map.furn.find(f=>f.id==='rack_n1');
eq([box.room,box.kind,box.shape],['storage','rack','rect']);
const volume=new Box3(new Vector3(box.x0,0,box.y0),new Vector3(box.x1,box.h,box.y1));
const close=(a,b)=>Math.abs(a-b)<1e-5,round=v=>+v.toFixed(4);
function panels(buf){
  eq(sha(buf),'5851fb57ddb2b3747ce89cbd4294808286927c772ba8915b6b96490a2b08da70');
  const len=buf.readUInt32LE(12),j=JSON.parse(buf.subarray(20,20+len));
  eq([buf.toString('ascii',0,4),buf.readUInt32LE(4),buf.readUInt32LE(8)],['glTF',2,buf.length]);
  eq(j.nodes[2],{mesh:2,name:'storage_metal'});assert(j.scenes[j.scene].nodes.includes(2));
  const mesh=j.meshes[2],p=mesh.primitives[0],m=j.materials[p.material];
  eq([mesh.primitives.length,p.mode??4,m.name,m.doubleSided,m.alphaMode??'OPAQUE',m.pbrMetallicRoughness.baseColorFactor[3]],
    [1,4,'storage_metal',true,'OPAQUE',1]);
  function stream(index,shape,format,stride){
    const a=j.accessors[index],v=j.bufferViews[a.bufferView];
    eq([a.type,a.componentType,a.sparse,v.buffer,v.byteStride??stride],[shape,format,undefined,0,stride]);
    const offset=a.byteOffset??0;
    assert(offset+stride*a.count<=v.byteLength);
    return [a.count,len+28+(v.byteOffset??0)+offset];
  }
  const [count,start]=stream(p.indices,'SCALAR',5123,2);
  const [size,origin]=stream(p.attributes.POSITION,'VEC3',5126,12);
  eq([count,size],[3534,2356]);
  const vertex=k=>{
    const i=buf.readUInt16LE(start+2*k);assert(i<size);
    return new Vector3(...[0,4,8].map(t=>buf.readFloatLE(origin+12*i+t)));
  };
  const rack=volume.clone().expandByScalar(1e-5),tris=[];
  for(let k=0;k<count;k+=3){
    const face=[k,k+1,k+2].map(vertex);
    if(!face.every(v=>rack.containsPoint(v)))continue;
    const axes=['x','y','z'].filter(a=>face.every(v=>close(v[a],face[0][a])));
    eq(axes.length,1);
    const a=axes[0];tris.push({face,plane:a+'='+round(face[0][a])});
  }
  eq(tris.length,62);
  return tris;
}

// headIn() supplies row-major runs of pixel centres intersecting the
// animated head, ignoring occluders. Distances here are from the actual
// eye to a rack face and to the actor root. No inference about depth
// ordering of other furniture, silhouettes beyond the head or recognition.
function trace(visit,shot,e,triangles){
  const n=visit.eye,lens=shot.draw.eyes[e],r=visit.log[shot.index],fig=r.figures[2];
  eq([n,lens.vp,r.game.steps,fig.name,fig.shown],[640,[e*n,0,n,n],shot.step,'listener',true]);
  const world=new Matrix4().fromArray(lens.view),unproject=new Matrix4().fromArray(lens.proj).invert();
  const eye=new Vector3().setFromMatrixPosition(world),actor=eye.distanceTo(new Vector3(...fig.at));
  const aim=new Vector3(),ray=new Ray(eye,aim),out=new Vector3(),sides={};
  let prev=-1,pixels=0,inside=0,blocked=0,min=Infinity,max=0;
  for(const [first,length] of shot.head[e]){
    assert(Number.isInteger(first)&&first>prev&&Number.isInteger(length)&&length>0&&first+length<=n*n);
    prev=first+length-1;
    for(let k=first;k<=prev;k++){
      pixels++;
      aim.set((2*(k%n)+1)/n-1,1-(2*Math.floor(k/n)+1)/n,.5)
        .applyMatrix4(unproject).applyMatrix4(world).sub(eye).normalize();
      if(!ray.intersectBox(volume,out)||eye.distanceTo(out)>=actor)continue;
      inside++;
      let nearest=actor,plane=null;
      for(const t of triangles){
        if(!ray.intersectTriangle(...t.face,false,out))continue;
        const d=eye.distanceTo(out);
        if(d<nearest){nearest=d;plane=t.plane;}
      }
      if(plane===null)continue;
      blocked++;min=Math.min(min,nearest);max=Math.max(max,nearest);
      sides[plane]=(sides[plane]??0)+1;
    }
  }
  return {pixels,inside,blocked,sides,near:blocked?round(min):null,far:blocked?round(max):null,actor:round(actor)};
}

const receipt=sha(read(join(w,'flood503-cloud/receipt.json')));
const data=JSON.parse(read(join(w,'pixels503.json')));
const visits=Object.fromEntries(order.map(m=>[m,original(w,'flood503',m)]));
const metal=panels(read(join(w,'flood503-stage/site/rooms/storage.glb')));
const shot=(m,k)=>visits[m].shots.find(s=>s.step===k);
const at=(d,m,k)=>d.views.find(v=>v.m===m&&v.k===k);
const sides=(d,m,k,pick)=>at(d,m,k).eyes.map(pick);
const end=[['walk',7713,[36,34]],['walk',7833,[56,55]],['palm',7833,[26,26]]];
const back=[6726,6736,6745,6746,6751,6756,6761];
function lines(tris){
  const results=[];
  for(const [m,k,expected] of [...end,...back.map(k=>['back',k,null])]){
    const s=shot(m,k),row=at(data,m,k);
    const eyes=row.eyes.map(({enemy:a,wall},e)=>{
      const t=trace(visits[m],s,e,tris);
      eq([t.pixels,t.inside],[a.projected,wall.hit]);
      if(expected){
        eq([wall.in,wall.center,a.changed,a.plain,a.clear],[true,true,0,0,0]);
        eq([t.pixels,t.blocked],[expected[e],expected[e]]);
        eq(t.sides,{'x=17.79':expected[e]});
        assert(t.near>0&&t.far<t.actor);
      }else{
        assert(a.headStrong>0&&t.pixels>0);
        eq(t.blocked,0);
      }
      return t;
    });
    results.push({m,k,eyes});
  }
  return results;
}
function verify(d){
  eq(d.receipt,receipt);
  eq(d.totals,{packets:1453,steps:33927,callbacks:2266,shots:52,frames:318,feeds:19,copies:193,drift:0,files:130,logs:5});
  eq(d.views.map(v=>[v.m,v.k]),order.flatMap(m=>managed(m).marks.map(k=>[m,k])));
  let restores=0,contacts=0,prompts=0,rims=0;
  for(const v of d.views){
    const {m,k}=v,s=shot(m,k),a=visits[m].log[s.index];
    eq([v.live,v.pose,v.phase,v.draw,v.strip,v.water,v.mode,v.grip,v.work,v.eyes.length],
       [s.frames[0].rgb,hash(s.draw.eyes),a.phase,s.draw.drawn,s.draw.strip,a.water,a.actors[2].mode,a.wheel.left.held,a.wheel.work,2]);
    if(v.phase==='caught'){
      eq([k,s.frames.length,v.eyes.map(e=>e.enemy)],[6766,1,[null,null]]);contacts++;continue;
    }
    eq([s.frames.at(-1).mode,s.frames.at(-1).rgb],['again',v.live]);restores++;
    const visible=m==='back'&&back.includes(k);
    if(v.prompt)prompts++;
    for(const eye of v.eyes){
      const {enemy,crop,rim}=eye;
      eq([enemy.changed>0,enemy.strong>0,enemy.headStrong>0],[visible,visible,visible]);
      eq(!!crop,!!v.prompt);
      if(crop){
        eq([crop.out,crop.runs.length],[0,2]);
        assert(crop.runs.every(x=>x.all>0&&x.out===0));
        assert(rim.strong>0);
        if(!v.draw){assert(rim.words.lost>0);rims++;}
      }
    }
  }
  eq([restores,contacts,prompts,rims],[50,2,17,32]);
  eq(d.report.listener,back.map(k=>['back',k,sides(d,'back',k,a=>a.enemy.strong)]));
  eq(sides(d,'back',6761,a=>[a.enemy.strong,a.enemy.headStrong]),[[12113,2855],[11900,2840]]);
  eq(sides(d,'walk',7501,a=>a.signal.red),[3077,3078]);
  eq(sides(d,'walk',7516,a=>[a.signal.red,a.signal.mint,a.signal.lost]),[[0,2982,0],[0,2981,0]]);
  eq(sides(d,'walk',7637,a=>[a.signal.mint,a.signal.uncovered,a.signal.lost]),[[0,2180,2180],[0,2179,2179]]);
  eq(sides(d,'palm',7516,a=>a.signal.mint),[0,0]);
  eq(d.report.matched,[7155,7156,7336,7501,7516,7637,7833]);
  eq(d.report.rows.length,2);
  for(const [e,row] of d.report.rows.entries()){
    const a=at(d,'walk',7637).eyes[e],b=at(d,'palm',7637).eyes[e];
    eq(a.tablet.picture,b.tablet.picture);eq(a.tablet.tiles,b.tablet.tiles);
    eq([row.screen,row.buttons,b.over.strip,b.over.picture,b.over.tiles],[true,Array(9).fill(true),0,0,0]);
    eq(row.print.map(p=>p.core),[0,[727,746][e],0,0]);
    eq(row.print[1].different,[899,931][e]);
    assert.notEqual(a.tablet.strip.digest[1],b.tablet.strip.digest[1]);
  }
  return {restores,contacts,prompts,rims};
}
const counts=verify(data),rays=lines(metal);
const sum=(rows,key)=>rows.flatMap(x=>x.eyes).reduce((n,t)=>n+t[key],0);
const behind=rays.slice(0,end.length),open=rays.slice(end.length);
eq([sum(behind,'pixels'),sum(behind,'blocked'),sum(open,'blocked')],[233,233,0]);
console.log('Evidence checks',JSON.stringify(counts));
console.log('Rack faces',metal.length,hash(metal));
console.log('Rack summary',sum(behind,'blocked'),sum(open,'pixels'),sum(open,'blocked'));
console.log('Head rays',JSON.stringify(rays));
const rejects=[];
for(const [name,change] of Object.entries({
  falseSignal:d=>at(d,'walk',7833).eyes[1].enemy.changed++,
  lostHead:d=>at(d,'back',6736).eyes[0].enemy.headStrong=0,
  label:d=>at(d,'walk',7336).eyes[1].crop.out++,
  blocked:d=>at(d,'palm',7637).eyes[0].over.tiles++,
  lamp:d=>at(d,'walk',7637).eyes[0].signal.mint++,
  row:d=>d.report.rows[1].print[1].core=0,
  eye:d=>at(d,'run',6766).eyes.pop(),
  missing:d=>d.views.pop()
})){
  const c=structuredClone(data);change(c);
  assert.throws(()=>verify(c),{code:'ERR_ASSERTION'},name);rejects.push(name);
}
// A map-only hit must not pass when the faces are missing.
assert.throws(()=>lines([]),{code:'ERR_ASSERTION'});rejects.push('no panels');
eq(verify(data),counts);
console.log('Regression PASS',rejects.length,hash(rejects));
