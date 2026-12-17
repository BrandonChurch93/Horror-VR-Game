// R425, independent flat-game check. Ordinary Enter and E on the compiled site.
// Place the guard once before play at H19. No XR runtime or replacement input,
// changed rules, custom covers or relocated enemies. Record actual inputs and mesh slots.
// node tools/lib/curtain-key-check.mjs <new-tag> --root=<compiled checkout> [--compare=<previous-tag>]
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';

const {values,positionals}=parseArgs({allowPositionals:true,options:{root:{type:'string'},compare:{type:'string'}}});
assert.equal(positionals.length,1);
const [tag]=positionals;
for(const name of [tag,values.compare])if(name!==undefined)assert(/^[a-z0-9-]+$/i.test(name));
const root=path.resolve(values.root??'.'),folder=k=>path.resolve('out/work/curtain-key-'+k);
const p=f=>path.join(root,f),read=f=>fs.readFileSync(p(f)),json=f=>JSON.parse(read(f));
const hash=b=>createHash('sha256').update(b).digest('hex');
const git=(...args)=>execFileSync('git',args,{cwd:root,encoding:'utf8'}).trimEnd();
const load=f=>import(pathToFileURL(p(f)).href);
const {openGame,serve,launch,ROOT}=await load('tools/lib/harness.mjs');
const {framesCtx,framesOf}=await load('tools/play-lib.mjs');
const {BODY_HZ}=await load('src/core/time.js');
assert.equal(ROOT,root);
const code='H19',nav=json('data/nav.json'),i=nav.hides.findIndex(x=>x.code===code),h=nav.hides[i];
const warning=h.name+': '+json('data/map.json').hides.find(x=>x.code===code).blocked;
const dir=folder(tag),assets=fs.readdirSync(p('dist/assets')).filter(k=>/^index-.*\.js$/.test(k));
assert.equal(assets.length,1);
const script='assets/'+assets[0],sha=hash(read('dist/'+script));
const revision=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
const record={revision,tree,script,sha,code,i,rows:[],network:[],console:[],pass:false};
const save=()=>fs.writeFileSync(path.join(dir,'report.json'),JSON.stringify(record,null,2)+'\n');
const clean=()=>{
  assert.equal(git('rev-parse','HEAD'),revision);
  assert.equal(git('status','--porcelain','--','src','config','data','index.html','public','vite.config.js'),'');
  assert.equal(hash(read('dist/'+script)),sha);
};
const at=[h.ex,h.ey-.4,h.x,h.y,1.05];
clean();fs.mkdirSync(dir);save();
const browser=await launch(),site=await serve({dist:true});
async function play(seed,open){
  let js;
  const ctx=framesCtx({browser:{newPage:async opt=>{
    const page=await browser.newPage(opt);
    page.on('requestfailed',r=>record.network.push([r.url(),r.failure()?.errorText]));
    page.on('response',r=>{
      if(r.url()===site.url+script)js=r;
      if(r.status()>=400)record.network.push([r.url(),r.status()]);
    });
    return page;
  }}});
  const {page,info,errors}=await openGame(ctx.browser,site.url,{mode:'live',tier:'desktop',seed},{width:1280,height:720});
  const G=(fn,x)=>page.evaluate(fn,x),frames=framesOf({G}),keys=page.keyboard;
  const trial={seed,open,at,tier:info.tier,stages:[],keys:[],photos:[]};
  record.rows.push(trial);
  try{
    assert(js?.ok()&&hash(await js.body())===sha);
    assert.equal(info.tier,'desktop');
    await G(()=>{
      window.__frames.inc=0;
      const q=window.__desk={keys:[],spots:[]},g=window.__game;
      g.holdAt(0);
      g.onSounds((list,events,session)=>{
        q.session=session;
        q.spots.push(...list.filter(s=>s.what==='in hiding').map(s=>s.spot));
      });
      for(const type of ['keydown','keyup'])addEventListener(type,e=>q.keys.push([e.code,type,e.isTrusted]),true);
    });
    await keys.press('Enter');
    assert.deepEqual(await G(({at,code})=>{
      const g=window.__game,n=g.night();
      return [n.phase,g.put(...at),n.seed,n.hides.open.includes(code)];
    },{at,code}),['night',true,seed,open]);
    await frames.go(1,1/BODY_HZ);await frames.wait(2);
    const origin=await G(()=>{const g=window.__game;g.holdAt();return g.clock().steps;});
    let step=0;
    const to=async end=>{
      while(step<end){
        const span=Math.min(BODY_HZ-1,end-step);
        assert.equal((await frames.go(1,(span+(step?0:.5))/BODY_HZ)).pictures,1);
        step+=span;
        assert.deepEqual(await G(()=>[window.__game.clock().steps,window.__desk.session.body.state.steps,
          window.__game.night().phase]),[origin+step,step,'night']);
      }
    };
    const snap=async (name,photo=false)=>{
      const r=await G(({name,code,slots})=>{
        const g=window.__game,q=window.__desk.session,b=q.body.state,s=g.screen();
        const cover=g.things().covers.find(v=>v.code===code),m=g.boxes()[0][0];
        if(!slots)slots=cover.drawn.map(a=>{
          const ids=[];
          for(let k=0;k<m.length;k+=16)
            if(Math.hypot(...a.map((x,j)=>x-m[k+12+j]))<.0001)ids.push(k/16);
          if(ids.length!==1)throw Error('Not one slot: '+ids);
          return ids[0];
        });
        return {name,step:b.steps,phase:b.phase,position:[b.x,b.z],prev:[b.px,b.pz],
          focus:b.focus?.o?.code??null,say:b.said,until:b.saidUntil,player:g.night().player,
          visible:[s.prompt,s.said],drawn:cover.drawn,slots,mesh:slots.map(k=>m.slice(k*16,k*16+16)),
          events:q.inputs.filter(o=>o.hide>=0||o.leave).map(o=>[o.hide,o.leave])};
      },{name,code,slots:record.slots});
      assert.equal(r.step,step);
      if(!record.slots){assert(open);assert.equal(new Set(r.slots).size,2);record.slots=r.slots;}
      assert.equal(r.drawn.length,open?2:0);
      if(!open)assert(r.mesh.every(m=>m[0]===0&&m[5]===0&&m[10]===0));
      if(trial.stages.length)assert.deepEqual(r.mesh,trial.stages[0].mesh);
      trial.stages.push(r);
      if(photo){
        await frames.wait(1);
        const bytes=await page.screenshot({type:'jpeg',quality:96,timeout:60000});
        const file=seed+'-'+name+'.jpg';
        fs.writeFileSync(path.join(dir,file),bytes,{flag:'wx'});
        trial.photos.push({name,file,step,sha:hash(bytes)});
        assert.equal(await G(()=>window.__desk.session.body.state.steps),step);
      }
      console.log(seed,step,name,r.phase,r.position,r.visible,r.events);save();return r;
    };
    const use=async t=>{await keys.down('KeyE');await to(t);await keys.up('KeyE');};
    await to(3);
    const start=await snap('near',open);
    assert.equal(start.focus,code);
    assert.equal(start.visible[0],open?'E: hide in here ('+h.name+')':warning);
    await use(4);await to(17);
    const first=await snap('use',!open);
    if(open){
      assert.equal(first.phase,'entering');
      assert.deepEqual(first.events,[[i,false]]);
      await to(151);const inside=await snap('inside',true);
      assert.equal(inside.phase,'hidden');assert.equal(inside.player.hidden,code);
      assert.equal(inside.visible[0],'E: get out');
      await use(152);await to(166);assert.equal((await snap('exit')).phase,'exiting');
      await to(210);const last=await snap('last');
      await to(211);const done=await snap('free',true);
      assert.equal(last.phase,'exiting');assert.equal(done.phase,'free');assert.equal(done.player.hidden,null);
      assert.deepEqual(last.position,done.prev);assert.deepEqual(done.position,[h.ex,h.ey]);
      assert.deepEqual(done.events,[[i,false],[-1,true]]);
    }else{
      assert.equal(first.phase,'free');assert.equal(first.say,warning+'.');assert.equal(first.until,154);
      assert.deepEqual(first.visible,[warning,'']);assert.deepEqual(first.events,[]);
      await to(156);const done=await snap('unavailable');
      assert.deepEqual(done.events,[]);assert.equal(done.phase,'free');
      assert.deepEqual(done.position,start.position);assert.deepEqual(done.visible,[warning,'']);
    }
    const user=await G(()=>({keys:window.__desk.keys,spots:window.__desk.spots}));
    trial.keys=user.keys;trial.spots=user.spots;
    assert.deepEqual(user.keys,['Enter','KeyE',...(open?['KeyE']:[])].flatMap(k=>[[k,'keydown',true],[k,'keyup',true]]));
    assert.deepEqual(user.spots,open?[code]:[]);assert.deepEqual(errors,[]);
  }finally{record.console.push(...errors);await page.close();save();}
}
try{
  await play(3,true);await play(1,false);clean();
  assert.deepEqual(record.console,[]);assert.deepEqual(record.network,[]);
  if(values.compare){
    const reference=JSON.parse(fs.readFileSync(path.join(folder(values.compare),'report.json')));
    assert(reference.pass);assert.notEqual(reference.sha,sha);
    const normal=r=>r.rows.map(({photos,...row})=>row);
    assert.deepEqual(normal(record),normal(reference));
    record.matched={sha:reference.sha,stages:record.rows.reduce((n,r)=>n+r.stages.length,0),
      sameJPEG:record.rows.flatMap((row,i)=>row.photos.map((p,j)=>p.sha===reference.rows[i].photos[j].sha))};
    console.log('Unchanged keyboard stages',record.matched);
  }
  record.pass=true;console.log('H19 keyboard path passed on',revision,sha);
}catch(e){record.failure=String(e.stack??e);throw e;}
finally{save();await browser.close();await site.close();}
process.exit(0);
