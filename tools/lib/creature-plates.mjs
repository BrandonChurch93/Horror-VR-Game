// QA 12. Whole approved images, diagnostic models and whole game pictures.
// node tools/lib/creature-plates.mjs GAME CATCH_STUDY REPORT.gz NEW_FOLDER [--verify]
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdirSync,readFileSync as read,writeFileSync as write,readdirSync} from 'node:fs';
import {dirname,resolve,join} from 'node:path';
import sharp from 'sharp';
import {cfg,hash,sha} from './catch-routes.mjs';
import {check,savedReport} from './creature-check.mjs';
import {studio} from './creature-camera.mjs';

const [game,archive,file,out,flag,...extra]=process.argv.slice(2);
const eq=assert.deepEqual,verify=flag==='--verify';
assert(game&&archive&&file&&out&&(!flag||verify)&&!extra.length);
eq(dirname(resolve(out)),resolve('out/work'));
const {report,groups}=check(game,archive);
const receipt=savedReport(file,report);
const {status,project}=cfg,W=1472,M=24,col=704,quality=status.jpgQuality;
eq([project.name,quality],['Horror VR Game',88]);
assert(W>=status.pictureWidth[0]&&W<=status.pictureWidth[1]);
sharp.cache(false);sharp.concurrency(1);
const ink='#10191d',band='#1c292e',paper='#f8f3e8',gold='#f7c07a',sea='#8bd9cf',soft='#c3cfd0';
const raw=(width,height)=>({width,height,channels:3});
const mag=(...cmd)=>execFileSync('magick',cmd,{env:{...process.env,MAGICK_THREAD_LIMIT:'1'},maxBuffer:3e6});
const fonts='/usr/share/fonts/truetype/dejavu/DejaVu';
const titles=['The Statue','The Lamplighter','The Listener'];
const rooms=['Sculpture court','Loading dock','Storage'];
const descriptions=[
  'Statue reference views and the hands hidden behind its head at the catch',
  'Lamplighter reference views and the fixed jaw behind its head',
  'Listener reference views and the ears hidden by its head',
  'Side views of the backward reach, the fixed jaw and the moving jaw'
];
const key=['Hands','Jaw','Ears'];
const summary=[
  'Both hands swing away from the player. The bronze head has no eye sockets or teeth.',
  'The jaw stays fixed as the head turns. There is no open throat or ring of teeth.',
  'The lower jaw moves, but there are no fangs, tongue or claws. The ears are flat blocks.'
];
const d=(x,s,size=24,color=paper,font='Sans-Bold')=>({x,s,size,color,font});
const right=(s,size=23,color=soft)=>d('right',s,size,color,'Sans');
const dims=new Map();
function label(h,bg,words){
  const cmd=['-size',W+'x'+h,'xc:'+bg];
  let edge=0;
  for(const {x,s,size,color,font} of words){
    const type=['-font',fonts+font+'.ttf','-pointsize',String(size)],id=font+size+s;
    if(!dims.has(id))dims.set(id,mag(...type,'label:'+s,'-format','%w %h','info:').toString().split(' ').map(Number));
    const [width,height]=dims.get(id),start=x==='right'?W-M-width:x;
    assert(start>=edge+9&&start+width<=W-16&&height<h,'label: '+s+' '+[start,edge,width,height,h]);
    cmd.push(...type,'-gravity','West','-fill',color,'-annotate','+'+start+'+0',s);
    edge=start+width;
  }
  return mag(...cmd,'-depth','8','rgb:-');
}
function present(name,buf){
  const p=join(out,name);
  if(verify)assert(read(p).equals(buf),'modified '+name);
  else write(p,buf,{flag:'wx',flush:true});
}

