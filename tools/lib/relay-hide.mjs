// R86 and R470. A keyboard read sees "entering"; that very step puts the
// body inside H20. Change controls before the next body read. With bounce,
// make TWO changes without a body step. Use real controls, not a mock of
// the handoff, and leave the lamp on for the game's automatic switch-off.
// node tools/lib/relay-hide.mjs CHECKOUT SHA enter|bounce|keys OUTPUT.json.gz
import q from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync,gunzipSync} from 'node:zlib';
import {launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,digest} from './locker-night.mjs';
import {title} from './statue-light-frame.mjs';
import {route} from './mist-route.mjs';
import {reading} from './fault-route.mjs';
import {watch,begin} from './mist-page.mjs';
import {cased} from './comfort-release.mjs';

const eq=q.deepEqual;
// The walking route, unlike the separate short source bench, crosses
// three doors. This is its first hidden step, not a time on the bench.
const hidden=1291,period=15;
async function cross({mode,k,height,hz}){
  const d=window.__court,g=window.__game,x=window.__gameXR,h=window.__headset;
  const check=d.check,rows=[];
  function record(tag){
    const s=d.state(),u=x.state(),v=g.night(),xr=u.presenting;
    const down=xr?[...d.renderers[0].xr.getSession().inputSources].map(p=>[p.handedness,p.gamepad.buttons[0].value]).sort():[];
    rows.push({tag,k:s.k,t:s.t,phase:s.phase,hidden:s.hidden,torch:s.torch,beam:s.beam,rules:v.player.flashlight,
      pose:s.pose,source:u.source,down,eyes:xr?u.views:0,wish:xr?u.wish.flashlight:null});
  }
  d.stop(k-1);check(g.source(null),'missing keyboard');record('approach');
  d.stop(k);record('inside');
  async function show(tag,n){
    const before=g.clock().steps;
    x.hold(true,n||1);d.calls++;await x.after(n);
    check(g.clock().steps===before+n,'XR step count '+tag);record(tag);
  }
  if(mode!=='keys'){
    h.position.set(0,height,0);h.quaternion.set(0,0,0,1);
    for(const side of ['left','right']){
      const c=h.controllers[side];c.position.set(side==='left'?-.22:.22,height-.30,-.33);
      c.quaternion.set(0,0,0,1);
    }
    x.hold(true,1);d.resumeXR();check(await x.enter(),'entry failed');await show('joined',0);
  }
  if(mode==='enter'){
    await show('read',1);await show('rule',14);await show('rest',15);
  }else{
    if(mode==='bounce'){
      check(await x.leave(),'leave failed');
      check(!x.state().presenting,'still in VR');
      d.loops[0](1);record('returned');
    }
    for(const [tag,n] of [['read',1],['rule',15],['rest',30]]){
      if(mode==='bounce')d.loops[0](1+(n+.25)*1000/hz);else d.stop(k+n);
      check(g.clock().steps===k+n,'flat step count '+tag);record(tag);
    }
  }
  return {rows,keys:d.history.keys,moves:d.history.moves,steps:d.history.steps,phases:d.history.phases,device:h.name};
}

