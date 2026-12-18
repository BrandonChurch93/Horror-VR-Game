// R435. Compare a matched pair of tablet-fit-swap.mjs reports, including
// the original PNG of each stereo frame, not a second, rescaled screenshot.
// node tools/lib/tablet-fit-return.mjs BEFORE_ROOT BEFORE_TAG AFTER_ROOT AFTER_TAG
import a from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import {Matrix4,Vector3} from 'three';
import {digest,raster} from './tablet-rows-pixels.mjs';

const [from,control,to,trial]=process.argv.slice(2);
const eq=a.deepEqual,near=(x,y)=>a(Number.isFinite(x+y)&&Math.abs(x-y)<1e-6,x+' vs '+y);
const git=(path,...args)=>execFileSync('git',args,{cwd:path,encoding:'utf8'}).trim();
const ids=['before','enter','change-source','switch','release','held','late','back'];
const times=[94,94,96,97,98,128,183,183];
function check(root,tag,fitted){
  a(/^[a-z0-9-]+$/i.test(tag));
  const folder='out/work/tablet-warning-'+tag,r=JSON.parse(read(join(folder,'report.json')));
  eq([r.test,r.complete,r.errors,r.network,r.tier,r.hz,r.seed],['tablet-fit-swap',true,[],[],'quest',60,1]);
  eq(r.rev,git(root,'rev-parse','HEAD'));eq(r.tree,git(root,'rev-parse','HEAD^{tree}'));
  eq(git(root,'status','--porcelain','--','src','public','data','config','index.html','tools','vite.config.js','package*.json'),'');
  a(/^assets\/index-[-\w]+\.js$/.test(r.script));eq(r.bundle,digest(read(join(root,'dist',r.script))));
  const files=new Set(git(root,'ls-tree','-r','--name-only','HEAD','public').split('\n'));
  a(Object.keys(r.payload).length>0);
  for(const [key,value] of Object.entries(r.payload)){
    a(files.has('public/'+key));eq(value,digest(read(join(root,'public',key))));
  }
  const map=JSON.parse(read(join(root,'data/map.json'))),h=map.hides.find(t=>t.code==='H21'),notice=h.name+': '+h.blocked+'.';
  eq(r.rail,[31.8,35.85,32.4,35.85]);eq(r.size,[390,844]);
  eq(r.keys,[['Enter',0],['KeyE',3,4],['Digit4',10]].flatMap(([key,down,up=down])=>
    [[key,'keydown',true,false,down],[key,'keyup',true,false,up]]));
  eq(r.states.map(z=>z.id),ids);eq(r.states.map(z=>z.step),times);
  eq(Object.keys(r.pictures),['before','enter','held','late','back']);
  eq(r.head,JSON.parse(read(join(root,'config/measure.json'))).probe.eye);
  eq(r.iwer,JSON.parse(read(join(root,'node_modules/iwer/package.json'))).version);
  for(const [id,v] of Object.entries(r.pictures)){
    // The emulator inherits the narrow drawing buffer. An entry draw
    // took place, but its saved image is black, not a view of the feed.
    const rgb=raster(folder,id,v,r.size);
    eq(rgb.some(value=>value!==0),id!=='enter',id+' visible pixels');
  }
  const scale=r.states[0].scale[0];
  if(fitted)a(scale>0&&scale<1);else eq(scale,1);
  function draw(d){
    eq(d.plane,r.size);eq(d.lens.length,16);eq(d.matrix.length,16);
    eq(d.points.length,8);a(d.points.every(p=>p.length===3&&p.every(Number.isFinite)));
    const s=d.phase==='flat'?scale:1;
    eq(d.scale,[s,s,s]);
    for(const start of [0,4,8])near(Math.hypot(...d.matrix.slice(start,start+3)),s);
    if(d.phase==='flat'){
      eq([d.eyes,d.eye,d.parent],[1,0,'home']);
      const x=d.points.map(p=>p[0]),y=d.points.map(p=>p[1]);
      a(Math.max(...y.map(Math.abs))<=1);
      if(fitted&&d.step===52){
        // Still tipped on the way up. Do not call the first draw a
        // settled fit. The paired reprojection below checks all 8 corners.
        a(d.tilt<0&&Math.min(...x)<-1&&Math.max(...x)>1);
      }else if(fitted){
        near((Math.max(...x)-1)*r.size[0]/2,0);near((Math.min(...x)+1)*r.size[0]/2,0);
      }
      else a(Math.min(...x)<-1&&Math.max(...x)>1);
    }else eq([d.phase,d.eyes,d.parent],['stereo',2,'xr tablet holder']);
  }
  // Digit4 at step 10, two draws of 42 body steps apiece: the first
  // is at 52. The held flat screenshot and stereo entry are both at 94.
  eq(r.changes.map(d=>[d.phase,d.step]),[['flat',52],['stereo',94],['flat',183]]);
  r.changes.forEach(draw);eq(r.changes[0].serial,1);
  eq(r.changes[1],r.states[1].eyes[0]);
  a(r.changes[0].serial<r.states[0].draw.serial&&r.states[0].draw.serial<r.changes[1].serial);
  eq(r.changes[2].serial,r.states.at(-2).draw.serial+1);
  for(const [i,z] of r.states.entries()){
    eq(z.phase,'night');eq(z.timer,154);eq(z.text,notice);a(z.drawn);
    eq(z.draw.step,z.step);draw(z.draw);eq(z.scale,z.draw.scale);
    if(i===0||i===r.states.length-1){
      eq([z.views,z.parent,z.onHand,z.on,z.cam],[0,'home',false,true,4]);eq(z.said,i?'':notice);
      eq([r.pictures[z.id].width,r.pictures[z.id].height],r.size);continue;
    }
    eq([z.views,z.onHand,z.parent],[2,true,'xr tablet holder']);eq(z.scale,[1,1,1]);
    eq(z.eyes.map(d=>d.eye),[0,1]);a.notDeepEqual(z.eyes[0].points,z.eyes[1].points);
    for(const d of z.eyes){draw(d);eq([d.step,d.phase,d.parent],[z.step,'stereo',z.parent]);}
    eq(z.draw,z.eyes[1]);eq(z.eyes[1].serial,z.eyes[0].serial+1);
    eq(z.controller,z.id==='switch');eq(z.on,z.id!=='change-source');eq(z.switched,i>=3);
    if(z.on){eq(z.cam,4);eq(z.prompt,'');eq(z.said,'');eq(z.lines,[]);}
    else {eq(z.prompt,notice.slice(0,-1));eq(z.lines,[z.prompt]);eq(z.said,'');}
  }
  eq(r.changes.at(-1).points,r.states.at(-1).draw.points);
  return r;
}
const x=check(from,control,false),y=check(to,trial,true);
a.notEqual(x.bundle,y.bundle);eq(x.payload,y.payload);
eq(x.head,y.head);eq(x.iwer,y.iwer);
eq(git(to,'diff','--name-only',x.rev,y.rev,'--','src','public','data','config','index.html','package*.json','vite.config.js'),'src/game/tablet.js');
// Unproject the old case in tablet-local space. At the same tilt and
// distance, reproject the same eight corners at the one fitted scale.
// The first-to-last comparison includes the two transfers, not only
// the later state reads (which can recompose the matrix).
const flat=r=>[r.changes[0],r.states[0].draw,r.changes[2],r.states.at(-1).draw];
const excess=[];
for(const [i,d] of flat(x).entries()){
  const e=flat(y)[i],s=y.states[0].scale[0];
  eq(d.lens,e.lens);eq(d.tilt,e.tilt);eq(d.step,e.step);
  const lens=new Matrix4().fromArray(d.lens),pose=new Matrix4().fromArray(d.matrix);
  const inv=lens.clone().multiply(pose).invert();
  pose.scale(new Vector3(s,s,s));
  pose.elements.forEach((v,j)=>near(v,e.matrix[j]));
  const out=lens.multiply(pose);
  for(const [k,point] of d.points.entries()){
    const p=new Vector3(...point).applyMatrix4(inv).applyMatrix4(out);
    p.toArray().forEach((v,j)=>near((v-e.points[k][j])*(e.plane[j]??2)/2,0));
  }
  excess.push(Math.max(...e.points.map(p=>Math.abs(p[0])-1))*e.plane[0]/2);
}
function normalize(z){
  const {draw,eyes,...body}=z;
  const dropSerial=({serial,...obs})=>obs;
  return {...body,draw:dropSerial(draw),eyes:eyes.map(dropSerial)};
}
const stereo=x.states.slice(1,-1).map(normalize);eq(y.states.slice(1,-1).map(normalize),stereo);
const snaps=['enter','held','late'];
const matched=snaps.map(id=>x.pictures[id].digest===y.pictures[id].digest);
eq(matched,[true,true,true]);
for(const id of ['before','back'])a.notEqual(x.pictures[id].digest,y.pictures[id].digest);
console.log(JSON.stringify({before:x.rev,after:y.rev,first:y.changes.map(d=>[d.step,d.phase,d.parent,d.scale[0]]),
  lastStep:y.states.at(-1).step,stereo:stereo.length,snaps,matched,entryBlack:true,buffer:y.size,excessPx:excess}));
console.log('R435 SWAP GEOMETRY CHECK PASSED. Read the pixel matches separately.');
