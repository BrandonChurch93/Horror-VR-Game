// R686. Compare full stereo buffers before JPEG encoding. Use the
// actual lenses, not a fixed number of rows measured from the top.
// node tools/lib/skylip-pixels.mjs [recording] [R685 archive]
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Matrix4,Ray,Sphere,Vector3} from 'three';
import {hash,sha} from './listener-walk.mjs';
import {measure} from './diorama-eyes.mjs';
import {order} from './diorama-route.mjs';
import {control,open} from './skylip-run.mjs';
import {analyse,rayAt} from './skylip-rays.mjs';
import {compareState} from './skylip-shell.mjs';
const eq=assert.deepStrictEqual,n=640;
const diff=(x,y,i)=>x[i]!==y[i]||x[i+1]!==y[i+1]||x[i+2]!==y[i+2];
const strong=(x,y,i)=>Math.abs(x[i]+x[i+1]+x[i+2]-y[i]-y[i+1]-y[i+2])>9;
const round=x=>+x.toFixed(7);

// hall.py omits five sides of the glass box. R685's bounded slab is
// useful for sizing, but only the two exported front triangles are
// glass. Read the actual indexed faces, including their float rounding.
function frontPane(){
  const buf=readFileSync('public/rooms/hall.glb');
  eq(sha(buf),'adab31f3009da892b87d54da9bfcb6cc01fc5897b7a223a35e43e3865fdb9375');
  const end=20+buf.readUInt32LE(12),doc=JSON.parse(buf.subarray(20,end));
  eq(buf.toString('ascii',end+4,end+8),'BIN\0');
  eq(doc.nodes[0],{mesh:0,name:'hall_case'});assert(doc.scenes[doc.scene].nodes.includes(0));
  const [p]=doc.meshes[0].primitives;
  eq(doc.materials[p.material].name,'hall_case');
  const offset=(i,kind,type)=>{
    const a=doc.accessors[i],v=doc.bufferViews[a.bufferView];
    eq([a.type,a.componentType,v.buffer,v.byteStride],[kind,type,0,undefined]);
    return end+8+v.byteOffset+(a.byteOffset??0);
  };
  const start=offset(p.attributes.POSITION,'VEC3',5126),index=offset(p.indices,'SCALAR',5123);
  const v=i=>new Vector3(...[0,4,8].map(k=>buf.readFloatLE(start+12*i+k)));
  const faces=[];
  for(let k=0;k<doc.accessors[p.indices].count;k+=3){
    const ids=[0,1,2].map(j=>buf.readUInt16LE(index+2*(k+j)));
    if(ids.every(i=>i>=84&&i<=87))faces.push(ids);
  }
  eq(faces,[[84,85,86],[84,86,87]]);
  eq([84,85,86,87].map(i=>v(i).toArray().map(x=>+x.toFixed(4))),
    [[32.64,.9,14.78],[40.5,.9,14.78],[40.5,2.62,14.78],[32.64,2.62,14.78]]);
  return faces.map(f=>f.map(v));
}
const glazing=frontPane();
function throughGlass(lens,head){
  const matrix=a=>new Matrix4().fromArray(a);
  const world=matrix(lens.view),eye=new Vector3().setFromMatrixPosition(world);
  const inv=matrix(lens.proj).invert();
  const shape=matrix(head).multiply(new Matrix4().makeScale(.13,.2,.15));
  const local=shape.clone().invert(),sphere=new Sphere(new Vector3(),1);
  return (x,y)=>{
    const point=new Vector3(2*(x+.5)/n-1,1-2*(y+.5)/n,0).applyMatrix4(inv).applyMatrix4(world);
    const ray=new Ray(eye,point.sub(eye).normalize());
    const first=ray.clone().applyMatrix4(local).intersectSphere(sphere,new Vector3());
    assert(first,'ray outside the head projection');
    const distance=eye.distanceToSquared(first.applyMatrix4(shape));
    return glazing.some(face=>{
      const hit=ray.intersectTriangle(...face,false,new Vector3());
      return hit!==null&&eye.distanceToSquared(hit)<distance;
    });
  };
}

