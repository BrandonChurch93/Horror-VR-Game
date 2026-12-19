// Full-size, matched moments from the compiled game, without scaling, relighting or
// overwriting any game pixel. Left and right are the two eyes, not trials.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readFileSync as read,writeFileSync as write,mkdirSync,existsSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {sha,digest} from './locker-night.mjs';
import {eye} from './throw-screen.mjs';
import {releaseLab,pair} from './throw-contact.mjs';
import {inspectVisit} from './throw-sight.mjs';
import {world} from './throw-skin.mjs';
import {packed,solidGame} from './comfort-release.mjs';

const [w,out,mode,...compare]=process.argv.slice(2);
const eq=assert.deepEqual,parse=file=>JSON.parse(read(file));
assert(w&&out&&['--make','--read'].includes(mode));
eq(new Set(compare).size,compare.length);assert(compare.every(id=>['office','staff'].includes(id)));
eq(existsSync(out),mode==='--read');
const config=parse('config/showcase.json'),status=config.status,W=eye*2;
eq([eye,status.jpgQuality],[640,88]);
const pages={},book={version:1,quality:status.jpgQuality,parents:{},pictures:[]};
for(const phase of ['old','new']){
  const old=phase==='old',ids=old?['staff','office']:compare;
  if(!ids.length)continue;
  const file=join(w,'contact331-'+phase+'.json'),root=join(w,'visit331-'+phase);
  const lab=await releaseLab(join(w,old?'trial330':'trial331'));
  try{
    eq(lab.identity.game===packed.game,old);
    const trials=parse(file);eq(trials.identity,lab.identity);
    eq(sha(read(file)),old?'f2fb2b510e5ac35d39afe1efb44fd913e63b8599dfc4fd6adee1895b8ace67f3':
      '62d774f92f913cdb471317a85111d2949b726bb26bdee5762befa85eae10100b');
    for(const id of ids){
      const key=id+'-'+phase,report=join(w,id+'331-'+phase+'.json');
      const p=pages[key]=await inspectVisit(lab,file,root,id);
      const {result:r,sight}=p.verified;
      eq(JSON.parse(JSON.stringify(p.verified)),parse(report));
      book.parents[key]={game:lab.identity.game,report:sha(read(report)),tape:r.receipt,surfaces:sha(read(file))};
      const office=id==='office',row=p.row=trials.rows.find(t=>t.id===r.code+'-left-wall');
      eq([r.code,r.method,r.kind,r.mark,r.breaks,r.hz,p.s.events.length],
        [office?'N31':'N10','left','wall',office?309:1128,true,60,1]);
      eq([p.s.events[0].step,sight.at(-1).step],[r.due,r.floor]);
      assert(p.s.trace.find(t=>t.label==='held').prompt.includes('mugs'));
      if(old){
        eq(row.skin.stages,['travel','fall','pieces']);
        eq([row.skin.witnesses[0].step,row.stop,r.floor],[office?320:1146,office?325:1147,office?347:1166]);
      }else{
        const control=pages[id+'-old'];
        eq([row.gap,row.start],[control.row.gap,control.row.start]);
        eq(lab.identity.game,solidGame.game);
        // A failed comparison is still evidence. The two break frames
        // are events, not the same instant. Do not retime the head tilt.
        if(office){
          eq([row.skin.stages,row.skin.hits,row.stop,row.floor,row.due],[['pieces'],3,317,343,346]);
          const sweep=join(w,'sweep326.json'),probes=[];
          eq(sha(read(sweep)),trials.fixed);
          const run=pair(lab,p.s.test,await world(lab,parse(sweep)),{
            mode:'--rest',actual:true,add:v=>probes.push(v.actual)
          });
          eq(digest(run.a),row.active);eq(digest(run.skin),digest(row.skin));eq(probes.length,1);
          const [test]=probes;
          eq(test.at,row.last.map(Math.fround));
          const cm=test.excess.map(d=>Math.round(d*100));
          eq(cm.length,9);eq(cm.filter(v=>v===30).length,7);
          eq(test.landed.filter(v=>v.mesh==='floor').length,7);
          book.parents[key].support=test;
        }else eq(row.skin.hits,0);
        const frame=(v,tag)=>v.s.views.find(f=>f.label===tag);
        for(const label of ['ready','held','release','edge','blocked',...(office?[]:['floor'])]){
          const a=frame(control,label),b=frame(p,label);
          eq([a.step,a.head,a.rig],[b.step,b.head,b.rig]);
          if(['ready','held','release'].includes(label))eq(a.rgb,b.rgb);
        }
      }
    }
  }finally{await lab.close();}
}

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
    assert(x>=0&&x+width<=W&&top>=0&&top+height<=eye);
    const buf=Buffer.alloc(width*height*3);
    for(let j=0;j<height;j++){
      const offset=3*((top+j)*W+x);
      eq(b.copy(buf,j*width*3,offset,offset+3*width),3*width);
    }
    regions.push({key,tag,step:f.step,rgb:f.rgb,webp:f.stored,crop:[x,top,width,height],
      place:[left,y],scale:1,placed:sha(buf)});
    layer(buf,width,height,left);
  }
  function sample(key,tag,top,title,tone=mint){
    const f=pages[key].s.views.find(q=>q.label===tag);
    assert(f&&!regions.some(v=>v.key===key&&v.tag===tag));
    row(title,'Step '+f.step,tone);
    area(key,tag,0,top,W,400,0);y+=400;
  }
  async function finish(subject,description){
    const n=739+files.size,[min,max]=status.pictureWidth;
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
  return {header,sample,note,finish};
}

