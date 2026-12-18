// R435: flat compiled game, real keyboard, unchanged body and cameras.
// node tools/lib/tablet-fit-live.mjs BUILT_ROOT UNIQUE_TAG quest|desktop [full|paired]
// This records the control too. It does not require the control to fit.
// Compare and verify the saved pixels independently with tablet-fit-check.mjs.
import a from 'node:assert/strict';
import {fixture} from './tablet-warning-fixture.mjs';
import {framesCtx,framesOf} from '../play-lib.mjs';
import {oracle} from './tablet-rows-oracle.mjs';

const [where,tag,tier,mode='full']=process.argv.slice(2);
a(['full','paired'].includes(mode)&&['quest','desktop'].includes(tier));
const {report:r,load,json,open,save,photo,close}=await fixture(where,tag,'jobs');
const {BODY_HZ:hz}=await load('src/core/time.js'),rules=json('config/rules.json');
const expected=oracle(json('data/map.json'));
const rail=[31.8,35.85,32.4,35.85];
// Same accelerator as the R429 checks. H21 is shut by the seed, not by a test.
const settings=[...rules.wakes.map((_,i)=>['wakes.'+i,1e6]),['jobs.first',2],['jobs.tail',rules.night-8],['jobs.jitter',0]];
const sizes=[[375,667],[390,844],[375,812],[320,568],[667,375],[1280,720],[375,667]];
Object.assign(r,{test:'tablet-fit',mode,tier,hz,settings,rail,sizes,rows:[],keys:[],shots:{}});

