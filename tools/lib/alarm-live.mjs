// R516. node tools/lib/alarm-live.mjs hold|retake NEW_DIRECTORY
// Run with no parameters to print the two command and program hashes.
// No navigation, job state, answer bit, or engine clock is set in the page.
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {join,resolve,dirname} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gzipSync} from 'node:zlib';
import {serve,admit} from './static-night-package.mjs';
import {openGame,launch} from './harness.mjs';
import {sha,hash} from './listener-walk.mjs';
import {space,driver} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {compile} from './stride-live.mjs';
import {target} from './tablet-guard-target.mjs';
import {route,query,eye,modes} from './alarm-route.mjs';

const eq=assert.deepEqual;
async function play({rows,photos,labels}){
  const X=window.__gameXR,G=window.__game,H=window.__headset;
  const L=H.controllers.left,R=H.controllers.right;
  const before=G.night(),beats=[],log=[],shots=[];
  const xyz=q=>[q.x,q.y,q.z],rot=q=>[...xyz(q),q.w];
  const pad=c=>{const g=c.inputSource.gamepad;return {pos:xyz(c.position),rot:rot(c.quaternion),
    axes:[...g.axes],buttons:g.buttons.map(b=>b.value)};};
  const check=(v,n)=>{if(!v)throw Error(n);};
  function apply(a){
    H.position.set(...a.head.slice(0,3));H.quaternion.set(...a.head.slice(3));
    for(const [c,r] of [[L,a.left],[R,a.right]]){
      c.position.set(...r.pos);c.quaternion.set(...r.rot);c.updateAxes('thumbstick',...r.axes.slice(2));
      for(const [key,i] of [['trigger',0],['squeeze',1],['thumbstick',3],[c===L?'x-button':'a-button',4]])
        c.setButtonValueImmediate(key,r.buttons[i]);
    }
  }
  // A rules beat is after the decision, before the next body step.
  G.onSounds((sounds,events,s)=>{
    const n=s.night,b=s.body.state;
    beats.push(structuredClone({t:n.t,rule:n.step,step:b.steps,prev:b.phase,x:b.x,z:b.z,
      input:s.inputs.at(-1),sounds,events,room:s.state().player.room,node:n.P.node,
      fixing:n.P.fixing,fire:n.F.fire,jobs:n.jobs,
      actors:n.C.map(c=>[c.id,c.awake,c.mode,c.node,c.knowsHide,c.heardHide,c.heardAt,c.sees])}));
  });
  let first=null,t,stop=null;
  try{
    check(before.phase==='title'&&before.night===0,'not title');
    apply(rows[0]);X.hold(true,1);check(await X.enter(),'no XR');
    for(const [i,a] of rows.entries()){
      const {n}=a,label=labels[i],save=photos.includes(label);
      apply(a);X.hold(true,n||1);
      // Queue both independent screen reads before the input display.
      // Do not ask for a redraw in place of the moving frame.
      const [time,p,f]=await Promise.all([X.after(n),save?X.probe():null,save?X.picture('image/png'):null]);
      t=time;
      const shown=G.screen(),state=G.night(),things=state.player?G.things():null;
      const r=structuredClone({i,n,label,head:[...xyz(H.position),...rot(H.quaternion)],left:pad(L),right:pad(R),
        clock:t.step,count:t.counts.pictures,phase:t.phase,nightSteps:t.counts.nightSteps,game:t.game,
        present:t.presenting,views:t.views,light:t.settings.light,source:t.source,seen:t.seen.now,tier:t.tier,
        asked:t.asked,intent:t.intent,wish:t.wish,rig:t.rig,look:t.head,torch:t.torch,pulses:t.way.pulses,
        hand:t.fix.hand,raw:t.hands.inRig.left,gloves:t.hands.drawn,glove:t.hands.gloves,
        panel:t.fix.pieces.J10,grips:things?.grips.filter(q=>q.code==='J10'),
        leaves:things?.leaves,glass:things?.glass,tell:things?.tellLight,
        prompt:t.words.prompt,lines:t.words.promptLines,inside:t.words.prompt?X.promptIn():null,
        tablet:shown.tablet,tabletWords:shown.tabletWords,tabletEyes:t.tablet.eyes,
        tabletOnHand:t.hands.tabletOnHand,said:shown.said,veil:t.veil,state});
      log.push(r);
      if(i===2)first=state;
      if(save){
        const dims=v=>[v.counts.pictures,v.step,v.game.steps,v.phase,v.views,v.words.prompt];
        shots.push({index:i,label,clock:r.clock,step:t.game.steps,frames:[
          {url:f.url,gl:p.eyes,probe:dims(p.state),frame:dims(f.state),unlike:p.unlike}]});
        console.log('Alarm XR',label,t.game.steps,state.t,state.player?.room,state.faults?.[0]?.code,
          state.faults?.[0]?.worked,r.panel?.turn,r.panel?.pressed,r.prompt);
      }
      check(t.presenting&&t.views===2&&t.seen.now==='visible'&&t.wish.hands===2,'lost headset '+i);
      check(t.phase===(i<2?'title':'night'),'interrupted at '+i);
    }
  }catch(e){
    stop={error:String(e),step:t?.game.steps,phase:t?.phase,count:log.length};
    console.log('Alarm XR STOP',JSON.stringify(stop));
  }
  return {device:H.name,before,first,log,beats,shots,stop,final:G.night()};
}
export function scriptFor({rows,photos,labels}){
  return '('+play.toString()+')('+JSON.stringify({rows,photos,labels})+')';
}

