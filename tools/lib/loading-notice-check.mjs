// Local production builds only. R415 checks the actual text, letter bounds, pixels and stopped clock.
// Run from the project root. Use a new tag. See FLOWS.md for the before/after and embedded cases.
import {preview} from 'vite';
import {parseArgs} from 'node:util';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {readFileSync as read,writeFileSync,mkdirSync,realpathSync} from 'node:fs';
import q from 'node:assert/strict';
import {ROOT,launch} from './harness.mjs';
import {officePixels,presented} from './preview-office-pixels.mjs';

const {positionals:args,values:opt}=parseArgs({allowPositionals:true,options:{
  before:{type:'boolean'},restore:{type:'boolean'},narrow:{type:'boolean'},
  reload:{type:'boolean'},embedded:{type:'boolean'},early:{type:'boolean'}
}});
const [tag,rev,tier,dir='dist']=args;
q(args.length===3||args.length===4);
q(/^[a-zA-Z0-9-]+$/.test(tag)&&/^[a-f0-9]{7,40}$/.test(rev));
q(['desktop','quest'].includes(tier));
q(!opt.reload||(!opt.narrow&&!opt.embedded&&!opt.before));
q(!opt.embedded||!opt.before);
q(!opt.early||(!opt.embedded&&!opt.before&&!opt.restore));
const source=resolve(ROOT,dir),destination=resolve(ROOT,'out/work/notice-'+tag);
q.equal(source,realpathSync(source));
q(source.startsWith(ROOT+'/out/work/')||source===ROOT+'/dist');
const html=read(source+'/index.html','utf8');
const entry=html.match(/src="\.\/(assets\/index-[\w-]+\.js)"/)[1], hash=b=>createHash('sha256').update(b).digest('hex');
const sha=hash(read(source+'/'+entry));
q(read(source+'/'+entry).includes(rev));
q.equal(html.includes('data-controls="committed"'),!!opt.embedded);
mkdirSync(destination);
const shotPath=name=>destination+'/'+name+'.png';
const message='the graphics were lost while the game was loading. Reload the page to try again.';
const expected='Could not start: '+message;
const cover='The museum could not load. Refresh this tab in a WebGL 2 browser.';
const wide={width:1280,height:720},narrow={width:360,height:640};
const windows=[opt.narrow?narrow:wide,opt.narrow?wide:narrow,
  {width:320,height:568},{width:568,height:320},{width:375,height:520},{width:844,height:390}];
const report={rev,tier,opt,entry,sha,passed:false,visits:0,requests:0,packs:0,
  bad:[],errors:[],exceptions:[],events:[],views:[],images:{},checks:0};
function mark(test,msg) { q(test,msg);report.checks++; }
const save=()=>writeFileSync(destination+'/report.json',JSON.stringify(report,null,2)+'\n');
// In a top-level window the start line crosses the exact centre. It can be
// brighter than the aiming dot. Opening Settings moves the line, giving a
// real title with an unobstructed centre. Also reject both title views by
// comparing the variation across the doorway, well outside the dot.
function checkRoom(name,s) {
  const scan=f=>Number(execFileSync('magick',[shotPath(f),'-crop',
    wide.width+'x1+0+'+wide.height/2,'+repage','-format','%k','info:'],{encoding:'utf8'}));
  const result=officePixels(shotPath('settings'),shotPath(name),wide);
  const title=scan('title'),settings=scan('settings');
  mark(s.dot>0&&s.centre==='view'&&!s.title&&s.phase==='night','aiming dot on the game');
  mark(title>1&&settings>1&&result.rowColours>Math.max(title,settings),'doorway distinct from both title screens');
  report.titleRows={title,settings};
  return result;
}
const site=await preview({root:ROOT,configFile:false,logLevel:'error',build:{outDir:source},
  preview:{host:'127.0.0.1',port:4193,strictPort:true,cors:true,headers:{'Access-Control-Allow-Origin':'*'}}});
