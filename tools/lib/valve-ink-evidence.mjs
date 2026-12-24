// R646: compare the same controls and the same rays, not two visually
// similar screenshots. The old and new receipts each stand on their own.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {verify,decode,catalogue} from './valve-glance-cloud.mjs';
import {measure,readInk} from './valve-glance-pixels.mjs';
import {evidence,recorded} from './valve-glance-evidence.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
const changed=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
const fields=(o,keys)=>Object.fromEntries(keys.map(k=>[k,o[k]]));
const rgba=async s=>{
  const {width:w,height:h,png}=s.letters;
  const {info,data}=await sharp(Buffer.from(png.split(',')[1],'base64')).raw()
    .toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels],[w,h,4]);
  return data;
};

// The glyph fill alone could miss a missing outline or a shortened line.
// Translate all four channels including the outline, and insist that the
// second line remains byte-for-byte identical at its original coordinate.
export function exactShift(a,b,w,h,dx,cut){
  assert(Number.isSafeInteger(dx)&&dx!==0&&Math.abs(dx)<w);
  eq([a.length,b.length],[w*h*4,w*h*4]);
  assert(cut>0&&cut<h);
  const mid=cut*w*4;
  assert(a.subarray(mid).equals(b.subarray(mid)),'countdown texture changed');
  const expected=Buffer.alloc(mid);
  for(let j=0;j<cut;j++){
    const begin=j*w*4,end=begin+w*4;
    const l=begin+Math.max(0,-dx)*4,r=end-Math.max(0,dx)*4;
    assert(!a.subarray(begin,l).some(Boolean)&&!a.subarray(r,end).some(Boolean),'clipped stroke');
    a.copy(expected,l+4*dx,l,r);
  }
  assert(expected.equals(b.subarray(0,mid)),'changed letter shape');
}
async function compareInk(a,b){
  const [u,v]=await Promise.all([readInk(a),readInk(b)]);
  eq([u.w,u.h,u.rows.length],[v.w,v.h,2]);eq(v.rows.length,2);
  const dx=v.rows[0].pts[0][0]-u.rows[0].pts[0][0];
  const cut=Math.floor((u.rows[0].end+u.rows[1].pts[0][1])/2);
  for(let j=0;j<2;j++){
    const old=u.rows[j],now=v.rows[j];
    eq(now.pts.length,old.pts.length);
    for(const [i,[x,y]] of old.pts.entries()){
      const t=now.pts[i];assert(t[0]===x+(j?0:dx)&&t[1]===y,'changed glyph fill');
    }
  }
  exactShift(await rgba(a),await rgba(b),u.w,u.h,dx,cut);
  return {dx,cut,h:u.h,top:u.rows[0].pts.length,lower:u.rows[1].pts.length};
}

