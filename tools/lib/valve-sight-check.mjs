// R436. See FLOWS.md. Arguments: compiled root, six fresh report tags in
// order, and optionally the original R426 valve report for comparison.
// No imports from the game's controller, camera, text or tablet code.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {join} from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {Matrix4,Vector3} from 'three';
import sharp from 'sharp';
import {near,polygons,measure} from './valve-sight-pixels.mjs';

const modes=['live','camera','direct','action','seconds','notice'];
const [root,...tags]=process.argv.slice(2);
assert([6,7].includes(tags.length)&&tags.every(t=>/^[a-z0-9-]+$/i.test(t)));
const eq=assert.deepEqual,sha=b=>createHash('sha256').update(b).digest('hex');
eq(new Set(tags).size,tags.length);
const json=(...parts)=>JSON.parse(read(join(...parts)));
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trim();
const rootInfo={rev:git('rev-parse','HEAD'),tree:git('rev-parse','HEAD^{tree}')};
eq(git('status','--porcelain','--','src','config','public','data','tools','index.html',
  'package.json','package-lock.json','vite.config.js'),'');
const index=read(join(root,'dist/index.html'),'utf8');
const file=index.match(/src="\.\/(assets\/index-[-\w]+\.js)"/)?.[1];assert(file);
const bundle=read(join(root,'dist',file));
eq(bundle.toString().split(git('rev-parse','--short','HEAD')).length,2);
const allowed=new Set(git('ls-tree','-r','--name-only','HEAD','public').split('\n'));
const rules=json(root,'config/rules.json'),map=json(root,'data/map.json'),feed=rules.stage.feed;
const cam=map.cams[0],job=map.jobs.find(x=>x.code==='J4'),rail=map.hides.find(x=>x.code==='H21');
const why=rail.name+': '+rail.blocked,notice=why+'.';
eq([job.room,job.fix,job.secs,cam.name,why],
  ['storage','Turn the wheel valve shut with both hands',6,'Lobby','Cloakroom rail: rail empty']);
const distance=Math.hypot(job.x-job.wx,job.y-job.wy);
near(distance,.75);assert(distance<=rules.hand.use);
const script={...rootInfo,script:file,bundle:sha(bundle),kind:'xr',test:'valve',seed:1,hz:60,
  tier:'quest',size:[1280,640],iwer:json(root,'node_modules/iwer/package.json').version,
  head:json(root,'config/measure.json').probe.eye,valveStand:[job.x,job.y,0,0],
  tune:{night:12,wakes:rules.wakes.map(()=>1e6),first:2,tail:0,jitter:0},complete:true,errors:[],network:[]};
function report(t){
  const dir=join('out/work','tablet-warning-'+t),bytes=read(join(dir,'report.json'));
  return {dir,r:JSON.parse(bytes),digest:sha(bytes)};
}
const sources=tags.map(report),base=sources[0].r;
const hist=tags.length===7?sources.at(-1):null;
const inputs=Object.entries(base.payload);
assert(inputs.length>0);
for(const [key,digest] of inputs){
  assert(allowed.has('public/'+key));eq(sha(read(join(root,'public',key))),digest,key);
}

// The times are the original test's held body steps, not wall-clock times.
// The two stands are staged. No walking, gameplay duration or chase claim.
const ids=['rail','press','release','lift','rise','valve','grasp','turn','lower','both','more','last','expired'];
const steps=[155,156,157,158,180,184,195,212,213,242,245,305,306];
const photos=ids.filter((_,i)=>i>=3&&i!==10);
const at=(r,id)=>r.rows[ids.indexOf(id)];
const plain=({grips,draw,...row})=>row;
function grips(x,i){
  eq(x.grips.length,2);
  eq(x.gripAt,x.grips[0].at);eq(x.hand,x.gripAt);
  eq([x.wheel.kind,x.wheel.role],['wheel','now']);
  const w=x.wheel,held=i>=6&&i<=9;
  for(const [j,g] of x.grips.entries()){
    const h=j?w.right:w.left;
    eq([g.down,g.value,g.shown,h.held,h.takes,h.lets],
      [held,+held,true,held,+(i>=6),+(i>=10)],x.id+' grip '+j);
    for(const p of [g.at,g.glove])assert(p.length===3&&p.every(Number.isFinite));
    if(i<5)continue;
    // J4 faces +Z. Independently measure each real grip from the rim. The
    // torch hand's glove origin is NOT its grip centre.
    const [dx,dy,dz]=g.at.map((v,k)=>v-w.centre[k]);
    near(h.far,Math.hypot(Math.hypot(dx,dy)-w.r,dz));
    near(h.at,Math.atan2(dx,dy)*180/Math.PI);
    if(held){
      assert(h.far<=.1&&(j?dx>0:dx<0));
      near(h.travel,h.at-at(base,'grasp').wheel[j?'right':'left'].at);
      near(h.wanted,w.angle);
      assert(h.travel>=h.wanted);
    }
  }
}

