// node tools/lib/pipe-window-live.mjs (alarm|quiet|flee|late|return|INPUT.json) out/work/NEW
// Deliberately a Playwright script, not a new playable input source. The
// entire event list and all camera stops must exist before Chromium starts.
import assert from 'node:assert/strict';
import {writeFileSync as write,statfsSync,existsSync,mkdirSync} from 'node:fs';
import {resolve,join,dirname} from 'node:path';
import {gzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright-core';
import sharp from 'sharp';
import {BODY_HZ as hz,BODY_PER_RULE as period} from '../../src/core/time.js';
import {sha,digest,size} from './locker-night.mjs';
import {serve,admit} from './static-night-package.mjs';
import {compile} from './stride-live.mjs';
import {GL_FLAGS} from './harness.mjs';
import {observePage,title} from './statue-light-frame.mjs';
import {tap,chrome,flags} from './noise-speakers.mjs';
import {listen,atTitle,monitor} from './pipe-window-page.mjs';
import {alarm,planFor} from './pipe-window-plans.mjs';

const eq=assert.deepEqual,{width,height}=size;
export const pin={game:'c78ae0f1c8d836d2df1fe1da9e394ca7d6f44651',tree:'a144035236a794623077fb1ce7fc8e633657109e',
  manifest:'a50dbce497c2829b607b04f28b0897a423917cb30256f6c3228ef82a6da5598c',
  js:'839dad813d227209c4bf22444d33f8735caa108c1c4c2fc5fd95e0520ffef0ae'};
export {alarm,planFor};
const free=()=>{const s=statfsSync('.');return s.bsize*s.bavail;};
const allowed=['KeyW','KeyA','KeyS','KeyD','ShiftLeft','KeyZ','KeyF','KeyE','Tab','KeyC','Digit1','Digit8'];
export function schedule(plan){
  const {events,marks,seed,name}=plan;
  eq(seed,alarm.seed);assert(/^[a-z][a-z0-9-]*$/.test(name));
  const stops=new Map(),held=new Set();
  function at(k){
    assert(Number.isInteger(k)&&k>=0);
    if(!stops.has(k))stops.set(k,{k,events:[]});
    return stops.get(k);
  }
  let last=0;
  for(const [k,op,value] of events){
    assert(k>=last);last=k;
    if(op==='move'){
      assert(value.length===2&&value.every(Number.isSafeInteger)&&value.some(Boolean));
    }else{
      assert(allowed.includes(value));
      if(op==='up')assert(held.delete(value));
      else{
        assert(['press','down'].includes(op)&&!held.has(value));
        if(op==='down')held.add(value);
      }
    }
    at(k).events.push([op,value]);
  }
  eq(held.size,0);
  const tags=new Set();
  for(const [k,tag,mask=false] of marks){
    assert(k>0&&!at(k).tag&&!tags.has(tag)&&/^[a-z][a-z0-9-]*$/.test(tag));
    tags.add(tag);Object.assign(at(k),{tag,mask,photo:true});
  }
  // Sample an event's boundary before sending that event. No unrequested
  // use of the creature, body, prompt or music to steer the controls.
  const sorted=[...stops.values()].sort((a,b)=>a.k-b.k);
  assert(sorted.length>1&&sorted.at(-1).tag);
  return sorted;
}

// Compare the uncompressed full page. Retain all changed coordinates and
// both RGB triples in a reversible sparse receipt. The JPEG is for viewing
// only; none of the counts or bounds comes from decoding it.
export function difference(on,off){
  eq(on.length,3*width*height);eq(off.length,on.length);
  const body=Buffer.allocUnsafe(10*width*height);
  let count=0,max=0,x0=width,y0=height,x1=-1,y1=-1;
  for(let i=0;i<on.length;i+=3){
    if(on[i]===off[i]&&on[i+1]===off[i+1]&&on[i+2]===off[i+2])continue;
    const p=i/3,x=p%width,y=Math.floor(p/width),j=count*10;
    x0=Math.min(x,x0);y0=Math.min(y,y0);x1=Math.max(x,x1);y1=Math.max(y,y1);
    body.writeUInt32LE(p,j);
    for(let ch=0;ch<3;ch++){
      max=Math.max(max,Math.abs(on[i+ch]-off[i+ch]));
      body[j+4+ch]=on[i+ch];body[j+7+ch]=off[i+ch];
    }
    count++;
  }
  return {count,max,box:count?[x0,y0,x1,y1]:null,bytes:body.subarray(0,count*10)};
}

async function run(plan,out){
  const grid=schedule(plan);
  eq(dirname(resolve(out)),resolve('out/work'));assert(!existsSync(out));
  assert(free()>2117696*1024&&!process.env.GAME_GPU);
  const {summary,site,files}=await compile(pin.game,pin.tree);
  for(const [k,v] of Object.entries(pin))eq(summary[k],v,k);
  const srv=await serve(files,'/'),errors=[],failed=[],workers=[],frames=[];
  const query={mode:'live',tier:plan.tier??'quest',seed:plan.seed};
  assert(['desktop','quest'].includes(query.tier));
  const rec={plan,digest:digest(plan),query,summary,hz,period,size,errors,failed,workers,frames,requests:srv.requests};
  const keep=new Map(),store=(name,b)=>{
    assert(!keep.has(name));keep.set(name,b);return {name,sha:sha(b),length:b.length};
  };
  let browser;
  try{
    browser=await chromium.launch({headless:true,executablePath:chrome,args:[...GL_FLAGS,...flags]});
    rec.version=browser.version();
    const ctx=await browser.newContext({viewport:size,serviceWorkers:'block',deviceScaleFactor:1});
    await ctx.route('**/*',route=>{
      const r=route.request(),bad=admit(r.url(),srv.origin,'/',r.method());
      if(!bad)return route.continue();
      errors.push(bad);return route.abort();
    });
    await ctx.routeWebSocket('**/*',s=>{errors.push('socket');return s.close();});
    const p=await ctx.newPage(),local=u=>u.startsWith(srv.url)?u.slice(srv.url.length):'off site';
    p.on('worker',w=>workers.push(local(w.url())));
    p.on('pageerror',e=>errors.push(String(e)));
    p.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
    p.on('requestfailed',q=>failed.push([local(q.url()),q.failure()?.errorText]));
    for(const fn of [observePage,tap,listen])await p.addInitScript(fn);
    const script=p.waitForResponse(srv.url+site.asset,{timeout:120000});
    eq((await p.goto(srv.url+'?'+new URLSearchParams(query),{waitUntil:'load',timeout:120000})).status(),200);
    rec.script=sha(await (await script).body());eq(rec.script,summary.js);
    await p.waitForFunction(()=>!!window.__game&&window.__sound?.facts().made,null,{timeout:120000});
    await p.evaluate(()=>window.__game.ready);
    rec.info=await p.evaluate(()=>window.__game.info());
    const {mode,tier,commit,seed,gl}=rec.info;
    eq([mode,tier,commit,seed],[query.mode,query.tier,pin.game.slice(0,7),plan.seed]);
    assert(gl.card.includes('SwiftShader'));
    rec.title=await p.evaluate(title);eq(rec.title,[true,'statue',true,0]);
    let x=width/2,y=height/2;
    await p.mouse.move(x,y);rec.bank=await p.evaluate(atTitle);
    await p.keyboard.press('Enter');
    await p.waitForFunction(()=>window.__game.night()?.phase==='night'&&window.__sound.ready()&&window.__game.mouse().locked,
      null,{timeout:30000});
    rec.start=await p.evaluate(monitor,{hz,period,...size});
    eq([rec.start.night,rec.start.seed,rec.start.player.room],[1,plan.seed,'office']);
    assert(!rec.start.brain);
    console.log('START',plan.name,rec.digest,rec.version,gl.card,rec.bank);
    const screen=async k=>{
      const png=await p.screenshot({type:'png',timeout:90000});
      eq(await p.evaluate(()=>window.__game.clock().steps),k);
      const {data,info}=await sharp(png).removeAlpha().raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,info.channels],[width,height,3]);
      return data;
    };
    for(const row of grid){
      const {k,tag,photo,mask}=row;
      if(k){
        const f={tag,...await p.evaluate(v=>window.__court.to(v),{k,photo})};
        frames.push(f);eq(f.k,k);
        if(photo){
          const on=await screen(k);
          f.rgb=sha(on);
          if(mask){
            let off,omit,restore;
            try{omit=await p.evaluate(()=>window.__court.mask(true));off=await screen(k);}
            finally{restore=await p.evaluate(()=>window.__court.mask(false));}
            const again=await screen(k);
            const {bytes,...delta}=difference(on,off);
            f.test={delta,absent:sha(off),again:sha(again),parts:[omit.count,restore.count],
              draws:[f.view.drawn,omit.state.view.drawn,restore.state.view.drawn],
              clocks:[f,omit.state,restore.state].map(s=>[s.k,s.t,s.body,s.rule,s.audio[0]]),
              poses:[f,omit.state,restore.state].map(s=>digest([s.pose,s.view.camera,s.view.lens,s.view.at,s.prompt,s.light,s.black])),
              sparse:store(tag+'.delta.gz',gzipSync(bytes))};
          }
          const jpg=await sharp(on,{raw:{width,height,channels:3}}).jpeg({quality:95,chromaSubsampling:'4:4:4'}).toBuffer();
          f.picture=store(tag+'.jpg',jpg);
          console.log(tag,k,f.t,f.phase,f.bodyPhase,f.player.room,f.prompt||'-',f.strip?.lines?.at(-1)||'-',
            f.test?.delta??'',f.test&&f.test.again!==f.rgb?'RESTORE MISMATCH':'');
        }
      }
      for(const [op,code] of row.events){
        if(op==='move'){x+=code[0];y+=code[1];await p.mouse.move(x,y);}
        else await p.keyboard[op](code);
      }
    }
    Object.assign(rec,await p.evaluate(()=>window.__court.done()));
    await ctx.close();
  }catch(e){console.error(errors,failed,workers);throw e;}
  finally{if(browser)await browser.close();await srv.close();}
  const proof=store('visit.json.gz',gzipSync(JSON.stringify(rec)+'\n',{level:9}));
  const need=[...keep.values()].reduce((n,q)=>n+q.length+4096,4096);
  assert(free()>2101248*1024+need);mkdirSync(out);
  for(const [path,bytes] of keep)write(join(out,path),bytes,{flag:'wx'});
  console.log('RETAINED',proof.sha,need,rec.log.keys.length,'events',rec.log.beats.length,'steps',
    rec.requests.length,'GETs',rec.audio.starts.length,'native starts',rec.facts.dropped,'dropped',rec.facts.lateSteps,'late');
  site.clean();eq([errors,failed],[[],[]]);
  for(const f of frames.filter(f=>f.test))eq(f.rgb,f.test.again,'redraw '+f.tag);
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [file,out,...extra]=process.argv.slice(2);eq(extra,[]);
  try{await run(planFor(file),out);}
  catch(e){console.error(e);process.exit(1);}
  process.exit(0);
}
