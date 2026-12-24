// R650. Distinguish a board corner, ink outside an eye, and ink occluding
// a creature. Use the original colour buffers, never the status pictures.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {cloud} from './rail-stride-run.mjs';
import {compare,original,omit,same,take,frames} from './rail-stride-fit.mjs';
import {managed,pairs,order} from './rail-stride-live.mjs';
import {earlier,sides} from './valve-glance-live.mjs';
import {modes} from './lobby-chase-live.mjs';
import {lifetime} from './rail-focus-fit.mjs';
import {place,warning} from './rail-return-fit.mjs';
import {inspect} from './lobby-chase-check.mjs';
import {decode} from './valve-glance-cloud.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
const select=(a,m,k)=>{
  const t=a.filter(v=>(v.m??v.mode)===m&&v.k===k);eq(t.length,1,m+' '+k);return t[0];
};
const children=(visits,names)=>Object.fromEntries(names.map(m=>[m,visits[m]]));
const delta=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
const archive=(w,bank,m)=>{
  const b=read(join(w,bank+'-cloud','receipt.json'));
  eq(sha(b),bank==='hunt496'?'6de1cfb235559d34dc159a56f96318134ca1b2acd073afc386795f7201b83a30':
    '8da8c07036bc92c802c4576d1b71a58bfc700bbad2c28e5a4f1006310a3b0b40');
  return original(w,bank,m);
};
const getShot=(v,k)=>{const s=v.shots.filter(t=>t.step===k);eq(s.length,1);return s[0];};
const ref=(w,visits,m)=>pairs.includes(m)?visits[earlier(m)]:archive(w,'hunt496',m);

// Derive bounds again from the affine eye basis and raw canvas bytes.
// Also include transparent-edge antialiasing and the black outline in
// a second test rather than treating those as part of the bright fill.
const textures=new Map();
async function lettering(s,view){
  const {draw:d,letters:l}=s,n=640;
  const raw=Buffer.from(l.png.split(',')[1],'base64'),id=sha(raw);eq(id,view.ink);
  if(!textures.has(id)){
    const {data,info}=await sharp(raw).ensureAlpha().raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[l.width,l.height,4]);
    const points=[];
    for(let i=0;i<data.length;i+=4)if(data[i+3]){
      const bright=Math.min(data[i],data[i+1],data[i+2],data[i+3])>=128;
      points.push([((i/4%l.width+.5)/l.width-.5),.5-(Math.floor(i/4/l.width)+.5)/l.height,bright]);
    }
    assert(points.length);textures.set(id,points);
  }
  const {world:q,size:[width,height]}=d.board;
  return d.eyes.map(({view:v,proj:p},e)=>{
    const tag=view.m+' '+view.k+' '+e;
    const {crop:c}=view.eyes[e];
    const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
    const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
    const [x,y,z]=[0,4,8].map(i=>v.slice(i,i+3)),i=cross(y,z),j=cross(z,x),k=cross(x,y);
    const det=dot(x,i);assert(Math.abs(det-1)<1e-6,tag);
    const pos=(a,b)=>{
      const r=[0,1,2].map(u=>q[u]*a*width+q[u+4]*b*height+q[u+12]-v[u+12]);
      const X=dot(i,r)/det,Y=dot(j,r)/det,Z=dot(k,r)/det;
      const cc=u=>p[u]*X+p[u+4]*Y+p[u+8]*Z+p[u+12],w=cc(3);
      assert(w>Math.abs(cc(2)),tag);return [(1+cc(0)/w)*n/2,(1-cc(1)/w)*n/2];
    };
    let alpha=0,fill=0,missing=0,out=0;
    const bounds=[Infinity,-Infinity];
    for(const [u,t,bright] of textures.get(id)){
      const [x,y]=pos(u,t),lost=x<0||x>=n||y<0||y>=n;
      alpha++;missing+=+lost;fill+=+bright;out+=+(lost&&bright);
      if(bright){bounds[0]=Math.min(bounds[0],x);bounds[1]=Math.max(bounds[1],x);}
    }
    eq([fill,out],[c.all,c.out],'ink totals '+tag);
    eq(bounds.map(x=>+x.toFixed(3)),[Math.min(...c.runs.map(r=>r.extent[0])),
      Math.max(...c.runs.map(r=>r.extent[1]))],'letter bounds '+tag);
    eq(c.runs.map(r=>r.row).join(' '),view.lines.join(' '),tag);
    return {extent:c.runs[0].extent,fill,out,alpha,missing,margin:c.margin};
  });
}

