// Recount callbacks and identify exactly which words reached the long
// canvas and the selectable flat result. An emulator is not a Quest.
// node tools/lib/probe-headset-read.mjs GAME OUT REPORT --make|--read
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write} from 'node:fs';
import {join} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {inspectBuild,pins,corrected} from './comfort-release.mjs';
import {sha} from './locker-night.mjs';
import {recount} from './probe-time.mjs';

const [dir,out,report,mode,...rest]=process.argv.slice(2),eq=assert.deepEqual;
assert(dir&&out&&report&&!rest.length&&['--make','--read'].includes(mode));
const pkg=inspectBuild(dir),pin=pins(pkg.summary.game);
const previous=pin===corrected;
const {probeView}=await pkg.site.load('src/core/probe.js');
const cfg=JSON.parse(read(join(dir,'config/measure.json'))).probe;
const {tiers}=JSON.parse(read(join(dir,'config/showcase.json')));
const bytes=read(join(out,'probe/visit.json.gz')),r=JSON.parse(gunzipSync(bytes));
const norm=s=>s.trim().replace(/\s+/g,' ');
const close=(x,y,d=1e-7)=>assert(Number.isFinite(x)&&Math.abs(x-y)<d,x+' vs '+y);
const limit='Short IWER Quest 3 emulation, SwiftShader. Callback intervals, not scanout, human legibility or real device performance.';
function audit(z){
  const {identity:i,requests,trigger,start,finish,xr,flat,query}=z,n=query.frames;
  eq([i.game,i.served,i.manifest,i.files],[pin.game,pin.js,pin.manifest,pin.files]);
  eq([z.key,z.errors,z.bad],['probe',[],[]]);
  assert(i.card.includes('SwiftShader')&&i.version);
  eq([z.witness,z.device],[sha(read(new URL('./probe-browser.js',import.meta.url))),sha(read('node_modules/iwer/build/iwer.min.js'))]);
  eq(query,{mode:'live',probe:1,tier:'quest',sound:0,seed:1,warm:0,frames:12,
    xrprobehold:4,xrprobeblack:1,xrproberise:1,xrprobetrail:1});
  eq(requests[0].url,'/?'+new URLSearchParams(query));
  eq(requests.filter(v=>v.key===pin.asset).map(v=>v.hash),[pin.js]);
  for(const {method,key,n,type,hash,status,rejected} of requests){
    const b=pkg.files.get(key);assert(b);
    eq([method,n,type,hash,status,rejected],['GET',b.b.length,b.type,b.hash,200,null]);
  }
  eq([flat.trace.lost,flat.trace.hidden,flat.webgl2,flat.lost,flat.words,flat.focus],[0,false,true,false,true,'visible']);
  eq(flat.rawCard,i.card);
  eq([flat.page,flat.drawn],[[1280,640,1],[1280,640]]);
  const laps=(stamps,f,basis)=>{
    const rows=recount(stamps,f,n);
    eq([f.pace,f.setting,f.budget.eyes,f.drew],[tiers.quest.targetFps,'quest',2,[1280,640]]);
    if(previous){
      eq([f.paceIs,f.budget.basis],[undefined,undefined]);
      assert(f.text.includes('pace '+f.pace+' a second')&&!/TARGET|MEASURED|COUNTED|ESTIMATED/.test(f.text));
    }else{
      eq([f.paceIs,f.budget.basis],['target',basis]);
      assert(f.text.includes('TARGET pace '+f.pace+' a second'));
      assert(f.text.includes(basis==='counted'?'a frame for two eyes, COUNTED':'a frame for two eyes, ESTIMATED from one flat view'));
    }
    if(basis==='counted'){
      eq([f.budget.triangles,f.budget.calls],[f.second.mostTriangles,f.second.mostCalls]);
      eq(f.displayMs,trigger.advertised?1000/trigger.advertised:null);
    }else{
      for(const [x,y] of [[f.budget.triangles,f.second.mostTriangles],[f.budget.calls,f.second.mostCalls]])
        assert(x>=y&&x<=2*y);
    }
    for(const [k,l] of [f.first,f.second].entries()){
      const span=stamps[(k+1)*n-1]-stamps[k*n];
      if(previous){eq([l.fps,l.tookMs],[undefined,undefined]);continue;}
      close(l.fps,1000*(n-1)/span);close(l.tookMs,span);
      assert(f.text.includes('LAP '+(k+1)+'   MEASURED '+l.fps.toFixed(1)+' a second'));
    }
    return {basis,labelled:!previous,rows,triangles:f.budget.triangles,calls:f.budget.calls};
  };
  const a=laps(flat.trace.stamps,flat.facts,'estimated');
  eq([start.views,start.presenting,start.probe.n,start.probe.phase,start.probe.armed,start.words.screen],
    [2,true,0,'board',true,'probe-start']);
  assert(trigger.held.at(-1)[0]-trigger.held[0][0]>=1000);
  for(const row of trigger.held)eq(row.slice(1),[0,false,'board',true]);
  eq(trigger.released.at(-1).slice(1),[0,true,'board',false]);
  for(const row of trigger.released)assert(row[1]===0&&row[3]==='board'&&!row[4]);
  const p=finish.probe;
  eq([finish.views,finish.presenting,finish.tier,p.phase,p.n,p.total,p.cuts,p.done,p.glide,p.hold,p.black,p.rise],
    [2,true,'quest','done',2*n,2*n,5,true,false,4,1,1]);
  eq([start.probe.places,p.heavy,p.places.length,new Set(p.places).size],
    [p.places,[...new Set([flat.facts.second.atPicture,flat.facts.second.callsAtPicture])],3,3]);
  for(const t of p.heavy)assert(p.places.includes(t));
  const trace=p.trail.filter(([k])=>k>=0);
  eq([trace.length,xr.stamps.length],[2*n,2*n]);
  for(const [k,[j,d,x,y,z,yaw]] of trace.entries()){
    const phase=k===2*n-1?'done':'walk';
    eq([j,d,...xr.stamps[k].slice(1)],[k,[1,.5,0,0][k%4],k+1,phase,d,k===0]);
    const v=probeView(cfg,p.places[Math.floor(k% n/p.hold)],n);
    // IWER's recorded matrix in this check is the LEFT camera.
    const err=Math.hypot(x-v.pos[0]+Math.cos(v.yaw)*.0315,y-v.pos[1],z-v.pos[2]-Math.sin(v.yaw)*.0315);
    assert(err<.00009,'Left eye outside the planned pose');
    assert(Math.abs(((yaw-v.yaw*180/Math.PI+540)%360)-180)<.0006);
    if(k&&k%4)eq(trace[k].slice(2),trace[k-1].slice(2));
    if(k%4===0&&k)assert(d===1&&trace[k].some((q,h)=>h>=2&&q!==trace[k-1][h]));
  }
  const b=laps(xr.stamps.map(row=>row[0]),xr.facts,'counted');
  eq(z.before.text,flat.facts.text);eq(z.after.text,p.text);
  for(const t of [z.before,z.after]){
    eq(t.position,[0,0,1280,640]);eq(t.visibility,'visible');eq(t.overflow,'auto');
    eq(t.scroll[0],t.scroll[1]);
  }
  assert(p.text.startsWith(xr.facts.text+'\nPLACES')&&p.text.endsWith(p.places.join(', ')));
  assert(p.text!==z.before.text);
  const ink=(state,words,lines)=>{
    const w=state.words,box=w.at.screen;
    assert(box.fits&&box.small>0&&box.small<=1&&lines.length);
    eq(norm(w.screenLines.join(' ')),norm(words));
    eq(norm(lines.map(x=>x.text).join(' ')),norm(words));
    let end=0;
    for(const {width,height,box:[x,y,r,b]} of lines){
      eq([width,height],[2048,1365]);
      assert(x>=0&&r<=width&&r>x&&y>=end&&b<=height&&b>y);
      end=b;
    }
    return {lines:lines.length,scale:box.small,fonts:[...new Set(lines.map(x=>x.font.split('px')[0]))]};
  };
  eq(finish.words.screen,'probe');
  const intro=ink(start,start.probe.startLines.map(x=>x.text).join(' '),trigger.ink);
  const result=ink(finish,p.text,z.ink);
  return {target:flat.facts.pace,advertised:trigger.advertised,flat:a,stereo:b,requested:p.heavy,
    stops:p.places,cuts:p.cuts,held:trigger.held.length,armed:trigger.released.length,
    intro,result,afterText:true,requests:requests.length};
}
const stats=audit(r);
eq(r.photos.map(v=>v.name),['flat','start','result','after']);
for(const v of r.photos){
  const bytes=read(join(out,'probe',v.name+'.webp'));
  eq([bytes.length,sha(bytes)],[v.length,v.stored]);
  const {data,info}=await sharp(bytes).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,sha(data),v.rgb],[1280,640,3,v.rgb,v.full]);
  for(const e of [0,1]){
    let low=255,high=0;
    for(let y=0;y<640;y++)for(let x=e*640;x<(e+1)*640;x++){
      const a=data[(1280*y+x)*3+1];low=Math.min(low,a);high=Math.max(high,a);
    }
    assert(high-low>32);
  }
}
const faults=[t=>t.xr.stamps.pop(),t=>t.flat.trace.stamps[2]++,t=>t.xr.facts.first.fps++,
  t=>t.xr.facts.pace++,t=>t.xr.facts.budget.triangles++,t=>t.flat.facts.budget.basis='counted',
  t=>t.finish.probe.places.fill(1),t=>t.after.text=t.before.text,t=>t.trigger.held[0][2]=true,
  t=>t.ink.at(-1).text='',t=>t.ink[0].box[0]=-1,t=>t.finish.words.at.screen.fits=false,
  t=>t.finish.probe.trail.find(a=>a[0]===4)[1]=0,t=>t.requests.at(-1).hash=''];
for(const edit of faults){const t=structuredClone(r);edit(t);assert.throws(()=>audit(t),assert.AssertionError);}
pkg.site.clean();
const data=Buffer.from(JSON.stringify({limit,receipt:sha(bytes),identity:r.identity,stats,negative:faults.length},null,2)+'\n');
if(mode==='--make')write(report,data,{flag:'wx'});else assert(read(report).equals(data));
console.log(limit,JSON.stringify(stats),faults.length,'negative controls');
console.log('PROBE RECEIPT',sha(data));