async function capture(mode,out){
  const plan=route(mode),code=scriptFor(plan);
  const tag='xr'+mode[0].toUpperCase()+mode.slice(1);
  const owner=read('out/work/slot.lock/who.txt','utf8');
  const pid=new RegExp('lead pid ([1-9][0-9]*); [0-9]+'+tag+' ').exec(owner)?.[1];
  assert(pid,'Use one '+tag+' slot');process.kill(+pid,0);space(16*1024*1024);
  eq(dirname(resolve(out)),resolve('out/work'));eq(realpathSync(dirname(out)),resolve('out/work'));
  const {site,files,summary}=await compile(target.game,target.tree);
  eq(summary,target);
  const iwer=read('node_modules/iwer/build/iwer.min.js');
  eq([sha(iwer),JSON.parse(read('node_modules/iwer/package.json')).version],[driver,'2.9.2']);
  console.log('R516',mode,JSON.stringify(summary),plan.commands,sha(code));
  mkdirSync(out);
  const save=(path,bytes)=>{space(bytes.length);writeFileSync(join(out,path),bytes,{flag:'wx'});};
  const pack=data=>gzipSync(JSON.stringify(data)+'\n',{level:9});
  const failed=[],blocked=[],scripts=[],server=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===server.url+site.asset)scripts.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Alarm XR'))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript({content:iwer.toString()+'\n;{const h=new IWER.XRDevice(IWER.metaQuest3,{stereoEnabled:true});h.installRuntime({forceInstall:true});window.__headset=h;}'});
      await page.route('**/*',r=>{
        const q=r.request(),why=admit(q.url(),server.origin,'/',q.method());
        if(!why)return r.continue();
        blocked.push([q.url(),why]);return r.abort();
      });
      return page;
    }};
    const {page,info,errors}=await openGame(ctx,server.url,query,{width:2*eye,height:eye});
    eq(scripts.length,1);
    const script=sha(await scripts[0].body()),version=browser.version(),card=info.gl.card;
    eq([script,info.commit],[summary.js,target.game.slice(0,7)]);assert(card.includes('SwiftShader'));
    eq(version,'159.0.8154.6');
    const data=await Promise.race([page.evaluate(code),new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(Error('XR page crashed')));
    })]);
    await browser.close();browser=null;
    const rec={summary,script,version,card,iwer:driver,query,eye,mode,commands:plan.commands,program:sha(code),
      errors,failed,blocked,requests:server.requests,...data};
    const plain=pack({...rec,shots:data.shots.map(({frames,...s})=>({...s,frames:frames.map(({url,...r})=>r)}))});
    save('observations.json.gz',plain);
    console.log('Observations',sha(plain),data.stop);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=pack(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'ticks',
      data.shots.length,'stereo draws',failed,blocked,errors);
    eq([data.stop,errors,failed,blocked],[null,[],[],[]]);
    eq(data.shots.map(s=>s.label),plan.photos);
    eq(data.log.length,plan.rows.length);
    eq(data.final.seed,query.seed);
    console.log('Result',JSON.stringify(data.final.faults),JSON.stringify(data.final.doors));
  }finally{await browser?.close();await server.close();}
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,out,...extra]=process.argv.slice(2);eq(extra,[]);
  if(!mode){
    for(const key of modes){
      const p=route(key),code=scriptFor(p);
      new Function('return '+code);eq(hash(p.rows),p.commands);
      console.log('Ready',key,p.commands,sha(code),p.rows.length,p.photos.length);
    }
  }else await capture(mode,out);
}
