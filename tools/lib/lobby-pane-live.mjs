// R569: paired DESKTOP and flat QUEST graphics controls. Test placements,
// not a played route. H21 is entered using E. No tuning, forced fault,
// edited light, substitute face, camera jump in the game or relaxed bar.
// node tools/lib/lobby-pane-live.mjs base|trial tier seed NEW under a browser slot.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {dirname,resolve} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {gzipSync} from 'node:zlib';
import {compile} from './stride-live.mjs';
import {serve,admit} from './static-night-package.mjs';
import {launch,openGame} from './harness.mjs';
import {observePage,title} from './statue-light-frame.mjs';
import {sha,hash,map,hz} from './listener-walk.mjs';
import {trial} from './tree-xr-pane-live.mjs';
import {space} from './van-xr-live.mjs';

const eq=assert.deepEqual;
export const width=960,height=540;
export const ids={base:{game:'508d5ce01f6937d57ec4cc018c102684fd459fd2',tree:'8639b9a9b8f15292461db859f72612a54bfea920'},trial};
const work=fileURLToPath(new URL('../../out/work',import.meta.url));
const props=JSON.parse(fs.readFileSync('data/props.json'));
const plant=[59.04999923706055,2.75],view=[width,height];
const positions={
  seam:[[29,38,29,35],[35.4,35.01,35,34.99,34.6].map(z=>[29,z])],
  board:[[31,36,33.4,36],[[32.4,36.2],[33.4,35.85],[33.5,36.2]]]
};
export function buttons(){
  const J=map.jobs.find(j=>j.code==='J10');
  return ['silence','reset'].map((name,k)=>{
    const id='fire_'+name,place=props[id].place.find(q=>q.code==='J10'),{x,y,z}=place;
    eq([x,y,z],[26.21,1.25,k?38.965:39.035]);
    return {name,obj:id+'@J10',views:{metre:[x+1,z,x,z,y],stand:[J.x,J.y,x,z,y]}};
  });
}

