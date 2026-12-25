// R678. Independent second read of the two stereo recordings. Recompute
// the printed area using the R668 elimination method, with the two rows
// recorded at the case. No replay, game, Three.js or capture reader.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {game} from './vitrine-id.mjs';

const eq=assert.deepStrictEqual,w='out/work/',n=640;
const sha=b=>createHash('sha256').update(b).digest('hex'),hash=x=>sha(JSON.stringify(x));
const prior='7c6116b3181d178fda2435cb50d3d78728e5c088';
const dir={R674:'hasp521-cpu/',old:'vitrine525-old/',fresh:'vitrine525-fresh/'};
const basis='177b8764bb29ea8a64eac63fba194c668e5ae571c303d3722eab1309f41f1e94';
const commands={now:'e5d7039ec797b83898713e79bc3d98f0d9b814bad0c7314ddc1bf99a3184ef14',
  secure:'9d04de0a30ee9696ef2da4aed756682f0c81ce80b983b6bf02c89e72d9d90a43'};
const focus=[35491,35535,35876,35914,35986,36030,36033,36045,36046,36091,36135];
const optics={casts:0,ink:0,misses:[]};
// Project the actual light texel centres through the recorded camera.
// Solve the eye system by elimination. No Three.js or game transforms.
const v4=[0,1,2,3];
const xy=(m,p)=>v4.map(i=>m[i]*p[0]+m[i+4]*p[1]+m[i+8]*p[2]+m[i+12]*p[3]);
function inverse(m){
  const a=v4.map(i=>[...v4.map(j=>m[i+j*4]),...v4.map(j=>+(i===j))]);
  for(const i of v4){
    let pivot=i;
    for(let j=i+1;j<4;j++)if(Math.abs(a[j][i])>Math.abs(a[pivot][i]))pivot=j;
    [a[i],a[pivot]]=[a[pivot],a[i]];const d=a[i][i];assert(Math.abs(d)>1e-10);
    for(let j=0;j<8;j++)a[i][j]/=d;
    for(const j of v4)if(i!==j){
      const f=a[j][i];for(let h=0;h<8;h++)a[j][h]-=f*a[i][h];
    }
  }
  return v4.flatMap(j=>a.map(r=>r[j+4]));
}
const pixels=async(s,q,images)=>{
  const {width:w,height:h,png}=s.letters,n=640;
  eq(q.board,s.draw.board.world);
  const {data,info}=await sharp(Buffer.from(png.split(',')[1],'base64')).raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,s.draw.board.size],[w,h,4,[.9,.225]]);
  const base=images.get('bare'),live=images.get('live');
  const changed=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
  const checks=[];
  for(const [e,{proj,view}] of s.draw.eyes.entries()){
    let x0=Infinity,x1=-Infinity,out=0,inside=0;
    const inv=inverse(view);
    for(let j=0;j<w*h;j++){
      const i=j*4;
      if((data[i]&data[i+1]&data[i+2]&data[i+3]&128)===0)continue;
      const pos=xy(s.draw.board.world,[.9*((j%w+.5)/w-.5),.225*(.5-(Math.floor(j/w)+.5)/h),0,1]);
      const [x,y,z,d]=xy(proj,xy(inv,pos));
      assert(d>Math.abs(z));
      const u=n*(x/d+1)*.5;
      x0=Math.min(x0,u);x1=Math.max(x1,u);
      if(x< -d||x>=d||y>d||y<= -d)out++;else inside++;
    }
    const eye=q.eyes[e];
    const endpoints=eye.words.runs.flatMap(r=>r.extent);
    eq([eye.words.runs.length,eye.words.runs.map(r=>r.row).join(' ')],[2,q.prompt]);
    eq([out,inside+out,[+x0.toFixed(3),+x1.toFixed(3)]],
       [eye.words.out,eye.words.all,[Math.min(...endpoints),Math.max(...endpoints)]]);
    optics.casts++;optics.ink+=out+inside;
    if(out)optics.misses.push([q.side,s.step,e,out]);
    const box=probe(base,live,e);
    eq({size:box.size,light:box.light,box:box.box},eye.ink);
    const a=[];
    for(const name of ['Door','Key','Hands','Pursuer']){
      const mask=images.get('bare'+name),off=images.get(name.toLowerCase());
      const projected=probe(mask,base,e),drawn=probe(off,live,e);
      let both=0,altered=0;
      for(const i of projected.hits)if(drawn.hits.has(i)){
        both++;altered+=+(changed(live,base,i)||changed(mask,off,i));
      }
      const lost=projected.size-both,gained=drawn.size-both;
      const t={possible:projected.size,drawn:drawn.size,lost,gained,altered,
        strong:drawn.strong,plainStrong:projected.strong};
      eq(eye[name.toLowerCase()],t);
      a.push([lost,gained,altered]);
    }
    checks.push(a);
  }
  return checks;
};

