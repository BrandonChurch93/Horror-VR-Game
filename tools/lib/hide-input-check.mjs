// R396 and R414. Playwright uses the actual game keys and the screen as drawn.
// This is not an XR session. One legal placement per case, no position changes
// during the action, and no change to timing, light, enemies or ability to hide.
// From root: node tools/lib/hide-input-check.mjs before|after <unique-run-name>
// before is a negative control, run on a build without either repair.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {serve, launch, openGame, ROOT} from './harness.mjs';
import {framesCtx, framesOf} from '../play-lib.mjs';
import {BODY_HZ} from '../../src/core/time.js';

const [version, name] = process.argv.slice(2);
assert(['before','after'].includes(version) && /^[A-Za-z0-9-]+$/.test(name ?? ''));
const before = version === 'before', folder = path.join(ROOT, 'out/work/hide-input-' + name);
fs.mkdirSync(path.dirname(folder), {recursive:true});
fs.mkdirSync(folder);
const size = {width:1280, height:720}, tier = 'quest';
const report = {version, name, tier, size, hz:BODY_HZ, rows:[], errors:[], pass:false};
const save = () => fs.writeFileSync(path.join(folder,'report.json'), JSON.stringify(report,null,2));
const close = (a,b) => Math.abs(a-b) < 1e-6;
const distance = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1]);
const site = await serve(), browser = await launch();
async function test(code, seed, at, aim, run) {
  const {page, info, errors} = await openGame(framesCtx({browser}).browser, site.url, {mode:'live',seed,tier}, size);
  assert.equal(info.tier,tier);
  const G = (f,arg) => page.evaluate(f,arg), frames = framesOf({G});
  const keys = page.keyboard;
  await G(() => {
    const g = window.__game;
    window.__frames.inc = 0;
    g.holdAt(0);
    const q = window.testHide = {sounds:[], input:[]};
    g.onSounds((list,events,session) => {
      q.session = session;
      q.sounds.push(...list.filter(s=>s.what==='in hiding').map(s=>s.spot));
    });
    for (const type of ['keydown','keyup']) addEventListener(type, e => q.input.push([e.code,e.type,e.isTrusted]), true);
  });
  try {
    await keys.press('Enter');
    const setup = await G(({at,aim,code}) => {
      const g = window.__game, n = g.night();
      return [n.phase, g.put(...at,...aim), n.seed, n.hides.shut.includes(code)];
    }, {at,aim,code});
    assert.deepEqual(setup,['night',true,seed,code!=='H16']);
    await frames.go(1, 1/BODY_HZ);
    await frames.wait(2);
    const origin = await G(()=>{const g=window.__game;g.holdAt();return g.clock().steps});
    let tick = 0;
    const to = async target => {
      assert(Number.isInteger(target) && target > tick);
      while (target > tick) {
        const m = Math.min(BODY_HZ-1,target-tick);
        const result = await frames.go(1, (m+(tick===0?0.5:0))/BODY_HZ);
        assert.equal(result.pictures,1);
        tick += m;
        const pos = await G(()=>[window.__game.clock().steps, window.testHide.session?.body.state.steps, window.__game.night().phase]);
        assert.deepEqual(pos,[origin+tick,tick,'night']);
      }
    };
    const snap = async (label, picture = true) => {
      const row = await G(()=>{
        const g=window.__game, q=window.testHide.session, b=q.body, s=b.state, f=g.screen();
        const xz = a => { const p=b.view(a,q.night.t).pos; return [p[0],p[2]]; };
        return {step:s.steps, phase:s.phase, prev:xz(0), curr:xz(1), eye:b.view(.5,q.night.t).pos,
          focus:s.focus?.o?.code ?? null, prompt:s.prompt, said:s.said, until:s.saidUntil, tablet:!!s.tablet,
          visible:{prompt:f.prompt,said:f.said,boxes:[f.promptAt,f.saidAt],hidden:f.hidden,black:f.black}};
      });
      assert.equal(row.step,tick);
      assert.equal(row.visible.black,0);
      if (picture) {
        await frames.wait(2);
        const image = await page.screenshot({type:'png',timeout:60000});
        row.file = code + '-' + label + '.png';
        row.sha256 = createHash('sha256').update(image).digest('hex');
        fs.writeFileSync(path.join(folder,row.file),image,{flag:'wx'});
        assert.equal(await G(()=>window.testHide.session.body.state.steps),tick);
      }
      report.rows.push({code,seed,label,...row});
      save();
      console.log(code,label,tick,row.phase,JSON.stringify(row.visible));
      return row;
    };
    await run({keys,snap,to});
    const evidence = await G(()=>({keys:window.testHide.input,sounds:window.testHide.sounds}));
    report[code]={...evidence,at,aim,seed};
    assert(evidence.keys.every(x=>x[2]));
    assert.deepEqual(evidence.sounds, code==='H16'?['H16']:[]);
    assert.deepEqual(errors,[]);
  } finally {
    report.errors.push(...errors);
    await page.close();
  }
}
try {
  // Empty rail. The tablet hides the prompt on a flat page, not the timed line.
  await test('H21',1,[31.8,35.85],[32.4,35.85],async ({to,keys,snap})=>{
    const text='Cloakroom rail: rail empty';
    await to(3);
    const ready=await snap('ready',false);
    assert.equal(ready.focus,'H21');
    assert.equal(ready.visible.prompt,text);
    await keys.down('KeyE'); await to(4); await keys.up('KeyE');
    await to(10);
    const one=await snap('refused');
    assert.equal(one.phase,'free');
    assert.equal(one.said,text+'.');
    assert.equal(one.until,154);
    assert.equal(one.visible.prompt,text);
    assert.equal(one.visible.said,before?text+'.':'');
    assert.equal(one.visible.boxes.filter(Boolean).length,before?2:1);
    await keys.press('Tab'); await to(44);
    const tab=await snap('tablet');
    assert(tab.tablet && tab.visible.prompt==='' && tab.visible.said===text+'.');
    assert.equal(tab.until,one.until);
    await keys.press('Tab'); await to(79);
    const down=await snap('lowered',false);
    assert.equal(down.visible.prompt,text);
    assert.equal(down.visible.said,one.visible.said);
    await keys.down('KeyS'); await to(123); await keys.up('KeyS');
    const away=await snap('away');
    assert.equal(away.visible.prompt,'');
    assert.equal(away.visible.said,text+'.');
    await to(153);
    assert.equal((await snap('last',false)).visible.said,text+'.');
    await to(154);
    const gone=await snap('expired',false);
    assert.equal(gone.visible.said,'');
    assert.equal(gone.said,text+'.');
    assert.equal(gone.until,one.until);
  });
  // Same route, timing and legal placement as the original browser report, H16.
  await test('H16',8,[42.55,14],[40.7,14,0.988],async ({keys,to,snap})=>{
    await to(1); await keys.down('KeyW'); await to(3); await keys.up('KeyW');
    const ready=await snap('approach');
    assert.equal(ready.focus,'H16');
    assert(close(ready.curr[0],42.48333333333334));
    await keys.down('KeyE'); await to(4); await keys.up('KeyE');
    await to(151);
    const inside=await snap('inside');
    assert(inside.phase==='hidden' && inside.prompt.includes('get out'));
    await keys.down('KeyE'); await to(152); await keys.up('KeyE');
    await to(166); assert.equal((await snap('leaving',false)).phase,'exiting');
    await to(188); await snap('halfway');
    await to(209); await snap('prior',false);
    await to(210); const last=await snap('last');
    await to(211); const first=await snap('free');
    await to(212); const next=await snap('still',false);
    report.exit={gap:distance(last.curr,first.prev),lastStride:distance(last.prev,last.curr),
      firstStride:distance(first.prev,first.curr),following:distance(first.curr,next.curr),exitStep:first.step};
    console.log('H16 exit',report.exit);
    assert.equal(last.phase,'exiting'); assert.equal(first.phase,'free');
    assert(last.visible.hidden>0 && first.visible.hidden===0);
    assert(close(report.exit.gap,before?0.1625:0));
    assert(close(report.exit.following,0));
    assert(close(distance(first.curr,[41.2,14]),0));
  });
  report.pass=true;
  console.log('HIDE INPUT ' + (before?'NEGATIVE CONTROL':'CANDIDATE') + ' CONFIRMED');
} catch (e) {
  report.errors.push(String(e.stack ?? e)); console.error(e); process.exitCode=1;
} finally { save(); await browser.close(); await site.close(); }
process.exit(process.exitCode || 0);
