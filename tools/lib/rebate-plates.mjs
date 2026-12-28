// R789. The first sheet uses both submitted lenses, unshifted. The
// second deliberately steps outside, isolates the leaf and cuts a
// section on the real rear face. Neither is a lit gameplay capture.
// node tools/lib/rebate-plates.mjs labels|framing
// node tools/lib/rebate-plates.mjs write|read|delivered out/work/plates546
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {room} from './baffle-room.mjs';
import {tools,paint,V,xyz} from './scuttle-scene.mjs';
import {id} from './riser-depth.mjs';
import {tag,board,solid} from './rebate-stall.mjs';
import {replay,material} from './rebate-sight.mjs';
import {assemble,labels} from './alms-plates.mjs';
import {views,light} from './caddy-light.mjs';
import {raster,count} from './vessel-raster.mjs';

const eq=assert.deepStrictEqual,n=640;
export const renderer='Middle stall, seed 19. Stereo depth at the original lenses; pink hatching marks wood in front of the head. Separately, the isolated door and Listener stand-in under a work lamp beside a section through the back of the door. Pink lines are real cuts. Not game lighting or Quest footage.';
export const spec=[
  [1751,'Listener catch with the fixed and swinging stall door in stereo depth',[
    ['fixed','Fixed door   /   Pink marks lost view','Stereo depth   ·   +17',true],
    ['open','Trial door   /   Same instant','Stereo depth   ·   +17',false],
    ['rush','Trial door   /   The lunge','Stereo depth   ·   +24',false]]],
  [1752,'Where the trial door crosses the Listener under a work light and in section',[
    ['shut','Work light   /   Door shut','Section   ·   No cut at +0',false],
    ['turn','41°   /   Head in the wood','Pink   ·   Door cuts at +8',true],
    ['ear','90°   /   Ear still caught','Pink   ·   Door cuts at +24',true]]]
];
const picks=[0,8,17,24];
const studies=[
  ['shut',0,[35.97,.90,37.93],[-1.30,1.06,-4.15],2.52,-.32],
  ['turn',8,[36.10,.91,38.53],[1.65,.83,-3.70],2.31,.195],
  ['ear',24,[36.40,.80,38.43],[-1.28,.89,-4.16],2.65,-.05]
];

// Colour only pixels whose nearest opaque surface is really wood.
// Depth and ownership are read independently in layers(), including
// when the door swings completely out of the projected head area.
function tint(art,d,{surface,lost,evidence}){
  eq([sha(surface),sha(lost),d.out.mask],[evidence.key,evidence.blocked,sha(d.mask)]);
  const pixels=art.eyePixels(d),base=sha(pixels);
  let marked=0,hatch=0;
  for(let i=0;i<n*n;i++){
    if(!surface[i]){eq(lost[i],0);continue;}
    const name=material[surface[i]-1];assert(name);eq(d.mask[i],id.other);
    const scale=pixels[3*i+2]/123;
    const tint=name===tag||name===board?[178,123,78]:[102,87,80];
    for(let c=0;c<3;c++)pixels[3*i+c]=Math.round(scale*tint[c]);
    if(!lost[i])continue;
    eq(surface[i],lost[i]);marked++;
    const x=i%n,y=Math.floor(i/n);
    if((x+y)%12>=4&&x>0&&x<n-1&&lost[i-1]&&lost[i+1]&&lost[i-n]&&lost[i+n])continue;
    pixels.set([255,103,162],i*3);hatch++;
  }
  eq(marked,Object.values(evidence.over).reduce((a,b)=>a+b,0));
  eq(!!hatch,!!marked);
  return {pixels,proof:{base,marked,hatch,mask:d.out.mask,wood:evidence,
    counts:d.out.count,over:d.out.overHead,rays:d.out.rays}};
}
function stereo(art,images,name,q,trial){
  const {row,beforeInk,afterInk,stock,swing}=q;eq(row.fade,0);
  const data=trial?swing:stock,ink=trial?afterInk:beforeInk;
  const eyes=data.map((d,e)=>tint(art,d,ink[e]));
  const counts=trial?row.swing:row.stock;
  eq(eyes.map(d=>d.proof.marked),counts.map(a=>a.block));
  for(const a of counts){assert(a.head>0);eq(a.block===0,trial);}
  const pixels=art.together(...eyes.map(d=>d.pixels));
  const notes={source:'stereo depth',trial,age:row.t,deg:trial?row.deg:0,frame:hash(row),
    pose:row.pose,trace:row.traces[Number(trial)],counts,pair:eyes.map(d=>d.proof)};
  images.set(name,{notes,pixels});
  console.log('Eyes',name,row.t,hash(row),sha(pixels));
}

