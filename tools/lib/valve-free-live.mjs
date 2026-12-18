// R402 and R410. One attempt in a new local page. Use the compiled game,
// not the still renderer or the test that puts two hands on a yellow hoop.
// node tools/lib/valve-free-live.mjs BUILT_GAME FRESH_TAG left|right [control|stationary]
// Hand is the physical hand doing the repair, NOT the light. The optional
// control is the older two-grip substitute, never an automatic fallback.
import assert from 'node:assert/strict';
import {fixture} from './tablet-warning-fixture.mjs';
import {pack} from './valve-sight-live.mjs';

const [root,tag,hand,mode,...extra]=process.argv.slice(2),stationary=mode==='stationary',control=mode==='control'||stationary;
assert(['left','right'].includes(hand)&&!extra.length&&(mode==null||control)&&(!stationary||hand==='left'));
const light=hand==='left'?'right':'left';
const {open,close,report:r,read,json,load,save}=await fixture(root,tag,'xr');
const {installHand}=await load('tools/xrfixdo.mjs');
const {BODY_HZ:hz,BODY_PER_RULE:per,RULES_DT:quarter}=await load('src/core/time.js');
const map=json('data/map.json'),job=map.jobs.find(j=>j.code==='J4');
const rules=json('config/rules.json'),eye=rules.hand.eye;
const entry=json('data/props.json').valve_wheel;
const {XR}=await load('src/xr/numbers.js'),spec=XR.fix.jobs.J4;
assert.equal(!entry,control);
const {x,y,z}=control?{x:job.wx,y:spec.height,z:job.wy+spec.off}:entry.place.find(p=>p.code===job.code);
const part=control?{grip:[spec.r,0,0],from:spec.turn,to:0}:
  json('data/rooms.json').storage.own_things.find(p=>p.code===job.code).move[0];
const radius=Math.hypot(...part.grip),degrees=part.from-part.to,hub=[x,y,z];
assert.deepEqual([hub,radius,degrees,hz,per,quarter,job.secs,job.loud],
  [[16.4,1.25,.39],control?.16:.146,120,60,15,.25,6,true]);
if(!control){
  assert.deepEqual([part.body,part.axis],['valve_wheel','z']);
  assert.equal(entry.sha256,'bce811a02becd9ae8612e33976d5894f2e24478fe3555b77691f25c3485b9908');
}
const pitch=Math.atan2(y-eye,Math.hypot(x-job.x,z-job.y))*180/Math.PI;
assert(x===job.x&&job.y>z&&Math.hypot(job.wx-job.x,job.wy-job.y)<=rules.hand.use);
const trial={hand,light,hub,radius,eye,hz,per,quarter,degrees,stand:[job.x,job.y,0,pitch],
  ...(control?{control}:{}),...(stationary?{stationary}:{}),
  size:[1280,640],tier:'quest',first:2,wakes:rules.wakes.map(()=>rules.night+1)};
Object.assign(r,{test:stationary?'two grips at rest':control?'two-grip control':'free wheel',trial,asset:entry?.sha256??null,rows:[],shots:{},events:[],
  iwer:json('node_modules/iwer/package.json').version});

function install(){
  const H=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});
  H.installRuntime({forceInstall:true});window.__headset=H;
  const q=window.__valve={scenes:new Set(),events:[],ink:[],calls:[]};
  const dev=window.__THREE_DEVTOOLS__=new EventTarget();
  dev.addEventListener('observe',e=>{if(e.detail?.isScene)q.scenes.add(e.detail);});
}
function stereo({browser}){
  return {browser:{newPage:async opts=>{
    const p=await browser.newPage(opts);
    await p.addInitScript({content:read('node_modules/iwer/build/iwer.min.js').toString()+'\n;('+install.toString()+')();'});
    return p;
  }}};
}

