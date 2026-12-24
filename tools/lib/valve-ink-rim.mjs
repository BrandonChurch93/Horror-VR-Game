// Forensics for a REJECTED VR build. Reproduce the failure, not an
// alternative acceptance test. The product gate is valve-ink-evidence.mjs.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {Matrix4,Vector4} from 'three';
import {sha,hash} from './listener-walk.mjs';
import {identity} from './valve-ink-run.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {readInk} from './valve-glance-pixels.mjs';
import {compare} from './valve-ink-evidence.mjs';

const eq=assert.deepStrictEqual,targets=['left','tablet','right'],n=320,step=7203;
const pins=['bbaac72d5c897fa1acfea823167b7de00a413980fc3e274356a69f054c921708',
  'af5816f076cb2b806c061b49e1d0f33eb596a2a1b5335779622d0680388f7ac2'];
const bytes=(w,file)=>read(join(w,file));
function saved(w,i){
  const root=join(w,i?'ink493-cloud':'glance492-cloud'),b=bytes(root,'receipt.json');
  eq(sha(b),pins[i]);const rec=JSON.parse(b);
  eq([rec.ok,rec.errors,rec.host,rec.passes.length],[true,[],'Tesla T4',13]);
  const get=k=>{
    const f=bytes(root,k);eq([f.length,sha(f)],rec.entries[k],k);return f;
  };
  const visit=m=>JSON.parse(gunzipSync(get(m+'/visit.json.gz')));
  const shot=async m=>{
    const v=visit(m),s=v.shots.find(s=>s.step===step);
    eq([v.mode,v.eye,s.frames[0].mode,v.log[s.index].game.steps],[m,n,'live',step]);
    const b=await decode(s,n,k=>get(m+'/'+k));
    assert(b.live.equals(b.held)&&b.live.equals(b.again));
    return {s,b};
  };
  return {rec,visit,shot};
}
const delta=(a,b,p)=>a[p]!==b[p]||a[p+1]!==b[p+1]||a[p+2]!==b[p+2];
const strong=(a,b,p)=>Math.abs(a[p]+a[p+1]+a[p+2]-b[p]-b[p+1]-b[p+2])>9;
const pixel=(x,y,e)=>3*(n*(2*y+e)+x);
// Count changes to the normal game image on the *unlettered* rim.
// Also compare the two rim-removal passes. A white label can affect
// both, so these counts need not equal the number of changed live pixels.
function mask(a,b,e){
  for(const k of ['bare','bareRim'])assert(a[k].equals(b[k]),k);
  const area=new Uint8Array(n*n),hit=[],lost=[],gain=[];
  let all=0,withRemoval=0,old=0,now=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=pixel(x,y,e),t=y*n+x;
    const rim=delta(a.bare,a.bareRim,i),ink=delta(a.live,b.live,i);
    area[t]=Number(ink)+2*Number(rim);
    if(rim)all++;
    if(rim&&ink)hit.push([x,y]);
    if(rim&&(ink||delta(a.rim,b.rim,i)))withRemoval++;
    const p=strong(a.live,a.rim,i),q=strong(b.live,b.rim,i);
    old+=+p;now+=+q;
    if(p&&!q)lost.push([x,y]);
    if(q&&!p)gain.push([x,y]);
  }
  const axis=j=>hit.map(x=>x[j]);
  const box=hit.length?[Math.min(...axis(0)),Math.min(...axis(1)),Math.max(...axis(0)),Math.max(...axis(1))]:null;
  return {area,stats:{all,old,now,live:hit.length,withRemoval,lost:lost.length,gain:gain.length,box,points:hash(hit)}};
}
// A geometric bound only. Project the original filled letter centres,
// then all non-transparent texels including the outline. This does not
// simulate minification, antialiasing or a player moving their head.
async function room(s,area){
  const {w,h,rows}=await readInk(s),{board,eyes}=s.draw;
  const mm=a=>new Matrix4().fromArray(a);
  const P=mm(eyes[1].proj).multiply(mm(eyes[1].view).invert()).multiply(mm(board.world));
  const [bw,bh]=board.size,rgba=await sharp(Buffer.from(s.letters.png.split(',')[1],'base64')).raw().toBuffer();
  eq([w,h,rgba.length],[1024,256,w*h*4]);
  const outline=[],cut=Math.floor((rows[0].end+rows[1].pts[0][1])/2);
  for(let y=0;y<cut;y++)for(let x=0;x<w;x++)if(rgba[4*(w*y+x)+3])outline.push([x,y]);
  const v=new Vector4();
  function limits(pts){
    const results=[];
    for(let dx=0;dx<=96;dx++){
      let outside=0,wheel=0,min=n,max=-1;
      for(const [u,r] of pts){
        v.set(((u+.5+dx)/w-.5)*bw,(.5-(r+.5)/h)*bh,0,1).applyMatrix4(P);
        assert(v.w>0&&u+dx<w);
        const x=(v.x/v.w+1)*n/2,y=(1-v.y/v.w)*n/2;
        min=Math.min(min,x);max=Math.max(max,x);
        if(x<0||y<0||x>=n||y>=n)outside++;
        else if(area[Math.floor(y)*n+Math.floor(x)]&2)wheel++;
      }
      results.push({dx,outside,wheel,span:[+min.toFixed(3),+max.toFixed(3)]});
    }
    return {firstFit:results.find(q=>!q.outside)?.dx??null,lastClear:results.filter(q=>!q.wheel).at(-1)?.dx??null,
      possible:results.filter(q=>!q.wheel&&!q.outside).map(q=>q.dx),samples:results.filter(q=>[0,64,72,80,88,96].includes(q.dx))};
  }
  const fill=limits(rows[0].pts),stroke=limits(outline);
  eq(fill.samples[0].span,[-14.259,106.24]);eq(fill.samples.at(-1).span,[6.266,116.961]);
  return {fill,stroke};
}

