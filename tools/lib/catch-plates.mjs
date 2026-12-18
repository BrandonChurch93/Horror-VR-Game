// Status 218: approved frames vs the actual page on three of nine
// consecutive starts. No new artwork, viewport crop or exposure change.
// node tools/lib/catch-plates.mjs out/work/catches-TAG NEW_OUTPUT
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,existsSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha,per,keySteps,cfg,map,cast} from './catch-routes.mjs';
import {review,contact} from './catch-review.mjs';
const [dir,out,...extra]=process.argv.slice(2);
assert(dir&&out&&!existsSync(out)&&!extra.length);
const {nights,pixels,summary,digest}=review(dir);
const W=1280,H=720,ink='#101a22',slate='#1d303d',white='#f4f5ee',aqua='#9de1dc',gold='#ffda96';
const pictures=[],selections=[],inputs={[join(dir,'study.json')]:summary.study};
const raw=(width,height)=>({width,height,channels:3});
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=(...cmd)=>execFileSync('magick',cmd,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:4e6});

function band(height,bg,words,width=W){
  const cmd=['-size',width+'x'+height,'xc:'+bg];
  let edge=0;
  for(const [text,size,colour,align,bold=true] of words){
    const style=['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',String(size)];
    const [w,h]=mag(...style,'label:'+text,'-format','%w %h','info:').toString().split(' ').map(Number);
    const left=align==='left'?32:align==='right'?width-32-w:Math.floor((width-w)/2);
    assert(left>=edge+20&&left+w<=width-20&&h<height-4,'caption '+text+' '+[w,h,left,edge]);
    cmd.push(...style,'-gravity','West','-fill',colour,'-annotate','+'+left+'+0',text);
    edge=left+w;
  }
  return mag(...cmd,'-depth','8','rgb:-');
}
function whole(visit,offset){
  const f=visit.frames.find(f=>f.offset===offset);
  assert(f&&f.page.pack&&f.width===W&&f.height===H);
  const input=pixels.read(f.page,null);
  return {input,frame:{seed:f.seed,night:f.night,offset,k:f.k,phase:f.phase,rgb:f.page.rgb,
    nonblack:f.page.nonblack,black:f.screen.black,title:f.screen.title}};
}
function sheet(){
  const layers=[],selection=[];
  let y=0;
  function add(input,width,height,left=0,top=y){
    assert.equal(input.length,width*height*3);
    assert(left>=0&&left+width<=W&&Number.isInteger(left));
    layers.push({input,raw:raw(width,height),top,left});
  }
  function strip(height,bg,words){
    add(band(height,bg,words),W,height);y+=height;
  }
  async function page(visit,offset,width=W){
    const {input,frame}=whole(visit,offset),height=width*H/W;
    assert(Number.isInteger(height)&&width<=W);
    const rgb=width===W?input:await sharp(input,{raw:raw(W,H)}).resize(width).raw().toBuffer();
    add(rgb,width,height,(W-width)/2);y+=height;
    selection.push({...frame,display:[width,height]});
  }
  async function references(group){
    for(const [idx,id] of group.targets.entries()){
      const path=cfg.keys.catches+id+'.png',file=read(path);
      const meta=await sharp(file).metadata();
      assert.equal(meta.width*4,meta.height*3);
      assert(!inputs[path]);inputs[path]=sha(file);
      assert(cfg.units.catches.includes(id));
      assert(read(cfg.keys.manifest,'utf8').split('\n').includes(inputs[path]+'  ./catches/'+id+'.png'));
      const input=await sharp(file).resize(420).removeAlpha().raw().toBuffer();
      add(input,420,560,430*idx);
      selection.push({id,approved:inputs[path],display:[420,560]});
    }
    y+=560;
  }
  async function blackout(visit){
    const {input,frame}=whole(visit,keySteps.cut);
    assert.equal(frame.nonblack,0);assert.equal(frame.black,1);
    const width=704,height=396;
    const down=await sharp(input,{raw:raw(W,H)}).resize(width).raw().toBuffer();
    assert(down.every(v=>v===0));
    add(down,width,height,0);
    const labels=[['The cut to black',47,white,true],['All 921,600 pixels',38,aqua,false],
      ['were black.',38,aqua,false]];
    assert.equal(W*H,921600);
    const col=W-width;
    for(const [j,[line,size,color,bold]] of labels.entries()){
      const tile=band(80,ink,[[line,size,color,'centre',bold]],col);
      add(tile,col,80,width,y+78+j*80);
    }
    selection.push({...frame,display:[width,height]});y+=height;
  }
  async function finish(subject,description){
    const n=650+pictures.length;
    const {pictureWidth:[min,max],pictureMaxHeight,jpgQuality}=cfg.status;
    assert(W>=min&&W<=max&&y<=pictureMaxHeight);
    const name=cfg.export.statusPicture.replace('NN',String(n)).replace('<what it shows>',subject)
      .replace('<width>',String(W)).replace('<height>',String(y));
    const bytes=await sharp({create:{...raw(W,y),background:ink}}).composite(layers).removeAlpha()
      .jpeg({quality:jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
    const meta=await sharp(bytes).metadata();
    assert.deepEqual([meta.format,meta.width,meta.height,meta.chromaSubsampling],['jpeg',W,y,'4:4:4']);
    const path=join(out,name);
    write(path,bytes,{flag:'wx'});assert.equal(sha(read(path)),sha(bytes));
    pictures.push({n,name,width:W,height:y,sha:sha(bytes),bytes:bytes.length,description});
    selections.push({n,selection});
    console.log(n,name,bytes.length,sha(bytes));
  }
  return {strip,page,references,blackout,finish};
}

mkdirSync(out);
for(const [i,who] of cast.entries()){
  const v=nights.find(v=>v.meta.who===who),s=sheet(),group=summary.groups[i];
  const room={sculpture:'Sculpture court',dock:'Loading dock',storage:'Storage'}[v.meta.room];
  const name=map.creatures[i].name,ids=group.targets;
  assert(room&&group.who===who&&group.starts.length===3&&group.whole===1&&group.sampled===1);
  s.strip(86,ink,[[name,46,white,'left'],['Approved:   '+ids.join('   '),36,gold,'right']]);
  await s.references(group);
  s.strip(72,slate,[[room,37,aqua,'left'],['Half a second before the catch',35,white,'right',false]]);
  await s.page(v,-2*per,1024);
  s.strip(80,slate,[['In-game stand-in',37,aqua,'left'],['Same lunge on all three nights',35,white,'right',false]]);
  await s.page(v,contact(who));
  const where=room==='Storage'?'Storage':'the '+room;
  await s.finish(name.slice(4)+' stand-in compared with approved catches '+ids[0]+' to '+ids[2],
    'Approved frames '+ids.join(', ')+' at the top. The two browser views show the approach and the lunge in '+where+
    ' with Quest graphics. This creature repeated the same motion in all three tests.');
}
const last=nights.at(-1),s=sheet();
assert.equal(last.meta.who,'lamp');assert.equal(last.result.night,9);
s.strip(92,ink,[['Night 9',45,aqua,'left'],['The Lamplighter just before black',37,white,'right',false]]);
await s.page(last,keySteps.cut-1);
await s.blackout(last);
s.strip(86,slate,[['Back at the title',40,white,'left'],['Enter is available again',35,aqua,'right',false]]);
await s.page(last,keySteps.return+1);
await s.finish('Lamplighter stand-in before the cut to black and the title after night nine',
  'Three browser captures in order. The stand-in fills the view, the next sampled step is entirely black, and the title reports the ninth loss with Enter available again.');
assert.equal(selections.flatMap(s=>s.selection).filter(s=>s.rgb).length,summary.totals.retained);
assert.equal(Object.keys(inputs).length,10);
const data=JSON.stringify({digest,inputs,pictures,selections},null,2)+'\n';
write(join(out,'record.json'),data,{flag:'wx'});
console.log('record',sha(data));
