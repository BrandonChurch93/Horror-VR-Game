// R438. A short segment of real keyboard locomotion, not another J4 route.
// node tools/lib/office-keys-live.mjs COMPILED_GAME FRESH_TAG lock|drag [ALIGN_TITLE_STEP]
import assert from 'node:assert/strict';
import {fixture} from './tablet-warning-fixture.mjs';

const [game,tag,path,align]=process.argv.slice(2);
assert(['lock','drag'].includes(path));
const drag=path==='drag',eq=assert.deepEqual;
// Short W-only control if the two live titles lasted different lengths.
// In ordinary play the image seed is the page clock, not the night clock.
const anchor=align===undefined?null:Number(align);
if(anchor!==null)assert(drag&&Number.isSafeInteger(anchor)&&anchor>0&&anchor<10000);
const {load,report:r,open,close,json,save,photo}=await fixture(game,tag,'walk');
const {framesCtx,framesOf}=await load('tools/play-lib.mjs');
const {BODY_DT:dt,BODY_HZ:hz,BODY_PER_RULE:beat}=await load('src/core/time.js');
const longest=json('data/map.json').jobs.map(j=>j.what[0].toLowerCase()+j.what.slice(1))
  .sort((a,b)=>b.length-a.length).slice(0,2);
const line='Night 12: 6 AM came with 1 of 3 faults fixed. Still broken: '+longest.join(', ')+'. The doors stayed chained.';
Object.assign(r,{path,hz,beat,dt,player:json('config/rules.json').player,layouts:[],samples:[],shots:{}});
const area={width:640,height:360};
const wrap=ctx=>{
  const armed=framesCtx(ctx);
  return {browser:{newPage:async opts=>{
    const p=await armed.browser.newPage(opts);
    if(drag)await p.addInitScript(()=>{delete Element.prototype.requestPointerLock;});
    return p;
  }}};
};

// Measure actual words, not a column that might happen to contain them.
function title([line,list]){
  const g=window.__game;
  if(!g.titleFor(line,list))throw Error('not on the title');
  const sc=g.screen(),menu=document.getElementById('settings-list'),foot=document.getElementById('settings-line');
  const t=menu.parentElement,help=t.children[3],text=help.textContent;
  const rect=b=>[b.left,b.top,b.right,b.bottom],range=document.createRange();
  const at=e=>rect(e.getBoundingClientRect());
  t.scrollTop=0;
  range.selectNodeContents(help);
  const words=Array.from(range.getClientRects(),rect).filter(b=>b[2]>b[0]);
  const out={size:[innerWidth,innerHeight],line:sc.last,help:sc.help,text,words,open:sc.settings.open,
    start:at(t.children[2]),list:list?at(menu):null,foot:at(foot),font:parseFloat(getComputedStyle(help).fontSize),
    visible:help.checkVisibility({opacityProperty:true,visibilityProperty:true}),fit:t.dataset.fit};
  t.scrollTop=t.scrollHeight;
  out.end={at:t.scrollTop,foot:at(foot),list:list?at(menu):null};
  t.scrollTop=0;
  return out;
}

