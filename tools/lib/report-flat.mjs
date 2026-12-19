// Lead 945. Compiled game: trusted keyboard, mouse and click input. The
// display clock is stepped so a screenshot cannot run through a transition.
// node tools/lib/report-flat.mjs GAME OUT early|edge|late
import assert from 'node:assert/strict';
import {visit} from './report-page.mjs';
import {hz,per,seed,route,keySteps,wide,small} from './report-route.mjs';
import {observePage} from './statue-light-frame.mjs';

const eq=assert.deepEqual;
const [dir,out,key]=process.argv.slice(2),p=route(key);
const query={mode:'live',tier:'desktop',seed,sound:0};
const main=key==='edge',click=p.button==='Click';

// No change to state or source. Observe the page itself, as distinct
// from the console's notion of which screen ought to be active.
function mount({hz,small,wide}){
  const d=window.__court,g=window.__game,R=d.renderers[0],view=R.domElement;
  const check=(ok,why)=>{if(!ok)throw Error(why);};
  check(d.renderers.length===1&&d.loops.length===1&&g.clock().pictures===0,'uncontrolled page');
  const events=[],rows=[],changes=[],draws=[];
  const title=document.querySelector('#screens').lastElementChild;
  let loss=0;
  view.addEventListener('webglcontextlost',()=>loss++);
  for(const type of ['keydown','keyup','mousemove','mousedown','mouseup','click']){
    addEventListener(type,e=>{
      const value=e.code??(e.type==='mousemove'?[e.movementX,e.movementY]:e.button);
      const {phase,night,starts}=g.screen();
      events.push({type,value,repeat:!!e.repeat,trusted:e.isTrusted,focus:document.hasFocus(),
        phase,night,...g.clock(),locked:document.pointerLockElement===view,over:title.contains(e.target),starts});
    },true);
  }
  g.onScreen(phase=>changes.push([phase,g.clock().steps,g.clock().pictures]));
  g.onSounds((sounds,told,s)=>{
    check(!s.brain&&g.speed()===1&&s.cfg.night===720,'test speed or rules');
    if(s.seed===5)rows.push(window.__reportBeat(sounds,told,s));
  });
  d.draw=({to,full})=>{
    const draw=(k,big)=>{
      const {width,height}=big?wide:small;
      if(width!==view.width||height!==view.height)g.setFormat({width,height});
      d.loops[0](k===0?1000:1000+1000*(k+.5)/hz);
      const c=g.clock(),v=g.screen();
      check(c.steps===k&&Math.abs(c.alpha-(k===0?0:.5))<1e-7,'display debt '+JSON.stringify(c));
      check(view.width===width&&view.height===height&&!R.xr.isPresenting&&!R.getContext().isContextLost(),'format');
      draws.push([k,c.pictures,width,v.phase,v.title,v.starts.key,v.black]);
    };
    const now=()=>g.clock().steps;
    check(to===0?now()===0:to>now(),'repeated step');
    while(to-now()>58)draw(now()+58,false);
    draw(to,full);
    if(full)check(view.toDataURL('image/png').length>22,'no WebGL readback');
  };
  const part=e=>{
    const {left,top,right,bottom}=e.getBoundingClientRect(),c=getComputedStyle(e);
    const rect=[left,top,right,bottom],range=document.createRange();
    range.selectNodeContents(e);
    const lines=[...range.getClientRects()].filter(b=>b.width&&b.height).map(b=>[b.left,b.top,b.right,b.bottom]);
    return {text:e.textContent,rect,lines,color:c.color,px:parseFloat(c.fontSize),
      visible:e.checkVisibility({opacityProperty:true,visibilityProperty:true}),
      front:document.elementFromPoint((left+right)/2,(top+bottom)/2)===e};
  };
  d.sample=()=>{
    const v=g.screen(),n=g.night();
    return {phase:v.phase,night:v.night,seed:n.seed,t:n.t,clock:n.clock,player:n.player,caught:n.caught,
      result:n.result,history:g.nights(),starts:v.starts,hidden:v.hidden,dot:v.dot,black:v.black,closing:v.closing,
      words:v.words,tablet:v.tablet,prompt:v.prompt,said:v.said,mouse:g.mouse(),page:g.clock(),title:v.title,
      last:v.last,start:v.start,help:v.help,name:v.name,view:[innerWidth,innerHeight,view.width,view.height],
      layout:v.title?{fit:title.dataset.fit,scroll:title.scrollTop,bg:getComputedStyle(title).backgroundColor,
        parts:[0,1,2,3,5].map(i=>part(title.children[i]))}:null};
  };
  d.done=()=>({events,changes,rows,draws,loss});
}

