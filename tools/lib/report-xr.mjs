// Lead 945. A Quest 3 in IWER, with the same office start and path,
// using a trigger (not the desktop start shortcut) at both titles.
// node tools/lib/report-xr.mjs GAME OUT [--cut]
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {XR} from '../../src/xr/numbers.js';
import {gl} from './xr-edge-pair.mjs';
import {home} from './xr-door-route.mjs';
import {visit} from './report-page.mjs';
import {hz,per,seed,route,keySteps,rules} from './report-route.mjs';
import {sha} from './locker-night.mjs';

const eq=assert.deepEqual,[dir,out,mode,...rest]=process.argv.slice(2);
assert(dir&&out&&!rest.length&&(!mode||mode==='--cut'));
const interval=mode==='--cut';
const query={mode:'live',tier:'quest',seed,sound:0,xrlight:'right'};
const eye=640,size={width:eye*2,height:eye};
const iwer=read('node_modules/iwer/build/iwer.min.js');
eq(JSON.parse(read('node_modules/iwer/package.json')).version,'2.9.2');
const init={content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'};
const wait=XR.words.startAfter*hz;
eq(wait,60);

async function play({p,hz,per,wait,keySteps,home,tall,interval}){
  const X=window.__gameXR,H=window.__headset,G=window.__game;
  const L=H.controllers.left,R=H.controllers.right;
  const check=(yes,why)=>{if(!yes)throw Error(why);};
  const marks=[],feed=[],rows=[],changes=[],views=[],boards=[];
  // Capture the final wrapped lines as they go onto the board's actual
  // canvas. The page text alone cannot tell us if the board lost a line.
  const original=CanvasRenderingContext2D.prototype.fillText;
  CanvasRenderingContext2D.prototype.fillText=function(text,x,y,...a){
    const r=original.call(this,text,x,y,...a),{width,height}=this.canvas;
    if(width===1024&&height===576&&this.textAlign==='center'&&this.textBaseline==='top'){
      const m=this.measureText(text);
      if(text===G.screen().name)boards.push([]);
      if(boards.length)boards.at(-1).push({text,font:this.font,x,y,
        ink:[x-m.actualBoundingBoxLeft,y-m.actualBoundingBoxAscent,x+m.actualBoundingBoxRight,y+m.actualBoundingBoxDescent]});
    }
    return r;
  };
  G.onScreen(phase=>changes.push(phase));
  G.onSounds((sounds,told,s)=>{
    check(!s.brain&&G.speed()===1&&s.cfg.night===720,'speed');
    if(s.seed===p.seed)rows.push(window.__reportBeat(sounds,told,s));
  });
  function turn(q,yaw,pitch=0){
    const a=yaw/2,b=pitch/2;
    q.set(Math.cos(a)*Math.sin(b),Math.sin(a)*Math.cos(b),-Math.sin(a)*Math.sin(b),Math.cos(a)*Math.cos(b));
  }
  H.position.set(0,tall,0);turn(H.quaternion,0);
  for(const [k,c] of [['left',L],['right',R]]){
    c.position.set(...home[k]);turn(c.quaternion,0);
  }
  const trigger=down=>R.setButtonValueImmediate('trigger',Number(down));
  const stick=(x,y)=>L.updateAxes('thumbstick',x,y);
  const input=()=>({axes:[...L.inputSource.gamepad.axes].slice(2,4),
    down:R.inputSource.gamepad.buttons[0].pressed});
  X.hold(true,1);check(await X.enter(),'no XR session');
  async function advance(count){
    let s;
    do{
      const n=Math.min(count,hz);
      X.hold(true,n||1);s=await X.after(n);
      check(s.presenting&&s.source==='VR sticks and hands'&&s.views===2&&s.wish.hands===2&&
        s.settings.light==='right','presentation '+[s.presenting,s.source,s.views,s.wish.hands,s.settings.light]);
      feed.push({n,...input(),phase:s.phase,steps:s.counts.steps,body:s.game.steps,pic:s.counts.pictures,
        pace:s.wish.pace,x:s.game.x,z:s.game.z,torch:s.game.torch});
      count-=n;
    }while(count>0);
    return s;
  }
  async function sample(tag,count,save=false){
    const s=await advance(count),n=G.night(),v=G.screen();
    const mark={tag,...input(),phase:s.phase,counts:s.counts,body:s.game,head:s.head,rig:s.rig,
      veil:s.veil,words:s.words,beam:s.intent?.beam,clock:n.clock,t:n.t,seed:n.seed,player:n.player,
      result:n.result,history:structuredClone(G.nights()),cut:s.catch,
      page:{name:v.name,night:v.night,title:v.title,last:v.last,help:v.help,start:v.start,black:v.black,
        tablet:v.tablet,prompt:v.prompt,said:v.said,closing:v.closing}};
    marks.push(mark);
    console.info('Report xr',tag,s.phase,s.counts.titleSteps,s.game.steps,n.t,n.clock,n.player?.x,n.player?.z,
      mark.down,v.last);
    if(save&&(!interval||['black','after','lastDark'].includes(tag))){
      const [f,r]=await Promise.all([X.picture('image/png'),X.probe()]);
      check(f.state.counts.pictures===r.state.counts.pictures&&f.state.counts.steps===s.counts.steps&&
        f.state.phase===s.phase&&f.state.game.steps===s.game.steps&&JSON.stringify(f.state.words)===JSON.stringify(s.words)&&
        G.screen().last===mark.page.last,'shutter '+tag);
      views.push({tag,url:f.url,gl:r.eyes,unlike:r.unlike,pic:r.state.counts.pictures,steps:r.state.counts.steps});
    }
    return mark;
  }
  const first=await sample('first',0);
  check(first.phase==='title'&&first.counts.titleSteps===0,'early start');
  trigger(true);await sample('early',1);
  await sample('ready',wait-1,true);await sample('held',1);
  trigger(false);await sample('up',0);
  trigger(true);const start=await sample('start',0);
  check(start.phase==='night'&&start.body.steps===0&&start.seed===p.seed,'start');
  // Aim and walk with the head over the body, independent of the hand.
  const rig=start.rig.yaw*Math.PI/180;
  trigger(false);turn(H.quaternion,Math.PI/2-rig);
  for(const m of p.moves){
    stick(...(m.code==='KeyD'?[1,0]:[0,-1]));
    await advance(m.to-m.from);
  }
  stick(0,0);
  const a=await sample('arrive',0);
  check(Math.hypot(a.body.x-13.9,a.body.z-33.9)<.001,'walk '+[a.body.x,a.body.z]);
  const face=Math.atan2(a.body.x-8.55,a.body.z-34.55)-rig;
  turn(H.quaternion,face,.08);
  // Lamp 20 cm right of the head: turn a little further toward the plinth.
  turn(R.quaternion,face+.04,.13);
  const lit=await sample('lit',p.off-p.arrive,true);
  check(lit.phase==='night'&&lit.body.torch&&lit.body.steps===p.off,'light');
  trigger(true);
  await sample('approach',p.stop-p.off-per,true);
  const hit=await sample('hit',per);
  check(hit.phase==='caught'&&hit.result?.caughtBy==='statue','hit '+JSON.stringify(hit.beam));
  await sample('face',53,true);
  // Historical tag "black" is the boundary, not the first dark eye.
  // The game cuts strictly AFTER turn + face. Held XR has no fraction.
  await sample('black',keySteps.cut-53,true);
  if(interval)await sample('after',1,true);
  await sample('lastDark',keySteps.return-keySteps.cut-1-Number(interval),interval);
  await sample('back',1);
  if(interval)return {p,feed,marks,boards,views,rows,changes};
  await sample('guard',wait);
  // Hold through the cut, the entire guard interval, and five seconds
  // back on the title. Release, then start the second night by hand.
  await sample('report',hz*5-wait,true);
  trigger(false);await sample('release',1);
  trigger(true);await sample('fresh',0);
  trigger(false);await sample('next',hz/2,true);
  return {p,feed,marks,boards,views,rows,changes};
}

async function run(page,store){
  const args={p:route('edge'),hz,per,wait,keySteps,home,tall:rules.hand.eye,interval};
  const log=await page.evaluate(play,args);
  for(const v of log.views){
    const prefix='data:image/png;base64,';assert(v.url.startsWith(prefix));
    const rgb=await store(v.tag,Buffer.from(v.url.slice(prefix.length),'base64'));delete v.url;
    eq([0,1].map(e=>gl(rgb,eye,e)),v.gl);
    console.log('Report xr pixels',v.tag,v.gl.map(u=>u.mean),v.unlike);
  }
  return {iwer:sha(iwer),wait,...log};
}
await visit({dir,out,key:interval?'cut':'xr',query,size,init,run});
process.exit(0);