// Recover the two colour fields from independently sealed archives. Compare
// every affected pixel, including any part of the Listener, not just head area.
async function unpack(folder,v,k){
  const s=getShot(v,k),r=JSON.parse(read(join(folder,'receipt.json')));
  return decode(s,v.eye,file=>{
    const key=v.mode+'/'+file,b=read(join(folder,key));eq([b.length,sha(b)],r.entries[key]);return b;
  });
}
async function changed(w,a,b,k){
  const dir=join(w,'stride497-cloud'),old=a.mode.startsWith('old')?dir:join(w,'hunt496-cloud');
  const before=await unpack(old,a,k),now=await unpack(dir,b,k);
  const key=b.mode+' '+k,n=b.eye;eq(n,640);
  for(const field of ['bare','bareEnemy'])assert(before[field].equals(now[field]),key+' '+field);
  return [0,1].map(e=>{
    let was=0,live=0,diff=0,oldOverlap=0,newOverlap=0,edge=0;
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=((y*2+e)*n+x)*3;
      const p=delta(before.live,before.bare,i),q=delta(now.live,now.bare,i);
      const z=delta(before.live,now.live,i),actor=delta(now.bare,now.bareEnemy,i);
      if(z){assert(p||q,key+' outside words');diff++;}
      if(p){was++;oldOverlap+=+actor;}
      if(q){live++;newOverlap+=+actor;edge+=+(!x||!y||x===n-1||y===n-1);}
    }
    assert(was&&live&&diff,key+' visible ink');
    eq([newOverlap,edge],[0,0],key+' actor or edge');
    return {was,live,diff,oldOverlap,newOverlap,edge};
  });
}
function fixed(w,visits,views){
  const rows=[];
  for(const m of sides){
    const a=archive(w,'focus495',m),b=visits[m];
    const t=lifetime(b);eq(t,lifetime(a));eq(t.focused,t.whole);
    for(const key of ['commands','program','log','beats','final','cameras','card','version'])
      same(a[key],b[key],m+' stationary '+key);
    eq(a.shots.map(s=>s.step),b.shots.map(s=>s.step));
    let tablet=0,identical=0;
    for(const s of b.shots){
      const k=s.step,old=getShot(a,k),v=select(views,m,k);
      same(omit(old,'frames'),omit(s,'frames'),m+' setup '+k);
      eq(frames(s),frames(old),m+' all stationary RGB '+k);
      identical+=s.frames.length;
      for(const eye of v.eyes){
        eq(eye.drift,0,m+' held');
        if(v.text===place)eq(eye.crop.out,0,m+' stationary prompt');
        if(eye.over){
          const {picture,strip,tiles,buttons}=eye.over;
          eq([picture,strip,tiles,buttons],[0,0,0,Array(9).fill(0)],m+' tablet overlap '+k);
          tablet++;
        }
      }
    }
    rows.push({m,...t,tablet,identical});
  }
  const sum=key=>rows.reduce((n,r)=>n+r[key],0);
  eq([sum('focused'),sum('whole')],[78,78]);assert(sum('tablet')>0);
  return {rows,focused:sum('focused'),whole:sum('whole'),tablet:sum('tablet'),identical:sum('identical')};
}
function landmarks(views){
  const eyes=(m,k,fn)=>select(views,m,k).eyes.map(fn);
  const lost=(m,k)=>eyes(m,k,e=>e.crop.out);
  for(const [k,counts] of [[2640,[0,489]],[2641,[525,1364]],[2642,[525,1364]]]){
    eq(lost('oldWarn',k),counts,'original left edge '+k);
    eq(lost('warn',k),[0,0],'running edge '+k);
  }
  for(const k of [2640,2641,2642,2645])eq(eyes('warn',k,e=>e.crop.margin),[false,false]);
  for(const m of ['slide','pivot','mirror','quiet','expiry'])
    eq(lost(m,m==='mirror'?2653:['quiet','expiry'].includes(m)?3304:2641),[0,0],m+' trigger');
  const hit=(m,k)=>eyes(m,k,e=>[e.plain.changed,e.seen.changed,e.words.lost,e.words.head]);
  const door=hit('warn',2756);
  eq(door,hit('oldWarn',2756),'switch unchanged');
  eq(door,[[13875,13870,5,0],[13758,13755,3,0]],'switch overlap');
  const look=eyes('look',2741,e=>e.seen.changed);
  eq(look,[11383,11296],'look back');eq(eyes('straight',2741,e=>e.state),['outside','outside']);
  const common=[];
  for(const v of views.filter(v=>v.m==='look'&&v.k>=2666)){
    const u=views.find(r=>r.m==='warn'&&r.k===v.k);
    if(!u)continue;
    for(const key of ['actor','lens','body','player','hand','torch','mode','at','t','lunge'])
      eq(v[key],u[key],'warning comparison '+v.k+' '+key);
    eq(v.eyes.map(e=>e.plain),u.eyes.map(e=>e.plain),'Listener without text '+v.k);
    common.push(v.k);
  }
  eq(common,[2666,2696,2711,2741,2756,2760,2761]);
  return {door,look,common};
}
export async function evidence(w){
  const {visits,views,totals,receipt,stats}=await cloud(w);
  eq(Object.keys(visits),order);
  const proof=inspect(children(visits,modes)),steady=fixed(w,visits,views);
  const facts=landmarks(views),pairsTest=[],readings=[],fields=[];
  let focused=0,whole=0,priorWhole=0;
  for(const m of [...modes,'slide','pivot','mirror']){
    const a=ref(w,visits,m),b=visits[m],result=compare(a,b);
    eq(a.commands,managed(m).commands);eq(a.program,managed(m).program);
    const live=b.log.filter(r=>r.prompt===place);
    focused+=live.length;whole+=live.filter(r=>r.inside.every(e=>e.whole)).length;
    priorWhole+=a.log.filter(r=>r.prompt===place&&r.inside.every(e=>e.whole)).length;
    pairsTest.push(result);
    console.log('Compared',m,JSON.stringify({was:result.old.clipped,changed:result.changed,
      reset:result.now.resets,matched:result.unchanged,bare:result.bare}));
    for(const k of result.pics)fields.push({m,k,eyes:await changed(w,a,b,k)});
    for(const s of b.shots){
      const k=s.step,v=select(views,m,k);
      eq(v.both,true,'held '+m+' '+k);
      if(take(b,k).prompt!==place)continue;
      const eyes=await lettering(s,v);
      for(const e of eyes)eq([e.out,e.missing,e.margin],[0,0,false],m+' '+k+' cropped');
      const before=pairs.includes(m)?await lettering(getShot(a,k),select(views,earlier(m),k)):null;
      readings.push({m,k,eyes,before});
    }
  }
  eq(whole,focused);assert(priorWhole<whole);
  const presses=['warn','slide','pivot','mirror','quiet','expiry'].map(m=>{
    const k=['quiet','expiry'].includes(m)?3304:m==='mirror'?2653:2641;
    const r=take(visits[m],k),up=take(visits[m],k+1);
    eq([r.game.focus,r.wish.use,up.wish.use,r.pulses,r.game.hidden,r.lines],
      [{kind:'hide',i:20},true,false,0,-1,[place]],m+' refused');
    if(m==='mirror')eq(r.message,[warning,'shut spot',2803]);
    return {m,k,press:r.intent.use,until:r.message[2],bearing:r.board.yaw*180/Math.PI};
  });
  const report={focused,whole,priorWhole,shots:readings.length,changed:fields.length,steady,facts,presses};
  console.log('Rail checks',JSON.stringify(report));
  return {receipt,totals,stats,proof,report,pairsTest,fields,readings,views};
}