// A pinhole scanline meets a flat, rectangular mask in a line segment.
// Both extremes inside the raised strip imply all changed pixels in
// between are in it. Also test each layer with the figure omitted;
// comparison of the two whole images alone would miss an obstruction.
export function extent(a,b,e){
  const old=a.r.hide,now=b.r.hide;
  compareState(old,now);
  eq(a.s.draw.eyes,b.s.draw.eyes);eq(a.s.head,b.s.head);
  eq(Object.keys(a.b),Object.keys(b.b));
  const at=now.on?rayAt(b.s.draw.eyes[e],now):null;
  const cache=new Map(),layer={};
  for(const {mode} of b.s.frames){
    const u=a.b[mode],v=b.b[mode];
    eq([u.length,v.length],[6*n*n,6*n*n]);
    if(!at||mode.startsWith('slot')||b.r.veil.dark===1||b.r.phase==='caught')
      assert(u.equals(v),[b.r.phase,mode,b.s.step,'changed when lining was absent or black'].join(' '));
    if(u.equals(v)){layer[mode]=null;continue;}
    if(cache.get(u)?.has(v)){layer[mode]=cache.get(u).get(v);continue;}
    let count=0,low=Infinity,high=-Infinity,across=0,left=n,right=-1,first=n,last=-1;
    for(let y=0;y<n;y++){
      let l=n,r=-1;
      for(let x=0,i=3*n*(2*y+e);x<n;x++,i+=3){
        if(!diff(u,v,i))continue;
        l=Math.min(x,l);r=x;count++;
      }
      if(r<0)continue;
      for(const x of [l,r]){
        const q=at(x,y);assert(q);
        assert(q.y>old.over&&q.y<now.over+now.soft.over&&Math.abs(q.x)<now.room,
          [mode,b.s.step,e,x,y,q.x,q.y].join(' '));
        low=Math.min(low,q.y);high=Math.max(high,q.y);across=Math.max(across,Math.abs(q.x));
      }
      first=Math.min(y,first);last=y;left=Math.min(l,left);right=Math.max(r,right);
    }
    const result=layer[mode]=count?{count,box:[left,first,right,last],strip:[low,high,across].map(round)}:null;
    if(!cache.has(u))cache.set(u,new Map());
    cache.get(u).set(v,result);
  }
  return layer;
}

