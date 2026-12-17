// R431: does a mouse click take the object named on the last picture?
// node tools/lib/grab-desktop-check.mjs COMPILED_GAME NEW_TAG [--cases still,run,...] [--photos] [--small]
// Add --through for a continuous route. still,run go to the dock; short,edge
// compare clicks before the first Workshop offer, without another item nearby.
// Add --preview259 for the archived drag-only desktop build instead of dist.
// Fresh pages. Controlled feet, gaze and frame times. No fake source, item placement,
// direct grab, rule change or inventory writes. The tins have to fly and land.
// 0: matched prompts. 2: substitution or pickup with no offer. 1: incomplete.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';
const {positionals,values}=parseArgs({allowPositionals:true,options:{
  cases:{type:'string'},photos:{type:'boolean'},small:{type:'boolean'},through:{type:'boolean'},preview259:{type:'boolean'}
}});
assert.equal(positionals.length,2);
const [root,tag]=positionals;
assert(/^[a-z0-9-]+$/i.test(tag));
const base=path.resolve(root),folder=path.resolve('out/work/grab-desktop-'+tag);
const read=p=>fs.readFileSync(path.resolve(base,p));
const load=p=>import(pathToFileURL(path.resolve(base,p)).href);
const git=(...a)=>execFileSync('git',a,{encoding:'utf8',cwd:base}).trimEnd();
const sha=b=>createHash('sha256').update(b).digest('hex');
const close=(a,b,eps=1e-8)=>assert(Math.abs(a-b)<eps,'expected '+b+', observed '+a);
const {serve,launch,openGame,ROOT}=await load('tools/lib/harness.mjs');
const {framesCtx,framesOf}=await load('tools/play-lib.mjs');
const {BODY_DT:dt,BODY_PER_RULE:bpr}=await load('src/core/time.js');
assert.equal(base,ROOT);
const packet=values.preview259?await import('./grab-preview-frame.mjs'):null;
const current=git('rev-parse','HEAD'),revision=packet?.revision??current;
const short=packet?revision.slice(0,7):git('rev-parse','--short','HEAD'),tree=git('rev-parse',revision+'^{tree}');
const script=packet?.script??('assets/'+fs.readdirSync(path.join(base,'dist/assets')).find(x=>/^index-.*\.js$/.test(x)));
const source=p=>JSON.parse(packet?git('show',revision+':'+p):read(p));
const hash=packet?.hash??sha(read('dist/'+script)),map=source('data/map.json'),rules=source('config/rules.json');
const archive=packet?.verify();
const clean=()=>{
  assert.equal(git('rev-parse','HEAD'),current);
  assert.equal(git('status','--porcelain','--','src','data','config','public','index.html','tools/play-lib.mjs','tools/lib/harness.mjs','vite.config.js'),'');
  if(packet){
    assert(!values.through);
    git('diff','--exit-code',revision,'--','tools/lib/harness.mjs','tools/play-lib.mjs','src/core/time.js');
  }else assert.equal(sha(read('dist/'+script)),hash);
};
clean();
const names=['N3','N7'],things=names.map(c=>map.noise.find(o=>o.code===c)),[bottle,tin]=things;
const words=(verb,o)=>'Click: '+verb+' '+o.throw+' ('+o.name+')';
const size=values.small?{width:640,height:360}:{width:1280,height:720},seed=1,tier='desktop';
const initial=[38.55,7.55,tin.x,tin.y,.15];
const landing=[11.527474581506537,8.290028221488296],sendX=10.035610657656942;
const send=[sendX,landing[1],...landing,rules.hand.eye+(landing[0]-sendX)*Math.tan(-.9)];
const stands={far:[10.513737290753268,7.4950141107441475],near:[11.113737290753267,8.095014110744147]};
const run=['ShiftLeft','KeyA'];
const cases={still:[],run,walk:['KeyA'],sneak:['ControlLeft','KeyA'],first:run,later:run,near:[],break:[...run,'KeyW']};
if(packet)cases.release=run;
if(values.through){cases.short=[];cases.edge=[];}
const wanted=(values.cases??(values.through?'still,run':'still,run,walk,sneak,first,later,near,break')).split(',');
assert(wanted.length&&wanted.every(k=>Object.hasOwn(cases,k))&&new Set(wanted).size===wanted.length);
if(values.through)assert(wanted.every(k=>['still','run','short','edge'].includes(k)));
const fixture=values.through?{through:true}:{initial,send,landing,stands};
const report={scope:'One controlled desktop crossing; not an estimate of frequency or a headset test.',
  revision,tree,script,hash,seed,tier,size,...fixture,archive,dt,bpr,wanted,rows:[],complete:false};
