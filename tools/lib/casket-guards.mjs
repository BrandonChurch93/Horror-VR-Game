// R676. Independent second read of the two stereo recordings. Recompute
// the printed area using the R668 elimination method, with the two rows
// recorded at this opening. No replay, game, Three.js or capture reader.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {eye} from './shrine-guards.mjs';
import {game} from './casket-id.mjs';

const eq=assert.deepStrictEqual,w='out/work/',n=640;
const sha=b=>createHash('sha256').update(b).digest('hex'),hash=x=>sha(JSON.stringify(x));
const prior='33f1b91360ae041a4860302f910ad46532788985';
const dir={R675:'effigy522-cpu/',old:'casket523-old/',fresh:'casket523-fresh/'};
const basis='58ef9fd35876dcd776ecc3e453f9e17b94afc1ffe28e160911264a5d26f9babe';
const commands={dash:'4bad8422065e21e4b1f0832058648b6e6c92a5addf3c34be7ab799bd8f1983cf',
  veil:'d396b16685a84e578b277d2e96104432a670ebadcab229d97668e05aa47f1fcb'};
const motion=[37760,37766,37771,37776,37781,37786,37791,37796,37801,37806,37811,
  37816,37821,37852,37876,37877,37880,37890];
const optics={casts:0,ink:0,misses:[],covered:[0,0,0]};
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
  eq(q.letters,sha(png));
  const {data,info}=await sharp(Buffer.from(png.split(',')[1],'base64')).raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,s.draw.board.size],[w,h,4,[.9,.225]]);
  const base=images.get('bare'),live=images.get('live');
  const layers=['bareHands','bareGrip','barePursuer'].map(k=>images.get(k));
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
    const counts=layers.map((b,t)=>{
      const indexes=[];let total=0,bright=0;
      for(let j=0;j<n*n;j++){
        const index=j%n+n*(2*Math.floor(j/n)+e),k=index*3;
        if(!changed(base,b,k))continue;
        total++;
        if(changed(base,live,k)){
          indexes.push(index);
          bright+=+(live[k]>127&&live[k+1]>127&&live[k+2]>127);
        }
      }
      const a=eye.masks;
      eq([total,indexes,indexes.length,bright],[a.sizes[t],a.hits[t],a.over[t],a.solid[t]]);
      if(q.side==='fresh')optics.covered[t]+=indexes.length;
      return indexes;
    });
    checks.push(counts);
  }
  return checks;
};