export async function detail(w){
  const [a,b]=await Promise.all([0,1].map(i=>saved(w,i).shot('right')));
  const {area,stats}=mask(a.b,b.b,1);
  eq([stats.live,stats.old,stats.now,stats.withRemoval],[21,708,699,26]);
  const x0=92,y0=136,size=40,scale=16,colors=[[9,18,29],[245,239,213],[55,151,211],[255,136,50]];
  const image=Buffer.alloc(2*size*size*3);let shown=0;
  for(let j=0;j<size;j++)for(let i=0;i<size;i++){
    const x=x0+i,y=y0+j,t=area[y*n+x],p=pixel(x,y,1),q=(2*size*j+i)*3;
    b.b.live.copy(image,q,p,p+3);image.set(colors[t],q+3*size);
    if(t===3)shown++;
  }
  eq(shown,21);
  const raster=await sharp(image,{raw:{width:2*size,height:size,channels:3}}).resize(1280,640,{kernel:'nearest'}).raw().toBuffer();
  return {raster,desc:{eye:'right',step,x0,y0,size,scale,colors,shown,mask:stats.points,rgb:sha(raster)}};
}

export async function diagnose(w,replay){
  const b=bytes(w,'pixels493.json'),report=JSON.parse(b);
  eq(sha(b),'80b78be443358f09135baac210adf75d5060c2bdc6a26de1983ec86366a00e35');
  if(replay)eq(hash(await compare(w,identity(w))),hash(report),'raw repeat');
  const {facts:f,views}=report,stock=JSON.parse(bytes(w,'pixels492.json')).views;
  eq([f.stock,f.receipt],pins);eq(f.faults,targets.flatMap(m=>[[m+' 7203',1,['rim']],[m+' 7203',1,'rim']]));
  eq([f.oldLoss,f.newLoss],[{pairs:20,eyes:40,samples:17535,held:79},{pairs:0,eyes:0,samples:0,held:79}]);
  const old=saved(w,0),trial=saved(w,1);
  eq([old.rec.test,old.rec.programs,old.rec.browser],[trial.rec.test,trial.rec.programs,trial.rec.browser]);
  const changed=[],masks=[],moved=[];
  let index=0;
  for(const {label:m} of trial.rec.passes){
    const a=old.visit(m),z=trial.visit(m);
    eq(a.log,z.log,m+' gameplay');eq(a.shots.length,z.shots.length);
    for(const [j,x] of a.shots.entries()){
      const y=z.shots[j],k=x.step,p=stock[index],q=views[index++];
      eq([y.step,p.mode,p.k,q.mode,q.k],[k,m,k,m,k]);
      if(k===7291&&m==='catch'){
        const r=z.log[y.index];eq([r.phase,r.result.caughtBy,r.result.faultsAtEnd],['caught','listener',['J4']]);
      }
      if(x.frames[0].rgb===y.frames[0].rgb){eq(p,q);continue;}
      changed.push([m,k]);
      const {eyes:pa,ink:u,...rest}=p,{eyes:qa,ink:v,...other}=q;
      eq(rest,other);assert.notEqual(u,v);
      for(const [e,eye] of pa.entries()){
        const {crop:c,rim:r,...before}=eye,{crop:d,rim:t,...after}=qa[e];
        eq(before,after);eq(c.runs[1],d.runs[1]);eq(d.out,0);
        assert(c.out>0);
        if(hash(r)!==hash(t))moved.push([m,k,e]);
      }
    }
  }
  eq(index,138);eq(changed.length,20);eq(changed,f.fixes.map(t=>[t.mode,t.k]));
  eq(moved,targets.map(m=>[m,step,1]));
  for(const t of f.fixes)for(const [e,a] of t.angles.entries()){
    const rim=targets.includes(t.mode)&&t.k===step&&e===1?21:0;
    eq(a.hit,{outside:0,timer:0,enemy:0,rim,red:0,picture:0,strip:0,tiles:0});
    assert(a.count>0&&a.minY>=0&&a.maxY<t.ink.cut);
  }
  for(const m of targets){
    const [a,z]=await Promise.all([old.shot(m),trial.shot(m)]);
    const l=mask(a.b,z.b,0),r=mask(a.b,z.b,1);
    eq([l.stats.live,l.stats.withRemoval,l.stats.old],[0,0,l.stats.now]);
    const s=r.stats,was=m==='right'?708:760;
    eq([s.live,s.withRemoval,s.old,s.now,s.lost,s.gain],[21,26,was,was-9,9,0]);
    const geometry=await room(a.s,r.area);
    const {fill,stroke}=geometry;
    eq([fill.firstFit,fill.lastClear,fill.possible],[66,77,Array.from({length:12},(_,i)=>66+i)]);
    eq([stroke.firstFit,stroke.lastClear,stroke.possible],[74,70,[]]);
    eq(s.box,[115,152,117,159]);
    masks.push({m,...s,geometry});
  }
  const extent=(r,m,k)=>r.find(v=>v.mode===m&&v.k===k).eyes.map(e=>e.crop.runs[0].extent[0]);
  const examples=[['beam',7137],['right',7203]].map(([m,k])=>[m,k,extent(stock,m,k),extent(views,m,k)]);
  const displacements=[...new Set(f.fixes.map(t=>t.ink.dx))].sort((a,b)=>a-b);
  const hit=f.fixes.flatMap(t=>t.angles).reduce((s,a)=>s+a.count,0);
  const anchors={changed:changed.length,unchanged:index-changed.length,displacements,examples,hit,meet:f.meet.length};
  const {desc}=await detail(w);
  console.log('Checked anchors',JSON.stringify(anchors));
  console.log('Rim contact',JSON.stringify(masks));
  console.log('Detail',JSON.stringify(desc));
  console.log('Result seal',hash(report));
  console.log('REJECT VR 551: the right eye loses strong wheel contrast at step 7203.');
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,flag,...rest]=process.argv.slice(2);eq(rest,[]);assert(w&&[undefined,'--replay'].includes(flag));
  sharp.cache(false);sharp.concurrency(1);
  await diagnose(w,flag==='--replay');
}
