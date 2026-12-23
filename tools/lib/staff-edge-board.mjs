// Geometric controls only. Use the game's actual shell, edge and words
// placement, not a projection as a substitute for the live eye pictures.
// node tools/lib/staff-edge-board.mjs STOCK TRIAL
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {join} from 'node:path';
import sharp from 'sharp';
import * as THREE from 'three';
import {map,rules,nav,world,sha} from './listener-walk.mjs';
import {makeBody} from '../../src/game/body.js';
import {XR as active} from '../../src/xr/numbers.js';
import {proposal,next} from './staff-edge-trial.mjs';
import {manifest} from './trolley-right-live.mjs';
const eq=assert.deepStrictEqual,near=(a,b)=>assert(Math.abs(a-b)<1e-8,'pose '+a+' vs '+b);
const [stock,trial,...extra]=process.argv.slice(2);eq(extra,[]);
const runs=[stock,trial].map(p=>JSON.parse(gunzipSync(read(join(p,'visit.json.gz')))));
eq([runs[0].summary.manifest,runs[1].summary.trial.next],[manifest,next]);
const control=runs.map(v=>{
  const s=v.shots.find(f=>f.step===3736),q=v.visits[0].log.find(q=>q.step===s.step);
  eq([q.state,q.spot,q.edge.kind,q.holding,q.use,q.pad],['hidden','H6','shut',9,true,[1,1,0]]);
  return {q,prompt:s.study.poses[0][3],handle:s.study.poses[1][3],texture:s.study.texture};
});
eq(control[0].handle,control[1].handle);
eq(control[0].texture,control[1].texture);
const {handle,q}=control[0];
const dims=[handle[0],handle[5],handle[10]];
eq(dims,[active.way.bar.thick,active.way.bar.long,active.way.bar.thick]);
eq([dims,handle.slice(12,15)],[[.035,.24,.035],[49.35,1.32,1.05]]);
const {XR:aside}=await import('data:text/javascript;base64,'+Buffer.from(proposal()).toString('base64'));
eq(aside.words.inSpot.clear,{...active.words.inSpot.clear,H6:.18});
eq(aside.words.inSpot.clearTurn,[12,35]);
const files=['index','way','words','hide'].map(k=>read('src/xr/'+k+'.js','utf8'));
eq(files.map(sha),['284ee1932be097f0d628de54dad252c42ea7de54ef32edcff874c99e0644a4fc',
  '3bff3ea264fe0d24dab61d56a08f1a6ae3bbd297c0d9138ae3aa361a28b2acdc',
  '703547ff652961998f5fd04c17f194f5ed498d85e4b4fe18ab4a9c621c52bf2f',
  '568341841b5818eb9cd15238d7953df274ef84b4d04b2927a90fde638608dd9c']);
const [index,waySrc,wordsSrc,hideSrc]=files;
const {hides}=makeBody({map,rules,nav,sight:world.sight,free:Uint8Array.from(read('data/free.u8'))});
eq(hides.length,23);const h6=hides[5];eq(h6.code,'H6');
const rooms=JSON.parse(read('data/rooms.json'));
const block=(start,end)=>{
  const i=index.indexOf(start),j=index.indexOf(end,i+start.length);assert(i>0&&j>i);
  return index.slice(i,j);
};
const boards=block('  function boards(w) {','  // The catch. The flat');
const adapter=block('words.aside(spot','words.frame({')+index.split('\n').find(s=>s.includes('words.frame({'));
const draw=new Function('spot','gb','wish','w','words','hide','b','way','XR','"use strict";\n'+boards+'\n'+adapter);
const view=new Function('live','XR','return '+block('(kind) => {\n    const h = live.stage?.hide',' });\n  const fix ='));
// No browser here. The canvas only satisfies makeWords' text-measurement
// dependency. No test of a glyph or of headset legibility uses this pen.
const pen=new Proxy({measureText:s=>({width:s.length*11})},{get:(o,k)=>o[k]??(()=>{})});
const doc={createElement:()=>({getContext:()=>pen})};
const rad=Math.PI/180;
function fixture(XR){
  const factory=(source,name)=>new Function('THREE','XR','ROOMS','document','"use strict";\n'+
    source.replace(/^import .*$/gm,'').replace('export function '+name,'function '+name)+'\nreturn '+name+';')(THREE,XR,rooms,doc);
  const scene=new THREE.Scene(),hide=factory(hideSrc,'makeHide')({scene,view:view(rules,XR)});
  const words=factory(wordsSrc,'makeWords')({scene});
  const way=factory(waySrc,'makeWay')({scene,game:{body:{hides}},lookOut:hide.lookOut});
  return (spot,light,turn,opts={})=>{
    const {tablet=false,panel=false,on=true,enabled=true,phase='hidden',lean=0,forward=0}=opts;
    const label=q.prompt.replace('Left',light==='right'?'Left':'Right');
    const old=XR.hands.light,setting=XR.way.on;
    try{
      XR.hands.light=light;XR.way.on=enabled;
      hide.frame({spot,eye:spot.eye});
      const sh=hide.state,{look,place:[x,y,z]}=sh;
      const b={hx:x+lean,eye:y,hz:z+forward,look:look+turn*rad};
      const state={phase,tablet,prompt:label,holding:9,focus:null};
      const w={prompt:opts.other?'Other message':label,said:''};
      draw(spot,{state},{panel:{on:panel}},w,words,{state:{...sh,on}},b,way,XR);
      const grip=way.edgeOf(spot,'out');
      return {p:words.where().prompt,grip,lines:[...words.state.promptLines]};
    }finally{XR.hands.light=old;XR.way.on=setting;}
  };
}
const pair=[active,aside].map(fixture);
const angles=[-180,-90,-35,-23,-12,0,12,23,35,90,180];
const except=[{tablet:true},{panel:true},{enabled:false},{on:false},{other:true},
  {phase:'entering'},{phase:'exiting'},{phase:'free'}];
