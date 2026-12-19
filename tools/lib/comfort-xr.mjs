// Lead 946. Y/B at the title, settings, then actual controller inputs.
// node tools/lib/comfort-xr.mjs GAME OUT right|left [320|640] [--align-title]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {XR} from '../../src/xr/numbers.js';
import {BODY_HZ as hz} from '../../src/core/time.js';
import {pose} from './xr-edge-pair.mjs';
import {sha} from './locker-night.mjs';
import {occupy,runVisits} from './comfort-page.mjs';

const [dir,out,id,side='640',mode,...rest]=process.argv.slice(2);
assert(dir&&out&&['left','right'].includes(id)&&!rest.length&&['320','640'].includes(side));
assert(!mode||mode==='--align-title');
const rules=JSON.parse(read('config/rules.json'));
const iwer=read('node_modules/iwer/build/iwer.min.js');
assert.equal(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
const init={content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'};
const query={mode:'live',tier:'quest',seed:pose.seed,sound:0};
const size={width:2*Number(side),height:Number(side)};
// Same control as lead 923. Let the title finish loading, then keep its
// timestamp fixed until the first headset request. Do not alter gameplay.
function lockTitle(){
  const raf=window.requestAnimationFrame;
  let fixed=null;
  const wrapped=fn=>raf.call(window,ms=>{
    if(fixed===null&&window.__game?.screen()?.starts.click)fixed=ms;
    fn(fixed??ms);
  });
  window.requestAnimationFrame=wrapped;
  window.__unlockTitle=()=>{
    if(fixed===null||window.requestAnimationFrame!==wrapped)throw Error('uncontrolled title');
    window.requestAnimationFrame=raf;
    delete window.__unlockTitle;
    return window.__game.clock().steps;
  };
}
if(mode)init.content+='\n;('+lockTitle.toString()+')();';

async function play({which,id,hz,eye,wait,settle,pose}){
  const X=window.__gameXR,G=window.__game,H=window.__headset;
  const check=(test,why)=>{if(!test)throw Error(why);};
  const S=X.numbers.settings,key=S.key,s=localStorage;
  const before=s.getItem(key),flat=X.state().settings;
  check(flat.reads===0&&!flat.open&&s.length===(which==='save'?0:1),'unexpected flat state');
  check(!G.screen().settings?.open,'desktop list');
  const left=id==='left',height=left?1.18:eye;
  const other=left?'right':'left',L=H.controllers.left,R=H.controllers.right;
  const feed=[],photos=[],marks=[],inks=[];
  let board=null;
  // Observe actual text calls, their ink boxes and canvas. Do not replace
  // either drawing or storage, nor use settings.report() to draw a picture.
  const original=CanvasRenderingContext2D.prototype.fillText;
  CanvasRenderingContext2D.prototype.fillText=function(text,x,y,...a){
    const result=original.call(this,text,x,y,...a);
    if(text==='Settings'&&this.textBaseline==='middle'&&this.canvas.width===1024){
      board=this.canvas;inks.push([]);
    }
    if(this.canvas===board){
      const m=this.measureText(text);
      inks.at(-1).push({text,x,y,font:this.font,box:[x-m.actualBoundingBoxLeft,y-m.actualBoundingBoxAscent,
        x+m.actualBoundingBoxRight,y+m.actualBoundingBoxDescent]});
    }
    return result;
  };
  H.position.set(0,height,0);H.quaternion.set(0,0,0,1);
  for(const [k,c] of [['left',L],['right',R]]){
    c.position.set(k==='left'?-.24:.24,height-.29,-.35);
    c.quaternion.set(0,0,0,1);
  }
  X.hold(true,1);check(await X.enter(),'enter');
  const axis=(pad,x,y)=>pad.updateAxes('thumbstick',x,y);
  const down=(side,button,value)=>H.controllers[side].setButtonValueImmediate(button,value);
  async function advance(n=0){
    check(n>=0&&n<=hz,'step count');X.hold(true,n||1);
    const t=await X.after(n);
    check(t.presenting&&t.source==='VR sticks and hands'&&t.views===2&&t.wish.hands===2,'XR presentation');
    const pad=p=>{const g=p.inputSource.gamepad;return [[...g.axes].slice(2),g.buttons.map(b=>+b.pressed)];};
    feed.push({n,left:pad(L),right:pad(R),phase:t.phase,step:t.counts.steps,body:t.game.steps,
      picture:t.counts.pictures,open:t.settings.open,sel:t.settings.sel,edge:t.veil.edge,cut:t.veil.dark,
      pressed:t.wish.use,torch:t.game.torch,tablet:t.game.tablet});
    return t;
  }
  async function button(side,key,amount=0,letGo=0){
    down(side,key,1);await advance(amount);
    down(side,key,0);return advance(letGo);
  }
  async function flick(x,y){
    axis(L,x,y);await advance();axis(L,0,0);return advance();
  }
  async function at(name){
    let a=X.state().settings;
    const index=a.rows.findIndex(r=>r.key===name);
    check(a.open&&index>=0,'row not available '+name);
    while(a.sel!==index){
      const step=Math.sign(index-a.sel);
      const b=(await flick(0,step)).settings;
      check(b.sel===a.sel+step,'no change of row '+name);a=b;
    }
    check(a.row.key===name,'row '+name);
  }
  async function image(tag,t){
    const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
    check(f.state.counts.pictures===p.state.counts.pictures&&f.state.phase===t.phase&&
      f.state.game.steps===t.game.steps&&f.state.counts.steps===t.counts.steps&&
      f.state.veil.edge===t.veil.edge&&f.state.settings.refused===t.settings.refused,'picture '+tag);
    photos.push({tag,url:f.url,eyes:p.eyes,picture:f.state.counts.pictures});
  }
  async function mark(tag,t,pic=false){
    const q=t.settings;
    const v={tag,phase:t.phase,steps:t.game.steps,index:feed.length-1,game:t.game,body:t.body,
      rig:t.rig,torch:t.torch,tablet:t.tablet,head:t.head,now:q.now,read:q.reads,write:q.writes,
      refused:q.refused,stored:s.getItem(key),veil:t.veil,counts:t.counts,glove:t.hands.left,
      drawn:t.hands.tabletShown,attached:t.hands.tabletOnHand,seat:q.seat,help:G.screen().help};
    if(q.open){
      check(board&&inks.length,'missing canvas');
      Object.assign(v,{ink:inks.at(-1),dims:[board.width,board.height],rows:q.rows,
        notes:q.notes,selected:q.row.key,where:q.at,shown:q.shown});
      if(q.save!==undefined)Object.assign(v,{flag:q.flag,save:q.save,kept:q.kept,unsaved:q.unsaved,unread:q.unread});
      if(pic)photos.push({tag:which+'-canvas',url:board.toDataURL('image/png')});
    }
    marks.push(v);
    if(pic)await image(which+'-'+tag,t);
    console.info('Comfort xr',tag,t.phase,q.reads,q.writes,q.refused,q.now.edge,
      t.game.steps,t.game.x,t.game.z,t.body.eye,t.body.turned,t.veil.edge,q.open?q.notes.at(-1):'');
  }
  await advance();
  const title=await advance(wait);
  await mark('title',title);
  check(title.phase==='title'&&title.settings.reads===1,'title');
  const menu=()=>X.state().settings.light==='right'?button('left','y-button'):button('right','b-button');
  const open=await menu();check(open.settings.open,'cannot open');
  await mark('open',open);
  let quota=null;
  if(which==='save'){
    if(left){
      await button('right','trigger'); // snap
      await at('snap');await flick(1,0);
      await at('smooth');await flick(1,0);
    }
    await at('edge');await button('left','trigger');
    await at('buzz');await flick(1,0);
    if(left){
      await at('light');await button('right','trigger');
      await at('seat');await flick(1,0);
    }
  }
  await at('edge');
  if(which==='full')quota=window.__fillSpace(key);
  if(which==='full'||which==='retry')await button(other,'trigger');
  const boardState=await advance(settle);
  await mark('board',boardState,true);
  check(boardState.phase==='title'&&boardState.settings.open&&boardState.settings.light===id,'lost title');
  if(quota){
    check(s.getItem(quota.fill).length===quota.yes,'filler');
    s.removeItem(quota.fill);
  }
  const closed=await menu();
  check(closed.phase==='title'&&!closed.settings.open,'did not close');
  await mark('closed',closed);
  if(which==='full'||which==='return'||which==='last'){
    // A separate push starts the game. Stick roles never swap with hands.
    await advance(1);
    const start=await button(id,'trigger',0,settle);
    check(start.phase==='night'&&start.game.torch&&start.veil.dark===0,'start');
    await mark('start',start);
    axis(L,0,-1);const walk=await advance(12);await mark('walk',walk,left);
    axis(L,0,0);await advance(settle);
    axis(R,1,0);await mark('turn',await advance(12));
    await mark('held',await advance(12));
    axis(R,0,0);await advance(settle);
    axis(R,-1,0);await mark('back',await advance(left?1:24));
    axis(R,0,0);await advance(settle);
    await mark('off',await button(id,'trigger',1,1));
    await mark('on',await button(id,'trigger',1,1));
    await mark('lower',await button('right','thumbstick',1,hz/2));
    await mark('rise',await button('right','thumbstick',1,hz/2));
    const tab=left?'a-button':'x-button';
    await mark('tablet',await button(other,tab,1,hz/2),which==='last');
    await mark('down',await button(other,tab,1,hz/2));
    // Isolated visibility fixture AFTER all player steps. Not travel:
    // place the observer and the Statue stand-in as in lead 923, turn
    // only with the stick, then omit the mesh and put it back under hold.
    if(!left&&which!=='last'){
      check(X.place(pose.x,pose.z,0)&&G.stand(0,pose.x,pose.z-pose.distance,pose.x,pose.z),'fixture');
      const face=await advance(settle);await mark('front',face,true);
      axis(R,-1,0);
      let edge;
      for(let i=0;i<pose.step;i+=4)edge=await advance(4);
      await mark('rim',edge,true);
      const omit=X.leaveOut(0,true);check(omit>0,'no mesh');
      try{await image(which+'-empty',edge);}finally{check(X.leaveOut(0,false)===omit,'restore');}
      await image(which+'-restore',edge);
    }
  }
  const final=s.getItem(key);
  check(s.length===1,'extra key');
  return {before,height,flatReads:flat.reads,quota,marks,feed,photos,final,key};
}

async function run(page,which,store){
  await page.evaluate('window.__fillSpace=('+occupy.toString()+');void 0');
  if(mode)await page.waitForFunction(()=>window.__game.screen().starts.click);
  const titleSteps=await page.evaluate(use=>use?window.__unlockTitle():window.__game.clock().steps,!!mode);
  if(mode)assert.equal(titleSteps,0);
  const log=await page.evaluate(play,{which,id,hz,eye:rules.hand.eye,wait:XR.words.startAfter*hz,
    settle:Math.ceil(XR.dark.cut*hz)+2,pose});
  for(const p of log.photos){
    const prefix='data:image/png;base64,';assert(p.url.startsWith(prefix));
    await store(p.tag,Buffer.from(p.url.slice(prefix.length),'base64'),p.eyes);delete p.url;
  }
  return {...log,iwer:sha(iwer),titleMode:mode?'aligned':'live',titleSteps};
}
await runVisits({dir,out,id,init,query,size,run});
process.exit(0);
