// Lead 946. Reuse the old pixel and report readers without teaching them
// a new expected minute. The clock oracle uses the zero-based tick index.
// node tools/lib/comfort-time.mjs GAME OLD_VISIT NEW_VISIT dial|edge|xr|... NEW_REPORT --make|--read
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,readdirSync} from 'node:fs';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {inspectBuild,corrected} from './comfort-release.mjs';
import {sha,digest,atBody,size} from './locker-night.mjs';
import {seed,expected} from './tablet-watch-plan.mjs';
import {native,page,digits} from './report-evidence.mjs';
import {inkDigit,classify} from './tablet-watch-read.mjs';
import {BODY_PER_RULE as per} from '../../src/core/time.js';

const eq=assert.deepEqual;
const keys=['early','edge','late','xr'];
const prior={early:'8d55f1c066369f3326de85716a4bb4afb4c739e94c2f5365831e7082d27889b6',
  edge:'4695e1bf6de4befcb77926f9f71140b80ed70af1b1fcab3841a429bfbb87aadf',
  late:'9755a63bae9b3aa3f9180855be265761450508fe635f04d8fb872e0a65081789',
  xr:'48375619cfb8f6a91a04e13744927f3132f1e8e5f8a37c09ac182d4e519df816',
  dial:'33bee2157a988071676b627bfdc284ad7bd2bee2acc087767e1640f44b7bf85d'};
const parse=bytes=>JSON.parse(gunzipSync(bytes));

export async function dial(dir){
  const data=read(join(dir,'dial.json.gz')),r=parse(data);
  const {game,tree,manifest,js:served}=corrected;
  eq(r.head,{game,tree,manifest,served,card:r.head.card});assert(r.head.card);
  eq([r.query,r.errors,r.bad,r.log.loss],[{mode:'live',tier:'quest',seed,sound:0},[],[],0]);
  eq(digest(r.alphabet),'9d2e51346d8929dfd25fc12093c9b5dac68b54bf86409ea8da65e2169a35ab3d');
  const names=[95,96,97,103,104,105,111,112,113];
  eq(r.frames.map(v=>v.index),names);
  eq(r.photos.map(v=>v.file),names.flatMap(i=>['ink'+i+'.webp','strip'+i+'.webp',...(i===104?['whole104.webp']:[])]));
  eq(readdirSync(dir).sort(),['dial.json.gz',...r.photos.map(p=>p.file)].sort());
  const images={};
  for(const p of r.photos){
    const bytes=read(join(dir,p.file));eq([bytes.length,sha(bytes)],[p.bytes,p.webp]);
    const img=sharp(bytes,{failOn:'warning'});const meta=await img.metadata();
    const rgb=await img.removeAlpha().raw().toBuffer();
    eq([meta.format,meta.width,meta.height,sha(rgb)],['webp',p.width,p.height,p.rgb]);
    images[p.file.slice(0,-5)]={rgb,width:p.width,height:p.height,left:0,top:0};
  }
  return {r,receipt:sha(data),images};
}

async function tablet(pkg,old,dir){
  const {receipt,r,images}=await dial(dir);
  const reference=read(join(old,'record.json.gz'));eq(sha(reference),prior.dial);
  const last=parse(reference);
  eq(last.alphabet,r.alphabet);
  const alphabet=r.alphabet.map(s=>Buffer.from(s,'base64'));
  eq(r.requests.filter(v=>v.key===corrected.asset).map(v=>v.hash),[corrected.js]);
  for(const x of r.requests){
    const f=pkg.files.get(x.key);
    eq([x.method,x.rejected,x.status,x.n,x.type,x.hash],['GET',null,200,f.b.length,f.type,f.hash]);
  }
  const {keys,beats,pictures}=r.log;
  eq(keys.map(x=>x.slice(0,5)),[['Enter',0],['Digit4',1320],['Tab',1696]].flatMap(([code,k])=>
    ['keydown','keyup'].map(t=>[t,code,true,false,k])));
  eq([r.first.steps,r.first.tablet,r.final.steps,r.final.tablet],[1320,false,1740,false]);
  eq(beats.length,116);
  // openSession.step sends each onStep *before* consuming that body's
  // input. The callback at 1320 therefore still sees the tablet down.
  // The camera stays selected after Tab lowers it.
  eq(per,15);
  for(const [i,[t,clock,up,cam,awake]] of beats.entries()){
    const moved=i*per,selected=moved>keys[2][4],lowered=moved>keys[4][4];
    eq([t,clock,up,cam,awake],[i/4,expected(i),selected&&!lowered,selected?3:0,false]);
  }
  let body=0;
  for(const [i,[k,n,w,phase]] of pictures.entries()){
    eq([n,phase],[i+1,k?'night':'title']);
    assert(k>=body&&k-body<=58&&[320,1280].includes(w));body=k;
  }
  eq(body,1740);
  const samples=[],digits=new Map();
  for(const a of r.frames){
    const {index:i,box,corners}=a,im=images['strip'+i],texture=images['ink'+i];
    const row={a:{panel:{corners:[null,null,corners]}},box};
    eq([im.width,im.height,texture.width,texture.height],[box.width,box.height,1024,128]);
    const green=Buffer.alloc(184*32);
    for(let x=0;x<184;x++)for(let y=0;y<32;y++)green[y*184+x]=texture.rgb[3*(y*1024+x)+1];
    eq(green.toString('base64'),a.ink);
    const ink=inkDigit(a.ink,alphabet);
    const {green:pixels,...screen}=classify({...im,row},alphabet);
    eq(ink.texture,screen.digit);
    const clock='12:1'+screen.digit+' AM';
    eq([a.t,a.steps,a.step,a.tablet,a.player.tablet,a.player.cam,a.words.camera,a.clock,a.words.clock,a.want,clock],
      [i/4,atBody(i+1),i+1,true,true,3,4,clock,clock,clock,expected(i)]);
    eq([a.phase,a.player.room,a.speed,a.locked,a.brain,a.visible],['night','office',1,true,false,[true,true,true,true]]);
    assert(a.words.lines[0].startsWith(clock+'    Camera 4 of 9:'));
    const key=sha(pixels);
    if(digits.has(clock))eq(digits.get(clock),key);else digits.set(clock,key);
    const prev=last.trace.beats[i];eq(prev.t,a.t);
    eq(prev.clock,i===104?'12:12 AM':clock);
    if(i===104){
      const view=images.whole104;eq([view.width,view.height],[size.width,size.height]);
      for(let j=0;j<box.height;j++){
        const from=3*((j+box.top)*view.width+box.left);
        assert(im.rgb.subarray(j*3*box.width,(j+1)*3*box.width).equals(view.rgb.subarray(from,from+3*box.width)));
      }
    }
    samples.push({t:a.t,old:prev.clock,clock,screen,ink,key});
  }
  eq(digits.size,4);eq(new Set(digits.values()).size,4);
  return {receipt,prior:prior.dial,beats:beats.length,samples};
}

