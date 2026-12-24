// R666. Independent receipt and image reader. Never import the route, game,
// common eye reader or simulator. The only comparable software outputs
// are controller and simulation state, NOT pixel values on two renderers.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {game} from './stoop-id.mjs';
const eq=assert.deepStrictEqual,w='out/work/',n=640;
const sha=b=>createHash('sha256').update(b).digest('hex');
const modes=['probe','early','miss','save','seen'],end=[0,41911,41926,43186,41911];
// A paired run supplies both game pins. Keep the R666 run single-client.
export function evidence(id,label,rev,labels=modes,prior=null,kind='hardware',onRefresh=null){
  assert(['hardware','software'].includes(kind));
  const cpu=kind==='software',root=w+label+id+(cpu?'-cpu/':'-cloud/');
  const raw=read(root+(cpu?'index.json':'receipt.json')),r=JSON.parse(raw),log=read(w+'pixels'+id+'.json');
  const book=JSON.parse(log),files=new Set();
  eq([r.passes.map(p=>p.label),r.game],[labels,rev]);
  if(cpu){
    eq([r.software,book.software,book.index,book.renderer,book.browser],[true,true,sha(raw),r.renderer,r.browser]);
    assert(!r.test&&!book.receipt&&/SwiftShader/.test(r.renderer)&&!/NVIDIA/i.test(r.renderer));
  }else{
    eq([r.ok,r.errors,book.receipt],[true,[],sha(raw)]);
    assert(!r.software&&!book.software&&/NVIDIA.*Tesla T4/.test(r.test.name));
  }
  const renderer=cpu?r.renderer:r.test.name;
  function file(mode,name){
    assert(labels.includes(mode)&&/^(?:visit\.json\.gz|step-\d+-[A-Za-z]+\.webp)$/.test(name));
    const key=mode+'/'+name,buf=read(root+key);eq(r.entries[key],[buf.length,sha(buf)]);
    assert(!files.has(key));files.add(key);return buf;
  }
  function visit(i){
    const m=labels[i],p=r.passes[i],v=JSON.parse(gunzipSync(file(m,'visit.json.gz')));
    const build=m.startsWith('old')?prior:rev;assert(build);
    eq([v.mode,v.summary.game,v.eye,v.card,v.device,v.stop,v.errors,v.log.length,v.shots.length],
       [m,build,n,renderer,'Meta Quest 3',null,[],p.packets,p.shots]);
    if(cpu)eq([v.version,v.failed,v.blocked,v.beats.length],[r.browser,[],[],p.ticks]);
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
        const base=mode==='live'?null:'live';
        eq(image,{file:path,webp:sha(bytes),delta:!!base});
        const result=await sharp(bytes).removeAlpha().raw().toBuffer({resolveWithObject:true});
        eq([result.info.width,result.info.height,result.info.channels],[n*2,n,3]);data=result.data;
        if(base){
          const original=images.get(base);assert(original);
          for(let i=0;i<data.length;i++)data[i]=(data[i]+original[i])&255;
        }
      }
      eq(sha(data),rgb);images.set(mode,data);
    }
    if(images.has('held')&&m!=='probe'){
      assert(images.get('held').equals(images.get('again')));
      if(!images.get('held').equals(images.get('live'))){
        assert(onRefresh,'unexpected redraw');
        onRefresh(m,s,images);
      }
    }
    return images;
  }
  function finish(total){
    eq([...files].sort(),r.returned);eq([total,files.size],[book.totals.frames,book.totals.files]);
    return files.size;
  }
  return {visit,decode,finish,book};
}
function mask(runs){
  const a=new Uint8Array(n*n);let last=0;
  for(const [begin,length] of runs){
    assert(begin>=last&&length>0&&begin+length<=a.length);last=begin+length;a.fill(1,begin,last);
  }
  return a;
}