let browser,visit=0;
try {
  browser=await launch();
  const page=await browser.newPage({viewport:windows[0],deviceScaleFactor:1});
  const url=site.resolvedUrls.local[0]+'?mode=live&tier='+tier+'&seed=5&warm=1';
  q.equal(new URL(url).hostname,'127.0.0.1');
  const short=s=>String(s).replace(/https?:\/\/\S+/g,'[url]').slice(0,240);
  page.on('request',r=>{
    if(r.url().startsWith('data:')||r.url().startsWith('blob:'))return;
    report.requests++;
    if(r.isNavigationRequest())report.visits++;
    if(new URL(r.url()).origin!==new URL(url).origin)report.bad.push('off-origin request');
  });
  page.on('response',r=>{
    if(r.status()>=400)report.bad.push([r.request().resourceType(),r.status()]);
    if(new URL(r.url()).pathname.includes('/packs/'))report.packs++;
  });
  page.on('requestfailed',r=>report.bad.push([r.resourceType(),short(r.failure()?.errorText)]));
  page.on('pageerror',e=>report.exceptions.push([visit,short(e.message)]));
  page.on('console',m=>{
    if(m.type()==='error')report.errors.push([visit,short(m.text())]);
    else if(/Context (Lost|Restored)/i.test(m.text()))report.events.push([visit,short(m.text())]);
  });
  // main.js reads the device while preparing makeGame. Interrupt AFTER that
  // call but BEFORE startPlay's first guard: hold just the navigation JSON
  // request until the real loss event, then continue it unmodified.
  if(opt.early)await page.route('**/assets/nav-*.json',async route=>{
    if(visit)return route.continue();
    const frame=route.request().frame();
    try {
      await frame.evaluate(()=>{window.__notice.navPending=true;});
      await frame.waitForFunction(()=>window.__notice.lost===1||window.__notice.unsupported,null,{timeout:15000});
    } catch(e) { report.bad.push(['nav guard',short(e.message)]); }
    finally { await route.continue(); }
  });
  await page.addInitScript(({restore,early})=>{
    if(location.hostname!=='127.0.0.1')return;
    const navigation=performance.getEntriesByType('navigation')[0]?.type;
    const t=window.__notice={ready:false,navigation,lost:0,restored:0,writes:[],actions:[]};
    const event=e=>t.actions.push([e.type,e.key??null,e.isTrusted,window.__game?.clock?.()?.pictures]);
    for(const type of ['click','keydown','keyup'])addEventListener(type,event,true);
    let watched=false,hooked=false;
    function tick(){
      const n=document.getElementById('note'),g=window.__game;
      if(n&&!watched){
        watched=true;
        new MutationObserver(changes=>{
          for(const c of changes)if(c.type==='childList'||c.type==='characterData')t.writes.push(n.textContent);
        }).observe(n,{childList:true,subtree:true,characterData:true});
      }
      if(g&&!hooked){
        hooked=true; g.ready.then(info=>{t.ready=true;t.rev=info.commit;t.tier=info.tier;});
      }
      const warm=!!window.__play?.loaded;
      if(navigation!=='reload' && !t.asked && (early ? g && t.navPending && !warm : warm)){
        const c=document.getElementById('view'),gl=c.getContext('webgl2');
        const ext=gl.getExtension('WEBGL_lose_context');
        if(!ext){t.unsupported=true;return;}
        const info=g.info();
        t.rev=info.commit;t.tier=info.tier;t.warm=warm;
        t.beforeLoad=!window.__play?.built;t.screenReady=!!g.screen();
        t.word=document.getElementById('loading')?.textContent;
        t.wasReady=t.ready;t.ran=!!window.__play?.loaded?.()?.ran;t.asked=true;
        c.addEventListener('webglcontextrestored',()=>{t.restored++;});
        c.addEventListener('webglcontextlost',()=>{
          t.lost++;
          if(restore&&t.lost===1)requestAnimationFrame(()=>{t.askedBack=true;ext.restoreContext();});
        });
        ext.loseContext();
      }
      if(!t.ready&&!n?.textContent.startsWith('Could not start:'))requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  },{restore:!!opt.restore,early:!!opt.early});
  if(opt.embedded){
    await page.setContent('<!doctype html><body style="margin:0;overflow:hidden"><iframe sandbox="allow-scripts" '+
      'style="display:block;border:0;width:100vw;height:100vh" src="'+url.replaceAll('&','&amp;')+'"></iframe>',
      {waitUntil:'domcontentloaded',timeout:90000});
  }else await page.goto(url,{waitUntil:'domcontentloaded',timeout:90000});
  const game=opt.embedded?page.frames().find(f=>f!==page.mainFrame()):page.mainFrame();
  q(game);
  const wait=(fn,arg,timeout=180000)=>game.waitForFunction(fn,arg,{timeout});
  const state=()=>game.evaluate(()=>{
    const g=window.__game,s=g?.screen?.(),w=window.__play?.loaded?.(),night=g?.night?.();
    const el=id=>document.getElementById(id), note=el('note'),opening=el('opening');
    const cs=getComputedStyle(note),range=document.createRange(),r=note.getBoundingClientRect();
    const rect=x=>[x.left,x.top,x.right,x.bottom];
    // A pre-wrapped trailing space can have a DOMRect of its own. Measure every
    // word, not whitespace, and group fragments that lie on the same line.
    const fragments=e=>{
      const out=[];
      if(!e)return out;
      const nodes=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);
      for(let node; (node=nodes.nextNode());)for(const m of node.data.matchAll(/\S+/gu)){
        range.setStart(node,m.index);range.setEnd(node,m.index+m[0].length);
        for(const part of range.getClientRects())out.push(rect(part));
      }
      return out;
    };
    const words=fragments(note),lines=[],coverWords=fragments(opening?.querySelector('p'));
    for(const [l,t,r,b] of words){
      const line=lines.find(x=>x[1]===t&&x[3]===b);
      if(line){line[0]=Math.min(line[0],l);line[2]=Math.max(line[2],r);}
      else lines.push([l,t,r,b]);
    }
    const view=document.getElementById('view'),gl=view?.getContext('webgl2');
    const copies=[...document.body.querySelectorAll('*')].filter(e=>e.childElementCount===0&&e.textContent.includes('Reload the page')).map(e=>e.id);
    return {probe:{...window.__notice},frame:self!==top,width:innerWidth,height:innerHeight,
      clock:g?.clock?.(),title:s?.title,phase:s?.phase,starts:s?.starts,tablet:s?.tablet,settings:s?.settings?.open,
      word:el('loading')?.textContent??null,text:note.textContent,role:note.getAttribute('role'),copies,
      font:parseFloat(cs.fontSize),weight:cs.fontWeight,align:cs.textAlign,z:cs.zIndex,ground:cs.backgroundColor,
      alertCount:document.querySelectorAll('[role="alert"]').length,
      cover:opening?.querySelector('p')?.textContent??null,front:!!opening?.contains(document.elementFromPoint(innerWidth/2,innerHeight/2)),
      centre:document.elementFromPoint(innerWidth/2,innerHeight/2)?.id,dot:s?.dot,coverWords,
      box:rect(r),lines,words,spill:note.scrollWidth>note.clientWidth||note.scrollHeight>note.clientHeight,
      active:!!gl&&!gl.isContextLost(),ran:w?.ran,lost:w?.lost,programs:window.__play?.built?.().programs,
      room:night?.player?.room,holding:night?.player?.holding,number:night?.number,
      lifted:night?.player?.tablet,cam:night?.player?.cam,camera:s?.tabletWords?.camera,
      noPicture:s?.tabletWords?.noPicture,caption:s?.tabletWords?.name,
      selected:s?.tabletTiles?.filter(x=>x.shown).map(x=>x.number)};
  });
  const shot=async name=>{
    await presented(game,page);
    const before=await state();
    const png=await page.screenshot({path:shotPath(name),timeout:90000});
    report.images[name]=hash(png);
    return before;
  };
  await wait(({embedded,restore})=>{
    const t=window.__notice;
    if(t?.unsupported||t?.ready)return true;
    return document.querySelector('#note')?.textContent.startsWith('Could not start:') &&
      (!embedded||document.querySelector('#opening p')?.textContent.startsWith('The museum could not load.')) &&
      (!restore||t?.restored>0);
  },{embedded:!!opt.embedded,restore:!!opt.restore},240000);
  function stopped(s){
    const p=s.probe;
    mark(p.asked&&!p.wasReady&&!p.ran&&!p.ready&&p.warm===!opt.early,'intervention timing');
    if(opt.early)mark(p.navPending&&p.beforeLoad&&!p.screenReady&&s.programs===undefined,'first guard, no warm-up');
    mark(p.rev===rev&&p.tier===tier&&p.navigation==='navigate','intended page');
    mark(p.lost===1&&p.restored===Number(!!opt.restore)&&s.active===!!opt.restore,'real loss and return');
    mark(p.word==='Loading'&&s.word===(opt.before?'Loading':''),'stale word');
    mark(s.text===expected && p.writes.filter(x=>x===expected).length===1,'exact single instruction');
    mark(s.copies.length===1&&s.copies[0]==='note','one reload node');
    mark(!s.ran&&(opt.early||s.lost===true)&&s.clock?.pictures===0&&s.clock?.steps===0,'stopped at loading');
    mark(s.phase==='title'&&s.title&&!s.starts?.click&&!s.starts?.key,'never armed');
    mark(s.frame===!!opt.embedded&&(opt.embedded?s.front&&s.cover===cover:!s.front&&s.cover===null),'correct top layer');
    if(opt.embedded)mark(s.coverWords.length===cover.split(' ').length&&
      s.coverWords.every(([l,t,r,b])=>l>=0&&t>=0&&r>l&&b>t&&r<=s.width&&b<=s.height),'visible refresh text fits');
    if(opt.before){
      mark(s.font===14&&s.role===null&&s.align!=='center','negative control: old small corner line');
    }else{
      const [a,b,c,d]=s.box;
      mark(s.role==='alert'&&s.alertCount===1&&s.weight==='600'&&s.align==='center','single styled alert');
      mark(s.font>=16&&s.font<=22&&s.ground==='rgb(2, 3, 8)','legibility');
      mark(Math.abs(a+c-s.width)<.1&&Math.abs(b+d-s.height)<.1,'centred');
      mark(a>=15.99&&b>=0&&c<=s.width-15.99&&d<=s.height&&!s.spill,'box fits');
      mark(s.lines.length>0&&s.lines.every(([x,y,r,t])=>x>a&&r<c&&y>b&&t<d),'all text inside box');
    }
  }
  for(const [i,dim] of windows.entries()){
    if(i)await page.setViewportSize(dim);
    const key=dim.width+'x'+dim.height;
    const s=await shot(key);report.views.push(s);save();
    console.log(key,s.word,JSON.stringify(s.box),s.font,s.lines.length,'lines; clock',s.clock);
    mark(s.width===dim.width&&s.height===dim.height,'measured viewport');
    stopped(s);
    {
      const rgb=execFileSync('magick',[shotPath(key),'-alpha','off','-depth','8','rgb:-'],{maxBuffer:4*s.width*s.height});
      mark(rgb.length===3*s.width*s.height,'actual pixels');
      s.ink=(opt.embedded?s.coverWords:s.words).map(([l,t,r,b])=>{
        let lit=0;
        for(let y=Math.max(0,Math.floor(t));y<Math.min(s.height,Math.ceil(b));y++)
          for(let x=Math.max(0,Math.floor(l));x<Math.min(s.width,Math.ceil(r));x++){
            const k=3*(y*s.width+x);
            if(Math.min(rgb[k],rgb[k+1],rgb[k+2])>=145)lit++;
          }
        return lit;
      });
      mark(s.ink.length>=(opt.embedded?cover:expected).split(' ').length&&s.ink.every(n=>n>0),'ink on every visible word');
      if(!opt.before&&!opt.embedded){
        let stray=0;
        for(let y=0;y<s.height;y++)for(let x=0;x<s.width;x++){
          if(x>=s.box[0]-1&&x<=s.box[2]+1&&y>=s.box[1]-1&&y<=s.box[3]+1)continue;
          const k=3*(y*s.width+x);
          if(Math.max(rgb[k],rgb[k+1],rgb[k+2])>70)stray++;
        }
        s.stray=stray;mark(!stray,'unexpected visible content outside alert');
      }
    }
    save();
  }
  await page.setViewportSize(windows[0]);
  await presented(game,page);
  const {width,height}=windows[0];
  await page.mouse.click(width/2,height/2);await page.keyboard.press('Enter');
  await presented(game,page);report.afterInputs=await state();save();
  stopped(report.afterInputs);
  const actions=report.afterInputs.probe.actions;
  mark(actions.some(([t,k,tr])=>t==='click'&&tr)&&actions.some(([t,k,tr])=>t==='keydown'&&k==='Enter'&&tr),'trusted input');
  mark(report.visits===1&&report.afterInputs.probe.navigation==='navigate','no automatic reload');
  mark(report.errors.length===1&&report.errors[0][0]===0&&report.errors[0][1].includes(message),'one intentional startup diagnostic');
  mark(opt.embedded?report.packs>0:report.packs===0,'pack requests');
  if(opt.reload){
    visit++;
    await page.reload({waitUntil:'domcontentloaded',timeout:90000});
    await wait(()=>window.__notice?.ready&&window.__game?.screen?.().starts?.key,null,240000);
    const a=report.title=await shot('title');save();
    mark(a.probe.navigation==='reload'&&a.probe.rev===rev&&a.probe.tier===tier&&report.visits===2,'one manual reload');
    mark(a.title&&a.probe.ready&&a.active&&a.ran&&a.clock.pictures>0&&!a.probe.asked,'new title');
    mark(!a.text&&!a.role&&!a.alertCount&&a.word===null&&!a.cover,'failure layer gone');
    await page.locator('#settings-line').click({timeout:60000});
    await wait(()=>window.__game.screen().settings.open);
    report.settings=await shot('settings');save();
    mark(report.settings.title&&report.settings.settings&&await page.locator('#settings-list').isVisible(),'open Settings');
    await page.locator('#settings-line').click({timeout:60000});
    await wait(()=>!window.__game.screen().settings.open&&window.__game.screen().starts.key);
    const closed=report.closed=await state();
    mark(closed.title&&!closed.settings&&!(await page.locator('#settings-list').isVisible()),'close Settings');
    await page.keyboard.press('Enter');
    await wait(()=>window.__game.screen().phase==='night');
    const b=report.office=await shot('office');save();
    mark(!b.title&&b.room==='office'&&b.holding===null&&b.active&&!b.text&&!b.role&&b.clock.pictures>a.clock.pictures,'enter office');
    report.pixels=checkRoom('office',b);
    await page.keyboard.press('Tab');
    await wait(()=>window.__game.night()?.player?.tablet&&window.__game.screen().tablet);
    const up=report.up=await state();
    mark(up.phase==='night'&&up.lifted&&up.tablet&&up.room==='office','tablet up');
    await page.keyboard.press('4');
    await wait(()=>{
      const g=window.__game,s=g.screen();
      return g.night()?.player?.cam===3&&s.tablet&&s.tabletWords?.camera===4&&
        s.tabletTiles?.some(x=>x.number===4&&x.shown);
    });
    const feed=report.camera4=await shot('camera4');save();
    mark(feed.active&&feed.lifted&&feed.cam===3&&feed.camera===4&&!feed.noPicture&&
      feed.selected?.includes(4)&&feed.room==='office'&&feed.clock.pictures>b.clock.pictures,'camera 4 in office');
    await page.keyboard.press('Tab');
    await wait(()=>{
      const g=window.__game,s=g.screen();
      return s.phase==='night'&&!g.night().player.tablet&&!s.tablet&&!s.tabletWords&&!s.tabletTiles;
    });
    const down=report.lowered=await shot('lowered');save();
    mark(!down.tablet&&!down.lifted&&down.active&&down.room==='office'&&down.clock.pictures>feed.clock.pictures,'actual tablet lowered');
    report.loweredPixels=checkRoom('lowered',down);
    const keys=down.probe.actions.filter(([t,,trusted])=>trusted&&t==='keydown').map(([,k])=>k);
    mark(keys.join(',')==='Enter,Tab,4,Tab','fresh trusted keys');
    mark(report.visits===2&&!down.probe.lost&&new Set(['title','settings','office','camera4'].map(k=>report.images[k])).size===4,'distinct frames, still same page');
    mark(report.errors.length===1,'no new errors on reload');
  }
  mark(!report.bad.length&&!report.exceptions.length,'no request failures or uncaught errors');
  mark(sha===hash(read(source+'/'+entry)),'tested bytes unchanged');
  report.passed=true;
  console.log(opt.before?'R415 OLD FAILURE CONFIRMED':'R415 NOTICE VERIFIED',report.checks,'assertions;',report.visits,'navigation(s);',report.packs,'pack responses.');
} catch(e) {
  report.failure=String(e.message).slice(0,300);
  console.error(report.failure,report.exceptions,report.errors,report.bad);
  throw e;
} finally {
  save(); if(browser)await browser.close(); await new Promise(done=>site.httpServer.close(done));
}
