// R663. Independent readback. No visit runner, planar homography, original
// decoder or row detector. Cast rays on the two split images, intersect the
// real board and count the occupied rows, then check every other live pair.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
import {Matrix4} from 'three';
import {game} from './folio-id.mjs';
import {game as prior} from './glass-id.mjs';
const eq=assert.deepStrictEqual,rd=fs.readFileSync,n=640;
const w='out/work/',dir=w+'folio510-cloud/',sha=b=>createHash('sha256').update(b).digest('hex');
const stamp=rd(dir+'receipt.json'),receipt=JSON.parse(stamp),proof=JSON.parse(rd(w+'pixels510.json'));
const keys=['probe','oldRun','run','oldNear','near','oldBull','bull'];
const routes=['run','near','bull'],used=new Set(),visits=new Map(),bands=[];
const expected=[['listener','5:45 AM',41476],['statue','5:58 AM',42961],[null,'6:00 AM',43186]];
eq(process.argv.slice(2),[]);
eq([receipt.ok,receipt.errors,receipt.game,sha(stamp),receipt.passes.map(o=>o.label)],
   [true,[],game,proof.receipt,keys]);
assert(/NVIDIA.*Tesla T4/.test(receipt.test.name));
sharp.cache(false);sharp.concurrency(1);
function file(m,name){
  assert(keys.includes(m)&&/^(visit\.json\.gz|step-\d+-[A-Za-z]+\.webp)$/.test(name));
  const p=m+'/'+name,b=rd(dir+p);
  eq([b.length,sha(b)],receipt.entries[p]);assert(!used.has(p));used.add(p);return b;
}
async function rgb(buf){
  const {data,info}=await sharp(buf).removeAlpha().raw().toBuffer({resolveWithObject:true});
  eq([info.width,info.height,info.channels,data.length],[n*2,n,3,n*n*6]);return data;
}
function split(data,e){
  const eye=Buffer.alloc(3*n*n);
  for(let y=0;y<n;y++){
    const start=(2*y+e)*3*n;data.copy(eye,3*y*n,start,start+3*n);
  }
  return eye;
}
const mat=x=>new Matrix4().fromArray(x);
function scan(eye,lens,face,e){
  eq(lens.vp,[e*n,0,n,n]);
  const T=mat(face.matrix).invert().multiply(mat(lens.view)).multiply(mat(lens.proj).invert()).elements;
  const [width,height]=face.size,out=[];
  for(let y=0;y<n;y++){
    const Y=1-(2*y+1)/n;
    let cnt=0,warm=0,lo=n,hi=-1;
    for(let x=0;x<n;x++){
      const i=3*(n*y+x),r=eye[i],g=eye[i+1],b=eye[i+2];
      if(r<=90||g<=90||b<=90)continue;
      const X=(2*x+1)/n-1,z=-(T[2]*X+T[6]*Y+T[14])/T[10];
      const t=T[3]*X+T[7]*Y+T[11]*z+T[15];
      if(t<=0||Math.abs(z)>1)continue;
      if(Math.abs(T[0]*X+T[4]*Y+T[8]*z+T[12])>.48*t*width||
         Math.abs(T[1]*X+T[5]*Y+T[9]*z+T[13])>.48*t*height)continue;
      cnt++;if(r>b+45&&r>g&&g>b)warm++;
      lo=Math.min(lo,x);hi=x;
    }
    if(!cnt)continue;
    if(!out.length||out.at(-1).bottom+1!==y)out.push({top:y,left:n,right:-1,ink:0,gold:0});
    const a=out.at(-1);a.bottom=y;a.left=Math.min(a.left,lo);a.right=Math.max(a.right,hi);
    a.ink+=cnt;a.gold+=warm;a.height=y+1-a.top;a.width=a.right+1-a.left;
  }
  return out;
}
let frames=0,shots=0,unchanged=0,first=0;
for(const [j,m] of keys.entries()){
  const v=JSON.parse(gunzipSync(file(m,'visit.json.gz'))),prev=m.startsWith('old'),pass=receipt.passes[j];
  eq([v.mode,v.summary.game,v.eye,v.card,v.device,v.stop,v.errors,v.log.length,v.shots.length],
    [m,prev?prior:game,n,receipt.test.name,'Meta Quest 3',null,[],pass.packets,pass.shots]);
  const order=Math.floor((j-1)/2),lst=proof.views.filter(q=>q.m===m);
  eq(lst.length,v.shots.length);
  const pairs=[];
  for(const [i,s] of v.shots.entries()){
    const q=lst[i],r=v.log[s.index],age=s.age??0,bytes=new Map();
    eq([q.k,q.age,q.live,q.phase,s.draw.mode,r.views,r.game.steps,s.frames[0].mode],
      [s.step,age,s.frames[0].rgb,r.phase,'moving',2,s.step,'live']);
    for(const f of s.frames){
      const {mode,image,copy}=f;let b;
      if(copy!==null){assert(bytes.has(copy));b=bytes.get(copy);}
      else{
        const name='step-'+(s.step+age)+'-'+mode+'.webp',buf=file(m,name);
        eq(image,{file:name,delta:mode!=='live',webp:sha(buf)});
        b=await rgb(buf);
        if(mode!=='live'){
          const original=bytes.get('live');
          for(let a=0;a<b.length;a++)b[a]+=original[a];
        }
      }
      assert(!bytes.has(mode));bytes.set(mode,b);eq(sha(b),f.rgb);frames++;
    }
    if(bytes.has('held'))assert(bytes.get('held').equals(bytes.get('again')));
    const eyes=[0,1].map(e=>split(bytes.get('live'),e));
    if(r.phase!=='title')pairs.push([r.phase,s.step,age,...eyes.map(sha)]);
    shots++;
    if(!j)continue;
    const settled=i===v.shots.length-3;
    eq(!!q.ink,settled);
    if(!settled)continue;
    const [cause,clock,end]=expected[order],rep=r.reports[0];
    eq([r.phase,r.titleSteps,r.veil.dark,r.night,r.seed,r.game.steps,age,r.screen],
       ['title',61,0,1,1180,end,cause?240:450,'title']);
    eq([rep.caughtBy,rep.clock,rep.jobs,rep.jobsFixed,rep.win,rep.line,r.title[1],r.summaryLine],
       [cause,clock,['J4','J11','J7'],3,!cause,q.report,q.report,q.report]);
    const summary=proof.findings.results[order][prev?'before':'now'];
    eq([summary.key,summary.rgb,summary.line],[m,q.live,rep.line]);
    for(const [e,eye] of eyes.entries()){
      const rows=scan(eye,s.draw.eyes[e],r.face,e);eq(rows,q.ink[e].rows);
      const details=summary.eyes[e],lines=prev?rows.slice(1,3):rows.filter(a=>a.gold*2>a.ink);
      eq([lines.map(a=>a.height),lines.map(a=>a.width),lines.reduce((t,a)=>t+a.ink,0)],
        [details.heights,details.widths,details.ink]);
      eq(lines,rows.slice(1,1+lines.length));
      eq(rows.slice(lines.length+2).map(a=>a.height),details.help);
      assert(details.edge>0&&details.help.length>=5&&lines.length);
      bands.push([m,e,details.heights,details.ink,details.help,details.edge]);
    }
  }
  if(!j)continue;
  const [title,pull,release]=v.log.slice(-3);
  eq([title,pull,release].map(o=>[o.controls.left.buttons[0],o.phase,o.seed,o.night,o.game.steps,o.screen]),
     [[0,'title',1180,1,expected[order][2],'title'],[1,'night',1181,2,0,null],[0,'night',1181,2,15,null]]);
  eq([release.player.room,release.nightClock,release.result,release.reports,release.alerts],
    ['office','12:00 AM',null,title.reports,[]]);
  if(order===2){
    const r=v.log[1],a=proof.findings.first[first++],cover=await rgb(Buffer.from(r.cover.url.split(',')[1],'base64'));
    eq([a.key,a.rgb,a.frame,a.help,r.reports,r.summaryLine,r.titleSteps,r.veil.dark],
       [m,sha(cover),r.count,r.title,[],'',60,0]);
    assert(!r.title.some(t=>/Night 1:/.test(t)));
    eq(v.log[v.shots.find(s=>s.age===180).index].closing,'6 AM. The chain drops from the front doors.');
  }
  if(prev)visits.set(order,pairs);
  else{
    eq(pairs,visits.get(order),routes[order]+' non-title eyes');unchanged+=pairs.length;
    eq(proof.findings.unchanged[order].slice(0,2),[routes[order],pairs.length]);
  }
}
eq([...used].sort(),receipt.returned);
eq([shots,frames,used.size,unchanged,bands.length,first],[93,proof.totals.frames,proof.totals.files,40,12,2]);
console.log('Independent eye pairs',shots,'frames',frames,'files',used.size,'unchanged',unchanged,'covers',first,'bands',bands.length,sha(JSON.stringify(bands)));
