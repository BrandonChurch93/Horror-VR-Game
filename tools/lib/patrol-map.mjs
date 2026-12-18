// QA 11: grid connectivity is a plan, not a player's trace. The floor check
// reads the separate meshes shipped to the browser, never the nav heights.
import assert from 'node:assert/strict';
import {sha,digest} from './locker-night.mjs';
import {crossing} from './first-repair-plan.mjs';

const eq=assert.deepEqual;
const gap=(x,z,h,f)=>f.shape==='rect'?
  Math.hypot(Math.max(0,f.x0-x-h,x-h-f.x1),Math.max(0,f.y0-z-h,z-h-f.y1)):
  Math.hypot(Math.max(0,Math.abs(x-f.cx)-h),Math.max(0,Math.abs(z-f.cy)-h))-f.r;

// Only the static, untransformed, indexed floor primitives in this build.
// Fail closed rather than guessing how to handle a different glTF layout.
function floor(bytes,id){
  const u=k=>bytes.readUInt32LE(k),off=20+u(12);
  eq([u(0),u(4),u(8),u(16),u(off+4),off+8+u(off)],
    [0x46546c67,2,bytes.length,0x4e4f534a,0x004e4942,bytes.length]);
  const glb=JSON.parse(bytes.toString('utf8',20,off));
  const nodes=glb.scenes[glb.scene??0].nodes.map(i=>glb.nodes[i]).filter(n=>n.name===id+'_floor');
  eq(nodes.length,1);const node=nodes[0];eq(Object.keys(node).sort(),['mesh','name']);
  const primitives=glb.meshes[node.mesh].primitives;eq(primitives.length,1);
  const p=primitives[0];eq(p.mode??4,4);assert(!p.extensions&&!p.targets);
  function stream(index,component,type,stride){
    const a=glb.accessors[index],v=glb.bufferViews[a.bufferView];
    eq([a.componentType,a.type,v.buffer,v.byteStride??stride],[component,type,0,stride]);
    assert(!a.sparse&&!a.normalized&&!v.extensions&&a.count>0);
    const first=(a.byteOffset??0)+(v.byteOffset??0);
    assert((a.byteOffset??0)+a.count*stride<=v.byteLength&&first+a.count*stride<=u(off));
    return Array.from({length:a.count},(_,i)=>off+8+first+i*stride);
  }
  const vertices=stream(p.attributes.POSITION,5126,'VEC3',12).map(at=>{
    const [x,y,z]=[0,4,8].map(d=>bytes.readFloatLE(at+d));
    assert(Number.isFinite(x+z)&&y===0);return [x,z];
  });
  const points=stream(p.indices,5123,'SCALAR',2).map(at=>vertices[bytes.readUInt16LE(at)]);
  assert(points.every(Boolean)&&points.length%3===0);
  const triangles=[];
  for(let i=0;i<points.length;i+=3){
    const tri=points.slice(i,i+3),xs=tri.map(p=>p[0]),zs=tri.map(p=>p[1]);
    // Up-facing winding on XZ; allow ten micrometres for float32 edges.
    const faces=tri.map(([x,z],j)=>{
      const [a,b]=tri[(j+1)%3],dx=a-x,dz=b-z,len=Math.hypot(dx,dz);
      assert(len>0);return (u,v)=>((u-x)*dz-(v-z)*dx)/len;
    });
    assert(faces[0](...tri[2])>0,'floor faces down: '+id);
    triangles.push({tri,x0:Math.min(...xs),x1:Math.max(...xs),z0:Math.min(...zs),z1:Math.max(...zs),
      has:(x,z)=>faces[0](x,z)>=-1e-5&&faces[1](x,z)>=-1e-5&&faces[2](x,z)>=-1e-5});
  }
  return triangles;
}

// Prove that the triangles really form rectangular panels before treating
// any bounding rectangle as covered. The two missing corners must be opposite:
// a repeated triangle or a pair sharing a short edge leaves a hole.
function panels(mesh){
  const groups=new Map();
  for(const {tri,x0,x1,z0,z1} of mesh){
    assert(x0<x1&&z0<z1);
    const box=[x0,x1,z0,z1],key=box.join(':');
    const corners=new Set(tri.map(([x,z])=>{
      assert((x===x0||x===x1)&&(z===z0||z===z1));
      return Number(x===x1)+2*Number(z===z1);
    }));
    eq(corners.size,3);
    if(!groups.has(key))groups.set(key,{box,missing:[]});
    groups.get(key).missing.push([0,1,2,3].find(i=>!corners.has(i)));
  }
  return [...groups.values()].map(({box,missing})=>{
    assert(missing.length===2&&(missing[0]^missing[1])===3,'incomplete floor panel');
    return box;
  });
}