// Look for affected pixels in either eye. Membership is tested on
// actual submitted tablet faces. The unlettered passes isolate the
// wheel and Listener contributions independently of the prompt.
function protectedPixels(a,b,s,n,e,ink,lamp){
  const {draw:d}=s,lens=d.eyes[e],board=plane(lens,d.board,n);
  const faces=['picture','strip','tiles'].filter(k=>d.drawn&&d.calls.some(([t,i])=>t===k&&i===e))
    .map(k=>[k,plane(lens,d.faces[k],n)]);
  const hit={outside:0,timer:0,enemy:0,rim:0,red:0,picture:0,strip:0,tiles:0};
  let count=0,minY=Infinity,maxY=-Infinity;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=3*((2*y+e)*n+x);
    if(!changed(a.live,b.live,i))continue;
    count++;
    const uv=board.inside(x,y);
    if(!uv)hit.outside++;
    else{
      const j=uv[1]*ink.h;
      if(j>=ink.cut)hit.timer++;
      minY=Math.min(minY,j);maxY=Math.max(maxY,j);
    }
    for(const [key,q] of faces)if(q.inside(x,y))hit[key]++;
    for(const [key,mask] of [['enemy','bareEnemy'],['rim','bareRim']]){
      if(changed(a.bare,a[mask],i)||changed(a.live,a[key],i)||changed(b.live,b[key],i))hit[key]++;
    }
    if(lamp?.front){
      const [l,t,r,f]=lamp.box;
      if(x+.5>=l&&x+.5<=r&&y+.5>=t&&y+.5<=f&&a.bare[i]>=128&&
        a.bare[i]>=2*a.bare[i+1]&&a.bare[i]>=2*a.bare[i+2])hit.red++;
    }
  }
  assert(count>0,'no player-view change');
  return {count,minY:+minY.toFixed(3),maxY:+maxY.toFixed(3),hit};
}
function sameVisit(a,b){
  // The entrypoint hash and HTML change; the inputs, outputs, controller
  // transforms, simulation, display geometry and camera histories must not.
  for(const key of ['mode','commands','program','query','eye','iwer','init','device','version','card',
    'first','before','beats','log','final','cameras','stop','interruption','errors','failed','blocked']){
    assert(Object.hasOwn(a,key)&&Object.hasOwn(b,key),a.mode+' missing '+key);
    eq(hash(a[key]),hash(b[key]),a.mode+' '+key);
  }
  eq(a.shots.length,b.shots.length);
  const names=v=>v.assets.map(x=>x===v.summary.asset?'ENTRY':x).sort();
  eq(names(a),names(b));
}
const pose=s=>fields(s,['step','label','index','clock','draw','head','lamp','wheel']);
const redFlags=(row)=>Object.entries(row.hit).filter(([,n])=>n).map(([k])=>k);
// Count what was actually captured, not the full set of planned
// intervals. The swap at 7203 is sampled, but its first row is intact.
export function clipped(rows){
  return rows.filter(x=>x.eyes.some(t=>t.crop?.out)).map(x=>[x.mode,x.k,...x.eyes.map(t=>t.crop.out)]);
}
export function baseline(rows){
  const swap=rows.find(r=>r.mode==='swap'&&r.k===7203);
  eq(swap.eyes.map(t=>t.crop.out),[0,0]);
  const taken=['left','tablet','right','swap','beam'].flatMap(m=>
    (m==='beam'?[7137]:m==='swap'?[7053,7056,7137,7164]:[7053,7056,7137,7164,7203])
    .map(k=>[m,k,...(k===7203?[77,940]:[9,843])]));
  eq(clipped(rows),taken,'R645 clipped eyes');
  return taken;
}
// The wheel keeps turning under a stationary gaze. The changing seconds
// must not move the first line. Only four of these inputs have readbacks;
// distinguish those from the observations of the controller and game.
export async function steadyGaze(v,views,original){
  const held=v.log.filter(r=>r.phase==='night'&&r.wheel.left.held);
  const still=held.filter(r=>r.game.steps>=6990&&r.game.steps<=7164);
  eq(still.map(r=>r.game.steps),Array.from({length:59},(_,i)=>6990+i*3));
  eq(new Set(still.map(r=>hash([r.head,r.board,r.inside]))).size,1);
  eq(new Set(still.map(r=>r.prompt)).size,13);
  eq([still[0].wheel.work,still.at(-1).wheel.work],[.25,3.25]);
  assert.notEqual(still[0].wheel.angle,still.at(-1).wheel.angle);
  const shots=v.shots.filter(s=>still.includes(v.log[s.index]));
  eq(shots.map(s=>s.step),[7053,7056,7137,7164]);
  const top=new Set(),bottom=new Set();
  for(const s of shots){
    const {h,w,rows}=await readInk(s),b=await rgba(s);
    const cut=Math.floor((rows[0].end+rows[1].pts[0][1])/2);
    assert(cut>0&&cut<h);
    const {eyes}=views.find(x=>x.mode===v.mode&&x.k===s.step);
    const first=eyes.map(e=>e.crop.runs[0]);
    eq(first.map(r=>r.out),original?[9,843]:[0,0]);
    top.add(hash([s.draw.eyes,s.draw.board,first,sha(b.subarray(0,cut*w*4))]));
    bottom.add(sha(b.subarray(cut*w*4)));
  }
  eq(top.size,1,v.mode+' first line moved at fixed gaze');
  eq(bottom.size,3,v.mode+' countdown did not advance as recorded');
  return [...bottom];
}
export async function compare(w,trial){
  const old=join(w,'glance492-cloud'),next=join(w,'ink493-cloud');
  const raw=read(join(w,'pixels492.json')),base=JSON.parse(raw);
  eq(sha(raw),'836e0093bfc7c6349eb23979a804284db37af770ab009d9b40af1b5f759a4cb8');
  const prior=evidence(old,base);recorded(base,prior);baseline(base.views);
  const stock=catalogue(join(w,'glance492-stage'),old);
  eq(stock.receipt,base.receipt);
  const {visits,views,totals,receipt}=await verify(join(w,'ink493-stage'),next,measure,trial);
  const result=evidence(next,{receipt,totals,views});
  eq([result.pairs,result.trace],[prior.pairs,prior.trace],'matching plays');
  const shared=['packets','steps','callbacks','shots','frames','feeds','drift','logs'];
  eq(fields(totals,shared),fields(base.totals,shared));
  const fixes=[],faults=[],off=v=>v.eyes.map(q=>q.crop?.out??0);
  const frames={all:0,unlettered:0,changed:0,identical:0};
  let row=0;
  for(const [m,v] of Object.entries(visits)){
    const a=JSON.parse(gunzipSync(stock.collect(m+'/visit.json.gz')));
    sameVisit(a,v);
    if(['left','tablet','right','swap'].includes(m)){
      eq(await steadyGaze(v,views,false),await steadyGaze(a,base.views,true),m+' timers');
    }
    const n=v.eye;
    for(const [i,t] of v.shots.entries()){
      const s=a.shots[i],x=base.views[row],z=views[row++];
      const label=m+' '+s.step;
      eq(pose(s),pose(t),label+' pose');
      const changedInk=x.ink!==z.ink;
      eq(s.frames.map(f=>f.mode),t.frames.map(f=>f.mode));
      for(const [j,f] of s.frames.entries()){
        const now=t.frames[j],same=f.rgb===now.rgb;
        frames.all++;frames[same?'identical':'changed']++;
        const bare=/^(bare|clear)/.test(f.mode);
        if(bare)frames.unlettered++;
        if(bare||!changedInk)assert(same,label+' '+f.mode+' RGB');
      }
      if(!changedInk){
        eq(x,z,label+' unchanged view');
        if(off(x).some(Boolean))faults.push([label,'still clipped']);
        continue;
      }
      assert(x.grip&&x.phase==='night'&&x.text.startsWith('Turn the wheel valve shut'),label);
      const ink=await compareInk(s,t);
      const p=await decode(s,n,key=>stock.collect(m+'/'+key));
      const q=await decode(t,n,key=>read(join(next,m,key)));
      const angles=[];
      for(const [e,eye] of x.eyes.entries()){
        const b=z.eyes[e];
        eq(eye.crop.runs[1],b.crop.runs[1],label+' timer projection');
        const test=protectedPixels(p,q,s,n,e,ink,eye.lamp);
        const flags=redFlags(test);
        if(flags.length)faults.push([label,e,flags]);
        for(const k of ['over','rim','enemy','lamp','wall','outside','onFeed','drift']){
          assert(Object.hasOwn(eye,k)&&Object.hasOwn(b,k),label+' missing '+k);
          if(hash(eye[k])!==hash(b[k]))faults.push([label,e,k]);
        }
        angles.push({...test,before:eye.crop.runs[0].extent,after:b.crop.runs[0].extent});
      }
      const item={mode:m,k:s.step,n,ink,before:off(x),after:off(z),angles};
      if(item.after.some(Boolean))faults.push([label,'clipped']);
      fixes.push(item);
      console.log('Shift',label,ink.dx,JSON.stringify([item.before,item.after]),JSON.stringify(angles.map(o=>o.after)));
    }
  }
  eq(row,base.views.length);eq(frames.all,totals.frames);
  eq(frames.identical+frames.changed,frames.all);
  const loss=rows=>rows.flatMap(off).filter(Boolean);
  const live=rows=>rows.filter(v=>v.grip&&v.phase==='night');
  const count=rows=>({pairs:rows.filter(v=>off(v).some(Boolean)).length,eyes:loss(rows).length,
    samples:loss(rows).reduce((a,b)=>a+b,0),held:live(rows).length});
  const oldLoss=count(base.views),newLoss=count(views);
  const facts={stock:base.receipt,receipt,totals,frames,oldLoss,newLoss,fixes,faults,
    table:hash(views),evidence:hash(result),meet:result.meet,trace:hash(result.trace)};
  console.log('Comparison',JSON.stringify({...facts,fixes:fixes.length,meet:result.meet.length}));
  return {facts,views};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,dest]=process.argv.slice(2);
  sharp.cache(false);sharp.concurrency(1);
  const {identity}=await import('./valve-ink-run.mjs');
  const report=await compare(w,identity(w));
  if(dest)writeFileSync(dest,JSON.stringify(report)+'\n',{flag:'wx'});
  const {facts:x}=report;
  eq(x.oldLoss,{pairs:20,eyes:40,samples:17535,held:79});
  eq(x.newLoss,{pairs:0,eyes:0,samples:0,held:79});
  eq(x.faults,[],'new obstruction');
  console.log('Stereo PASS',hash(report));
}
