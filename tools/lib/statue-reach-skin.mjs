// R461. Rebuild the skin using the game's own revision and compare against
// each browser submission, even those taken with the catch light out.
import assert from 'node:assert/strict';
import {Matrix4,Vector3} from 'three';
import {progress} from './catch-poses.mjs';
import {C,hz} from './catch-routes.mjs';
import {cameraView} from './creature-camera.mjs';
import {round} from './creature-geometry.mjs';
import {digest} from './locker-night.mjs';
import {hit} from './statue-reach-read.mjs';

const eq=assert.deepEqual,near=(x,y)=>assert(Math.abs(x-y)<2e-7,[x,y].join(' != '));
const names=['hands 0','hands 1'];
const limb=p=>/^(arms|hands) [01]$/.test(p.name);
const range=v=>[Math.min(...v),Math.max(...v)].map(round);
const first=v=>v.findIndex(Boolean);

function checkVertices(a,parts,indices,pose){
  const corners=indices.map(k=>parts[0].pts[k]),head=parts.find(p=>p.name==='head').values;
  eq(corners.length,pose.corners.length);
  corners.forEach((p,j)=>near(p.distanceTo(new Vector3(...pose.corners[j])),0));
  near(new Vector3(...pose.head).distanceTo(new Vector3().setFromMatrixPosition(a.r.head.matrixWorld)),0);
  return pose.lenses.map(c=>{
    const inv=new Matrix4().fromArray(c.camera).invert(),proj=new Matrix4().fromArray(c.view);
    const depths=points=>points.map(v=>-v.clone().applyMatrix4(inv).z);
    const headDepths=depths(head);
    near(c.near,c.view[14]/(c.view[10]-1));near(Math.min(...headDepths),c.minDepth);
    eq(headDepths.filter(d=>d<c.near).length,c.clipped);
    const projected=head.map(v=>v.clone().applyMatrix4(inv).applyMatrix4(proj));
    const x=projected.map(v=>(1+v.x)/2),y=projected.map(v=>(1-v.y)/2);
    [Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)].forEach((v,k)=>near(v,c.bounds[k]));
    const depth=Object.fromEntries(parts.filter(limb).map(p=>[p.name,range(depths(p.values))]));
    return {near:round(c.near),head:round(c.minDepth),depth,
      least:round(Math.min(...depths(corners))),eye:c.camera.slice(12,15)};
  });
}

// CameraView builds an actor-only depth map at actual sample centres and
// checks rays through Three. Keep its per-hand counts (not just the union).
function project(a,p,c,xr){
  const [,,width,height]=c.viewport;
  const {data,marked}=cameraView(a,{width,height,xr,pose:{...c,head:p.head}});
  const hands=names.map(n=>data.stats.find(s=>s.name===n)),head=data.stats.find(s=>s.name==='head');
  return {marked,stats:{width,height,mask:data.mask,check:data.check,head:head.visible,hands,
    together:hands.every(h=>h.visible>0),area:data.area,blockers:data.blockers}};
}

// The hand and sleeve share their bind origin at the shoulder. Compare
// the same point inside the cuff in both transformed spaces. Checking the
// two box ends would count their deliberate overlap as a misalignment.
function cuffs(a){
  const root=a.r.root.scale.x;
  return names.map((name,i)=>{
    const block=a.r.shapes.find(s=>s.name===name);
    const sleeve=a.r.shapes.find(s=>s.name==='arms '+i);
    const wrist=block.at[1]+block.box[1]/2;
    assert(wrist>sleeve.at[1]-sleeve.box[1]/2&&wrist<sleeve.at[1]+sleeve.box[1]/2);
    const at=s=>new Vector3(0,wrist,0).applyMatrix4(s.on.matrixWorld);
    const gap=at(block).distanceTo(at(sleeve));
    near(gap,0);
    const scale=s=>{
      const xyz=new Vector3().setFromMatrixScale(s.on.matrixWorld);
      near(xyz.x,xyz.y);near(xyz.z,xyz.y);assert(xyz.y>0);
      return xyz.y;
    };
    const hand=scale(block),arm=scale(sleeve);
    assert(arm<=root+2e-7);
    return {hand,arm,gap};
  });
}