function ink(x,d){
  const paint=d.paint;
  if(!x.panel){eq(paint,undefined);return;}
  eq(paint.size,[1024,256]);
  const {parts,split,gap:[lo,hi]}=paint;
  const last=x.printed.at(-1),p=last.lastIndexOf(' (');
  assert(p>0);
  eq(parts.map(q=>q.key),[...(x.said?['notice']:[]),'action','action','seconds']);
  eq(parts.map(q=>q.text),[...x.printed.slice(0,-1),last.slice(0,p),last.slice(p+1)]);
  eq(split,Math.floor((lo+hi)/2));
  assert(lo<=hi&&parts.at(-2).box[2]<=lo&&hi<parts.at(-1).box[0]);
  for(const [i,b] of parts.entries()){
    const [l,t,r,u]=b.box;
    assert(b.box.every(Number.isInteger)&&l>=0&&t>=0&&l<r&&t<u&&r<=1024&&u<=256);
    assert(Number.isInteger(b.n)&&b.n>0&&b.n<=(r-l)*(u-t));
    if(i&&b.key!=='seconds')assert(parts[i-1].box[3]<=t);
    if(b.key==='seconds')eq([t,u],[parts[i-1].box[1],parts[i-1].box[3]]);
  }
}

function eachEye(x,r,mode){
  const d=x.draw;
  if(!photos.includes(x.id)){eq(d,undefined);return;}
  const visible=!!x.panel,hide=visible&&mode==='direct';
  const swap=!!d.paint?.parts.some(p=>p.key===mode);
  eq([d.id,d.step,d.feed,d.visible,d.printed,d.hidden,d.swapped,d.restored],
    [x.id,x.step,false,visible,x.printed,hide,swap,true]);
  eq(d.camera,r.passes.findLastIndex(p=>p.step<=x.step));
  const calls=[...(x.drawn?['slab','picture','strip','tiles']:[]),...(visible&&!hide?['board']:[])];
  eq(d.calls,[0,1].flatMap(i=>calls.map(k=>[k,i])),x.id+' eye passes');
  ink(x,d);eq(d.eyes.length,2);
  for(const i of [0,1]){
    polygons(x,i);
    const [x0,y0,z0]=d.eyes[i].at.slice(12,15);
    near(x0,(i?1:-1)*x.head.eyesApart/2);near(y0,script.head);near(z0,0);
  }
  near(x.head.eyesApart,.063);
  const native=at(base,x.id).draw;
  eq(d.eyes,native.eyes);eq(d.paint,native.paint);
}

// Validate the security lens from the map. The first exposure still has the
// rail board, even though the *current* eye picture has no board. A board
// draw call by itself does not prove that anything got into the picture.
const az=cam.dir*Math.PI/180,dx=Math.cos(az),dz=Math.sin(az);
const eye=new Vector3(cam.x+.2*dx,cam.h-.1,cam.y+.2*dz);
const target=new Vector3(cam.x+7*dx,map.cam_target,cam.y+7*dz);
const lens=new Matrix4().lookAt(eye,target,new Vector3(0,1,0)).setPosition(eye);
const hw=.1*Math.tan(map.cam_fov*Math.PI/360),hh=hw*feed.height/feed.width;
const projection=new Matrix4().makePerspective(-hw,hw,hh,-hh,.1,80);
function match(m,a){eq(a.length,16);m.elements.forEach((v,i)=>near(v,a[i]));}
function exposures(r,mode){
  const mask=mode==='camera',last=at(r,'turn').step;
  eq(r.passes.map(p=>p.step),[158,182,188,194,203,212]);
  eq(r.passes[0].step,at(r,'lift').step);
  for(const [i,p] of r.passes.entries()){
    eq([p.feed,p.visible,p.size,p.hidden,p.swapped,p.restored,p.calls],
      [true,true,[feed.width,feed.height],mask,false,true,mask?[]:[['board',-1]]]);
    assert(Number.isInteger(p.step)&&p.step<=last&&(!i||p.step>r.passes[i-1].step));
    assert(/^[0-9a-f]{64}$/.test(p.hash)&&p.lit>0&&p.lit<=feed.width*feed.height);
    match(lens,p.at);match(projection,p.proj);
    const x=at(r,i?'valve':'release'),b=x.pose;
    const rig=new Matrix4().makeRotationY(b.yaw*Math.PI/180).setPosition(b.x,b.y,b.z);
    match(rig.multiply(new Matrix4().fromArray(x.panel.world)),p.world);
    if(!i)eq(p.printed,[why]);
    else{
      assert(p.step>at(r,'rise').step);
      const secs=p.step<=195?'6.0':p.step<=210?'5.8':'5.5';
      eq(p.printed.join(' '),job.fix+' ('+secs+' s)');
    }
    if(!mask)eq(p,base.passes[i],mode+' feed '+i);
    else{
      const ref=base.passes[i];
      for(const k of ['step','printed','world','proj','at','size'])eq(p[k],ref[k]);
      eq(p.hash===ref.hash,i!==0,'photographed board at '+p.step);
    }
  }
  eq(r.passes.length,base.passes.length);
}

