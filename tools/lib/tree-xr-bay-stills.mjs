// R567. Untouched stereo rows and a SEPARATE, explicitly marked test map.
// node tools/lib/tree-xr-bay-stills.mjs PRESS CENTER FIXED write|read OUT
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {basename,dirname,join,resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash,sha} from './listener-walk.mjs';
import {measure,retained,controls} from './tree-xr-bay-check.mjs';
import {cue} from './tree-xr-cue-live.mjs';
import {heading} from './second-xr-stills.mjs';
import {hz} from './listener-walk.mjs';

const eq=assert.deepEqual,n=640,band=60,width=2*n,channels=3,height=(n+band)*3;
const cfg=JSON.parse(fs.readFileSync('config/showcase.json')).status,quality=cfg.jpgQuality;
const offset=(e,x,y)=>3*((2*y+e)*n+x),Y=(a,k)=>.2126*a[k]+.7152*a[k+1]+.0722*a[k+2];
const paint={skin:[62,166,180],behind:[185,92,104],cell:[255,205,93]};
const digest='6afbbfc068426f0e433cc0d1177b38e9102b64e382915291e2c9a996fc29bbfe';
const sets=[
  [1054,'Statue stand-in on the Lobby approach and an enlarged contrast map in emulated VR',
    ['press approach','On the way to the office','Flashlight off',true],
    ['press approach','Test map 2x: amber cells','8 left  /  7 right',false,[112,144,2]],
    ['center beam-on','Seven steps later','Flashlight on',false]],
  [1055,'Two flashlight angles and the Statue behind the office doorway in emulated VR',
    ['fixed last-safe','Wrist held to the side','626.75 s',true],
    ['fixed last-safe','Test map: blue in view, red blocked','Same pose',false,[0,0,1]],
    ['center last-safe','Wrist turning back','626.75 s',false]],
  [1056,'The Statue lunge and both eyes during the flashlight flicker in emulated VR',
    ['fixed lunge','The Statue lunges','0.10 s into catch',false],
    ['fixed impact','The light flickers off','0.30 s into catch',true],
    ['fixed impact','Test map: amber cells','0 left  /  25 right',false,[0,0,1]]]
];