// Register with Three at startup. Only change the time delivered to the
// normal display callback. Frame zero is the second uncovered title picture.
function install({width,height,hz,seed}){
  const g=window.__game,d=window.__court,r=d.renderers[0],gl=r.getContext();
  const check=(ok,msg)=>{if(!ok)throw Error(msg);};
  const before=g.night();
  check(before.phase==='night'&&before.seed===seed&&g.clock().steps===0,'wrong opening');
  g.onSounds((src,told,s)=>{d.body=s.body.state;});
  const after=d.mesh.onAfterRender;
  d.mesh.onAfterRender=function(renderer,scene,camera,geometry,m){
    after.apply(this,arguments);
    if(m!==this.material||!camera.isPerspectiveCamera||scene!==d.scene)return;
    d.cam=camera;
    const p=gl.getParameter(gl.CURRENT_PROGRAM);
    const u=gl.getUniformLocation(p,'uStatuePaneLight');
    d.lamp=u?[...gl.getUniform(p,u)]:null;
  };
  d.to=k=>{
    const ms=1000+(k+.5)*1000/hz;
    check(ms>=d.now,'time reversed');
    d.loops[0](d.now=ms);
    const c=g.clock();
    check(c.steps===k&&Math.abs(c.alpha-.5)<1e-7,'step '+k+' '+JSON.stringify(c));
    check(g.night().phase==='night','not playing');
  };
  d.advance=k=>{
    if(k-g.clock().steps>120){
      g.setFormat({width:width/4,height:height/4});
      while(k-g.clock().steps>56)d.to(g.clock().steps+56);
      g.setFormat({width,height});
    }
    while(k-g.clock().steps>56)d.to(g.clock().steps+56);
    d.to(k);
  };
  d.state=()=>{
    const n=g.night(),b=d.body,f=g.screen();
    return {steps:g.clock().steps,t:n.t,phase:n.phase,over:n.over,player:n.player,
      x:b.x,z:b.z,eye:b.eye,yaw:b.yaw,pitch:b.pitch,torch:b.torch,prompt:f.prompt,
      lit:n.lit,effects:n.effects,faults:n.faults,creatures:n.creatures,drawn:f.creatures,
      tell:g.things().tellLight};
  };
  // Bounds of each bronze part, from the real deformed mesh. They are
  // conservative boxes, not proof that every pixel in a box is a hand.
  d.bounds=()=>{
    const m=d.mesh,v=m.position.clone(),a=m.geometry.attributes,parts={};
    check(d.cam,'no camera on Statue');
    for(let i=0;i<a.position.count;i++){
      const b=m.skeleton.bones[a.skinIndex.getX(i)].name;
      m.getVertexPosition(i,v).applyMatrix4(m.matrixWorld);
      const w=v.toArray();v.project(d.cam);
      const coords=[...w,(1+v.x)*width/2,(1-v.y)*height/2];
      const box=parts[b]??=coords.map(x=>[x,x]);
      coords.forEach((x,k)=>{box[k][0]=Math.min(x,box[k][0]);box[k][1]=Math.max(x,box[k][1]);});
    }
    return {parts,light:d.lamp};
  };
  d.take=({id,person,prop})=>{
    const draw=()=>{
      d.to(g.clock().steps);
      check(!r.contextLosses&&!gl.isContextLost()&&gl.getError()===0,'GL '+id);
      check(gl.drawingBufferWidth===width&&gl.drawingBufferHeight===height,'buffer '+id);
      return r.domElement.toDataURL('image/png');
    };
    d.to(g.clock().steps);
    const a=draw(),state=d.state(),night=JSON.stringify(g.night());
    const skin=person===0?d.bounds():null;
    let count=0,b,back;
    if(prop){
      const obj=d.scene.getObjectByName('props').children.find(q=>q.name===prop);
      check(obj&&obj.visible,'no button '+prop);
      for(let n=obj.parent;n;n=n.parent)check(n.visible,'hidden parent '+prop);
      const saved=[];
      obj.traverse(n=>{if(n.isMesh)saved.push([n,n.layers.mask]);});
      check(saved.length>0,'empty mesh');
      try{for(const [n] of saved)n.layers.disableAll();b=draw();count=saved.length;}
      finally{for(const [n,mask] of saved)n.layers.mask=mask;}
    }else if(person!==undefined){
      check(g.leaveOut(person,true),'missing figure');
      try{b=draw();count=1;}finally{check(g.leaveOut(person,false),'leaveOut failed');}
    }
    back=draw();
    check(a===back,'not restored '+id);
    check(night===JSON.stringify(g.night()),'redraw advanced rules');
    return {id,person,prop,count,state,skin,a,b,restored:true};
  };
}

