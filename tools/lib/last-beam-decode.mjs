// R478/479. Read back the actual encoded pictures in presentation order.
// node tools/lib/last-beam-decode.mjs VISITS GLANCE MOTION REPORT [--verify|--label]
// node tools/lib/last-beam-decode.mjs VISITS ESCAPE MOTION REPORT --sprint [--verify]
import assert from 'node:assert/strict';
import {spawn,execFileSync} from 'node:child_process';
import {once} from 'node:events';
import {readFileSync as read,readdirSync,writeFileSync,renameSync,statfsSync,
  realpathSync,lstatSync,existsSync} from 'node:fs';
import {join,resolve,basename} from 'node:path';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {sha,digest} from './locker-night.mjs';
import {load} from './last-beam-read.mjs';
import {local,receipt} from './inset-saved.mjs';
import {hz,period,speed} from './last-beam-plan.mjs';

const [folder,report,dir,file,...args]=process.argv.slice(2),eq=assert.deepEqual;
const running=args[0]==='--sprint';
if(running)args.shift();
const [option,...extra]=args;
eq(extra,[]);assert(!option||option==='--verify'||(!running&&option==='--label'));local(folder,report,dir,file);
const bytes=read(report),q=JSON.parse(bytes),visit=load(folder,running?'sprint':'glance');
const proof=running?q.measured:q.turned;
eq([visit.page,visit.views],[proof.page,proof.views]);
const z=read(join(dir,'frames.json.gz')),m=JSON.parse(gunzipSync(z));
const cfg=JSON.parse(read('config/showcase.json')),c=JSON.parse(read('config/rules.json')).stage.catch;
const {width,height,step,fps,count,start,from,name,frames}=m;
eq([width,height,step,fps,count,start,from,frames.length,m.silent],
   [cfg.film.previewWidth,540,2,30,running?180:120,575.25,34516,count,true]);
eq(start*hz+1,from);eq(hz/step,fps);
eq(name,cfg.export.preview.replace('NN',running?'04':'03').replace('<what it shows>',
  running?'Outrunning the Lamplighter stand-in to the campaign tent':'Looking back at the Lamplighter stand-in in the Armour hall')
  .replace('<width>',width).replace('<height>',height));
const video=join(dir,name),label=join(dir,'colour.json');
eq([sha(bytes),m.commands],[m.compared,q.commands]);
eq(m.identity,proof.identity);
eq([m.poses,m.controls,m.updates,m.requests],[visit.r.traces.length,visit.r.keys.length,visit.r.beats.length,proof.replies.files]);
eq(m.result,visit.r.history[0]);eq(m.story,visit.r.story);eq(m.result.caughtBy,running?null:'lamp');
for(const k of ['traces','beats','senses','inputs','story','history','final'])eq(m.same[k],digest(visit.r[k]),k);
// A one-past-end sentinel keeps all frames of the escape in the night.
const hit=running?count:(m.result.endT-start)*fps,black=running?count:hit+Math.floor((c.turn+c.face)*fps)+1;
if(!running){eq(hit,60);assert(black>hit&&black<count);}
const bodyEnd=visit.r.traces.length,base=visit.v.entry.base;
const at=frames[0].clock.pictures-3,slots=m.draws.slice(at,at+count),seen=new Set(),allBlack=sha(Buffer.alloc(3*width*height));
const transitions={};
if(running){
  const {clip}=m;
  eq([clip.draw,clip.until,clip.dawn.steps,clip.continuedTo.steps,clip.report],
    [at,from+step*(count-1),base+bodyEnd,visit.r.ending.steps,q.tent.night.line]);
  eq([m.result.win,m.result.jobsFixed,m.result.clock,m.result.endT],[true,3,'6:00 AM',719.75]);
  eq([q.prefix.firstDifferent,q.prefix.oldHit,bodyEnd],[34561,34636,43186]);
  // Verify the complete non-exported continuation, including the first
  // and last display at the title, against the original phase changes.
  let cursor=base+clip.until;
  for(const [i,d] of m.draws.slice(at+count).entries()){
    const [pic,start,stop,cap,w,phase]=d;
    eq([pic,start,cap,w],[at+count+i+3,cursor,speed,width/4]);
    eq(stop,cursor<base+bodyEnd?Math.min(cursor+speed,base+bodyEnd):cursor+6);
    const name=stop<clip.dawn.steps?'night':stop<clip.continuedTo.steps-6?'dawn':'title';
    eq(phase,name);if(stop===clip.dawn.steps)eq(pic,clip.dawn.pictures);
    cursor=stop;
  }
  eq([cursor,m.draws.length+2,clip.continuedTo.alpha],[clip.continuedTo.steps,clip.continuedTo.pictures,0]);
  const index=k=>Math.ceil((k-from)/step);
  const turns=q.vision.turns.map(t=>{
    const a=visit.r.traces[t.step-2],b=visit.r.traces[t.step-1];
    eq([t.yaw,t.pitch],[(b[4]-a[4])*180/Math.PI,(b[5]-a[5])*180/Math.PI]);
    return index(t.step);
  });
  eq(turns,[23,30,38,45,105]);
  const oldCatch=index(q.prefix.oldHit),press=index(34726),enter=index(34741),hide=index(34816);
  eq([oldCatch,press,enter,hide],[60,105,113,150]);
  eq(frames[oldCatch].phase,'night');
  eq([frames[press-1].prompt,frames[press].prompt],[q.tent.offer.text,q.tent.press.text]);
  eq(frames.find(f=>f.cover===.6).i,enter);eq(frames.find(f=>f.cover===1).i,hide);
  const offer=frames.find(f=>f.prompt===q.tent.offer.text).i;
  assert(offer<press);
  Object.assign(transitions,{turns,oldCatch,offer,press,enter,hide});
}else eq(at+count,m.draws.length);
// FFmpeg 8 can leave two H.264 colour fields unspecified on PNG input
// despite the output flags. Fix the headers without another encode. The
// receipt and the original MP4 are recoverable byte for byte: the payload
// from mdat to EOF must be identical and we keep the old prefix.
const flags=['-map','0:v:0','-c:v','copy','-bsf:v',
  'h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1',
  '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-movflags','+faststart+write_colr'];
