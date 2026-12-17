// Lead QA only: a controlled handlight fixture and ordinary browser input in
// the isolated private iframe. No new production hooks. Stand-ins never hunt.
import fs from 'node:fs';
import {launch,ROOT} from './harness.mjs';
import {preview} from 'vite';
import assert from 'node:assert/strict';
import {RULES_HZ} from '../../src/core/time.js';
// Run from the checkout root. Saved-state verification never starts a server.
// See FLOWS.md for input positions and the separate contrast check.
const w = 'out/work/', expected = process.argv[2], tag = process.argv[3];
assert(/^[a-f0-9]{7,40}$/.test(expected || ''), 'Provide the expected game revision.');
const replay = tag === '--verify';
assert(replay ? process.argv.length === 5 : process.argv.length === 4 && /^[a-zA-Z0-9][a-zA-Z0-9-]*$/.test(tag),
  'Use <revision> <fresh-label> or <revision> --verify <result.json>');
const folder = w + 'QA-preview-aisle-' + expected + '-' + tag, pack = w + 'play-preview';
const read=f=>JSON.parse(fs.readFileSync(f));
const {night,stage}=read('config/rules.json'),j2=read('data/map.json').jobs.find(x=>x.code==='J2');
const at=[42.95,1.60],aisle=[43.65,6.15],target=[42.226,2.2,1.30];
const first=12, seed=6, step=(first+3)*RULES_HZ;
const params=[['wakes.0',1e6],['wakes.1',1e6],['wakes.2',1e6],['jobs.count',1],['jobs.first',first],['jobs.tail',night-first-1],['jobs.jitter',0]];
const record={expected,framed:true,seed,at,aisle,target,metres:Math.hypot(at[0]-aisle[0],at[1]-aisle[1]),params,errors:[],observed:[],checks:[],pass:false};