// Copy posed triangles, not bounding boxes. Facet normals and diagnostic
// tints identify the stand-in, its two ears and the original wood.
const ink={head:[.18,.56,.67],jaw:[.78,.19,.10],ear0:[.98,.46,.092],ear1:[.98,.60,.16],
  [tag]:[.31,.15,.07],[board]:[.26,.11,.05]};
function piece(batch,floor=false){
  const {name,faces}=solid(batch),pts=[],idx=[];
  for(const {tri:[a,b,c]} of faces){
    const normal=new T.Triangle(a,b,c).getNormal(V()).toArray();
    for(const p of [a,b,c]){idx.push(pts.length);pts.push([...p.toArray(),...normal,0,0]);}
  }
  return {part:floor?'floor':name,piece:name,surface:name,pts,idx,obj:!floor,tint:ink[name]??[.12,.26,.35]};
}

// Projection from inside the stall onto the moving leaf. The plane is
// obtained from the actual four corners of its rectangular backing.
// Clip each triangle's section line to that rectangle. A projection
// overlap on its own must never produce a pink line.
function section({pair,row}){
  const {door:[,rear],after:{actor}}=pair;
  eq(rear.name,board);
  const [a,b,c]=rear.faces[0].tri,d=rear.faces[1].tri[2];
  const u=b.clone().sub(a),v=d.clone().sub(a),w=u.length(),h=v.length();
  const normal=V().crossVectors(u.normalize(),v.normalize());
  assert(Math.abs(normal.length()-1)<1e-9&&Math.abs(w-.72)<1e-5&&Math.abs(h-1.8)<1e-5);
  assert(c.distanceTo(b.clone().addScaledVector(v,h))<1e-8);
  const local=p=>{const r=p.clone().sub(a);return V(r.dot(u),r.dot(v),r.dot(normal));};
  const cuts=[],lengths={};
  for(const chunk of actor)for(const [index,{tri}] of solid(chunk).faces.entries()){
    const t=tri.map(local),edges=[];
    for(const [j,p] of t.entries()){
      const q=t[(j+1)%3];assert(Math.abs(p.z)>1e-9);
      if(p.z*q.z<0)edges.push(p.clone().lerp(q,p.z/(p.z-q.z)));
    }
    if(!edges.length)continue;
    eq(edges.length,2);
    const [lo,hi]=edges;
    let first=0,last=1;
    for(const [key,size] of [['x',w],['y',h]]){
      const m=lo[key],s=hi[key]-m;
      if(Math.abs(s)<1e-12){if(m<0||m>size)first=2;continue;}
      const p=-m/s,q=(size-m)/s;
      first=Math.max(first,Math.min(p,q));last=Math.min(last,Math.max(p,q));
    }
    if(last<=first)continue;
    const points=[first,last].map(f=>lo.clone().lerp(hi,f));
    for(const p of points){
      assert(p.x>=-1e-9&&p.x<=w+1e-9&&p.y>=-1e-9&&p.y<=h+1e-9&&Math.abs(p.z)<1e-9);
      const hit=a.clone().addScaledVector(u,p.x).addScaledVector(v,p.y);
      assert(new T.Triangle(...tri).closestPointToPoint(hit,V()).distanceTo(hit)<1e-8);
      assert(rear.faces.slice(0,2).some(f=>new T.Triangle(...f.tri).closestPointToPoint(hit,V()).distanceTo(hit)<1e-8));
    }
    const name=chunk.name;assert(row.hits[name+'/'+board]);
    lengths[name]=(lengths[name]??0)+points[0].distanceTo(points[1]);
    cuts.push({name,index,path:points.map(p=>[p.x,p.y])});
  }
  const proof={origin:xyz(a),axis:xyz(u),normal:xyz(normal),w,h,lengths,lines:cuts.length,seal:hash(cuts)};
  return {proof,cuts,w,h,local};
}

