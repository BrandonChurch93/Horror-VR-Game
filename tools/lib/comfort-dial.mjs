// Lead 946. Read the actual tablet material, its projected clock and the
// session independently on either side of three minute boundaries. Only
// Enter, 4 and Tab go to the player. Display timestamps, not a time warp.
// node tools/lib/comfort-dial.mjs GAME NEW_DIRECTORY
import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync as write,readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {gzipSync} from 'node:zlib';
import sharp from 'sharp';
import {inspectBuild} from './comfort-release.mjs';
import {serve,admit} from './static-night-package.mjs';
import {observePage} from './statue-light-frame.mjs';
import {launch,openGame} from './harness.mjs';
import {sha,size,small} from './locker-night.mjs';
import {expected,seed} from './tablet-watch-plan.mjs';
import {BODY_HZ as hz,BODY_PER_RULE as per} from '../../src/core/time.js';

const eq=assert.deepEqual;
const [dir,out,...rest]=process.argv.slice(2);assert(dir&&out&&!rest.length);
const {site,files,summary}=inspectBuild(dir);
const query={mode:'live',tier:'quest',seed,sound:0};
eq([hz,per,seed],[60,15,188]);mkdirSync(out);

function install({hz,small,size}){
  const g=window.__game,d=window.__court;
  const ok=(v,why)=>{if(!v)throw Error(why);};
  ok(d.loops.length===1&&d.renderers.length===1&&!g.clock().pictures,'uncontrolled start');
  const view=d.renderers[0].domElement;
  const cameras=[...d.scenes].flatMap(s=>s.children.filter(m=>m.isCamera))
    .filter(c=>c.children.some(m=>m.name==='tablet'));
  ok(cameras.length===1,'tablet camera');
  const camera=cameras[0],group=camera.children.find(m=>m.name==='tablet');
  const [slab,picture,strip,,tiles]=group.children;
  ok(picture.material.map.isRenderTargetTexture&&strip.material.map.isCanvasTexture&&
    tiles.name==='camera tiles','tablet material');
  const log={keys:[],beats:[],loss:0,phases:[],pictures:[]};
  for(const t of ['keydown','keyup'])addEventListener(t,e=>log.keys.push(
    [t,e.code,e.isTrusted,e.repeat,g.clock().steps,g.screen().phase]),true);
  view.addEventListener('webglcontextlost',()=>log.loss++);
  g.onScreen(name=>log.phases.push(name));
  g.onSounds((cues,events,s)=>log.beats.push([s.night.t,s.clock,s.body.state.tablet,s.body.state.cam,s.night.C.some(c=>c.awake)]));
  // A reference alphabet in a detached canvas. Only compare the time
  // cells; in-game pixels, images and words never come from here.
  const green=c=>{
    const p=c.getContext('2d').getImageData(0,0,184,32).data;let s='';
    for(let i=1;i<p.length;i+=4)s+=String.fromCharCode(p[i]);
    return btoa(s);
  };
  const alphabet=Array.from({length:10},(_,i)=>{
    const c=document.createElement('canvas');c.width=1024;c.height=128;
    const x=c.getContext('2d');x.fillStyle='#020403';x.fillRect(0,0,c.width,c.height);
    x.font='30px ui-monospace, Menlo, Consolas, monospace';x.textBaseline='middle';
    x.fillStyle='#bfe8c8';x.fillText('12:1'+i+' AM',18,16);return green(c);
  });
  const draw=(k,big)=>{
    const {width,height}=big?size:small;
    if(view.width!==width||view.height!==height)g.setFormat({width,height});
    d.loops[0](k===0?1000:1000+1000*(k+.5)/hz);
    const c=g.clock();
    ok(c.steps===k&&Math.abs(c.alpha-(k===0?0:.5))<1e-7,'lost step '+JSON.stringify(c));
    ok(view.width===width&&view.height===height&&!d.renderers[0].getContext().isContextLost(),'format');
    log.pictures.push([k,c.pictures,width,g.screen().phase]);
  };
  d.until=(to,expose=false)=>{
    while(to-g.clock().steps>58)draw(g.clock().steps+58,false);
    draw(to,expose);
    const n=g.night(),screen=g.screen();
    const r={phase:n.phase,step:n.step,t:n.t,player:n.player,clock:n.clock,words:screen.tabletWords,
      tablet:screen.tablet,steps:g.clock().steps,locked:g.mouse().locked,speed:g.speed(),brain:!!n.brain};
    if(!expose)return r;
    const c=strip.material.map.image,m=strip.geometry.parameters;
    const corners=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([x,y])=>{
      const p=strip.position.clone().set(x*m.width/2,y*m.height/2,0).applyMatrix4(strip.matrixWorld).project(camera);
      return [(1+p.x)*view.width/2,(1-p.y)*view.height/2,p.z];
    });
    return {...r,corners,visible:[group,slab,picture,strip].map(m=>m.visible),
      ink:green(c),canvas:c.toDataURL(),view:view.toDataURL()};
  };
  d.trace=()=>log;
  draw(0,false);draw(0,false);ok(g.screen().starts.key,'title');
  return alphabet;
}

