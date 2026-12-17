// QA only: what is in the tablet texture, not just in the string reported by the game?
// node tools/lib/tablet-sheet-check.mjs <fresh-tag> office|pa|case [--root=<compiled checkout>] [--tier=quest] [--views=open1,open2]
// Exit 2 = missing words or clipped ink. Exit 1 = inconclusive (bad setup, bad replay, etc.).
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const { positionals, values } = parseArgs({ allowPositionals:true, options:{
  root:{type:'string',default:'.'},tier:{type:'string',default:'desktop'},
  views:{type:'string',default:'open1,open2,open3,reopen'}
}});
const [tag,place]=positionals, tier=values.tier;
assert.equal(positionals.length,2);assert(/^[a-zA-Z0-9-]+$/.test(tag));
assert(['desktop','quest'].includes(tier) && ['office','pa','case'].includes(place));
const views=values.views==='none'?[]:values.views.split(',');
assert(views.every(v=>['empty','open1','open2','open3','camera','reopen'].includes(v)));
const out=path.resolve('out/work/tablet-sheet-'+tag,place),root=path.resolve(values.root);
const git=(...a)=>execFileSync('git',a,{cwd:root,encoding:'utf8'}).trimEnd();
const load=f=>import(pathToFileURL(path.join(root,f)).href);
const read=f=>fs.readFileSync(path.join(root,f)),json=f=>JSON.parse(read(f));
const hash=b=>createHash('sha256').update(b).digest('hex');
const {launch,openGame,serve,ROOT}=await load('tools/lib/harness.mjs');
const {framesCtx,framesOf}=await load('tools/play-lib.mjs');
assert.equal(root,ROOT);
const rules=json('config/rules.json'), map=json('data/map.json'),desk=[map.start.x,map.start.y];
const cases={
  office:{seed:1,at:desk,jobs:['J4','J7','J6'],cameras:[8,5,3]},
  pa:{seed:36,at:[31.8,35.85],jobs:['J9','J5','J8'],cameras:[4,9,6]},
  case:{seed:5,at:desk,jobs:['J7','J1','J6'],cameras:[5,7,3]}
};
const {seed,at,jobs,cameras}=cases[place];
assert.equal(rules.dt,.25);assert.equal(rules.jobs.count,3);
const settings=[...rules.wakes.map((_,k)=>['wakes.'+k,1e6]),['jobs.first',2],['jobs.tail',rules.night-8],['jobs.jitter',0]];
const size={width:1280,height:720},rev=git('rev-parse','HEAD'),short=git('rev-parse','--short','HEAD');
const entries=fs.readdirSync(path.join(root,'dist/assets')).filter(f=>/^index-.*\.js$/.test(f));
assert.equal(entries.length,1);
const entry='assets/'+entries[0],sha=hash(read('dist/'+entry));
function clean(){
  assert.equal(git('rev-parse','HEAD'),rev);
  assert.equal(git('status','--porcelain','--','src','config','data','public','index.html','vite.config.js'),'');
  assert.equal(hash(read('dist/'+entry)),sha);
}
clean();
const report={scope:'Compiled game. Real keys; controlled clock, placement, job schedule and delayed wakes. Flat page only.',
  rev,tree:git('rev-parse','HEAD^{tree}'),entry,sha,seed,tier,place,at,size,jobs,settings,views,rows:[],requests:[],errors:[],complete:false};
