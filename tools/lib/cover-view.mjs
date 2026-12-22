// R593. First settled view. Test-only: a stationary, non-hunting stand-in
// in a map-legal place, not a sighting by the rules. Everything is taken
// on one body step. Never use a diagnostic material as a player picture.
import assert from 'node:assert/strict';
import sharp from 'sharp';
import {gl} from './xr-edge-pair.mjs';
import {sha} from './listener-walk.mjs';
import {score} from './van-xr-pixels.mjs';
import {contrast} from './xr-booth-meter.mjs';

export function installView(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),scenes=new Set();
  hub.addEventListener('observe',({detail:s})=>{if(s.isScene)scenes.add(s);});
  const check=(x,msg)=>{if(!x)throw Error(msg);};
  const runs=ids=>{
    const a=[];
    for(const x of ids){
      const p=a.at(-1);
      if(p&&p[0]+p[1]===x)p[1]++;else a.push([x,1]);
    }
    return a;
  };
  window.__coverView=async(r,step,n,draw)=>{
    const G=window.__game,X=window.__gameXR;
    const matches=[...scenes].filter(s=>s.getObjectByName('night creatures')&&s.children.some(q=>q.isSpotLight));
    check(matches.length===1,'unique active game');
    const mesh=matches[0].getObjectByName('night creatures').getObjectByName('statue').getObjectByName('the Statue, one mesh');
    const normal=mesh.material;
    check(mesh.isSkinnedMesh&&normal.isMeshStandardMaterial&&!normal.transparent&&normal.depthTest,'Statue mesh');
    // Probe only. Same skeleton, depth test, shell, camera, opening,
    // prompts and other geometry. No light added to the room.
    const flat=new normal.constructor({emissive:0xffffff,emissiveIntensity:4,side:normal.side});
    const shot={label:r.id+'-view',step,frames:[],at:r.view.place};
    let masked=false;
    check(G.stand(0,...shot.at,...r.spot)===true,'could not stand figure');
    const frozen=JSON.stringify(G.night());
    try{
      for(const look of ['game','omitted','depth','restored']){
        const omit=look==='omitted';
        if(omit!==masked){
          const count=X.leaveOut(0,omit);masked=omit;
          shot.parts??=count;check(count>0&&shot.parts===count,'removed mesh count');
        }
        mesh.material=look==='depth'?flat:normal;
        draw.begin(false);
        const [pic,probe]=await Promise.all([X.picture('image/png'),X.probe()]);
        const v=pic.state,a=v.counts.pictures;
        for(const q of [v,probe.state])check(q.counts.pictures===a&&q.views===2&&q.game.steps===step&&
          q.phase==='night'&&q.game.phase==='hidden'&&q.game.hidden===r.i&&!q.game.torch&&
          q.hide.on&&q.hide.i===r.i&&!q.torch.on&&q.veil.cut<1e-8,'view drift '+r.code+' '+look);
        check(frozen===JSON.stringify(G.night()),'rules moved');
        if(!shot.head){
          const state=G.night(),dr=G.screen().creatures[0];
          check(!state.creatures[0].awake&&!state.player.flashlight&&!state.lit.length&&!state.faults.length&&
            !state.effects.dark&&!state.effects.haze&&!state.effects.strobe&&
            dr.shown&&Math.hypot(dr.at[0]-shot.at[0],dr.at[2]-shot.at[1])<.05,'unfair placement '+JSON.stringify(dr));
          shot.head=X.headIn(0,n,n).map(runs);
          shot.subject=dr;shot.bounds=X.promptIn();shot.hide=v.hide;shot.clock=state.t;
        }
        shot.frames.push({look,frame:a,draws:draw.read(),url:pic.url,gl:probe.eyes,rig:v.rig,head:v.head,
          words:v.words.promptLines,dark:v.veil.dark,flash:v.torch.on,shown:mesh.visible});
      }
    }finally{
      mesh.material=normal;flat.dispose();if(masked)X.leaveOut(0,false);
      check(G.stand(0)===true,'could not release figure');
    }
    return shot;
  };
}

