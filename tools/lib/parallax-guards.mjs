// R664. An independent reader. No live runner, game simulation, scene
// graph, common decoder, or silhouette or projection measurement module.
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {readFileSync as read} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {game} from './folio-id.mjs';
const eq=assert.deepStrictEqual,w='out/work/',dir=w+'parallax511-cloud/',n=640;
const sha=b=>createHash('sha256').update(b).digest('hex');
const first={hold:41985,sneak:41730,tomb:41805,near:42840};
const end={hold:42091,sneak:41776,tomb:41926,near:42961};
const keys=['probe',...Object.keys(first)],used=new Set(),checked=[];
const receipt=read(dir+'receipt.json'),doc=JSON.parse(receipt),b=read(w+'pixels511.json'),book=JSON.parse(b);
const depth=JSON.parse(read(w+'depth511.json'));
eq(process.argv.slice(2),[]);
eq([doc.ok,doc.errors,sha(receipt),doc.game,doc.passes.map(q=>q.label),depth.input],
  [true,[],book.receipt,game,keys,sha(b)]);
assert(/NVIDIA.*Tesla T4/.test(doc.test.name));
sharp.cache(false);sharp.concurrency(1);
function file(m,name){
  assert(keys.includes(m)&&/^(visit\.json\.gz|step-\d+-[A-Za-z]+\.webp)$/.test(name));
  const p=m+'/'+name,buf=read(dir+p);
  eq([buf.length,sha(buf)],doc.entries[p]);assert(!used.has(p));used.add(p);return buf;
}
function split(buf,j){
  const out=Buffer.alloc(n*n*3);
  for(let i=0;i<n;i++)out.set(buf.subarray((2*i+j)*n*3,(2*i+j+1)*n*3),i*n*3);
  return out;
}
async function decode(m,s){
  const frames=new Map();
  for(const f of s.frames){
    const {mode,image,copy}=f;
    let buf;
    assert(!frames.has(mode));
    if(copy!==null){
      assert(frames.has(copy)&&!image);buf=frames.get(copy);
    }else{
      const name='step-'+(s.step+(s.age??0))+'-'+mode+'.webp',payload=file(m,name);
      const base=mode==='sceneryEnemy'?'scenery':['live','scenery'].includes(mode)?null:'live';
      eq(image,{file:name,webp:sha(payload),delta:!!base,...base==='scenery'?{base}:{}});
      const {data,info}=await sharp(payload).removeAlpha().raw().toBuffer({resolveWithObject:true});
      eq([info.width,info.height,info.channels],[n*2,n,3]);
      buf=data;
      if(base){
        const a=frames.get(base);assert(a);
        for(let i=0;i<buf.length;i++)buf[i]+=a[i];
      }
    }
    eq(sha(buf),f.rgb);frames.set(mode,buf);
  }
  if(frames.has('held'))assert(frames.get('held').equals(frames.get('again')));
  return frames;
}
const different=(a,b,i)=>a[i]!==b[i]||a[i+1]!==b[i+1]||a[i+2]!==b[i+2];
function mask(row){
  const out=new Set();
  for(const [start,len] of row){
    assert(start>=0&&len>0&&start+len<=n*n);
    for(let t=start;t<start+len;t++){assert(!out.has(3*t));out.add(3*t);}
  }
  return out;
}
function count(a,z,head,expected){
  const points=new Set(),high=new Set();
  let xmin=n,ymin=n,xmax=-1,ymax=-1,inside=0,headStrong=0,peakSum=0,headPeakSum=0;
  for(let i=0;i<a.length;i+=3){
    if(!different(a,z,i))continue;
    const x=i/3%n,y=Math.floor(i/(3*n));
    xmin=Math.min(xmin,x);ymin=Math.min(ymin,y);xmax=Math.max(xmax,x);ymax=Math.max(ymax,y);
    const d=Math.abs((a[i]+a[i+1]+a[i+2])-(z[i]+z[i+1]+z[i+2]));
    points.add(i);if(d/3>3)high.add(i);peakSum=Math.max(peakSum,d);
    if(head.has(i)){inside++;headStrong+=+high.has(i);headPeakSum=Math.max(headPeakSum,d);}
  }
  eq({rgb:sha(a),changed:points.size,strong:high.size,peakSum,headPeakSum,
    projected:head.size,coarse:0,inside,headStrong,box:points.size?[xmin,ymin,xmax,ymax]:null},expected);
  return {points,high};
}
function compare(live,open,a,c,area,q){
  const inRegion=i=>!area||area.has(i);
  const L=[...live.points].filter(inRegion),S=[...open.points].filter(inRegion);
  const both=L.filter(i=>open.points.has(i)),extra=S.filter(i=>!live.points.has(i));
  const strong=L.filter(i=>live.high.has(i)).length;
  eq(q,{visible:L.length,stripped:S.length,shared:both.length,sameRGB:both.filter(i=>!different(a,c,i)).length,
    stageOnly:extra.length,liveOnly:L.length-both.length,faint:L.length-strong,strong,
    stageStrong:S.filter(i=>open.high.has(i)).length,stageOnlyStrong:extra.filter(i=>open.high.has(i)).length});
}
function recount(j,frames,s,q,room){
  const [a,z,c,d]=['live','pursuer','scenery','sceneryEnemy'].map(k=>split(frames.get(k),j));
  const h=mask(s.head[j]),metric=q.eyes[j],g=room.eyes[j];
  const live=count(a,z,h,metric.body),open=count(c,d,h,metric.stage);
  compare(live,open,a,c,null,metric.support.all);compare(live,open,a,c,h,metric.support.head);
  eq([g.projected,g.all.live+g.otherLive,g.all.stage+g.otherStage],[h.size,live.points.size,open.points.size]);
  for(const t of [g.all,g.head]){
    eq(t.open+t.blocked,t.mesh);eq(Object.values(t.blocks).reduce((a,b)=>a+b,0),t.blocked);
    assert(t.blockedLive<=t.blocked&&t.blockedStage<=t.blocked&&t.lit<=t.live);
  }
  // A point at eye height is between the two planes through +/- the
  // horizontal field edge iff it is on the inside of BOTH boundaries.
  const lens=s.draw.eyes[j],v=lens.view,dx=q.pose.root[0]-v[12],dz=q.pose.root[2]-v[14];
  eq(lens.vp,[j*n,0,n,n]);eq([lens.proj[0],lens.proj[8]],[1,0]);
  const side=t=>dx*(-v[8]+t*v[0])+dz*(-v[10]+t*v[2]);
  eq(side(-1)>=0&&side(1)>=0,metric.bearing.inside);
  return [h.size,live.points.size,live.high.size,open.points.size,open.high.size,g.all.blocked];
}
let frames=0,shots=0,moving=0;
for(const [i,m] of keys.entries()){
  const v=JSON.parse(gunzipSync(file(m,'visit.json.gz'))),pass=doc.passes[i],rows=book.views.filter(r=>r.m===m);
  eq([v.mode,v.summary.game,v.eye,v.card,v.device,v.stop,v.errors,v.log.length,v.shots.length,rows.length],
    [m,game,n,doc.test.name,'Meta Quest 3',null,[],pass.packets,pass.shots,pass.shots]);
  for(const [t,s] of v.shots.entries()){
    const q=rows[t],r=v.log[s.index],pixels=await decode(m,s);
    eq([s.step,s.clock,s.frames[0].mode,s.frames[0].frame,r.views,s.draw.mode,q.k,q.live],
      [r.game.steps,r.clock,'live',r.count,2,'moving',s.step,sha(pixels.get('live'))]);
    shots++;frames+=pixels.size;
    if(!i)continue;
    const active=r.night===1&&s.step>41149&&s.step<end[m];
    eq([!!s.audit,!!q.pose,pixels.has('scenery'),pixels.has('sceneryEnemy')],[active,active,active,active]);
    if(!active)continue;
    const before=book.before[m].find(q=>q.k===s.step),room=depth.views[checked.length];
    eq([q.phase,r.game.phase,r.night,r.seed,r.game.tablet,r.game.torch,r.veil.dark,s.omitted,s.audit.meshes],
      ['night','free',1,1180,false,false,0,11,169]);
    eq([r.player.room,r.figures[0].at,r.figures[0].shown,room.m,room.k],['antiq',before.pose.root,true,m,s.step]);
    assert(pixels.get('live').equals(pixels.get('held')));
    const counts=[0,1].map(j=>recount(j,pixels,s,q,room));
    checked.push([m,s.step,...counts]);
    if(s.step>first[m]){
      moving++;assert(before.eyes.every(e=>!e.body.changed&&!e.bearing.inside));
    }
  }
  if(!i)continue;
  const [report,pull,leave]=v.log.slice(-3),line=report.reports[0];
  eq([report.phase,report.game.steps,report.title[1],report.veil.dark,line.caughtBy,line.win,line.jobsFixed,line.jobs],
     ['title',end[m],line.line,0,'statue',false,3,['J4','J11','J7']]);
  eq([report,pull,leave].map(r=>[r.controls.left.buttons[0],r.seed,r.night,r.game.steps]),
    [[0,1180,1,end[m]],[1,1181,2,0],[0,1181,2,15]]);
  eq([leave.player.room,leave.result,leave.alerts,leave.reports],['office',null,[],report.reports]);
}
eq([...used].sort(),doc.returned);
eq([shots,frames,used.size,moving,checked.length],[89,book.totals.frames,book.totals.files,26,depth.views.length]);
console.log('Independent eye pairs',shots,'frames',frames,'files',used.size,'stopped',checked.length,'in pursuit',moving,sha(JSON.stringify(checked)));
