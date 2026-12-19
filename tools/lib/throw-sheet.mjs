// Caption each pair of views outside the unaltered game pixels.
// Check the exact source rectangles before encoding and every byte on replay.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha,digest} from './locker-night.mjs';
import {eye} from './throw-screen.mjs';

const eq=assert.deepEqual;
export function album(config,pages,book,first,comparison=false){
  const {status}=config;
  const W=comparison?1600:eye*2,source=eye*2;
  assert(Number.isInteger(first)&&first>0);
  const ink='#0e1922',band='#1a2d38',white='#faf6eb',mint='#9ee1d5',gold='#ffcc88',muted='#c6d7df';
  const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
  const mag=args=>execFileSync('magick',args,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:2e6});
  const shape=(width,height)=>({width,height,channels:3});
  const files=new Map();

  function sheet(){
    const layers=[],regions=[],captions=[];
    let y=0;
    function layer(input,width,height,left=0){
      assert(input.length===width*height*3&&left>=0&&left+width<=W);
      layers.push({top:y,left,raw:shape(width,height),input});
    }
    function line(height,bg,labels){
      const cmd=['-size',W+'x'+height,'xc:'+bg];
      let edge=0;
      for(const [text,pt,color,at,bold=true] of labels){
        const style=['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
        const [w,h]=mag([...style,'label:'+text,'-format','%w %h','info:']).toString().split(' ').map(Number);
        const left=at==='left'?36:at==='right'?W-36-w:Math.floor(W*at-w/2);
        assert(left>=edge+22&&left+w<=W-22&&h<=height-10,text+' '+[w,h,left,edge]);
        cmd.push(...style,'-gravity','West','-fill',color,'-annotate','+'+left+'+0',text);
        edge=left+w;
      }
      captions.push([y,height,labels.map(v=>v[0])]);
      layer(mag([...cmd,'-depth','8','rgb:-']),W,height);y+=height;
    }
    const header=(title,sub)=>line(102,ink,[[title,47,white,'left'],[sub,31,mint,'right',false]]);
    const row=(label,value,color=mint)=>line(76,band,[[label,34,white,'left'],[value,32,color,'right']]);
    const note=label=>line(86,ink,[[label,30,muted,.5,false]]);
    function area(key,tag,x,top,width,height,left){
      const {pixels,s}=pages[key],b=pixels.get(tag),f=s.views.find(v=>v.label===tag);
      eq(sha(b),f.rgb);
      const rows=comparison?720:eye;
      eq(b.length,source*rows*3);
      assert(x>=0&&x+width<=source&&top>=0&&top+height<=rows);
      const buf=Buffer.alloc(width*height*3);
      for(let j=0;j<height;j++){
        const offset=3*((top+j)*source+x);
        eq(b.copy(buf,j*width*3,offset,offset+3*width),3*width);
      }
      regions.push({key,tag,step:f.step,rgb:f.rgb,[comparison?'jpeg':'webp']:f.stored,crop:[x,top,width,height],
        place:[left,y],scale:1,placed:sha(buf)});
      layer(buf,width,height,left);
    }
    function sample(key,tag,top,title,tone=mint){
      assert(!comparison);
      const f=pages[key].s.views.find(q=>q.label===tag);
      assert(f&&!regions.some(v=>v.key===key&&v.tag===tag));
      row(title,'Step '+f.step,tone);
      area(key,tag,0,top,W,400,0);y+=400;
    }
    function columns(){
      assert(comparison&&!regions.length&&y===102);
      line(74,ink,[['Original',38,mint,.25],['Trial   /   Not kept',38,gold,.75]]);
    }
    function pair(a,b,tag,x,top,height,title){
      assert(comparison&&a!==b&&y>=176);
      const [first,second]=[a,b].map(k=>pages[k].s.views.find(f=>f.label===tag));
      eq([first.step,first.camera,first.projection],[second.step,second.camera,second.projection]);
      row(title,'Step '+first.step,muted);
      area(a,tag,x,top,780,height,16);
      area(b,tag,x,top,780,height,804);
      y+=height;
    }
    async function finish(subject,description){
      const n=first+files.size,[min,max]=status.pictureWidth;
      assert(W>=min&&W<=max&&y<=status.pictureMaxHeight);
      const name=config.export.statusPicture.replace('NN',n).replace('<what it shows>',subject)
        .replace('<width>',W).replace('<height>',y);
      assert(!files.has(name)&&!name.includes('/')&&Buffer.byteLength(name)<240);
      const before=await sharp({create:{...shape(W,y),background:ink}}).composite(layers).removeAlpha().raw().toBuffer();
      eq(before.length,W*y*3);
      // Independently re-open every crop on the unencoded montage.
      for(const v of regions){
        const [left,top]=v.place,width=v.crop[2]*v.scale,height=v.crop[3]*v.scale;
        eq(sha(await sharp(before,{raw:shape(W,y)}).extract({left,top,width,height}).raw().toBuffer()),v.placed);
      }
      const b=await sharp(before,{raw:shape(W,y)}).jpeg({quality:status.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
      const im=sharp(b,{failOn:'warning'}),m=await im.metadata(),rgb=await im.raw().toBuffer();
      eq([m.format,m.width,m.height,m.chromaSubsampling,m.channels],['jpeg',W,y,'4:4:4',3]);
      book.pictures.push({n,name,width:W,height:y,description,sha:sha(b),rgb:sha(rgb),bytes:b.length,regions,captions});
      files.set(name,b);
    }
    return {header,sample,columns,pair,note,finish};
  }

  function save(out,mode,expected){
    assert(['--read','--make'].includes(mode));
    assert(expected>=status.attachments[0]&&expected<=status.attachments[1]);
    const rec=Buffer.from(JSON.stringify(book,null,2)+'\n');
    eq(files.size,expected);
    if(mode==='--make')mkdirSync(out);
    for(const [file,bytes] of [...files,['record.json',rec]]){
      const p=join(out,file);
      if(mode==='--make')write(p,bytes,{flag:'wx'});
      assert(bytes.equals(read(p)),file);
      console.log(file,bytes.length,sha(bytes));
    }
    eq(readdirSync(out).sort(),[...files.keys(),'record.json'].sort());
    console.log('Sheet record SHA-256',sha(rec));
    console.log('Selection digest',digest(book.pictures.flatMap(p=>p.regions)));
  }
  return {sheet,save,gold,muted};
}