async function run({hand,light,hub,radius,eye,hz,per,degrees,stand,first,wakes,control=false,stationary=false}){
  const X=window.__gameXR,H=window.__headset,g=window.__game,F=window.__fx,q=window.__valve;
  const C=H.controllers[hand],B=H.controllers[light],code='J4',name='valve_wheel@J4';
  const check=(b,k)=>{if(!b)throw Error(k);};
  const set=(c,k,v)=>c.setButtonValueImmediate(k,Number(v));
  const squeeze=v=>set(C,'squeeze',v);
  const tablet=v=>set(C,hand==='left'?'x-button':'a-button',v);
  const lightButton=v=>set(B,'trigger',v);
  const find=key=>{
    const list=[...q.scenes].map(s=>s.getObjectByName(key)).filter(Boolean);
    check(list.length===1,'expected one '+key+', got '+list.length);return list[0];
  };
  // This changes other alarm times too: the second falls midway between
  // the new first and the last. No pursuit or balance claims for this page.
  X.hold(true,per);X.rules.wakes=wakes;
  Object.assign(X.rules.jobs,{first,jitter:0});
  H.position.set(0,eye,0);H.quaternion.set(0,0,0,1);
  for(const side of ['left','right']){
    const k=H.controllers[side];k.position.set(side==='left'?-.24:.24,eye-.42,-.24);
    k.quaternion.set(0,0,0,1);
  }
  const held=p=>p.left??p.parts[0].left??p.parts[0];
  g.onSounds((sounds,told,s)=>{
    q.session=s;
    const j=s.night.jobs.find(f=>f.code===code);if(!j)return;
    const fixed=told.some(e=>e.type==='fixed'&&e.job===code);
    const sound=sounds.filter(o=>o.job===code&&['fixing','fault fixed'].includes(o.what));
    // This hook runs after the rule, before this step's hand read. It
    // distinguishes a release at completion from one that lost the repair.
    const before=held(F.piece(code));
    q.events.push({beforeStep:s.body.state.steps,at:s.night.t,work:j.prog,fixedAt:j.fixedAt,
      sound:sound.map(o=>[o.what,o.loud??null]),fixed,held:before.held,takes:before.takes,lets:before.lets,
      active:s.body.state.focus?.o.code??null,squeeze:C.inputSource.gamepad.buttons[1].pressed});
  });
  const title=await X.after(Math.ceil(hz*X.numbers.words.startAfter)+per);
  check(title.presenting&&title.phase==='title'&&title.views===2,'title');
  const board=find('xr words prompt');
  let body;
  if(control){
    const hoops=[];
    find('fix by hand (headset only)').traverse(o=>{
      if(o.geometry?.type==='TorusGeometry'&&o.geometry.parameters.radius===radius)hoops.push(o);
    });
    check(hoops.length===1,'substitute hoop count '+hoops.length);
    body=hoops[0].parent;
    check(body.children[0]===hoops[0],'unexpected substitute');
  }else{
    body=find(name);
    check(body.children.length===1&&body.children[0].geometry.index.count===780,'wheel geometry');
  }
  const canvas=board.material.map.image.getContext('2d'),clear=canvas.clearRect,write=canvas.fillText;
  canvas.clearRect=function(...a){q.ink=[];return clear.apply(this,a);};
  canvas.fillText=function(...a){q.ink.push(a[0]);return write.apply(this,a);};
  // Ignore shadow maps and the CCTV feed. Record the object's actual render
  // callback for each eye, not just membership in the scene.
  for(const [key,obj] of [['wheel',body.children[0]],['board',board]]){
    const after=obj.onAfterRender;
    obj.onAfterRender=function(renderer,s,camera){
      if(q.watching&&renderer.xr.enabled){
        const i=renderer.xr.getCamera().cameras.indexOf(camera);
        if(i>=0){
          q.calls.push([key,i]);
          // Normalised bounds in this actual eye, using the world transform
          // of the submitted mesh. A bounding box is NOT a visibility mask.
          if(key==='wheel'){
            const m=camera.projectionMatrix.clone().multiply(camera.matrixWorldInverse).multiply(obj.matrixWorld);
            const v=obj.position.clone(),pos=obj.geometry.getAttribute('position');
            let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity,inside=0;
            for(let k=0;k<pos.count;k++){
              v.fromBufferAttribute(pos,k).applyMatrix4(m);
              const x=(1+v.x)/2,y=(1-v.y)/2;
              x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
              if(x>=0&&x<=1&&y>=0&&y<=1&&Math.abs(v.z)<=1)inside++;
            }
            q.bounds[i]={inside,total:pos.count,x0,x1,y0,y1};
          }
        }
      }
      return after.apply(this,arguments);
    };
  }
  lightButton(1);await X.after(1);lightButton(0);const start=await X.after(1);
  check(start.phase==='night'&&start.settings.light===light&&start.game.torch,'assignment');
  const slab=find('xr tablet holder').getObjectByName('tablet');
  check(slab,'no tablet after the title');
  X.hold(true,hz);await X.after(first*hz);
  check(F.fault(code)?.fixedAt<0&&g.night().faults.length===1,'first alarm '+JSON.stringify(g.night().faults));
  X.hold(true,1);check(await F.stand(...stand),'cannot stand');
  F.light(...hub);
  const p=F.piece(code);
  check(p.real===!control&&p.drawn===control&&p.parts.length===1&&p.parts[0].kind==='wheel','wheel owner');
  check(Math.abs(p.r-radius)<1e-6&&Math.hypot(...p.centre.map((v,i)=>v-hub[i]))<1e-6,'geometry');
  const base=hand==='left'?-90:90,point=(a,more=0)=>F.rim(p,p,base+a,more);
  let wanted=null,sweep=null;
  const position=(a,more=0)=>{wanted=point(a,more);sweep=a;F.put('grip',...wanted);};
  const move=async(a,more=0)=>{
    X.hold(true,1);wanted=point(a,more);sweep=a;await F.hand('grip',...wanted);
  };
  const samples=[];
  const flush=async()=>{
    const steps=g.night().step;
    await window.__saveValve({samples:samples.splice(0),events:q.events.splice(0)});
    check(g.night().step===steps,'game ran while saving');
  };
  async function take(id,n=1,photo=false){
    check(n>0&&n<=hz&&Number.isInteger(n),'step size');
    const prev=X.hold(true,n);
    q.watching=true;q.calls=[];q.bounds=[];
    const [s,img]=await Promise.all([X.after(n),photo?X.picture('image/png'):null]);
    q.watching=false;
    const b=q.session.body.state,night=g.night(),sc=g.screen(),piece=F.piece(code,s),w=held(piece);
    const gs=g.things().grips.filter(v=>v.code===code),f=F.fault(code);
    check(s.presenting&&s.views===2&&s.phase==='night'&&!sc.black&&s.step-prev.step===n&&
      s.game.steps-prev.game.steps===n&&s.game.steps===b.steps&&s.settings.light===light&&
      (img==null||img.state.step===s.step&&img.state.counts.pictures===s.counts.pictures),'stale frame '+id);
    check((control?gs.length===0:gs.length===1&&gs[0].body===name)&&piece.real===!control&&
      piece.drawn===control,'duplicate or wrong wheel '+id);
    const row={id,n,step:s.game.steps,frame:s.counts.pictures,rule:night.step,t:night.t,
      room:night.player.room,focus:b.focus?.o.code??null,work:f.worked,fixedAt:f.fixedAt,
      position:[b.x,b.z],awake:night.creatures.filter(x=>x.awake).length,faults:night.faults.length,
      raw:b.prompt,screen:sc.prompt,lines:s.words.promptLines,ink:board.visible?[...q.ink]:[],
      board:X.promptIn(),tablet:b.tablet,slab:slab.visible,words:sc.tabletWords,tiles:sc.tabletTiles?.length,
      torch:s.game.torch,beam:s.intent?.beam,grab:s.wish.grab,trigger:s.wish.use,use:!!s.intent?.use,
      press:[C,B].map(c=>[0,1].map(i=>c.inputSource.gamepad.buttons[i].pressed)),
      head:s.head,rig:s.rig,hand:s.fix.hand?.grip,lamp:s.fix.right?.grip,curls:s.hands.curls,
      sweep,wanted,held:w.held,takes:w.takes,lets:w.lets,grasp:w,grip:gs[0],mesh:body.rotation.z*180/Math.PI,
      angle:piece.angle,broken:piece.broken,calls:q.calls,mirrored:s.settings.mirrored,
      visible:body.visible&&body.children[0].visible,bounds:q.bounds,tabletEyes:s.tablet.eyes};
    // Several values come from a mutable object that will move in the next frame.
    if(stationary){
      row.other=piece.right;
      row.controllers=[C,B].map(c=>[c.position.x,c.position.y,c.position.z,c.quaternion.x,c.quaternion.y,c.quaternion.z,c.quaternion.w]);
    }
    samples.push({row:JSON.parse(JSON.stringify(row)),url:img?.url});
    if(photo||samples.length>=12)await flush();
    return row;
  }
  await take('ready',2*per,true);
  await move(0);
  if(stationary){
    // Keep the holders at nine and three. From the first paired sample
    // onward, set the two physical squeeze switches and nothing else.
    X.hold(true,1);await F.hand('right',...point(180));
    await take('aligned',per-X.state().game.steps%per,true);
    for(let i=1;i<=12;i++){
      squeeze(1);set(B,'squeeze',1);
      await take('contact'+i,1,i===1);
      await take('tick'+i,per-1);
      await take('hold'+i,per,[1,6,11,12].includes(i));
      await take('settle'+i,per,i===6||i===12);
      squeeze(0);set(B,'squeeze',0);await take('released'+i,per,i===6);
      if(F.fault(code).fixedAt>=0)break;
    }
    await take('final',2*per,true);
    tablet(1);await take('relift');tablet(0);await take('checked',45,true);
    await flush();
    return {phase:g.screen().phase,seed:g.night().seed,alarms:q.session.night.jobTimes,
      story:q.session.story.filter(e=>e.job===code)};
  }
  set(C,'trigger',1);await take('trigger',2*per);set(C,'trigger',0);await take('open');
  await move(0,X.numbers.fix.rim+.03);squeeze(1);await take('outside',2*per);squeeze(0);await take('let');
  await move(0);X.hold(true,1);await F.hand('right',...point(180));
  set(B,'squeeze',1);await take('lamp',2*per);set(B,'squeeze',0);F.light(...hub);await take('clear',per);
  // First hold plus eleven regrips, never moving the working controller.
  // At every squeeze the body may read the hand again. Do not reset the
  // valve, pay the player, change the grip point or pause the repair clock.
  for(let k=0;k<12;k++){
    squeeze(1);await take('take'+k,5);
    if(!k){await take('steady',per);await take('still',per);await take('rest',per,true);}
    squeeze(0);await take('open'+k,5,k===11);
  }
  await take('stationary',2*per);
  tablet(1);await take('lift');tablet(0);await take('tablet',45,true);
  tablet(1);await take('lower');tablet(0);await take('clearance',25);
  // Two 60-degree arcs, rather than a teleport to the end or the driver's
  // legacy two-handed helper. Each retake starts at the actual old point.
  for(let half=0;half<2;half++){
    const label=half?'b':'a',target=(half+1)*3;
    squeeze(1);await take(label+'grip',1);
    for(let i=1;i<=12;i++){
      const a=degrees*(12*half+i)/24;position(a);
      // Look off the hub and back. Separately switch the light while the
      // same working hand stays squeezed. Do not turn it off by fiat.
      if(!half){
        if(i===2)F.aim(hub[0]+.65,hub[1]+.5,hub[2]);
        if(i===4)F.aim(...hub);
        if(i===6||i===9)lightButton(1);
        if(i===7||i===10)lightButton(0);
      }
      await take(label+i,12,half?i===6:i===3||i===7||i===11);
    }
    if(control)await take(label+'wait',per*3,true);
    else for(let k=0;k<30&&F.fault(code).worked<target;k++)await take(label+'wait'+k,3);
    const f=F.fault(code);
    if(f.worked!==(control?0:target)){await flush();throw Error('at '+label+' earned '+f.worked+' expected '+(control?0:target));}
    if(!half){
      squeeze(0);await take('release',1,true);await take('pause',hz,true);await take('paused',hz);
    }
  }
  await take('finish',3,true);squeeze(0);await take('finished',2*per,true);
  tablet(1);await take('relift');tablet(0);await take('checked',45,true);
  await flush();
  return {phase:g.screen().phase,seed:g.night().seed,alarms:q.session.night.jobTimes,
    story:q.session.story.filter(e=>e.job===code)};
}