// Check the states that make the two paired images comparable. Do not infer a
// clear view from this result; evaluate the untouched PNGs separately.
function verify(r) {
  assert.equal(r.expected, expected);
  assert.equal(r.init.info.commit, expected);
  assert.deepEqual([r.init.info.tier, r.init.info.seed, r.init.kind, r.init.frame], ['desktop', seed, 'committed', true]);
  assert.deepEqual([r.seed, r.framed, r.init.drag], [seed, true, true]);
  assert.deepEqual([r.at, r.aisle, r.target, r.params], [at, aisle, target, params]);
  assert.deepEqual(r.errors, []);
  assert.equal(r.checks.length, 11);
  assert(r.checks.every(c => c.ok === true));
  const labels = ['01-before', '02-lift', '03-aisle', '04-aisle-empty', '04-aisle-empty-repeat',
    '05-beam', '06-beam-empty', '06-beam-empty-repeat', '07-back', '08-release', '09-resume', '10-fixed'];
  assert.deepEqual(r.observed.map(o => o.label), labels);
  for (const o of r.observed) {
    assert.deepEqual(o.lit, [], 'Missing or nonempty room light reading: ' + o.label);
    assert.equal(o.sleeping, true);
    assert.deepEqual([o.player.x, o.player.z, o.player.holding, o.mouse.locked], [...at, null, false]);
    assert.equal(o.grips.length, 1);
    assert.equal(o.grips[0].body, 'phone_handset@J2');
    assert.equal(o.light.tells.length, 1);
    assert.equal(o.light.tells[0].code, 'J2');
    assert.equal(o.light.tells[0].colour, o.light.tells[0].set);
    assert.equal(o.fix.code, 'J2');
    // Match the actual mesh as well as the intended colour. On release the
    // work lamp is off, but the small indicator must still show a fault.
    const fixed = o.label === '10-fixed';
    const indicator = o.light.tells[0].colour;
    if (fixed) assert.equal(indicator, '#30d060');
    else {
      assert(o.fix.fixedAt < 0);
      assert(['#ff2a1a', '#400000'].includes(indicator), 'Expected red indicator: ' + o.label);
    }
    const active = !['01-before', '08-release', '10-fixed'].includes(o.label);
    assert.deepEqual([o.player.fixing, o.light.code, o.light.hand, o.light.strength],
      active ? ['J2', 'J2', 'phone_handset@J2', stage.tellLight.hand.candela] : [null, null, null, 0]);
    if (active) {
      assert.equal(o.light.reach, stage.tellLight.hand.reach);
      assert.equal(o.grips[0].inTurn, true);
      assert(o.grips[0].value > 0);
      const [x, y, z] = o.grips[0].at;
      const vector = [o.player.x - x, o.player.eye - y, o.player.z - z];
      const f = stage.tellLight.hand.outFor['phone_handset@J2'] / Math.hypot(...vector);
      assert(vector.every((v, k) => Math.abs(o.light.at[k] - o.grips[0].at[k] - v * f) < .0002));
    } else {
      assert(o.light.at[1] < 0);
      assert.equal(o.grips[0].value, 0);
    }
  }
  const [start, lift, dark, vacant, again, beam, empty, repeat, back, release, resume, done] = r.observed;
  for (const [shown, a, b, on] of [[dark, vacant, again, false], [beam, empty, repeat, true]]) {
    assert.equal(shown.player.flashlight, on);
    assert.equal(shown.statue.shown, true);
    assert.deepEqual([shown.statue.at[0], shown.statue.at[2]], aisle);
    for (const t of [a, b]) {
      assert.equal(t.statue.shown, false);
      for (const key of ['step','look','player','lit','fix','light','grips','prompt']) {
        assert.deepEqual(t[key], shown[key], t.label + ': mismatched ' + key);
      }
    }
  }
  assert.deepEqual(dark.look, beam.look);
  assert.notDeepEqual(dark.look, lift.look);
  for (const key of ['yaw', 'pitch']) assert(Math.abs(back.look[key] - lift.look[key]) < .003);
  assert.equal(back.player.flashlight, false);
  assert.equal(start.fix.worked, 0);
  const samples = [start, lift, dark, beam, back, resume, done];
  assert(samples.slice(1).every((x, i) => x.fix.worked > samples[i].fix.worked));
  assert.equal(release.fix.worked, back.fix.worked);
  assert.equal(done.fix.worked, j2.secs);
  assert(done.fix.fixedAt >= 0);
}