const photos=[],frames=[],bad=[],assets=[];
async function put(name,png,box){
  const image=sharp(png).removeAlpha();
  if(box)image.extract(box);
  const {data,info:{width,height}}=await image.clone().raw().toBuffer({resolveWithObject:true});
  const file=name+'.webp',bytes=await image.webp({lossless:true,effort:4}).toBuffer();
  write(join(out,file),bytes,{flag:'wx'});
  assert(data.equals(await sharp(read(join(out,file))).removeAlpha().raw().toBuffer()));
  photos.push({file,width,height,bytes:bytes.length,webp:sha(bytes),rgb:sha(data)});
}
const decode=s=>{assert(s.startsWith('data:image/png;base64,'));return Buffer.from(s.split(',')[1],'base64');};
const server=await serve(files,'/');
let browser;
try{
  browser=await launch();
  const ctx={newPage:async opts=>{
    const p=await browser.newPage(opts);await p.addInitScript(observePage);
    p.on('response',r=>{if(r.url()===server.url+site.asset)assets.push(r);});
    p.on('requestfailed',r=>bad.push(r.url()));
    await p.route('**/*',route=>{
      const r=route.request(),why=admit(r.url(),server.origin,'/',r.method());
      if(why){bad.push(why);return route.abort();}return route.continue();
    });
    return p;
  }};
  const {page,errors,info}=await openGame(ctx,server.url,query,size);
  eq([assets.length,info.tier,info.mode,info.commit,info.seed],[1,'quest','live',summary.game.slice(0,7),seed]);
  const served=sha(await assets[0].body());eq(served,files.get(site.asset).hash);
  const alphabet=await page.evaluate(install,{hz,small,size});
  const advance=(k,save=false)=>page.evaluate(([k,b])=>window.__court.until(k,b),[k,save]);
  await page.keyboard.press('Enter');await page.waitForFunction(()=>window.__game.mouse().locked);
  const first=await advance(22*hz);eq([first.phase,first.player.room,first.tablet],['night','office',false]);
  await page.keyboard.press('4');
  for(const minute of [12,13,14])for(const j of [-1,0,1]){
    const index=8*minute+j,k=1+index*per;
    const {canvas,view,...a}=await advance(k,true);
    eq([a.phase,a.t,a.steps,a.step,a.tablet,a.player.tablet,a.player.room,a.visible,a.brain,a.speed,a.locked],
      ['night',index/4,k,index+1,true,true,'office',[true,true,true,true],false,1,true]);
    // Do not infer the texture or displayed pixels from this string.
    // Both are classified independently when replaying the record.
    const word=a.clock;
    assert(/^12:1[0-9] AM$/.test(word));
    eq([a.words.clock,a.words.camera,a.words.noPicture],[word,4,null]);
    assert(a.words.lines[0].startsWith(word+'    Camera 4 of 9:'));
    const x=a.corners.map(c=>c[0]),y=a.corners.map(c=>c[1]);
    const left=Math.floor(Math.min(...x))-4,top=Math.floor(Math.min(...y))-4;
    const box={left,top,width:Math.ceil(Math.max(...x))-left+4,height:Math.ceil(Math.max(...y))-top+4};
    const rgb=decode(view),surface=decode(canvas);
    await put('ink'+index,surface);
    await put('strip'+index,rgb,box);
    if(j===0&&minute===13)await put('whole'+index,rgb);
    frames.push({...a,index,box,want:expected(index),png:sha(rgb)});
    console.log('Tablet',index,a.t,word,'expected',expected(index),'screen',box.width,box.height);
  }
  await page.keyboard.press('Tab');const final=await advance(29*hz);
  const log=await page.evaluate(()=>window.__court.trace());eq([final.tablet,log.loss],[false,0]);
  await browser.close();browser=null;site.clean();
  const requests=server.requests;eq([errors,bad,requests.filter(x=>x.rejected||x.status!==200)],[[],[],[]]);
  const head={game:summary.game,tree:summary.tree,manifest:summary.manifest,served,card:info.gl.card};
  const record={head,query,first,frames,final,errors,bad,log,requests,alphabet,photos};
  const bytes=gzipSync(JSON.stringify(record)+'\n',{level:9});
  write(join(out,'dial.json.gz'),bytes,{flag:'wx'});
  console.log('Tablet record',sha(bytes),requests.length,'GET',log.beats.length,'updates',photos.length,'photos');
}finally{await browser?.close();await server.close();}
process.exit(0);