// Mutate copies, never the recordings. A passing control must fail for its
// own reason, not for a missing file, changed version or stale summary.
export function negatives(w,doc){
  const op=m=>original(w,'stride497',m),a=op('oldWarn'),b=op('warn'),tests=[];
  const reject=(key,check,re)=>{
    assert.throws(check,e=>e.code==='ERR_ASSERTION'&&re.test(e.message),key);tests.push(key);
  };
  eq(compare(a,b),doc.pairsTest.find(r=>r.m==='warn'));
  const then=archive(w,'hunt496','control'),current=op('control');
  eq(compare(then,current),doc.pairsTest.find(r=>r.m==='control'));
  for(const [i,re] of [[1,/startup drawings/],[2,/startup convergence/]]){
    const c=structuredClone(current);c.log[i].draws.canvas++;
    reject('startup draw '+i,()=>compare(then,c),re);
  }
  for(const [key,k,mutate,re] of [
    ['press',2641,r=>r.intent.use=false,/not placement/],
    ['stick',2640,r=>r.controls.left.axes[2]+=.1,/not placement/],
    ['grip',2641,r=>r.hand[1]+=.1,/not placement/],
    ['new miss',2641,r=>r.inside[1].whole=false,/new crop/],
    ['board',2641,r=>r.board.x+=.1,/bearing/],
    ['height',2640,r=>r.board.y+=.1,/height/],
    ['timer',2641,r=>r.message[2]--,/not placement/],
    ['second line',2641,r=>r.lines.push(place),/deep-equal/],
    ['switch',2756,r=>r.lines.pop(),/not placement/],
    ['Listener',2756,r=>r.actors[2].x+=1,/not placement/],
    ['caught',2761,r=>r.result.caughtBy='statue',/not placement/]
  ]){
    const c=structuredClone(b);mutate(take(c,k));reject(key,()=>compare(a,c),re);
  }
  for(const [key,step,mode,re] of [['bare',2641,'bare',/uncovered scene/],
    ['unchanged image',2756,'live',/exact picture/]]){
    const c=structuredClone(b);getShot(c,step).frames.find(f=>f.mode===mode).rgb='0'.repeat(64);
    reject(key,()=>compare(a,c),re);
  }
  for(const [key,m,k,modify,re] of [
    ['archived loss','oldWarn',2641,e=>e.crop.out=0,/original left edge/],
    ['right edge','warn',2641,e=>e.crop.out=1,/running edge/],
    ['obstruction','warn',2756,e=>e.words.lost++,/switch unchanged/],
    ['blocked view','look',2741,e=>e.seen.changed=0,/look back/]
  ]){
    const v=structuredClone(doc.views);modify(select(v,m,k).eyes[1]);reject(key,()=>landmarks(v),re);
  }
  const check=op('edgeRight');
  take(check,722).prompt=warning;reject('expiry',()=>lifetime(check),/text 722/);
  console.log('Regression PASS',tests.length,hash(tests));
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [w,op,...rest]=process.argv.slice(2);eq(rest,[]);
  sharp.concurrency(1);sharp.cache(false);
  const file=join(w,'pixels497.json');
  if(op==='--guard'){
    const b=read(file);negatives(w,JSON.parse(b));assert(read(file).equals(b));
  }else{
    eq(op,undefined);
    const data=await evidence(w),bytes=Buffer.from(JSON.stringify(data)+'\n');
    if(!existsSync(file))writeFileSync(file,bytes,{flag:'wx',flush:true});
    assert(read(file).equals(bytes));console.log('Stereo PASS',sha(bytes));
  }
}