// Preserve an independently decodable copy of every 4x4 cell that has
// even a one-channel difference. The other cells are equal in all three
// drawings. They cannot contribute to either contrast count. This also
// permits an exact second measurement without a second browser run.
const eq=assert.deepEqual;
function sparse(frames,n){
  const cells=[],stride=6*n,bytes=48*3+4;
  for(let y=0;y<n;y+=4)for(let x=0;x<2*n;x+=4){
    const at=y*stride+x*3;
    let same=true;
    for(let i=0;i<4&&same;i++){
      const a=at+stride*i;
      for(let j=a;j<a+12;j++)if(frames[0][j]!==frames[1][j]||frames[1][j]!==frames[2][j]){same=false;break;}
    }
    if(same)continue;
    const buf=Buffer.alloc(bytes);buf.writeUInt32LE(at);
    for(let k=0;k<3;k++)for(let i=0;i<4;i++){
      const j=at+stride*i;
      frames[k].copy(buf,4+48*k+12*i,j,j+12);
    }
    cells.push(buf);
  }
  return Buffer.concat(cells);
}
export function restoreCells(b,n){
  const stride=6*n,frames=Array.from({length:3},()=>Buffer.alloc(n*stride));
  eq(b.length%148,0);
  let last=-1;
  for(let k=0;k<b.length;k+=148){
    const at=b.readUInt32LE(k);
    assert(at>last&&at%12===0&&Math.floor(at/stride)%4===0&&at<(n-3)*stride);
    last=at;
    for(let j=0;j<3;j++)for(let i=0;i<4;i++){
      const start=k+4+48*j+12*i;
      eq(b.copy(frames[j],at+i*stride,start,start+12),12);
    }
  }
  return frames;
}
export function readCells([a,b,c],n,head){
  const game=score(a,b,a,n,head),depth=score(c,b,c,n,head),direct=contrast(a,c,n);
  return game.map(({grid,changed,strong,inside,headStrong},e)=>({
    grid,changed,strong,inside,headStrong,
    depth:depth[e].grid,depthSignal:depth[e].strong,depthHead:depth[e].headStrong,material:direct[e]
  }));
}
export async function inspect(s,save,n){
  eq(n,800);
  eq(s.frames.map(f=>f.look),['game','omitted','depth','restored']);
  const prefix='data:image/png;base64,',images=[];
  for(const [i,f] of s.frames.entries()){
    assert(f.url.startsWith(prefix));
    const b=Buffer.from(f.url.slice(prefix.length),'base64');
    const {data,info}=await sharp(b,{failOn:'warning'}).removeAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[2*n,n,3]);
    eq(f.gl,[0,1].map(e=>gl(data,n,e)));
    const x=s.frames[0];
    eq([f.rig,f.head,f.dark,f.words,f.flash],[x.rig,x.head,x.dark,x.words,false]);
    if(i)assert(f.frame>s.frames[i-1].frame);
    f.image={raw:sha(b),rgb:sha(data)};images.push(data);
  }
  assert(images[0].equals(images[3]),'RGB not restored');
  s.eyes=readCells(images,n,s.head);
  const bytes=sparse(images,n);
  eq(s.eyes,readCells(restoreCells(bytes,n),n,s.head));
  s.cells=sha(bytes);s.ncells=bytes.length/148;
  // Keep player pictures for first-view misses and for two controls.
  if(s.eyes.some(e=>!e.grid.clears)||['h16-open-view','h22-open-view'].includes(s.label)){
    const img=await sharp(images[0],{raw:{width:2*n,height:n,channels:3}}).webp({lossless:true,effort:4}).toBuffer();
    assert((await sharp(img).raw().toBuffer()).equals(images[0]));
    s.webp=sha(img);save(s.label+'.webp',img);
  }
  const {gzipSync}=await import('node:zlib');
  const packed=gzipSync(bytes,{level:9});
  s.packed=sha(packed);save(s.label+'.cells.gz',packed);
  for(const f of s.frames)delete f.url;
  console.log('First view',s.label,s.eyes.map(e=>[e.grid.changed,e.grid.meanDifference,e.grid.clears,e.depthSignal]),s.cells);
}
