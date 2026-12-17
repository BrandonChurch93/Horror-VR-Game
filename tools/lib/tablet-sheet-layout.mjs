// QA only. Exercise buildTablet.step, its native text metrics and the public
// readback, without drawing a 3D frame. No claim that every order is playable.
// node tools/lib/tablet-sheet-layout.mjs <fresh-tag>
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { launch, ROOT } from './harness.mjs';
import { loadWorld } from './world-node.mjs';
import { createSim } from '../../src/sim/night.js';

const [tag]=process.argv.slice(2);
assert.equal(process.argv.length,3);assert(/^[a-z0-9-]+$/i.test(tag));
const file=path.join(ROOT,'out/work','tablet-layout-'+tag+'.json');
assert(!fs.existsSync(file));fs.mkdirSync(path.dirname(file),{recursive:true});
const read=p=>fs.readFileSync(path.join(ROOT,p)),json=p=>JSON.parse(read(p));
const git=(...args)=>execFileSync('git',args,{cwd:ROOT,encoding:'utf8'}).trim();
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const map=json('data/map.json'),rules=json('config/rules.json');
const W=loadWorld(path.join(ROOT,'data'),{losTable:false,keep:1500}),sim=createSim(W);
const byCode=list=>list.map(({code,wing,room})=>[code,wing,room]).sort();
assert.deepEqual(byCode(map.jobs),byCode(W.nav.jobs));
assert.equal(rules.jobs.count,3);assert.equal(map.jobs.length,12);assert.equal(map.cams.length,9);

// These are simulator observations, not screen captures. Use the ordinary
// schedule, including jitter and distance selection. Delay waking only.
const cfg=structuredClone(rules);delete cfg._from;
cfg.wakes=cfg.wakes.map(()=>cfg.night+1);
const idle={x:map.start.x,y:map.start.y,fx:0,fy:-1,pace:'still',flash:false,tablet:true};
const cases=[];
for(let seed=1;seed<=10;seed++){
  const n=sim.openNight(cfg,null,seed,{}),picked=[];
  for(let i=0;i<Math.ceil(cfg.night/cfg.dt)&&picked.length<cfg.jobs.count;i++){
    n.tick(idle);
    if(n.jobs.length===picked.length)continue;
    assert.equal(n.jobs.length,picked.length+1);assert(n.jobs.every(j=>j.fixedAt<0));
    assert(n.C.every(c=>!c.awake));
    picked.push({at:n.jobs.at(-1).brokeAt,order:n.jobs.map(j=>j.code)});
  }
  assert.equal(picked.length,cfg.jobs.count);cases.push({seed,picked});
}

// Intercept every browser request. Serve the exact local modules without
// rewriting them, importing application boot, or contacting a network host.
const origin='https://tablet.invalid/',scripts=new Map([
  ['tablet.js','src/game/tablet.js'],
  ['three.module.js','node_modules/three/build/three.module.js'],
  ['three.core.js','node_modules/three/build/three.core.js']
]);
const assets=new Map(Array.from(scripts,([name,p])=>[origin+name,read(p)]));
const revision=git('rev-parse','HEAD'),loaded=[],errors=[];
const inputs=Object.fromEntries([...scripts.values(),'data/map.json','data/nav.json','config/rules.json','src/sim/night.js']
  .map(p=>[p,hash(read(p))]));