// Each member may be shared by digest, but the hashes on BOTH records
// must agree. Always reconstruct the difference against this draw's live
// picture, even when its compressed bytes came from an earlier run.
export function library(){
  const book=Object.fromEntries(['old','fresh'].map(k=>[k,JSON.parse(read(w+'vitrine525-'+k+'.eyes.json'))])),docs={},seen={old:new Set(),fresh:new Set()};
  for(const side of ['R674','old','fresh']){
    const r=read(w+dir[side]+(side==='R674'?'index.json':'record.json'));
    eq(sha(r),side==='R674'?basis:book[side].record);
    docs[side]=JSON.parse(r);
  }
  eq(docs.R674.software,true);assert(docs.R674.renderer.includes('SwiftShader'));
  function file(side,key){
    assert(/^(now|secure|flight|pull|bolt|probe)\/(visit\.json\.gz|step-\d+-[A-Za-z]+\.webp)$/.test(key));
    const [len,h,loc,name]=docs[side].entries[key];
    eq(docs[side].basis,basis);eq(docs[side].id,side);
    assert(loc===side||loc==='R674'||side==='fresh'&&loc==='old');
    if(!key.endsWith('.webp'))eq([loc,name],[side,key]);
    assert(/^(now|secure|flight|pull|bolt|probe)\/(visit\.json\.gz|step-\d+-[A-Za-z]+\.webp)$/.test(name));
    eq(docs[loc].entries[name].slice(0,2),[len,h]);
    const b=read(w+dir[loc]+name);
    eq([b.length,sha(b)],[len,h]);seen[side].add(key);
    return b;
  }
  function visit(side,m){
    const v=JSON.parse(gunzipSync(file(side,m+'/visit.json.gz'))),d=docs.R674;
    eq([v.summary,v.mode,v.eye,v.device,v.card,v.version,v.errors,v.stop,v.failed,v.blocked],
       [docs[side].summary,m,n,'Meta Quest 3',d.renderer,d.browser,[],null,[],[]]);
    eq(v.summary.game,side==='old'?prior:game);
    const frames=m==='now'?v.log.slice(0,-4):v.log;
    eq([v.commands,hash(frames.map(r=>r.controls))],[commands[m],commands[m]]);
    if(m==='now')eq(hash(v.log.map(r=>r.controls)),'734f8cf50c30e292fa39c311c6e949a6ea6d86f7d111e8d9245728345f1dc6d4');
    return v;
  }
  async function decode(side,m,s){
    const pics=new Map();
    for(const f of s.frames){
      assert(!pics.has(f.mode));let b;
      if(f.copy!==null){assert(!f.image&&pics.has(f.copy));b=pics.get(f.copy);}
      else{
        const key='step-'+(s.step+(s.age??0))+'-'+f.mode+'.webp',delta=f.mode!=='live';
        const raw=file(side,m+'/'+key);
        eq(f.image,{file:key,webp:sha(raw),delta});
        const {data,info}=await sharp(raw).removeAlpha().raw().toBuffer({resolveWithObject:true});
        eq([info.width,info.height,info.channels],[2*n,n,3]);b=data;
        if(delta){
          const origin=pics.get('live');
          for(let i=0;i<b.length;i++)b[i]=(b[i]+origin[i])&255;
        }
      }
      eq(sha(b),f.rgb);pics.set(f.mode,b);
    }
    assert(pics.get('held').equals(pics.get('again')));
    eq(pics.get('live').equals(pics.get('again')),s.step!==36213);
    return pics;
  }
  function finish(){
    for(const s of ['old','fresh'])eq([...seen[s]].sort(),Object.keys(docs[s].entries).sort());
  }
  return {book,visit,decode,finish};
}

