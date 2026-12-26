// R726. Two views of the stop, the close comparison, the grip and
// the three endings. Captions outside the eyes; absolute exposure.
// node tools/lib/hem-stills.mjs write|read|delivered RUN PAGES
// Use the same environment as hem-check. "bare" is a stopped redraw
// with only the prompt removed, not an in-game option.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {heading} from './second-xr-stills.mjs';
import {sha,hash,hz} from './listener-walk.mjs';
import {space} from './van-xr-live.mjs';
import {current} from './hem-build.mjs';
import {pair} from './hem-run.mjs';
import {verify} from './hem-check.mjs';
const read=fs.readFileSync,eq=assert.deepStrictEqual;
const cfg=JSON.parse(read('config/showcase.json')).status;
const band=60,eye=640,rh=band+eye,width=2*eye,quality=cfg.jpgQuality;


// kind, route, last body step, ending age, buffer, caption, detail.
const at=(kind,left,buffer='live')=>[kind,'beam',38990,0,buffer,left,'649.75 s'];
export const spec=[
  [1551,'Statue at the stop with the original and lower grip instructions in emulated VR',[
    at('prev','Original   /   At the glass case'),
    at('trial','Trial   /   Lower grip instruction')]],
  [1552,'The Statue’s lower leg with the words shown removed and lowered in emulated VR at 2x',[
    at('prev','2x   /   Original'),
    at('prev','2x   /   Words removed for comparison','bare'),
    at('trial','2x   /   Lower placement')]],
  [1553,'First prompt left grip and view from inside the sarcophagus in the VR trial',[
    ['trial','beam',38970,0,'live','First prompt   /   Backing away','649.25 s'],
    ['trial','beam',39015,0,'live','Left glove   /   Taking the grip','650 s'],
    ['trial','beam',39121,0,'live','In the sarcophagus   /   Light off','652 s']]],
  [1554,'Listener and Statue catches and the flashlight escape to dawn in the VR trial',[
    ['trial','run',38461,42,'live','Sprint   /   Listener stand-in','0.70 s after contact'],
    ['trial','sneak',39046,50,'live','Sneak   /   Statue stand-in','0.83 s after contact'],
    ['trial','beam',43186,180,'live','Flashlight escape   /   All three repairs','6 AM']]]
];
function labels([,,items]){
  return items.map(([kind,mode,,,,left,right])=>({left,right,pixels:heading(left,right,kind==='prev'||mode!=='beam')}));
}
const area={x:166,y:164,side:320,scale:2};
function detail(input){
  const out=Buffer.alloc(input.length),{x,y,side,scale}=area;
  eq(side*scale,eye);assert(x+side<=eye&&y+side<=eye);
  for(let j=0;j<eye;j++)for(let i=0;i<width;i++){
    const origin=i<eye?0:eye;
    const u=origin+x+Math.floor((i-origin)/scale),v=y+Math.floor(j/scale);
    const a=3*(v*width+u),b=3*(j*width+i);
    out[b]=input[a];out[b+1]=input[a+1];out[b+2]=input[a+2];
  }
  return out;
}
export async function plates(op,dir,dest,loaded=null,metrics=null){
  assert(['write','read','delivered'].includes(op));
  if(op==='write'){
    eq(resolve(dest,'..'),resolve('out/work'));assert(!fs.existsSync(dest));
  }else eq(fs.realpathSync(dest),resolve(dest));
  const data=loaded??await pair(dir),{prev,trial}=data,analysis=metrics??await verify(data);
  const {game,tree,manifest}=current,{store}=trial,renderer=trial.result.beam.v.card;
  eq([trial.result.beam.v.summary,analysis.trial,analysis.code,hz,quality,analysis.control],
    [current,hash(store),current.trial,60,88,hash(prev.store)]);
  eq(prev.result.beam.v.card,renderer);assert(renderer.includes('SwiftShader'));
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]);
  assert(spec.length>=cfg.attachments[0]&&spec.length<=cfg.attachments[1]);
  const files=new Map(),pictures=[],seen=new Set();
  for(const item of spec){
    const [n,title,list]=item,headings=labels(item),height=rh*list.length,used=[],rows=[];
    assert(height<=cfg.pictureMaxHeight);
    const crop=n===1552?area:null;
    for(const [j,[kind,mode,k,age,buffer]] of list.entries()){
      const d=data[kind],key=[kind,mode,k,age,buffer,crop?.scale??1].join(':');
      assert(!seen.has(key));seen.add(key);
      const take=src=>src.result[mode].observations.filter(({s,r})=>s.step===k&&(s.age??0)===age&&r.night===1);
      const packet=take(d),base=take(prev);eq([packet.length,base.length,d.result[mode].v.card],[1,1,renderer]);
      const [{s,b,r}]=packet,old=base[0],projection=hash(s.draw.eyes),live=sha(b.live),captured=sha(b[buffer]);
      const f=s.frames.find(o=>o.mode===buffer);
      eq([s.draw.mode,s.frames[0].mode,r.i,r.game.steps,r.views,r.count,live,b.live.length,r.game.tablet],
        ['moving','live',s.index,k,2,s.frames[0].frame,s.frames[0].rgb,3*width*eye,false]);
      eq([r.veil.dark,captured,projection],[0,f.rgb,hash(old.s.draw.eyes)]);
      const {left,right,pixels}=headings[j],changed=mode==='beam'&&[38970,38990].includes(k);
      if(changed){
        const q=analysis.cases.find(v=>v.mode===mode).changed.find(v=>v.step===k);
        eq([live,projection,sha(b.bare),r.board.y-old.r.board.y<0],
          [kind==='prev'?q.old:q.now,q.lenses,q.bare,kind==='trial']);
        assert(old.b.bare.equals(b.bare));
        if(buffer!=='live')eq([buffer,kind,n,captured],['bare','prev',1552,q.bare]);
      }else{
        eq([s,kind,buffer],[old.s,'trial','live']);assert(old.b.live.equals(b.live));
      }
      const catchShot=mode!=='beam',beam=catchShot?r.caught.beam:r.game.torch;
      if(catchShot){
        eq([r.phase,r.game.phase,r.game.hidden,r.caught.black,r.caught.who,r.catch.steps,r.torch.on,beam],
          ['caught','entering',16,false,mode==='run'?'listener':'statue',age,true,true]);
        eq(right,(age/hz).toFixed(2)+' s after contact');
        assert(b.live.equals(b.held)&&b.held.equals(b.again));
      }else if(!age){
        const hidden=k===39121;
        eq([r.phase,r.game.phase,r.player.hidden,r.game.torch,r.t,r.caught],
          ['night',hidden?'hidden':'free',hidden?'H17':null,!hidden,parseFloat(right),null]);
        if(k===39015)eq([r.cur.code,r.cur.held,r.controls.left.buttons[1]],['H17',true,1]);
      }else eq([r.phase,r.result.win,r.result.jobsFixed,age],['dawn',true,3,180]);
      const pic=crop?detail(b[buffer]):b[buffer];
      rows.push(Buffer.concat([pixels,pic]));
      used.push({mode,k,age,kind,frame:r.count,visit:d.store.records[mode],live,projection,buffer,captured,
        imageFrame:f.frame,crop,shown:sha(pic),beam,veil:r.veil.dark,y:band+j*rh,left,right});
    }
    const name='Horror VR Game - '+n+' - '+title+' - '+width+'x'+height+'.jpg';
    const master=Buffer.concat(rows);eq(master.length,width*height*3);
    const jpg=await sharp(master,{raw:{width,height,channels:3}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(jpg).removeAlpha().raw().toBuffer();eq(rgb.length,master.length);
    const metric=rows.map((row,j)=>{
      const decoded=rgb.subarray(j*row.length,(j+1)*row.length);
      let err=0;for(let i=0;i<row.length;i++)err+=Math.abs(row[i]-decoded[i]);
      const mean=+(err/row.length).toFixed(5);assert(mean<8);
      return {y:j*rh,rgb:sha(decoded),mean};
    });
    pictures.push({n,name,width,height,used,bytes:jpg.length,sha:sha(jpg),rgb:sha(rgb),master:sha(master),metric});
    files.set(name,jpg);
  }
  eq(new Set(pictures.map(p=>p.sha)).size,spec.length);
  eq(files.size,pictures.length);
  const doc={game,tree,manifest,hz,renderer,store,control:prev.store.records,
    tests:hash(analysis),analysis,band,quality,pictures};
  files.set('record.json',Buffer.from(JSON.stringify(doc,null,2)+'\n'));
  if(op==='write'){
    space([...files.values()].reduce((total,b)=>total+b.length+4096,8192));fs.mkdirSync(dest);
    for(const [f,b] of files)fs.writeFileSync(join(dest,f),b,{flag:'wx',flush:true});
  }
  const shipped=op==='delivered';
  eq(fs.readdirSync(dest).sort(),shipped?['record.json']:[...files.keys()].sort());
  if(shipped){
    eq(fs.realpathSync('deliver'),resolve('deliver'));
    const expected=pictures.map(p=>p.name).sort();
    const got=fs.readdirSync('deliver').filter(f=>pictures.some(p=>f.startsWith('Horror VR Game - '+p.n+' - ')));
    eq(got.sort(),expected);
  }
  for(const [f,b] of files){
    const p=join(shipped&&f!=='record.json'?'deliver':dest,f);
    eq(fs.realpathSync(p),resolve(p));eq(fs.lstatSync(p).nlink,1);
    assert(read(p).equals(b),f);console.log('Verified',f,op,b.length,sha(b));
  }
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  sharp.cache(false);sharp.concurrency(1);
  const [op,dir,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='labels')spec.forEach(labels);else await plates(op,dir,dest);
}
