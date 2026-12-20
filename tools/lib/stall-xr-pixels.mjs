// R485. A projected head is not a silhouette. Count the *actual*
// differences per eye, within the projected head and in the full view.
// This can include a hand in front of the head. It is NOT a judgement
// about contrast, the model's features, or whether a person noticed it.
import assert from 'node:assert/strict';
import {readFileSync as read,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {gl} from './xr-edge-pair.mjs';
import {inspectBuild,breakerGame} from './comfort-release.mjs';
import {network,point,near} from './plant-xr-replay.mjs';
import {sample} from './second-xr-replay.mjs';
import {digest,sha} from './locker-night.mjs';
import {local} from './inset-saved.mjs';
import {eye as full,query,walk} from './plant-xr-steps.mjs';

const eq=assert.deepEqual;
export function loadVisit(game,control,dir,mode,{caughtInCover=false}={}){
  local(dir);
  const {site,summary,files}=inspectBuild(game);
  try{
    const grab=name=>read(join(dir,name+'.json.gz')),unpack=b=>JSON.parse(gunzipSync(b));
    const bytes=grab('visit'),copy=grab('observations'),v=unpack(bytes);
    const strip=({frames,...s})=>({...s,frames:frames.map(({image,...f})=>f)});
    eq(digest(unpack(copy)),digest({...v,shots:v.shots.map(strip)}),'different pre-pixel record');
    eq([v.summary,v.summary.game,v.script,v.plan,v.query,v.mode,v.eye],
      [summary,breakerGame.game,breakerGame.js,digest(walk()),query,mode,full/2]);
    if(caughtInCover){
      // Only the R486 crouched visit ends in a catch at the stall.
      // A different interruption (even a different loss) is not it.
      eq([mode,v.final.phase,v.final.over,v.final.result.caughtBy,v.final.player.hidden],
        ['near','caught',true,'statue','H23']);
      eq(v.stop,{reason:'night ended during ',phase:'caught',step:v.rows.at(-1).game.steps,
        t:v.final.t,result:v.final.result,player:v.final.player});
    }else eq(v.stop,null);
    const prev=control.v;
    for(const k of ['device','version','card','before','first','light','menu','offset','iwer'])
      eq(v[k],prev[k],mode+' '+k);
    eq(v.iwer,sha(read('node_modules/iwer/build/iwer.min.js')));
    eq(v.opening.record,control.record);
    const served=network(v,files);
    return {v,dir,proof:{mode,record:sha(bytes),observed:sha(copy),served}};
  }finally{site.clean();}
}

function projected(runs,n){
  const pixels=new Uint8Array(n*n);
  let end=-1,count=0;
  for(const [a,len] of runs){
    assert(Number.isInteger(a)&&a>=0&&a>end);
    assert(Number.isInteger(len)&&len>0&&a+len<=pixels.length);
    end=a+len;count+=len;
    pixels.fill(1,a,end);
  }
  return {pixels,count};
}
export function compareEye(whole,hidden,n,eye,runs){
  eq([whole.length,hidden.length],[6*n*n,6*n*n]);
  assert(eye===0||eye===1);
  const {pixels,count}=projected(runs,n);
  let changed=0,inside=0,strong=0,headStrong=0,peak=0,headPeakSum=0;
  let coarse=0;
  const stride=n/64;
  let left=n,right=-1,top=n,bottom=-1;
  const rgb=Buffer.alloc(3*n*n);
  for(let y=0;y<n;y++){
    const row=3*(2*y+eye)*n;
    whole.copy(rgb,3*y*n,row,row+3*n);
    for(let x=0;x<n;x++){
      const i=row+3*x;
      const head=pixels[y*n+x];
      // At 320 per eye every fifth ray, starting at pixel (2,2),
      // is also a cell centre of the separate 64-square projection.
      if(head&&Number.isInteger(stride)&&stride%2===1&&
         x%stride===(stride-1)/2&&y%stride===(stride-1)/2)coarse++;
      const r=whole[i]-hidden[i],g=whole[i+1]-hidden[i+1],b=whole[i+2]-hidden[i+2];
      if(!r&&!g&&!b)continue;
      const d=Math.abs(r+g+b);
      changed++;inside+=head;
      if(head)headPeakSum=Math.max(headPeakSum,d);
      // As in the earlier edge check, a second count requires
      // more than three levels in the arithmetic mean of RGB.
      if(d>9){strong++;headStrong+=head;}
      peak=Math.max(d,peak);left=Math.min(x,left);right=Math.max(x,right);
      top=Math.min(y,top);bottom=Math.max(y,bottom);
    }
  }
  return {rgb:sha(rgb),changed,strong,projected:count,coarse,inside,headStrong,headPeakSum,peakSum:peak,
    box:changed?[left,top,right,bottom]:null};
}
async function decode(f,s,i,n,dir,base,names){
  const name=s.label+(i?'-xor'+i:'')+'.webp';
  assert(/^[a-z0-9.-]+$/.test(name)&&!names.has(name));
  assert(/^[0-9a-f]{64}$/.test(f.image.raw));
  let rgb;
  if(f.image.webp){
    names.add(name);
    const bytes=read(join(dir,name));
    eq(sha(bytes),f.image.webp,name);
    const {info,data}=await sharp(bytes).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[2*n,n,3]);
    rgb=data;
    if(i)for(let j=0;j<rgb.length;j++)rgb[j]^=base[j];
  }else{
    assert(i&&base);rgb=base;
  }
  eq(sha(rgb),f.image.rgb,name);
  eq(f.gl,[0,1].map(k=>gl(rgb,n,k)),name);
  return rgb;
}
export async function measure(v,dir,observe,screenOnly){
  const names=new Set(['observations.json.gz','visit.json.gz']);
  const photos=[],n=v.eye;
  let last=-1,parts;
  for(const s of v.shots){
    assert(Number.isInteger(s.index)&&s.index>last);last=s.index;
    const r=v.rows[s.index];
    eq(sample(v,s.label),r);eq([s.clock,s.step],[r.clock,r.game.steps]);
    const triple=r.phase==='night'||(r.phase==='caught'&&!r.caught.black);
    eq(s.frames.map(f=>f.mask),triple?[false,true,false]:[false]);
    if(triple){
      assert(s.parts>0);parts??=s.parts;eq(s.parts,parts);
      eq(s.head?.length,2);
    }else eq([s.head,s.parts],[undefined,undefined]);
    const [normal]=s.frames,images=[];
    if(r.hide)eq(normal.hide,r.hide,'hiding view '+s.label);
    for(const [i,f] of s.frames.entries()){
      eq(f.frame,r.count+1+i,s.label);
      const {gl:_,image:bytes,frame,mask,...state}=f;
      const hold=({gl,image,frame,mask,...keys})=>keys;
      eq(state,hold(normal),'held frame '+s.label);
      eq([f.rig,f.torch,f.veil,f.catch,f.edge],[r.rig,r.torch,r.veil,r.catch,r.drawn],s.label);
      const h=f.head;
      point([h.x,h.y,h.z,h.pitch,h.roll,h.eyesApart],
        [r.rig.x,r.rig.y+r.head[1],r.rig.z,360*Math.atan2(r.head[3],r.head[6])/Math.PI,0,.063]);
      near(Math.cos((h.yaw-r.rig.yaw)*Math.PI/180),1);
      images.push(await decode(f,s,i,n,dir,images[0],names));
    }
    // A live camera can change between draws even at a held body step.
    // Only the caller's explicitly named tablet samples can be excluded.
    // Verify all three buffers but never attribute that drift to the rig.
    const screen=screenOnly?.(s,r)===true,compare=triple&&!screen;
    if(screen){
      eq([triple,r.phase,r.game.tablet,r.tablet,r.attached], [true,'night',true,true,true]);
      assert(!images[2].equals(images[0]),'expected live feed difference '+s.label);
      assert(images[2].equals(images[1]),'different tablet repeats '+s.label);
      eq(s.frames[2].gl,s.frames[1].gl);
      eq(s.frames[2].image,s.frames[1].image);
    }else if(compare){
      assert(images[2].equals(images[0]),'restored frame '+s.label);
      eq(s.frames[2].gl,normal.gl);
    }
    if(v.rows[s.index+1])eq(v.rows[s.index+1].count,s.frames.at(-1).frame+1);
    const [whole,omitted=whole]=images;
    const stats=[0,1].map(i=>compareEye(whole,omitted,n,i,s.head?.[i]??[]));
    const eyes=screen?stats.map(({rgb})=>({rgb})):stats;
    const drift=screen?{screenChange:stats.map(({changed,box})=>({changed,box}))}:{};
    // Additional diagnostics can read the already-verified, unscaled
    // buffers here. No second decode or lossy derivative is needed.
    if(compare&&observe)observe(s,whole,omitted,n);
    if(compare&&r.rays[0]){
      eq(n,5*64);eq(eyes.map(e=>e.coarse),r.rays[0],s.label+' projected head centres');
    }
    const black=whole.every(b=>b===0);
    if(!black)assert.notEqual(eyes[0].rgb,eyes[1].rgb,s.label);
    if(r.caught?.black)assert(black,s.label);
    const pos=r.figures[0].at,yaw=r.rig.yaw*Math.PI/180,dx=pos[0]-r.rig.x,dz=pos[2]-r.rig.z;
    const round=x=>+x.toFixed(6);
    photos.push({label:s.label,step:s.step,t:r.t,phase:r.phase,pose:r.game.phase,
      catchStep:r.catch?.steps??null,torch:normal.torch.on,black,compare,eyes,...drift,
      yaw:round(r.rig.yaw),front:round(-dx*Math.sin(yaw)-dz*Math.cos(yaw)),
      horizontal:round(Math.hypot(dx,dz)),rgb:normal.image.rgb,gl:normal.gl,
      webp:normal.image.webp,controls:digest(s.frames.map(f=>f.image))});
  }
  eq(readdirSync(dir).sort(),[...names].sort());
  return {n,parts,photos,masked:photos.filter(q=>q.compare).length,
    images:v.shots.reduce((a,s)=>a+s.frames.length,0),eyes:digest(photos.flatMap(q=>q.eyes))};
}