if (replay) {
  const saved = read(process.argv[4]);
  assert.equal(saved.pass, true);
  verify(saved);
  console.log('J2 saved states verified. Check the PNG pairs separately.');
  process.exit(0);
}
assert(fs.existsSync(pack + '/index.html'), 'Prepare the private preview first.');
assert(!fs.existsSync(folder));fs.mkdirSync(folder);
const save=()=>fs.writeFileSync(folder+'/result.json',JSON.stringify(record,null,2));
const check=(label,ok)=>{record.checks.push({label,ok:!!ok});console.log(label,ok?'OK':'FAIL');save()};
const server=await preview({root:ROOT,configFile:false,logLevel:'error',build:{outDir:pack},preview:{host:'127.0.0.1',port:4193,strictPort:true,cors:true,headers:{'Access-Control-Allow-Origin':'*'}}});
const browser=await launch();
const page=await browser.newPage({viewport:{width:960,height:540},deviceScaleFactor:1});
page.setDefaultTimeout(100000);
page.on('pageerror',e=>record.errors.push(e.message));page.on('console',m=>{if(m.type()==='error')record.errors.push(m.text().slice(0,210))});
page.on('requestfailed',r=>record.errors.push(r.failure()?.errorText));
page.on('response',r=>{if(r.status()>=400)record.errors.push([r.status(),r.request().resourceType()])});
try {
 await page.setContent('<!doctype html><body style="margin:0"><iframe sandbox="allow-scripts" style="display:block;border:0;width:100vw;height:100vh" src="'+server.resolvedUrls.local[0]+'?tier=desktop&amp;seed='+seed+'"></iframe></body>');
 const game=page.frames().find(f=>f!==page.mainFrame());
 const G=(f,x)=>game.evaluate(f,x);
 await game.waitForFunction(()=>window.__game?.screen?.()?.title&&window.__game.clock().pictures>0&&!document.getElementById('opening'),null,{timeout:150000});
 const init=record.init=await G(()=>({frame:self!==top,info:window.__game.info(),kind:document.documentElement.dataset.controls,drag:document.body.innerText.includes('Drag with the left mouse button')}));
 assert(init.frame&&init.drag&&init.kind==='committed');assert.deepEqual([init.info.commit,init.info.tier,init.info.seed],[expected,'desktop',seed]);
 assert(await G(args=>args.every(([p,v])=>window.__game.set(p,v)),params));
 const present=async()=>{
  await G(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))));
 };
 const advance=async n=>{
  const to=await G(n=>window.__game.holdAt(window.__game.night().step+n),n);
  await game.waitForFunction(n=>window.__game.night().step>=n,to);
  await present();assert.equal(await G(()=>window.__game.night().step),to);
 };
 const snap=async(label,photo=true)=>{
  const q=await G(()=>{
   const a=window.__game,n=a.night(),t=a.things(),lamp=t.tellLight;
   return {step:n.step,lit:n.lit,player:n.player,look:a.look(),fix:n.faults.find(f=>f.code==='J2'),
    grips:t.grips.filter(g=>g.code==='J2'),light:{...lamp,tells:lamp.tells.filter(u=>u.code==='J2')},mouse:a.mouse(),
    prompt:a.screen().prompt,statue:a.screen().creatures[0],sleeping:n.creatures.every(c=>!c.awake)};
  });
  record.observed.push({label,...q});save();
  assert.deepEqual(q.lit,[]);assert(q.sleeping);assert.equal(q.grips.length,1);assert.equal(q.light.tells.length,1);
  assert.equal(q.light.tells[0].colour,q.light.tells[0].set);
  if(photo)await page.screenshot({path:folder+'/'+label+'.png',type:'png'});
  console.log(label,q.step,q.player.fixing,q.fix?.worked,q.look,q.player.flashlight,q.light.hand);
  return q;
 };
 const off=q=>q.light.hand===null&&q.light.code===null&&q.light.strength===0&&q.light.at[1]<0;
 const held=q=>{
  const g=q.grips[0],l=q.light,eye=[q.player.x,q.player.eye,q.player.z],dist=stage.tellLight.hand.outFor['phone_handset@J2'];
  const d=eye.map((v,k)=>v-g.at[k]),m=Math.hypot(...d);
  return q.player.fixing==='J2'&&g.inTurn&&l.hand==='phone_handset@J2'&&l.strength===stage.tellLight.hand.candela&&
   l.at.every((v,k)=>Math.abs(v-g.at[k]-dist*d[k]/m)<.0002)&&q.player.holding===null&&
   q.player.x===at[0]&&q.player.z===at[1]&&q.fix.fixedAt<0;
 };
 // Start with a real click. Timing and pose are set by the same test interface
 // as handlight; E, F and the look changes below are real key and mouse events.
 await page.mouse.click(480,270);
 await game.waitForFunction(()=>window.__game.screen().phase==='night'&&window.__game.night().step>1);
 const began=await G(()=>window.__game.night());
 check('Fresh office, flashlight on, empty hands',began.player.room==='office'&&began.player.holding===null&&began.player.flashlight);
 assert.equal(began.seed,seed);assert(began.step<step);
 await G(n=>window.__game.holdAt(n),step);
 await game.waitForFunction(n=>window.__game.night().step===n,step,{timeout:180000});
 assert(await G(p=>window.__game.put(...p),[...at,...target]));
 await page.keyboard.press('KeyF');await advance(2);
 const start=await snap('01-before');
 check('J2 offered with no hand light',start.prompt.includes(j2.fix)&&start.fix.fixedAt<0&&!start.player.flashlight&&off(start));
 await page.keyboard.down('KeyE');await advance(3);
 const pickup=await snap('02-lift');
 check('Real E lifts the one handset and lights the grip',held(pickup)&&!pickup.player.flashlight&&pickup.fix.worked>0&&pickup.grips[0].value>0);
 assert(await G(p=>window.__game.stand('statue',...p),[...aisle,...at]));
 const drag=async(dx,dy)=>{
  assert(Math.abs(dx)<900&&Math.abs(dy)<480);
  const ax=480-Math.round(dx/2),ay=270-Math.round(dy/2);
  await page.mouse.move(ax,ay);await page.mouse.down();await page.mouse.move(ax+dx,ay+dy,{steps:5});await page.mouse.up();
 };
 const sensitivity=.0022*stage.settings.mouse.first;
 const dx=Math.round((pickup.look.yaw-2.95)/sensitivity),dy=Math.round((pickup.look.pitch+.08)/sensitivity);
 record.drag={dx,dy,sensitivity};
 await drag(dx,dy);await advance(2);
 const dark=await snap('03-aisle');
 check('Staff aisle drag keeps the phone grip and progress',held(dark)&&dark.fix.worked>pickup.fix.worked&&Math.abs(dark.look.yaw-2.95)<.003&&Math.abs(dark.look.pitch+.08)<.003&&!dark.player.flashlight);
 const empty=async(label,base)=>{
  assert(await G(()=>window.__game.leaveOut(0,true)));await present();const vacant=await snap(label);
  await present();const again=await snap(label+'-repeat');
  for(const test of [vacant,again]) {
   for(const key of ['player','look','step','lit','fix','light','grips','prompt'])assert.deepEqual(test[key],base[key],label+' '+key);
  }
  assert(await G(()=>window.__game.leaveOut(0,false)));await present();
 };
 await empty('04-aisle-empty',dark);
 await page.keyboard.press('KeyF');await advance(2);
 const bright=await snap('05-beam');
 check('F while working, view stays in the aisle',held(bright)&&bright.player.flashlight&&bright.fix.worked>dark.fix.worked&&bright.look.yaw===dark.look.yaw);
 await empty('06-beam-empty',bright);
 assert(await G(()=>window.__game.stand('statue')));
 await drag(-dx,-dy);await page.keyboard.press('KeyF');await advance(2);
 const back=await snap('07-back');
 check('Look back, beam off, job still moving',held(back)&&!back.player.flashlight&&back.fix.worked>bright.fix.worked&&Math.abs(back.look.yaw-pickup.look.yaw)<.003&&Math.abs(back.look.pitch-pickup.look.pitch)<.003);
 await page.keyboard.up('KeyE');await advance(2);
 const release=await snap('08-release');
 check('Release early does not fix the job or leave the light on',release.fix.fixedAt<0&&release.player.fixing===null&&off(release));
 await page.keyboard.down('KeyE');await advance(2);
 const resume=await snap('09-resume',false);
 check('Resume with E',held(resume)&&resume.fix.worked>release.fix.worked);
 await advance(j2.secs*RULES_HZ+2);await page.keyboard.up('KeyE');await advance(2);
 const done=await snap('10-fixed');
 check('Finished, green and idle',done.fix.fixedAt>=0&&done.light.tells[0].colour==='#30d060'&&off(done)&&done.player.fixing===null);
 check('No unrelated pick up, walking or mouse capture',record.observed.every(o=>o.player.holding===null&&o.player.x===at[0]&&o.player.z===at[1]&&!o.mouse.locked));
 check('No browser errors or resource failures',record.errors.length===0);
 verify(record);
 record.pass=record.checks.every(v=>v.ok);
} catch(e){record.failure=String(e.stack);console.error(record.failure);try{await page.screenshot({path:folder+'/error.png'})}catch{}}
finally{save();await browser.close();await server.close()}
console.log('R392 private frame',record.pass?'PASS':'FAIL',record.checks.filter(c=>c.ok).length,'of',record.checks.length);
process.exitCode=record.pass?0:1;
