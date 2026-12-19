// Validate a triangle-based release, never the rejected height-cell format.
// A source checkout with a valid header but an older served payload fails.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {sha,digest} from './locker-night.mjs';
import {Vector3} from 'three';
import {world,floors,hits} from './throw-skin.mjs';
import {packed,surfaceGame} from './comfort-release.mjs';
import {throwLine} from './throw-line.mjs';
import {wrap} from './xr-shelter-stick.mjs';

const eq=assert.deepEqual;
// Compare the actual triples of positions, not the bake program's count.
// Two coincident faces require two records. Order of vertices and changes
// to indexing are immaterial. Preserve the multiplicity of every triangle.
const key=points=>points.map(p=>p.map(Math.fround).join(',')).sort().join(';');
function covering({head,bytes},rooms){
  const data=Buffer.from(bytes.buffer,bytes.byteOffset,bytes.byteLength);
  const point=n=>[0,4,8].map(k=>data.readFloatLE(n*12+k));
  const bank=new Map(),missing=[],byRoom={};
  for(let i=12*head.verts;i<bytes.byteLength;i+=12){
    const k=key([0,4,8].map(n=>point(data.readUInt32LE(i+n))));
    bank.set(k,(bank.get(k)??0)+1);
  }
  let matched=0;
  for(const [name,faces] of Object.entries(rooms)){
    const start=matched;
    for(const f of faces){
      const k=key(f.points.map(p=>p.toArray())),n=bank.get(k);
      if(!n){missing.push([f.part,f.face,k]);continue;}
      bank.set(k,n-1);matched++;
    }
    byRoom[name]=[faces.length,matched-start];
  }
  const unused=[...bank.values()].reduce((s,v)=>s+v,0);
  eq(matched+unused,head.tris);
  return {matched,missing,byRoom,unused};
}