// Independently reconstruct the aligned 4 x 4 cells from the original
// unscaled pair. Display every changed square, not just the part in
// the ray mask. Do not draw on the game images or brighten their RGB.
export function diagram(a,b,states,view,region){
  const [x0,y0,zoom]=region,out=Buffer.alloc(a.length);
  assert([1,2].includes(zoom)&&Math.min(x0,y0)>=0&&Math.max(x0,y0)+n/zoom<=n);
  const colors=Object.values(paint),details=[];
  for(let e=0;e<2;e++){
    const mark=Buffer.alloc(n*n),state=states[e];
    let count=0,bright=0;
    for(let y=0;y<n;y+=4)for(let x=0;x<n;x+=4){
      let A=0,B=0;
      for(let i=0;i<4;i++)for(let j=0;j<4;j++){
        const k=offset(e,x+j,y+i);A+=Y(a,k);B+=Y(b,k);
      }
      if(Math.abs(A-B)<=16*12)continue;
      assert(x>=x0&&x+4<=x0+n/zoom&&y>=y0&&y+4<=y0+n/zoom);
      count++;bright+=+(A>B);
      for(let i=0;i<4;i++)mark.fill(1,(y+i)*n+x,(y+i)*n+x+4);
    }
    eq([count,bright],[view[e].grid.changed,view[e].grid.bright]);
    const tally=[0,0,0,0];
    for(let j=0;j<n*n;j++){
      const x=j%n,y=Math.floor(j/n),d=offset(e,x,y);
      const u=x0+Math.floor(x/zoom),v=y0+Math.floor(y/zoom),s=v*n+u;
      const kind=mark[s]?3:state[s];assert(state[s]<=2);
      const l=Math.min(90,Math.round(12+1.45*Y(b,offset(e,u,v))));
      out.set(kind?colors[kind-1]:[l,l+6,l+10],d);tally[kind]++;
    }
    eq(tally[3],16*count*zoom*zoom);
    eq(sha(state),view[e].masks.state);
    details.push({count,bright,tally,mask:sha(state),grid:sha(mark)});
  }
  return {out,details};
}
export function compose({tag,a,b,view,row,eyeModels},spec){
  const [name,left,right,alarm,region]=spec;
  eq(name,tag);
  const masks=eyeModels.map(({g})=>g.state);
  const diag=region?diagram(a,b,masks,view,region):null,visible=diag?.out??a;
  const block=Buffer.concat([heading(left,right,alarm),visible]);
  eq(block.length,width*(n+band)*3);
  return {block,source:{spec,step:row.game.steps,t:row.t,catchStep:row.catch?.steps??null,
    torch:row.torch.on,rgb:sha(a),empty:sha(b),displayed:sha(visible),master:sha(block),details:diag?.details??null}};
}
export async function photos(dirs,op,folder){
  assert(['write','read'].includes(op));eq(dirs.length,3);eq(hz,60);
  const dest=resolve(folder);eq(dirname(dest),resolve('out/work'));eq(fs.realpathSync(dirname(dest)),dirname(dest));
  if(op==='read')eq(fs.realpathSync(dest),dest);else assert(!fs.existsSync(dest));
  const records=new Map(),used=new Set(),plates=[],buffers=new Map();
  sharp.cache(false);sharp.concurrency(1);
  const rows=await measure(dirs,visit=>{
    const {tag}=visit;
    for(const [, ,...specs] of sets)for(const spec of specs){
      if(spec[0]!==tag)continue;
      assert(!records.has(spec));records.set(spec,compose(visit,spec));
    }
  });
  const checks=retained(rows),bad=controls(rows);eq(hash(rows),digest);
  console.log('Verified',hash(rows),JSON.stringify(checks),'rejected',bad.length);
  eq(records.size,9);
  assert(width>=cfg.pictureWidth[0]&&width<=cfg.pictureWidth[1]&&height<=cfg.pictureMaxHeight);
  function add(name,b){
    eq(name,basename(name));assert(!buffers.has(name));buffers.set(name,b);
    if(op==='read')assert(fs.readFileSync(join(dest,name)).equals(b),name);
  }
  for(const [num,title,...specs] of sets){
    const name='Horror VR Game - '+num+' - '+title+' - '+width+'x'+height+'.jpg';
    const blocks=specs.map(s=>records.get(s)),master=Buffer.concat(blocks.map(q=>q.block));
    const items=blocks.map(q=>q.source);
    for(const q of items){
      if(q.details)continue;
      eq(q.rgb,q.displayed);assert(!used.has(q.rgb));used.add(q.rgb);
    }
    const b=await sharp(master,{raw:{width,height,channels}}).jpeg({quality,chromaSubsampling:'4:4:4'}).toBuffer();
    const rgb=await sharp(b).removeAlpha().raw().toBuffer();
    eq(rgb.length,master.length);
    const metric=blocks.map(({block},i)=>{
      const shown=rgb.subarray(i*block.length,(i+1)*block.length);
      let sum=0;for(let k=0;k<shown.length;k++)sum+=Math.abs(shown[k]-block[k]);
      const mean=+(sum/shown.length).toFixed(5);assert(mean<8);
      return {y:i*(n+band),height:n+band,rgb:sha(shown),mean};
    });
    add(name,b);plates.push({n:num,name,width,height,items,master:sha(master),sha:sha(b),bytes:b.length,rgb:sha(rgb),metric});
    console.log(num,name,sha(b),b.length);
  }
  eq(used.size,6);
  const visits=dirs.map(d=>sha(fs.readFileSync(join(d,'visit.json.gz'))));
  const serial=Buffer.from(JSON.stringify({...cue,visits,quality,band,paint,digest,checks,bad,pictures:plates},null,2)+'\n');
  add('record.json',serial);console.log('record.json',op,sha(serial));
  if(op==='write'){
    const s=fs.statfsSync('.');
    assert(s.bavail*s.bsize>2101248*1024+[...buffers.values()].reduce((n,b)=>n+b.length+4096,4096));
    fs.mkdirSync(dest);
    for(const [name,b] of buffers)fs.writeFileSync(join(dest,name),b,{flag:'wx',flush:true});
  }
  eq(fs.readdirSync(dest).sort(),[...buffers.keys()].sort());
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [p,c,f,op,dest,...rest]=process.argv.slice(2);eq(rest,[]);
  await photos([p,c,f],op,dest);
}