export async function skin(pkg,v){
  const {actor,hands}=await pkg.site.load('tools/lib/creature-geometry.mjs');
  const a=actor(0),{parts,frames,key}=v.r,indices=a.parts.filter(limb).flatMap(p=>p.vertices);
  eq([a.ids,a.meshes[0].skeleton.bones.map(o=>o.name),indices,a.piece('head').vertices.length],
    [parts.ids,parts.names,parts.indices,parts.head]);
  eq(indices.length,96);
  const poses=[],contact=[],views=new Map();
  let sameLit=0;
  for(const f of frames){
    if(!f.pose)continue;
    const {offset:k,pose:p}=f;
    a.at(p.transforms);
    const geometry=a.geometry(),eyes=checkVertices(a,geometry,indices,p);
    if(k<0)continue;
    const {lit,u}=progress(0,(k+f.alpha)/hz);
    const full=u>=1-1e-10;
    eq(p.spill,lit?C.spill.candela:0,key+' spill '+k);
    near(p.transforms[0][7],1+(C.loom[0]-1)*u*u*(3-2*u));
    const body=digest(p.transforms.filter((_,i)=>!limb({name:a.ids[i][1]})));
    const local=a.geometry('root').filter(limb).map(v=>v.values.map(pt=>pt.toArray().map(round)));
    const arms=digest(local);
    if(lit&&poses.at(-1)?.lit&&Math.abs(u-poses.at(-1).u)<1e-10){
      eq(arms,poses.at(-1).arms,'arm moved during a lit hold '+k);sameLit++;
    }
    for(const [j,row] of eyes.entries()){
      const c=p.lenses[j],metric=hands(a,row.eye);
      row.metric=metric;
      // The camera can change while the Statue is still. Cache only an
      // identical pose, projection, viewport and world-space eye.
      if(full||v.pictures.has(k)){
        const id=digest([p.transforms,p.head,c]);
        let info=views.get(id);
        if(!info||k===hit){
          const {marked,stats}=project(a,p,c,key==='stereo');
          if(info)eq(info,stats);
          views.set(id,stats);info=stats;
          if(k===hit)contact.push({marked,stats,left:c.viewport[0]});
        }
        row.mask=info;
      }
    }
    poses.push({k,lit,full,u,body,arms,eyes});
  }
  const all=poses.flatMap(p=>p.eyes),full=poses.filter(p=>p.full),n=contact.length;
  eq(n,key==='stereo'?2:1);assert(sameLit&&full.length);
  assert(full.every(p=>p.k>=full[0].k)&&poses.slice(full[0].k).every(p=>p.full));
  const every=(fn,which=poses)=>which.flatMap(p=>p.eyes.map(fn));
  const both=full.map(p=>p.eyes.every(row=>row.mask.together));
  // Separate forward travel of the hand relative to its shoulder from
  // travel toward the player. The torso itself moves and grows, and in
  // VR the avatar's origin is not either of the two optical centres.
  const advance=poses[0].eyes.flatMap((_,eye)=>names.map((name,j)=>{
    const path=poses.slice(0,full[0].k+1).map(p=>p.eyes[eye].metric.tips[j]);
    const a=path[0],b=path.at(-1);
    const increments=path.slice(1).map((t,i)=>round(t.forward-path[i].forward));
    const steps=increments.filter(v=>v!==0);
    return {eye,name,from:a.endDistance,to:b.endDistance,gain:round(a.endDistance-b.endDistance),
      forward:round(b.forward-a.forward),moving:steps.length,reversed:steps.filter(v=>v<0).length,
      distances:range(path.map(p=>p.endDistance))};
  }));
  const facts={key,offsets:poses.length,views:all.length,limbVerticesPerView:indices.length,
    advance,
    stillPairs:sameLit,dark:poses.filter(p=>!p.lit).map(p=>p.k),
    full:[full[0].k,full.at(-1).k],held:full.length,together:both.filter(Boolean).length,
    firstBoth:first(both)<0?null:full[first(both)].k,
    near:range(all.map(t=>t.near)),head:range(all.map(t=>t.head)),
    limb:range(all.map(t=>t.least)),nearestMargin:round(Math.min(...all.map(t=>t.least-t.near))),
    hands:names.map(name=>({name,least:round(Math.min(...every(t=>t.depth[name][0]))),
      fullDepth:range(every(t=>t.depth[name],full).flat())})),
    tips:range(every(t=>t.metric.tips.map(v=>v.forward),full).flat()),
    world:range(every(t=>t.metric.tips.map(v=>v.world),full).flat()),
    toPlayer:range(every(t=>t.metric.tips.map(v=>v.toPlayer),full).flat()),
    closerBy:range(every(t=>t.metric.tips.map(v=>v.shoulderDistance-v.endDistance),full).flat()),
    masks:views.size,rays:[...views.values()].reduce((s,t)=>s+t.check.samples,0),
    contact:poses[hit].eyes,history:digest(poses)};
  // Keep the older pose-history digest independent of these additional
  // observations. Both runs must satisfy the cuff test at every step.
  const fit=frames.filter(f=>f.pose&&f.offset>=0).flatMap(f=>{
    a.at(f.pose.transforms);
    return cuffs(a).map(record=>({...record,full:poses[f.offset].full}));
  });
  eq(fit.length,poses.length*2);
  return {facts,poses,contact,fit};
}

