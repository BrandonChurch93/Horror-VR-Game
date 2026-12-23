// R633-634. Measure the *effect* of a single draw group, not a projection
// or a visual pass. All displayed views come from the normal live draw.
// node tools/lib/tent-eyes.mjs DIR stock|PIN turn|brief|lean|down|before|after [STEP ...]
import assert from 'node:assert/strict';
import {readFileSync as read,realpathSync} from 'node:fs';
import {resolve,join,basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {unpack} from './van-xr-pixels.mjs';
import {glyphs} from './trolley-ink-eyes.mjs';
import {stock,plan,looks,readVisit} from './tent-sight.mjs';
import {exits,pull} from './tent-pull.mjs';
import {raise} from './tent-glance.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual,n=640;
sharp.cache(false);sharp.concurrency(1);
export function inputs(key){
  if(key==='glance')return raise();
  if(exits.includes(key))return pull(key);
  if(key==='brief')return plan('turn',true);
  assert(looks.includes(key));return plan(key);
}
export function open(dir,key,pin=stock){return readVisit(dir,inputs(key),pin);}
function bounds(){return {pixels:0,box:null,strong:0,bright:0,ink:0};}
function tabulate(q,x,y,delta,over){
  q.pixels++;if(delta>90)q.bright++;if(Math.abs(delta)>90)q.strong++;
  if(over)q.ink++;
  if(!q.box)q.box=[x,y,x,y];
  else{
    if(x<q.box[0])q.box[0]=x;if(x>q.box[2])q.box[2]=x;
    if(y<q.box[1])q.box[1]=y;if(y>q.box[3])q.box[3]=y;
  }
}
// In each pair, the first frame has the object and the second omits
// it. "strong" is absolute difference of summed 8-bit RGB above 90,
// not summed absolute differences, not an acuity or comfort criterion.
function compare(layers,eye){
  const gone=(p,i)=>p[0][i]!==p[1][i]||p[0][i+1]!==p[1][i+1]||p[0][i+2]!==p[1][i+2];
  const entries=Object.entries(layers),stats=Object.fromEntries(entries.map(([k])=>[k,bounds()]));
  const coverage={maskedByInk:0,maskedByShell:0,inBoth:0,unmasked:0};
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=3*((y*2+eye)*n+x),ink=gone(layers.panel,i);
    const a=gone(layers.visible,i),b=gone(layers.clear,i),c=layers.bare&&gone(layers.bare,i);
    if(b&&!a)coverage.maskedByInk++;
    if(c&&!b)coverage.maskedByShell++;
    if(a&&c)coverage.inBoth++;
    if(a&&!b)coverage.unmasked++;
    for(const [k,pair] of entries)if(gone(pair,i)){
      const [u,v]=pair,delta=u[i]+u[i+1]+u[i+2]-v[i]-v[i+1]-v[i+2];
      tabulate(stats[k],x,y,delta,ink);
    }
  }
  return {...stats,coverage};
}
export function file(dir,name){
  eq(name,basename(name));const path=join(dir,name);
  eq(realpathSync(path),resolve(path));return read(path);
}
export function letters(s,r){
  // The in-cover panel is drawn at a scale of far / prompt.far.
  // Its world dimensions are reported by XR, but the recorded matrix
  // already contains that scale. Feed glyphs the unscaled plane once.
  const {size,pose}=s.ink,m=pose[0].matrix;
  eq(size,[.9,.225]);
  for(const [i,unit] of [r.board.wide,r.board.high].entries()){
    const scale=Math.hypot(...m.slice(i*4,i*4+3));
    assert(Math.abs(scale*size[i]-unit)<1e-10);
  }
  const local={...r,board:{...r.board,wide:size[0],high:size[1]}};
  return glyphs(s,local,['xr words prompt','xr hide','way edge inside','hand: left']);
}
export async function study(item,k){
  const {dir,v,p}=item,grip=p.grip;
  assert(p.study.includes(k));const get=name=>file(dir,name);
  const s=v.shots.find(q=>q.label==='step-'+k),r=v.log[s.index];
  eq([r.game.phase,r.player.hidden,r.veil.dark,r.edge.mode,r.edge.code,s.display.identical],
    ['hidden','H12',0,'out','H12',true]);
  eq([r.torch.on,r.views,r.gloves,r.tabletState,r.lines],
    [false,2,'gloves',false,['Left grip on the edge, drawn aside: get out']]);
  eq([r.board.fits,r.light,r.edge.need],[true,'right',.15]);
  const ink=await letters(s,r);
  const [live]=await unpack(s,get,n),layers={};
  const parts=grip?['visible','clear','edge','hand','panel']:['visible','clear','bare','panel'];
  const shots=v.shots.filter(t=>t.index===s.index&&t.part);
  eq(shots.map(t=>t.part),parts);
  for(const t of shots){
    const {part}=t;
    eq([t.label,t.step,t.clock,t.frames.map(f=>f.mask)],[part+'-'+k,k,r.clock,[0,part,0]]);
    for(const f of t.frames){
      eq([f.rig,f.head,f.torch,f.veil,f.catch,f.hide,f.edge,f.words],
        [r.rig,r.head,r.torch,r.veil,r.catch,r.hide,r.edge,r.lines]);
      eq([f.draws.omit,f.draws.error],[false,0]);assert(f.draws.canvas>0);
    }
    const [u,vv,back]=await unpack(t,get,n);
    assert(u.equals(back),'restoration '+part);
    eq(t.frames[0].image.raw,t.frames[2].image.raw);
    layers[part]=[u,vv];
  }
  assert(live.equals(layers.visible[0])&&live.equals(layers.panel[0]));
  assert(layers.clear[0].equals(layers.panel[1]));
  if(grip)for(const part of ['edge','hand'])assert(layers[part][0].equals(layers.clear[0]));
  const eyes=[0,1].map(e=>compare(layers,e));
  for(const [i,e] of eyes.entries()){
    assert(!ink.lenses[i].outlineCut&&!ink.lenses[i].letterCut,'truncated ink');
    assert(e.panel.pixels>0&&e.panel.strong>0);
  }
  const a=r.actors[2],fig=r.figures[2];
  eq([a.id,fig.name],['listener','listener']);
  return {k,eyes,ink,draws:shots.length*3+1,rgb:sha(live),head:r.head,shell:r.hide,
    actor:a,drawn:fig.at,grip:r.edge.held,handle:r.edge.handle,position:r.game.phase,
    raw:Object.fromEntries(Object.entries(layers).map(([id,ab])=>[id,ab.map(b=>sha(b))]))};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir,version,key,...steps]=process.argv.slice(2),pin=version==='stock'?stock:JSON.parse(read(version));
  const item=open(dir,key,pin),rows=[];
  for(const k of steps.length?steps.map(Number):item.p.study)rows.push(await study(item,k));
  assert(rows.length>0);for(const row of rows)console.log('Eye',JSON.stringify(row));
  console.log('Verified',key,item.visit,item.observations,hash(rows));
}