async function replay(pkg,old,dir,key){
  const a=await native(old,key),b=await native(dir,key);
  eq(a.receipt,prior[key]);page(b.r,key,pkg);
  const xr=key==='xr',kind=xr?'helmet':'flat';
  // Load session.js, the prediction and input assertions from the *tested*
  // worktree. The previous checkout deliberately has a different clock.
  const check=(await pkg.site.load('tools/lib/report-'+(xr?'helmet':'evidence')+'.mjs'))[kind];
  const verify=r=>{page(r,key,pkg);return check(r,b.pictures);};
  const view=verify(b.r);
  eq(view.wrong,false);
  eq(b.r.rows,a.r.rows);
  const earlier=a.r.marks.at(-1).history[0],next=b.r.marks.at(-1).history[0];
  eq(next,view.book);eq({...earlier,line:view.correct.line,clock:view.correct.clock},next);
  const t={early:61.75,edge:62,late:62.25,xr:62}[key];
  eq([next.reason,next.caughtBy,next.endT,next.clock,earlier.clock],
    ['caught','statue',t,t<62?'12:30 AM':'12:31 AM',t>62?'12:31 AM':'12:30 AM']);
  let titleInk;
  if(key==='edge'){
    // Require the same solid letter pixels as the known 12:31 sample,
    // not simply a changed string. The historical reader compares the
    // first mask with the middle and its return, then with the last.
    const early=await native(old,'early'),late=await native(old,'late');
    eq([early.receipt,late.receipt],[prior.early,prior.late]);
    const before=digits({early,edge:a,late});
    const now=digits({early:late,edge:b,late:a});
    eq(now.sha,[before.sha[2],before.sha[2],before.sha[1]]);
    eq([now.changed,now.bounds],[before.changed,before.bounds]);
    titleInk={before,now};
  }
  const edits=[q=>q.identity.served='',q=>q.requests.at(-1).hash='',q=>q.marks.at(-1).history[0].clock='12:29 AM',
    q=>(xr?q.marks.find(m=>m.tag==='report'):q.marks.at(-2)).result.endT+=.25,
    q=>q.rows.at(-1)[6]=true,q=>q.rows.pop()];
  for(const alter of edits){
    const q=structuredClone(b.r);alter(q);assert.throws(()=>verify(q),{code:'ERR_ASSERTION'});
  }
  return {prior:a.receipt,receipt:b.receipt,earlier,view,titleInk,negativeControls:edits.length};
}

export async function retest(game,old,dir,key){
  assert(key==='dial'||keys.includes(key));
  const pkg=inspectBuild(game);eq(pkg.summary.game,corrected.game);
  const v=key==='dial'?await tablet(pkg,old,dir):await replay(pkg,old,dir,key);
  pkg.site.clean();
  return {key,game:pkg.summary.game,...v};
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
  const [game,old,dir,key,file,mode,...extra]=process.argv.slice(2);
  assert(!extra.length&&['--make','--read'].includes(mode));
  const report=await retest(game,old,dir,key);
  const b=Buffer.from(JSON.stringify(report,null,2)+'\n');
  if(mode==='--make')write(file,b,{flag:'wx'});else assert(read(file).equals(b));
  console.log(key,report.samples?.map(v=>[v.t,v.old,v.clock])??[report.earlier.line,report.view.book.line,report.view.trace]);
  console.log('TIME CHECK PASS',report.key,report.receipt,sha(b));
}
