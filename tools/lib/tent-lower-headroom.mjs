// R635. Recheck the same positive pitch as the rejected A control.
// node tools/lib/tent-lower-headroom.mjs PREFIX PACKAGE_LOG
// Compare the actual unmasked displays with the writing removed and
// restored on the same callback. A clipped panel alone is not failure.
import assert from 'node:assert/strict';
import {open,letters,file} from './tent-eyes.mjs';
import {receipts} from './tent-lower-pair.mjs';
import {unpack} from './van-xr-pixels.mjs';
import {network} from './tree-xr-valve-live.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,n=640;
const [prefix,log,...more]=process.argv.slice(2);eq(more,[]);
const builds=receipts(log),seen=[];
function boundary(data,plain,eye){
  let first=n,last=-1,count=0,end=0,strong=0;
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=3*((2*y+eye)*n+x);
    const d=[0,1,2].map(k=>data[i+k]-plain[i+k]);
    if(!d.some(v=>v!==0))continue;
    first=Math.min(first,y);last=Math.max(last,y);count++;
    if(y===n-1){end++;if(d[0]+d[1]+d[2]>90)strong++;}
  }
  assert(first<last&&count>0);
  return {first,last,count,end,strong};
}
for(const [i,b] of builds.entries()){
  const side=i?'trial':'stock',dir=prefix+'-'+side+'-glance';
  const {visit,v,observations}=open(dir,'glance',b.summary);
  const ahead=open(prefix+'-'+side+'-ahead','ahead',b.summary);
  eq(network(v,b),{requests:124,distinct:123});
  eq([v.beats.length,v.first.seed,v.final.phase,v.interruption.t,v.interruption.result.win],
    [2880,32,'title',719.75,true]);
  eq(hash(v.beats),hash(ahead.v.beats),'head pitch changed the night');
  const s=v.shots.find(t=>t.label==='step-40201'),r=v.log[s.index];
  const panel=v.shots.find(t=>t.label==='panel-40201');
  eq([r.t,r.phase,r.player.hidden,r.game.phase,r.edge.mode,r.edge.code,r.veil.dark,r.light,r.views],
    [670,'night','H12','hidden','out','H12',0,'right',2]);
  eq([r.torch.on,r.tabletState,r.lines,r.board.fits,r.board.small,r.board.wall],
    [false,false,['Left grip on the edge, drawn aside: get out'],true,1,'front']);
  assert(Math.abs(r.head.pitch-3)<1e-4&&Math.abs(r.head.yaw-90)<1e-4);
  eq([s.display.identical,s.frames.length,s.frames[0].mask,s.frames[0].frame,panel.index,panel.clock],
    [true,1,0,r.count,s.index,s.clock]);
  eq(panel.frames.map(f=>f.mask),[0,'panel',0]);
  for(const f of panel.frames){
    eq([f.head,f.hide,f.edge,f.words,f.draws.omit,f.draws.error],[r.head,r.hide,r.edge,r.lines,false,0]);
    assert(f.draws.canvas>0);
  }
  eq(s.frames[0].image,panel.frames[0].image);
  eq(s.frames[0].image.raw,panel.frames[2].image.raw);
  const get=name=>file(dir,name==='panel-40201.webp'?'step-40201.webp':name);
  const [screen]=await unpack(s,get,n),[base,plain,restore]=await unpack(panel,get,n);
  assert(screen.equals(base)&&base.equals(restore)&&!screen.equals(plain));
  const ink=await letters(s,r),eyes=ink.lenses.map((lens,e)=>{
    const {ink,fill,lines,inset,outlineCut,letterCut}=lens;
    eq(lines.length,2);assert(lines[0][3]<n);
    return {ink,fill,lines,inset,outlineCut,letterCut,...boundary(base,plain,e)};
  });
  const live=v.shots.filter(t=>!t.part),world=hash(v.beats);
  const row={side,visit,observations,world,controls:v.commands,program:v.program,canvas:ink.canvas,
    rgb:sha(screen),eyes,pitch:r.head.pitch,board:r.board,packets:v.log.length,stereo:live.length};
  console.log('Glance',JSON.stringify(row));seen.push({v,row,live});
}
const [a,b]=seen;
for(const k of ['world','controls','program','canvas','pitch','packets','stereo'])eq(a.row[k],b.row[k]);
eq(a.v.interruption,b.v.interruption);
let exterior=0;
for(const [i,s] of a.live.entries()){
  const t=b.live[i];eq([s.label,s.index,t.clock],[t.label,t.index,s.clock]);
  if(a.v.log[s.index].hide.i===11)continue;
  eq(s.frames[0].image,t.frames[0].image);exterior++;
}
assert(exterior>0);
for(const lens of a.row.eyes)assert(!lens.outlineCut&&!lens.letterCut&&lens.inset>0&&lens.last<639);
for(const lens of b.row.eyes){
  assert(!lens.letterCut&&!lens.outlineCut&&lens.inset>0);
  assert(lens.fill[3]<n&&lens.ink[3]<n&&lens.last<639);
  eq([lens.end,lens.strong],[0,0]);
}
assert(Math.abs(a.row.board.y-b.row.board.y-(.30+.025-.24554463615326727-.046039619278737676))<1e-10);
console.log('PASS R635: both lines and outlines inside both eyes.',exterior,'identical exterior samples.',
  hash(seen.map(x=>x.row)));