const result={evidence:hash(report),receipt,quality,pictures:[]};
if(!verify)mkdirSync(out);
function sheet(i){
  const layers=[],sources=[];
  let y=0;
  function add(buf,left,w,h,top=y){
    assert(buf.length===w*h*3&&Number.isInteger(left)&&left>=0&&left+w<=W&&top>=0);
    layers.push({input:buf,left,top,raw:raw(w,h)});
  }
  function line(height,bg,...words){add(label(height,bg,words),0,W,height);y+=height;}
  async function fit(input,w,h,source=null){
    let op=source?sharp(input,{raw:source}):sharp(input);
    return op.resize(w,h,{fit:'contain',background:band}).removeAlpha().toColourspace('srgb').raw().toBuffer();
  }
  async function reference(id,x,w,h){
    const data=read((id[0]==='C'?cfg.keys.catches:cfg.keys.creatures)+id+'.png');
    eq(sha(data),report.pin.pins[id]);
    const rgb=await fit(data,w,h);
    add(rgb,x,w,h);
    sources.push({id,x,y,w,h,original:sha(data),display:sha(rgb)});
  }
  function title(name,deck){
    y+=9;
    line(40,ink,d(M,'HORROR VR GAME    /    CREATURE CHECK',22,gold),
      right('MEASURED     /     Rough build                                     0'+(i+1)+'   /   04',22));
    line(77,ink,d(M,name,55,paper,'Serif'));
    line(45,ink,d(M,deck,26,soft,'Sans'));
    y+=12;
  }
  async function compare({studies,pages,result:res}){
    const first=studies[0].spec,last=studies.at(-1).spec,tw=first.width,th=first.height;
    const x=k=>M+(tw+(i===2?8:6))*k;
    eq(x(studies.length-1)+tw,W-M);
    title(titles[i],summary[i]);
    line(51,band,d(M,'Approved pictures',26,paper),right(first.id+' to '+last.id,24,gold));
    for(const [k,{spec}] of studies.entries())await reference(spec.id,x(k),tw,th);
    y+=th;
    line(44,ink,...studies.map(({spec},k)=>d(x(k)+4,spec.id.at(-1)+'   '+spec.what,21,soft)));
    line(51,band,d(M,'Current stand-in under plain light',25,paper),
      right('Same order, approximate angles. Model only.',23));
    for(const [k,{spec,rgb,data}] of studies.entries()){
      const shrunk=await fit(rgb,tw,th,raw(2*tw,2*th));
      eq(sha(rgb),data.pixels);
      add(shrunk,x(k),tw,th);
      sources.push({model:spec.id,pose:spec.pose,x:x(k),y,w:tw,h:th,original:data.pixels,display:sha(shrunk)});
    }
    y+=th+12;
    line(54,band,d(M,'Game    /    Approach',25),d(W-M-col,'Game    /    Catch',25),right(rooms[i],22));
    for(const [k,{row,rgb}] of pages.entries()){
      const {width,height,original,offset}=row;
      eq(sha(rgb),original);eq([width,height],[1280,720]);
      const image=await fit(rgb,col,396,raw(width,height)),left=k?W-M-col:M;
      add(image,left,col,396);
      sources.push({page:res.seed,offset,x:left,y,w:col,h:396,original,display:sha(image)});
    }
    y+=396;
    line(48,band,d(M,key[i]+'    /    Model detail, 4× crop',23),
      d(W-M-col,key[i]+'    /    Model, full frame',23));
    for(const [k,{row,marked}] of pages.entries()){
      const {width,height,extent,offset,area}=row;
      eq(sha(marked),row.marked);
      const [l,t,r,b]=extent;
      const box=k?{left:0,top:0,width,height}:
        {left:Math.round((l+r+1)/2)-160,top:Math.round((t+b+1)/2)-90,width:320,height:180};
      assert(box.left<=l&&box.top<=t&&box.left+box.width>r&&box.top+box.height>b);
      const image=await sharp(marked,{raw:raw(width,height)}).extract(box).resize(col,396).raw().toBuffer();
      const left=k?W-M-col:M;add(image,left,col,396);
      sources.push({marked:res.seed,offset,box,x:left,y,w:col,h:396,area,original:row.marked,display:sha(image)});
    }
    y+=396;
    line(49,ink,d(M,'Teal: exposed',23,'#5fe2cb'),d(274,'Amber: hidden by another part',23,'#fba944'),
      right('Model diagrams omit the room, lighting and interface.',21));
    const covered=pages[1].row.area;
    eq(covered.front,0);assert(covered.behind>0);
    eq(res.score.blockers,{head:covered.behind});
    for(const f of res.score.framing)eq([f.points,f.inside],[8,8]);
    if(i===1)eq([res.score.shots,res.score.mouth.projected,res.score.mouth.visible.length],[14,14,0]);
    if(i===2)assert(pages[1].row.stats.find(p=>p.name==='jaw').visible>0);
    line(45,ink,d(M,[
      'At this catch, both hands are inside the frame. The head covers them completely.',
      'The jaw is hidden in all 14 camera samples, including the approach and the catch.',
      'Both ears are inside this catch frame. The head covers them, but part of the jaw shows.'
    ][i],25,paper,'Sans'));
    y+=13;
  }
  async function details(){
    title('What moves at the catch?','Side views remove the camera turn and changes in size. Amber marks the hands or lower jaw.');
    const pairs=[['S22-A','S22-D'],['M47-A','C6'],['L7-C','L7-B']];
    for(const [j,g] of groups.entries()){
      const {a,poses,result:{score}}=g;
      const refW=j===2?320:268,w=j===2?378:430,h=j===2?270:358;
      const cols=[M,M+refW+8,M+2*refW+20,M+2*refW+28+w];
      eq(cols[3]+w,W-M);
      line(60,band,d(M,titles[j],29),right(j?'Head and jaw only. The face points right.':'Upper body in profile. The player is to the right.',23,soft));
      line(46,ink,d(cols[0],'Approved  '+pairs[j][0],21,gold),d(cols[1],'Approved  '+pairs[j][1],21,gold),
        d(cols[2],'Stand-in at rest',22),d(cols[3],'Stand-in at the catch',22));
      for(let k=0;k<2;k++)await reference(pairs[j][k],cols[k],refW,h);
      // BOTH panels use one metric window, one light, the same camera.
      const spec=j?{yaw:90,frame:'head',window:j===1?[0,-.03,.41]:[0,-.07,.65],
        only:['head','jaw'],accent:['jaw']}:{yaw:90,window:[-.26,1.93,2.95],accent:['hands 0','hands 1']};
      const proof=[];
      for(const [k,pose] of ['still','catch'].entries()){
        a.at(poses[pose]);
        const {rgb,mask,pixels}=studio(a,spec,2*w,2*h);
        const image=await fit(rgb,w,h,raw(2*w,2*h));
        const left=cols[k+2];add(image,left,w,h);
        proof.push(mask);
        sources.push({who:g.result.who,pose,x:left,y,w,h,spec,mask,original:pixels,display:sha(image)});
      }
      eq(proof[0]===proof[1],j===1);y+=h;
      if(!j){
        const back=(-score.reach.local[0]).toFixed(2);
        line(47,ink,d(M,'Both hand ends finish '+back+' m behind the shoulders at normal size. The reference shows a forward reach.',24));
        line(38,ink,d(M,'The far hand overlaps the near one in profile. The test follows both hands separately.',22,soft,'Sans'));
      }else if(j===1){
        const inside=(-1000*score.mouth.contact.clearance[0]).toFixed(1);
        line(47,ink,d(M,'One jaw position across '+score.mouth.samples+' samples. The upper front edge sits '+inside+' mm inside the head at its midpoint.',24));
        line(38,ink,d(M,'The small gap at the back is not a mouth. The game needs a hanging jaw at rest and a full scream at the catch.',22,soft,'Sans'));
      }else{
        const swing=(score.mouth.initial.tilt-score.mouth.contact.tilt).toFixed(1);
        line(47,ink,d(M,'The same test detects '+score.mouth.shapes+' jaw positions. Here the jaw swings down '+swing+'° from rest.',24));
        line(38,ink,d(M,'This checks movement, not the final look. The stand-in still has no mouth interior, fangs or tongue.',22,soft,'Sans'));
      }
      y+=20;
    }
  }
  async function finish(){
    if(i<3)await compare(groups[i]);else await details();
    const height=y,n=706+i;
    assert(height<=status.pictureMaxHeight);
    const name=cfg.export.statusPicture.replace('NN',n).replace('<what it shows>',descriptions[i])
      .replace('<width>',W).replace('<height>',height);
    const image=await sharp({create:{...raw(W,height),background:ink}}).composite(layers).removeAlpha().raw().toBuffer();
    const jpg=await sharp(image,{raw:raw(W,height)}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const {data,info}=await sharp(jpg).raw().toBuffer({resolveWithObject:true});
    eq([info.width,info.height,info.channels],[W,height,3]);
    const record={n,name,width:W,height,bytes:jpg.length,before:sha(image),sha:sha(jpg),rgb:sha(data),sources};
    present(name,jpg);result.pictures.push(record);
    console.log(n,W,height,jpg.length,record.sha,record.rgb);
  }
  return finish;
}
for(let i=0;i<4;i++)await sheet(i)();
assert(result.pictures.length>=status.attachments[0]&&result.pictures.length<=status.attachments[1]);
const b=Buffer.from(JSON.stringify(result,null,2)+'\n');present('record.json',b);
eq(readdirSync(out).sort(),[...result.pictures.map(p=>p.name),'record.json'].sort());
console.log('QA 12 plates',sha(b));
