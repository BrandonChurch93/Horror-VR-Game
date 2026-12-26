// R707. DIORAMA=out/work/diorama532 node tools/lib/daylight-panel.mjs calibrate|write|verify
// The images here are component replays, NOT new visits to a modified game.
// Re-draw on top of authentic RGB pairs. Measure drift against the live
// *control* in every scene and test letter/board fit in each eye separately.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import {gzipSync,gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {serve,admit} from './static-night-package.mjs';
import {launch} from './harness.mjs';
import {space} from './van-xr-live.mjs';
import {hash,sha,hz,rules} from './listener-walk.mjs';
import {start,words,finish} from './daylight-live.mjs';
import {visit} from './daylight-run.mjs';
import {control,frames,pixels,footprint,lettering,corners} from './daylight-check.mjs';
import {sources,installLab} from './daylight-source.mjs';

const eq=assert.deepStrictEqual,eye=640,bytes=eye*eye*6;
export const target='out/work/daylight554-panel.json.gz';
export const narrow='out/work/daylight554-compact.json.gz';
const drawAt=[words,120,finish];
const view=a=>({at:a.at,world:a.world,text:a.lines,key:a.key});
const raw=async uri=>{
  const png=Buffer.from(uri.split(',')[1],'base64');
  const {data,info}=await sharp(png).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels],[eye*2,eye,3]);return data;
};
export function error(a,b){
  eq([a.length,b.length],[bytes,bytes]);
  let count=0,peak=0,sum=0,above1=0;
  for(let i=0;i<bytes;i+=3){
    const z=Math.max(...[0,1,2].map(j=>Math.abs(a[i+j]-b[i+j])));
    count+=+(z>0);sum+=z;if(z>1)above1++;peak=Math.max(peak,z);
  }
  return {count,peak,sum,above1};
}
function pack(a,b){
  const diff=Buffer.alloc(bytes);
  for(let i=0;i<bytes;i++)diff[i]=a[i]-b[i];
  return {sha:sha(a),base:sha(b),delta:gzipSync(diff,{level:6}).toString('base64')};
}
export function unfold({delta,base,sha:want},back){
  eq(sha(back),base);
  const a=gunzipSync(Buffer.from(delta,'base64'),{maxOutputLength:bytes});
  eq(a.length,bytes);for(let i=0;i<bytes;i++)a[i]+=back[i];
  eq(sha(a),want);
  return a;
}
export const which=(group,age)=>group.observations.find(o=>o.s.age===age&&o.r.phase==='dawn');
export function inputs(group,variant='raised'){
  const {observations,v,store}=group;
  eq(hash(store),control);assert(v.card.includes('SwiftShader'));
  for(const row of observations)frames(row);
  const fall=observations.filter(o=>o.r.phase==='dawn'&&o.s.age>=words&&o.s.age<=hz*rules.stage.dawn.doors);
  eq(fall.length,17);
  for(const {s,r} of fall)eq([s.display.visible,r.veil.dark,r.veil.edge,r.veil.cut],[true,0,0,0]);
  const locked=which(group,start),report=observations.find(o=>o.s.age===450&&o.r.phase==='title');
  eq(locked.s.draw.eyes,fall[0].s.draw.eyes);
  eq([locked.r.veil.dark,locked.s.display.visible,locked.r.links[13]],[0,false,Math.fround(1.15)]);
  const {files,put,win,locked:failure,ids}=sources(variant);
  const add=b=>{const key=sha(b);if(!files.has('eye/'+key))put('eye/'+key,b,'application/octet-stream');return key;};
  const plate=(o,text)=>({head:o.r.head,eyes:o.s.draw.eyes,text,base:add(o.b.noBoard??o.b.live),empty:add(o.b.emptyDoors)});
  const cases=[{type:'fall',text:win,rows:fall},{type:'locked',text:failure,rows:[locked]}];
  for(const q of cases)q.plates=q.rows.map(o=>plate(o,q.text));
  const [name,last,again,...help]=report.s.display.lines;
  return {cases,files,ids,title:{title:[name,last,again,help],head:report.r.head},report};
}
function fits([a,b]){
  const all=[a,b];for(const metric of all){
    assert(metric.letters>0&&metric.area>0&&metric.face>0);
    assert(metric.fit[0].text>0&&metric.fit[0].board>0);
  }
}
function match(a,b){return error(a,b);}
export async function checkInset(texture,original,ink){
  // Check all 589,824 texels. The outside must be completely blank,
  // not a still-dim rectangle. Every interior texel must be unchanged
  // except for the new border. Include both background and glyph alpha.
  const rgba=uri=>sharp(Buffer.from(uri.split(',')[1],'base64')).ensureAlpha().raw().toBuffer();
  const a=await rgba(texture),b=await rgba(original);
  eq([a.length,b.length],[1024*576*4,1024*576*4]);
  for(let y=0;y<576;y++)for(let x=0;x<1024;x++){
    const i=4*(1024*y+x),d=Math.min(x-48,975-x,y-160,415-y);
    if(d<0){assert(a[i+3]===0);continue;}
    assert(a[i+3]>0);
    if(d>=8)assert(a.readUInt32LE(i)===b.readUInt32LE(i),'interior changed');
  }
  const [x0,y0,x1,y1]=ink.box;
  assert(x0>=56&&x1<968&&y0>=168&&y1<408);
  ink.backing=corners(48,160,976,416).map(([x,y])=>[(x-512)/640,(288-y)/640]);
}
async function scenario(page,model,q,params,calibrate){
  const {type,text,rows,plates}=q;
  const init=await page.evaluate(p=>window.start(p),{model,head:plates[0].head,text});
  const {texture,...where}=init,ink=await lettering(texture);
  const controlView=view(params.cases[0].rows[0].s.display);
  if(model==='compact')await checkInset(texture,q.original,ink);
  else if(type==='fall')eq(texture,params.cases[0].rows[0].s.display.texture);
  if(model==='control')q.original=texture;
  eq(init.key,'words');eq(init.text,[text]);eq([init.at.small,init.at.fits],[1,true]);
  const ref=structuredClone(controlView);ref.text=[text];
  ref.world[13]=ref.at.y=plates[0].head.y+({control:-.05,raised:.47,compact:.125})[model];
  eq(where,ref);
  const seen=[],stills={};
  for(const [i,o] of rows.entries()){
    const k=o.s.age;
    if(calibrate&&![start,words,120].includes(k))continue;
    const result=await page.evaluate(p=>window.next(p),{...plates[i],check:true});
    eq(result.where,ref);
    const base=o.b.noBoard??o.b.live,empty=o.b.emptyDoors;
    const bare=await raw(result.bare),clean=await raw(result.without);
    eq(sha(bare),sha(base));eq(sha(clean),sha(empty));
    const live=await raw(result.live),noChain=await raw(result.noChain);
    const b={live,noBoard:base,noChain,emptyDoors:empty};
    const eyes=o.s.draw.eyes.map((lens,e)=>pixels(b,e,[footprint(lens,init.world,ink)]));
    fits(eyes);
    const drift=model==='control'&&type==='fall'?[match(live,o.b.live),match(noChain,o.b.noChain)]:null;
    if(model!=='control'){
      for(const x of eyes){
        eq([x.shared,x.absent,x.dim,x.extra,x.signal,x.kept],[0,0,0,0,x.base,1]);
        assert(x.fit[0].gap>0);
      }
    }else if(i===0)for(const x of eyes)assert(x.shared>0&&x.kept<.2);
    seen.push({k,base:sha(base),empty:sha(empty),actual:sha(live),noChain:sha(noChain),drift,eyes});
    if(drawAt.includes(k)||type==='locked')stills[k]={live:pack(live,base),noChain:pack(noChain,empty)};
    if(calibrate||k===words||type==='locked')console.log('Readback',model,type,k,JSON.stringify(drift),eyes.map(x=>[x.area,x.shared,x.letters,x.kept]));
  }
  const {clear,report}=await page.evaluate(p=>window.titleCheck(p),params.title);
  const t=params.report.s.display;
  eq(clear,true);eq(report,{...view(t),texture:t.texture});
  return {info:where,ink,seen,stills,title:sha(report.texture)};
}
export async function run(group,calibrate,antialias,variant='raised'){
  const params=inputs(group,variant),{files,cases,ids}=params,errors=[];
  const srv=await serve(files,'/');let browser;
  try{
    browser=await launch();eq(browser.version(),group.v.version);
    const page=await browser.newPage({viewport:{width:1280,height:640},serviceWorkers:'block'});
    page.on('pageerror',e=>errors.push(String(e)));
    page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
    page.on('requestfailed',r=>errors.push(r.url()));
    await page.route('**/*',r=>{
      const q=r.request(),why=admit(q.url(),srv.origin,'/',q.method());
      if(!why)return r.continue();errors.push(why);return r.abort();
    });
    await page.routeWebSocket('**/*',s=>{errors.push(s.url());s.close();});
    await page.goto(srv.url);
    const setup=await page.evaluate(installLab,{aa:antialias,variant});
    eq([setup.card,setup.webgl],[group.v.card,true]);console.log('Graphics',JSON.stringify(setup));
    const layouts={};
    for(const model of ['control',variant]){
      const set=layouts[model]={};
      for(const q of cases)set[q.type]=await scenario(page,model,q,params,calibrate);
    }
    await page.close();eq(errors,[]);
    for(const {key,hash:h,status} of srv.requests)eq([h,status],[files.get(key).hash,200]);
    if(!calibrate)eq(new Set(srv.requests.map(r=>r.key)),new Set(files.keys()));
    for(const k of ['fall','locked']){
      const {texture,backing,...interior}=layouts[variant][k].ink;
      const {texture:original,...prior}=layouts.control[k].ink;
      eq(interior,prior);
      if(variant==='raised')eq(texture,original);
      else assert(backing&&texture!==original);
    }
    return {control,visit:group.visit,setup,ids,requests:srv.requests.length,layouts};
  }finally{await browser?.close();await srv.close();}
}
export function summary(data){
  const {layouts:{control:a,raised,compact}}=data,b=compact??raised;
  const lab={};
  for(const [name,q] of Object.entries({fall:b.fall,locked:b.locked})){
    const eyes=q.seen.flatMap(t=>t.eyes);
    const min=fn=>Math.min(...eyes.map(fn));
    lab[name]={pairs:q.seen.length,board:min(x=>x.fit[0].board),text:min(x=>x.fit[0].text),
      gap:min(x=>x.fit[0].gap),minLetters:min(x=>x.letters),shared:eyes.reduce((s,x)=>s+x.shared,0),ink:q.ink.box};
  }
  const drift=a.fall.seen.flatMap(t=>t.drift);
  return {lab,controlDraws:drift.length,exact:drift.filter(t=>!t.count).length,
    maxError:Math.max(...drift.map(d=>d.peak)),maxPixels:Math.max(...drift.map(d=>d.count))};
}
export function restore(group,data){
  eq([data.control,data.visit,data.setup.card],[hash(group.store),group.visit,group.v.card]);
  const proofs={};
  for(const [model,scene] of Object.entries(data.layouts))for(const [type,{stills,info,ink,seen}] of Object.entries(scene)){
    for(const [key,{live,noChain}] of Object.entries(stills)){
      const k=+key,{s,b}=which(group,k);
      const base=b.noBoard??b.live,empty=b.emptyDoors;
      const now={live:unfold(live,base),noBoard:base,noChain:unfold(noChain,empty),emptyDoors:empty};
      const match=seen.find(q=>q.k===k);
      eq([sha(now.live),sha(now.noChain),sha(base),sha(empty)],[match.actual,match.noChain,match.base,match.empty]);
      eq(s.draw.eyes.map((lens,e)=>pixels(now,e,[footprint(lens,info.world,ink)])),match.eyes);
      proofs[model+'/'+type+'/'+key]=now;
    }
  }
  return proofs;
}
export function saved(file=target){
  return JSON.parse(gunzipSync(fs.readFileSync(file),{maxOutputLength:4*1024**2}));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [mode,aa='off',variant='raised',file=variant==='compact'?narrow:target]=process.argv.slice(2);
  assert(['calibrate','write','verify'].includes(mode)&&['on','off'].includes(aa));
  assert(fs.existsSync('out/work/slot.lock/who.txt'));
  if(mode==='write')assert(!fs.existsSync(file));
  const group=await visit('before'),calibrate=mode==='calibrate';
  const result=await run(group,calibrate,aa==='on',variant);
  const check=summary(result);
  console.log('Panel',JSON.stringify(check));
  if(!calibrate){
    const buffer=gzipSync(JSON.stringify(result)+'\n',{level:6});
    if(mode==='write'){space(buffer.length);fs.writeFileSync(file,buffer,{flag:'wx',flush:true});}
    eq(hash(saved(file)),hash(result));eq(sha(fs.readFileSync(file)),sha(buffer));
    eq(Object.keys(restore(group,saved(file))).length,8);
    console.log('Verified',hash(result),sha(buffer),buffer.length);
  }
}