async function act(page,seed,save){
  const step=k=>page.evaluate(k=>{window.__court.advance(k);return window.__court.state();},k);
  const put=async p=>assert(await page.evaluate(a=>window.__game.put(...a),p),'feet '+p);
  const stand=async p=>assert(await page.evaluate(a=>window.__game.stand(...a),p),'figure '+p);
  const take=async(id,extra={})=>{
    const a=await page.evaluate(q=>window.__court.take(q),{id,...extra});
    await save(a);return a.state;
  };
  if(seed===0){
    await page.keyboard.press('f');
    const h=await page.evaluate(()=>window.__game.things().hides.find(q=>q.code==='H21'));
    await put([...h.node,h.x,h.z]);
    const start=await step(32);assert.match(start.prompt,/hide in here.*Cloakroom/i);
    await page.keyboard.down('e');await step(47);await page.keyboard.up('e');
    const inside=await step(12*hz+3);
    eq([inside.t,inside.player.hidden,inside.player.gettingIn,inside.player.flashlight],[12,'H21',false,false]);
    let k=12*hz+3;
    for(const person of [0,1,2]){
      for(const m of [3,6]){
        const pos=[person,33.4-m,35.85,33.4,35.85];await stand(pos);await step(++k);
        const state=await take('hide-'+person+'-'+m,{person});
        eq([state.drawn[person].shown,state.player.hidden,state.t],[true,'H21',12]);
      }
      await stand([person]);
    }
    return {start,inside};
  }
  if(seed===5){
    await page.keyboard.press('f');
    let k=32;
    for(const [tag,[pose,places]] of Object.entries(positions)){
      await put(pose);await step(k+=4);
      for(const [i,[x,z]] of places.entries()){
        await stand([0,x,z,pose[0],pose[1]]);await take(tag+'-'+i,{person:0});
      }
      await stand([0]);
    }
    // The S13 picture check starts on the normal beam, before the first fault.
    await page.keyboard.press('f');
    const s=await page.evaluate(()=>window.__game.things().switches.find(q=>q.i===12));
    eq([s.room,s.x,s.z],['lobby',26.2,36.5]);
    await put([...s.node,s.x,s.z]);await step(k+=34);
    const off=await take('switch-before');assert.match(off.prompt,/light on/);
    await page.keyboard.down('e');await step(k+=16);await page.keyboard.up('e');await step(k+32);
    const on=await take('switch-after');eq(on.lit,['lobby']);
    return {s};
  }
  eq(seed,22);
  await put([...plant,plant[0],plant[1]-1]);
  const first=await step(40.25*hz+3);
  eq(first.faults.map(f=>[f.code,f.brokeAt]),[['J10',40.25]]);
  await page.keyboard.press('f');
  // Cross into the Lobby before the measured rules interval; aiming
  // there two steps before the photo does not yet change the room.
  await put(buttons()[0].views.metre);
  for(const [j,seconds] of [1.5,2,2.75,3.25].entries()){
    const torch=j%2===1,half=j>>1;
    if(j)await page.keyboard.press('f');
    // Four two-step changes of aim
    // stay inside one 15-step rules interval, on the same half of the blink.
    let k=(40.25+seconds)*hz+1;
    await step(k);
    for(const p of buttons())for(const [place,pose] of Object.entries(p.views)){
      await put(pose);await step(k+=2);
      const state=await take([p.name,place,half,+torch].join('-'),{prop:p.obj});
      eq([state.t,state.torch,state.player.room,state.player.flashlight,state.effects.fireDoors],
        [40.25+seconds,torch,'lobby',torch,true]);
    }
  }
  return {first};
}

