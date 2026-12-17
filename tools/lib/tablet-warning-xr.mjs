// R416 negative control for the headset. In these builds the shut-spot
// prompt is NOT suppressed in VR (R426). An unchanged fault isn't a pass for R426.
// node tools/lib/tablet-warning-xr.mjs BUILT_ROOT FRESH_TAG
import assert from 'node:assert/strict';
import {fixture} from './tablet-warning-fixture.mjs';

const [root,tag]=process.argv.slice(2);
const {report:r,load,open,read,json,save,photo,close}=await fixture(root,tag,'xr');
const {installHand}=await load('tools/xrfixdo.mjs'),{BODY_HZ:hz}=await load('src/core/time.js');
const h=json('data/map.json').hides.find(x=>x.code==='H21');
const head=json('config/measure.json').probe.eye;
const dx=h.x-h.ex,dz=h.y-h.ey,d=Math.hypot(dx,dz);
const centre=[h.ex+.51*dx,1.05,h.ey+.51*dz],pose=[h.ex-.4*dx/d,h.ey-.4*dz/d,Math.atan2(-dx,-dz)*180/Math.PI,0];
Object.assign(r,{head,pose,centre,hz,iwer:json('node_modules/iwer/package.json').version,tier:'quest',
  code:h.code,line:h.name+': '+h.blocked,index:json('data/nav.json').hides.findIndex(q=>q.code===h.code),
  rows:[],shots:{}});

// Capture matrices from the stereo frame and the actual slab mesh. Return
// the runtime's unmodified pose. Do not get dimensions from a single-eye crop.
function observeEyes(){
  const d=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});
  d.installRuntime({forceInstall:true});window.__headset=d;
  const q=window.__noticeQA={scenes:[]};
  const t=window.__THREE_DEVTOOLS__=new EventTarget();
  t.addEventListener('observe',e=>{if(e.detail?.isScene)q.scenes.push(e.detail);});
  const get=XRFrame.prototype.getViewerPose;
  XRFrame.prototype.getViewerPose=function(space){
    const p=get.call(this,space);
    if(p)q.views=p.views.map(v=>({side:v.eye,proj:Array.from(v.projectionMatrix),at:Array.from(v.transform.matrix)}));
    return p;
  };
}
function stereo(ctx){
  return {browser:{newPage:async opts=>{
    const p=await ctx.browser.newPage(opts);
    await p.addInitScript({content:read('node_modules/iwer/build/iwer.min.js').toString()+'\n;('+observeEyes.toString()+')();'});
    return p;
  }}};
}