// The muted form on the right is a parallel projection for context.
// Only the clipped intersection lines above identify physical contact.
async function drawSection({proof,cuts,w,h,local},actor,centre){
  // Uniform scale across the three sections, including the feet that
  // pass the tiles. The line below the door is the actual floor at y=0.
  const factor=198,ox=n/2-centre*factor,oy=380,floor=oy+.15*factor;
  const project=p=>[ox+p[0]*factor,oy-p[1]*factor];
  const planar=actor.map(o=>({...o,pts:o.pts.map(p=>[...local(V(...p.slice(0,3))).toArray(),...p.slice(3)])}));
  // raster() centres the projection. Move this inspection camera,
  // not the frustum, to offset the drawing. Confirm all endpoints with
  // Three's separate projection including both corners of the leaf.
  const r=.5*n/factor,lens=new T.OrthographicCamera(-r,r,r,-r,.01,8);
  lens.position.set(centre,(oy-n/2)/factor,4);lens.updateMatrixWorld(true);
  for(const p of [[0,0],[w,h],...cuts.flatMap(c=>c.path),...planar.flatMap(o=>o.pts)]){
    const q=V(...p,0).project(lens),[x,y]=project(p);
    assert(Math.abs((1+q.x)*n/2-x)<1e-8&&Math.abs((1-q.y)*n/2-y)<1e-8);
    assert(x>=8&&x<n-8&&y>=8&&y<n-8);
  }
  const {ids,materials,attrs}=raster(lens,n,n,planar,[],true);
  const png=Buffer.alloc(n*n*3),tint=new T.Vector3(...proof.normal);
  const grid=t=>Math.abs(t-Math.round(t))<.015,normal=V();
  for(let i=0;i<n*n;i++){
    const x=i%n,y=Math.floor(i/n),m=materials[ids[i]];
    const line=grid((x-ox)/factor*5)||grid((oy-y)/factor*5);
    let col=line?[29,53,66]:[13,29,41];
    if(m){
      const light=.30+.52*Math.abs(normal.fromArray(attrs,i*8+3).dot(tint));
      const color=m.piece.startsWith('ear')?[231,165,76]:m.piece==='head'?[99,208,226]:[98,150,171];
      col=col.map((c,k)=>Math.round(.29*c+light*color[k]));
    }
    png.set(col,i*3);
  }
  const line=cuts.map(({path})=>'M'+project(path[0]).join(',')+'L'+project(path[1]).join(',')).join('');
  const svg=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640">'+
    '<rect x="0" y="'+floor+'" width="640" height="'+(n-floor)+'" fill="#07121e" opacity=".42"/>'+
    '<path d="M0 '+floor+'H640" stroke="#89a3ae" stroke-width="2"/>'+
    '<rect x="'+ox+'" y="'+(oy-h*factor)+'" width="'+w*factor+'" height="'+h*factor+'" fill="#dd9556" fill-opacity=".13" stroke="#e6ad78" stroke-width="2.3"/>'+
    (line?'<g fill="none" stroke-linecap="round"><path d="'+line+'" stroke="#260e20" stroke-width="8"/>'+
      '<path d="'+line+'" stroke="#ff72ac" stroke-width="4.5"/></g>':'')+'</svg>');
  return sharp(png,{raw:{width:n,height:n,channels:3}}).composite([{input:svg}]).removeAlpha().raw().toBuffer();
}