function split(b){
  let i=0;
  while(i+8<=b.length){
    const n=b.readUInt32BE(i);assert(n>=8&&i+n<=b.length);
    if(b.toString('ascii',i+4,i+8)==='mdat'){
      eq(i+n,b.length);return [b.subarray(0,i+4),b.subarray(i+4)];
    }
    i+=n;
  }
  assert.fail('expected a single final mdat');
}
const hashesOf=p=>execFileSync('ffmpeg',['-nostdin','-v','error','-xerror','-threads','1',
  '-i',p,'-map','0:v:0','-filter_threads','1','-vf','scale=in_color_matrix=bt709:in_range=tv:out_range=pc,format=rgb24',
  '-vsync','0','-threads','1','-f','framehash','-hash','sha256','-']);
if(option==='--label'){
  eq(realpathSync(dir),resolve(dir));eq(basename(name),name);eq(lstatSync(video).nlink,1);
  eq(readdirSync(dir).sort(),[name,'frames.json.gz'].sort());assert(!existsSync(file));
  const old=read(video),[prefix,payload]=split(old);
  eq([old.length,sha(old)],[m.bytes,m.sha]);
  const pending=join(dir,'labelled.mp4'),disk=statfsSync(dir);
  assert(disk.bavail*disk.bsize>2101248*1024+old.length+1048576);
  execFileSync('ffmpeg',['-v','error','-n','-i',video,...flags,pending]);
  const out=read(pending);assert(split(out)[1].equals(payload));
  const a=hashesOf(video),b=hashesOf(pending);
  eq(a.toString().split('\n').filter(l=>/^\d/.test(l)).length,count);assert(a.equals(b));
  const check=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-of','json',pending]));
  eq(check.streams.map(s=>[s.color_space,s.color_transfer,s.color_primaries]),[['bt709','bt709','bt709']]);
  const record={flags,before:m.sha,prefix:prefix.toString('base64'),payload:sha(payload),
    after:sha(out),bytes:out.length,decoded:sha(b)};
  writeFileSync(label,JSON.stringify(record,null,2)+'\n',{flag:'wx',flush:true});
  eq(JSON.parse(read(label)),record);assert(read(video).equals(old)&&read(pending).equals(out));
  renameSync(pending,video);
  console.log('Header-only stream copy',m.sha,record.after,'unchanged payload',record.payload,'frames',record.decoded);
}
const mp4=read(video),tagged=existsSync(label);
eq(readdirSync(dir).sort(),[name,'frames.json.gz',...tagged?['colour.json']:[]].sort());
if(tagged){
  const mark=JSON.parse(read(label)),[,payload]=split(mp4);
  eq([mark.flags,mark.before,mark.after,mark.bytes,mark.payload],[flags,m.sha,sha(mp4),mp4.length,sha(payload)]);
  const original=Buffer.concat([Buffer.from(mark.prefix,'base64'),payload]);
  eq([original.length,sha(original)],[m.bytes,m.sha]);
}else eq([mp4.length,sha(mp4)],[m.bytes,m.sha]);
const probe=JSON.parse(execFileSync('ffprobe',['-v','error','-show_streams','-show_frames','-show_format',
  '-show_entries','frame=best_effort_timestamp_time,pkt_duration_time,width,height','-of','json',video]));
