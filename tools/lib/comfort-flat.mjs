// Lead 946. Exercise the actual three DOM rows and pointer lock, not
// settings.step(), game.start() or a script supplying a body orientation.
// node tools/lib/comfort-flat.mjs GAME OUT
import assert from 'node:assert/strict';
import {BODY_HZ as hz} from '../../src/core/time.js';
import {SETTINGS_KEY as key} from '../../src/game/settings.js';
import {observePage} from './statue-light-frame.mjs';
import {occupy,runVisits} from './comfort-page.mjs';

const [dir,out,...rest]=process.argv.slice(2);
assert(dir&&out&&!rest.length);
const eq=assert.deepEqual,size={width:1280,height:720};
const query={mode:'live',tier:'desktop',seed:1,sound:0};
async function run(page,which,store){
  const before=await page.evaluate(({hz,key})=>{
    const d=window.__court,g=window.__game,canvas=d.renderers[0].domElement;
    if(d.loops.length!==1||d.renderers.length!==1||g.clock().pictures)throw Error('uncontrolled page');
    d.events=[];
    for(const type of ['click','keydown','keyup','mousemove'])addEventListener(type,e=>{
      const locked=document.pointerLockElement===canvas;
      if(type==='mousemove'&&!locked)return;
      d.events.push({type,locked,trusted:e.isTrusted,value:e.code??(type==='click'?
        [e.target.id,e.target.dataset.row,e.target.dataset.dir]:[e.movementX,e.movementY]),
        step:g.clock().steps,phase:g.screen().phase});
    },true);
    d.draw=step=>{
      d.loops[0](step?1000+(step+.5)*1000/hz:1000);
      if(g.clock().steps!==step||d.renderers[0].getContext().isContextLost())throw Error('step');
      return {step,look:g.look(),active:g.mouse().locked,phase:g.screen().phase};
    };
    d.draw(0);d.draw(0);
    if(!g.screen().starts.key||g.screen().settings.open)throw Error('title');
    return localStorage.getItem(key);
  },{hz,key});
  const click=(name,dir=1)=>page.locator(name?'[data-row="'+name+'"][data-dir="'+dir+'"]':'#settings-line').click();
  const sample=()=>page.evaluate(key=>{
    const g=window.__game,{settings,phase}=g.screen();
    const list=document.querySelector('#settings-list');
    const words=Array.from(list.children,e=>e.firstChild.textContent);
    const controls=Array.from(list.querySelectorAll('[data-row]'),e=>{
      const r=e.getBoundingClientRect();
      return {row:e.dataset.row,label:e.textContent,dir:e.dataset.dir,
        hit:document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)===e};
    });
    return {phase,words,settings,controls,stored:localStorage.getItem(key)};
  },key);
  await click();
  const initial=await sample();
  let quota=null;
  if(which==='save'){await click('mouse');await click('swap');await click('loud',-1);}
  if(which==='full'){quota=await page.evaluate(occupy,key);await click('swap');}
  if(which==='retry'){await click('swap');await click('mouse');await click('mouse');}
  const board=await sample();
  for(const b of [initial,board]){
    eq([b.phase,b.settings.open,b.controls.length,b.controls.every(c=>c.hit)],['title',true,5,true]);
    eq(b.words,b.settings.rows.map(r=>r.words));
  }
  if(quota)await page.evaluate(({fill,yes})=>{
    if(localStorage.getItem(fill).length!==yes)throw Error('lost filler');
    localStorage.removeItem(fill);
  },quota);
  if(['save','full','last'].includes(which)){
    await store(which+'-board',await page.screenshot({type:'png',timeout:60000}));
    eq(await sample(),board);
  }
  await click();
  const cx=size.width/2,cy=size.height/2,dx=160,dy=80;
  await page.mouse.move(cx,cy);
  await page.keyboard.press('Enter');
  await page.waitForFunction(()=>window.__game.mouse().locked,null,{timeout:10000});
  const draw=k=>page.evaluate(k=>window.__court.draw(k),k);
  const straight=await draw(1);
  await page.mouse.move(cx+dx,cy);
  const across=await draw(2);
  await page.mouse.move(cx+dx,cy+dy);
  const down=await draw(3);
  const end=await page.evaluate(key=>({events:window.__court.events,
    count:localStorage.length,final:localStorage.getItem(key)}),key);
  console.log('Comfort flat',which,board.words,board.stored,across.look.yaw-straight.look.yaw,
    down.look.pitch-across.look.pitch);
  return {key,before,initial,board,quota,straight,across,down,dx,dy,...end};
}
await runVisits({dir,out,id:'flat',init:observePage,query,size,run});
process.exit(0);
