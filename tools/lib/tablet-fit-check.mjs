// Read back a *pair* of completed R435 flat observations. No browser and
// no reliance on a fitted flag, a guessed CSS height, or the game's top().
// node tools/lib/tablet-fit-check.mjs BEFORE_ROOT BEFORE_TAG AFTER_ROOT AFTER_TAG
import a from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve,join} from 'node:path';
import {Matrix4,Vector3} from 'three';
import {oracle} from './tablet-rows-oracle.mjs';
import {raster,digest,displayed} from './tablet-rows-pixels.mjs';

const eq=a.deepEqual;
const near=(x,y,d=1e-6)=>a(Number.isFinite(x+y)&&Math.abs(x-y)<=d,x+' versus '+y);
function samePoints(x,y){
  eq(x.length,y.length);for(const [i,p] of x.entries()){eq(p.length,3);p.forEach((v,k)=>near(v,y[i][k]));}
}
const rect=points=>{
  a(points.length&&points.every(p=>p.length===3&&p.every(Number.isFinite)&&Math.abs(p[2])<1));
  const x=points.map(p=>p[0]),y=points.map(p=>p[1]);
  return [Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)];
};
function overflow(pts,[w,h]){
  const [l,t,r,b]=rect(pts);
  return Math.max(0,-l,-t,r-w,b-h);
}
const area=(m,[w,h,d],view)=>{
  const [W,H]=view;
  return (d?[-d/2,d/2]:[0]).flatMap(z=>[[-1,1],[1,1],[1,-1],[-1,-1]].map(([x,y])=>{
    const p=new Vector3(x*w/2,y*h/2,z).applyMatrix4(m);
    return [(1+p.x)*W/2,(1-p.y)*H/2,p.z];
  }));
};
// Use a numerical search in front of the *observed* lens at the position
// of the settled control. Include front and back; do not solve the game's
// inequalities again. Limit error well below one native screen pixel.
function maximum(z,shape){
  const projection=new Matrix4().fromArray(z.projection),rest=new Matrix4().fromArray(z.local);
  const part=new Matrix4().fromArray(shape.local);
  let lo=0,hi=1;
  for(let j=0;j<50;j++){
    const s=(lo+hi)/2;
    const m=projection.clone().multiply(rest).scale(new Vector3(s,s,s)).multiply(part);
    if(overflow(area(m,shape.dimensions,z.view),z.view)>0)hi=s;else lo=s;
  }
  return lo;
}
const filename=(root,...parts)=>join(resolve(root),...parts);
const git=(root,...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const [oldRoot,oldTag,newRoot,newTag]=process.argv.slice(2);
function load(root,tag){
  a(/^[a-z0-9-]+$/i.test(tag));
  const folder=resolve('out/work/tablet-warning-'+tag);
  const r=JSON.parse(read(join(folder,'report.json'))),map=JSON.parse(read(filename(root,'data/map.json')));
  eq([r.test,r.seed,r.errors,r.network,r.complete,r.hz,r.base],['tablet-fit',1,[],[],true,60,600]);
  const rules=JSON.parse(read(filename(root,'config/rules.json')));
  a(['desktop','quest'].includes(r.tier)&&['full','paired'].includes(r.mode));eq(r.kind,'jobs');
  eq(r.settings,[...rules.wakes.map((_,i)=>['wakes.'+i,1e6]),['jobs.first',2],['jobs.tail',rules.night-8],['jobs.jitter',0]]);
  eq(r.rev,git(root,'rev-parse','HEAD'));eq(r.tree,git(root,'rev-parse','HEAD^{tree}'));
  eq(git(root,'status','--porcelain','--','src','public','config','data','tools','package.json','package-lock.json','index.html','vite.config.js'),'');
  a(/^assets\/index-[-\w]+\.js$/.test(r.script));
  eq(r.bundle,digest(read(filename(root,'dist',r.script))));
  const assets=new Set(git(root,'ls-tree','-r','--name-only','HEAD','public').split('\n'));
  a(Object.keys(r.payload).length>0);
  for(const [key,hash] of Object.entries(r.payload)){
    a(assets.has('public/'+key));eq(hash,digest(read(filename(root,'public',key))));
  }
  return {folder,r,map};
}
const before=load(oldRoot,oldTag),after=load(newRoot,newTag);
const A=before.r,B=after.r;
a.notEqual(A.bundle,B.bundle);a.notEqual(A.rev,B.rev);eq(before.map,after.map);
const product=['src','public','data','config','index.html','package.json','package-lock.json','vite.config.js'];
eq(git(newRoot,'diff','--name-only',A.rev,B.rev,'--',...product),'src/game/tablet.js');
for(const key of ['test','tier','mode','hz','rail','settings','sizes','base','payload','keys','shape'])eq(A[key],B[key],key);
const cameras=[2,3,4,5,6,7,8,9,1],rise=[11,12,14,18,24,33,55],lower=[123,126,130,137,138,139,153,154];
eq(B.sizes,[[375,667],[390,844],[375,812],[320,568],[667,375],[1280,720],[375,667]]);
const ids=['approach','reason',...rise.map(k=>'rise-'+k),...B.sizes.map((_,i)=>'size-'+i),
  ...cameras.map(i=>'cam-'+i),...lower.map(k=>'lower-'+k),'reopen'];
const times=[3,10,...rise,...B.sizes.map(()=>95),...cameras.map((_,i)=>98+3*i),...lower,240];
const keys=[['Enter',0],['KeyE',603,604],['Tab',610],...cameras.map((c,i)=>['Digit'+c,695+3*i]),['Tab',722],['Digit9',754]];
eq(B.keys,keys.flatMap(([k,down,up=down])=>[[k,'keydown',true,false,down],[k,'keyup',true,false,up]]));
eq(B.rail,[31.8,35.85,32.4,35.85]);eq(B.shape.slab.dimensions[2],.008);
const expected=oracle(before.map),rail=before.map.hides.find(h=>h.code==='H21'),line=rail.name+': '+rail.blocked;
const set=(r,id)=>{const z=r.rows.find(x=>x.id===id);a(z,'missing '+id);return z;};
function geometry(r,z){
  const [w,h]=z.view,p=new Matrix4().fromArray(z.projection).multiply(new Matrix4().fromArray(z.local));
  near(z.aspect,w/h);
  for(const k of [0,1,2])near(Math.hypot(...z.local.slice(4*k,4*k+3)),z.scale[k]);
  near(z.local[0],z.scale[0]);near(z.local[5],Math.cos(z.tilt)*z.scale[1]);near(z.local[6],Math.sin(z.tilt)*z.scale[1]);
  for(const [name,part] of Object.entries(r.shape)){
    const m=p.clone().multiply(new Matrix4().fromArray(part.local)),pts=area(m,part.dimensions,z.view);
    eq(part.dimensions.slice(0,2),z.face[name].size);eq(part.local.slice(12,14),z.face[name].at);
    samePoints(pts,z.meshes[name]);
  }
  eq(z.meshes.slab.length,8);eq(z.tiles.length,9);
  for(const [i,tile] of z.tiles.entries()){
    eq([tile.number,tile.cam,tile.name],[i+1,i,before.map.cams[i].name]);
    const m=p.clone().multiply(new Matrix4().makeTranslation(...tile.at,0));
    samePoints(area(m,[...tile.size,0],z.view),tile.corners);
    const mid=area(m,[0,0,0],z.view)[0];samePoints([mid],[tile.centre]);
  }
  if(z.on)eq(z.tiles.filter(t=>t.shown).map(t=>t.number),[z.cam]);
  if(z.notice){
    const [l,t,right,b]=z.notice,top=rect(z.meshes.slab)[1];
    a(l>=0&&right<=w&&t>=0&&b<h&&t<b&&l<right);
    near(b,Math.min(.78*h,top-.01*h),.016+h*.00005);
    a(Object.values(z.meshes).every(m=>rect(m)[1]>b));
  }
}
for(const r of [A,B]){
  eq(r.rows.map(z=>z.id),ids);eq(r.rows.map(z=>z.step),times.map(t=>r.base+t));eq(r.first.length,r.sizes.length);
  const photoNames=r.mode==='full'?['rise-14',...r.sizes.map((_,i)=>'size-'+i),'cam-4','cam-9','cam-1','reopen']:
    [0,1,3,5].map(i=>'size-'+i);
  eq(Object.keys(r.shots),photoNames);
  for(const [index,z] of r.rows.entries()){
    const t=times[index],on=t>=11&&t<=122||t===240;
    eq(z.on,on);eq(z.drawn,on||t>=123&&t<139);
    eq(z.at,r.rail.slice(0,2));eq(z.pose,[-Math.PI/2,0]);eq(z.until,t===3?-1:754);
    const id=z.id,cam=t<98?1:t>122?(t===240?9:1):Number(id.slice(4));
    eq(z.cam,cam);eq(z.said,on&&t<154?line+'.':'');eq(z.prompt,on?'':line);
    eq(!!z.notice,!!z.said);eq(!!z.ordinary,!!z.prompt);
    eq(z.faults.filter(f=>f.fixedAt<0).map(f=>f.code),['J4','J7','J6']);
    if(on){eq(z.words,expected(z));eq(z.words.noPicture,null);eq(z.words.lines.length,4);}
    else eq(z.words,null);
    if(z.drawn)geometry(r,z);
    if(r===A)eq(z.scale,[1,1,1]);
    else {const s=z.scale[0];a(s>0&&s<=1);eq(z.scale,[s,s,s]);}
  }
  for(const [i,row] of r.first.entries()){
    const expected=set(r,i?'size-'+i:'rise-11');
    for(const key of ['view','step','scale','notice','canvas','aspect'])eq(row[key],expected[key],'first '+i+' '+key);
    eq(row.view,r.sizes[i]);samePoints(row.slab,expected.meshes.slab);
    a(i?row.draw>r.first[i-1].draw:row.draw===1);
  }
}
function unchanged(z){
  const {local,meshes,tiles,scale,notice,...v}=z;
  return {...v,position:local.slice(12),notice:notice&&[notice[0],notice[2]],
    tiles:tiles?.map(({corners,centre,...t})=>t)};
}
const result={baseline:A.rev,test:B.rev,tier:B.tier,states:ids.length,changes:[],travel:[],photos:[]};
for(const [i,y] of B.rows.entries()){
  const x=A.rows[i];eq(unchanged(x),unchanged(y),y.id);
  if(!y.drawn)continue;
  const other=set(A,'size-'+B.sizes.findIndex(s=>s.join()===y.view.join()));
  const cap=maximum(other,A.shape.slab);near(y.scale[0],cap,1e-8);
  if(cap>1-1e-8)eq(x,y,'already fitting view changed');
  const overs=[x,y].map(z=>overflow(z.meshes.slab,z.view));
  if(y.id.startsWith('rise')||y.id.startsWith('lower')){
    a(overs[1]<=overs[0]+1e-6);result.travel.push([y.id,...overs]);continue;
  }
  a(Math.abs(y.tilt)<1e-9);
  for(const pts of [...Object.values(y.meshes),...y.tiles.map(t=>t.corners)])near(overflow(pts,y.view),0);
  if(!y.id.startsWith('size'))continue;
  const [w,h]=y.view,wide=w>=h;
  if(!wide){a(overs[0]>1);near(rect(y.meshes.slab)[0],0);near(rect(y.meshes.slab)[2],w);}
  else eq(y.scale,[1,1,1]);
  result.changes.push({view:y.view,scale:y.scale[0],control:overs[0],trial:overs[1],
    outsideButtons:x.tiles.filter(t=>overflow(t.corners,x.view)>1e-6).map(t=>t.number),
    completelyOff:x.tiles.filter(t=>{
      const [l,top,r,b]=rect(t.corners);return l>=w||top>=h||r<=0||b<=0;
    }).map(t=>t.number),
    gap:rect(y.meshes.slab)[1]-y.notice[3]});
}
// Count actual source ink outside the old view. In the fitted picture the
// normal reading direction must correlate better than reversed, for every
// row. The projected ink height alone is not proof someone can read it.
function measured(z,tex){
  const [l,t,r,b]=rect(z.meshes.strip),[w,h]=z.view;
  const rows=Array.from({length:4},()=>({outside:0,ink:0,min:128,max:-1}));
  for(let y=0;y<128;y++)for(let x=0;x<1024;x++){
    const k=(1024*y+x)*3;
    if(tex[k]===2&&tex[k+1]===4&&tex[k+2]===3)continue;
    const p=rows[y>>5],u=l+(x+.5)*(r-l)/1024,v=t+(y+.5)*(b-t)/128;
    p.ink++;if(u<0||u>=w||v<0||v>=h)p.outside++;p.min=Math.min(y,p.min);p.max=Math.max(y,p.max);
  }
  return rows.map(o=>{a(o.ink>0);return {ink:o.ink,out:o.outside,span:(o.max-o.min+1)*(b-t)/128};});
}
// During the lift the near edge is wider. A flat rectangle interpolated
// between min/max Y is not the position of each row. Project the centre
// of every non-background source texel through the saved local matrices.
// These are samples of the source, not a count of pixels in a photograph.
function inMotion(z,shape,tex){
  const [w,h]=z.view,[width,height,depth]=shape.dimensions;
  eq(depth,0);a(Math.abs(z.tilt)>0);
  const projected=new Matrix4().fromArray(z.projection)
    .multiply(new Matrix4().fromArray(z.local))
    .multiply(new Matrix4().fromArray(shape.local));
  const point=new Vector3(),rows=Array.from({length:4},()=>({ink:0,inView:0,below:0,first:Infinity,last:-Infinity}));
  for(let y=0;y<128;y++)for(let x=0;x<1024;x++){
    const k=3*(1024*y+x);
    if(tex[k]===2&&tex[k+1]===4&&tex[k+2]===3)continue;
    point.set(((x+.5)/1024-.5)*width,(.5-(y+.5)/128)*height,0).applyMatrix4(projected);
    const u=(1+point.x)*w/2,v=(1-point.y)*h/2,line=rows[y>>5];
    a(Number.isFinite(u+v)&&Math.abs(point.z)<1);
    line.ink++;
    if(u>=0&&u<w&&v>=0&&v<h)line.inView++;
    if(v>=h)line.below++;
    line.first=Math.min(line.first,v);line.last=Math.max(line.last,v);
  }
  for(const row of rows)a(row.ink>0&&row.first<=row.last);
  return {step:z.step,view:z.view,rows,stripBottom:rect(z.meshes.strip)[3],slabBottom:rect(z.meshes.slab)[3]};
}
// Actual green strokes on the saved browser image. Assign by pixel centre and
// intersect with the viewport in the clipped control. The chosen threshold
// ignores the dark strip background; it is not a visual-acuity standard.
function strokes(z,rgb){
  const [l,t,r,b]=rect(z.meshes.strip),[w,h]=z.view;
  const result=Array.from({length:4},()=>new Set());
  for(let y=Math.max(0,Math.ceil(t-.5));y<h&&y+.5<b;y++){
    const i=Math.floor((y+.5-t)*4/(b-t));
    for(let x=Math.max(0,Math.ceil(l-.5));x<w&&x+.5<r;x++){
      const k=3*(y*w+x),g=rgb[k+1];
      if(g>=64&&g>rgb[k]&&g>rgb[k+2])result[i].add(y);
    }
  }
  return result.map(ys=>{a(ys.size);return Math.max(...ys)-Math.min(...ys)+1;});
}
for(const id of Object.keys(B.shots)){
  const screens=[],strips=[];
  for(const {folder,r} of [before,after]){
    const {strip,picture}=r.shots[id],z=set(r,id);
    screens.push(raster(folder,id,picture,z.view));strips.push(raster(folder,id+'-strip',strip,[1024,128]));
  }
  a(strips[0].equals(strips[1]),'texture changed '+id);
  if(id==='rise-14'){
    result.lift=[inMotion(set(A,id),A.shape.strip,strips[0]),inMotion(set(B,id),B.shape.strip,strips[1])];
    a(result.lift.every(d=>d.step===614&&d.rows[3].below>0),'missing travel control');
    continue;
  }
  const x=set(A,id),z=set(B,id),old=measured(x,strips[0]),now=measured(z,strips[1]);
  a(now.every(l=>l.out===0));
  const scores=displayed({view:z.view,size:[1024,128],rows:now,corners:z.meshes.strip},strips[1],screens[1],false);
  const tileAverages=z.tiles.map(({corners})=>{
    const [l,t,r,b]=rect(corners);let sum=0,n=0;
    for(let j=Math.ceil(t);j<b-1;j++)for(let i=Math.ceil(l);i<r-1;i++){sum+=screens[1][3*(j*z.view[0]+i)+1];n++;}
    a(n>0);return sum/n;
  });
  eq(tileAverages.indexOf(Math.max(...tileAverages))+1,z.cam,'lit button '+id);
  const equal=screens[0].equals(screens[1]);
  if(z.scale[0]===1)a(equal,'unnecessary pixel change '+id);
  else a(!equal,'no pixel change '+id);
  const rowsBefore=strokes(x,screens[0]),rowsAfter=strokes(z,screens[1]);
  result.photos.push({id,old,now,green:scores.map(s=>s[2]),rowsBefore,rowsAfter,equal});
}
a(result.travel.some(([,u,v])=>u>v&&v>0),'missing tilt control');
console.log(JSON.stringify(result));
console.log('PAIRED R435 FLAT CHECK PASSED; travel and physical readability not certified.');