// Each member may be shared by digest, but the hashes on BOTH records
// must agree. Always reconstruct the difference against this draw's live
// picture, even when its compressed bytes came from an earlier run.
export function library(){
  const book=JSON.parse(read(w+'pixels523.json')),docs={},seen={old:new Set(),fresh:new Set()};
  for(const side of ['R675','old','fresh']){
    const r=read(w+dir[side]+(side==='R675'?'index.json':'record.json'));
    eq(sha(r),side==='R675'?basis:book[side].record);
    docs[side]=JSON.parse(r);
  }
  eq(docs.R675.software,true);assert(docs.R675.renderer.includes('SwiftShader'));
  function file(side,key){
    assert(/^(dash|veil)\/(visit\.json\.gz|step-\d+-[A-Za-z]+\.webp)$/.test(key));
    const [len,h,loc,name]=docs[side].entries[key];
    eq(docs[side].basis,basis);eq(docs[side].id,side);
    assert(loc===side||loc==='R675'||side==='fresh'&&loc==='old');
    if(!key.endsWith('.webp'))eq([loc,name],[side,key]);
    assert(/^(dash|veil)\/(visit\.json\.gz|step-\d+-[A-Za-z]+\.webp)$/.test(name));
    eq(docs[loc].entries[name].slice(0,2),[len,h]);
    const b=read(w+dir[loc]+name);
    eq([b.length,sha(b)],[len,h]);seen[side].add(key);
    return b;
  }
  function visit(side,m){
    const v=JSON.parse(gunzipSync(file(side,m+'/visit.json.gz'))),d=docs.R675;
    eq([v.summary,v.mode,v.eye,v.device,v.card,v.version,v.errors,v.stop,v.failed,v.blocked],
       [docs[side].summary,m,n,'Meta Quest 3',d.renderer,d.browser,[],null,[],[]]);
    eq(v.summary.game,side==='old'?prior:game);
    eq([v.commands,hash(v.log.map(r=>r.controls))],[commands[m],commands[m]]);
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
    if(pics.has('held'))for(const k of ['held','again'])assert(pics.get('live').equals(pics.get(k)));
    return pics;
  }
  function finish(){
    for(const s of ['old','fresh'])eq([...seen[s]].sort(),Object.keys(docs[s].entries).sort());
  }
  return {book,visit,decode,finish};
}
function controls(v){
  const fast=v.mode==='dash',h=v.interruption;
  const first=v.log.slice(0,h.i+1),rest=v.log.slice(h.i+1);
  eq([v.log.length,v.shots.length,v.beats.length,h.t,h.step,h.result.win,h.result.caughtBy,h.result.hides],
     fast?[1261,20,2428,606.75,36406,false,'statue',3]:[1560,50,2880,719.75,43186,true,null,4]);
  eq([v.before,h.result.jobsFixed,h.result.faultsAtEnd,v.first.seed,v.first.night],[{phase:'title',night:0},3,[],12,1]);
  const at=k=>first.find(r=>r.game.steps===k);
  const after=first.slice(1229),use=after.filter(r=>r.intent.use).map(r=>r.game.steps);
  eq(use,fast?[]:[37877]);eq(after.filter(r=>r.controls.left.buttons[3]).map(r=>r.game.steps),fast?[36380]:[]);
  eq(after.filter(r=>r.controls.right.buttons[0]).map(r=>r.game.steps),fast?[]:[36380,37951]);
  if(!fast){
    const a=at(37852).grasp.grip;
    for(const [k,mm] of [[37852,0],[37858,50],[37864,100],[37870,150],[37876,199],[37877,201],[37879,201]]){
      const r=at(k);assert(Math.abs((a[2]-r.grasp.grip[2])*1000-mm)<.001);
      eq([r.cur.code,r.cur.mode,r.cur.held,r.cur.need,r.cur.spent,r.cur.d===.2,r.pulses,r.intent.use],
         ['H17','in',true,.2,mm>200,mm>200,mm>200?7:6,k===37877]);
    }
    eq([at(37880).cur.held,at(37891).game.phase,at(37951).game.torch,at(37966).game.phase,at(43185).player.hidden],
      [false,'entering',false,'hidden','H17']);
    const x=v.beats.filter(b=>b.step>=37965);
    assert(x.every(b=>b.witness.hidden===16&&b.witness.cast.every(a=>a.knows!==16)));
    eq(x.filter((b,i)=>!i||b.witness.cast[0].mode!==x[i-1].witness.cast[0].mode)
      .slice(0,3).map(b=>[b.step,b.witness.cast[0].mode]),[[37965,'goto'],[38115,'search'],[38835,'patrol']]);
  }
  const [home,press,release]=rest.slice(-3);
  eq([home.phase,home.title[1],home.summaryLine,home.reports[0].jobsFixed,home.nightClock],
     ['title',home.reports[0].line,home.reports[0].line,3,fast?'5:03 AM':'6:00 AM']);
  eq([home,press,release].map(r=>[r.controls.left.buttons[0],r.night,r.seed,r.game.steps]),
    [[0,1,12,h.step],[1,2,13,0],[0,2,13,15]]);
  return hash(v.log.map(r=>[r.game,r.head,r.hand,r.cur,r.intent,r.player,r.actors,r.alerts,r.grasp,r.pulses,r.report,r.controls]));
}
export async function check(){
  const {book,visit,decode,finish}=library(),values=[],known=new Map(),moved=[];
  let count=0,frames=0,eyes=0,example;
  for(const side of ['old','fresh']){
    const a=book[side];let pos=0,draws=0;
    for(const m of side==='old'?['veil']:['dash','veil']){
      const v=visit(side,m),body=controls(v);
      values.push([side,m,body,hash(v.beats),hash(v.nextBeats)]);
      for(const s of v.shots){
        const r=v.log[s.index],pics=await decode(side,m,s),q=a.views[pos++],at=[m,s.step,s.age??0];
        draws+=pics.size;
        eq([q.m,q.k,q.age,q.live,q.lens,q.grip,q.hide,q.action,q.prompt,q.phase],
          [...at,sha(pics.get('live')),hash(s.draw.eyes),r.controls.left.buttons[1],r.player.hidden,r.actors[0].mode,r.prompt,r.phase]);
        eq([r.game.steps,r.clock,r.count,s.draw.mode,s.frames[0].mode,r.views],[s.step,s.clock,s.frames[0].frame,'moving','live',2]);
        for(const side of [0,1]){eye(pics,s,side,q);eyes++;}
        const check=m==='veil'&&motion.includes(s.step);
        eq(!!q.letters,check);
        if(check){
          await pixels(s,{...q,side},pics);
          if(s.step===37806&&side==='fresh')example={s,pics,q};
        }
        const key=at.join(':');
        if(side==='old')known.set(key,[q.live,q.lens,hash(s.letters??null),hash(s.head),s.frames.filter(f=>f.mode.startsWith('bare')).map(f=>f.rgb)]);
        if(side==='fresh'&&m==='veil'){
          const [live,...other]=known.get(key);
          eq(other,[q.lens,hash(s.letters??null),hash(s.head),s.frames.filter(f=>f.mode.startsWith('bare')).map(f=>f.rgb)]);
          if(live!==q.live){assert(check);moved.push(s.step);}
        }
      }
    }
    eq([pos,draws],[a.views.length,a.layers]);count+=pos;frames+=draws;
  }
  eq(values[0].slice(1),values[2].slice(1));finish();
  eq([count,eyes,optics.casts,moved],[120,240,72,book.changes]);
  assert(!optics.misses.some(([side])=>side==='fresh'));
  const {q,pics,s}=example,bad=structuredClone(q);bad.eyes[0].ink.changed++;
  assert.throws(()=>eye(pics,s,0,bad),assert.AssertionError);
  const shifted=structuredClone(s);shifted.draw.board.world[12]+=1;
  await assert.rejects(()=>pixels(shifted,q,pics),assert.AssertionError);
  console.log('Guards',count,frames,eyes,JSON.stringify(optics),hash({values,optics,moved}));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(process.argv.slice(2),[]);sharp.cache(false);sharp.concurrency(1);
  await check();
}