function probe(a,b,side){
  const hits=new Set();
  let x0=n,y0=n,x1=-1,y1=-1,light=0,strong=0;
  for(let i=0;i<n*n;i++){
    const y=Math.floor(i/n),x=i%n,h=3*(n*(2*y+side)+x);
    if(a[h]===b[h]&&a[h+1]===b[h+1]&&a[h+2]===b[h+2])continue;
    hits.add(h);
    x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);
    light+=+(b[h]>128&&b[h+1]>128&&b[h+2]>128);
    strong+=+(Math.abs(a[h]-b[h]+a[h+1]-b[h+1]+a[h+2]-b[h+2])>9);
  }
  return {hits,size:hits.size,light,strong,box:hits.size?[x0,y0,x1,y1]:null};
}
export async function check(){
  const {book,visit,decode,finish}=library(),before=new Map(),moved=[],pairs=[];
  let count=0,frames=0,eyes=0,example;
  for(const side of ['old','fresh']){
    let i=0;
    for(const m of ['now','secure']){
      const v=visit(side,m),early=m==='now';
      eq([v.log.length,v.beats.length,v.shots.length,v.first.night,v.first.seed],
        early?[1215,2374,10,1,12]:[1229,2418,13,1,12]);
      const end=early?35535:36135;
      for(const [step,hand] of [[end-105,[true,false]],[end-102,[false,false]],[end-89,[false,true]],[end,[false,true]],[end+1,[false,false]]]){
        const r=v.log.find(t=>t.game.steps===step);
        eq(r.cabinet.parts.map(x=>x.held),hand);
        eq(r.lampCase.set,step>end?'#30d060':[end-105,end-89].includes(step)?'#400000':'#ff2a1a');
      }
      const last=v.log.at(-1);
      eq([last.game.steps,last.phase,last.alerts[2].fixedAt],early?[35596,'caught',592.25]:[36259,'night',602.25]);
      for(const s of v.shots){
        const pics=await decode(side,m,s),q=book[side].views[i++],r=v.log[s.index];
        const uid=[m,s.step,s.age??0].join(':');
        eq([q.m,q.k,q.age,q.live,q.lens,q.grip,q.prompt,q.action,q.phase],
          [m,s.step,s.age??0,sha(pics.get('live')),hash(s.draw.eyes),r.controls.left.buttons[1],r.prompt,r.actors[0].mode,r.phase]);
        eq([r.game.steps,r.clock,r.count,s.draw.mode,s.frames[0].mode,r.views],[s.step,s.clock,s.frames[0].frame,'moving','live',2]);
        count++;frames+=pics.size;eyes+=q.eyes.length;
        const active=focus.includes(s.step);eq(!!q.board,active);
        const fixed=[hash(s.draw.eyes),hash(s.head),hash(s.letters??null),
          [...pics].filter(([name])=>!active||name.startsWith('bare')).map(([name,v])=>[name,sha(v)])];
        if(side==='old')before.set(uid,[fixed,q.live]);
        else{
          const [known,old]=before.get(uid);eq(fixed,known);eq(q.live!==old,active);
          if(active)moved.push(s.step);
        }
        if(active){
          eq(s.draw.drawn,false);eq(q.prompt,s.draw.prompt.join(' '));
          const changes=await pixels(s,{...q,side},pics);pairs.push([side,uid,changes]);
          if(side==='fresh'&&q.k===36135)example={q,pics,s};
        }
      }
    }
    eq(i,book[side].views.length);
  }
  finish();eq([count,frames,eyes,optics.casts,moved],[46,376,92,44,focus]);
  eq(optics.misses,[]);
  const {q,pics,s}=example,bad=structuredClone(q);bad.eyes[1].door.lost++;
  await assert.rejects(()=>pixels(s,bad,pics),assert.AssertionError);
  const shifted=structuredClone(s);shifted.draw.board.world[12]+=1;
  await assert.rejects(()=>pixels(shifted,q,pics),assert.AssertionError);
  console.log('Independent eyes',JSON.stringify({count,frames,eyes,casts:44,ink:pairs.reduce((t,[side,uid])=>{
    const [m,k]=uid.split(':');return t+book[side].views.find(q=>q.m===m&&q.k===+k).eyes.reduce((a,e)=>a+e.words.all,0);
  },0),moved,changes:hash(pairs)}));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);sharp.cache(false);sharp.concurrency(1);
  await check();
}