const take=(key,tag)=>pages[key].s.trace.find(v=>v.label===tag);
for(const id of ['staff','office']){
  const office=id==='office',k=id+'-old',next=id+'-new',p=sheet();
  const title=office?'Security office':'Staff room',n=pages[k].row;
  assert(take(k,'edge').air&&take(k,'floor').pieces);
  const tops=office?[150,108,80]:[146,105,85];
  p.header(title,'Left hand   /   Emulated VR');
  if(pages[next]){
    const r=pages[next].row;
    assert(take(next,'edge').air&&take(next,'floor').pieces);
    assert(r.shift>0&&r.shift<2);
    p.sample(k,'edge',tops[1],office?'Current   /   The jar disappears':'Current   /   In flight',muted);
    p.sample(next,'edge',tops[1],office?'Trial   /   The jar stays in view':'Trial   /   In flight');
    p.sample(k,'floor',tops[2],'Current   /   The jar breaks',muted);
    p.sample(next,'floor',tops[2],office?'Trial   /   It breaks above the floor':'Trial   /   The jar breaks',gold);
    if(office){
      eq([n.floor-r.floor,Math.round((r.last[1]-n.last[1])*100)],[4,30]);
      p.note('Trial rejected: 7 of 9 pieces can still fall 30 cm.');
      await p.finish('Office locker throw and floating pieces in the rejected trial',
        'Both emulated eyes at step 324, then each break at its actual step. In the trial the jar breaks four steps earlier, leaving seven pieces unsupported.');
    }else{
      const cm=Math.round(r.shift*100);
      p.note('Same throw and camera. The jar lands '+cm+' cm closer to the glove in the trial.');
      await p.finish(title+' jar before and during the collision test in both emulated eyes',
        'Original and trial at the same two steps, first in the air, then after the break. The trial moved the landing '+cm+' cm toward the guard without changing the release.');
    }
  }else{
    const name=office?'shelf':'table';
    p.sample(k,office?'early':'held',office?140:208,office?'The jar heads for the lockers':'The jar stands in for the mugs',muted);
    p.sample(k,office?'blocked':'release',office?tops[1]:tops[0],office?'Forward motion stops':'The glove opens');
    p.sample(k,office?'before':'edge',office?tops[2]:tops[1],office?'One step before the break':'The jar reaches the metal panel',gold);
    p.sample(k,'floor',tops[2],'The game registers a break',gold);
    p.note(office?'The jar was already through the locker when it stopped moving forward.':
      'The centre cleared the panel, but the side of the jar clipped it.');
    await p.finish(title+' jar in flight and at the break in both emulated eyes',
      'Left-hand throw from the '+name+' in the unmodified game, at normal brightness. The jar stands in for mugs. '+
        (office?'The jar disappears before impact.':'The centre test missed the edge of the jar touching the metal.'));
  }
}
const rec=Buffer.from(JSON.stringify(book,null,2)+'\n');
eq(files.size,2);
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
