// R447: three sheets from saved gameplay, and one explicitly separate
// comparison of the approved art with the moving jaw and its depth masks.
// node tools/lib/lamp-jaw-plates.mjs OLD DIST_OLD NEW DIST_NEW REPORT OUT [read]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync,statfsSync} from 'node:fs';
import {join,dirname,resolve} from 'node:path';
import sharp from 'sharp';
import {cfg,keySteps} from './catch-routes.mjs';
import {inspectBuild,reaching} from './comfort-release.mjs';
import {sha,digest} from './locker-night.mjs';
import {studio,cameraView} from './creature-camera.mjs';
import {visit} from './lamp-jaw-read.mjs';
import {modes,hit} from './lamp-jaw-route.mjs';
import {actorOf} from './creature-geometry.mjs';

const [old,oldShelf,next,newShelf,file,out,mode,...other]=process.argv.slice(2);
const eq=assert.deepEqual;
assert(out&&[undefined,'read'].includes(mode)&&!other.length);
for(const p of [old,oldShelf,next,newShelf,file,out])eq(dirname(resolve(p)),resolve('out/work'));
const report=read(file),rows=JSON.parse(report),a=inspectBuild(old),b=inspectBuild(next);
eq(a.summary.game,reaching.game);eq(b.site.git('rev-parse','HEAD^^'),reaching.game);
eq(b.site.git('diff','--name-only','HEAD^','HEAD'),'src/creatures/standins.js');
eq(rows.map(t=>t.key),modes);
const width=1280,half=width/2,{status}=cfg,quality=status.jpgQuality;
const proof={match:sha(report),game:a.summary.game,candidate:b.summary.game,quality,records:{},pictures:[]};
eq([cfg.project.name,quality,hit],['Horror VR Game',88,27]);
sharp.cache(false);sharp.concurrency(1);
if(!mode)mkdirSync(out);
function store(name,buf){
  const dest=join(out,name),f=statfsSync('.');
  assert(f.bavail*f.bsize>2101248*1024+buf.length+65536);
  if(!mode)write(dest,buf,{flag:'wx',flush:true});
  assert(read(dest).equals(buf),name);
}
const shots={};
for(const row of rows){
  for(const [side,pkg,dir,control] of [['old',a,oldShelf,'control'],['new',b,newShelf,'candidate']]){
    const v=await visit(pkg,dir,row.key),key=side+'-'+row.key;
    eq(v.info,row[control]);
    eq(v.r.end.result.caughtBy,'lamp');
    proof.records[key]=v.info.archive;shots[key]=v;
  }
  const k=hit;
  eq(row.stills.find(v=>v[0]===k),[k,false]);
  eq(row.before.seen,[]);eq(row.before.poses,1);
  assert(row.after.poses>1&&row.after.margin[0]>0);
}

const paper='#fff7e8',mint='#9ce1d8',gold='#f7c07a',ink='#08151e',blue='#142b37';
const fonts='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:2000000});
const raw=(width,height)=>({width,height,channels:3});
const fit=(src,w,h,pixels)=>sharp(src,pixels?{raw:pixels}:{}).resize(w,h,{fit:'contain',background:ink})
  .removeAlpha().toColourspace('srgb').raw().toBuffer();
