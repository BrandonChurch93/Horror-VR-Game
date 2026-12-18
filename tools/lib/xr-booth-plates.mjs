// Status 219. Native pixels from the verified approach and held frames.
// node tools/lib/xr-booth-plates.mjs out/work/booth-TAG NEW_OUTPUT
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdirSync,existsSync,readFileSync as read,writeFileSync as write} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {audit} from './xr-booth-read.mjs';
import {n,names,plinth} from './xr-booth-route.mjs';
import {sha} from './xr-edge-storage.mjs';

const [dir,out,...extra]=process.argv.slice(2);
assert(dir&&out&&!extra.length&&!existsSync(out));
const {summary:s,pictures:frames}=await audit(dir,{collect:true});
const cfg=JSON.parse(read('config/showcase.json')),status=cfg.status;
const W=2*n,ink='#101b24',bar='#1a303e',light='#f8f6eb',blue='#9ee0db',sand='#f8d59b';
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=cmd=>execFileSync('magick',cmd,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:2e6});
const inputs=Object.fromEntries(Object.entries(s.inputs).map(([p,d])=>[join(dir,p),d]));
const pictures=[],selections=[];
const data=(width,height)=>({width,height,channels:3});
const actor=['Statue','Lamplighter','Listener'];
const crop={top:144,height:500}; // include the opening but not a cut-off exit hint
assert.equal(n,800);
mkdirSync(out);