async function exercise({pose,centre,hz,head}){
  const g=window.__game,X=window.__gameXR,H=window.__headset,q=window.__noticeQA,fx=window.__fx;
  const C=H.controllers.left,R=H.controllers.right;
  const copy=x=>JSON.parse(JSON.stringify(x));
  X.hold(true,15);
  H.position.set(0,head,0);H.quaternion.set(0,0,0,1);
  for(const [c,side] of [[C,-1],[R,1]]){
    c.position.set(.24*side,head-.42,-.24);c.quaternion.set(0,0,0,1);
  }
  g.onSounds((list,events,session)=>{q.session=session;});
  const initial=await X.after(Math.ceil(hz*X.numbers.words.startAfter)+15);
  if(!initial.presenting||initial.phase!=='title')throw Error('not the title');
  R.setButtonValueImmediate('trigger',1);await X.after(1);
  R.setButtonValueImmediate('trigger',0);await X.after(1);
  X.hold(true,1);
  if(!g.night().hides.shut.includes('H21')||!await fx.stand(...pose))throw Error('rail unavailable');
  fx.light(...centre);await fx.hand('grip',...centre);
  const history=[];
  const take=async (id,n=1,shot=false)=>{
    // Request the stereo buffer and the step in the same task. This makes
    // a shot one draw, not a second controller sample after the measured draw.
    X.hold(true,n);
    const image=shot?X.picture('image/png'):null;
    const st=await X.after(n),photo=image?await image:null;
    const s=photo?.state??st,b=q.session.body.state,sc=g.screen();
    if(!s.presenting||s.views!==2||s.phase!=='night'||sc.black||st.game.steps!==b.steps||s.game.steps!==b.steps||
       s.counts.pictures!==st.counts.pictures||history.length&&b.steps!==history.at(-1).row.step+n)
      throw Error('bad picture '+id);
    const row={id,step:b.steps,phase:b.phase,focus:s.game.focus,holding:b.holding,hidden:b.hidden,
      hand:s.hands.left,pose:s.rig,torch:s.game.torch,table:b.tablet,drawn:s.hands.tabletShown,
      text:b.said,until:b.saidUntil,prompt:sc.prompt,said:sc.said,lines:s.words.promptLines,
      board:X.promptIn(),eyes:s.tablet.eyes,onHand:s.hands.tabletOnHand,words:sc.tabletWords,
      at:s.hands.tabletAt,tabletKey:C.inputSource.gamepad.buttons[4].pressed,switched:s.wish.tablet,use:s.wish.use};
    if(shot&&row.drawn){
      const groups=q.scenes.flatMap(scene=>scene.getObjectByName('xr tablet holder')?.children??[]).filter(t=>t.name==='tablet');
      if(groups.length!==1)throw Error('unmatched holder '+groups.length);
      const tablet=groups[0],slab=tablet.children[0],rig=tablet.parent.parent;
      row.raw={views:q.views,model:rig.matrixWorld.clone().invert().multiply(slab.matrixWorld).toArray(),
        size:[slab.geometry.parameters.width,slab.geometry.parameters.height]};
    }
    history.push({row:copy(row),url:photo?.url});
    return row;
  };
  await take('before',2);
  C.setButtonValueImmediate('trigger',1);await take('press');
  C.setButtonValueImmediate('trigger',0);await take('refusal',1,true);
  C.setButtonValueImmediate('x-button',1);await take('lift');
  C.setButtonValueImmediate('x-button',0);
  let prev=null,still=0;
  // Trace the rise every four steps. Check that the holder has stopped
  // moving for two consecutive intervals before taking the settled pair.
  for(let i=4;i<=48&&still<2;i+=4){
    const {at}=await take('rise-'+i,4);
    still=prev&&Math.hypot(...at.map((v,j)=>v-prev[j]))<1e-5?still+1:0;prev=at;
  }
  if(still!==2)throw Error('tablet still moving');
  await take('held',1,true);
  // Same place and grip. A second head angle to distinguish a
  // position-dependent collision from a missing prompt or a missing tablet.
  const pitch=-27*Math.PI/360;H.quaternion.set(Math.sin(pitch),0,0,Math.cos(pitch));
  await take('looking-down',3,true);
  H.quaternion.set(0,0,0,1);await take('return',3);
  C.setButtonValueImmediate('x-button',1);await take('lower');
  C.setButtonValueImmediate('x-button',0);await take('down',20,true);
  return history;
}
let done=false;
try{
  const page=await open({tier:r.tier,xrlight:'right'},{width:1280,height:640},stereo);
  await installHand(page,head);
  await page.click('#enter-vr');
  await page.waitForFunction(()=>window.__gameXR.state().presenting,null,{timeout:120000});
  for(const {row,url} of await page.evaluate(exercise,{pose,centre,hz,head})){
    r.rows.push(row);
    if(url){
      assert(url.startsWith('data:image/png;base64,'));
      r.shots[row.id]={...photo(row.id,Buffer.from(url.split(',')[1],'base64'),1280,640),step:row.step};
      console.log(row.id,row.step,row.lines,row.drawn,row.board);
    }
  }
  save();done=true;
}finally{await close(done);}
console.log('RECORDED',r.rows.length,'VR observations,',Object.keys(r.shots).length,'stereo pictures');