const browser=await launch();
try{
  const page=await browser.newPage();
  page.on('pageerror',e=>errors.push(String(e)));
  await page.route('**/*',route=>{
    const u=route.request().url();
    if(u===origin)return route.fulfill({contentType:'text/html',body:
      '<!doctype html><meta charset="utf-8"><script type="importmap">{"imports":{"three":"./three.module.js"}}</script>'});
    if(!assets.has(u)){errors.push('unexpected request: '+u);return route.abort();}
    loaded.push(u);return route.fulfill({contentType:'text/javascript',body:assets.get(u)});
  });
  await page.goto(origin);
  const result=await page.evaluate(async ({map,rules})=>{
    const {buildTablet}=await import('./tablet.js');
    const insist=(v,why)=>{if(!v)throw Error(why);};
    const tablet=buildTablet({map,rules,renderer:{},camera:{add(){}}});
    const face=tablet.face().strip;
    const matches=tablet.group.children.filter(m=>m.material.map?.isCanvasTexture&&
      m.position.y===face.at[1]&&m.position.x===face.at[0]&&
      m.geometry.parameters.width===face.size[0]&&m.geometry.parameters.height===face.size[1]);
    insist(matches.length===1,'expected one strip');
    const strip=matches[0].material.map.image,g=strip.getContext('2d'),width=strip.width,height=strip.height;
    const roomName=j=>map.rooms.find(r=>r.id===j.room).name;
    const label=j=>j.what+' ('+roomName(j)+')',calls=[],native=g.fillText;
    g.fillText=function(...args){
      const answer=native.apply(this,args),[text,x,y]=args,m=this.measureText(text);
      insist(args.length===3&&this.getTransform().isIdentity,'changed drawing contract: inspect the new layout');
      insist(['start','left'].includes(this.textAlign)&&this.direction!=='rtl','changed alignment');
      calls.push({text,font:this.font,left:x-m.actualBoundingBoxLeft,right:x+m.actualBoundingBoxRight,
        top:y-m.actualBoundingBoxAscent,bottom:y+m.actualBoundingBoxDescent});
      return answer;
    };
    const fit=l=>l.left>=0&&l.right<=width&&l.top>=0&&l.bottom<=height;
    const session={clock:'12:00 AM',roomName,body:{jobs:map.jobs},night:null};
    function take(jobs,cam=0,fixed=[]){
      const live=jobs.filter(j=>!fixed.includes(j.code)),codes=live.map(j=>j.code);
      const F={nocam:codes.includes('J11'),haze:codes.includes('J3')};
      session.night={jobs:jobs.map(j=>({code:j.code,fixedAt:fixed.includes(j.code)?1:-1})),F};
      tablet.step({on:true,cam,session});
      const w=tablet.words(),lines=calls.slice(-w.lines.length);
      insist(tablet.group.visible&&w.lines.length>=2&&JSON.stringify(w.lines)===JSON.stringify(lines.map(l=>l.text)),'draw/readback mismatch');
      insist(w.camera===cam+1&&w.name===map.cams[cam].name&&fit(lines[0]),'header');
      const sheet=live.length?'Broken: '+live.map(label).join('; '):jobs.length?'Nothing broken right now.':'Nothing broken yet.';
      insist(w.sheet===sheet,'list disagrees with map');
      const card=F.nocam?'The camera server is down.':F.haze?'The cameras see only haze.':null;
      insist(card?w.noPicture?.[1]===card:w.noPicture===null,'camera card disagrees');
      const body=lines.slice(1);
      return {codes,card,chars:sheet.length,shortened:w.lines.slice(1).join(' ')!==sheet,
        overflow:body.some(l=>!fit(l)),right:Math.max(...body.map(l=>l.right))};
    }
    const empty=map.cams.map((_,cam)=>take([],cam));
    const rows=[];
    // A layout stress set: distinct wings, not an assumption about travel,
    // distance, selection probabilities, eligibility or frequencies in play.
    function extend(order){
      for(const j of map.jobs){
        if(order.some(k=>k.wing===j.wing))continue;
        const next=[...order,j];rows.push(take(next,rows.length%map.cams.length));
        if(next.length<rules.jobs.count)extend(next);
      }
    }
    extend([]);
    // Removing the middle job and then the first must not lose the last one.
    // Constructed states only. No claim of actually completing a repair.
    const jobs=['J3','J11','J8'].map(code=>map.jobs.find(j=>j.code===code));
    const cleared=[[],['J11'],['J11','J3'],['J11','J3','J8']].map(f=>take(jobs,3,f));
    tablet.step({on:false,cam:3,session});insist(tablet.words()===null,'words with tablet lowered');
    return {width,height,fonts:Array.from(new Set(calls.map(c=>c.font))),empty,rows,cleared};
  },{map,rules});
  assert.deepEqual(errors,[]);assert.deepEqual(loaded.sort(),Array.from(assets.keys()).sort());
  const {rows}=result,lookup=new Map(rows.map(r=>[r.codes.join(),r]));
  assert.equal(lookup.size,rows.length);assert(result.empty.every(r=>!r.overflow&&!r.shortened));
  const generated=cases.map(({seed,picked})=>({seed,picked:picked.map(({at,order})=>{
    const row=lookup.get(order.join());assert(row);return {at,...row};
  })}));
  function summarize(group){
    return [1,2,3].map(count=>{
      const a=group.filter(r=>r.codes.length===count);assert(a.length);
      return {count,total:a.length,overflow:a.filter(r=>r.overflow).length,shortened:a.filter(r=>r.shortened).length,
        failed:a.filter(r=>r.overflow||r.shortened).length,shortest:Math.min(...a.map(r=>r.chars)),
        longest:Math.max(...a.map(r=>r.chars)),bestRight:Math.min(...a.map(r=>r.right))};
    });
  }
  const layout=summarize(rows),sample=summarize(generated.flatMap(g=>g.picked));
  const singles=rows.filter(r=>r.codes.length===1&&r.overflow).map(r=>r.codes[0]);
  assert.equal(git('rev-parse','HEAD'),revision);
  for(const [p,digest] of Object.entries(inputs))assert.equal(hash(read(p)),digest);
  const scope='Component measurements, not rendered frames. Distinct wings only. Sample: stationary guard at start; normal job times, deferred wakes, no repairs.';
  const report={scope,revision,inputs,engine:browser.version(),idle,wakes:cfg.wakes,generated,sample,layout,singles,...result};
  fs.writeFileSync(file,JSON.stringify(report)+'\n',{flag:'wx'});
  console.log(scope);console.log(JSON.stringify({width:result.width,height:result.height,fonts:result.fonts,layout,sample,singles}));
  console.log('Orders:',generated.map(g=>g.seed+':'+g.picked.at(-1).codes.join('/')).join(' '));
  console.log('Report SHA-256',hash(fs.readFileSync(file)));
  if(layout.some(a=>a.failed)||result.cleared.some(r=>r.overflow||r.shortened))process.exitCode=2;
}finally{await browser.close();}