let ok=false;
try{
  const page=await open({tier:r.trial.tier,xrlight:light},{width:trial.size[0],height:trial.size[1]},stereo);
  await installHand(page,eye,light==='left');
  await page.exposeFunction('__saveValve',async({samples,events})=>{
    r.events.push(...events);
    for(const {row,url} of samples){
      r.rows.push(row);
      if(url){
        assert(url.startsWith('data:image/png;base64,'));
        r.shots[row.id]=await pack(tag,row.id.replace(/\d/g,n=>'abcdefghij'[n]),Buffer.from(url.split(',')[1],'base64'),...trial.size);
      }
    }
    const x=samples.at(-1)?.row;
    console.log('J4',r.rows.length,x?.id,x?.step,x?.work,x?.held,x?.angle,x?.ink?.join(' '));save();
  });
  let fail;
  const error=new Promise((_,reject)=>{fail=reject;});
  page.once('pageerror',fail);page.once('crash',()=>fail(Error('renderer crashed')));
  page.on('console',m=>{if(m.type()==='error')fail(Error(m.text()));});
  await page.click('#enter-vr');await page.waitForFunction(()=>window.__gameXR.state().presenting,null,{timeout:120000});
  r.end=await Promise.race([page.evaluate(run,trial),error]);
  if(stationary){
    assert.equal(r.payload['props/valve_wheel.glb'],undefined);
    const paired=r.rows.slice(1);
    assert(paired.length>1);
    for(const s of paired)assert.deepEqual(s.controllers,paired[0].controllers);
    assert(r.events.some(e=>e.fixed)&&paired.at(-1).work===job.secs,'did not reproduce completion');
  }else if(control){
    assert.equal(r.payload['props/valve_wheel.glb'],undefined);
    assert(r.rows.every(s=>s.work===0&&s.fixedAt<0&&!s.use&&s.angle===0));
    assert(r.events.every(e=>!e.fixed&&!e.sound.length));
    assert(r.rows.find(s=>s.id==='a7').torch===false&&r.rows.find(s=>s.id==='b6').torch===true);
    assert([1,2].every((k,i)=>r.rows.find(s=>s.id===(i?'b':'a')+'wait').grasp.travel>59));
    assert(r.rows.find(s=>s.id==='finished').lines.join(' ').includes(job.fix));
  }else assert.equal(r.payload[entry.file],entry.sha256);
  ok=true;
}finally{await close(ok);}
