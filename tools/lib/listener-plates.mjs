// QA 14 / 646–649. Complete native frames. No paint, exposure changes,
// virtual flashlight or replacement of the browser's own hiding overlay.
// node tools/lib/listener-plates.mjs SPARE EDGE INSIDE EARLY LATE NEW_DIR
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,existsSync,mkdirSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha,hz,per,rules} from './listener-walk.mjs';
import {load,compare} from './listener-replay.mjs';

const args=process.argv.slice(2),out=args.pop();
assert(args.length===5 && out && !existsSync(out));
const cfg=JSON.parse(read('config/showcase.json')),inputs={},pictures=[],selections=[];
const W=1280,H=720,ink='#101a22',slate='#1d313d',light='#eff3ee',aqua='#a3dddb',sand='#f9d492';
const visits=args.map((dir,i)=>load(dir,['0','1','16','early','late'][i],true));
compare(visits);
const [spare,edge,inside,early,late]=visits;
for(const v of visits)inputs[join(v.dir,'study.json')]=v.id;
const font='/usr/share/fonts/truetype/dejavu/DejaVuSans';
const mag=(...cmd)=>execFileSync('magick',cmd,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'}});
function band(h,back,words){
  const cmd=['-size',W+'x'+h,'xc:'+back],line=[];
  for(const [t,size,colour,centre,bold=true] of words){
    const style=['-font',font+(bold?'-Bold':'')+'.ttf','-pointsize',String(size)];
    const [w,z]=mag(...style,'label:'+t,'-format','%w %h','info:').toString().split(' ').map(Number);
    const left=Math.floor(centre-w/2);
    assert(left>=16 && left+w<=W-16 && z<h-4 && (!line.length || left>=line.at(-1)+18),'caption: '+t+' '+[w,h,z,left]);
    line.push(left+w);
    cmd.push(...style,'-gravity','West','-fill',colour,'-annotate','+'+left+'+0',t);
  }
  return mag(...cmd,'-depth','8','rgb:-');
}
const raw=(width,height)=>({width,height,channels:3});

function select(v,k){
  const frame=v.s.frames.find(f=>f.k===k),input=v.rgb.get(k);
  assert.equal(sha(input),frame.rgb);
  assert.equal(input.length,W*H*3);
  return {input,frame,delay:v.s.delay};
}

async function pair(head,subject,panels,caption,description){
  const layers=[],selection=[];
  const add=(input,h)=>{
    assert.equal(input.length,W*h*3);
    layers.push({input,raw:raw(W,h),top:y,left:0});y+=h;
  };
  let y=0;
  const strip=(h,background,words)=>add(band(h,background,words),h);
  strip(100,ink,[[head,45,light,415],['Service corridor',32,aqua,1070,false]]);
  for(const [i,[start,words,{input,frame,delay}]] of panels.entries()){
    strip(80,slate,[[start,37,i?sand:aqua,194],[words,35,light,811,false]]);
    add(input,H);
    selection.push({delay,k:frame.k,rules:frame.t,phase:frame.phase,overlay:frame.overlay??null,rgb:frame.rgb});
  }
  assert.notEqual(selection[0].rgb,selection[1].rgb);
  strip(88,ink,[[caption,37,light,640]]);
  strip(72,slate,[['Listener stand-in   /   Browser test with Quest graphics',32,aqua,640,false]]);
  const n=646+pictures.length;
  const {pictureWidth:[min,max],pictureMaxHeight,jpgQuality}=cfg.status;
  assert(W>=min && W<=max && y<=pictureMaxHeight);
  const name=cfg.export.statusPicture.replace('NN',String(n)).replace('<what it shows>',subject)
    .replace('<width>',String(W)).replace('<height>',String(y));
  const jpg=await sharp({create:{...raw(W,y),background:ink}}).composite(layers).removeAlpha()
    .jpeg({quality:jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
  const meta=await sharp(jpg).metadata();
  assert.deepEqual([meta.format,meta.width,meta.height,meta.chromaSubsampling],['jpeg',W,y,'4:4:4']);
  const file=join(out,name);write(file,jpg,{flag:'wx'});
  assert.equal(sha(read(file)),sha(jpg));
  pictures.push({n,name,width:W,height:y,sha:sha(jpg),bytes:jpg.length,description});
  selections.push({n,selection});
  console.log(n,name,jpg.length,sha(jpg));
}

mkdirSync(out);
const a=select(spare,3421),b=select(spare,3465);
const still=spare.data.trace.feet.slice(a.frame.k,b.frame.k+1);
assert(still.every(f=>f[3]==='still' && f[1]===still[0][1] && f[2]===still[0][2]));
assert.equal(a.frame.phase,'night');assert.equal(b.frame.phase,'night');
assert.equal(spare.s.frames.find(f=>f.k===3465).rgb,edge.s.frames.find(f=>f.k===3465).rgb);
const gap=((b.frame.k-a.frame.k)/hz).toFixed(2);
await pair('The Listener closes in','The Listener closing in after a three metre sprint in the Service corridor',[
  ['First view','The player has stopped running.',a],
  [gap+' s later','The Listener is almost within reach.',b]],
  'The player stays still and looks down.',
  'Two views '+gap+' seconds apart after the same three-metre sprint. The player stays still while the Listener stand-in approaches.');

const c=select(spare,3481),d=select(edge,3481);
assert.equal(d.frame.phase,'caught');assert.equal(d.frame.caught.k,.5);
assert.equal(c.frame.phase,'night');assert.equal(spare.drawn.distances.find(r=>r[0]===c.frame.k)[1],'search');
assert.equal(inside.rgb.get(d.frame.k).equals(d.input),true);
assert.equal(edge.check.age,rules.listener.memory);
assert.equal(spare.check.lastFoot+1,edge.check.lastFoot);
assert.equal(edge.check.at,spare.check.at);
await pair('Same sprint, different fate','The Listener searching and catching the player after the same three metre sprint',[
  ['It searches','Last run cue: '+spare.check.age.toFixed(2)+' s before contact.',c],
  ['It catches you','Last run cue: '+edge.check.age.toFixed(2)+' s before contact.',d]],
  'The second sprint starts just 1/'+hz+' of a second later.',
  'Both pictures show the same moment on the display clock. At first contact the last run cue was 2.75 seconds old in the first run and 2.50 seconds old in the second.');

const e=select(early,3405),f=select(early,3480);
assert.match(e.frame.overlay.prompt,/hide in here .*cupboard/);assert.equal(e.frame.overlay.hidden,0);
assert.equal(f.frame.overlay.hidden,.6);
assert.equal(e.frame.k,early.s.plan.actions[0][0]);
assert.equal(f.frame.phase,'night');
await pair('Into the cleaner’s cupboard','The cupboard prompt and the view back down the Service corridor while getting in',[
  ['At the door','The flashlight picks out the wood.',e],
  ['Getting in','The Listener comes into view on the left.',f]],
  'The view narrows as the player slips inside.',
  'The early visit, just before the hide command and during entry. Both pictures include the game’s own prompts and shading.');

const g=select(early,3526),h=select(late,3541);
assert.equal(g.frame.overlay.hidden,1);assert.equal(g.frame.overlay.prompt,'E: get out');
assert.equal(h.frame.phase,'caught');assert.equal(h.frame.caught.k,.5);
assert.equal(early.check.met,late.check.met);
assert.deepEqual([early.check.spot,late.check.spot,late.s.plan.actions[0][0]-e.frame.k],[-1,7,per]);
assert.equal(early.check.end[1],null);assert.equal(late.check.end[1],'hidden');
await pair('A quarter second too late','Hiding in the cupboard and getting caught inside after pressing a quarter second later',[
  ['Early press','At '+early.check.metres+' m, it misses the sound of entry.',g],
  ['Later press','At '+late.check.metres+' m, it hears the player get in.',h]],
  'Only the timing of the hide command changes.',
  'The player stays hidden on the first visit. Pressing 0.25 seconds later lets the Listener hear the cupboard and catch the player inside. Distances are hearing paths at entry, not screen distances.');
assert.equal(pictures.length,cfg.status.attachments[1]);
write(join(out,'record.json'),JSON.stringify({inputs,pictures,selections},null,2)+'\n',{flag:'wx'});