function inspect(r,mode){
  for(const [k,v] of Object.entries(script))eq(r[k],v,mode+' '+k);
  eq(r.sight,mode);eq(r.payload,base.payload);eq(r.stands,base.stands);
  eq(r.start,base.start);eq([r.start.night,r.start.seed,r.start.shut.includes('H21')],[1,1,true]);
  eq(r.rows.map(x=>x.id),ids);eq(r.rows.map(x=>x.step),steps);
  eq(Object.keys(r.shots),photos);
  const end=at(r,'press').step+150;
  for(const [i,x] of r.rows.entries()){
    const work=i<7?0:i<9?.5:1,up=i>=3&&i<=7,drawn=up||i===8;
    const nearValve=i>=5,pressed=i===1,held=i>=6&&i<=9;
    eq([x.seed,x.night,x.rule,x.torch,x.phase,x.hidden,x.holding,x.edge,x.pulses],
      [1,1,Math.ceil(x.step/15),true,'free',-1,-1,null,0],x.id);
    eq(x.focus,nearValve?['job',map.jobs.indexOf(job),'J4',null]:['hide',r.stands[0].index,'H21',false]);
    eq(x.pose,nearValve?{x:job.x,y:0,z:job.y,yaw:0}:{x:rail.ex-.4,y:0,z:rail.ey,yaw:-90});
    near(x.head.x,x.pose.x);near(x.head.z,x.pose.z);near(x.head.y,script.head);
    near(x.head.yaw,x.pose.yaw);eq([x.head.pitch,x.head.roll],[0,0]);
    eq([x.trigger,x.grip,x.buttons,x.use,x.key,x.table,x.switched,x.onHand,x.drawn,!!x.faces],
      [pressed,held,[pressed,held],pressed||held,i===3||i===8,up,up,true,drawn,drawn],x.id);
    eq(x.job,{code:'J4',room:job.room,brokeAt:2,fixedAt:-1,worked:work,secs:job.secs,loud:job.loud});
    eq([x.text,x.about,x.until],i?[notice,'shut spot',end]:['','',-1]);
    const raw=nearValve?job.fix+' ('+(job.secs-work).toFixed(1)+' s)':why;
    const prompt=up&&!nearValve?'':raw,said=!up&&nearValve&&x.step<end?notice:'';
    const lines=[said,prompt].filter(Boolean);
    eq([x.rawPrompt,x.prompt,x.said,x.lines,x.printed.join(' '),!!x.panel],
      [raw,prompt,said,lines,lines.join(' '),!!lines.length],x.id);
    if(up){
      const w=x.words;
      eq([w.camera,w.name,w.cameras,w.noPicture,w.jobs],[1,cam.name,9,null,[{code:'J4',words:'Burst pipe (Storage)',row:2}]]);
      eq(w.lines,[w.clock+'    Camera 1 of 9: Lobby','Broken: Burst pipe (Storage)']);
    }else eq(x.words,null);
    if(drawn){
      eq(x.tiles.map(t=>t.name),map.cams.map(c=>c.name));
      eq(x.tiles.map(t=>t.number),map.cams.map((_,i)=>i+1));
      eq(x.tiles.filter(t=>t.shown).map(t=>t.number),up?[1]:[]);
    }
    grips(x,i);eachEye(x,r,mode);
    eq(plain(x),plain(base.rows[i]),mode+' changed state at '+x.id);
    eq(x.grips,base.rows[i].grips);
  }
  eq(at(r,'turn').grips,at(r,'lower').grips);
  assert(at(r,'both').wheel.angle>at(r,'turn').wheel.angle&&at(r,'turn').wheel.angle>0);
  exposures(r,mode);
}