function plate(){
  let y=0;
  const layers=[],selection=[];
  function add(input,width,height,left=0){
    assert(left>=0&&left+width<=W&&input.length===width*height*3);
    layers.push({input,raw:data(width,height),top:y,left});
  }
  function title(height,bg,lines){
    const cmd=['-size',W+'x'+height,'xc:'+bg];
    let edge=0;
    for(const [text,pt,colour,align,bold=true] of lines){
      const style=['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',String(pt)];
      const [w,h]=mag([...style,'label:'+text,'-format','%w %h','info:']).toString().split(' ').map(Number);
      const left=align==='left'?36:align==='right'?W-36-w:Math.floor(((align??.5)*W)-w/2);
      assert(left>=edge+22&&left+w<=W-22&&h<=height-10,'caption '+text+' '+[w,h,left,edge]);
      cmd.push(...style,'-gravity','West','-fill',colour,'-annotate','+'+left+'+0',text);
      edge=left+w;
    }
    add(mag([...cmd,'-depth','8','rgb:-']),W,height);y+=height;
  }
  function header(left,right){
    title(108,ink,[[left,50,light,'left'],[right,35,blue,'right',false]]);
  }
  function caption(text,colour=light){
    title(76,bar,[[text,38,colour]]);
  }
  function note(text){
    title(82,ink,[[text,34,light,.5,false]]);
  }
  function picture(label,left,top,width,height,dest){
    const b=frames.get(label);
    assert(b&&b.length===W*n*3&&left>=0&&top>=0&&top+height<=n&&left+width<=W);
    const row=s.rows.find(q=>q.label===label);
    if(row)assert.equal(row.present,sha(b));else assert(['hall','booth'].includes(label));
    const box=Buffer.alloc(width*height*3);
    for(let j=0;j<height;j++){
      const off=3*(W*(j+top)+left);
      assert.equal(b.copy(box,j*width*3,off,off+width*3),width*3);
    }
    selection.push({label,original:sha(b),step:row?.step??null,crop:[left,top,width,height],
      position:[dest,y],beforeJPEG:sha(box)});
    add(box,width,height,dest);
  }
  function stereo(label,opening=false){
    const {top,height}=opening?crop:{top:0,height:n};
    picture(label,0,top,W,height,0);y+=height;
  }
  function pair(i,d){
    const {top,height}=crop,offset=2;
    const a='idle-'+names[i]+'-'+d;
    // Original trigger-off and trigger-on pictures from different body
    // steps. NOT the identical-step, beam-suppressed diagnostic controls.
    for(const [j,light] of ['off','on'].entries())
      picture(a+'-'+light,offset,top,n-offset*2,height,j*(n+offset*2));
    y+=height;
  }
  async function finish(subject,description){
    const no=654+pictures.length;
    const {pictureWidth:[min,max],pictureMaxHeight,jpgQuality}=status;
    assert(W>=min&&W<=max&&y<=pictureMaxHeight);
    const name=cfg.export.statusPicture.replace('NN',String(no)).replace('<what it shows>',subject)
      .replace('<width>',String(W)).replace('<height>',String(y));
    const file=join(out,name);
    assert(!existsSync(file));
    const bytes=await sharp({create:{...data(W,y),background:ink}}).composite(layers).removeAlpha()
      .jpeg({quality:jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
    const meta=await sharp(bytes).metadata();
    assert.deepEqual([meta.format,meta.width,meta.height,meta.chromaSubsampling],['jpeg',W,y,'4:4:4']);
    write(file,bytes,{flag:'wx'});assert.equal(sha(read(file)),sha(bytes));
    pictures.push({n:no,name,width:W,height:y,description,sha:sha(bytes),bytes:bytes.length});
    selections.push({n:no,selection});
    console.log(no,name,bytes.length,sha(bytes));
  }
  return {header,caption,note,stereo,pair,title,finish};
}

const approach=plate();
approach.header('Running to the Workshop','Emulated VR   /   Both eyes');
approach.caption('From the Lobby, looking into the Great Hall');
approach.stereo('hall');
approach.caption('At the spray booth, before the left grip closes');
approach.stereo('booth');
approach.note('The player ran from the Security office using the sticks.');
await approach.finish('Running past the mammoth to the spray booth in emulated VR',
  'The mammoth under the Great Hall skylight, then the left-grip prompt at the Workshop spray booth. Both eyes are shown in full from one continuous stick route.');

const pose=plate();
const near=s.rows.filter(r=>!r.lit&&r.d===3&&r.kind!=='idle');
assert.equal(plinth,.5);
assert.deepEqual(near.map(r=>r.at[1]),[plinth,0,0]);
assert.equal(new Set(near.map(r=>r.step)).size,1);assert.equal(new Set(near.map(r=>r.absent)).size,1);
const samePoseImage=frames.get(near[1].label).equals(frames.get(near[2].label));
pose.header('The Statue test at 3 metres','Emulated VR   /   Both eyes');
for(const [j,heading] of ['Original test pose: 50 cm above the floor, facing away',
  'Lowered to the floor, still facing away',
  'Turned toward the booth'+(samePoseImage?': no pixel changed in either eye':'')].entries()){
  pose.caption(heading,j?sand:light);pose.stereo(near[j].label,true);
}
pose.note('One frozen instant. Each view is cropped to the opening, with the flashlight off.');
await pose.finish('Statue stand-in raised, lowered and turned toward the spray booth',
  'The original test pose keeps the plinth height. The next two controls remove that height and then turn the stand-in, without advancing the game or changing the lighting.'+
  (samePoseImage?' The last two views are identical.':'')+' These are test poses, not a moving enemy.');

for(const d of [3,6]){
  const contact=plate();
  contact.header('From hiding at '+d+' metres','Emulated VR   /   Left eye');
  contact.title(82,bar,[['Flashlight off',40,blue,.25],['Flashlight on',40,sand,.75]]);
  for(const [i,name] of actor.entries()){
    contact.title(72,ink,[[name,39,light]]);
    contact.pair(i,d);
  }
  contact.note('Staged stand-ins. The same crop and original brightness in every view.');
  await contact.finish('Three stand-ins '+(d===3?'three':'six')+' metres from hiding with the flashlight off and on',
    'Left-eye views from the Workshop spray booth at '+d+' metres. The Statue, Lamplighter and Listener are on the floor facing the player. The right trigger switched the light between the two sets of views.');
}
const record=JSON.stringify({study:s.study,inputs,pictures,selections},null,2)+'\n';
write(join(out,'record.json'),record,{flag:'wx'});
console.log('record',sha(record));