// This catalogue is made independently of the bake and of the trial.
// Check all 14 room files. A throw can leave one of the nine starting rooms.
async function catalogue(lab,raw){
  const fixed=await world(lab,JSON.parse(raw)),all={};
  const fittings={},plane=await floors(lab,all,fittings);
  eq(Object.keys(all).length,14);eq(Object.keys(fixed).length,9);
  const triples=faces=>faces.map(f=>key(f.points.map(p=>p.toArray()))).sort();
  const summary={};
  for(const [room,faces] of Object.entries(all)){
    const list=triples(faces);
    if(fixed[room])eq(digest(list),digest(triples(fixed[room])),room);
    summary[room]=[list.length,digest(list)];
  }
  const seal=digest([summary,triples(plane)]);
  console.log('Reference solid groups',JSON.stringify(Object.fromEntries(
    Object.entries(summary).map(([k,a])=>[k,a[0]]))));
  console.log('Museum faces',Object.values(all).reduce((s,v)=>s+v.length,0),'floor triangles',plane.length);
  console.log('Museum faces SHA-256',seal);
  console.log('Flat groups outside the opaque test',JSON.stringify(Object.fromEntries(
    Object.entries(fittings).map(([k,v])=>[k,v.length]))),digest(triples(Object.values(fittings).flat())));
  return {all,seal,plane,fittings};
}
function test(){
  // Index reordering is fine; a duplicate cannot stand in for a missing face.
  const points=[[0,0,0],[1,0,0],[0,1,0],[0,0,1]],report={bytes:Buffer.alloc(72),head:{verts:4,tris:2}};
  points.flat().forEach((v,i)=>report.bytes.writeFloatLE(v,4*i));
  [2,1,0,0,1,2].forEach((v,i)=>report.bytes.writeUInt32LE(v,48+4*i));
  const face=(i,j)=>({part:'fixture',face:i,points:[0,1,j].map(k=>({toArray:()=>points[k]}))});
  const a=covering(report,{room:[face(1,2),face(2,2)]});
  const b=covering(report,{room:[face(1,2),face(2,3)]});
  eq([a.matched,a.unused,a.missing.length,b.matched,b.unused,b.missing.length,b.missing[0][1]],
     [2,0,0,1,1,1,2]);
  console.log('Duplicate and missing triangle controls passed');
}
// The two disputed N21 releases in the owner's synthetic 504-flight
// test. These placements are NOT normal controller visits. Unlike that
// test, inspect the exact release as well as the first moving sample.
// Compare the drawn triangles rather than the full-height outline.
function along(part,room,from,to){
  const a=new Vector3(...from),b=new Vector3(...to);
  const list=hits(part,room,a,b,0,'probe').touched.sort((p,q)=>p.when-q.when);
  if(!list.length)return null;
  const {mesh,face,piece,triangle,when,at}=list[0],n=room.find(f=>f.part===mesh&&f.face===face).normal;
  return {count:list.length,mesh,face,piece,triangle,when,at,ny:n.y};
}
function firstBelow(form,room,from){
  const r=along(form,room,from,[from[0],0,from[2]]);
  return r&&{...r,drop:r.when*from[1]};
}
function synthetic(lab,form,room,way,side,speed,up,code='N21',cell=[278,237]){
  const {data}=lab.m,{makeBody,openSession,nav,map,sim,rules}=data;
  const body=makeBody(data),empty=()=>({...lab.api.words.blankIntent(),flashlight:false});
  let intent=empty();
  const source={name:'R464 synthetic release',read:()=>intent,start(){},stop(){}};
  const session=openSession({body,nav,map,sim,rules,source,seed:5,brain:null});
  const m=body.makers.find(o=>o.code===code),{res}=nav;assert(m&&res>0);
  const here=()=>[m.x,m.y,m.z],step=patch=>{intent={...empty(),...patch};session.step();};
  let taken=false;
  for(let radius=0;radius<=30&&!taken;radius++){
    for(let j=-radius;j<=radius&&!taken;j++)for(let i=-radius;i<=radius&&!taken;i++){
      if(Math.max(Math.abs(i),Math.abs(j))!==radius)continue;
      const x=(Math.floor(m.x/res)+i+.5)*res,z=(Math.floor(m.z/res)+j+.5)*res;
      if(Math.hypot(x-m.x,z-m.z)>m.take-.02||body.put(x,z,m.x,m.z)!==true)continue;
      step({grab:true});step();taken=body.state.holding===m.i;
    }
  }
  assert(taken);
  const [x,z]=cell.map(k=>(k+.5)*res),angle=way*Math.PI/4;
  const tx=x+3*Math.cos(angle),tz=z+3*Math.sin(angle);
  eq(body.put(x,z,tx,tz),true);
  const l=Math.hypot(tx-x,tz-z),u=(tx-x)/l,v=(tz-z)/l;
  const hand=[x+.35*u-side*v,1.2,z+.35*v+side*u];
  for(let i=0;i<3;i++)step({hand});
  eq(here(),hand);eq(body.state.holding,m.i);
  step({hand,throw:{dir:[u,up,v],speed}});
  const path=[here()];
  while(m.air&&path.length<120){step({hand});path.push(here());}
  eq([!!m.air,!!m.broken],[false,true]);
  const rounded=hand.map(Math.fround),course=[];
  for(const [i,p] of path.entries()){
    const f=along(form,room,i?path[i-1]:hand,p);
    if(f)course.push({i,...f});
  }
  return {way,side,speed,up,hand,first:path[0],last:path.at(-1),steps:path.length,
    atRelease:along(form,room,hand,hand),atDrawPrecision:along(form,room,rounded,rounded),
    below:firstBelow(form,room,hand),initialSegment:along(form,room,hand,path[0]),
    firstHit:course[0]??null,motion:digest(path)};
}
async function witnesses(lab,raw){
  const {pair}=await import('./throw-contact.mjs');
  const rooms=await world(lab,JSON.parse(raw));
  const get=(code,method,side=0)=>{
    let form;
    const routes=new Map(lab.routes),r=routes.get(code),alias='mouse-wall';
    if(side){
      const yaw=wrap(r.item.paths[alias].yaw+side*Math.PI/72);
      const cmd=throwLine(lab.m,r.p,r.item.height,method,'wall',yaw);
      routes.set(code,{...r,item:{...r.item,paths:{...r.item.paths,[alias]:cmd}}});
    }
    const {a,skin}=pair({...lab,routes},{code,method,kind:'wall'},rooms,
      {actual:true,add:()=>{},footprint:f=>{assert(!form);form=f;}});
    eq(digest(form.basis),skin.forms[0].matrix);
    return {form,a,room:rooms[r.item.room],skin};
  };
  const {form,room}=get('N21','left');
  eq([form.id,form.faces.length],['shatter',448]);
  const two=[synthetic(lab,form,room,5,.25,5,.5),synthetic(lab,form,room,7,-.25,9,.25)];
  for(const r of two)console.log('Rope',JSON.stringify(r));
  const lobby=[];
  for(const side of [-1,0,1]){
    const {form:f,a,room:wall,skin}=get('N29','mouse',side);
    eq(f.id,'clatter');const start=a.command.from,end=a.row.flight.at(-1),rounded=end.map(Math.fround);
    // Inspect the unmodified mouse release; a contact within a step
    // does not imply that the initial position was inside a surface.
    const raised=[rounded[0],rounded[1]+.00001,rounded[2]];
    const hit=firstBelow(f,wall,start);
    const item={side,active:digest(a),contact:skin.proof,start,end,rounded,
      atRelease:along(f,wall,start,start),onFirstStep:along(f,wall,start,a.row.flight[0]),
      below:hit,offsetY:hit?hit.at[1]-end[1]:null,atRest:along(f,wall,end,end),
      displayed:along(f,wall,rounded,rounded),raisedTenMicrons:along(f,wall,raised,raised)};
    lobby.push(item);console.log('Plaster',JSON.stringify(item));
  }
  console.log('Release witnesses SHA-256',digest([lab.identity,two,lobby]));
}