function checkFile(meta,id,encoded,old){
  const ext=old?'png':'webp';
  eq([meta.name,meta.width,meta.height,meta.step],[id+'.'+ext,...script.size,at(base,id).step]);
  eq(sha(encoded),meta.digest,id+' packed bytes');
  if(!old)assert(/^[a-f0-9]{64}$/.test(meta.png)&&/^[a-f0-9]{64}$/.test(meta.rgb));
}
function checkRGB(rgb,meta){
  eq(rgb.length,3*meta.width*meta.height);
  eq(sha(rgb),meta.rgb,meta.name+' decoded bytes');
}
async function load(src,id){
  const old=src===hist,meta=src.r.shots[id];
  const encoded=read(join(src.dir,id+(old?'.png':'.webp')));
  checkFile(meta,id,encoded,old);
  const picture=sharp(encoded),{format,width,height}=await picture.metadata();
  eq([format,width,height],[old?'png':'webp',...script.size]);
  const rgb=await picture.removeAlpha().toColourspace('srgb').raw().toBuffer();
  if(!old)checkRGB(rgb,meta);
  return rgb;
}

// The retained control is from the earlier R426 build, not a seventh run
// of this build. Compare the shared prefix only. Different PNG streams
// need not mean different colours. Report any RGB delta without erasing it.
function prior(){
  if(!hist)return null;
  const r=hist.r;
  eq(r.rev,'f6e3174c24b2ad04132f6a51cad7943d5ff51b22');
  eq(r.tree,'3d162b690bd300738799ffcacfa7e6811384c351');
  eq(r.bundle,'ce3942c6d6862025bb194e68d05384817a3475a5ebd321ecd9635720b605b7b6');
  for(const k of Object.keys(base)){
    if(!['rev','tree','script','bundle','rows','shots','sight','passes'].includes(k))eq(r[k],base[k],k);
  }
  eq(r.rows.length,29);
  eq(r.rows.slice(0,ids.length),base.rows.map(plain),'R426 shared states');
  eq(Object.keys(r.shots),['turn','lower','both']);
  return {rev:r.rev,states:ids.length,pictures:{}};
}
function compare(a,b,i){
  eq(a.length,b.length);
  let pixels=0,max=0,strong=0;
  for(let y=0;y<640;y++)for(let x=0,k=1920*(2*y+i);x<640;x++,k+=3){
    const d=Math.max(...[0,1,2].map(j=>Math.abs(a[k+j]-b[k+j])));
    if(d)pixels++;
    if(d>8)strong++;
    max=Math.max(max,d);
  }
  return {pixels,strong,max};
}

// Deliberately damage fresh *copies*. A control that already fails is not
// a successful challenge. The previous reports and frames are read-only.
const rejected=[];
function reject(name,fn){
  assert.throws(fn,{code:'ERR_ASSERTION'},'admitted '+name);
  rejected.push(name);
}
function challenges(){
  const faults=[
    ['wrong build',r=>r.bundle='0'.repeat(64)],
    ['network error',r=>r.network.push('failure')],
    ['missing draw',r=>r.rows.splice(7,1)],
    ['guard off stand',r=>at(r,'turn').pose.z+=.01],
    ['missing right grip',r=>at(r,'turn').grips[1].down=false],
    ['left glove moved',r=>at(r,'lower').grips[0].glove[0]+=.01],
    ['right grip shifted',r=>at(r,'grasp').grips[1].at[2]+=.03],
    ['repair credit too early',r=>at(r,'grasp').job.worked=.25],
    ['stale timer',r=>at(r,'both').printed[2]='both hands (5.5 s)'],
    ['timer not isolated',r=>at(r,'turn').draw.paint.parts.pop()],
    ['tablet disappears on first lowering step',r=>at(r,'lower').drawn=false],
    ['late notice',r=>at(r,'expired').said=notice],
    ['stale camera',r=>at(r,'turn').draw.camera=0],
    ['wrong security lens',r=>r.passes[1].proj[0]+=.01],
    ['repeat left eye',r=>{const e=at(r,'grasp').draw.eyes;e[1]=e[0];}],
    ['missing right draw',r=>at(r,'turn').draw.calls.pop()],
    ['skewed tablet',r=>at(r,'lower').faces.picture.world[12]+=.01],
    ['timer leaked to next draw',r=>at(r,'turn').draw.restored=false]
  ];
  for(const [name,change] of faults){
    const r=structuredClone(base);change(r);reject(name,()=>inspect(r,'live'));
  }
  const r=structuredClone(sources[1].r);
  r.passes[0].hash=base.passes[0].hash;
  reject('missed rail in camera',()=>inspect(r,'camera'));
}