let others=0,excluded=0,sweep=0;
const places=[];
for(const light of ['right','left']){
  for(const spot of hides)if(spot!==h6)for(const turn of angles){
    const [a,b]=pair.map(f=>f(spot,light,turn));eq(a,b,spot.code);others++;
  }
  for(const opts of except)for(const turn of angles){
    const [a,b]=pair.map(f=>f(h6,light,turn,opts));eq(a,b,JSON.stringify(opts));excluded++;
  }
  for(const lean of [-.1,0,.1])for(const forward of [0,.1]){
    for(let turn=-180;turn<=180;turn++){
      const [a,b]=pair.map(f=>f(h6,light,turn,{lean,forward}));
      eq(a.grip,b.grip);eq(a.lines,b.lines);
      const {x,...rest}=a.p,{x:u,...other}=b.p;eq(rest,other);
      if(Math.abs(turn)>=35||a.p.wall!=='front')eq(a,b);
      else{
        const sign=light==='right'?-1:1,t=Math.min(1,(35-Math.abs(turn))/23);
        const offset=sign*(x-h6.x);
        near(u,x+sign*t*t*(3-2*t)*Math.max(0,.18-offset));
        assert(b.p.fits&&b.p.small===1);
        if(!lean&&!forward&&!turn){
          if(light==='right')for(const [i,p] of [a.p,b.p].entries()){
            const m=control[i].prompt;
            for(const [j,k] of ['x','y','z'].entries())near(p[k],m[12+j]);
            near(p.wide,Math.abs(m[0])*active.words.prompt.width);
          }
          // Same z at the end of the push. This gap in the front plane
          // is not an assertion about glyph-to-grip pixel separation.
          const edge=a.grip.rest[0],thick=dims[0];
          const gap=p=>Math.round(1000*(Math.abs(edge-p.x)-(thick+p.wide)/2));
          places.push({light,edge,before:x,after:u,boardWidth:b.p.wide,planeGapMM:[gap(a.p),gap(b.p)]});
        }
      }
      sweep++;
    }
  }
}
eq([others,excluded,sweep,places.length],[22*2*angles.length,2*except.length*angles.length,2*3*2*361,2]);
eq(places.map(p=>p.planeGapMM),[[-55,125],[-55,125]]);
console.log('Placement only',JSON.stringify({dims,others,excluded,sweep,places}));

// At the end of the push the centre slice of the handle is in the same
// plane as the real text. Test the stock and proposed placement with the
// PNG actually drawn by the emulator. Count *texture* samples whose
// centres are in that slice, not rendered pixels. No invented right-glove
// lettering, camera projection, supersampling, depth or headset claim.
const texture=control[0].texture;
assert(texture.startsWith('data:image/png;base64,'));
const png=Buffer.from(texture.split(',')[1],'base64');
const {data,info:{width,height,channels}}=await sharp(png).raw().toBuffer({resolveWithObject:true});
eq([width,height,channels],[1024,256,4]);
const {prompt}=control[0];
const uv=[];
for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const k=4*(width*y+x);
  if(data[k+3]<128)continue;
  const dx=((x+.5)/width-.5)*prompt[0]*active.words.prompt.width;
  const dy=(.5-(y+.5)/height)*prompt[5]*active.words.prompt.height;
  uv.push([dx,dy,data[k]>127&&data[k+1]>127&&data[k+2]>127]);
}
assert(uv.length>0);near(prompt[14],handle[14]);
function samples(p){
  near(Math.cos(p.yaw),-1);near(p.z,handle[14]);near(p.y,prompt[13]);
  near(p.wide,-prompt[0]*active.words.prompt.width);
  near(p.high,prompt[5]*active.words.prompt.height);
  let all=0,fill=0;
  for(const [dx,dy,bright] of uv){
    if(Math.abs(p.x+dx-handle[12])>=dims[0]/2||Math.abs(p.y+dy-handle[13])>=dims[1]/2)continue;
    all++;fill+=+bright;
  }
  return {all,fill};
}
const checks=[];
for(let angle=-35;angle<=35;angle++){
  const [a,b]=pair.map(f=>f(h6,'right',angle).p);
  eq([a.wall,b.wall],['front','front']);
  checks.push({angle,stock:samples(a),trial:samples(b)});
}
const front=checks.find(v=>v.angle===0),toward=checks.find(v=>v.angle===23);
assert(front.stock.fill>0);eq(front.trial,{all:0,fill:0});
assert(toward.trial.fill>0);
for(const row of checks.filter(r=>Math.abs(r.angle)===35))eq(row.stock,row.trial);
console.log('Texture only',JSON.stringify({png:sha(png),size:[width,height],front,toward,
  turns:checks.filter(v=>v.trial.fill>0).map(v=>v.angle)}));
