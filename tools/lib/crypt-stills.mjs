// R723. Never compose a predicted actor over the old closed door.
// The upper pair is a real game frame. The other two pairs are depth
// illustrations made from the same eye matrices, NOT rendered game light.
// node tools/lib/crypt-stills.mjs labels
// AMBER=out/work/amber561 node tools/lib/crypt-stills.mjs write|read out/work/clasp569 out/work/plates480
// After archiving the scratch JPGs, use delivered with the same directories.
// Rebuild in memory and check the record in plates480 and the original bytes in deliver.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {current} from './sunrise-build.mjs';
import {open} from './clasp-run.mjs';
import {fixed,distances} from './parallax-depth.mjs';
import {load,split} from './crypt-trial.mjs';
import {evaluate} from './crypt-approach.mjs';

const read=fs.readFileSync,eq=assert.deepStrictEqual,step=39046,mode='sneak';
const cfg=JSON.parse(read('config/showcase.json')).status;
const eye=640,width=eye*2,band=60,rh=band+eye,height=rh*3,quality=cfg.jpgQuality;
const tests='f5d0a2633c55589cf07f9db22db65d8f6c48b23b66948ced4a1114bce6a2dc04';
const spec=[
  [1539,22,'stock','Why the Statue is missing in both eyes after the fade','Closed case','Open, shorter lunge'],
  [1540,27,'lined','Statue behind the lining with the lid open in a stereo depth test','Opening the lid alone','Open, shorter lunge'],
  [1541,42,'stock','Statue reaching one eye and both eyes in the stereo depth test','Closed case','Open, shorter lunge'],
  [1542,72,'stock','Statue at full reach with the lid shut and open in the stereo depth test','Closed case','Open, same pose']
];
function labels([,age,,,a,b]){
  const row=[
    ['Recorded VR   /   Statue stand-in',(age/hz).toFixed(2)+' s after contact',false],
    ['Depth   /   '+a,'Red: blocked   ·   Ivory: clear',true],
    ['Trial depth   /   '+b,'Red: blocked   ·   Ivory: clear',false]
  ];
  return row.map(([left,right,alert])=>({left,right,pixels:heading(left,right,alert)}));
}
// Depth is reciprocal metres. Estimate the face normal from the slopes
// of that affine field; use just one side near a silhouette. The palette
// shows WHICH surface is first, never how bright a player would see it.
function light(a,i,x,y){
  const d=a[i],delta=(u,v)=>Math.abs(u-d)<Math.abs(d-v)?u-d:d-v;
  const dx=delta(x<eye-1?a[i+1]:d,x?a[i-1]:d),dy=delta(y<eye-1?a[i+eye]:d,y?a[i-eye]:d);
  const nx=dx*eye/2,ny=-dy*eye/2,nz=d-dx*(x+.5-eye/2)-dy*(y+.5-eye/2);
  return Math.max(0,Math.min(1,(-.52*nx+.68*ny+.515*nz)/(Math.hypot(nx,ny,nz)||1)));
}
const mix=(a,b,v)=>Math.round(a+(b-a)*v);
function mapEye(room){
  const actor=new Float64Array(eye*eye),ids=new Uint8Array(eye*eye),blocked=new Uint8Array(eye*eye);
  let plotted=0,hidden=0,head=0,hands=0;
  const put=(i,part,block,d,behind)=>{
    assert(!ids[i]&&d>0&&Math.abs(behind-room.depth[i])<1e-9);
    eq(block,behind>d?room.names[room.owner[i]]:null);
    actor[i]=d;ids[i]=part==='head'?1:/hand/i.test(part)?2:3;blocked[i]=block?1:0;
    plotted++;if(block)hidden++;else if(ids[i]===1)head++;else if(ids[i]===2)hands++;
  };
  function finish(out,e,q){
    eq([plotted,plotted-hidden,head,hands],[q.all.projected,q.all.front,q.head.front,q.hands.front]);
    for(let y=0;y<eye;y++)for(let x=0;x<eye;x++){
      const i=eye*y+x,k=3*(y*width+eye*e+x);
      let r,g,b;
      if(!ids[i]){
        const name=room.names[room.owner[i]],d=room.depth[i];
        const caseWall=['lining','sarcophagus','lid','reverse lid'].includes(name);
        const f=(caseWall?.55:.18)+.24*light(room.depth,i,x,y)+.19*Math.min(d,4)/4;
        r=mix(7,47,f);g=mix(12,70,f);b=mix(18,83,f);
      }else{
        const t=light(actor,i,x,y);
        if(blocked[i]){
          const f=(ids[i]===3?.08:.26)+.55*t+((x+y)%16<2?.17:0);
          r=mix(114,255,f);g=mix(30,115,f);b=mix(39,85,f);
        }else{
          const f=(ids[i]===3?.05:.38)+.6*t;
          r=mix(110,255,f);g=mix(117,241,f);b=mix(113,201,f);
        }
      }
      if(x===(e===0?eye-1:0)){r=6;g=12;b=16;}
      out[k]=r;out[k+1]=g;out[k+2]=b;
    }
    return {plotted,hidden,head,hands};
  }
  return {put,finish};
}

