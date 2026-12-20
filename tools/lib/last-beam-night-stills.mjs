// R481. Status pictures from the actual short gameplay edit.
// node tools/lib/last-beam-night-stills.mjs MOVIES DECODE AUDIT TAKE write|read OUT
// Full 16:9 frames, enlarged from 960 to 1280. No exposure adjustment.
// Labels sit in the gutters only. The game clock is not the clip time.
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,readdirSync,mkdirSync,statfsSync} from 'node:fs';
import {execFileSync as run} from 'node:child_process';
import {basename,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {local} from './inset-saved.mjs';
import {sha,digest,size} from './locker-night.mjs';
import {filter} from './last-beam-night-edit.mjs';
const eq=assert.deepEqual;

// Select by presentation index, not an approximate seek to the nearest
// keyframe. Verify each decoded frame against the complete movie pass.
export function framesAt(dir,proof,ids){
  const {summary:s,hashes}=proof;
  eq(basename(s.name),s.name);eq(digest(hashes),s.frames);
  eq([s.width,s.height,s.fps,s.count,hashes.length],[960,540,30,780,780]);
  assert(ids.length&&ids.length<=300);
  for(const [j,i] of ids.entries())assert(Number.isInteger(i)&&i>=0&&i<s.count&&(!j||i>ids[j-1]));
  const path=join(dir,s.name),n=s.width*s.height*3;
  eq(sha(read(path)),s.video);
  const expr=ids.length===ids.at(-1)-ids[0]+1?'between(n,'+ids[0]+','+ids.at(-1)+')':
    ids.map(i=>'eq(n,'+i+')').join('+');
  const buf=run('ffmpeg',['-nostdin','-v','error','-xerror','-threads','1','-i',path,
    '-map','0:v:0','-filter_threads','1','-vf',"select='"+expr+"',"+filter,
    '-vsync','0','-threads','1','-f','rawvideo','pipe:1'],{maxBuffer:n*ids.length+8192});
  eq(buf.length,n*ids.length);
  return new Map(ids.map((i,j)=>{
    const frame=buf.subarray(j*n,(j+1)*n);
    eq(sha(frame),hashes[i],'presentation frame '+i);
    return [i,frame];
  }));
}

const band=80,width=size.width,h=size.height,height=2*(band+h);
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=args=>run('magick',args,{maxBuffer:1e6,env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
function heading(left,right,alert){
  const style=bold=>['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',bold?'42':'37'];
  const extent=(str,bold)=>{
    const [w,h]=mag([...style(bold),'label:'+str,'-format','%w %h','info:']).toString().split(' ').map(Number);
    assert(h<=band-16);return w;
  };
  const x=width-30-extent(right,false);assert(x>extent(left,true)+86);
  const color=alert?'#ffcb87':'#a5dae5';
  const pix=mag(['-size',width+'x'+band,'xc:'+(alert?'#30251d':'#122631'),'-gravity','West',
    '-fill',color,'-draw','rectangle 0,0 7,'+(band-1),
    ...style(true),'-fill','#fbf7ed','-annotate','+32+0',left,
    ...style(false),'-fill',color,'-annotate','+'+x+'+0',right,'-depth','8','rgb:-']);
  eq(pix.length,3*width*band);return pix;
}
export const plates=[
  [866,'Breaker alert on the tablet and the Plant room repair',[
    [53,'first-tablet','Breaker alert',true],
    [143,'breaker','At the Plant room breaker',false]]],
  [867,'Fixing the tap and hiding in the middle stall',[
    [278,'tap','Stopping the running tap',true],
    [335,'stall','Inside the middle stall',false]]],
  [868,'Clear tablet and the front doors at dawn',[
    [645,'clear-tablet','All three repairs finished',false],
    [779,'doors','The chain drops',false]]]
];
export async function make(dir,decode,audit,take,op,out){
  local(dir,decode,audit,take,out);assert(['write','read'].includes(op));
  const cfg=JSON.parse(read('config/showcase.json')),st=cfg.status,quality=st.jpgQuality;
  assert(width>=st.pictureWidth[0]&&width<=st.pictureWidth[1]&&height<=st.pictureMaxHeight);
  const a=read(audit),proof=JSON.parse(a),d=read(decode),film=JSON.parse(d),s=film.summary;
  const z=read(join(take,'screens.gz')),observed=JSON.parse(gunzipSync(z));
  eq([s.audit,s.source,proof.screens,observed.result],[sha(a),sha(z),sha(z),proof.result]);
  eq([proof.result.win,proof.result.jobsFixed,proof.result.clock],[true,3,'6:00 AM']);
  const record={video:s.video,decode:sha(d),audit:sha(a),source:sha(z),quality,band,pictures:[]};
  const picked=plates.flatMap(t=>t[2].map(([i])=>i)),frames=framesAt(dir,film,picked);
  const files=[];
  function keep(name,b){
    eq(basename(name),name);
    const file=join(out,name),f=statfsSync('.');
    if(op==='write'){
      assert(f.bavail*f.bsize>2101248*1024+b.length+65536);
      write(file,b,{flag:'wx',flush:true});
    }
    assert(read(file).equals(b));files.push(name);
  }
  if(op==='write')mkdirSync(out);
  sharp.cache(false);sharp.concurrency(1);
  for(const [n,description,shots] of plates){
    const parts=[],used=[];
    for(const [i,label,action,alert] of shots){
      const f=observed.frames.find(v=>v.output===i),span=proof.view.parts.find(v=>v.name===label);
      assert(f&&span.first<=i&&i<=span.last);eq(f.shot,label);
      const frame=frames.get(i),clock=f.gameClock;
      const panel=await sharp(frame,{raw:{width:s.width,height:s.height,channels:3}})
        .resize(width,h,{kernel:'lanczos3'}).raw().toBuffer();
      eq(panel.length,width*h*3);
      parts.push(heading(action,clock,alert),panel);
      used.push({i,label,action,alert,clock,body:f.body,source:f.rgb,decoded:film.hashes[i],
        panel:sha(panel),y:band+used.length*(band+h),height:h});
    }
    const raw=Buffer.concat(parts);eq(raw.length,3*width*height);
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',description)
      .replace('<width>',width).replace('<height>',height);
    const jpg=await sharp(raw,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(jpg,{failOn:'warning'}).removeAlpha().raw().toBuffer();
    eq(rgb.length,raw.length);keep(name,jpg);
    record.pictures.push({n,name,width,height,bytes:jpg.length,before:sha(raw),sha:sha(jpg),rgb:sha(rgb),used});
    console.log(name,jpg.length,sha(jpg),used.map(t=>[t.i,t.clock]));
  }
  const b=Buffer.from(JSON.stringify(record,null,2)+'\n');keep('record.json',b);
  eq(readdirSync(out).sort(),files.sort());console.log('R481 picture record',sha(b));
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const args=process.argv.slice(2);eq(args.length,6);await make(...args);
}
