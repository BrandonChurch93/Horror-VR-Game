// Lead 945. Layout controls ONLY. Re-flow last night's actual reports at
// other window sizes. The controlled page has never played those nights.
// node tools/lib/report-fit.mjs GAME OUT LOCKER SUNRISE NINE
import assert from 'node:assert/strict';
import {visit} from './report-page.mjs';
import {books} from './report-books.mjs';
import {seed,wide} from './report-route.mjs';
import {observePage} from './statue-light-frame.mjs';

const eq=assert.deepEqual;
const [dir,out,...saved]=process.argv.slice(2);
eq(saved.length,3);
const old=books(...saved);
const cases={...old.papers,...Object.fromEntries(old.previous.slice(0,-1).map(r=>['night'+r.night,r.line]))};
const portrait={width:390,height:844};
const sizes=[portrait,wide,{width:960,height:400},{width:375,height:520}];
const query={mode:'live',tier:'desktop',seed,sound:0};
function layout(line){
  const g=window.__game;
  if(line!==null&&!g.titleFor(line,false))throw Error('title not up');
  const t=document.querySelector('#screens').lastElementChild,v=g.screen();
  const rect=r=>[r.left,r.top,r.right,r.bottom];
  const parts=[0,1,2,3,5].map(i=>{
    const e=t.children[i],c=getComputedStyle(e),a=document.createRange();
    a.selectNodeContents(e);
    const rr=[...a.getClientRects()].filter(r=>r.width&&r.height);
    return {text:e.textContent,rect:rect(e.getBoundingClientRect()),lines:rr.map(rect),color:c.color,
      px:parseFloat(c.fontSize),visible:e.checkVisibility({opacityProperty:true,visibilityProperty:true}),
      front:rr.map(r=>document.elementFromPoint((r.left+r.right)/2,(r.top+r.bottom)/2)===e)};
  });
  return {parts,phase:v.phase,history:g.nights(),night:v.night,title:v.title,steps:g.clock().steps,
    start:v.start,help:v.help,name:v.name,line:v.last,open:v.settings.open,fit:t.dataset.fit,w:innerWidth,h:innerHeight,
    scroll:t.scrollTop,range:t.scrollHeight-t.clientHeight,bg:getComputedStyle(t).backgroundColor};
}
async function run(page,store){
  await page.evaluate(()=>{
    const d=window.__court;
    if(d.loops.length!==1||window.__game.clock().pictures!==0)throw Error('uncontrolled title');
    d.loops[0](1000);d.loops[0](1000);
  });
  const layouts=[];
  for(const size of sizes){
    await page.setViewportSize(size);
    const {width:w,height:h}=size;
    await page.waitForFunction(([w,h])=>innerWidth===w&&innerHeight===h,[w,h]);
    await page.mouse.move(Math.floor(w/2),Math.floor(h/2));
    for(const [id,line] of Object.entries(cases)){
      const top=await page.evaluate(layout,line);
      eq([top.line,top.w,top.h,top.title,top.scroll,top.steps,top.history],[line,w,h,true,0,0,[]]);
      if(size===portrait&&['win','loss','catch'].includes(id)){
        const shot=await page.screenshot({type:'png',timeout:60000});
        eq(await page.evaluate(layout,null),top);
        await store(id,shot);
      }
      let foot=null;
      if(top.range>0){
        await page.mouse.wheel(0,top.range+2*h);
        await page.waitForFunction(()=>{
          const t=document.querySelector('#screens').lastElementChild;
          return t.scrollTop+t.clientHeight>=t.scrollHeight-1;
        });
        foot=await page.evaluate(layout,null);
      }
      layouts.push({id,top,foot});
    }
    const all=layouts.slice(-Object.keys(cases).length);
    console.log('Report fit',w,h,all.length,all.filter(r=>r.foot).length,'scrolls',
      all.map(r=>r.top.parts[1].lines.length),'lines');
  }
  return {layouts};
}
await visit({dir,out,key:'fit',query,size:portrait,init:observePage,run});
process.exit(0);
