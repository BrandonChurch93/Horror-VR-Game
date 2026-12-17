// R435. Independent of the notice layout and of shortening the repair list.
// node tools/lib/tablet-flat-bounds.mjs BUILT_ROOT fresh-tag [SITE_WITH_MATCHING_PUBLIC_FILES]
// Return 2 for measured content outside the flat view, 1 for a bad setup.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {preview} from 'vite';
import {launch,openGame} from './harness.mjs';
import {framesCtx,framesOf} from '../play-lib.mjs';

const [where,tag,mount]=process.argv.slice(2);
assert(where && /^[a-z0-9-]+$/i.test(tag));
const root=path.resolve(where),dist=path.join(root,'dist'),site=mount?path.resolve(mount):dist;
const dir=path.resolve('out/work/flat-tablet-'+tag);
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trimEnd();
const hash=b=>createHash('sha256').update(b).digest('hex');
const read=p=>fs.readFileSync(p);
const files=folder=>fs.readdirSync(folder,{recursive:true,withFileTypes:true}).filter(d=>d.isFile())
  .map(d=>path.relative(folder,path.join(d.parentPath??d.path,d.name))).sort();
const assets=files(dist),entry=assets.filter(name=>/^assets\/index-.*\.js$/.test(name));
assert.equal(entry.length,1);
const game=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}'),bundle=hash(read(path.join(dist,entry[0])));
const payload={};
function verify(){
  assert.equal(git('rev-parse','HEAD'),game);
  assert.equal(git('status','--porcelain','--','src','data','public','config','index.html','vite.config.js'),'');
  for(const from of [dist,path.join(root,'public')])for(const f of files(from)){
    const canonical=hash(read(path.join(from,f)));
    if(f in payload)assert.equal(payload[f],canonical,f);
    payload[f]=canonical;
    assert.equal(hash(read(path.join(site,f))),canonical,f);
  }
  assert.equal(payload[entry[0]],bundle);
}
verify();
const report={scope:'Flat Quest graphics. Real key events, held game clock, no move, no script or repair edits.',
  game,tree,entry:entry[0],bundle,mount:hash(JSON.stringify(payload)),files:Object.keys(payload).length,
  seed:1,tier:'quest',rows:[],keys:[],network:[],errors:[],complete:false};
fs.mkdirSync(dir);
const save=()=>fs.writeFileSync(path.join(dir,'result.json'),JSON.stringify(report,null,1)+'\n');
save();

// Read the application camera and actual meshes *after* render. The readback
// contains the words even if the texture or the window does not contain them.
function observe(){
  const g=window.__game,n=g.night(),s=g.screen();
  const F=window.__frames,ts=F.scenes.flatMap(o=>o.children).filter(o=>o.isCamera)
    .flatMap(c=>c.children.filter(o=>o.name==='tablet'));
  if(ts.length!==1||!ts[0].visible||!s.tablet||!s.tabletWords||!n.player.tablet)throw Error('tablet not drawn');
  const group=ts[0],camera=group.parent,w=innerWidth,h=innerHeight;
  const project=(m,x,y,z=0)=>{
    const p=m.position.clone().set(x,y,z).applyMatrix4(m.matrixWorld).project(camera);
    if(!Number.isFinite(p.x+p.y+p.z)||p.z<=-1||p.z>=1)throw Error('missing depth');
    return [(p.x+1)*w/2,(1-p.y)*h/2];
  };
  const span=(m,at,size)=>{
    const pts=[-1,1].flatMap(dx=>[-1,1].map(dy=>project(m,at[0]+dx*size[0]/2,at[1]+dy*size[1]/2)));
    const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
    return {left:Math.min(...xs),right:Math.max(...xs),top:Math.min(...ys),bottom:Math.max(...ys),
      outside:pts.some(([x,y])=>x<0||x>=w||y<0||y>=h)};
  };
  const tiles=s.tabletTiles.map(t=>{
    const [x,y]=project(group,...t.at);
    return {number:t.number,shown:t.shown,x,y,centreIn:x>=0&&x<w&&y>=0&&y<h,box:span(group,t.at,t.size)};
  });
  const face=s.tabletFace,parts={};
  for(const [k,part] of Object.entries(face)){
    if(!part)throw Error('missing face '+k);
    const matches=group.children.filter(o=>o.visible&&o.geometry?.parameters.width===part.size[0]&&
      o.geometry.parameters.height===part.size[1]&&o.position.x===part.at[0]&&o.position.y===part.at[1]);
    if(matches.length!==1)throw Error('face not unique '+k);
    const m=matches[0];parts[k]=span(m,[0,0],part.size);
    if(k==='tiles')for(const t of tiles){
      const [x,y]=project(m,((t.number-.5)/tiles.length-.5)*part.size[0],0);
      if(Math.hypot(x-t.x,y-t.y)>1e-6)throw Error('tile centre mismatch');
    }
    if(k!=='strip')continue;
    const c=m.material.map.image,ctx=c.getContext('2d'),W=c.width,H=c.height;
    const px=ctx.getImageData(0,0,W,H).data;
    if(s.tabletWords.lines.length!==2)throw Error('adjust for new line bands');
    // Existing green ink on the unmodified map. Not a count of lit screen pixels.
    const lines=s.tabletWords.lines.map(text=>({text,count:0,leftOut:0,rightOut:0,left:w,right:0}));
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){
      const i=4*(y*W+x),r=px[i],green=px[i+1],b=px[i+2];
      if(green<96||green<=r||green<=b)continue;
      const line=lines[Math.floor(2*y/H)],p=project(m,((x+.5)/W-.5)*part.size[0],(.5-(y+.5)/H)*part.size[1]);
      line.count++;line.left=Math.min(line.left,p[0]);line.right=Math.max(line.right,p[0]);
      if(p[0]<0)line.leftOut++;if(p[0]>=w)line.rightOut++;
    }
    parts[k].ink=lines;
  }
  return {size:[w,h],phase:n.phase,step:n.step,seed:n.seed,x:n.player.x,z:n.player.z,
    ratio:camera.aspect,fov:camera.fov,cam:n.player.cam+1,words:s.tabletWords,tiles,parts,notice:s.said,prompt:s.prompt};
}

