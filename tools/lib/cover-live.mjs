// R593. Each page is a fresh night up to the first wake. The single
// pre-action placement in each case is intentional. Not a route replay.
// node tools/lib/cover-live.mjs plan|loss|matrix|steer|manual NEW_DIR [REV TREE [page ...]]
// 'original' repeats the first, all-frames loss comparison on the old game.
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync,writeFileSync,mkdirSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
import {dirname,resolve,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {serve,admit} from './static-night-package.mjs';
import {openGame,launch} from './harness.mjs';
import {sha,hash} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {build as original} from './locker-turn-live.mjs';
import {candidate} from './sentry-exit-live.mjs';
import {plan,game,tree,hands,opposite} from './cover-plan.mjs';
import {play} from './cover-page.mjs';
import {inspect,installView} from './cover-view.mjs';
import {meter,program} from './cover-sample.mjs';

const eq=assert.deepEqual,work=fileURLToPath(new URL('../../out/work',import.meta.url));
export const scope='8606fe50baff7f308f239627818edbdf74278437636a986506b3c76befa298f5';
export function pages(p){
  eq(hash(p),scope);
  const list=[];
  function add(suite,hand,seed,rows,photos=[],auto=true,eye=640){
    const name=suite+'-'+hand+'-'+seed;
    const query={mode:'live',tier:'quest',sound:0,seed,xrlight:opposite(hand),...(!auto?{xrhideturn:0}:{})};
    const times={...p.times,fade:p.fade};
    assert(Number.isInteger(times.fade)&&times.fade>0&&times.fade<times.out);
    const config={suite,name,hand,seed,rows,photos,auto,eye,times,query};
    eq(new Set(rows.map(r=>r.id)).size,rows.length);
    list.push(config);
  }
  for(const hand of hands){
    const all=p.rows.filter(r=>r.hand===hand);
    const pick=(code,k,seed=1,steer=0)=>{
      const r=all.find(v=>v.code===code&&v.open);
      assert(!p.nights.find(n=>n.seed===seed).shut.includes(code));
      return {...r,seed,kindIn:k,kindOut:k,id:code.toLowerCase()+'-'+k,steer};
    };
    const loss=['grip','between','both'].flatMap(k=>['H16','H22'].map(c=>pick(c,k)));
    const photos=hand==='left'?['h16-grip-in-ready','h16-grip-in-lost','h16-grip-in-returned','h16-grip-in-clear',
      'h16-grip-out-ready','h16-grip-out-lost','h16-grip-out-closed']:
      ['h22-grip-in-ready','h22-grip-in-half','h22-grip-in-returned','h22-grip-in-clear','h22-grip-out-half',
        'h22-grip-out-returned','h22-grip-out-clear'];
    add('loss',hand,1,loss,photos);
    for(const {seed} of p.nights){
      const rows=all.filter(r=>r.seed===seed).sort((a,b)=>Number(b.open)-Number(a.open)).map(r=>({
        ...r,id:r.code.toLowerCase()+(r.open?'-open':'-shut'),kindIn:'release',kindOut:'release',steer:0}));
      add('matrix',hand,seed,rows,[],true,800);
    }
    const turn=hand==='left'?1:-1;
    for(const auto of [true,false]){
      const rows=[pick('H22','plain',1,turn),pick('H16','plain',1,0),pick('H2','plain',1,-turn)];
      add(auto?'steer':'manual',hand,1,rows,[],auto);
    }
  }
  return list;
}
export async function run(config,out,browser,build,whole=false){
  const {eye,name,query,seed}=config;
  const code=whole?play.toString():program(config),matrix=config.suite==='matrix';
  if(whole)eq([config.suite,build.summary.game],['loss',game]);
  const {files,site,summary,iwer}=build,srv=await serve(files,'/');
  const folder=join(out,name),failed=[],scripts=[],blocked=[];
  mkdirSync(folder);
  const save=(f,b)=>{space(b.length);writeFileSync(join(folder,f),b,{flag:'wx'});};
  let current;
  try{
    const ctx={newPage:async opts=>{
      const page=current=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===srv.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Cover')||m.type()==='error')console.log(name,m.text());});
      page.on('pageerror',e=>console.log(name,'page error',String(e)));
      await page.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      if(matrix)await page.addInitScript(installView);
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),srv.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      await page.routeWebSocket('**/*',s=>{blocked.push('socket');return s.close();});
      return page;
    }};
    const {page,info,errors}=await openGame(ctx,srv.url,query,{width:2*eye,height:eye});
    eq(scripts.length,1);
    const script=sha(await scripts[0].body());eq([script,info.commit,info.seed],[summary.js,summary.game.slice(0,7),seed]);
    eq(await page.evaluate(()=>window.__game.holdAt(0)),0);
    await page.keyboard.press('Enter');await page.waitForFunction(()=>window.__game.night()?.phase==='night');
    const fault=new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(new Error('page crash')));
    });
    const data=await Promise.race([page.evaluate('('+code+')('+JSON.stringify(config)+')'),fault]);
    await page.close();current=null;
    const rec={scope,config,summary,script,version:browser.version(),card:info.gl.card,iwer:sha(iwer),
      program:sha(code),original:sha(play.toString()),meter:sha(meter.toString()),view:matrix?sha(installView.toString()):null,
      errors,failed,blocked,requests:srv.requests,...data};
    for(const s of data.shots)await store(s,save,eye);
    for(const s of data.views??[])await inspect(s,save,eye);
    const bytes=gzipSync(Buffer.from(JSON.stringify(rec)+'\n'),{level:9});save('visit.json.gz',bytes);
    console.log('Saved',name,sha(bytes),rec.visits.length,rec.shots.length,rec.final.t,rec.errors,rec.failed,rec.blocked);
    eq([errors,failed,blocked,srv.requests.filter(v=>v.rejected||v.status!==200)],[[],[],[],[]]);
    eq(rec.stop,null);
    eq(rec.shots.map(s=>s.label),config.photos);
    eq((rec.views??[]).map(s=>s.label),matrix?config.rows.filter(r=>r.open).map(r=>r.id+'-view'):[]);
    site.clean();
  }finally{await current?.close();await srv.close();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [suite,out,rev=game,root=tree,...names]=process.argv.slice(2),p=await plan(),list=pages(p);
  const whole=suite==='original',suites=whole?['loss']:suite.split(',');
  const todo=list.filter(v=>(suite==='plan'||suites.includes(v.suite))&&(!names.length||names.includes(v.name)));
  assert(todo.length&&(!names.length||todo.length===names.length));
  console.log(hash(p),hash(todo),p.times,p.speed,todo.map(v=>[v.name,v.rows.map(x=>x.id).join(' ')]));
  if(suite!=='plan'){
    eq(realpathSync(dirname(out)),work);eq(dirname(resolve(out)),work);
    const pid=/lead pid ([1-9][0-9]*); [0-9]+xrCover[A-Za-z0-9]+ /.exec(read(join(work,'slot.lock/who.txt'),'utf8'))?.[1];
    assert(pid,'Use the exclusive xrCover slot');process.kill(+pid,0);
    space(16*1024*1024);
    const b=rev===game?await original(rev,root):await candidate({game:rev,tree:root});
    if(rev===game)eq(b.summary.js,'1a3e53482885d7a38c701d361098b0245ba72271ea672f4daf3789eb477ae7f6');
    console.log('Cover build',JSON.stringify(b.summary));mkdirSync(out);
    const browser=await launch();
    try{for(const config of todo)await run(config,out,browser,b,whole);}
    finally{await browser.close();}
  }
  process.exit(0);
}