const different=(a,z,k)=>a[k]!==z[k]||a[k+1]!==z[k+1]||a[k+2]!==z[k+2];
export function eye(images,s,side,q){
  const a=images.get('live'),z=images.get('pursuer'),b=images.get('bare');
  const h=z?mask(s.head[side]):null,member=q.eyes[side];
  let changed=0,strong=0,inside=0,headStrong=0,projected=0,lit=0,bright=0,peak=0;
  let letters=0,white=0,overlap=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=y*n+x,k=3*((y*2+side)*n+x);
    const high=Math.max(a[k],a[k+1],a[k+2]);
    lit+=+(high>0);bright+=+(high>=128);peak=Math.max(peak,high);
    const actor=z&&different(a,z,k);
    if(b&&different(a,b,k)){
      letters++;white+=+(a[k]>=128&&a[k+1]>=128&&a[k+2]>=128);
      if(actor)overlap++;
    }
    if(!z)continue;
    projected+=h[i];
    if(!actor)continue;
    changed++;inside+=h[i];
    const d=a[k]+a[k+1]+a[k+2]-z[k]-z[k+1]-z[k+2];
    if(Math.abs(d)>9){strong++;headStrong+=h[i];}
  }
  const tone=q.range[side];
  eq([lit,bright,peak],[tone.lit,tone.bright,tone.peak]);
  if(q.dark===1&&q.screen==='title'){
    eq([q.phase,q.age,q.black,letters,changed],['title',180,false,0,0]);
    assert(bright>0&&lit<n*n);
  }else if(q.black||q.dark===1)eq([lit,letters,changed],[0,0,0]);
  eq(member.ink,b?{changed:letters,bright:white,overlap}:null);
  if(z){
    const body=member.body;
    eq([changed,strong,inside,headStrong,projected],
       [body.changed,body.strong,body.inside,body.headStrong,body.projected]);
  }else eq(member.body,undefined);
  return [lit,bright,peak,letters,white,overlap,changed,strong,inside,headStrong,projected];
}

// The two Chromium builds differ in the last bits of the trigonometric
// results. Bound only the derived components in place in the comparison,
// never pose packets, positions, events, frame steps, or stored records.
const limits={input:{fx:2,fy:2,fup:2},game:{yaw:256,pitch:256},
  head:{yaw:256,pitch:256,roll:256,behind:64}};
