// R416: actual key events against a compiled flat browser, not a synthetic input source.
// node tools/lib/tablet-warning-live.mjs ROOT TAG walk|jobs|hide quest|desktop [photos|trace|samples]
// samples: the game still runs every body step, but only the named checkpoints are drawn and read.
// Compare the trace with a separate run on the preceding game; no pass by command exit alone.
import assert from 'node:assert/strict';
import {fixture} from './tablet-warning-fixture.mjs';
import {framesCtx,framesOf} from '../play-lib.mjs';

const [root,tag,kind,tier,mode='trace']=process.argv.slice(2);
assert(['walk','jobs','hide'].includes(kind)&&['quest','desktop'].includes(tier)&&['trace','photos','samples'].includes(mode));
const {open,report:r,json,load,photo,save,close}=await fixture(root,tag,kind);
const {BODY_HZ:hz}=await load('src/core/time.js');
const rules=json('config/rules.json');
const rail=[31.8,35.85,32.4,35.85],stall=[36.5,37.35,36.5,39.1];
const sizes=[[1280,720],[667,375],[390,844],[375,812],[1280,720]];
const settings=kind==='jobs'?[...rules.wakes.map((_,i)=>['wakes.'+i,1e6]),['jobs.first',2],['jobs.tail',rules.night-3],['jobs.jitter',0]]:[];
Object.assign(r,{tier,hz,mode,rail,stall:kind==='hide'?stall:null,settings,rows:[],resizes:[],shots:{},keys:[]});