// Measure at source resolution. Store exact RGB hashes, photometry and
// small lossless crops, not a second copy of every unchanged wall.
function photo(a,b,cell){
  const size=width*height,mean=v=>+v.toFixed(1),luma=(p,i)=>.2126*p[i]+.7152*p[i+1]+.0722*p[i+2];
  const grid=new Float64Array(size/(cell*cell)),thumb=new Float64Array(32*18);
  let total=0,red=0;
  for(let y=0,i=0;y<height;y++)for(let x=0;x<width;x++,i+=3){
    const l=luma(a,i);total+=l;
    if(a[i]>a[i+1]+30&&a[i]>a[i+2]+30)red+=a[i];
    thumb[Math.floor(y/30)*32+Math.floor(x/30)]+=l;
    if(b)grid[Math.floor(y/cell)*width/cell+Math.floor(x/cell)]+=(l-luma(b,i))/(cell*cell);
  }
  let weak=0,strong=0,sum=0;
  if(b)for(const delta of grid){
    const d=Math.abs(delta);
    if(d>2)weak++;
    if(d>12){strong++;sum+=d;}
  }
  return {weak,strong,mean:strong?mean(sum/strong):0,scene:mean(total/size),red,cell,
    ...(!b?{thumb:Array.from(thumb,x=>Math.round(x/900))}:{})};
}
async function sample(item){
  const {a,b,...meta}=item;
  const raw=async data=>{
    const prefix='data:image/png;base64,';assert(data.startsWith(prefix));
    const rgb=await sharp(Buffer.from(data.slice(prefix.length),'base64')).removeAlpha().raw().toBuffer();
    eq(rgb.length,width*height*3);return rgb;
  };
  const shown=await raw(a),removed=b?await raw(b):null,cell=meta.prop?1:4;
  const rect=meta.id.startsWith('seam')||meta.id.startsWith('board')?[220,0,520,530]:
    meta.id.startsWith('hide-0')?[338,90,284,336]:meta.prop?[418,212,124,116]:null;
  const crop=rect?await sharp(shown,{raw:{width,height,channels:3}})
    .extract({left:rect[0],top:rect[1],width:rect[2],height:rect[3]}).webp({lossless:true,effort:2}).toBuffer():null;
  return {...meta,rgb:sha(shown),empty:removed?sha(removed):null,stat:photo(shown,removed,cell),
    rect,crop:crop?.toString('base64')??null};
}
export async function capture(mode,tier,seed,file){
  assert(Object.hasOwn(ids,mode)&&['desktop','quest'].includes(tier)&&[0,5,22].includes(seed));
  eq(dirname(resolve(file)),work);eq(fs.realpathSync(dirname(file)),work);assert(!fs.existsSync(file));
  const who=fs.readFileSync('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+browserPane[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid);process.kill(+pid,0);
  space(4*1024*1024);
  const {game,tree}=ids[mode],{files,site,summary}=await compile(game,tree);
  const srv=await serve(files,'/'),failed=[],scripts=[],rows=[];
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      await page.addInitScript(observePage);
      page.on('requestfailed',q=>failed.push(q.url()));
      page.on('response',r=>{if(r.url()===srv.url+site.asset)scripts.push(r);});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),srv.origin,'/',q.method());
        if(!why)return r.continue();
        failed.push([q.url(),why]);return r.abort();
      });
      await page.routeWebSocket('**/*',s=>{failed.push('socket');return s.close();});
      return page;
    }};
    const query={mode:'live',tier,seed,sound:0};
    const {page,info,errors}=await openGame(ctx,srv.url,query,{width,height});
    eq([scripts.length,info.seed,info.tier,info.commit,info.mode],[1,seed,tier,game.slice(0,7),'live']);
    assert(info.gl.card.includes('SwiftShader'));
    eq(sha(await scripts[0].body()),summary.js);
    eq(await page.evaluate(title),[true,'statue',true,0]);
    await page.keyboard.press('Enter');
    await page.waitForFunction(()=>window.__game.night()?.phase==='night');
    await page.evaluate(install,{width,height,hz,seed});
    const scenario=await act(page,seed,async item=>{
      const row=await sample(item);rows.push(row);
      const {strong,mean,scene,weak}=row.stat;
      console.log(tier,seed,row.id,row.state.steps,row.state.t,row.state.torch,weak,strong,mean,scene,row.rgb.slice(0,12));
    });
    const version=browser.version();
    await browser.close();browser=null;
    eq([errors,failed],[[],[]]);eq(rows.length,seed===0?6:seed===5?10:16);
    const requests=srv.requests.map(r=>{
      eq([r.method,r.status,r.rejected,r.hash],['GET',200,null,files.get(r.key).hash]);return r.key;
    }).sort();
    const rec={mode,tier,seed,query,view,version,card:info.gl.card,summary,requests,errors,failed,scenario,rows};
    const bytes=gzipSync(JSON.stringify(rec),{level:6});space(bytes.length);
    fs.writeFileSync(file,bytes,{flag:'wx',flush:true});
    console.log('Saved',mode,tier,seed,rows.length,requests.length,bytes.length,sha(bytes),hash(rec));
    return rec;
  }finally{await browser?.close();await srv.close();site.clean();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,tier,seed,file,...extra]=process.argv.slice(2);
  eq(extra,[]);await capture(mode,tier,+seed,file);process.exit(0);
}
