// R492 reading aid. Pair a closed and open grip, then compare a sampled
// airborne step with first contact. No recapture, invented positions or new exposure.
// node tools/lib/release-pairs.mjs DOCK DROPS AUDIT write|read DIRECTORY
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {join,basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {sha} from './locker-night.mjs';
import {heading} from './second-xr-stills.mjs';
import {separate} from './dock-throw-pixels.mjs';
import {items} from './floor-contact.mjs';
import {visit} from './night-xr-tape.mjs';
import {eye} from './dock-throw-route.mjs';

const eq=assert.deepEqual,read=fs.readFileSync;
const width=4*eye,half=width/2,band=60,height=3*(half+band);
const frames=[
  {code:'N3',who:'Jar',pair:12,air:40,crop:[90,82]},
  {code:'N7',who:'Paint tins',pair:3,air:23,crop:[93,106]},
  {code:'N12',who:'Spray bottles',pair:12,air:23,crop:[90,106]}
];
const names=[
  'Holding and releasing three objects at matching hand positions in emulated VR',
  'Jar and two drops just above the floor and at first contact in emulated VR'
];
const raw=(width,height)=>({raw:{width,height,channels:3}});
export async function readbacks(dock,drops,audit){
  const out=[],taken=new Set(),cfg=JSON.parse(read('config/showcase.json')),config=cfg.status;
  eq([eye,width,height],[320,1280,2100]);
  assert(width>=config.pictureWidth[0]&&width<=config.pictureWidth[1]&&height<=config.pictureMaxHeight);
  const a=JSON.parse(read(audit)),sources={};
  assert(names.length>=config.attachments[0]&&names.length<=config.attachments[1]);
  const single=(rows,fn)=>{const got=rows.filter(fn);eq(got.length,1);return got[0];};
  for(const [n,title] of names.entries()){
    const used=[],pieces=[];
    for(const {code,who,pair,air,crop} of frames){
      const {mode,hold,before,i,flight}=items[code],selection=n?[[mode,air],[mode,flight]]:[[hold,pair],[mode,pair]];
      const [x,y,m]=n?[...crop,4]:[0,0,2],size=half/m;
      const panel=Buffer.alloc(3*width*half),rows=[],cells=[];
      for(const [side,[source,offset]] of selection.entries()){
        const dir=join(code==='N3'?dock:drops,source),label='at-'+offset;
        const {record,observed}=a.visits[source];
        eq([sha(read(join(dir,'visit.json.gz'))),sha(read(join(dir,'observations.json.gz')))],[record,observed]);
        sources[source]={record,observed};
        const run=visit(dir),r=single(run.rows,k=>k.label===label);
        const f=single(a.visits[source].pixels.photos,k=>k.label===label);
        const frame=single(run.views,k=>k.label===label);
        eq([run.mode,r.item.code,r.item.i,r.game.steps,r.head,r.rig],
          [source,code,i,before+offset,frame.head,frame.rig]);
        eq([f.step,frame.step,f.t],[r.game.steps,r.game.steps,r.t]);
        eq(r,run.rows[frame.row]);eq(frame.gl,f.gl);
        if(source===hold){
          eq([r.game.holding,r.item.air,r.item.drawn,r.wish.grab],[i,false,'in the hand',true]);
        }else{
          eq([r.game.holding,r.item.air,r.wish.grab],[-1,offset<flight,false]);
          if(offset===flight){
            eq([r.item.y,r.item.drawn],[0,code==='N3'?'broken':'where it landed']);
            const prev=single(run.rows,k=>k.game.steps===r.game.steps-1);
            assert(prev.item.air===true&&prev.item.y>0);
          }else assert(r.item.y>0&&r.item.air===true);
        }
        const webp=read(join(dir,label+'.webp'));
        eq([sha(webp),frame.image.webp,f.black],[f.webp,f.webp,false]);
        const rgb=await sharp(webp,{limitInputPixels:2*eye*eye,failOn:'warning'}).removeAlpha().raw().toBuffer();
        eq(sha(rgb),f.rgb);eq(separate(rgb,frame),f.eyes);
        assert(!taken.has(f.eyes[0]));taken.add(f.eyes[0]);
        const tile=await sharp(rgb,raw(eye*2,eye)).extract({left:x,top:y,width:size,height:size})
          .resize(half,half,{kernel:'nearest'}).raw().toBuffer();
        eq(tile.length,3*half*half);
        for(let line=0;line<half;line++)tile.copy(panel,3*(width*line+half*side),3*half*line,3*half*(line+1));
        rows.push(r);cells.push({source,label,step:f.step,up:r.item.y,air:r.item.air,holding:r.game.holding,
          frame:f.webp,left:f.eyes[0],right:f.eyes[1],shown:'left',crop:[x,y,size,size,m],tile:sha(tile)});
      }
      const [l,r]=rows;
      for(const field of ['head','rig','room','left','light','tier','views','inRig'])eq(l[field],r[field],code+' '+field);
      if(!n)eq(l.game.steps,r.game.steps);
      const gap=r.game.steps-l.game.steps;
      const left=n?who+'   /   '+(l.item.y*100).toFixed(1)+' cm up':who+'   /   Grip closed';
      const right=n?'On the floor   /   '+gap+' step'+(gap===1?'':'s')+' later':'Released   /   '+r.item.y.toFixed(2)+' m up';
      pieces.push(heading(left,right,false),panel);
      used.push({code,left,right,y:band+used.length*(half+band),height:half,cells,panel:sha(panel)});
    }
    const pixels=Buffer.concat(pieces);eq(pixels.length,3*width*height);
    const b=await sharp(pixels,raw(width,height)).jpeg({quality:config.jpgQuality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(b).removeAlpha().raw().toBuffer();
    const id=908+n,name=cfg.export.statusPicture.replace('NN',id).replace('<what it shows>',title)
      .replace('<width>',width).replace('<height>',height);
    eq(name,basename(name));
    out.push({b,record:{n:id,name,width,height,used,sha:sha(b),bytes:b.length,rgb:sha(rgb)}});
  }
  eq(taken.size,12);
  eq(Object.keys(sources).length,6);
  return {out,record:{game:a.game.game,audit:sha(read(audit)),sources,quality:config.jpgQuality,band,pictures:out.map(p=>p.record)}};
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const [dock,drops,audit,op,base,...rest]=process.argv.slice(2);
  eq(rest,[]);assert(['write','read'].includes(op));
  const {out,record}=await readbacks(dock,drops,audit);
  if(op==='write'){
    const s=fs.statfsSync('.');assert(s.bavail*s.bsize>2101248*1024+2e6+out.reduce((t,p)=>t+p.b.length,0));
    fs.mkdirSync(base);
  }
  const confirm=(name,b)=>{
    const p=join(base,name);if(op==='write')fs.writeFileSync(p,b,{flag:'wx',flush:true});
    assert(read(p).equals(b));console.log(name,b.length,sha(b));
  };
  for(const {record:r,b} of out)confirm(r.name,b);
  confirm('record.json',Buffer.from(JSON.stringify(record,null,2)+'\n'));
  eq(fs.readdirSync(base).sort(),[...out.map(p=>p.record.name),'record.json'].sort());
}