function page(n,title){
  const layers=[],used=[];
  let height=0;
  const place=(input,left,w,h,meta)=>{
    eq(input.length,3*w*h);assert(left>=0&&left+w<=width);
    layers.push({input,raw:raw(w,h),left,top:height});
    if(meta)used.push({...meta,left,top:height,w,h,rgb:sha(input)});
  };
  function bar(left,right,h=60,{both=false,first=false,tint=mint}={}){
    const args=['-size',width+'x'+h,'xc:'+(first?blue:ink)];
    const measure=(word,pt,bold)=>{
      const style=['-font',fonts+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
      const [w,y]=mag([...style,'label:'+word,'-format','%w %h','info:']).toString().split(' ').map(Number);
      assert(y<h);
      return {style,w};
    };
    const l=measure(left,first?31:29,true),r=measure(right,both?29:25,both);
    const x=both?half+20:width-r.w-22;
    assert(x>l.w+50&&x+r.w<=width-15,[left,right,l.w,x,r.w]);
    args.push(...l.style,'-gravity','West','-fill',paper,'-annotate','+20+0',left,
      ...r.style,'-fill',tint,'-annotate','+'+x+'+0',right,'-depth','8','rgb:-');
    place(mag(args),0,width,h);height+=h;
  }
  async function game(key,offset,left=0,w=width){
    const v=shots[key],{r}=v,src=v.pictures.get(offset);
    assert(src);eq(src.length,3*r.size.width*r.size.height);
    const f=r.frames.find(o=>o.offset===offset);
    eq(f.phase,offset<0?'night':'caught');eq(f.black,Number(offset===v.info.cut));
    const h=w*r.size.height/r.size.width;
    assert(Number.isInteger(h)&&[half,width].includes(w));
    const rgb=w===width?src:await fit(src,w,h,raw(r.size.width,r.size.height));
    place(rgb,left,w,h,{key,offset,body:f.body,step:f.steps,raw:sha(src)});
    return h;
  }
  async function full(key,k){height+=await game(key,k);}
  async function pair(k,l){
    const h=await game('new-flat',k,0,half);
    eq(await game('new-flat',l,half,half),h);height+=h;
  }
  async function desktop(){
    bar('Before    /    Fixed jaw','Lamplighter stand-in     ·     Desktop',80,{first:true});
    await full('old-desktop',hit);
    bar('Jaw trial    /    Same moment','Loading dock     ·     Same camera',80,{first:true});
    await full('new-desktop',hit);
  }
  async function stereo(){
    bar('Approach    /    Jaw trial','Quest 3 emulator     ·     Left and right eyes',60,{first:true});
    await full('new-stereo',-15);
    bar('Before    /    Catch','Lamplighter stand-in     ·     Both eyes');
    await full('old-stereo',hit);
    bar('Jaw trial    /    Catch','Same stick route     ·     Same instant');
    await full('new-stereo',hit);
  }
  async function sequence(){
    bar('Loading dock    /    Lamplighter trial','Quest graphics     ·     Flat screen',96,{first:true});
    bar('Half a second before','A quarter second before',80,{both:true});await pair(-30,-15);
    bar('Step 16    /    Lunge','Step '+hit+'    /    Close-up',80,{both:true});await pair(16,hit);
    bar('Step 60    /    Hold','Step '+keySteps.cut+'    /    Black',80,{both:true});await pair(60,keySteps.cut);
  }
  async function model(){
    // The study turns a camera around the recorded geometry, not the player's view.
    const poses=[];
    for(const [key,pkg,offset] of [['new-desktop',b,-15],['new-desktop',b,hit],['old-desktop',a,hit]]){
      const v=shots[key],p=v.r.frames.find(f=>f.offset===offset).pose;
      const {buildCreatures}=await pkg.site.load('src/creatures/standins.js');
      const body=actorOf(buildCreatures,1);eq(body.ids,v.r.parts.ids);body.at(p.transforms);
      poses.push({key,offset,p,body});
    }
    bar('Approved    /    M47-A','Approved    /    C6',60,{both:true,tint:gold});
    const refs=['creatures/M47-A.png','catches/C6.png'];
    for(const [j,name] of refs.entries()){
      const original=read('references/approved/'+name);
      const line=read('references/approved/MANIFEST.sha256','utf8').split('\n').filter(l=>l.endsWith('  ./'+name));
      eq(line,[sha(original)+'  ./'+name]);
      place(await fit(original,half,720),j*half,half,720,{kind:'reference',id:name,raw:sha(original)});
    }
    height+=720;
    for(const yaw of [0,90]){
      if(!yaw)bar('Model    /    Approach','Model    /    Catch',60,{both:true});
      else bar('Side view    /    Approach','Side view    /    Catch',60,{both:true});
      const spec={yaw,frame:'face',only:['head','jaw','maw'],window:[0,-.07,.78],accent:['jaw']};
      for(const [j,{body,p,key,offset}] of poses.slice(0,2).entries()){
        const m=studio(body,spec,2*half,760);
        eq(m.pixels,sha(m.rgb));
        const buf=await fit(m.rgb,half,380,raw(m.width,m.height));
        place(buf,j*half,half,380,{kind:'study',key,offset,pose:digest(p.transforms),spec,mask:m.mask,raw:m.pixels});
      }
      height+=380;
    }
    bar('Before    /    Orange: hidden jaw','Trial    /    Teal: exposed jaw',60,{both:true});
    for(const [j,{key,p,body}] of [poses[2],poses[1]].entries()){
      const {marked,data}=cameraView(body,{width,height:720,pose:{...p.lenses[0],head:p.head}});
      const fact=rows.find(t=>t.key==='desktop')[j?'after':'before'].contact.eyes[0].mask;
      eq([data.mask,data.area,data.blockers],[fact.mask,fact.area,fact.blockers]);
      const reduced=await fit(marked,half,360,raw(width,720));
      place(reduced,j*half,half,360,{kind:'depth',key,offset:hit,mask:data.mask,raw:sha(marked)});
    }
    height+=360;
  }
  return async()=>{
    await [desktop,stereo,sequence,model][n-790]();
    eq(height,[1600,2100,1416,2080][n-790]);
    assert(width>=status.pictureWidth[0]&&width<=status.pictureWidth[1]&&height<=status.pictureMaxHeight);
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',title)
      .replace('<width>',width).replace('<height>',height);
    const whole=await sharp({create:{...raw(width,height),background:ink}}).composite(layers).removeAlpha().raw().toBuffer();
    eq(whole.length,width*height*3);
    const jpg=await sharp(whole,{raw:raw(width,height)}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const pixels=await sharp(jpg).removeAlpha().raw().toBuffer();
    eq(pixels.length,whole.length);
    store(name,jpg);
    const line={n,name,width,height,bytes:jpg.length,before:sha(whole),sha:sha(jpg),rgb:sha(pixels),used};
    proof.pictures.push(line);console.log(name,line.bytes,line.sha,line.rgb);
  };
}
const captions=[
  'Lamplighter catch in the Loading dock on desktop before and in the jaw trial',
  'Lamplighter approaching and catching the guard in both emulated eyes',
  'The walk to the Lamplighter catch and the cut to black on Quest graphics',
  'Approved Lamplighter and catch beside the jaw study and desktop visibility check'
];
for(const [i,title] of captions.entries())await page(790+i,title)();
assert(captions.length>=status.attachments[0]&&captions.length<=status.attachments[1]);
const bytes=Buffer.from(JSON.stringify(proof,null,2)+'\n');store('record.json',bytes);
eq(readdirSync(out).sort(),[...proof.pictures.map(p=>p.name),'record.json'].sort());
a.site.clean();b.site.clean();
console.log('Sheet record SHA-256',sha(bytes));