// Partition at every actual float32 edge that cuts the square. Every
// resulting closed rectangle must lie wholly inside at least one panel.
// Unlike centre and corner sampling, this also rejects an interior slit.
function cover(box,tiles){
  const [a,b,c,d]=box;
  if(tiles.some(([l,r,t,u])=>l<=a&&r>=b&&t<=c&&u>=d))return 1;
  const hit=tiles.filter(([l,r,t,u])=>l<b&&r>a&&t<d&&u>c);
  function cuts(lo,hi,i){
    const v=new Set([lo,hi]);
    for(const piece of hit)for(const x of [piece[i],piece[i+1]])if(x>lo&&x<hi)v.add(x);
    return [...v].sort((x,y)=>x-y);
  }
  const x=cuts(a,b,0),z=cuts(c,d,2);
  for(let i=1;i<x.length;i++)for(let j=1;j<z.length;j++){
    if(!hit.some(([l,r,t,u])=>l<=x[i-1]&&r>=x[i]&&t<=z[j-1]&&u>=z[j]))
      throw Error('floor gap in '+box+' at '+[x[i-1],z[j-1]]);
  }
  return (x.length-1)*(z.length-1);
}

export function survey(site,{nav,map,rules,free}){
  const {NX:W,NY:H,res}=nav,N=W*H,R=rules.hand.body;
  const solids=map.furn.filter(f=>!f.walk),step=rules.player.run/60;
  eq([W,H,res,free.length,R,map.rooms.length,map.doors.length,map.furn.length,solids.length],
    [600,400,.1,N,.04,14,23,134,132]);
  eq(map.furn.filter(f=>f.walk).map(f=>f.id),['grating','tomb_roof']);
  assert(solids.every(f=>['rect','circle'].includes(f.shape)));
  // With a diameter below one cell, a legal four-corner footprint always
  // includes a corner in its centre cell. Each accepted axis moves <1 cell.
  // Both X-then-Z intermediate and final centre must be on the same island.
  assert(2*R<res&&Math.max(rules.player.sneak,rules.player.walk,rules.player.run)/60<res);
  assert(step>0&&free.every(v=>v===0||v===1));
  const along=[1,-1,W,-W],dx=[1,-1,0,0],dz=[0,0,1,-1];
  const cell=(x,z)=>Math.floor(z/res)*W+Math.floor(x/res);
  const centre=k=>[(k%W+.5)*res,(Math.floor(k/W)+.5)*res];
  // The desk is on a grid vertex. The first six small inputs go +X, +Z.
  const start=cell(map.start.x+res/2,map.start.y+res/2);
  assert(free[start]);eq([map.start.x,map.start.y,map.start.room],[23,37.4,'office']);
  const adj=new Uint8Array(N),depth=new Int32Array(N),parent=new Int32Array(N).fill(-1);
  let all=0;
  for(let k=0;k<N;k++)if(free[k]){
    all++;assert(k>=W&&k<N-W&&k%W>0&&k%W<W-1,'free border');
    for(let d=0;d<4;d++)if(free[k+along[d]])adj[k]|=1<<d;
  }
  const list=[start];parent[start]=start;
  for(let i=0;i<list.length;i++){
    const k=list[i];
    for(const d of along){
      const j=k+d;
      if(free[j]&&parent[j]===-1){parent[j]=k;depth[j]=depth[k]+1;list.push(j);}
    }
  }
  const detached=new Set(),pockets=[];
  for(let k=0;k<N;k++)if(free[k]&&parent[k]===-1&&!detached.has(k)){
    const group=[k];detached.add(k);
    for(const at of group)for(const d of along){
      const j=at+d;
      if(free[j]&&!detached.has(j)){assert(parent[j]===-1);group.push(j);detached.add(j);}
    }
    pockets.push(group.sort((a,b)=>a-b));
  }
  eq(list.length+detached.size,all);
  const labels=new Int8Array(N).fill(-1),meshes=[],floors=[],rooms={};
  for(const [j,r] of map.rooms.entries()){
    for(const box of r.rects){
      const [x,z,a,b]=box.map(v=>{assert(Number.isInteger(v*10));return v*10;});
      assert(x>=0&&z>=0&&a<=W&&b<=H&&a>x&&b>z);
      for(let y=z;y<b;y++)for(let u=x;u<a;u++){
        assert(labels[y*W+u]===-1);labels[y*W+u]=j;
      }
    }
    const file='rooms/'+r.id+'.glb',raw=site.read('dist/'+file);
    assert(raw.equals(site.read('public/'+file)));
    const triangles=floor(raw,r.id);
    rooms[r.id]=0;meshes.push({id:r.id,sha:sha(raw),triangles:triangles.length});
    floors.push(triangles);
  }
  const names=map.rooms.map(r=>r.id);
  const bins=Array(N);
  const close=new Set(),margins=new Map(),passable=new Set();
  let edges=0,sides=0,nearest={metres:Infinity},floorTests=0;
  function support(k,x,z){
    floorTests++;
    const triangles=bins[k];
    if(triangles)for(const t of triangles)if(t.has(x,z))return;
    throw Error('unsupported floor '+names[labels[k]]+' '+k+' '+x+','+z);
  }
  for(const k of list){
    const [x,z]=centre(k),room=labels[k],h=res/2;
    assert(room>=0&&adj[k]);rooms[names[room]]++;
    bins[k]=floors[room].filter(t=>t.x0<=x+h+1e-5&&t.x1>=x-h-1e-5&&t.z0<=z+h+1e-5&&t.z1>=z-h-1e-5);
    support(k,x,z);
    for(const a of [-h,h])for(const b of [-h,h])support(k,x+a,z+b);
    for(const f of map.furn){
      const distance=gap(x,z,h,f);
      if(f.walk){if(gap(x,z,0,f)===0)passable.add(f.id);continue;}
      if(distance<nearest.metres)nearest={metres:distance,id:f.id,k};
      // This bound covers *any* centre in this cell, with the body attached.
      if(!(gap(x,z,h+R,f)>0))throw Error('footprint on '+f.id+' in '+k);
      if(distance<.4&&adj[k]!==15)for(let d=0;d<4;d++){
        if(adj[k]&(1<<d))continue;
        if(gap(x+dx[d]*res,z+dz[d]*res,h,f)<distance-1e-6){
          close.add(f.id);margins.set(f.id,Math.min(distance,margins.get(f.id)??1));break;
        }
      }
    }
    for(let d=0;d<4;d++)if(adj[k]&(1<<d))edges++;else sides++;
  }
  // Neither nested piece has an independently accessible collision face.
  const nested=solids.filter(f=>!close.has(f.id)).map(f=>f.id);
  eq(nested,['work_sheeted','settee_post']);eq(close.size,130);eq(passable.size,2);
  const by=id=>solids.find(f=>f.id===id);
  const a=by(nested[0]),b=by('work_table'),c=by(nested[1]),d=by('settee');
  assert(a.x0>b.x0&&a.y0>b.y0&&a.x1<b.x1&&a.y1<b.y1);
  assert(Math.hypot(c.cx-d.cx,c.cy-d.cy)+c.r<d.r);
  const summary={grid:sha(free),all,reachable:list.length,pockets,rooms,edges,sides,meshes,
    solids:solids.length,nearby:close.size,proximity:digest([...margins].sort()),nested,
    walkable:[...passable].sort(),nearest,staticProjections:floorTests};
  function check(x,z,eye){
    if(!(eye>=rules.hand.crouch-1e-8&&eye<=rules.hand.eye+1e-8))throw Error('eye height');
    if(!(x>=R&&x<W*res-R&&z>=R&&z<H*res-R))throw Error('outside museum');
    const k=cell(x,z);
    if(parent[k]<0)throw Error('off route component');
    for(let i=-1;i<=1;i+=2)for(let j=-1;j<=1;j+=2)
      if(!free[cell(x+i*R,z+j*R)])throw Error('blocked corner');
    support(k,x,z);return k;
  }
  function wholeFloor(controls=false){
    const tiles=floors.map(panels),doors=new Map(map.doors.map(d=>[d.code,0]));
    let split=0,patches=0,openings=0,margin=Infinity,rejected=0;
    for(const k of list){
      const i=k%W,j=Math.floor(k/W);
      const n=cover([i/10,(i+1)/10,j/10,(j+1)/10],tiles[labels[k]]);
      patches+=n;if(n>1)split++;
      // Once per unordered pair of differently labelled neighbours. Allow
      // for an entire half-cell of transverse displacement plus body radius.
      for(const v of [0,2])if(adj[k]&(1<<v)){
        const q=k+along[v];if(labels[k]===labels[q])continue;
        const cut=crossing(map,centre(k),centre(q),R);
        assert(cut&&cut.margin>=res/2);
        margin=Math.min(margin,cut.margin-res/2);openings++;
        doors.set(cut.door,doors.get(cut.door)+1);
      }
    }
    assert(split>0&&[...doors.values()].every(v=>v>0));
    if(controls){
      const t=floors[0][0],unit=[0,1,0,1];
      assert.throws(()=>panels([t]),/incomplete floor/);rejected++;
      assert.throws(()=>panels([t,t]),/incomplete floor/);rejected++;
      eq(cover(unit,[[0,.25,0,1],[.25,1,0,1]]),2);
      assert.throws(()=>cover(unit,[[0,.25,0,1],[.250001,1,0,1]]),/floor gap/);rejected++;
      assert.throws(()=>cover(unit,[[0,1,0,.8],[0,1,.800001,1]]),/floor gap/);rejected++;
    }
    return {panels:tiles.flat().length,cells:list.length,split,patches,openings,margin,
      doors:Object.fromEntries(doors),rejected};
  }
  return {summary,labels,adj,start,parent,depth,along,dx,dz,cell,centre,check,wholeFloor,
    projections:()=>floorTests,room:k=>names[labels[k]]};
}

// One arc for each direction of every horizontal or vertical free pair.
// Unlike a flood fill, this also goes *through* doors outside a spanning tree.
export function circuit({adj,start,along,summary}){
  const left=adj.slice(),stack=[start],order=[];
  while(stack.length){
    const k=stack.at(-1);
    if(!left[k]){order.push(stack.pop());continue;}
    const i=31-Math.clz32(left[k]);left[k]^=1<<i;stack.push(k+along[i]);
  }
  eq(order.length,summary.edges+1);eq(order[0],start);eq(order.at(-1),start);
  return order.reverse();
}