async function study(art,images,setting,q,framing){
  const [name,age,aim,offset,span,centre]=setting,{row,pair}=q;
  eq(row.t,age);eq(Math.round(row.deg),[0,41,90][studies.indexOf(setting)]);
  const actor=pair.after.actor.map(o=>piece(o)),door=pair.door.map(o=>piece(o));
  const prop=[...door,...actor],base=pair.after.world.filter(o=>o.name==='rest_floor').map(o=>piece(o,true));
  eq(base.length,1);
  const cut=section(q),labels=Object.keys(cut.proof.lengths);
  const eye=V(...aim).add(V(...offset)),lens=new T.PerspectiveCamera(
    360/Math.PI*Math.atan(.5*span/V(...offset).length()),1,.01,6);
  lens.position.copy(eye);lens.lookAt(V(...aim));lens.updateMatrixWorld(true);
  const edge={door:0,head:0,ear0:0,actor:0};
  for(const p of prop)for(const pt of p.pts){
    if(pt[1]<0)continue;
    const v=V().fromArray(pt).project(lens);assert(Math.abs(v.z)<1);
    const k=door.includes(p)?'door':Object.hasOwn(edge,p.piece)?p.piece:'actor';
    edge[k]=Math.max(edge[k],Math.abs(v.x),Math.abs(v.y));
  }
  const proof={source:'work light and section',age,frame:hash(row),deg:row.deg,pose:row.pose,
    edge,faces:hash(prop),floor:hash(base),section:cut.proof};
  const key='rebate:'+name;assert(!Object.hasOwn(views,key));
  views[key]=[aim,offset,span];
  try{
    const scene={prop,base,glove:[],deck:[],notes:proof};
    const pic=framing?null:await light(scene,key,false,n,n);
    const coverage=pic?pic.notes.coverage:count(raster(lens,2*n,2*n,prop,base));
    console.log('Study',name,JSON.stringify([edge,coverage.pieces,cut.proof.lengths]));
    if(framing)return;
    assert(Object.values(edge).every(x=>x>0&&x<.98));
    assert(coverage.pieces.head>0&&(coverage.pieces[tag]||coverage.pieces[board]));
    if(age===0)eq(labels,[]);
    if(age===8)assert(labels.includes('head'));
    if(age===24)assert(labels.includes('ear0')&&labels.includes('body')&&!labels.includes('head'));
    const drawing=await drawSection(cut,actor,centre);
    const pixels=art.together(pic.pixels,drawing);
    images.set(name,{pixels,notes:{...pic.notes,lamp:sha(pic.pixels),drawing:sha(drawing)}});
    console.log('Outside',name,age,hash(row),sha(pixels));
  }finally{delete views[key];}
}
async function build(framing=false){
  const f=await room(),api=await tools(),art=await paint(),samples=new Map(),images=new Map();
  const {evidence}=await replay(f,api,'brush','left',200,picks,q=>samples.set(q.row.t,q));
  eq([...samples.keys()],picks);
  if(!framing){
    stereo(art,images,'fixed',samples.get(17),false);
    stereo(art,images,'open',samples.get(17),true);
    stereo(art,images,'rush',samples.get(24),true);
  }
  for(const setting of studies)await study(art,images,setting,samples.get(setting[1]),framing);
  return {images,evidence:{renderer,picks,studies,interval:evidence}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.concurrency(1);sharp.cache(false);
  const [op,dest='out/work/plates546',...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')for(const s of spec)console.log('Labels',s[0],labels(s).length);
  else if(op==='framing')await build(true);
  else await assemble(op,dest,spec,build);
}