fs.mkdirSync(path.dirname(out),{recursive:true});fs.mkdirSync(out);
const save=()=>fs.writeFileSync(path.join(out,'trace.json'),JSON.stringify(report,null,2)+'\n');
const put=(name,png)=>{
  assert.equal(png.toString('ascii',1,4),'PNG');
  fs.writeFileSync(path.join(out,name+'.png'),png,{flag:'wx'});
  return {file:name+'.png',sha:hash(png),bytes:png.length,width:png.readUInt32BE(16),height:png.readUInt32BE(20)};
};
save();
const site=await serve({dist:true});
let browser,js;
try {
  browser=await launch();
  const ctx=framesCtx({browser:{newPage:async opts=>{
    const page=await browser.newPage(opts);
    page.on('requestfailed',r=>report.requests.push([r.url(),r.failure()?.errorText]));
    page.on('response',r=>{
      if(r.url()===site.url+entry)js=r;
      if(r.status()>=400 || (/^https?:/.test(r.url())&&!r.url().startsWith(site.url)))report.requests.push([r.url(),r.status()]);
    });
    return page;
  }}});
  const {page,errors,info}=await openGame(ctx.browser,site.url,{mode:'live',tier,seed},size);
  report.errors=errors;assert.equal(info.tier,tier);assert.equal(info.commit,short);
  assert(js?.ok());assert.equal(hash(await js.body()),sha);
  const G=(f,a)=>page.evaluate(f,a),F=framesOf({G}),keys=page.keyboard;
  const initial=await G(settings=>{
    const g=window.__game;
    window.__frames.inc=0;g.holdAt(0);
    // Observe the one material used for the bar. Do not intercept any other canvas.
    const {at,size}=g.screen().tabletFace.strip;
    const groups=window.__frames.scenes.flatMap(s=>s.children.filter(o=>o.isCamera))
      .flatMap(o=>o.children.filter(t=>t.name==='tablet'));
    if(groups.length!==1)throw Error('ambiguous tablet: '+groups.length);
    const bars=groups[0].children.filter(o=>o.position.x===at[0]&&o.position.y===at[1]&&
      o.geometry.parameters.width===size[0]&&o.geometry.parameters.height===size[1]&&o.material.map?.isCanvasTexture);
    if(bars.length!==1)throw Error('ambiguous tablet strip');
    const bar=bars[0],c=bar.material.map.image,ctx=c.getContext('2d');
    const obs=window.__sheetProof={bar,c,keys:[],draws:[]};
    const native=ctx.fillText;
    ctx.fillText=function(...a){
      const result=native.apply(this,a),m=this.getTransform();
      obs.draws.push({a,font:this.font,fill:this.fillStyle,textBaseline:this.textBaseline,textAlign:this.textAlign,
        direction:this.direction,m:[m.a,m.b,m.c,m.d,m.e,m.f]});
      return result;
    };
    for(const type of ['keydown','keyup'])addEventListener(type,e=>obs.keys.push([e.code,e.type,e.isTrusted,e.repeat,g.night().step??null]),true);
    return [g.screen().tabletWords,settings.every(([k,v])=>g.set(k,v)),c.width,c.height];
  },settings);
  report.strip=initial.slice(2);assert.deepEqual(initial.slice(0,2),[null,true]);
  const presses=[];
  const press=async code=>{presses.push(code);await keys.press(code);};
  await press('Enter');
  assert.deepEqual(await G(([x,z])=>{
    const g=window.__game;
    return [g.night().phase,g.night().seed,g.put(x,z,x,z-3)];
  },at),['night',seed,true]);
  const advance=step=>G(step=>new Promise((yes,no)=>{
    const g=window.__game,F=window.__frames;let budget=40;
    g.holdAt(step);F.inc=.8;
    function tick(){
      const n=g.night();
      if(n.step===step){F.inc=0;return yes();}
      if(n.phase!=='night'||n.step>step||--budget===0){F.inc=0;return no(Error('could not reach '+step+' from '+n.step));}
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }),step);

  // Redraw the ACTUAL calls on an unattached, wider canvas. Count off-edge
  // pixels only if the full original rectangle matches this replay exactly.
  function observe(){
    const g=window.__game,s=g.screen(),n=g.night(),w=s.tabletWords;
    const {bar,c,draws}=window.__sheetProof;
    if(!s.tablet||!bar.parent.visible||!bar.visible||bar.material.map.image!==c||!w)throw Error('not the raised tablet');
    const ctx=c.getContext('2d'),W=c.width,H=c.height;
    const d=ctx.getImageData(0,0,W,H).data;
    const calls=draws.slice(-w.lines.length);
    // A browser can change raster paths when pixels are read on successive
    // frames. Change only the detached copy. Never relax the exact comparison.
    function replay(frequent){
      const test=document.createElement('canvas');test.width=W*4;test.height=H;
      const r=test.getContext('2d',frequent?{willReadFrequently:true}:{});
      r.fillStyle='rgb('+d[0]+','+d[1]+','+d[2]+')';r.fillRect(0,0,test.width,H);
      const lines=calls.map(({a,m,fill,...style})=>{
        Object.assign(r,style,{fillStyle:fill});
        r.setTransform(...m);r.fillText(...a);
        const [text,x,y]=a,M=r.measureText(text);
        return {text,x,y,width:M.width,left:x-M.actualBoundingBoxLeft,right:x+M.actualBoundingBoxRight,
          top:y-M.actualBoundingBoxAscent,bottom:y+M.actualBoundingBoxDescent,ink:0,lost:0,lastX:-1,visibleLastX:-1};
      });
      const copy=r.getImageData(0,0,test.width,H).data;
      let mismatches=0,unassigned=0;
      for(let y=0;y<H;y++)for(let x=0;x<test.width;x++){
        const i=4*(y*test.width+x),j=4*(y*W+x);
        if(x<W&&(copy[i]!==d[j]||copy[i+1]!==d[j+1]||copy[i+2]!==d[j+2]||copy[i+3]!==d[j+3]))mismatches++;
        if(copy[i]===d[0]&&copy[i+1]===d[1]&&copy[i+2]===d[2])continue;
        const hits=lines.filter(l=>y>=Math.floor(l.top)&&y<Math.ceil(l.bottom));
        if(hits.length!==1){unassigned++;continue;}
        const l=hits[0];l.ink++;l.lastX=Math.max(l.lastX,x);
        if(x>=W)l.lost++;else l.visibleLastX=Math.max(l.visibleLastX,x);
      }
      r.font=ctx.font;
      return {lines,mismatches,unassigned,frequent,fullWidth:r.measureText(w.sheet).width};
    }
    const normal=replay(false),matched=normal.mismatches===0?normal:replay(true);
    return {step:n.step,t:n.t,clock:n.clock,player:n.player,awake:n.creatures.some(o=>o.awake),faults:n.faults,
      said:s.said,prompt:s.prompt,boxes:[s.saidAt,s.promptAt],feed:s.feed.drawn,words:w,calls,W,H,
      defaultMismatches:normal.mismatches,...matched,image:c.toDataURL()};
  }
  const label=code=>{
    const j=map.jobs.find(x=>x.code===code),room=map.rooms.find(r=>r.id===j.room);
    return j.what+' ('+room.name+')';
  };
  const snap=async (id,step,count,cam)=>{
    await advance(step);await F.wait(1);
    const row=await G(observe),w=row.words;
    row.id=id;row.strip=put(id+'-strip',Buffer.from(row.image.split(',')[1],'base64'));delete row.image;
    report.rows.push(row);save();
    assert.equal(row.step,step);assert(!row.awake&&row.player.tablet);
    assert.deepEqual([row.player.x,row.player.z],at);
    assert.deepEqual([row.W,row.H],report.strip);assert.deepEqual([row.strip.width,row.strip.height],report.strip);
    assert.equal(row.said,'');assert.equal(row.prompt,'');assert.deepEqual(row.boxes,[null,null]);
    assert.deepEqual(row.faults.map(j=>[j.code,j.brokeAt,j.fixedAt,j.worked]),
      jobs.slice(0,count).map((j,i)=>[j,2+i*3,-1,0]));
    assert.equal(row.player.cam,cam-1);assert.equal(w.camera,cam);assert.equal(w.name,map.cams[cam-1].name);
    assert.equal(w.clock,row.clock);assert.equal(w.noPicture,null);assert(row.feed>0);
    assert.equal(w.sheet,count?'Broken: '+jobs.slice(0,count).map(label).join('; '):'Nothing broken yet.');
    assert.deepEqual(row.lines.map(l=>l.text),w.lines);assert(row.lines.length>=2);
    for(const {a,m} of row.calls){assert.equal(a.length,3);assert.deepEqual(m,[1,0,0,1,0,0]);}
    assert.equal(row.mismatches,0,'replayed texture does not match');
    assert.equal(row.unassigned,0,'ink outside line bands');
    for(const l of row.lines)assert(l.ink>0&&l.left>=0&&l.right<row.W*4&&l.top>=0&&l.bottom<=row.H);
    row.shortened=w.lines.slice(1).join(' ')!==w.sheet;
    row.lost=row.lines.reduce((s,l)=>s+l.lost,0);
    if(views.includes(id)){
      row.view=put(id,await page.screenshot({type:'png',timeout:60000}));
      assert.deepEqual([row.view.width,row.view.height],[size.width,size.height]);
      assert.equal(await G(()=>window.__game.night().step),step);
    }
    console.log(id,cam,w.sheet.length,w.lines.slice(1).map(s=>s.length),row.lines.map(l=>[l.visibleLastX,l.lastX,l.lost]),row.shortened);
    save();return row;
  };
  await advance(2);await press('Tab');
  await snap('empty',6,0,1);
  for(let i=0;i<3;i++){
    await press('Digit'+cameras[i]);
    await snap('open'+(i+1),13+12*i,i+1,cameras[i]);
  }
  await press('Digit7');
  const switched=await snap('camera',41,3,7);
  await press('Tab');await advance(45);
  assert.deepEqual(await G(()=>{const g=window.__game;return [g.screen().tabletWords,g.screen().tablet,g.night().player.tablet];}),[null,false,false]);
  await press('Tab');
  const again=await snap('reopen',49,3,7);
  for(const row of [switched,again]){
    assert.deepEqual(row.lines.slice(1),report.rows[3].lines.slice(1));assert.equal(row.words.sheet,report.rows[3].words.sheet);
  }
  report.keys=await G(()=>window.__sheetProof.keys);
  assert.deepEqual(report.keys.map(k=>k.slice(0,4)),presses.flatMap(k=>['keydown','keyup'].map(t=>[k,t,true,false])));
  assert.deepEqual(errors,[]);assert.deepEqual(report.requests,[]);clean();
  report.complete=true;report.failures=report.rows.filter(r=>r.shortened||r.lost).map(r=>r.id);
  console.log('SHEET',place,tier,rev,'missing words or lost ink:',report.failures);
} finally {
  save();await browser?.close();await site.close();
}
process.exit(report.failures.length?2:0);