export function aligned(a,b,kind,errors){
  if(!a||!b)return a;
  const copy={...a};
  for(const [field,units] of Object.entries(limits[kind])){
    const x=a[field],y=b[field];
    if(Object.is(x,y))continue;
    const key=kind+'.'+field,d=Math.abs(x-y);
    assert(Number.isFinite(x)&&Number.isFinite(y)&&d<=units*Number.EPSILON,key+' drift: '+d);
    const row=errors[key]??=[0,0];row[0]++;row[1]=Math.max(row[1],d);
    copy[field]=y;
  }
  return copy;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
eq(process.argv.slice(2),[]);
sharp.cache(false);sharp.concurrency(1);
const A=evidence(513,'shrine',game),views=[],states=[],traces={};
let shots=0,frames=0,packets=0,stopped=0,words=0,compared=0;
assert.throws(()=>aligned({fx:1},{fx:1-1e-12},'input',{}),/input.fx drift/);
assert.throws(()=>aligned({yaw:1},{yaw:1+1e-10},'head',{}),/head.yaw drift/);
for(const [i,m] of modes.entries()){
  const v=A.visit(i);
  packets+=v.log.length;
  for(const s of v.shots){
    const r=v.log[s.index],images=await A.decode(m,s),q=A.book.views[shots++];
    eq([s.step,s.clock,s.index,s.draw.mode,s.frames[0].frame,s.frames[0].mode,r.views,q.m,q.k,q.live],
      [r.game.steps,r.clock,r.i,'moving',r.count,'live',2,m,s.step,sha(images.get('live'))]);
    frames+=images.size;
    if(!i)continue;
    eq([q.age,q.phase,q.player,q.nightClock,q.cover,q.action,q.black,q.prompt],
      [s.age??0,r.phase,r.player.hidden,r.nightClock,r.game.phase,r.actors[0].mode,r.caught?.black??false,r.prompt]);
    if(images.has('pursuer'))stopped++;
    if(images.has('bare'))words++;
    views.push([m,s.step,q.age,...[0,1].map(j=>eye(images,s,j,q))]);
  }
  if(!i)continue;
  const [home,pull,leave]=v.log.slice(-3),report=home.reports[0],won=m==='save';
  eq([home.phase,home.game.steps,home.title[1],home.veil.dark,report.caughtBy,report.jobsFixed,report.jobs,report.win],
    ['title',end[i],report.line,0,won?null:'statue',3,['J4','J11','J7'],won]);
  eq([home,pull,leave].map(r=>[r.controls.left.buttons[0],r.seed,r.night,r.game.steps]),
    [[0,1180,1,end[i]],[1,1181,2,0],[0,1181,2,15]]);
  eq([leave.player.room,leave.alerts,leave.result,leave.reports],['office',[],null,home.reports]);
  const command=v.beats.filter(b=>b.step>41149&&b.input.hide>=0);
  const seq=v.log.filter(r=>r.night===1&&r.game.steps>41149);
  const first=fn=>seq.find(fn)?.game.steps??null;
  const entering=first(r=>r.game.phase==='entering'),hidden=first(r=>r.game.phase==='hidden');
  const clear=first(r=>r.game.phase==='hidden'&&r.veil.dark===0);
  const full=first(r=>r.pulses===7);
  eq(command.map(b=>[b.step,b.input.hide]),[[entering-1,17]]);
  eq(entering,Math.ceil(full/15)*15+1);
  const hunts=v.beats.filter(b=>b.step>41149).flatMap(b=>b.events
    .filter(e=>['found','hunt','caught'].includes(e.type)).map(e=>[b.step,e.type,e.who,e.how??null]));
  states.push([m,full,entering,hidden,clear,hunts]);
  if(i<3)continue;

  const soft=JSON.parse(gunzipSync(read(w+'shrine513-control/'+m+'-visit.json.gz')));
  assert(/SwiftShader/.test(soft.card));
  eq([soft.summary,soft.device,soft.commands,soft.interruption.step,soft.log.length],
    [v.summary,v.device,v.commands,v.interruption.step,v.log.length]);
  const errors={};
  for(const key of ['beats','nextBeats']){
    eq(soft[key].length,v[key].length);
    for(const [j,a] of soft[key].entries()){
      const b=v[key][j];
      eq({...a,input:aligned(a.input,b.input,'input',errors)},b,m+' '+key+' '+j);
    }
  }
  const fields=r=>[r.controls,r.game,r.actors,r.player,r.alerts,r.night,r.phase,r.result,r.reports,
    r.veil,r.cur,r.near,r.grasp,r.pulses,r.last,r.prompt,r.asked,r.head];
  for(const [j,r] of v.log.entries()){
    const s=soft.log[j];
    eq(fields(r),fields({...s,game:aligned(s.game,r.game,'game',errors),
      head:aligned(s.head,r.head,'head',errors)}),m+' display '+j);
    compared++;
  }
  console.log('Derived differences',m,JSON.stringify(errors));
  traces[m]=v.log.slice(0,v.interruption.i+1).map(r=>[r.game.steps,r.controls,r.game.phase,r.actors?.[0]?.mode]);
}
eq(states,[
  ['early',41907,41911,null,null,[[41805,'hunt','statue',null],[41910,'caught','statue',null]]],
  ['miss',41922,41926,null,null,[[41805,'hunt','statue',null],[41925,'caught','statue',null]]],
  ['save',41700,41701,41776,41793,[]],
  ['seen',41701,41716,41791,41808,[[41790,'found','statue','saw you get in'],[41790,'hunt','statue',null],[41910,'caught','statue',null]]]
]);
const changed=[];
for(const [i,[k,c,phase,mode]] of traces.seen.entries()){
  const [step,ctrl,body,statue]=traces.save[i];eq(k,step);
  if(JSON.stringify(c)!==JSON.stringify(ctrl)){
    eq({...c,left:{...c.left,pos:ctrl.left.pos}},ctrl);changed.push(k);
  }
  if(k<41701)eq(phase,body);
  if(k<41791)eq(mode,statue);
}
eq(changed,[41700]);
eq([shots,views.length,packets,compared],[132,131,6256,3146]);
console.log('Independent pairs',shots,'frames',frames,'files',A.finish(frames),'with pursuer check',stopped,
  'with prompt check',words,'packets',packets,'compared',compared,sha(JSON.stringify([states,views])));
}