// Observe actual elements and the model's *rendered world matrices*. Do not call
// tablet.top(), feed back a guessed lift curve, or treat the logical switch as visibility.
// The black slab has depth; every other drawn part of the tablet is a plane.
function install(settings){
  const g=window.__game,f=window.__frames;
  f.inc=0;g.holdAt(0);
  const q=window.__noticeQA={keys:[],sounds:[],session:null};
  g.onSounds((list,_events,session)=>{
    q.session=session;
    q.sounds.push(...list.filter(e=>e.what==='in hiding').map(e=>e.spot));
  });
  const monitors=f.scenes.flatMap(scene=>scene.children.filter(o=>o.isCamera))
    .flatMap(cam=>cam.children.filter(o=>o.name==='tablet'));
  if(monitors.length!==1)throw Error('tablet count '+monitors.length);
  const group=monitors[0],camera=group.parent;
  const elements=[...document.querySelectorAll('#screens > div')].filter(e=>
    e.style.position==='absolute'&&e.style.background.includes('0.62')&&e.style.textAlign==='center'&&!e.style.fontSize);
  if(elements.length!==2)throw Error('word boxes '+elements.length);
  const timed=elements.find(e=>e.style.color),ordinary=elements.find(e=>!e.style.color);
  for(const type of ['keydown','keyup'])addEventListener(type,e=>q.keys.push([e.code,type,e.isTrusted,e.repeat,q.session?.body.state.steps??0]),true);
  const partNames=Object.keys(g.screen().tabletFace);
  const parts=partNames.map(k=>{
    const t=g.screen().tabletFace[k];
    const matches=group.children.filter(o=>o.geometry?.parameters?.width===t.size[0]&&o.geometry.parameters.height===t.size[1]
      &&o.position.x===t.at[0]&&o.position.y===t.at[1]&&o.visible);
    if(matches.length!==1)throw Error('part '+k+': '+matches.length);
    return [k,matches[0]];
  });
  const rect=e=>{
    if(e.getClientRects().length===0)return null;
    const a=e.getBoundingClientRect();return [a.left,a.top,a.right,a.bottom];
  };
  const project=m=>{
    const geo=m.geometry.parameters,points=[];
    for(const x of [-1,1])for(const y of [-1,1])for(const z of geo.depth?[-1,1]:[0]){
      const p=m.position.clone().set(x*geo.width/2,y*geo.height/2,z*(geo.depth??0)/2).applyMatrix4(m.matrixWorld).project(camera);
      if(!Number.isFinite(p.x+p.y+p.z)||p.z<=-1||p.z>=1)throw Error('bad projection');
      points.push([(1+p.x)*innerWidth/2,(1-p.y)*innerHeight/2]);
    }
    const x=points.map(a=>a[0]),y=points.map(a=>a[1]);
    return [Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)];
  };
  q.observe=()=>{
    const s=g.screen(),n=g.night(),b=q.session.body.state,css=getComputedStyle(timed);
    if(s.phase!=='night'||s.black!==0||group.visible!==s.tablet||s.said!==timed.textContent||s.prompt!==ordinary.textContent)
      throw Error('view and readback disagree');
    if(Math.abs(camera.aspect-innerWidth/innerHeight)>1e-6)throw Error('stale camera');
    const row={step:b.steps,rule:n.step,at:[b.x,b.z],state:b.phase,focus:b.focus?.o?.code??null,hidden:s.hidden,
      text:b.said,until:b.saidUntil,on:b.tablet,drawn:group.visible,cam:b.cam+1,
      size:[innerWidth,innerHeight],prompt:s.prompt,said:s.said,box:rect(timed),other:rect(ordinary),
      style:[css.fontSize,css.lineHeight,css.color,css.opacity],words:s.tabletWords,
      faces:group.visible?Object.fromEntries(parts.map(([k,m])=>[k,project(m)])):null};
    if(!!row.box!==!!row.said||!!row.other!==!!row.prompt)throw Error('bad word visibility');
    return row;
  };
  return [g.screen().title,settings.every(([k,v])=>g.set(k,v))];
}
let done=false;
try{
  const page=await open({tier},{width:1280,height:720},framesCtx),keys=page.keyboard;
  const G=(f,a)=>page.evaluate(f,a),F=framesOf({G});
  await F.wait(2);
  assert.deepEqual(await G(install,settings),[true,true]);
  await keys.press('Enter');
  assert.deepEqual(await G(rail=>{
    const g=window.__game,n=g.night();return [n.phase,n.seed,n.hides.shut.includes('H21'),n.hides.shut.includes('H23'),g.put(...rail)];
  },rail),['night',1,true,false,true]);
  await F.go(1,1/hz);await F.wait(2);
  await G(()=>window.__game.holdAt());
  // Align midway between steps. Only the two-job test moves the ordinary
  // schedule forward. H21 is shut by this seed, not by a test override.
  r.base=kind==='jobs'?162:0;
  if(r.base){
    let elapsed=0;
    while(elapsed<r.base){
      const advance=Math.min(hz-1,r.base-elapsed);
      await F.go(1,(advance+(elapsed?0:.5))/hz);elapsed+=advance;
    }
    const state=await G(()=>[window.__noticeQA.session.body.state.steps,window.__game.night().faults.filter(f=>f.fixedAt<0).length]);
    assert.deepEqual(state,[r.base,2]);
  }
  // In the short control runs, also draw at transitions inside a longer move.
  // A jump must fit inside one Clock.feed; no direct changes to game time or body.
  const extra=kind==='hide'?[1,41,69,90,153]:kind==='jobs'?[1,11,84,105,153]:
    [1,11,12,13,22,45,60,100,105,115,120,122,137];
  async function to(target){
    const start=r.rows.length?r.rows.at(-1).step-r.base:0;
    const wanted=mode==='samples'?[...extra.filter(t=>t>start&&t<target),target]:
      Array.from({length:target-start},(_,i)=>start+i+1);
    assert(wanted.every((v,i)=>v>(i?wanted[i-1]:start)&&v-(i?wanted[i-1]:start)<hz));
    const rows=await G(([base,start,wanted,hz])=>new Promise((resolve,reject)=>{
      const f=window.__frames,q=window.__noticeQA,rows=[];
      function tick(){
        try{
          const v=q.observe(),expected=base+wanted[rows.length];
          if(v.step!==expected)throw Error('unexpected step '+v.step+' wanted '+expected);
          rows.push(v);
          if(wanted.length===rows.length){f.inc=0;resolve(rows);return;}
          f.inc=(wanted[rows.length]-wanted[rows.length-1])/hz;requestAnimationFrame(tick);
        }catch(e){f.inc=0;reject(e);}
      }
      f.inc=(wanted[0]-start+(base||start?0:.5))/hz;requestAnimationFrame(tick);
    }),[r.base,start,wanted,hz]);
    assert.deepEqual(rows.map(v=>v.step-r.base),wanted);r.rows.push(...rows);
    const last=rows.at(-1);
    console.log(kind,target,last.state,last.cam,last.said||last.prompt,last.box?.slice(1,4),last.faces?.slab[1]);
    save();
  }
  async function snap(id,idx=null){
    if(mode==='trace')return;
    // Keep a bounded set of full, native drawings in the short runs.
    // The page clock is already held in the callback that supplied this observation.
    if(mode==='samples'&&kind==='walk'&&!['raised','short','portrait','court','dock','expired'].includes(id))return;
    if(mode==='photos')await F.wait(2);
    const png=await page.screenshot({type:'png',timeout:60000}),row=idx===null?r.rows.at(-1):r.resizes[idx];
    assert.deepEqual(await G(()=>window.__noticeQA.observe()),row,'state changed while capturing '+id);
    r.shots[id]={...photo(id,png,...row.size),step:row.step,resize:idx};save();
  }
  await to(3);await keys.down('KeyE');await to(4);await keys.up('KeyE');
  if(kind==='hide'){
    await to(6);assert(await G(x=>window.__game.put(...x),stall));await to(12);
    await keys.down('KeyE');await to(13);await keys.up('KeyE');await to(40);
    await keys.press('Tab');await to(44);await to(112);await snap('hidden');await to(154);
  }else{
    await to(10);
    if(kind==='walk')await snap('reason');
    await keys.press('Tab');await to(14);if(kind==='walk')await snap('rising');
    await to(44);await snap('raised');
    if(kind==='walk'){
      for(const [i,[width,height]] of sizes.entries()){
        await page.setViewportSize({width,height});await F.wait(mode==='samples'?2:3);
        const row=await G(()=>window.__noticeQA.observe());
        assert.deepEqual(row.size,[width,height]);r.resizes.push(row);
        if(i===1||i===2)await snap(i===1?'short':'portrait',i);
      }
      await keys.press('Digit4');await keys.down('KeyS');await to(84);await keys.up('KeyS');
      await snap('court');await to(99);await keys.press('Tab');await to(101);
      await to(119);await snap('lowered');
      await keys.press('Digit9');await to(153);await snap('dock');await to(154);await snap('expired');
      await keys.press('Tab');await to(175);
    }else{
      await to(83);await keys.press('Tab');await to(104);
      await keys.press('Tab');await to(154);
    }
  }
  const last=await G(()=>({keys:window.__noticeQA.keys,sounds:window.__noticeQA.sounds}));
  Object.assign(r,last);assert(r.keys.every(a=>a[2]&&!a[3]));
  done=true;
}finally{await close(done);}
console.log('RECORDED',kind,r.rows.length,mode==='samples'?'sampled steps and':'consecutive body steps and',r.resizes.length,'size checks');