let success=false;
try{
  const p=await open({tier:'desktop'},area,wrap),G=p.evaluate.bind(p),frames=framesOf({G});
  r.browser=p.context().browser().version();
  const snap=async id=>{
    const {width,height}=p.viewportSize();
    r.shots[id]=photo(id,await p.screenshot({type:'png',timeout:60000}),width,height);
  };
  await p.waitForFunction(()=>window.__game.screen().starts.key);
  r.original=await G(()=>window.__game.screen().help);
  for(const [width,height] of anchor===null?[[1280,720],[375,520]]:[]){
    await p.setViewportSize({width,height});
    for(const list of [false,true]){
      await G(title,[line,list]);await frames.wait(2);
      const m=await G(title,[line,list]);
      eq([m.size,m.open,m.line,m.help],[[width,height],list,line,r.original]);
      r.layouts.push(m);
      const key=(width===1280?'wide':'short')+(list?'-open':'-closed');
      await snap(key);save();
      console.log(key,m.fit,'scroll',m.end.at,'help',m.words.length,'rows',m.font,'px');
    }
  }
  // Remove the test line. Start an ordinary, unscripted first night.
  await p.setViewportSize(area);
  assert(await G(()=>window.__game.titleFor('',false)));
  await frames.wait(2);
  await p.mouse.move(area.width/2,area.height/2);
  if(anchor!==null){
    // Wait on the title; never overwrite clock.step, game state or a
    // renderer setting. The clock continues from its real initial step.
    r.aligned=await G(([to,dt])=>new Promise((resolve,reject)=>{
      const f=window.__frames,g=window.__game,from=g.clock().steps;
      function advance(){
        const {steps,alpha}=g.clock(),left=to-steps;
        f.inc=0;
        if(left<0||g.night().phase!=='title')return reject(Error('missed title step '+to));
        if(!left)return resolve({from,to});
        const k=Math.min(58,left);
        f.inc=(k+.25-alpha)*dt;
        requestAnimationFrame(()=>{
          f.inc=0;
          if(g.clock().steps!==steps+k)return reject(Error('alignment did not advance '+k+' steps'));
          advance();
        });
      }
      advance();
    }),[anchor,dt]);
    console.log('title step',r.aligned.from,'to',r.aligned.to);
  }
  r.title=await G(()=>{
    const g=window.__game,t=window.__keys={events:[],beats:[]};
    window.__frames.inc=0;g.holdAt(0);
    for(const type of ['keydown','keyup','blur'])addEventListener(type,e=>{
      if(type==='blur'&&e.target!==window)return;
      t.events.push([type,e.code??'',!!e.repeat,e.isTrusted,g.clock().steps]);
    },true);
    g.onSounds((sounds,told,s)=>{
      t.session=s;
      const b=s.body.state;
      t.beats.push([b.steps,b.x,b.z,b.pace,s.night.P.mode,s.night.t]);
    });
    return [g.night().phase,g.screen().starts.key,g.screen().last,g.clock().steps];
  });
  eq(r.title.slice(0,3),['title',true,'']);
  if(anchor!==null)eq(r.title[3],anchor);
  const keys=p.keyboard,held=new Set();
  async function send(...tokens){
    for(const token of tokens){
      const key=token.slice(1),op=token[0];
      if(op==='-'){
        assert(held.delete(key),'release without a press: '+key);
        await keys.up(key);continue;
      }
      assert(op==='+'||op==='=');
      assert.equal(held.has(key),op==='=');
      held.add(key);
      assert(!(held.has('KeyW')&&(held.has('ControlLeft')||held.has('ControlRight'))));
      await keys.down(key);
    }
  }
  if(!drag)await send('+KeyZ','+KeyW');
  await keys.press('Enter');await frames.wait(2);
  await p.waitForFunction(()=>window.__game.mouse().locked||window.__game.mouse().free);
  r.home=await G(()=>{
    const g=window.__game,n=g.night();
    g.holdAt();
    return {phase:n.phase,night:n.night,seed:n.seed,step:n.step,bot:n.brain,player:n.player,mouse:g.mouse(),steps:g.clock().steps};
  });
  const h=r.home;
  eq([h.phase,h.night,h.seed,h.step,!!h.bot,h.player.room,h.mouse.free,h.mouse.locked],['night',1,1,0,false,'office',drag,!drag]);
  if(drag)await send('+KeyW');
  console.log('night',path,h.steps,h.player.room,r.original[0]);
  // Only move the time stamp of a real requestAnimationFrame. Let Clock.feed
  // do every step. A single tap between two steps must survive exactly once.
  async function segment(id,n,...tokens){
    await send(...tokens);
    const sample=await G(([n,dt])=>new Promise((resolve,reject)=>{
      const g=window.__game,t=window.__keys,f=window.__frames;
      function next(left){
        const k=Math.min(left,58),{steps,alpha}=g.clock();
        f.inc=(k+.25-alpha)*dt;
        requestAnimationFrame(()=>{
          f.inc=0;
          if(g.clock().steps!==steps+k)return reject(Error('wrong step at '+steps));
          if(left>k)return next(left-k);
          const b=t.session.body.state,now=g.night();
          resolve({step:b.steps,total:g.clock().steps,x:b.x,z:b.z,yaw:b.yaw,pace:b.pace,
            crouch:b.crouch,eye:b.eye,phase:now.phase,player:now.player,rule:now.step});
        });
      }
      next(n);
    }),[n,dt]);
    eq(sample.step,sample.total-h.steps);eq(sample.phase,'night');
    r.samples.push({id,n,...sample});
    if(['first','release','restart'].includes(id))await snap(id);
    console.log(id,sample.step,sample.pace,sample.x.toFixed(5),sample.z.toFixed(5));
    save();
  }
  await segment('first',hz);
  await segment('release',beat,...drag?[]:['-KeyZ']);
  if(anchor!==null){
    await send('-KeyW');
  }else{
    await segment('reverse',hz,'-KeyW','+KeyS');
    await segment('walk',beat,'-KeyS','+KeyW');
    await segment('after',beat,'+KeyZ');
    await segment('repeat',beat,'=KeyZ');
    await segment('back',beat,'-KeyW','+KeyS');
    await segment('run',beat,'+ShiftLeft');
    await segment('crouch',beat,'-ShiftLeft','-KeyZ','+KeyC','-KeyC');
    await segment('stand',beat,'+KeyC','-KeyC');
    await segment('left',beat,'-KeyS','+ControlLeft','+ArrowUp');
    await segment('right',beat,'+ControlRight','-ControlLeft');
    await segment('overlap',beat,'+KeyZ','-ControlRight');
    await segment('up',beat,'-KeyZ');
    await segment('d',beat,'-ArrowUp','+KeyD','+KeyZ');
    await segment('a',beat,'-KeyD','+KeyA');
    await segment('right-arrow',beat,'-KeyA','+ArrowRight');
    await segment('left-arrow',beat,'-ArrowRight','+ArrowLeft');
    await segment('down',beat,'-ArrowLeft','-KeyZ','+ArrowDown');
    await segment('tap',1,'-ArrowDown','+KeyW','+KeyZ','-KeyZ');
    await segment('untap',beat-1);
    await segment('held',beat,'+KeyZ');
    await G(()=>window.dispatchEvent(new Event('blur')));
    await segment('blur',beat);
    await segment('restart',beat,'-KeyZ','-KeyW','+KeyW');
    await segment('stop',beat,'-KeyW');
  }
  eq(held.size,0);
  Object.assign(r,await G(()=>({events:window.__keys.events,beats:window.__keys.beats})));
  success=true;
}finally{await close(success);}