eq(probe.streams.length,1);
const [s]=probe.streams;
eq([s.codec_type,s.codec_name,s.width,s.height,s.pix_fmt,s.color_space,s.color_transfer,s.color_primaries],
   ['video','h264',width,height,'yuv420p','bt709','bt709','bt709']);
eq([s.r_frame_rate,s.avg_frame_rate,+s.start_time,+s.duration,+probe.format.duration,+s.nb_frames,probe.frames.length],
   [fps+'/1',fps+'/1',0,count/fps,count/fps,count,count]);
assert(mp4.indexOf('moov')>0&&mp4.indexOf('moov')<mp4.indexOf('mdat'));
for(const [i,f] of frames.entries()){
  const elapsed=from+i*step,body=Math.min(bodyEnd,elapsed),phase=i>=hit?'caught':'night';
  const when=Math.floor((body-1)/period)*period/hz,age=i>=hit?+((i-hit)/fps).toFixed(3):null;
  eq([f.i,f.body,f.phase,f.t,f.age,f.black],[i,body,phase,when,age,i>=black]);
  eq([f.clock.steps,f.clock.pictures,f.clock.alpha],[base+elapsed,frames[0].clock.pictures+i,0]);
  eq(slots[i].slice(2),[f.clock.steps,i?step:speed,width,phase]);
  eq(slots[i][0],f.clock.pictures);if(i)eq(slots[i][1],frames[i-1].clock.steps);
  eq(f.rgb===allBlack,i>=black);
  if(running){
    const phase=visit.r.traces[body-1][6];
    eq(f.cover,{free:0,entering:.6,hidden:1}[phase]);
    eq(f.spot,phase==='hidden'?'H12':null);
    if(phase==='hidden')eq(f.prompt,q.tent.hidden.text);
    if(phase==='entering')eq(f.prompt,'');
    if(f.prompt){
      eq([f.dom?.text,f.dom?.visible],[f.prompt,true]);
      const [x,y,u,v]=f.dom.rect;
      assert(x>=0&&y>=0&&u>x&&v>y&&u<=width&&v<=height);
    }
  }
  if(i<hit)eq(f.torch,false);
  if(i<black){assert(!seen.has(f.rgb));seen.add(f.rgb);}
  const p=probe.frames[i];eq([p.width,p.height],[width,height]);
  assert(Math.abs(+p.best_effort_timestamp_time-i/fps)<1e-6);
}

// Bound memory to one full RGB image and the small comparison thumbnails.
sharp.cache(false);sharp.concurrency(1);
const decoder=spawn('ffmpeg',['-v','error','-xerror','-threads','1','-i',video,'-map','0:v:0',
  '-filter_threads','1','-vf','scale=in_color_matrix=bt709:in_range=tv:out_range=pc,format=rgb24',
  '-vsync','0','-threads','1','-f','rawvideo','pipe:1'],{stdio:['ignore','pipe','inherit']});
const done=once(decoder,'close'),raw={width,height,channels:3},rgb=Buffer.alloc(3*width*height);
const errors=[],hashes=[],distinct=new Set();let offset=0;
try{
  for await(const chunk of decoder.stdout){
    for(let pos=0;pos<chunk.length;){
      const n=chunk.copy(rgb,offset,pos,Math.min(chunk.length,pos+rgb.length-offset));assert(n>0);
      pos+=n;offset+=n;if(offset<rgb.length)continue;
      const i=hashes.length,f=frames[i],ref=Buffer.from(f.thumb,'base64');
      eq(ref.length,64*36*3);eq(f.thumb,ref.toString('base64'));
      const sample=await sharp(rgb,{raw}).resize(64,36).raw().toBuffer();
      eq(sample.length,ref.length);
      let err=0;
      for(let j=0;j<ref.length;j++)err+=Math.abs(sample[j]-ref[j]);
      const mae=err/ref.length,id=sha(rgb);assert(mae<6,'thumbnail mismatch at '+i+': '+mae);
      if(f.black)assert(!ref.some(Boolean)&&!rgb.some(v=>v>4),'black lost at '+i);
      else{assert(!distinct.has(id),'repeated nonblack frame '+i);distinct.add(id);}
      errors.push(mae);hashes.push(id);offset=0;
    }
  }
  eq(await done,[0,null]);
}finally{if(decoder.exitCode===null)decoder.kill();}
eq([offset,hashes.length,distinct.size],[0,count,black]);
const summary={name,width,height,fps,count,...(running?{transitions}:{hit,black}),video:sha(mp4),bytes:mp4.length,source:sha(z),input:m.commands,
  raw:m.sha,label:tagged?sha(read(label)):null,
  recording:m.compared,frames:digest(hashes),mean:errors.reduce((a,b)=>a+b,0)/count,max:Math.max(...errors)};
console.log('Decoded',summary);
receipt(option==='--verify'?'read':'write',file,{summary,hashes,errors},(running?'R479':'R478')+' decoded gameplay');
