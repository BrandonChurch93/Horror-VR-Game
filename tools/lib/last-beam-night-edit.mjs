// R481. Join the two new runs around the original Preview 05 without
// converting the H.264 stream. Verify both decoding and presentation order.
// node tools/lib/last-beam-night-edit.mjs TAKE CHASE DECODE INDEX AUDIT DEST REPORT [--verify]
import assert from 'node:assert/strict';
import {readFileSync as read,existsSync,mkdirSync,statfsSync,realpathSync} from 'node:fs';
import {execFileSync,spawn} from 'node:child_process';
import {once} from 'node:events';
import {basename,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import sharp from 'sharp';
import {digest,sha} from './locker-night.mjs';
import {local,receipt} from './inset-saved.mjs';
import {nightFrames} from './last-beam-night.mjs';
const eq=assert.deepEqual;
const title='Midnight to dawn with three repairs and a run for cover';
export const filter='scale=in_color_matrix=bt709:in_range=tv:out_range=pc,format=rgb24';
const decoder=['-nostdin','-v','error','-xerror','-threads','1'];
const rgbArgs=['-map','0:v:0','-filter_threads','1','-vf',filter,'-vsync','0','-threads','1'];
const concat=['-nostdin','-v','error','-xerror','-n','-protocol_whitelist','file,pipe',
  '-f','concat','-safe','0','-auto_convert','0','-i','pipe:0','-map','0:v:0','-c:v','copy',
  '-movflags','+faststart+write_colr'];

// One contiguous media atom per silent file. Save each run's exact
// prefix so the input MP4s are recoverable even after scratch compaction.
export function atoms(b){
  let p=0,moov=false;
  while(p+8<=b.length){
    const n=b.readUInt32BE(p),type=b.toString('ascii',p+4,p+8);
    assert(n>=8&&p+n<=b.length);
    if(type==='moov'){assert(!moov);moov=true;}
    if(type==='mdat'){
      assert(moov);eq(p+n,b.length);
      return {prefix:b.subarray(0,p+8),payload:b.subarray(p+8)};
    }
    p+=n;
  }
  assert.fail('single fast-start MP4 required');
}
export function recover(b,s){
  const {payload}=atoms(b);
  const out=Buffer.concat([Buffer.from(s.prefix,'base64'),payload.subarray(s.offset,s.offset+s.length)]);
  eq([sha(out),out.length],[s.sha,s.bytes]);
  eq(atoms(out).payload.length,s.length);
  return out;
}
export function packets(b,width,height,fps,count){
  const raw=execFileSync('ffprobe',['-v','error','-show_streams','-show_packets','-show_format',
    '-show_data_hash','sha256','-show_entries','packet=pts,dts,duration,pos,size,flags,data_hash:format=duration',
    '-of','json','pipe:0'],{input:b,maxBuffer:4e6});
  const {streams,packets:rows,format}=JSON.parse(raw);
  eq([streams.length,rows.length,+format.duration],[1,count,count/fps]);
  const [s]=streams;
  eq([s.codec_name,s.codec_type,s.pix_fmt,s.width,s.height,s.color_space,s.color_transfer,s.color_primaries],
    ['h264','video','yuv420p',width,height,'bt709','bt709','bt709']);
  eq([s.avg_frame_rate,s.r_frame_rate,+s.start_time,+s.duration,+s.nb_frames],
    [fps+'/1',fps+'/1',0,count/fps,count]);
  const [num,den]=s.time_base.split('/').map(Number),tick=den/(num*fps);
  assert(Number.isSafeInteger(tick)&&tick>0&&/^SHA256:[a-f0-9]{64}$/.test(s.extradata_hash));
  const times=[],list=[];
  let pos=atoms(b).prefix.length;
  assert(rows[0].flags.includes('K'));
  for(const [j,p] of rows.entries()){
    const n=Number(p.size);
    eq([p.dts,p.duration,+p.pos],[rows[0].dts+j*tick,tick,pos]);
    assert(n>0&&Number.isInteger(p.pts/tick));
    eq(p.data_hash,'SHA256:'+sha(b.subarray(pos,pos+n)));
    times.push(p.pts/tick);pos+=n;
    list.push([p.pts/tick,p.dts/tick,p.duration/tick,p.flags,n,p.data_hash]);
  }
  eq(pos,b.length);
  eq(times.sort((a,b)=>a-b),Array.from({length:count},(_,i)=>i));
  return {list,tick,base:s.time_base,config:s.extradata_hash,range:s.color_range??null,
    colour:[s.color_space,s.color_transfer,s.color_primaries],first:rows[0].dts};
}
export function frameIds(b,count){
  const raw=execFileSync('ffmpeg',[...decoder,'-i','pipe:0',...rgbArgs,'-f','framehash','-hash','sha256','-'],
    {input:b,maxBuffer:2e6});
  const hashes=raw.toString().split('\n').filter(s=>/^\d/.test(s)).map((s,i)=>{
    const [stream,dts,pts,duration,size,hash]=s.split(',').map(t=>t.trim());
    eq([+stream,+dts,+pts,+duration,+size],[0,i,i,1,960*540*3]);
    assert(/^[a-f0-9]{64}$/.test(hash));
    return hash;
  });
  eq(hashes.length,count);return {hashes,timing:sha(raw)};
}

// Stream the actual pixels. Never use the thumbnail to infer whether a
// label, prop or monster can be read. It is a frame-identity check only.
async function compare(video,width,height,frames,expected){
  sharp.cache(false);sharp.concurrency(1);
  const child=spawn('ffmpeg',[...decoder,'-i',video,...rgbArgs,'-f','rawvideo','pipe:1'],
    {stdio:['ignore','pipe','inherit']});
  const done=once(child,'close'),raw={width,height,channels:3},rgb=Buffer.alloc(width*height*3);
  const errors=[],hashes=[],duplicates=[],distinct=new Map(),change=[];
  let used=0,last;
  try{
    for await(const chunk of child.stdout){
      let at=0;
      while(at<chunk.length){
        const n=chunk.copy(rgb,used,at,Math.min(chunk.length,at+rgb.length-used));
        assert(n>0);used+=n;at+=n;if(used<rgb.length)continue;
        const i=hashes.length,f=frames[i],id=sha(rgb);eq(id,expected[i],'decoded source '+i);
        const ref=Buffer.from(f.thumb,'base64'),sample=await sharp(rgb,{raw}).resize(64,36).raw().toBuffer();
        eq([ref.length,sample.length,f.thumb],[64*36*3,64*36*3,ref.toString('base64')]);
        let err=0,delta=0;
        for(let j=0;j<ref.length;j++){
          err+=Math.abs(sample[j]-ref[j]);if(last)delta+=Math.abs(sample[j]-last[j]);
        }
        const mae=err/ref.length;
        assert(mae<6,'thumbnail mismatch '+i+': '+mae);
        if(distinct.has(id))duplicates.push([i,distinct.get(id)]);
        distinct.set(id,i);hashes.push(id);errors.push(mae);
        change.push(last?delta/ref.length:null);
        last=sample;used=0;
      }
    }
    eq(await done,[0,null]);
  }finally{if(child.exitCode===null)child.kill();}
  eq([used,hashes.length],[0,frames.length]);
  return {errors,hashes,duplicates,change};
}
export async function edit(takeDir,clip,decoded,file,audit,dest,out,verify){
  local(takeDir,clip,decoded,file,audit,dest,out);
  const w=read(file),index=JSON.parse(w),a=read(audit),test=JSON.parse(a);
  const load=p=>JSON.parse(gunzipSync(p));
  const v=read(join(takeDir,'screens.gz')),t=load(v),z=read(join(clip,'frames.json.gz')),m=load(z);
  const d=read(decoded),old=JSON.parse(d),cfg=JSON.parse(read('config/showcase.json'));
  const {width,height,fps}=t,count=index.total;
  eq([width,height,fps,count,t.silent,index.seconds],[cfg.film.previewWidth,540,30,780,true,26]);
  eq([t.index,index.motion,index.decode,index.reuse,t.source],[sha(w),sha(z),sha(d),m.sha,m.sha]);
  eq([test.screens,test.log,test.segments,test.chase,test.index],[sha(v),sha(read(join(takeDir,'page.gz'))),t.segments,m.sha,sha(w)]);
  eq([t.log,t.result,t.same,test.same],[test.log,m.result,m.same,m.same]);
  eq([m.sha,m.bytes,m.count,m.name],[old.summary.video,old.summary.bytes,180,old.summary.name]);
  eq(t.segments.map(s=>[s.name,s.n]),[['before.mp4',435],['after.mp4',165]]);
  const name=cfg.export.preview.replace('NN','06').replace('<what it shows>',title)
    .replace('<width>',width).replace('<height>',height);
  eq(basename(name),name);eq(basename(m.name),m.name);
  const movie=join(dest,name);
  if(verify)eq(realpathSync(dest),resolve(dest));
  else assert(!existsSync(dest)&&!existsSync(out));
  const ids=verify?JSON.parse(read(out)):null,stored=verify?read(movie):null;
  if(verify)eq(sha(stored),ids.summary.video);
  const sources=[t.segments[0],{name:m.name,n:m.count,bytes:m.bytes,sha:m.sha},t.segments[1]];
  let offset=0,frame=0;
  const parts=[],paths=[],data=[],decodedIds=[],list=[];
  let shape;
  for(const [i,info] of sources.entries()){
    const path=join(i===1?clip:takeDir,info.name),fromDisk=existsSync(path);
    assert(fromDisk||(verify&&i!==1));
    const b=fromDisk?read(path):recover(stored,ids.parts[i]);
    eq([b.length,sha(b)],[info.bytes,info.sha]);
    if(fromDisk)eq(realpathSync(path),resolve(path));
    const {prefix,payload}=atoms(b),{list:packetsIn,...format}=packets(b,width,height,fps,info.n);
    if(i===0)shape=format;else eq(format,shape);
    const idsIn=frameIds(b,info.n);
    if(i===1)eq(idsIn.hashes,old.hashes);
    parts.push({...info,frame,offset,length:payload.length,prefix:prefix.toString('base64'),
      packets:digest(packetsIn),timing:idsIn.timing});
    decodedIds.push(...idsIn.hashes);data.push(payload);paths.push(path);
    list.push(...packetsIn.map(([pts,dts,...rest])=>[pts+frame,dts+frame,...rest]));
    offset+=payload.length;frame+=info.n;
  }
  eq([frame,parts.map(p=>p.frame)],[count,[0,435,615]]);
  if(!verify){
    // Only verified absolute local filenames are passed to the demuxer.
    // The original chase is read-only; the send copy is not an input.
    const lines=paths.map(p=>{
      const path=resolve(p);assert(!/[\r\n'\\]/.test(path));return "file 'file:"+path+"'";
    });
    const s=statfsSync('.');
    assert(s.bavail*s.bsize>2101248*1024+offset+2e6);
    mkdirSync(dest);
    execFileSync('ffmpeg',[...concat,movie],{input:'ffconcat version 1.0\n'+lines.join('\n')+'\n'});
  }
  const bytes=stored??read(movie),payload=atoms(bytes).payload;
  assert(payload.equals(Buffer.concat(data)));
  for(const p of parts)recover(bytes,p);
  const {list:output,...format}=packets(bytes,width,height,fps,count);
  eq(format,shape);eq(output,list,'encoded packets and timestamps, including B frames');
  const rows=nightFrames(index);let j=0;
  const frames=rows.map(r=>{
    const f=r.reuse===null?t.frames[j++]:m.frames[r.reuse];
    eq([f.clock.steps,f.body,r.reuse===null?f.output:f.i],[r.clock,r.body,r.reuse??r.output]);
    return f;
  });
  eq(j,600);
  const result=await compare(movie,width,height,frames,decodedIds);
  const {hashes,errors,duplicates,change}=result;
  eq(hashes.slice(435,615),old.hashes);
  eq(errors.slice(435,615),old.errors);
  const cuts=index.shots.map(s=>s.output);
  const jumps=change.flatMap((n,i)=>!cuts.includes(i)?[[i,n]]:[]).sort((a,b)=>b[1]-a[1]).slice(0,10);
  const summary={name,width,height,fps,count,seconds:count/fps,silent:true,video:sha(bytes),bytes:bytes.length,
    config:format,packets:digest(list),payload:sha(payload),frames:digest(hashes),chase:digest(hashes.slice(435,615)),
    source:sha(v),index:sha(w),audit:sha(a),raw:digest(frames.map(f=>f.rgb)),distinct:new Set(hashes).size,
    mean:errors.reduce((a,b)=>a+b,0)/errors.length,max:Math.max(...errors),cuts,jumps};
  eq(summary.chase,old.summary.frames);
  console.log('Assembled',summary,'repeated images',duplicates.slice(0,8));
  receipt(verify?'read':'write',out,{summary,concat,parts,...result},'R481 decoded night');
}
if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [takeDir,clip,decoded,file,audit,dest,out,opt,...extra]=process.argv.slice(2);
  assert(!opt||opt==='--verify');eq(extra,[]);
  await edit(takeDir,clip,decoded,file,audit,dest,out,!!opt);
}