export function checkHide(row,release,mode){
  const {rows,steps}=row,old=release.game===cased.game&&mode!=='keys';
  eq([row.release,row.served,row.mode,row.device,row.errors],[release,release.js,mode,'Meta Quest 3',[]]);
  eq(row.query,{mode:'live',tier:'quest',seed:83,sound:0});
  eq([row.keys,row.phases,row.moves,steps.length],[[],['night'],hidden-1,(hidden-1)/period+3]);
  q(row.requests.every(x=>x.status===200&&x.method==='GET'&&!x.rejected));
  eq(row.requests.filter(x=>x.key===release.asset).map(x=>x.hash),[release.js]);
  eq(rows.map(x=>x.tag),['approach','inside',...mode==='keys'?[]:['joined'],...mode==='bounce'?['returned']:[],'read','rule','rest']);
  const where={approach:-1,inside:0,joined:0,returned:0,read:1,rule:period,rest:2*period};
  for(const r of rows){
    const k=hidden+where[r.tag],xr=r.tag==='joined'||(k>hidden&&mode==='enter');
    const lit=k<=hidden||old;
    eq([r.k,r.t,r.phase,r.hidden],[k,Math.floor((k-1)/period)/4,k<hidden?'entering':'hidden',19]);
    eq([r.torch,r.beam,r.rules],[lit,lit,k<hidden+period||old]);
    eq([r.source,r.eyes,r.down,r.wish],xr?['VR sticks and hands',2,[['left',0],['right',0]],lit]:['keyboard and mouse',0,[],null]);
    if(k>=hidden)eq(r.pose.slice(0,2),rows[1].pose.slice(0,2));
  }
  eq(steps.slice(-3).map(s=>[s[0],s[1],s[5]]),[[1290,21.5,true],[1305,21.75,old],[1320,22,old]]);
  return {mode,before:digest(steps.slice(0,-2)),history:digest(steps),rows};
}

async function main(){
  const [dir,id,mode,out,...rest]=process.argv.slice(2);
  q(!rest.length&&['enter','bounce','keys'].includes(mode));eq(dirname(resolve(out)),resolve('out/work'));
  const {m,hide,release}=await route(dir,id),{hz,pkg}=m;
  const k=hide.changes.find(x=>x[1]==='hidden')[0];eq([k,hz,m.period,m.data.rules.stage.hide.lightOff],[hidden,60,period,true]);
  const iwer=read('node_modules/iwer/build/iwer.min.js'),errors=[],size={width:480,height:240};
  const srv=await serve(pkg.files,'/'),browser=await launch(),query={mode:'live',tier:'quest',seed:83,sound:0};
  const record={release,mode,query,iwer:sha(iwer),version:browser.version(),errors,requests:srv.requests,route:hide.stats.commands};
  try{
    const ctx=await browser.newContext({viewport:size,deviceScaleFactor:1,serviceWorkers:'block'});
    await ctx.route('**/*',a=>{
      const r=a.request(),why=admit(r.url(),srv.origin,'/',r.method());
      if(!why)return a.continue();errors.push(why);return a.abort();
    });
    await ctx.routeWebSocket('**/*',s=>{errors.push('socket');return s.close();});
    const p=await ctx.newPage();
    p.on('pageerror',e=>errors.push(String(e)));p.on('requestfailed',r=>errors.push(r.url()));
    p.on('console',e=>{if(e.type()==='error')errors.push(e.text());});
    await p.addInitScript(watch);
    await p.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
    const req=p.waitForResponse(srv.url+release.asset,{timeout:90000});
    eq((await p.goto(srv.url+'?'+new URLSearchParams(query),{timeout:90000})).status(),200);
    record.served=sha(await(await req).body());eq(record.served,release.js);
    await p.waitForFunction(()=>!!window.__game,null,{timeout:60000});await p.evaluate(()=>window.__game.ready);
    const info=await p.evaluate(()=>window.__game.info());record.card=info.gl.card;eq(info.commit,id.slice(0,7));
    eq(await p.evaluate(title),[true,'statue',true,0]);await p.keyboard.press('Enter');
    await p.waitForFunction(()=>window.__game.night()?.phase==='night');
    await p.evaluate('window.__reading=('+reading+');void 0');
    await p.evaluate(begin,{commands:hide.commands,hz,size,fixture:null,old:false});
    Object.assign(record,await p.evaluate(cross,{mode,k,height:m.data.rules.hand.eye,hz}));await ctx.close();
  }finally{await browser.close();await srv.close();}
  pkg.site.clean();const raw=JSON.stringify(record)+'\n';write(out,gzipSync(raw,{level:9}),{flag:'wx'});
  const b=read(out);eq(gunzipSync(b).toString(),raw);
  for(const {tag,k,source,phase,torch,beam,rules} of record.rows)console.log(tag,k,source,phase,torch,beam,rules);
  const result=checkHide(JSON.parse(raw),release,mode);
  console.log('H20 EDGE',mode,id,result.before,result.history,sha(b));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)await main();