const save=()=>fs.writeFileSync(path.join(folder,'trace.json'),JSON.stringify(report,null,2)+'\n');
fs.mkdirSync(folder);save();
const browser=await launch(),server=packet?await packet.serve():await serve({dist:true});
// Some local builds omit Vite's copy of public/. Serve the originals, not an
// index.html fallback, without editing the linked source or staging directory.
const assets=packet?null:fs.realpathSync(path.join(base,'public'));
async function trial(name){
  const keys=cases[name],start=stands[['near','break'].includes(name)?'near':'far'];
  const stand=[...start,bottle.x,bottle.y,.25];
  const row={name,keys,stand:values.through?null:stand,bad:[],snapshots:[],photos:{},files:0};report.rows.push(row);save();
  let served;
  const ctx=framesCtx({browser:{newPage:async opts=>{
    const p=await browser.newPage(opts);
    p.on('response',r=>{
      if(r.url()===server.url+script)served=r;
      if(r.status()>=400)row.bad.push([r.url(),r.status()]);
    });
    p.on('requestfailed',r=>row.bad.push([r.url(),r.failure()?.errorText]));
    await p.route('**/*',async route=>{
      const req=route.request(),url=new URL(req.url());
      if(url.origin!==new URL(server.url).origin||req.method()!=='GET')return route.abort();
      const key=decodeURIComponent(url.pathname).slice(1);
      if(packet){
        if(key.startsWith('packs/'))row.files++;
        return route.continue();
      }
      if(key===''||key.startsWith('assets/'))return route.continue();
      const file=path.resolve(assets,key);
      if(!file.startsWith(assets+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()||
         !fs.realpathSync(file).startsWith(assets+path.sep))return route.abort();
      row.files++;
      return route.fulfill({path:file});
    });
    return p;
  }}});
  const {page,frame=page,info,errors}=await (packet?.open??openGame)(ctx.browser,server.url,{mode:'live',tier,seed},size);
  const G=(fn,x)=>frame.evaluate(fn,x),frames=framesOf({G});
  row.errors=errors;
  try {
    assert.equal(info.tier,tier);assert.equal(info.commit,short);
    assert(served?.ok());assert.equal(sha(await served.body()),hash);
    if(packet){
      // The saved version predates starts.key. The adapter waits for g.ready;
      // use its actual title and verify the first trusted click starts the night.
      assert(await G(()=>window.__game.screen().title&&!window.__game.screen().settings.open&&!document.getElementById('opening')));
    }else await frame.waitForFunction(()=>window.__game.screen().starts.key);
    await page.mouse.move(size.width/2,size.height/2);
    await G(()=>{
      const g=window.__game;
      window.__frames.inc=0;g.holdAt(0);
      const t=window.__pick={events:[],sounds:[]};
      for(const type of ['keydown','keyup','mousedown','mouseup'])addEventListener(type,e=>{
        t.events.push({type,key:e.code??e.button,canvas:e.target===document.querySelector('#view'),
          trusted:e.isTrusted,repeat:!!e.repeat,step:g.clock().steps,prompt:g.screen().prompt});
      },true);
      g.onSounds((sounds,_,session)=>{
        t.body=session.body;
        t.sounds.push(...sounds.filter(o=>['knocked','landed','steps'].includes(o.what)));
      });
    });
    if(packet){
      await page.mouse.click(24,24);
      await page.mouse.move(size.width/2,size.height/2);
    }
    else await page.keyboard.press('Enter');
    await frames.wait(2);
    await frame.waitForFunction(()=>{const m=window.__game.mouse();return m.locked||m.free;});
    row.mouse=await G(()=>window.__game.mouse());
    if(packet)assert(row.mouse.free&&!row.mouse.locked&&!row.mouse.can&&!row.mouse.dragging);
    else assert(row.mouse.locked&&!row.mouse.free);
    assert.deepEqual(await G(()=>{const n=window.__game.night();return [n.phase,n.seed,n.step,n.player.holding];}),['night',seed,0,null]);
    const place=async a=>assert(await G(a=>window.__game.put(...a),a),'stand '+a);
    const click=async()=>{await page.mouse.down();await page.mouse.up();};
    const step=async n=>{
      const before=await G(()=>{const g=window.__game;g.holdAt();return g.clock().steps;});
      await frames.on((n+.0625)*dt);
      assert.equal(await G(()=>window.__game.clock().steps),before+n);
    };
    const hold=async target=>{
      await G(k=>window.__game.holdAt(k),target);
      await frames.on(.95);
      assert.equal(await G(()=>window.__game.night().step),target);
    };
    const snap=async (stage,photo=false)=>{
      const a=await G(stage=>{
        const g=window.__game,n=g.night(),screen=g.screen(),things=g.things(),b=window.__pick.body;
        const shown=[...document.querySelectorAll('#screens > div')].filter(o=>o.textContent===screen.prompt&&o.offsetHeight>0);
        const rect=shown.length===1?shown[0].getBoundingClientRect():null;
        const obj=things.makers.filter(o=>['N3','N7'].includes(o.code)).map(o=>({
          code:o.code,x:o.x,z:o.z,as:o.as,drawn:o.drawn,take:o.take,broken:b.makers[o.i].broken
        }));
        const s=b.state;
        return {stage,phase:n.phase,brain:n.brain,step:n.step,body:s.steps,clock:g.clock(),at:[s.x,s.z],look:g.look(),pace:s.pace,
          holding:n.player.holding,hand:things.hand,drawn:things.makers.filter(m=>m.drawn==='in the hand').map(m=>m.code),
          prompt:screen.prompt,dom:rect?shown[0].innerText:null,visible:!!rect&&rect.x>=0&&rect.y>=0&&rect.right<=innerWidth&&rect.bottom<=innerHeight,
          torch:s.torch,obj};
      },stage);
      row.snapshots.push(a);save();
      assert.equal(a.phase,'night');assert(!a.brain&&a.torch);
      assert.deepEqual(a.obj.map(m=>m.code),names);
      assert.deepEqual(a.drawn,a.holding?[a.holding]:[]);
      if(a.holding){
        const item=a.obj.find(m=>m.code===a.holding);assert(item&&!item.broken&&a.hand);
        close(a.hand.at[0],item.x);close(a.hand.at[2],item.z);
        assert.equal(a.hand.carries,item.as==='copy'?item.code:null);
      }else assert.equal(a.hand,null);
      if(a.prompt){assert(a.visible);assert.equal(a.dom,a.prompt);}
      if(photo&&values.photos){
        const image=await page.screenshot({type:'jpeg',quality:96,timeout:60000});
        assert.equal(await G(()=>window.__game.clock().steps),a.clock.steps);
        const file=name+'-'+stage+'.jpg';
        fs.writeFileSync(path.join(folder,file),image,{flag:'wx'});
        row.photos[stage]={file,bytes:image.length,sha:sha(image)};save();
      }
      return a;
    };
    if(values.through){
      const {runThrough}=await import('./grab-route-plan.mjs');
      const entry=['short','edge'].includes(name)?name:null;
      return await runThrough({base,page,G,size,row,save,click,snap,move:name==='run',entry,seed,dt});
    }
    await place(initial);await hold(1);
    const home=await snap('home',name==='still');
    assert.equal(home.body,1);assert.equal(home.prompt,words('pick up',tin));
    await click();await step(1);
    const picked=await snap('carrying',name==='still');
    assert.equal(picked.holding,'N7');assert.equal(picked.prompt,words('throw',tin));
    await place(send);await step(1);await click();await step(1);
    const flight=await snap('flight',name==='still');
    assert.equal(flight.holding,null);close(flight.look.pitch,-.9);
    assert(flight.obj[1].x>sendX&&flight.obj[1].x<landing[0]);
    await hold(4);
    const landed=await snap('landed',name==='still');
    assert.equal(landed.body,1+3*bpr);assert.equal(landed.holding,null);
    assert.equal(landed.obj[1].drawn,'where it landed');
    close(landed.obj[1].x,landing[0]);close(landed.obj[1].z,landing[1]);
    await place(stand);await hold(5);
    const before=await snap('offer',true);
    assert.equal(before.body,1+4*bpr);assert.equal(before.prompt,words('pick up',bottle));
    assert.equal(before.holding,null);assert.deepEqual(before.at,start);
    assert(before.obj.every(m=>!m.broken&&Math.hypot(start[0]-m.x,start[1]-m.z)<=m.take));
    const down=async()=>{for(const k of keys)await page.keyboard.down(k);};
    const up=async()=>{for(const k of keys.slice().reverse())await page.keyboard.up(k);};
    let offer=before;
    if(name==='first')await click();
    if(name==='release')await page.mouse.down();
    await down();
    if(name==='later'||name==='release'){
      await step(1);await up();offer=await snap('moved',true);
      assert.equal(offer.holding,null);assert.equal(offer.prompt,words('pick up',tin));
    }
    if(name==='release'){
      assert(await G(()=>window.__game.mouse().dragging));await page.mouse.up();
    }else if(name!=='first')await click();
    await step(1);
    if(name!=='later'&&name!=='release')await up();
    const after=await snap('result',true);
    assert.equal(after.body-offer.body,1);assert.equal(after.clock.steps-offer.clock.steps,1);
    assert.deepEqual(after.look,before.look);
    const pace=!keys.length?'still':name==='sneak'?'sneak':name==='walk'?'walk':'run';
    const distance=Math.hypot(after.at[0]-start[0],after.at[1]-start[1]);
    close(distance,pace==='still'?0:rules.player[pace]*dt);
    assert.equal(after.pace,offer!==before?'still':pace);
    assert(after.holding!==null,'empty after the click; inspect trace');
    assert.equal(after.prompt,words('throw',things.find(o=>o.code===after.holding)));
    const announced=things.find(o=>offer.dom===words('pick up',o))?.code;
    assert(announced);
    row.result={announced,held:after.holding,substitution:announced!==after.holding,
      distance,broken:after.obj.filter(m=>m.broken).map(m=>m.code)};
    await hold(7);
    const settled=await snap('settled');
    assert.equal(settled.holding,after.holding);assert.deepEqual(settled.at,after.at);
    const {events,sounds}=await G(()=>{const t=window.__pick;return {events:t.events,sounds:t.sounds};});
    Object.assign(row,{events,sounds});save();
    assert(events.every(e=>e.trusted&&!e.repeat));
    const buttons=events.filter(e=>e.type.startsWith('mouse'));
    if(packet){
      row.start=buttons.splice(0,2);
      assert.deepEqual(row.start.map(e=>[e.type,e.key]),[['mousedown',0],['mouseup',0]]);
      assert.equal(events.filter(e=>e.key==='Enter').length,0);
    }
    assert.deepEqual(buttons.map(e=>[e.type,e.key]),Array.from({length:3},()=>[['mousedown',0],['mouseup',0]]).flat());
    assert(buttons.every(e=>e.canvas));
    for(const e of buttons.slice(-2)){
      const shown=name==='release'&&e.type==='mousedown'?before:offer;
      assert.equal(e.step,shown.clock.steps);assert.equal(e.prompt,shown.dom);
    }
    const motion=events.filter(e=>e.key!=='Enter'&&e.type.startsWith('key'));
    assert.deepEqual(motion.map(e=>e.key),[...keys,...keys.slice().reverse()]);
    assert(motion.slice(0,keys.length).every(e=>e.type==='keydown'&&e.step===before.clock.steps));
    if(keys.length){
      assert.equal(events.indexOf(buttons.at(-1))<events.indexOf(motion[0]),name==='first');
      assert.equal(events.indexOf(buttons.at(-2))<events.indexOf(motion[0]),name==='first'||name==='release');
    }
    assert.deepEqual(sounds.filter(s=>s.what==='landed').map(s=>s.thing),['N7']);
    assert.deepEqual(sounds.filter(s=>s.what==='knocked'&&names.includes(s.thing)).map(s=>s.thing),row.result.broken);
    if(packet){
      // This is a look gesture, not another throw. Verify the event in the frame
      // and the actual yaw afterwards; do not emulate it with a direct turn.
      await G(()=>{
        window.__pick.drag=[];
        addEventListener('mousemove',e=>window.__pick.drag.push([e.movementX,e.movementY,e.buttons,e.isTrusted]),true);
      });
      const pixels=30;
      await page.mouse.down();await page.mouse.move(size.width/2+pixels,size.height/2);await page.mouse.up();
      await step(1);
      row.drag=await G(()=>{
        const g=window.__game,t=window.__pick;
        return {motion:t.drag,events:t.events.slice(-2),mouse:g.mouse(),look:g.look(),held:g.night().player.holding,
          drawn:g.things().makers.filter(m=>m.drawn==='in the hand').map(m=>m.code),prompt:g.screen().prompt};
      });
      assert.deepEqual(row.drag.motion,[[pixels,0,1,true]]);
      assert.deepEqual(row.drag.events.map(e=>[e.type,e.canvas,e.trusted]),[['mousedown',true,true],['mouseup',true,true]]);
      assert(row.drag.mouse.free&&!row.drag.mouse.dragging&&!row.drag.mouse.locked);
      const scale=git('show',revision+':src/game/input.js').match(/function makeKeyboardMouse\(canvas, \{ look = ([.\d]+)/);
      assert(scale);close(row.drag.look.yaw-settled.look.yaw,-pixels*Number(scale[1])*rules.stage.settings.mouse.first);
      close(row.drag.look.pitch,settled.look.pitch);
      assert.equal(row.drag.held,settled.holding);assert.deepEqual(row.drag.drawn,[settled.holding]);
      assert.equal(row.drag.prompt,settled.prompt);
    }
    assert.deepEqual(row.bad,[]);assert.deepEqual(errors,[]);assert(row.files>0);
    row.complete=true;
    console.log(name,JSON.stringify(row.result),'click step',offer.body,'result',after.body,'files',row.files);
  }finally{save();await page.close();}
}
try{
  for(const name of wanted)await trial(name);
  clean();
  if(packet)assert.deepEqual(packet.verify(),archive);
  const comparable=r=>r.snapshots.filter(a=>a.stage==='offer').map(({clock,...state})=>state);
  for(const r of report.rows)for(const s of report.rows)if(r.stand[0]===s.stand[0])assert.deepEqual(comparable(r),comparable(s));
  report.substitutions=report.rows.filter(r=>r.result.substitution).map(r=>r.name);
  const inputs=report.rows.filter(r=>r.result.entry);
  if(inputs.length){
    for(const r of inputs)for(const s of inputs){
      const path=t=>t.snapshots.map(a=>[a.stage,a.body,a.at,a.look,a.pace]);
      assert.deepEqual(path(r),path(s));
    }
    report.unoffered=inputs.filter(r=>r.result.unoffered).map(r=>r.name);
    console.log('Pickups without an offer:',report.unoffered);
  }
  report.complete=true;save();
  console.log(revision,hash,report.rows.length,'finished; substitutions:',report.substitutions);
  if(report.substitutions.length||report.unoffered?.length)process.exitCode=2;
}catch(e){report.incomplete=String(e);save();throw e;}
finally{await browser.close();await server.close();}