// Night 178: three more paths marked clear by the sampled-line judge.
// The old endpoint and the shortened endpoint are observations to
// reproduce, not targets sent to the body. Check the break separately.
async function gallery(lab,raw,{all,fittings,plane}){
  const {pair}=await import('./throw-contact.mjs');
  const origin=await world(lab,JSON.parse(raw));
  let jar,bits;
  const {skin}=pair(lab,{code:'N26',method:'left',kind:'wall'},origin,
    {actual:true,add:()=>{},footprint:(f,b)=>{assert(!jar);jar=f;bits=b;}});
  eq([jar.id,bits.length,digest(jar.basis)],['shatter',9,skin.forms[0].matrix]);
  const original=lab.identity.game===packed.game;
  if(!original)eq(lab.identity.game,surfaceGame.game);
  const rows=[],faces=[...Object.values(all).flat(),...Object.values(fittings).flat(),...plane];
  const plans=[
    [[440,325],2,.25,5,.5,[43.8,0,36.32863756549959],[43.8,0,35.136067977499735]],
    ...[-.25,.25].map(side=>[[560,375],4,side,9,.25,[49.00601674899717,0,37.55-side],
      [52.64405112454219,0,37.55-side]])
  ];
  for(const [cell,way,side,speed,up,before,trial] of plans){
    const row=synthetic(lab,jar,faces,way,side,speed,up,'N26',cell);
    eq(row.steps,46);
    assert(new Vector3(...row.last).distanceTo(new Vector3(...(original?before:trial)))<1e-10);
    const broken=bits.map(p=>along(p,faces,row.last,row.last));
    const evidence={cell,...row,broken};
    rows.push(evidence);
    console.log('Gallery path',JSON.stringify(evidence));
  }
  console.log('Gallery paths SHA-256',digest([lab.identity,rows]));
}

if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [dir,sweep,option,...extra]=process.argv.slice(2);
  assert(!extra.length&&sweep&&(!option||['--control','--witness','--gallery'].includes(option)));
  test();
  const {releaseLab}=await import('./throw-contact.mjs'),lab=await releaseLab(dir);
  try{
    const raw=read(sweep);
    eq(sha(raw),'5f67e91001d2ff1816e7654aea3e37af18df253c8e9ee170ea4143707bdcf351');
    const {all:rooms,seal,plane,fittings}=await catalogue(lab,raw),solid=lab.m.data.solid;
    if(option==='--gallery'){
      await gallery(lab,raw,{all:rooms,plane,fittings});
    }else if(option==='--witness'){
      assert([packed.game,surfaceGame.game].includes(lab.identity.game));
      await witnesses(lab,raw);
    }else if(option){
      eq(lab.identity.game,packed.game);assert(!solid);
    }else{
    const {byRoom,matched,missing,unused}=covering(solid,rooms);
    const {bytes,verts,tris,sha256}=solid.head;
    console.log('Drawn triangles',JSON.stringify({bytes,verts,tris,sha256,byRoom,matched,missing:missing.length,unused}));
    for(const miss of missing.slice(0,6))console.log('Missing',...miss);
    eq(missing.length,0);eq(Object.keys(byRoom).length,14);
    const ground=covering(solid,{...rooms,ground:plane,...fittings});
    console.log('Also matched floor and flat materials',JSON.stringify(ground.byRoom));
    eq(ground.unused,0);eq(ground.missing.length,0);eq(ground.matched,tris);
    // A face moved by one millimetre must no longer be covered. This
    // comparison uses a copy and never writes to the game or its data.
    const copy=structuredClone(solid),f=rooms.paintings[0];
    const v=f.points[0].toArray().map(Math.fround),b=Buffer.from(copy.bytes.buffer);
    let changes=0;
    for(let j=0;j<12*verts;j+=12)if(v.every((x,k)=>x===b.readFloatLE(j+4*k))){
      b.writeFloatLE(v[1]+.001,j+4);changes++;
    }
    assert(changes>0);
    const negative=covering(copy,{paintings:rooms.paintings});
    assert(negative.missing.some(([p,i])=>p===f.part&&i===f.face));
    eq(sha(solid.bytes),sha256);
    console.log('Rejected altered copy',changes,negative.missing.length);
    console.log('Triangle coverage SHA-256',digest([lab.identity,seal,ground.byRoom,ground.matched,negative.missing]));
    }
  }finally{await lab.close();}
}
