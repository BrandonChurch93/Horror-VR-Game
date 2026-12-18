// R435/R426. One live page, keyboard -> immersive session -> keyboard.
// node tools/lib/tablet-fit-swap.mjs BUILT_ROOT UNIQUE_TAG
// Narrow flat window, not a headset resolution or an optical test. Keep
// the first *draw* on both transfers; a later state read can recompose the
// tablet, so nothing in the recorder updates a matrix or changes a pose.
import a from 'node:assert/strict';
import {fixture} from './tablet-warning-fixture.mjs';
import {framesCtx,framesOf} from '../play-lib.mjs';
const [where,tag]=process.argv.slice(2);
const {open,read,load,json,report:r,save,photo,close}=await fixture(where,tag,'xr');
const {BODY_HZ:hz}=await load('src/core/time.js');
const head=json('config/measure.json').probe.eye;
const rail=[31.8,35.85,32.4,35.85],size=[390,844];
Object.assign(r,{test:'tablet-fit-swap',tier:'quest',head,hz,rail,size,states:[],pictures:{},
  iwer:json('node_modules/iwer/package.json').version});

function stereo(ctx){
  const {browser}=framesCtx(ctx);
  return {browser:{newPage:async opts=>{
    const p=await browser.newPage(opts);
    await p.addInitScript({content:read('node_modules/iwer/build/iwer.min.js').toString()+
      '\n;window.__headset=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});window.__headset.installRuntime({forceInstall:true});'});
    return p;
  }}};
}
function observe(head){
  const g=window.__game,f=window.__frames,h=window.__headset;
  f.inc=0;g.holdAt(0);
  h.position.set(0,head,0);h.quaternion.set(0,0,0,1);
  for(const [side,x] of [['left',-.18],['right',.22]]){
    const c=h.controllers[side];c.position.set(x,head-.38,-.42);c.quaternion.set(0,0,0,1);
  }
  const groups=f.scenes.flatMap(o=>o.children.filter(c=>c.isCamera)).flatMap(c=>c.children.filter(x=>x.name==='tablet'));
  if(groups.length!==1)throw Error('non-unique tablet');
  const group=groups[0],home=group.parent,slab=group.children[0];
  const t=window.__swap={serial:0,changes:[],hands:[],keys:[]};
  g.onSounds((_a,_b,s)=>{t.body=s.body.state;});
  for(const type of ['keydown','keyup'])addEventListener(type,e=>t.keys.push([e.code,type,e.isTrusted,e.repeat,t.body?.steps??0]),true);
  const after=slab.onAfterRender;
  slab.onAfterRender=function(renderer,scene,cam,...rest){
    after.call(this,renderer,scene,cam,...rest);
    const xr=renderer.xr.isPresenting,eyes=xr?renderer.xr.getCamera().cameras:[home];
    const eye=eyes.indexOf(cam);if(eye<0)return;
    const parent=group.parent===home?'home':group.parent.name,phase=xr?'stereo':'flat';
    const {width,height,depth}=slab.geometry.parameters;
    const points=[-1,1].flatMap(x=>[-1,1].flatMap(y=>[-1,1].map(z=>{
      const p=slab.position.clone().set(x*width/2,y*height/2,z*depth/2).applyMatrix4(slab.matrixWorld)
        .applyMatrix4(cam.matrixWorldInverse).applyMatrix4(cam.projectionMatrix);
      return p.toArray();
    })));
    const draw={serial:++t.serial,step:t.body?.steps,parent,phase,eye,eyes:eyes.length,points,
      scale:group.scale.toArray(),matrix:group.matrix.toArray(),tilt:group.rotation.x,
      lens:cam.projectionMatrix.toArray(),plane:[renderer.domElement.width,renderer.domElement.height]};
    if(t.last?.phase!==phase||t.last?.parent!==parent)t.changes.push(draw);
    t.last=draw;
    if(xr){t.hands.push(draw);if(t.hands.length>2)t.hands.shift();}
  };
  t.sample=(id,st=null)=>{
    const s=g.screen(),b=t.body;
    return {id,step:b.steps,on:b.tablet,drawn:group.visible,cam:b.cam+1,words:s.tabletWords,phase:s.phase,
      timer:b.saidUntil,text:b.said,prompt:s.prompt,said:s.said,parent:group.parent===home?'home':group.parent.name,
      scale:group.scale.toArray(),draw:group.visible?t.last:null,views:st?.views??0,eyes:st?t.hands:[],
      onHand:st?.hands.tabletOnHand??false,lines:st?.words.promptLines??null,
      switched:st?.wish.tablet??null,controller:h.controllers.left.inputSource.gamepad.buttons[4].pressed};
  };
  return g.screen().title;
}
let ok=false;
try{
  const page=await open({tier:r.tier,xrlight:'right'},{width:size[0],height:size[1]},stereo);
  const G=(fn,p)=>page.evaluate(fn,p),F=framesOf({G});
  await F.wait(2);a(await G(observe,head));await page.keyboard.press('Enter');
  a.deepEqual(await G(p=>{const g=window.__game;return [g.night().seed,g.night().hides.shut.includes('H21'),g.put(...p)];},rail),[1,true,true]);
  await F.go(1,1/hz);await F.wait(1);await G(()=>window.__game.holdAt());
  const flat=async id=>{
    await F.wait(2);
    const get=()=>G(id=>window.__swap.sample(id),id),v=await get();
    r.states.push(v);save();
    const png=await page.screenshot({type:'png',timeout:60000});
    const next=await get();
    a.equal(next.step,v.step);a.deepEqual(next.scale,v.scale);a.deepEqual(next.draw?.points,v.draw?.points);
    r.pictures[id]=photo(id,png,...size);save();
    console.log(id,v.step,v.draw?.parent,v.draw?.scale,v.cam,v.said);
  };
  await F.go(1,3.5/hz);await page.keyboard.down('KeyE');await F.go(1,1/hz);await page.keyboard.up('KeyE');
  await F.go(1,6/hz);await page.keyboard.press('Digit4');await F.go(2,42/hz);
  await G(()=>window.__game.holdAt(0));await flat('before');
  a.equal(r.states[0].step,94);a.equal(r.states[0].cam,4);
  const frames=await G(async ()=>{
    const t=window.__swap,H=window.__headset,X=window.__gameXR,C=H.controllers.left;
    X.hold(true,1);
    if(!await X.enter())throw Error('XR not entered');
    const out=[];
    const take=async (id,n,pressed,photo=false)=>{
      if(pressed!==null)C.setButtonValueImmediate('x-button',pressed);
      const last=X.hold(true,n||1);
      const [s,p]=await Promise.all([X.after(n),photo?X.picture('image/png'):null]);
      if(!s.presenting||s.views!==2||s.step!==last.step+n||s.counts.pictures!==last.counts.pictures+1||
         s.game.steps!==t.body.steps||p&&p.state.counts.pictures!==s.counts.pictures)throw Error('wrong step '+id);
      out.push({state:JSON.parse(JSON.stringify(t.sample(id,s))),url:p?.url});X.hold(true,1);
    };
    await take('enter',0,null,true);
    await take('change-source',2,0);
    await take('switch',1,1);await take('release',1,0);
    await take('held',30,null,true);
    await take('late',55,null,true);
    if(!await X.leave())throw Error('XR not left');
    return out;
  });
  for(const {state:v,url} of frames){
    r.states.push(v);
    if(url){
      a(url.startsWith('data:image/png;base64,'));
      const png=Buffer.from(url.split(',')[1],'base64');
      r.pictures[v.id]=photo(v.id,png,png.readUInt32BE(16),png.readUInt32BE(20));
    }
    console.log(v.id,v.step,v.on,v.draw?.parent,v.draw?.scale,v.cam,v.lines);
  }
  save();await flat('back');
  Object.assign(r,await G(()=>{const {changes,keys}=window.__swap;return {changes,keys};}));save();
  a.deepEqual(r.changes.map(z=>z.phase).filter((p,i,z)=>i===0||p!==z[i-1]),['flat','stereo','flat']);
  a.equal(r.changes.at(-1).step,r.states.at(-2).step);a.equal(r.states.at(-1).step,r.changes.at(-1).step);
  ok=true;
}finally{await close(ok);}
console.log('RECORDED',r.rev,r.states.length,'states,',r.changes.length,'changes of parent or view');
