// R566–567. Two unaltered controller tapes. Use the R564/565 observer and
// take extra pictures on the same steps, not extra steps on either tape.
// node tools/lib/tree-xr-cue-live.mjs plan | center|fixed out/work/NEW
// Use a checkout of cue.game. No restore, teleport or rule change.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash} from './listener-walk.mjs';
import {eye,seed} from './tree-xr-route.mjs';
import {compile} from './stride-live.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {itinerary as prior,observer as original} from './tree-xr-dawn-live.mjs';

const eq=assert.deepEqual;
export const cue={game:'15b5f9892f469546638dbfee107a8e7b3bfb232f',tree:'da61216661e5c9895714658099bddb367c7096f1'};
export const controls=[952,953,954,963,979];
export function itinerary(mode){
  assert(['center','fixed'].includes(mode));
  const p=prior(mode);
  if(mode==='fixed')return p;
  const {allow,compare,photos}=p.payload;
  const extra={880:'beam-on',951:'approach-end',955:'second-shift',956:'facing-button',
    963:'press',979:'halfway',994:'almost-done',995:'restarted'};
  for(const [i,label] of Object.entries(extra)){
    assert(!(i in photos));photos[i]=label;
    for(const j of [i-1,+i])if(!allow.includes(j))allow.push(j);
  }
  allow.sort((a,b)=>a-b);
  for(const i of [880,...controls])if(!compare.includes(photos[i]))compare.push(photos[i]);
  return p;
}