function install(settings){
  const f=window.__frames,g=window.__game;
  f.inc=0;g.holdAt(0);
  const list=f.scenes.flatMap(s=>s.children.filter(m=>m.isCamera))
    .flatMap(c=>c.children.filter(t=>t.name==='tablet'));
  if(list.length!==1)throw Error('tablet count '+list.length);
  const group=list[0],camera=group.parent,face=g.screen().tabletFace;
  const parts=Object.fromEntries(Object.entries(face).map(([k,t])=>{
    const set=group.children.filter(m=>m.visible&&m.geometry?.parameters?.width===t.size[0]&&
      m.geometry.parameters.height===t.size[1]&&m.position.x===t.at[0]&&m.position.y===t.at[1]);
    if(set.length!==1)throw Error('component '+k);
    return [k,set[0]];
  }));
  const {slab,strip}=parts;
  const boxes=[...document.querySelectorAll('#screens > div')].filter(e=>e.style.position==='absolute'&&
    e.style.background.includes('0.62')&&e.style.textAlign==='center'&&!e.style.fontSize);
  const timed=boxes.find(e=>e.style.color),ordinary=boxes.find(e=>!e.style.color);
  if(!timed||!ordinary||boxes.length!==2)throw Error('notice elements');
  const box=e=>{if(!e.getClientRects().length)return null;const b=e.getBoundingClientRect();return [b.left,b.top,b.right,b.bottom];};
  const t=window.__fitProbe={keys:[],first:[],count:0};
  t.shape=()=>Object.fromEntries(Object.entries(parts).map(([k,m])=>{
    const {width,height,depth}=m.geometry.parameters;
    return [k,{dimensions:[width,height,depth??0],local:m.matrix.toArray()}];
  }));
  g.onSounds((_list,_events,session)=>{t.body=session.body.state;});
  for(const type of ['keydown','keyup'])addEventListener(type,e=>t.keys.push([e.code,type,e.isTrusted,e.repeat,t.body?.steps??0]),true);
  const project=(mesh,x,y,z=0)=>{
    const p=mesh.position.clone().set(x,y,z).applyMatrix4(mesh.matrixWorld).project(camera);
    if(!Number.isFinite(p.x+p.y+p.z)||p.z<=-1||p.z>=1)throw Error('invalid depth');
    return [(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2,p.z];
  };
  const corners=m=>{
    const {width:w,height:h,depth:d}=m.geometry.parameters;
    return (d?[-d/2,d/2]:[0]).flatMap(z=>[[-1,1],[1,1],[1,-1],[-1,-1]].map(([x,y])=>project(m,x*w/2,y*h/2,z)));
  };
  // Do not ask three.js to recompose any matrix here. Keep the first actual
  // draw per size, even if a subsequent draw at the same body step repairs it.
  const old=slab.onAfterRender;
  slab.onAfterRender=function(renderer,scene,cam,...tail){
    old.call(this,renderer,scene,cam,...tail);
    if(cam!==camera||group.parent!==camera)return;
    const row={view:[innerWidth,innerHeight],canvas:[renderer.domElement.width,renderer.domElement.height],
      aspect:camera.aspect,step:t.body?.steps,scale:group.scale.toArray(),slab:corners(slab),notice:box(timed),
      frame:f.pictures,draw:++t.count};
    if(!t.last||row.view.some((v,i)=>v!==t.last.view[i]))t.first.push(row);
    t.last=row;
  };
  t.read=(id,ink)=>{
    const s=g.screen(),n=g.night(),b=t.body,view=[innerWidth,innerHeight];
    if(!b||s.phase!=='night'||s.black||n.creatures.some(c=>c.awake)||s.said!==timed.textContent||
       s.prompt!==ordinary.textContent||group.visible!==s.tablet||group.parent!==camera)throw Error('wrong state '+id);
    const row={id,view,step:b.steps,rule:n.step,clock:n.clock,at:[b.x,b.z],pose:[b.yaw,b.pitch],faults:n.faults,
      cam:n.player.cam+1,on:b.tablet,drawn:group.visible,said:s.said,prompt:s.prompt,notice:box(timed),ordinary:box(ordinary),
      until:b.saidUntil,words:s.tabletWords,face:s.tabletFace,projection:camera.projectionMatrix.toArray(),
      local:group.matrix.toArray(),scale:group.scale.toArray(),tilt:group.rotation.x,first:t.first.length-1};
    if(!row.drawn)return row;
    const meshes=Object.fromEntries(Object.entries(parts).map(([k,m])=>[k,corners(m)]));
    if(t.last?.step!==row.step||JSON.stringify(t.last.slab)!==JSON.stringify(meshes.slab))throw Error('not the rendered slab '+id);
    if(!Object.values(parts).every(m=>m.visible))throw Error('missing face '+id);
    const tiles=s.tabletTiles.map(tile=>{
      const {at:[x,y],size:[w,h],number}=tile;
      const centre=project(group,x,y);
      const actual=project(parts.tiles,((number-.5)/s.tabletTiles.length-.5)*face.tiles.size[0],0);
      if(Math.hypot(...centre.map((c,i)=>c-actual[i]))>1e-6)throw Error('tile mismatch');
      return {...tile,centre,corners:[[-1,1],[1,1],[1,-1],[-1,-1]].map(([i,j])=>project(group,x+i*w/2,y+j*h/2))};
    });
    Object.assign(row,{meshes,tiles,canvas:t.last.canvas,aspect:t.last.aspect});
    if(ink)row.ink=strip.material.map.image.toDataURL('image/png');
    return row;
  };
  return [g.screen().title,settings.every(([k,v])=>g.set(k,v)),devicePixelRatio];
}

let done=false;
try{
  a.equal(hz,60);a.equal(rules.jobs.count,3);
  const page=await open({tier},{width:sizes[0][0],height:sizes[0][1]},framesCtx),keys=page.keyboard;
  const G=(fn,x)=>page.evaluate(fn,x),F=framesOf({G});
  await F.wait(2);a.deepEqual(await G(install,settings),[true,true,1]);
  await keys.press('Enter');
  a.deepEqual(await G(p=>{const g=window.__game,n=g.night();return [n.phase,n.seed,n.hides.shut.includes('H21'),g.put(...p)];},rail),
    ['night',1,true,true]);
  await F.go(1,1/hz);await F.wait(1);
  await G(()=>window.__game.holdAt());
  const base=10*hz;
  let step=0;
  async function to(k){
    a(k>step);
    while(step<k){
      const delta=Math.min(hz-1,k-step);
      await F.go(1,(delta+(step?0:.5))/hz);step+=delta;
    }
    a.equal(await G(()=>window.__fitProbe.body.steps),step,'body step '+step);
  }
  async function take(id,shot=false){
    const get=ink=>G(([id,ink])=>window.__fitProbe.read(id,ink),[id,ink]);
    const z=await get(shot);a.equal(z.step,step);
    if(z.on){
      a.equal(z.words.lines.length,4);a.deepEqual(z.words,expected(z));
      a.deepEqual(z.tiles.filter(p=>p.shown).map(p=>p.number),[z.cam]);
    }
    if(shot){
      a(z.ink?.startsWith('data:image/png;base64,'));
      const strip=photo(id+'-strip',Buffer.from(z.ink.split(',')[1],'base64'),1024,128);delete z.ink;
      const picture=photo(id,await page.screenshot({type:'png',timeout:60000}),...z.view);
      a.deepEqual(await get(false),z,'changed while taking '+id);r.shots[id]={picture,strip};
    }
    r.rows.push(z);
    const x=z.meshes?.slab.map(p=>p[0]);
    console.log(id,step,z.view.join('x'),z.cam,z.scale[0],x?[Math.min(...x),Math.max(...x)]:null,z.said||z.prompt);
    save();return z;
  }
  await to(base+3);await take('approach');
  await keys.down('KeyE');await to(base+4);await keys.up('KeyE');await to(base+10);await take('reason');
  await keys.press('Tab');
  for(const k of [11,12,14,18,24,33,55]){await to(base+k);await take('rise-'+k,mode==='full'&&k===14);}
  await to(base+95);
  for(const [i,[width,height]] of sizes.entries()){
    if(i){await page.setViewportSize({width,height});await F.wait(2);}
    const z=await take('size-'+i,mode==='full'||[0,1,3,5].includes(i));
    a.deepEqual(z.view,[width,height]);a.equal(z.first,i);
  }
  for(const [k,cam] of [2,3,4,5,6,7,8,9,1].entries()){
    await keys.press('Digit'+cam);await to(base+98+3*k);
    const z=await take('cam-'+cam,mode==='full'&&[4,9,1].includes(cam));a.equal(z.cam,cam);
  }
  await keys.press('Tab');
  for(const k of [123,126,130,137,138,139,153,154]){
    await to(base+k);await take('lower-'+k);
  }
  await keys.press('Digit9');await to(base+199);await to(base+240);
  await take('reopen',mode==='full');
  const rec=await G(()=>{const {keys,first,shape}=window.__fitProbe;return {keys,first,shape:shape()};});
  Object.assign(r,rec,{base});save();done=true;
}finally{await close(done);}
console.log('RECORDED',r.rev,r.rows.length,'states;',Object.keys(r.shots).length,'pictures. Compare controls before judging.');