function pixelChallenges(images,x){
  const meta=base.shots[x.id],encoded=read(join(sources[0].dir,meta.name));
  encoded[encoded.length-1]^=1;
  reject('different encoded file',()=>checkFile(meta,x.id,encoded,false));
  const damaged=Buffer.from(images.live);damaged[0]^=1;
  reject('different decoded file',()=>checkRGB(damaged,meta));
  for(const k of ['action','camera']){
    const copy={...images,[k]:damaged};
    reject('stray '+k+' pixel',()=>measure(x,0,copy,false));
  }
  const flipped=Buffer.from(images.live);
  for(let y=0;y<640;y++)flipped.copyWithin(3840*y+1920,3840*y,3840*y+1920);
  reject('copied left pixels',()=>measure(x,1,{...images,live:flipped},false));
  // Exercise the exception at the boundary and the exact comparison
  // elsewhere. Find actual pixels with contributions from both or one.
  let mix=-1,alone=-1;
  for(let y=0;y<640;y++)for(let u=0,k=y*3840;u<640;u++,k+=3){
    const changed=im=>[0,1,2].some(j=>im[k+j]!==images.live[k+j]);
    if(!changed(images.action))continue;
    if(changed(images.seconds))mix=k;
    else if(u<320)alone=k;
  }
  assert(mix>=0&&alone>=0);
  const broken=Buffer.from(images.seconds);broken[mix]^=32;
  reject('large error at gap',()=>measure(x,0,{...images,seconds:broken},false));
  const stray=Buffer.from(images.seconds);stray[alone]^=1;
  reject('second hit away from gap',()=>measure(x,0,{...images,seconds:stray},false));
}

const result={...rootInfo,bundle:script.bundle,inputs:inputs.length,
  reports:Object.fromEntries(tags.map((t,i)=>[t,sources[i].digest])),
  states:ids.length,modes,prior:prior(),eyes:[],rejected};
for(const [j,mode] of modes.entries()){
  inspect(sources[j].r,mode);
  console.log('R436 states',mode,ids.length,'lens steps',sources[j].r.passes.map(p=>p.step).join(','));
}
challenges();
const parts=['camera','action','seconds','notice'];
for(const id of photos){
  const x=at(base,id),images={};
  for(const [j,mode] of modes.entries())images[mode]=await load(sources[j],id);
  if(hist?.r.shots[id]){
    const original=await load(hist,id);
    const stats={samePNG:base.shots[id].png===hist.r.shots[id].digest,
      rgb:sha(original),eyes:[0,1].map(i=>compare(original,images.live,i))};
    result.prior.pictures[id]=stats;
    console.log('R436 original',id,JSON.stringify(stats));
  }
  const j=x.draw.camera,cameraChanged=base.passes[j].hash!==sources[1].r.passes[j].hash;
  for(const eye of [0,1]){
    const m=measure(x,eye,images,cameraChanged);
    result.eyes.push({id,step:x.step,eye:x.views[eye].eye,feedStep:base.passes[j].step,cameraChanged,...m});
    console.log('R436',id,x.step,x.views[eye].eye,'feed area',m.area,
      ...parts.map(k=>k+':'+[m[k].rgb,m[k].picture,m[k].strongPicture,m[k].tiles,m[k].strip].join('/')));
  }
  if(id==='turn')pixelChallenges(images,x);
}
for(const [i,t] of tags.entries())eq(report(t).digest,sources[i].digest,'report changed '+t);
eq(result.eyes.length,photos.length*2);
const overlaps=result.eyes.filter(x=>x.direct.picture||x.direct.tiles||x.direct.strip);
const path=process.env.SIGHT_REPORT;
if(path){
  assert(/^[A-Za-z0-9-]+$/.test(path));
  const body=JSON.stringify(result)+'\n';
  write('out/work/valve-sight-'+path+'.json',body,{flag:'wx'});
  console.log('R436 audit digest',sha(body));
}
console.log('R436 checks:',rejected.length,'bad copies rejected; reports unchanged');
console.log('R436 SIGHT CHECK COMPLETE:',modes.length,'runs,',photos.length*modes.length,
  'stereo pictures,',result.eyes.length,'compared eye views');
if(overlaps.length){
  console.log('R436 OPEN: words cross the picture, controls or status:',overlaps.map(x=>x.id+'-'+x.eye).join(', '));
  process.exitCode=2;
}
