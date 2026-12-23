// R603. Two separate launches of the installed game. Start at the title;
// no saved state or hand placements. The controller histories come from
// trolley-pass-play, not from any observation of a rendered enemy.
// node tools/lib/trolley-pass-live.mjs pass|caught|sprint out/work/NEW
import assert from 'node:assert/strict';
import {mkdirSync,readFileSync as read,writeFileSync,realpathSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {driver,space} from './van-xr-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {openGame,launch} from './harness.mjs';
import {serve,admit} from './static-night-package.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {packed,strip} from './tree-xr-live.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {eye} from './court-crate.mjs';
import {candidate,joined,tree,observer as earlier,planFor} from './passage-live.mjs';
import {waitIndices} from './court-xr-live.mjs';
import {pair} from './trolley-pass.mjs';
import {windows} from './trolley-pass-play.mjs';
import {sprint} from './trolley-sprint.mjs';

const eq=assert.deepStrictEqual;
export const layers={hem:'corridor_trolley__plaster',edge:'way edge inside',
  words:'xr words prompt',shell:'xr hide'};
export function itinerary(mode){
  // The fold trial uses every packet of the verified early visit. Store
  // only the approach, hand and control frames; never skip a game step.
  if(mode==='fold'){
    const p=itinerary('pass'),marks=[4544,4718,4760,4791,4792,4875,4895,5131,5178,5238,6015];
    assert(marks.every(k=>p.payload.marks.includes(k)));
    const liveAt=p.timeline.filter(t=>marks.includes(t.k)).map(t=>t.i);
    eq(liveAt.length,marks.length);
    return {...p,mode,payload:{...p.payload,marks,liveAt,inspect:[]}};
  }
  if(mode==='sprint'){
    // Preserve the original two stick releases, all turns, the kneel,
    // and the original first hidden display at 4880. Split only idle
    // holds *after* it for a look at the patrol on the early timetable.
    const p=sprint(),L=p.labels,rows=[],timeline=[],rejoined=[];
    const marks=[L['a-run'],L['b-run'],L.take,L.inside,4895,5131,5178,5238,L.end];
    eq([p.commands,p.slide,L.inside,L.waits,L.end],
      ['a4e263505e0423c3a2040d90a97f6032ab16a4a6519a99338cc8279a0511a4b7',4794,4880,3422,6015]);
    for(const [j,q] of p.rows.entries()){
      const {k,label}=p.timeline[j],from=j>2?k-q.n:0;
      let t=from,total=0;
      const split=marks.filter(x=>from<x&&x<k);
      if(split.length)assert(from>=L.inside);
      for(const u of [...split,k]){
        const n=j>2?u-t:q.n;
        timeline.push({i:rows.length,k:u,label:u===k?label:''});
        rows.push({...q,n});total+=n;t=u;
      }
      rejoined.push({...q,n:total});
    }
    eq(rejoined,p.rows);
    const plan=planFor(mode,{...p,rows,timeline,commands:hash(rows)},marks,L.dark,L.waits);
    const liveAt=timeline.filter(t=>marks.includes(t.k)).map(t=>t.i);
    Object.assign(plan.payload,{liveAt,inspect:[],layers});
    eq([liveAt.length,waitIndices(plan).length],[9,56]);
    return plan;
  }
  assert(['pass','caught'].includes(mode));
  const late=mode==='caught',p=windows(pair()[+late]),L=p.labels;
  eq([p.seed,p.hand,p.cover,p.rows.length,p.commands],[20,'left','H9',late?151:150,late?
    'be49573cfd887ec035a12cf5826ac915ad7abb511be7bb0fdcce4df86906d373':
    'b269fdc6c55f812703b1b3032149d6ba5bb38d74f5d021b4e4d657f7626c0a37']);
  // Extra photographs only at existing ends. In particular, no extra
  // tick at the first rule which considers the player hidden.
  const more=late?[L.stand,L.align,4938]:
    [L.i,L.stand,L.align,4818,4938,5058,5178,5238,5298,5418,5478,5538,L.end];
  const marks=[...p.marks,...more].sort((a,b)=>a-b);
  const plan=planFor(mode,p,marks,L.dark,L.waits);
  eq(waitIndices(plan),Array.from({length:p.opts.leave/hz-1},(_,i)=>i+5));
  eq(plan.rows[5].n,hz);
  eq([L.dark,L.inside,L.end],[2,late?4998:4878,6015]);
  const liveAt=p.timeline.filter(t=>marks.includes(t.k)).map(t=>t.i);
  const inspect=late?[]:[5131,5178,5238];
  for(const k of inspect)assert(marks.includes(k));
  plan.after=[1,3,6,12,18,36,72,84,85,120,179,180,240];
  Object.assign(plan.payload,{after:plan.after,liveAt,inspect,layers});
  return plan;
}

// Observe the Three.js scene before loading the local bundle. The
// only additional intervention is a layer switch on one named mesh only, never a change
// to the actual hiding slot, body, room, lamp, controls or camera.
function locate(){
  const scenes=new Set(),hub=window.__THREE_DEVTOOLS__??=new EventTarget();
  hub.addEventListener('observe',({detail:o})=>{if(o.isScene)scenes.add(o);});
  window.__trolleyLayer=name=>{
    const list=[];
    for(const s of scenes)if(s.getObjectByName('night creatures'))
      s.traverse(o=>{if(o.isMesh&&o.name===name)list.push(o);});
    if(list.length!==1)throw Error(name+' matches '+list.length);
    return list[0];
  };
}

// Browser only, inside photograph(). Every diagnostic is a separate
// draw with NO steps. Remove the figure (not its lights), restore it,
// then remove just one foreground surface and repeat the comparison.
// End each group with the normal picture, both switches restored.
async function inspectLayers(){
  check(r.hide.on&&r.player.hidden==='H9'&&r.phase==='night'&&r.prompt,'not inside');
  for(const [part,name] of Object.entries(layers)){
    const obj=window.__trolleyLayer(name),prior=obj.layers.mask;
    const q={index:s.index,label:part+'-'+s.step,clock:s.clock,step:s.step,part,
      object:{name,prior,visible:obj.visible,order:obj.renderOrder,matrix:obj.matrixWorld.toArray()},
      frames:[]};
    shots.push(q);
    let absent=false;
    try{
      for(const [off,mask] of [[true,false],[true,true],[false,false]]){
        if(off)obj.layers.set(31);else obj.layers.mask=prior;
        if(mask!==absent){
          const count=X.leaveOut(1,mask);absent=mask;
          check(count===s.parts&&count>0,'rig length');
        }
        counter.begin(false);
        const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
        const a=f.state;
        check(a.counts.pictures===p.state.counts.pictures&&a.step===s.clock&&a.game.steps===s.step,'time moved');
        check(obj.layers.mask===(off?2**31:prior),'changed '+name);
        q.frames.push({off,mask,draws:counter.read(),url:f.url,gl:p.eyes,frame:a.counts.pictures,
          head:a.head,rig:a.rig,torch:a.torch,veil:a.veil,hide:a.hide,catch:a.catch,edge:a.way.drawn,words:a.words.promptLines});
      }
    }finally{
      obj.layers.mask=prior;
      if(absent)X.leaveOut(1,false);
    }
    check(JSON.stringify(state)===JSON.stringify(G.night()),'night advanced '+q.label);
  }
}

// Take independent GL readings AND a lossless PNG on the actual packet
// display, particularly the cuts. A frozen redraw is not a substitute.
// In the common exact case store one copy, otherwise keep both.
export function observer(plan){
  let s=earlier(plan);
  const swap=(a,b,n=1)=>{eq(s.split(a).length,n+1,a);s=s.replaceAll(a,()=>b);};
  swap('after,eye,handsAndFloor=false','after,eye,handsAndFloor=false,liveAt,inspect,layers');
  swap("state.creatures[0].id==='statue'","state.creatures[1].id==='lamp'");
  swap("q=>q.id==='statue'","q=>q.id==='lamp'");
  swap('X.headIn(0,','X.headIn(1,',2);swap('X.leaveOut(0,','X.leaveOut(1,',2);
  swap('r.actors?.[0]?.mode','r.actors?.[1]?.mode');
  swap('direct:c.eP,guardNode:n.P.node,',`direct:c.eP,guardNode:n.P.node,h9:n.hideOpen[8],
      track:n.C.map(a=>{
        const at=n.posOf(a),h=s.body.hides[8];
        return {id:a.id,awake:a.awake,mode:a.mode,at,node:a.node,sees:a.sees,knows:a.knowsHide,
          heard:a.heardAt,heardHide:a.heardHide,fromCover:Math.hypot(at[0]-h.x,at[1]-h.z),path:a.dP,direct:a.eP};
      }),`);
  swap('t=await X.after(n);',`const live=i===null||liveAt.includes(i);
    const [display,shot,probe]=await Promise.all([X.after(n),live&&X.picture('image/png'),live&&X.probe()]);
    t=display;`);
  swap('async function photograph(r,label)','async function photograph(r,label,shot,probe)');
  swap('await photograph(r,label);',"check(live,'unplanned photo');await photograph(r,label,shot,probe);");
  const point="check(JSON.stringify(state)===JSON.stringify(G.night()),'night changed during '+label);";
  swap(point,`const a=shot.state;
    check(a.step===r.clock&&a.counts.pictures===r.count&&probe.state.counts.pictures===r.count,'live display');
    s.display={gl:probe.eyes,frame:r.count,identical:shot.url===s.frames[0].url};
    if(!s.display.identical)shots.push({index:s.index,label:'live-'+label,clock:s.clock,step:s.step,part:'live',
      frames:[{mask:false,draws:r.draws,url:shot.url,gl:probe.eyes,frame:r.count,head:a.head,rig:a.rig,
        torch:a.torch,veil:a.veil,hide:a.hide,catch:a.catch,edge:a.way.drawn,words:a.words.promptLines}]});
    if(inspect.includes(s.step)&&r.phase==='night')await (`+inspectLayers.toString()+`)();
    `+point);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye|handsOut)\(/.test(s));
  assert(!/(?:headIn|leaveOut)\([02],/.test(s));
  return s;
}

// R560 local-only transport. Keep an observations-only receipt as
// well as the full record with hashes for the separate lossless eyes.
export async function capture(mode,out,build,plan=itinerary(mode)){
  eq(plan.mode,mode);
  const {query,commands,seed}=plan,code=observer(plan);
  eq(mode==='fold',!!build.summary.copy);
  eq(commands,hash(plan.payload.rows));eq(dirname(resolve(out)),resolve('out/work'));
  eq(realpathSync(dirname(out)),resolve('out/work'));
  const who=read('out/work/slot.lock/who.txt','utf8');
  const pid=/lead pid ([1-9][0-9]*); [0-9]+xrPass[A-Za-z0-9]+ /.exec(who)?.[1];
  assert(pid,'Use the exclusive xrPass slot.');process.kill(+pid,0);
  space(16*1024*1024);
  const {files,site,summary,iwer}=build;
  console.log('Patrol',mode,JSON.stringify(summary),commands,sha(code));
  mkdirSync(out);
  const save=(p,b)=>{space(b.length);writeFileSync(join(out,p),b,{flag:'wx'});};
  const failed=[],blocked=[],scripts=[],rooms=[],srv=await serve(files,'/');
  let browser;
  try{
    browser=await launch();
    const ctx={newPage:async opts=>{
      const page=await browser.newPage({...opts,serviceWorkers:'block'});
      page.on('requestfailed',r=>failed.push([r.url(),r.failure()?.errorText]));
      page.on('response',r=>{if(r.url()===srv.url+site.asset)scripts.push(r);});
      if(mode==='fold')page.on('response',r=>{if(r.url()===srv.url+summary.copy.room)rooms.push(r);});
      page.on('console',m=>{if(m.text().startsWith('Van XR'))console.log(m.text());});
      page.on('pageerror',e=>console.log('page error',String(e)));
      await page.addInitScript(locate);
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
    eq([script,info.commit,info.seed],[summary.js,joined.slice(0,7),seed]);
    let downloaded;
    if(mode==='fold'){
      eq(rooms.length,1);downloaded=sha(await rooms[0].body());
      eq(downloaded,summary.copy.changed);
      console.log('Fold response',downloaded);
    }
    const fault=new Promise((_,reject)=>{
      page.once('pageerror',reject);page.once('crash',()=>reject(new Error('XR page crashed')));
    });
    const data=await Promise.race([page.evaluate(code),fault]);
    const version=browser.version();
    await browser.close();browser=null;
    const rec={summary,script,...(downloaded?{downloaded}:{}),version,card:info.gl.card,iwer:sha(iwer),query,eye,mode,commands,
      program:sha(code),locator:sha(locate.toString()),errors,failed,blocked,requests:srv.requests,...data};
    const plain=packed(strip(rec));save('observations.json.gz',plain);
    console.log('Observed',sha(plain),data.interruption?.result?.reason,data.stop,errors,failed,blocked);
    for(const s of data.shots)await store(s,save,eye);
    const bytes=packed(rec);save('visit.json.gz',bytes);site.clean();
    console.log('Saved',sha(bytes),mode,data.log.length,'packets',data.beats.length,'rules',data.shots.length,'stereo samples');
    console.log('Network',network(rec,build));
  }finally{await browser?.close();await srv.close();}
}

export function load(dir,mode,plan=itinerary(mode)){
  eq(plan.mode,mode);
  const get=f=>{const a=join(dir,f);eq(realpathSync(a),resolve(a));return read(a);};
  const bytes=get('visit.json.gz'),plain=get('observations.json.gz'),v=JSON.parse(gunzipSync(bytes));
  eq([v.mode,v.query,v.iwer,v.eye,v.program,v.commands,v.errors,v.blocked,v.failed,v.stop],
    [mode,plan.query,driver,eye,sha(observer(plan)),plan.commands,[],[],[],null]);
  eq(v.locator,sha(locate.toString()));
  eq([v.summary.game,v.summary.tree,v.script],[joined,tree,v.summary.js]);
  assert(bytes.equals(packed(v))&&plain.equals(packed(strip(v))));
  return {v,plan,visit:sha(bytes),observations:sha(plain)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [mode,dir,...extra]=process.argv.slice(2);eq(extra,[]);assert(dir);
  await capture(mode,dir,await candidate());
  load(dir,mode);
}