export async function plates(op,dir,dest){
  assert(['write','read','delivered'].includes(op));
  eq(resolve(dest,'..'),resolve('out/work'));
  if(op==='write')assert(!fs.existsSync(dest));else eq(fs.realpathSync(dest),resolve(dest));
  const data=await open(dir),{v,observations}=data.result[mode],{game,tree,manifest}=current;
  const proof=age=>observations.find(o=>o.s.step===step&&o.s.age===age);
  const views=proof(spec[0][1]).s.draw.eyes;
  eq([hz,quality,v.eye,v.summary],[60,88,eye,current]);assert(v.card.includes('SwiftShader'));
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  const {faces}=await fixed({recording:false}),{g}=await load(),lining=split(g,'left',true);
  const openRoom=faces.filter(t=>t.name!=='sarcophagus').concat(lining.faces);
  const walls={stock:views.map(c=>distances(c,faces)),lined:views.map(c=>distances(c,openRoom))};
  const maps=new Map(),key=(age,id,e)=>[age,id,e].join(':');
  for(const [,age,id] of spec)for(const name of [id,'guide'])for(const e of [0,1]){
    maps.set(key(age,name,e),mapEye(walls[name==='stock'?'stock':'lined'][e]));
  }
  const analysis=await evaluate(data,(age,id,e)=>maps.get(key(age,id,e))?.put);
  eq(hash(analysis),tests);eq(analysis.trial.parts.lined,lining.fingerprint);
  eq(analysis.span.atLeastStock,[true,true,true,true,true]);
  const pictures=[],files=new Map(),frames=new Map();
  for(const item of spec){
    const [n,age,id,title]=item,headings=labels(item);
    const {s,r,b}=proof(age),live=sha(b.live);
    eq([s.draw.eyes,s.draw.mode,s.frames[0].mode,s.frames[0].rgb,r.i,r.count,r.views,r.catch.steps],
      [views,'moving','live',live,s.index,s.frames[0].frame,2,age]);
    eq([r.phase,r.game.phase,r.caught.black,r.caught.who,r.game.tablet],['caught','entering',false,'statue',false]);
    // The closed case completely covers both of the first two poses.
    // Test that equality and identify each display by the clock, not RGB.
    assert(!frames.has(age));frames.set(age,{number:r.count,live});
    const control=analysis.trial.rows.find(o=>o.age===age)[id],test=analysis.rows.find(o=>o.age===age);
    const rows=[],used=[];
    for(const [j,kind] of ['recorded',id,'guide'].entries()){
      const pixels=j?Buffer.alloc(eye*width*3):b.live;
      const q=j===2?test.lined:control;
      const scores=j?[0,1].map(e=>maps.get(key(age,kind,e)).finish(pixels,e,q[e])):null;
      const {left,right,pixels:label}=headings[j];
      rows.push(Buffer.concat([label,pixels]));
      used.push({mode,k:step,age,frame:r.count,visit:data.store.records[mode],live,projection:hash(views),
        y:band+j*rh,left,right,kind,scores,input:sha(pixels)});
    }
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(rows);eq(master.length,width*height*3);
    const jpg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();eq(rgb.length,master.length);
    const metric=rows.map((row,j)=>{
      const decoded=rgb.subarray(j*row.length,(j+1)*row.length);
      let err=0;for(let i=0;i<row.length;i++)err+=Math.abs(row[i]-decoded[i]);
      const mean=+(err/row.length).toFixed(5);assert(mean<8);
      return {y:j*rh,rgb:sha(decoded),mean};
    });
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb:sha(rgb),master:sha(master),metric});
    files.set(name,jpg);
  }
  eq([...frames.keys()],[22,27,42,72]);
  eq([...frames.values()].map(a=>a.number),[1100,1104,1108,1112]);
  eq(frames.get(22).live,frames.get(27).live);
  eq(new Set([...frames.values()].map(a=>a.live)).size,3);
  eq(new Set(pictures.map(p=>p.sha)).size,spec.length);
  eq(files.size,pictures.length);
  const doc={game,tree,manifest,hz,renderer:v.card,store:data.store,tests,analysis,band,quality,pictures};
  files.set('record.json',Buffer.from(JSON.stringify(doc,null,2)+'\n'));
  if(op==='write'){
    space([...files.values()].reduce((total,b)=>total+b.length+4096,8192));fs.mkdirSync(dest);
    for(const [f,b] of files)fs.writeFileSync(join(dest,f),b,{flag:'wx',flush:true});
  }
  const shipped=op==='delivered';
  eq(fs.readdirSync(dest).sort(),shipped?['record.json']:[...files.keys()].sort());
  if(shipped){
    eq(fs.realpathSync('deliver'),resolve('deliver'));
    const expected=pictures.map(p=>p.name).sort();
    const got=fs.readdirSync('deliver').filter(f=>pictures.some(p=>f.startsWith('Horror VR Game - '+p.n+' - ')));
    eq(got.sort(),expected);
  }
  for(const [f,b] of files){
    const p=join(shipped&&f!=='record.json'?'deliver':dest,f);
    eq(fs.realpathSync(p),resolve(p));eq(fs.lstatSync(p).nlink,1);
    assert(read(p).equals(b),f);console.log('Verified',f,op,b.length,sha(b));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dir,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')spec.forEach(labels);else await plates(op,dir,dest);
}
