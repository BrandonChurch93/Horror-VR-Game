// Status 328. Use only the saved controller captures and the game's own
// Settings canvas. The labels are outside the pictures and not part of play.
// node tools/lib/pa-tab-stills.mjs write|check GAME OLD_LEFT LEFT RIGHT OLD_TAB TAB TARGET
import assert from 'node:assert/strict';
import {readFileSync as read,writeFileSync as write,mkdirSync,existsSync,readdirSync,realpathSync,lstatSync} from 'node:fs';
import {resolve,join,dirname} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';

const [op,game,oldLeft,left,right,oldTab,tab,out,...extra]=process.argv.slice(2);
const sha=b=>createHash('sha256').update(b).digest('hex'),eq=assert.deepEqual;
const previous='c61be2803b33afff7da183d275ba736f3f374616';
const cfg=JSON.parse(read('config/showcase.json')),quality=cfg.status.jpgQuality,width=1280;
eq(extra,[]);assert(['write','check'].includes(op)&&/^[a-f0-9]{40}$/.test(game)&&game!==previous);
eq(dirname(resolve(out)),resolve('out/work'));
eq(realpathSync('out/work'),resolve('out/work'));
assert(existsSync('out/work/slot.lock/who.txt')||existsSync('out/work/reading418.lock/who.txt'));
sharp.cache(false);sharp.concurrency(1);
const inputs={},reports={},outputs=[];
for(const [key,dir] of Object.entries({oldLeft,left,right,oldTab,tab})){
 eq(realpathSync(dir),resolve(dir));
 const board=key.toLowerCase().endsWith('tab'),old=key.startsWith('old');
 const raw=read(join(dir,board?'report.json':'record.json.gz'));
 const a=JSON.parse(board?raw:gunzipSync(raw));
 eq([board?a.game:a.summary.game,a.errors,a.passed],[old?previous:game,[],true]);
 if(!board){
  eq([a.hand,a.mode,a.query.seed,a.entry.device],[key==='right'?'right':'left',old?'old':'fixed',54,'Meta Quest 3']);
  const miss=a.samples.find(s=>s.tag==='miss4').q,origin=a.samples[0].q;
  eq([miss.k,miss.worked,miss.grab,miss.held[0],Math.round((miss.grip[1]-origin.grip[1])*1000)],
     [2806,old?1:0,true,old,key==='right'?199:-199]);
  if(!old){
   const q=k=>a.samples.find(s=>s.tag===k).q;
   eq([q('edge').held[0],q('swing2').worked,q('pull2').worked,q('green').worked],[false,.5,1.5,2]);
   eq(a.actions.find(t=>t.tag==='pull2').mm,60);
   eq(a.frames.at(-1).state.fx.pa,false);
  }
 }else{
  eq([a.mode,a.screens.find(s=>s.tag==='changed').light,a.screens.find(s=>s.tag==='reload').light],[old?'old':'test','left','right']);
 }
 inputs[key]={dir,board,a};reports[key]=sha(raw);
}
eq(inputs.left.a.history.hand.filter(s=>s.tag==='miss4').map(s=>s.asked),
   inputs.oldLeft.a.history.hand.filter(s=>s.tag==='miss4').map(s=>s.asked));
const choices=[
 [1014,'Left glove below the PA handle before and after the grip fix in emulated VR',[
   ['left','edge','Left grip slips below the handle','199 mm below centre',true],
   ['oldLeft','miss4','Before: the door opens anyway','1 s of work counted',true],
   ['left','miss4','Now: the same sweep misses','No work counted',false]]],
 [1015,'Right glove opening the PA door and pulling the plug in emulated VR',[
   ['right','swing2','A fresh grip on the temporary door','Halfway open',false],
   ['right','pull2','Pulling the plug with the right glove','60 mm out',false],
   ['right','green','PA repaired','Green signal',false]]],
 [1016,'VR Settings on the playtest page before and after the fix and on reload',[
   ['oldTab','changed','Before: a false promise to save','Left flashlight',true],
   ['tab','changed','Now: the board warns about reloads','Left flashlight',false],
   ['tab','reload','After a real page reload','Right flashlight',false]]]
];
if(op==='write'){assert(!existsSync(out));mkdirSync(out);}
eq(realpathSync(out),resolve(out));
function put(name,b){
 const p=join(out,name);
 if(op==='write')write(p,b,{flag:'wx',flush:true});
 eq(lstatSync(p).nlink,1);eq(realpathSync(p),resolve(p));
 assert(b.equals(read(p)),name);outputs.push(name);console.log(name,b.length,sha(b));
}
const pictures=[];
for(const [n,title,rows] of choices){
 let height=0;const used=[],parts=[];
 for(const [key,tag,label,status,alarm] of rows){
   const {dir,board,a}=inputs[key],snap=(board?a.screens:a.frames).find(s=>s.tag===tag);
   const b=read(join(dir,tag+(board?'.png':'.jpg')));eq(sha(b),board?snap.board:snap.jpg);
   const image=sharp(b),m=await image.metadata();
   eq([m.width,m.height,m.format],board?[1024,577,'png']:[1280,640,'jpeg']);
   const raw=await image.removeAlpha().raw().toBuffer();eq(raw.length,m.width*m.height*3);
   const x=(width-m.width)/2,px=Buffer.alloc(width*m.height*3,10);
   for(let j=0;j<m.height;j++)raw.copy(px,(j*width+x)*3,j*m.width*3,(j+1)*m.width*3);
   parts.push(heading(label,status,alarm),px);
   used.push({key,tag,label,status,alarm,x,y:height+60,step:board?snap.step:snap.state.k,
     width:m.width,height:m.height,source:sha(b),pixels:sha(raw)});
   height+=m.height+60;
 }
 assert(height<=cfg.status.pictureMaxHeight&&width>=cfg.status.pictureWidth[0]&&width<=cfg.status.pictureWidth[1]);
 const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg',master=Buffer.concat(parts);
 const jpg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
 const pixels=await sharp(jpg).removeAlpha().raw().toBuffer();eq(pixels.length,master.length);
 const metric=used.map(row=>{
  const k=(row.y-60)*width*3,end=(row.y+row.height)*width*3;
  let amount=0;for(let j=k;j<end;j++)amount+=Math.abs(master[j]-pixels[j]);
  const mean=amount/(end-k);assert(mean<8);
  return {y:row.y-60,height:row.height+60,mean:+mean.toFixed(5),rgb:sha(pixels.subarray(k,end))};
 });
 pictures.push({n,name,width,height,used,metric,bytes:jpg.length,sha:sha(jpg),master:sha(master),rgb:sha(pixels)});
 put(name,jpg);
}
put('record.json',Buffer.from(JSON.stringify({game,tree:inputs.left.a.summary.tree,previous,reports,quality,pictures})+'\n'));
eq(readdirSync(out).sort(),outputs.sort());