async function run(page,store){
  const marks=[],boardCrop={left:270,top:140,width:740,height:236};
  const check=async(name,shot=false)=>{
    const get=()=>page.evaluate(()=>window.__court.sample());
    const a=await get();
    marks.push({name,...a});
    if(shot){
      const png=await page.screenshot({type:'png',timeout:60000});
      eq(await get(),a,'shutter crossed state: '+name);
      const rgb=await store(name,png,shot==='crop'?boardCrop:null);
      if(name==='black')assert(rgb.every(x=>x===0));
    }
    console.log('Report',key,name,a.page.steps,a.phase,a.night,a.t,a.clock,a.starts.key,
      a.player?.x,a.player?.z,a.player?.flashlight,a.last);
    return a;
  };
  const draw=(to,full=true)=>page.evaluate(a=>window.__court.draw(a),{to,full});
  const screen=(name,k,shot=false,large=true)=>draw(k,large).then(()=>check(name,shot));
  const {mouse:m,keyboard:k}=page;
  // CDP mouse coordinates are absolute even under pointer lock. After a
  // previous move, movementX/Y start there, not back at screen centre.
  let px=wide.width/2,py=wide.height/2;
  const move=([x,y])=>m.move(px+=x,py+=y);
  const down=()=>click?m.down():k.down(p.button),up=()=>click?m.up():k.up(p.button);
  const fresh=()=>click?m.click(wide.width/2,wide.height/2):k.press(p.button);
  const waitLock=()=>page.waitForFunction(()=>window.__game.mouse().locked,null,{timeout:10000});
  await move([0,0]);await page.evaluate(mount,{hz,wide,small});
  const one=await screen('first',0,main);
  eq(one.starts,{click:true,key:false});
  if(!click){
    await down();
    const arm=await screen('ready',0);
    eq(arm.starts,{click:true,key:true});
    await down();await check('repeated');await up();await check('released');
  }
  await fresh();await waitLock();
  eq((await check('start')).phase,'night');
  await move(p.first);
  for(const {code,to} of p.moves){
    await k.down(code);await draw(to,false);await k.up(code);
  }
  await move(p.aim);
  const aim=await screen('aim',p.arrive+2,false,false);
  const turns=await page.evaluate(()=>window.__court.done().events.filter(e=>e.type==='mousemove'&&e.locked));
  console.log('Report turns',turns.map(e=>[e.steps,e.value]));
  eq(turns.map(e=>[e.steps,e.value]),[[0,p.first],[p.arrive,p.aim]]);
  eq([aim.player.room,aim.player.x,aim.player.z],['sculpture',13.899,33.903]);
  await screen('lit',p.off,main,main);
  await k.press('KeyF');
  await screen('approach',p.stop-per,main,main);
  const hit=await screen('hit',p.stop,false,false);
  eq([hit.phase,hit.result?.caughtBy],['caught','statue']);
  await page.waitForFunction(()=>!window.__game.mouse().locked);
  await screen('face',p.stop+53,main,main);
  await screen('black',p.stop+keySteps.cut,true);
  // Press *while black*. A mouse release over the next title is not
  // a click begun on that title. Keyboard repeats are not new presses.
  await down();
  const back=p.stop+keySteps.return;
  await screen('lastDark',back-1,false,false);
  await screen('return',back,main?'crop':false);
  if(!click)await down();
  await screen('held',back+1);
  if(!click)await down();
  await check('repeatAfter');
  await up();await check('upAfter');
  // A quarter-second update cannot repair a saved result. Leave it on
  // screen for five simulated seconds before the deliberate new press.
  await screen('report',back+hz*5,main?true:'crop');
  await fresh();await waitLock();
  await screen('next',back+hz*5+1,main,main);
  const data=await page.evaluate(()=>window.__court.done());
  return {p,...data,marks};
}

await visit({dir,out,key,query,size:wide,init:observePage,run});
// openGame's unrefused 90 s watchdog should not occupy a render slot.
process.exit(0);
