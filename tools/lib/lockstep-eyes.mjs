// R679. Two independent controls: switch the instruction off while
// retaining the tablet, and then take the tablet away too. Do not use
// a later camera refresh as the player's view or as a text difference.
import assert from 'node:assert/strict';
import {readFileSync,existsSync,writeFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {Matrix4,Vector4} from 'three';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {crop,readInk} from './valve-glance-pixels.mjs';
import {compareEye} from './stall-xr-pixels.mjs';
import {support} from './portico-eyes.mjs';
import {region} from './vitrine-eyes.mjs';
import {open} from './lockstep-run.mjs';
import {objects,cutaways,marks} from './lockstep-live.mjs';

const eq=assert.deepStrictEqual,n=640,eyes=f=>[f(0),f(1)],round=x=>+x.toFixed(4);
const matrix=v=>new Matrix4().fromArray(v);
const cap=x=>x[0].toUpperCase()+x.slice(1);
const change=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
const bright=(b,i)=>Math.min(b[i],b[i+1],b[i+2])>=128;
const fitting=JSON.parse(readFileSync('data/rooms.json')).antiq.own_things.find(x=>x.code==='J7');
eq([fitting.face,fitting.tell,fitting.lens],[[-1,0],[59.2,1.25,23.545],[59.2,1.25,22.88]]);
assert(readFileSync('src/game/things.js','utf8').includes('fault: [0.12, 0.05, 0.012], lens: [0.03, 0.05, 0.012]'));

function each(q,e,fn){
  const [l,t,r,d]=q.box;
  for(let y=Math.max(0,Math.floor(t));y<Math.min(n,Math.ceil(d));y++)
    for(let x=Math.max(0,Math.floor(l));x<Math.min(n,Math.ceil(r));x++){
      const a=q.inside(x,y);if(a)fn(3*((2*y+e)*n+x),a[0],a[1],x,y);
    }
}

// A face is not a bounding box. Use the perspective-correct local
// coordinates of each eye sample. The repair list uses four equal
// rows; keep even the blank rows to expose partial clipping.
function tablet(d,e,b,name){
  const p=plane(d.eyes[e],d.faces[name],n);
  const parts=Array.from({length:name==='tiles'?9:name==='strip'?4:1},()=>({
    total:0,visible:0,liveBright:0,plain:0,lost:0,ink:0,refresh:0,brightAdded:0,brightRemoved:0
  }));
  const raw=b.bare??b.held,off=b.noTablet??b.clear;
  const calls=d.calls.filter(([k,i])=>k===name&&i===e).length;
  assert(calls===0||calls===1);
  each(p,e,(i,u,v)=>{
    const a=parts[Math.floor((name==='tiles'?u:v)*parts.length)];
    const would=change(raw,b.clear,i),seen=change(b.held,off,i);
    a.total++;a.visible+=+seen;a.plain+=+would;a.lost+=+(would&&!seen);
    a.ink+=+change(b.held,raw,i);a.liveBright+=+bright(b.live,i);
    // Distinguish the light lettering from a change to the dark edging.
    // Neither count on a numbered tile implies that its numeral is lost.
    a.brightAdded+=+(!bright(raw,i)&&bright(b.held,i));
    a.brightRemoved+=+(bright(raw,i)&&!bright(b.held,i));
    a.refresh+=+change(b.live,b.held,i);
  });
  for(const a of parts){
    assert(!a.total||calls===1,name+' was not submitted');
    assert(a.lost<=a.ink&&a.lost<=a.plain&&a.brightAdded+a.brightRemoved<=a.ink);
    if(name!=='picture')eq(a.refresh,0);
  }
  return {calls,whole:p.worst<=1,box:p.box.map(round),parts};
}

// The two emitting faces, not a red-pixel count across the whole door.
// A tablet digit located over the signal can be bright too. Count the
// underlying red/green witness separately and flag any overdraw.
function light(lens,e,b,name){
  const [x,y,z]=fitting[name],size=[name==='lens'?.03:.12,.05];
  const world=new Matrix4().makeRotationY(-Math.PI/2).setPosition(x-.012,y,z).toArray();
  const p=plane(lens,{world,size},n),raw=b.bare??b.held,original=b.clear??raw;
  let total=0,ink=0,slab=0;
  const tones=[original,raw,b.held,b.live],red=tones.map(()=>0),green=tones.map(()=>0);
  each(p,e,i=>{
    total++;ink+=+change(b.held,raw,i);slab+=+change(raw,original,i);
    for(let j=0;j<tones.length;j++){
      const t=tones[j];
      red[j]+=+(t[i]>Math.max(t[i+1],t[i+2])+12);
      green[j]+=+(t[i+1]>Math.max(t[i],t[i+2])+12);
    }
  });
  return {total,ink,slab,red,green};
}

// Keep the timer separate from the instruction. Measure the projected
// height of a vertical stroke through the range of the bright source
// row at each end and centre. A tilted baseline alone is not height.
function print(d,e,b,ink,gap){
  const lens=d.eyes[e],p=plane(lens,d.board,n),letters=crop(d,lens,n,ink);
  const [w,h]=d.board.size,clip=matrix(lens.proj).multiply(matrix(lens.view).invert()).multiply(matrix(d.board.world));
  const point=(x,y)=>{
    const v=new Vector4((x/ink.w-.5)*w,(.5-y/ink.h)*h,0,1).applyMatrix4(clip);
    assert(v.w>0&&Math.abs(v.z)<v.w);
    return [(1+v.x/v.w)*n/2,(1-v.y/v.w)*n/2];
  };
  const last=ink.rows.at(-1);
  assert(ink.rows.length===2&&gap&&gap[0]<gap[1]);
  const boundary=(gap[0]+gap[1])/2;
  const mask=ink.rows[0].pts.concat(last.pts.filter(([x])=>x+.5<boundary));
  const timer=last.pts.filter(([x])=>x+.5>=boundary);
  assert(timer.length>0&&mask.length>timer.length);eq(timer.length+mask.length,letters.all);
  const middle=(ink.rows[0].end+last.pts[0][1])/2;
  const parts=[ink.rows[0].pts,last.pts.filter(([x])=>x+.5<boundary),timer].map(pts=>{
    const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
    const l=Math.min(...xs),r=Math.max(...xs)+1,t=Math.min(...ys),f=Math.max(...ys)+1;
    const height=[l,(l+r)/2,r].map(x=>{
      const a=point(x,t),b=point(x,f);return round(Math.hypot(b[0]-a[0],b[1]-a[1]));
    });
    return {source:pts.length,box:[l,t,r,f],height,white:0,changed:0,liveWhite:0};
  });
  each(p,e,(i,u,v)=>{
    const j=v*ink.h<middle?0:u*ink.w<boundary?1:2,t=parts[j];
    if(!change(b.held,b.bare,i))return;
    t.changed++;t.white+=+bright(b.held,i);t.liveWhite+=+bright(b.live,i);
  });
  return {letters,parts,box:p.box.map(round),pixels:region(b.held,b.bare,e)};
}

function checkEye(s,e,b,ink){
  const {draw:d,step:k}=s,lens=d.eyes[e],a={};
  if(ink)a.type=print(d,e,b,ink,s.gap);
  if(d.drawn){
    for(const f of ['picture','tiles','strip'])a[f]=tablet(d,e,b,f);
    const refresh=region(b.live,b.held,e);
    // The post-repair exposure reaches partially covered boundary pixels.
    // Keep centre counts strict. Separately account for each edge hit,
    // and never allow this exception when measuring the instruction.
    const centre=a.picture.parts[0].refresh,edge=[];
    if(refresh.size!==centre){
      eq([k,!!ink],[36213,false]);
      const p=plane(lens,d.faces.picture,n);
      for(let y=0;y<n;y++)for(let x=0;x<n;x++){
        const i=3*((2*y+e)*n+x);
        if(!change(b.live,b.held,i)||p.inside(x,y))continue;
        const corners=[-.5,.5];
        assert(corners.some(u=>corners.some(v=>p.inside(x+u,y+v))),'outside camera '+[k,e,x,y]);
        eq(Math.max(...[0,1,2].map(c=>Math.abs(b.live[i+c]-b.held[i+c]))),1);
        edge.push([x,y]);
      }
    }
    eq(refresh.size,centre+edge.length,'camera-only redraw at '+k);
    refresh.edge=edge;
    a.refresh=refresh;
  }else assert(b.live.equals(b.held));
  if(b.pursuer){
    const {changed,strong,projected,inside,headStrong,box}=compareEye(b.held,b.pursuer,n,e,s.head[e]);
    a.body={changed,strong,projected,inside,headStrong,box};
  }
  if(k<=36166){
    a.prompt={};a.slab={};
    const held={...b,live:b.held};
    for(const name of objects){
      const key=cap(name),plain=b.bare??b.held,absent=b['bare'+key]??b[name];
      assert(b[name]&&absent);if(ink)assert(b['bare'+key]);
      const x=support(held,e,n,name);a.prompt[name]=x;
      if(name==='pursuer')eq(x.drawn,a.body.changed);
      if(cutaways.includes(k)){
        assert(b.clear&&b['clear'+key]);
        const y=support({live:plain,[name]:absent,bare:b.clear,['bare'+key]:b['clear'+key]},e,n,name);
        eq(y.drawn,x.possible);a.slab[name]=y;
      }
    }
    for(const x of ['tell','lens'])a[x]=light(lens,e,b,x);
  }
  return a;
}

export async function audit(id){
  const doc=await open(id),v=doc.visit,views=[];
  for(const s of v.shots){
    const k=s.step,r=v.log[s.index],d=s.draw,b=await doc.images(s),ink=await readInk(s);
    eq([k,r.game.steps,r.game.cam,d.drawn,!!b.bare,!!d.board,!!ink,!!s.gap,!!b.clear,!!b.noTablet],
       [marks[views.length],k,1,!!b.clear,!!ink,!!ink,k<=36135,!!ink,d.drawn,!!ink&&d.drawn]);
    if(ink)eq(d.prompt.join(' '),r.prompt);
    if(d.drawn){
      eq(d.tiles,Array.from({length:9},(_,i)=>String(i+1)));
      eq(d.strip[1],k===36213?'Nothing broken right now.':'Broken: Open case (Antiquities)');
    }
    const pair=eyes(e=>checkEye(s,e,b,ink));
    const view={k,time:r.t,open:r.game.tablet,tablet:d.drawn,prompt:r.prompt,board:d.board?.world??null,
      ink:ink?.seal??null,strip:d.strip,led:r.lampCase.set,live:s.frames[0].rgb,held:s.frames.at(-1).rgb,eyes:pair};
    views.push(view);
    console.log('Eye',k,+r.game.tablet,+d.drawn,JSON.stringify(pair.map(a=>[
      a.type?.letters.out,a.type?.parts[2].white,a.type?.parts[2].height[1],
      a.prompt?.door.lost,a.prompt?.door.altered,a.slab?.door?.lost,a.body?.changed,
      a.picture?.parts[0].ink,a.tiles?.parts.map(x=>x.ink),a.strip?.parts[1].ink,
      a.lens?.ink,a.lens?.slab,a.refresh?.size
    ])));
  }
  eq(views.map(v=>v.k),marks);
  const totals=eyes(e=>{
    const sums=(group,key)=>objects.map(x=>views.reduce((s,v)=>s+(v.eyes[e][group]?.[x]?.[key]??0),0));
    const count=(what,idx)=>views.reduce((s,v)=>s+(v.eyes[e][what]?.parts[idx].ink??0),0);
    const buttons=Array.from({length:9},(_,i)=>count('tiles',i));
    return {lost:sums('prompt','lost'),altered:sums('prompt','altered'),slab:sums('slab','lost'),
      picture:count('picture',0),buttons,repair:count('strip',1)};
  });
  console.log('Totals',id,objects.join(','),JSON.stringify(totals));
  return {id,record:doc.digest,views,totals};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [id,mode,...extra]=process.argv.slice(2);eq(extra,[]);assert(!mode||mode==='write');
  sharp.concurrency(1);sharp.cache(false);
  const data=await audit(id),buf=Buffer.from(JSON.stringify(data)+'\n');
  const path='out/work/lockstep526-'+id+'.eyes.json';
  if(mode)writeFileSync(path,buf,{flag:'wx',flush:true});
  if(existsSync(path))assert(readFileSync(path).equals(buf));
  console.log('Paired eyes',id,sha(buf),hash(data.totals));
}