// Register before loading the bundle. Observe Three's scene event only;
// do not override its loop, camera, renderer or the game's clocks.
function locate(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),scenes=new Set();
  hub.addEventListener('observe',({detail:x})=>{if(x.isScene)scenes.add(x);});
  window.__cueBoard=()=>{
    const matches=[...scenes].filter(x=>x.getObjectByName('night creatures'))
      .map(x=>x.getObjectByName('xr words prompt')).filter(Boolean);
    if(matches.length!==1||!matches[0].isMesh)throw Error('expected one prompt in the live scene');
    return matches[0];
  };
}
// Runs inside photograph(), AFTER its normal / no Statue / restored
// triplet. Each mask is scoped to a single extra draw with no X.after.
// Restore all switches even on a failed diagnostic. Never switch the
// player's actual flashlight or move anything to get a comparison.
async function variations(){
  const board=window.__cueBoard();
  const prior=board?.layers.mask;
  async function take(group,settings){
    const q={index:s.index,label:group,clock:s.clock,step:s.step,frames:[]};
    shots.push(q);
    for(const [words,hands,mask,dim] of settings){
      let n=0,parts=0;
      try{
        if(words){
          check(r.prompt&&board?.isMesh&&board.visible&&prior!==2**31,'no prompt '+group);
          board.layers.set(31);
        }
        if(hands)n=X.handsOut(true);
        if(mask)parts=X.leaveOut(0,true);
        if(dim)check(X.lightOut(true),'no light control');
        begin(false);
        const [u,v]=await Promise.all([X.picture('image/png'),X.probe()]);
        const a=u.state;
        check(a.torch.on===!dim&&a.game.torch&&a.game.steps===r.game.steps,'beam override '+group);
        check(!words||board.layers.mask===2**31,'mask changed '+group);
        check(JSON.stringify(state)===JSON.stringify(G.night()),'night moved '+group);
        const z=shotFrame(u,v,r,mask,false);
        z.omit={words,hands,dim,parts,n,prior:words?prior:null};
        q.frames.push(z);
      }finally{
        if(words)board.layers.mask=prior;
        if(dim)check(!X.lightOut(false),'beam restore');
        if(mask)check(X.leaveOut(0,false)===parts&&s.parts===parts&&parts>0,'actor restore');
        if(hands)check(X.handsOut(false)===n&&n>0,'hands restore');
      }
    }
  }
  const reset=[false,false,false,false];
  if(r.i===880){
    const off=[false,false,false,true];
    await take('dark-lobby',[off,[false,false,true,true],off]);
    await take('relit-lobby',[reset]);
  }else{
    await take('words-'+label,[[true,false,false,false],[true,true,false,false],[false,true,false,false]]);
    await take('guard-'+label,[[true,false,true,false],reset]);
  }
}
export function observer(p){
  const code=original(p);
  if(p.turn==='fixed')return code;
  const point="check(JSON.stringify(state)===JSON.stringify(G.night()),'night moved during '+label);";
  eq(code.split(point).length,2);
  const insert='if('+JSON.stringify([880,...controls])+'.includes(r.i))await ('+variations.toString()+')();\n    ';
  assert(!/\.(put|stand|place|setSource|startNight|setPose|after|carry)\(/.test(insert));
  return code.replace(point,()=>insert+point).replace("check(before.phase==='title'",
    "window.__cueBoard();check(before.phase==='title'");
}
export async function candidate(){
  const build=await compile(cue.game,cue.tree),iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([build.summary.files,sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[130,driver,'2.9.2']);
  return {...build,iwer};
}
// Allows the lead's checker outside an isolated checkout. Only the
// working directory supplies game files. Evidence stays beside the tool.
const work=fileURLToPath(new URL('../../out/work',import.meta.url));
async function capture(mode,out,build){
  const plan=itinerary(mode),{query,commands}=plan,code=observer(plan);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),work);
  eq(realpathSync(dirname(out)),work);
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrCue[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrCue slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Cue',mode,JSON.stringify(summary),commands,sha(code));
  mkdirSync(out);
  const save=(p,b)=>{space(b.length);writeFileSync(join(out,p),b,{flag:'wx'});};
  const failed=[],blocked=[],scripts=[],srv=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      if(mode==='center')await page.addInitScript(locate);
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===srv.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Dawn XR'))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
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
    const script=sha(await scripts[0].body());
    eq([script,info.commit,info.seed],[summary.js,cue.game.slice(0,7),seed]);
    const fault=new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(new Error('XR page crashed')));
    });
    const data=await Promise.race([page.evaluate(code),fault]);
    const version=browser.version();
    await browser.close();browser=null;
    const rec={summary,script,version,card:info.gl.card,iwer:sha(iwer),query,eye,mode,commands,
      program:sha(code),locator:mode==='center'?sha(locate.toString()):null,errors,failed,blocked,requests:srv.requests,...data};
    const plain=packed(strip(rec));save('observations.json.gz',plain);
    console.log('Observed',sha(plain),data.interruption?.result?.reason,data.stop,errors,failed,blocked);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=packed(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'rules',data.shots.length,'stereo samples');
    console.log('Network',network(rec,build));
    eq(data.final.result.win,mode==='center');
  }finally{await browser?.close();await srv.close();}
}

export function load(dir,mode){
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  const plan=itinerary(mode);
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,plan.query,driver,eye,sha(observer(plan)),plan.commands,[],[],[],null]);
  eq([v.summary.game,v.summary.tree,v.script],[cue.game,cue.tree,v.summary.js]);
  eq(v.locator,mode==='center'?sha(locate.toString()):null);
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
  return {v,plan,visit:sha(bytes),observations:sha(plain)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  if(mode==='plan'){
    eq(dir,undefined);
    const b=await candidate();b.site.clean();console.log('Build',JSON.stringify(b.summary));
    for(const mode of ['center','fixed']){
      const p=itinerary(mode),code=observer(p);
      new Function('return '+code); // check the page program syntax; no browser here
      eq(hash(p.payload.rows),p.commands);
      eq(p.rows,prior(mode).rows);
      console.log(mode,p.commands,sha(code),Object.values(p.payload.photos).length,'marked inputs');
    }
  }else{
    assert(dir);await capture(mode,dir,await candidate());
  }
}