let browser,server;
try{
  server=await preview({root,configFile:false,build:{outDir:site},base:'./',logLevel:'error',
    preview:{host:'127.0.0.1',port:4179,strictPort:true}});
  const url=server.resolvedUrls.local[0];
  browser=await launch();
  let loaded;
  const ctx=framesCtx({browser:{newPage:async opts=>{
    const page=await browser.newPage(opts);
    page.on('response',r=>{
      if(r.url()===url+entry[0])loaded=r;
      if(r.status()>=400||(/^https?:/.test(r.url())&&!r.url().startsWith(url)))report.network.push([r.url(),r.status()]);
    });
    page.on('requestfailed',r=>report.network.push([r.url(),r.failure()?.errorText]));
    return page;
  }}});
  const {page,errors,info}=await openGame(ctx.browser,url,{mode:'live',seed:report.seed,tier:report.tier},{width:1280,height:720});
  report.errors=errors;
  assert(loaded?.ok()&&hash(await loaded.body())===bundle);
  assert.equal(info.tier,report.tier);assert(info.commit.length>=7&&game.startsWith(info.commit));
  const G=(f,a)=>page.evaluate(f,a),F=framesOf({G});
  await G(()=>{
    window.__frames.inc=0;window.__game.holdAt(0);window.__qaTapLog=[];
    for(const kind of ['keydown','keyup'])addEventListener(kind,e=>window.__qaTapLog.push([e.type,e.code,e.isTrusted,e.repeat]),true);
  });
  async function tap(key,target){
    await page.keyboard.press(key);
    await G(step=>new Promise((ok,bad)=>{
      const g=window.__game,f=window.__frames;let tries=40;
      g.holdAt(step);f.inc=.8;
      function tick(){
        const n=g.night();
        if(n.phase!=='night'||n.step>step||--tries===0){f.inc=0;return bad(Error('advance '+step+' from '+n.phase+' '+n.step));}
        if(n.step===step){f.inc=0;return ok();}
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }),target);
  }
  const map=JSON.parse(read(path.join(root,'data/map.json')));
  async function snap(id,width,height,step,cam){
    await page.setViewportSize({width,height});await F.wait(3);
    const row=await G(observe);
    assert.deepEqual([row.phase,row.seed,row.step,row.x,row.z,row.cam,row.words.camera,row.notice,row.prompt],
      ['night',report.seed,step,map.start.x,map.start.y,cam,cam,'','']);
    assert.deepEqual(row.size,[width,height]);assert(Math.abs(row.ratio-width/height)<1e-9);
    assert.equal(row.tiles.length,map.cams.length);
    assert.deepEqual(row.tiles.filter(t=>t.shown).map(t=>t.number),[cam]);
    assert(row.parts.strip.ink.every(l=>l.count>0));
    const png=await page.screenshot({type:'png',timeout:60000});
    assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[width,height]);
    assert.deepEqual(await G(observe),row);
    row.picture=id+'.png';row.sha=hash(png);
    fs.writeFileSync(path.join(dir,row.picture),png,{flag:'wx'});
    row.missing=row.tiles.filter(t=>!t.centreIn).map(t=>t.number);
    row.cut=row.tiles.filter(t=>t.box.outside).map(t=>t.number);
    row.lost=row.parts.strip.ink.reduce((sum,l)=>sum+l.leftOut+l.rightOut,0);
    report.rows.push(row);save();
    console.log(id,width,height,'step',step,'cam',cam,'strip px',row.parts.strip.left.toFixed(2),row.parts.strip.right.toFixed(2),
      'tile centres out',row.missing,'tiles cut',row.cut,'offscreen ink texels',row.lost);
  }
  await tap('Enter',2);await tap('Tab',6);
  await snap('wide',1280,720,6,1);
  await snap('short',667,375,6,1);
  await snap('narrow',375,667,6,1);
  await snap('tall',375,812,6,1);
  await tap('Digit9',8);await snap('last',375,812,8,9);
  await snap('return',1280,720,8,9);
  report.keys=await G(()=>window.__qaTapLog);
  assert.deepEqual(report.keys,['Enter','Tab','Digit9'].flatMap(k=>['keydown','keyup'].map(t=>[t,k,true,false])));
  for(const group of [report.rows.slice(0,4),report.rows.slice(4)]){
    for(const r of group)assert.deepEqual(r.words,group[0].words);
  }
  verify();assert.deepEqual(errors,[]);assert.deepEqual(report.network,[]);
  report.complete=true;report.fits=report.rows.every(r=>!r.cut.length&&!r.lost&&!r.parts.strip.outside);
  console.log('All six views verified. Flat tablet content in view:',report.fits);
  process.exitCode=report.fits?0:2;
}finally{
  save();await browser?.close();server?.httpServer.close();
}