// Only for the separated hand silhouettes at the contact instant. Count
// native image differences underneath the independently projected masks,
// not the bright pixels used to colour the diagnostic illustration.
export function difference(before,after,mask){
  const {stats,marked,left}=mask,{width:w,height:h}=stats;
  const pitch=before.length/(3*h);
  eq(before.length,after.length);assert([w,2*w].includes(pitch)&&left+w<=pitch);
  const rows=stats.hands.map(s=>({name:s.name,pixels:0,changed:0,over9:0,
    largestSquare:0,where:null,before:0,after:0,delta:0}));
  const last=rows.map(()=>new Uint16Array(w+1));
  for(let y=0;y<h;y++){
    const now=rows.map(()=>new Uint16Array(w+1));
    for(let x=0;x<w;x++){
      const m=3*(y*w+x);
      if(marked[m]!==95||marked[m+1]!==226||marked[m+2]!==203)continue;
      const candidates=stats.hands.map(({span:s})=>s&&x+.5>=s[0]-1e-6&&x+.5<=s[1]+1e-6&&
        y+.5>=s[2]-1e-6&&y+.5<=s[3]+1e-6);
      eq(candidates.filter(Boolean).length,1,'ambiguous target at '+[x,y]);
      const i=first(candidates),r=rows[i],at=3*(y*pitch+left+x);
      const sum=a=>a[at]+a[at+1]+a[at+2];
      const u=sum(before),v=sum(after),d=Math.abs(u-v);
      r.pixels++;r.before+=u;r.after+=v;r.delta+=d;
      if(!before.subarray(at,at+3).equals(after.subarray(at,at+3)))r.changed++;
      if(d<=9)continue; // same colour-sum difference as xr-edge-pair
      r.over9++;
      const q=now[i][x+1]=1+Math.min(last[i][x],last[i][x+1],now[i][x]);
      if(q>r.largestSquare){r.largestSquare=q;r.where=[x+1-q,y+1-q];}
    }
    now.forEach((v,j)=>{last[j]=v;});
  }
  rows.forEach((v,j)=>{
    eq(v.pixels,stats.hands[j].visible);
    for(const k of ['before','after','delta'])v[k]=v.pixels?round(v[k]/(3*v.pixels)):null;
  });
  return rows;
}