// Measure each projected-head ray separately instead of subtracting
// totals. A new bright region must not conceal the loss of another.
function gain(a,b,e){
  const seen=(q,i)=>strong(q.b.held,q.b.pursuer,i);
  const at=b.r.hide.on?rayAt(b.s.draw.eyes[e],b.r.hide):null;
  const window=at&&throughGlass(b.s.draw.eyes[e],b.s.drawnPose.head);
  const crossings=[];
  const contrast=(q,i)=>{
    const sum=a=>a[i]+a[i+1]+a[i+2];
    return sum(q.b.held)-sum(q.b.pursuer);
  };
  let kept=0,added=0,lost=0,glass=0,slot=0,net=0;
  for(const [start,len] of b.s.head[e]){
    for(let j=start;j<start+len;j++){
      const y=Math.floor(j/n),x=j%n,i=3*(n*(y*2+e)+x);
      const p=seen(a,i),q=seen(b,i);
      const old=contrast(a,i),fresh=contrast(b,i);
      net+=Math.abs(fresh)-Math.abs(old);
      if(p&&q)kept++;
      else if(p){
        lost++;
        const yAt=at(x,y).y;
        assert(yAt>a.r.hide.over&&yAt<a.r.hide.over+a.r.hide.soft.over);
        crossings.push([x,y,old,fresh]);
      }
      else if(q){
        added++;
        assert(at&&at(x,y)?.glass,'added ray missed the bounded pane');
        assert(window(x,y),'added ray missed the actual front glass before the head');
        glass++;
        if(b.b.slot&&strong(b.b.slot,b.b.slotPursuer,i))slot++;
      }
    }
  }
  // Keep every downward crossing, not just the net improvement.
  // Four pixels of the old fade at 79.5 seconds remain nonzero but
  // now sum to nine. No other crossing or per-eye loss is expected.
  const edge=b.s.step===4771&&e===0;
  eq(crossings,edge?[[253,169,-10,-9],[234,170,-10,-9],[248,171,-11,-9],[255,171,-10,-9]]:[]);
  if(edge)eq([kept,added,lost,net],[396,500,4,30440]);
  assert(net>=0&&added>=lost);
  return {kept,added,lost,glass,slot:b.b.slot?slot:null,net,crossings};
}
function board(a,b,e){
  if(!b.b.bare)return null;
  let pixels=0,changed=0,obstructed=0;
  for(let y=0;y<n;y++)for(let x=0,i=3*n*(2*y+e);x<n;x++,i+=3){
    const p=diff(a.b.held,a.b.bare,i),q=diff(b.b.held,b.b.bare,i);
    if(!p&&!q)continue;
    pixels++;
    if(p!==q||diff(a.b.held,b.b.held,i)||diff(a.b.bare,b.b.bare,i))changed++;
    if(diff(b.b.bare,b.b.barePursuer,i)&&!diff(b.b.held,b.b.pursuer,i))obstructed++;
  }
  eq(changed,0,'grip text changed');
  return {pixels,changed,obstructed};
}
export function compare(a,b,old,fresh){
  const k=b.s.step,mode=fresh.m;
  eq([old.m,old.k,old.a,old.lens,old.heading,old.view,old.prompt,old.corners],
    [mode,k,fresh.a,fresh.lens,fresh.heading,fresh.view,fresh.prompt,fresh.corners]);
  const eyes=[0,1].map(e=>{
    const layers=extent(a,b,e),d=gain(a,b,e),words=board(a,b,e);
    const before=old.eyes[e].seen,after=fresh.eyes[e].seen;
    eq([before.projected,before.headStrong,after.headStrong],
       [after.projected,d.kept+d.lost,d.kept+d.added]);
    if(b.b.slot){
      for(const key of ['headStrong','changed','strong'])eq(old.eyes[e].slot[key],fresh.eyes[e].slot[key]);
    }
    const head=[before.headStrong,after.headStrong];
    if(k===5041){
      eq([head[0],d.lost,d.glass],[0,0,d.added]);
      if(mode!=='stick')assert(d.slot>0,'missing pair behind the lining');
      else eq(d.slot,null); // stick shares the still view, not its diagnostic redraws
      assert(d.added>0,'no head contrast on the return');
    }
    const grid=[old,fresh].map(r=>{
      const c=r.eyes[e].grid;
      return [c.changed,c.meanDifference,c.clears];
    });
    return {head,figure:[before.strong,after.strong],projected:after.projected,delta:d,
      grid,words,live:layers.live,layerHash:hash(layers),control:fresh.eyes[e].slot?.headStrong??null};
  });
  return {mode,k,t:b.r.t,age:fresh.a,on:b.r.hide.on,dark:fresh.dark,phase:b.r.phase,
    eyes,whole:fresh.corners,frame:sha(b.b.live)};
}
export function pair(a,b,log=false){
  const geometry=analyse(a);
  eq(hash(geometry),'a45f85a2ab0f6742570a304b15261916c2839bdee9c96fa772883f7453f578f6');
  const old=measure(a),fresh=measure(b);
  eq(hash(old),'c8e56cde5cbc302a6306461694cc10abb2b6651aaa1b8c9b0d6b729865fb28d3');
  const rows=[];
  for(const m of order){
    const orig=a.result[m].observations;
    for(const [index,o] of b.result[m].observations.entries()){
      const j=rows.length,q=compare(orig[index],o,old[j],fresh[j]);
      if(log)console.log('Eye',JSON.stringify(q));
      rows.push(q);
    }
  }
  eq(rows.length,67);
  const eyes=rows.flatMap(q=>q.eyes),hidden=rows.filter(q=>q.on),changes=rows.filter(q=>q.eyes.some(x=>x.live));
  const on=changes.flatMap(x=>x.eyes.filter(q=>q.live)),passes=rows.filter(r=>r.k===5041);
  eq(passes.map(q=>q.mode),['still','stick','lean']);
  eq(passes[0].frame,passes[1].frame);
  eq(passes[0].eyes.map(x=>x.head),passes[1].eyes.map(x=>x.head));
  const cut=rows.filter(t=>t.phase==='caught');
  eq(cut.length,16);assert(cut.every(r=>!r.eyes.some(e=>e.live)));
  const sum=f=>eyes.reduce((s,y)=>s+f(y),0);
  const grid=[0,1].map(i=>sum(x=>+x.grid[i][2]));
  const losses=rows.flatMap(t=>t.eyes.flatMap((x,e)=>x.grid[0][2]&&!x.grid[1][2]?
    [[t.mode,t.k,t.age,e,x.grid]]:[]));
  eq(losses,[]);
  eq(rows.flatMap(t=>t.eyes.flatMap((x,e)=>x.delta.lost?[[t.mode,t.k,e,x.delta.lost]]:[])),
    [['still',4771,0,4]]);
  const totals={samples:rows.length,hidden:hidden.length,changed:changes.length,eyes:on.length,
    positions:sum(x=>x.live?.count??0),high:Math.max(...on.map(x=>x.live.strip[1])),
    low:Math.min(...on.map(x=>x.live.strip[0])),lost:sum(x=>x.delta.lost),kept:sum(x=>x.delta.kept),
    added:sum(x=>x.delta.added),glass:sum(x=>x.delta.glass),words:sum(x=>x.words?.pixels??0),
    altered:sum(x=>x.words?.changed??0),catchViews:cut.length,grid,losses};
  return {totals,stereo:hash(fresh),rows:hash(rows),after:hash(b.store),rays:hash(geometry)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,from,...extra]=process.argv.slice(2);eq(extra,[]);
  const a=await control(from),b=await open(dir,a);
  const result=pair(a,b,true);
  console.log('Stereo',hash(result),JSON.stringify(result));
}
