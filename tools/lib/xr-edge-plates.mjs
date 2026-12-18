// QA pictures 639–641. Read the original captures; never change the
// exposure, draw over a frame, or derive measurements from these JPEGs.
// node tools/lib/xr-edge-plates.mjs <study> <tested checkout> <fresh directory>
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {existsSync,readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {actors,readPair,sha} from './xr-edge-pair.mjs';

const [dir,game,out]=process.argv.slice(2);
const cfg=JSON.parse(readFileSync('config/showcase.json'));
const bg='#0e1a23',bar='#1c313f',white='#f6f5ef',blue='#a7dcdb',sand='#efd19d';
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const man=[], inputs={};
const read=file=>{
  const b=readFileSync(file);
  inputs[file]=sha(b);
  return b;
};
const args=(text,size,bold)=>['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',String(size),'label:'+text];
const mag=t=>execFileSync('magick',t,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
const widthOf=(...x)=>+mag([...args(...x),'-format','%w','info:']).toString();

function page(width){
  const layers=[];
  let y=0;
  const rgb=(input,w,h,left=0)=>{assert.equal(input.length,w*h*3);
    layers.push({input,raw:{width:w,height:h,channels:3},left,top:y});};
  function band(height,background,words){
    const cmd=['-size',width+'x'+height,'xc:'+background];
    let right=0;
    for(const [t,z,bold,colour,position='C',x=0] of words){
      const w=widthOf(t,z,bold);
      const left=position==='W'?x:position==='E'?width-x-w:Math.round((width-w)/2)+x;
      assert(left>=right+18 && left+w<=width-18 && z<height*.75,'Fit: '+t+' '+[left,w,right,width]);
      right=left+w;
      cmd.push(...args(t,z,bold).slice(0,-1),'-gravity',({W:'West',E:'East',C:'Center'})[position],
        '-fill',colour,'-annotate',(x<0?'':'+')+x+'+0',t);
    }
    rgb(mag([...cmd,'-depth','8','rgb:-']),width,height);
    y+=height;
  }
  const caption=(text,size=36,colour=blue,h=76,bold=true,back=bar)=>band(h,back,[[text,size,bold,colour]]);
  const title=(main,where)=>band(104,bg,[[main,44,true,white,'W',32],[where,32,false,blue,'E',32]]);
  function row(blocks,w,h){
    assert.equal(blocks.length*w,width);
    blocks.forEach((b,i)=>rgb(b,w,h,i*w));
    y+=h;
  }
  async function finish(n,subject,description){
    const {pictureWidth:[min,max],pictureMaxHeight,jpgQuality}=cfg.status;
    assert(width>=min && width<=max && y<=pictureMaxHeight);
    const name=cfg.export.statusPicture.replace('NN',String(n)).replace('<what it shows>',subject)
      .replace('<width>',String(width)).replace('<height>',String(y));
    const jpg=await sharp({create:{width,height:y,channels:3,background:bg}})
      .composite(layers).removeAlpha().jpeg({quality:jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
    const meta=await sharp(jpg).metadata();
    assert.deepEqual([meta.format,meta.width,meta.height,meta.chromaSubsampling],['jpeg',width,y,'4:4:4']);
    const file=join(out,name);
    writeFileSync(file,jpg,{flag:'wx'});
    assert.equal(sha(readFileSync(file)),sha(jpg));
    man.push({n,name,width,height:y,sha:sha(jpg),bytes:jpg.length,description});
    console.log(n,jpg.length,name,sha(jpg));
  }
  return {title,caption,band,row,finish};
}

async function views(){
  const key=join(dir,'study.json'),m=JSON.parse(read(key));
  assert.equal(m.title,'aligned');
  const byName={};
  const checked=await readPair(dir,(r,[off,on],n)=>{
    assert.equal(n,800);
    const pair=byName[r.actor]??={};
    if(!r.yaw){
      assert(r.eyes.every(e=>e.changedOff>0 && e.changedOn===e.changedOff));
      pair.front=off[0];
    }else{
      assert.equal(r.yaw,40.5);
      assert(r.eyes.every(e=>e.result==='all signal under black'));
      pair.open=off[0];pair.dark=on[0];
    }
  });
  assert.deepEqual(Object.keys(byName),actors);
  assert.equal(checked.eyePixels,800);
  assert.equal(checked.rev,m.rev);
  const both=page(1600),s=byName.statue;
  both.title('A turn in the Great Hall','Quest 3 emulator');
  both.caption('Default view   /   Look for the Statue at the right edge of each eye');
  both.row([s.open],1600,800);
  both.caption('Optional dark border on   /   The Statue is hidden in both eyes',36,sand);
  both.row([s.dark],1600,800);
  both.caption('Same 40.5° turn to the left. The stand-in is six metres away.',36,white,82,false,bg);
  await both.finish(639,'Statue at the right edge of both eyes with the dark border off and on',
    'Both eyes at the same point in a left turn in the Quest 3 emulator. The Statue stand-in is at the far right of each view by default. Turning on the optional border covers it. These are staged views at the original brightness, not a chase.');

  const detail=page(1584);
  detail.title('Three stand-ins at six metres','Great Hall   /   Left eye');
  detail.band(78,bar,[['Facing forward',34,true,white,'C',-528],['Turn   /   Default',34,true,blue],
    ['Turn   /   Border on',34,true,sand,'C',528]]);
  // The front crop is centred; the other two are identical right-edge
  // crops. Keep the labels outside the pictures and use no light correction.
  const crop=(data,left)=>sharp(data,{raw:{width:1600,height:800,channels:3}})
    .extract({left,top:234,width:352,height:352}).resize(528,528).raw().toBuffer();
  for(const [i,key] of actors.entries()){
    const {front,open,dark}=byName[key];
    detail.caption(['Statue','Lamplighter','Listener'][i],34,white,64,true,bg);
    detail.row([await crop(front,224),await crop(open,448),await crop(dark,448)],528,528);
  }
  detail.caption('The last two columns show the same edge of the view during the turn.',33,blue,84,false,bg);
  await detail.finish(640,'Statue, Lamplighter and Listener before the turn and at the edge of the left eye',
    'Each row shows a different stand-in in the Quest 3 emulator. The first crop is the centre before turning. The other two show the same right edge of the left eye after turning 40.5° left, with the optional border off and on. All crops are enlarged by half, with the original lighting.');
}

async function boards(){
  const b=read(join(game,'out/work/xrtest-part-3-of-3.json')),r=JSON.parse(b);
  assert.equal(sha(b),'ae5d5abee84debb9a308d1de6de2cea7bc4a8c528b5de2f3dcd9c125065b279d');
  const {person,quest}=r.probe;
  assert.equal(r.verdict,'PASS');
  assert.deepEqual([person.probe.total,person.probe.n,quest.probe.total,quest.probe.cuts],[3600,0,24,5]);
  assert.deepEqual(quest.probe.places,[0,9,10]);
  const board=async (name,pin)=>{
    const f='out/work/302third/eye-probe'+name+'.png';
    assert(r.pictures.includes(f));
    const jpg=read(join(game,f));
    assert.equal(sha(jpg),pin);
    const im=sharp(jpg),info=await im.metadata();
    assert.deepEqual([info.width,info.height,info.format],[640,320,'jpeg']);
    return im.resize(1280,640).removeAlpha().raw().toBuffer();
  };
  const view=page(1280);
  view.title('Headset test screens','Quest 3 emulator');
  view.caption('Full test   /   Waiting for a trigger press',33,blue,70);
  view.row([await board('-start','999d32990f8212e7c0f1079f4d06410e88c7fe221f1f6de8332218d176f92494')],1280,640);
  view.caption('Separate short test   /   Three views, visited twice',33,sand,70);
  view.row([await board('','0c9bc5ca32b45dba209aa2e5f9df72e0a7d2b631c33eeaf6908d0fee1b521913')],1280,640);
  view.caption('All five changes of position took place in black.',34,white,76,true,bg);
  view.caption('The full test did not run. Headset speed is still unknown.',33,blue,74,false,bg);
  await view.finish(641,'Full test waiting for a trigger and the short test results in emulated VR',
    'Two separate test screens, enlarged twice. The regular test stopped at the start screen. A shorter test visited three views twice, with five changes of position in black. The small text is hard to read. The readings are not the speed of a physical Quest.');
}

assert(dir && game && out && !existsSync(out),'Use a new proof directory');
mkdirSync(out);
await views();
await boards();
assert.equal(man.length,3);
writeFileSync(join(out,'record.json'),JSON.stringify({inputs,pictures:man},null,2)+'\n',{flag:'wx'});
