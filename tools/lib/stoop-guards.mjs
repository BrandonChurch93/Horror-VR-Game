// R665. Independent paired read, with no game, route, projection or
// shared pixel reader. Verify every byte stream, and in particular
// whether the background changed when the pursuer was NOT present.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {game} from './stoop-id.mjs';
import {game as old} from './folio-id.mjs';
const eq=assert.deepStrictEqual,w='out/work/',n=640;
const sha=b=>createHash('sha256').update(b).digest('hex');
const modes=['probe','hold','sneak','tomb','near'],start=[0,41985,41730,41805,42840],end=[0,42091,41776,41926,42961];
eq(process.argv.slice(2),[]);
sharp.cache(false);sharp.concurrency(1);
function evidence(id,label,rev){
  const root=w+label+id+'-cloud/',raw=read(root+'receipt.json'),r=JSON.parse(raw),log=read(w+'pixels'+id+'.json');
  const book=JSON.parse(log),room=JSON.parse(read(w+'depth'+id+'.json')),files=new Set();
  eq([r.ok,r.errors,r.passes.map(p=>p.label),r.game,book.receipt,room.input],[true,[],modes,rev,sha(raw),sha(log)]);
  assert(/NVIDIA.*Tesla T4/.test(r.test.name));
  function file(mode,name){
    assert(modes.includes(mode)&&/^(?:visit\.json\.gz|step-\d+-[A-Za-z]+\.webp)$/.test(name));
    const key=mode+'/'+name,buf=read(root+key);eq(r.entries[key],[buf.length,sha(buf)]);
    assert(!files.has(key));files.add(key);return buf;
  }
  function visit(i){
    const m=modes[i],p=r.passes[i],v=JSON.parse(gunzipSync(file(m,'visit.json.gz')));
    eq([v.mode,v.summary.game,v.eye,v.card,v.device,v.stop,v.errors,v.log.length,v.shots.length],
       [m,rev,n,r.test.name,'Meta Quest 3',null,[],p.packets,p.shots]);
    return v;
  }
  async function decode(m,s){
    const images=new Map();
    for(const {mode,copy,rgb,image} of s.frames){
      assert(!images.has(mode));let data;
      if(copy!==null){
        assert(images.has(copy)&&!image);data=images.get(copy);
      }else{
        const path='step-'+(s.step+(s.age??0))+'-'+mode+'.webp';
        const bytes=file(m,path);
        const base=['live','scenery'].includes(mode)?null:mode==='sceneryEnemy'?'scenery':'live';
        eq(image,{file:path,webp:sha(bytes),delta:!!base,...base==='scenery'?{base}:{}});
        const result=await sharp(bytes).removeAlpha().raw().toBuffer({resolveWithObject:true});
        eq([result.info.width,result.info.height,result.info.channels],[n*2,n,3]);data=result.data;
        if(base){
          const original=images.get(base);assert(original);
          for(let i=0;i<data.length;i++)data[i]=(data[i]+original[i])&255;
        }
      }
      eq(sha(data),rgb);images.set(mode,data);
    }
    if(images.has('held'))for(const k of ['held','again'])assert(images.get(k).equals(images.get('live')));
    return images;
  }
  function finish(total){
    eq([...files].sort(),r.returned);eq([total,files.size],[book.totals.frames,book.totals.files]);
    return files.size;
  }
  return {visit,decode,finish,book,room};
}
function mask(runs){
  const a=new Uint8Array(n*n);let last=0;
  for(const [begin,length] of runs){
    assert(begin>=last&&length>0&&begin+length<=a.length);last=begin+length;a.fill(1,begin,last);
  }
  return a;
}
function count(a,z,h,side,q){
  let changed=0,strong=0,inside=0,headStrong=0,projected=0;
  for(let i=0;i<h.length;i++){
    projected+=h[i];
    const p=3*(i+(Math.floor(i/n)+side)*n);
    if(a[p]===z[p]&&a[p+1]===z[p+1]&&a[p+2]===z[p+2])continue;
    changed++;inside+=h[i];
    const d=a[p]+a[p+1]+a[p+2]-z[p]-z[p+1]-z[p+2];
    if(Math.abs(d)>9){strong++;headStrong+=h[i];}
  }
  const list=[changed,strong,inside,headStrong,projected];
  eq(list,[q.changed,q.strong,q.inside,q.headStrong,q.projected]);return list;
}
const A=evidence(511,'parallax',old),B=evidence(512,'stoop',game),measured=[];
eq(B.book.ref,A.book.receipt);
let shots=0,f=0,g=0,on=0,changed=0,packets=0;
for(const [i,m] of modes.entries()){
  const a=A.visit(i),b=B.visit(i);
  eq([a.log.length,a.shots.length,a.beats.length],[b.log.length,b.shots.length,b.beats.length]);
  for(const [j,r] of b.log.entries()){
    const signature=x=>[x.controls,x.game,x.player,x.actors,x.night,x.phase,x.result,x.reports,x.veil];
    eq(signature(r),signature(a.log[j]),m+' '+j);packets++;
  }
  eq(a.beats,b.beats);
  for(const [j,s] of b.shots.entries()){
    const t=a.shots[j],r=b.log[s.index],p=await A.decode(m,t),q=await B.decode(m,s);
    const u=A.book.views[shots],v=B.book.views[shots++];
    eq([s.draw.eyes,s.index,s.step,s.age,r.game.steps,r.views,u.m,u.k,v.m,v.k],
      [t.draw.eyes,t.index,t.step,t.age,s.step,2,m,s.step,m,s.step]);
    eq([u.live,v.live],[sha(p.get('live')),sha(q.get('live'))]);f+=p.size;g+=q.size;
    const moved=!p.get('live').equals(q.get('live'));changed+=Number(moved);
    const active=!!i&&r.night===1&&s.step>41149&&s.step<end[i];
    eq([!!s.audit,!!t.audit,!!v.pose,!!u.pose],[active,active,active,active]);
    if(moved)assert([1,3].includes(i)&&(active||r.phase==='caught'));
    if(!active)continue;
    eq([r.player.room,r.game.phase,r.game.tablet,r.game.torch,r.veil.dark,r.figures[0].shown,s.omitted,s.audit.meshes],
      ['antiq','free',false,false,0,true,11,169]);
    for(const mode of ['pursuer','sceneryEnemy'])assert(p.get(mode).equals(q.get(mode)));
    const room=B.room.views[measured.length];eq([room.m,room.k,v.pose],[m,s.step,u.pose]);
    const both=[];
    for(const [pair,z,shot] of [[p,u,t],[q,v,s]])for(const j of [0,1]){
      const shape=mask(shot.head[j]),e=z.eyes[j];
      const direct=count(pair.get('live'),pair.get('pursuer'),shape,j,e.body);
      const stage=count(pair.get('scenery'),pair.get('sceneryEnemy'),shape,j,e.stage);
      if(z===v){
        const h=room.eyes[j];
        eq([h.projected,h.all.live+h.otherLive,h.all.stage+h.otherStage],[direct[4],direct[0],stage[0]]);
        for(const box of [h.head,h.all]){
          eq(box.mesh,box.open+box.blocked);eq(box.blocked,Object.values(box.blocks).reduce((x,y)=>x+y,0));
          assert(box.lit<=box.live&&box.live<=box.mesh);
        }
      }
      both.push([direct,stage]);
    }
    if(s.step>start[i])on++;
    measured.push([m,s.step,both]);
  }
  if(!i)continue;
  const [home,pull,leave]=b.log.slice(-3),report=home.reports[0];
  eq([home.phase,home.game.steps,home.title[1],home.veil.dark,report.caughtBy,report.jobsFixed,report.jobs],
    ['title',end[i],report.line,0,'statue',3,['J4','J11','J7']]);
  eq([home,pull,leave].map(r=>[r.controls.left.buttons[0],r.seed,r.night,r.game.steps]),
    [[0,1180,1,end[i]],[1,1181,2,0],[0,1181,2,15]]);
  eq([leave.player.room,leave.alerts,leave.result,leave.reports],['office',[],null,home.reports]);
}
eq([shots,measured.length,on,changed,packets],[89,36,26,B.book.findings.changed,5539]);
console.log('Independent pairs',shots,'frames',f,g,'files',A.finish(f),B.finish(g),'stopped',measured.length,
  'in pursuit',on,'changed',changed,'packets',packets,sha(JSON.stringify(measured)));
