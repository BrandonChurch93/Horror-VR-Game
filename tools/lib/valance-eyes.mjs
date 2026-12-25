// R697. A pad crossing the eye boundary is not proof of lost text.
// Use the prompt canvas for the geometric test, and separate stopped
// redraws behind it for the hands, grip, hunters and LCD.
// node tools/lib/valance-eyes.mjs before|after [recording]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {readInk,crop} from './valve-glance-pixels.mjs';
import {geometry,mask} from './sill-pixels.mjs';
import {difference} from './awning-eyes.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {inspect as original,repairLine} from './recess-eyes.mjs';
import {entry,affected} from './valance-check.mjs';
import {schedule,order,targets,panel} from './valance-live.mjs';
import {open,pair,build,folder} from './valance-run.mjs';

const eq=assert.deepStrictEqual,n=640,eyes=[0,1],round=x=>+x.toFixed(5);
const diff=(a,b,j)=>a[j]!==b[j]||a[j+1]!==b[j+1]||a[j+2]!==b[j+2];
const fill=(a,j)=>a[j+1]>=64&&a[j+1]>a[j];
const tail=['Left grip on the edge, drawn aside:','hide in here (Curtained drawings','alcove)'];

// Use all four combinations of the exit handle and row present/omitted.
// A lost sample requires the text to affect the pixel with the handle
// omitted but not with the handle there. Do not count grey background,
// a projected box, or samples on the other three lines as lettering.
export function obstruction(o,e){
  const {s,b,r}=o;
  eq([s.step,r.game.phase,r.edge.code,r.player.hidden,s.draw.strip],
    [panel,'hidden','H19','H19',['4:35 AM    Camera 1 of 9: Lobby','Nothing broken right now.']]);
  eq(s.innerWorld.slice(12,15).map(round),r.inner.map(round));
  const prior=repairLine(o,e),grip=difference(b.live,b.noInner,e);
  const strip=plane(s.draw.eyes[e],s.draw.faces.strip,n);
  eq([strip.worst<=1,prior.overlap,prior.tilesWhole],[true,0,true]);
  const [l,t,right,foot]=strip.box,expected=[327,305][e];
  let pixels=0,covered=0,fringe=0,partialPrint=0,printed=0,revealed=0,light=0,hiddenLight=0;
  const lost=[],bright=[],visible=[],edges=[];
  for(let y=Math.floor(t);y<Math.ceil(foot);y++)for(let x=Math.floor(l);x<Math.ceil(right);x++){
    const uv=strip.inside(x,y);if(!uv||Math.floor(uv[1]*4)!==1)continue;
    pixels++;
    const j=3*(n*(2*y+e)+x),bar=diff(b.live,b.noInner,j);
    const text=diff(b.live,b.noRow,j),free=diff(b.noInner,b.noInnerRow,j);
    const u=round(uv[0]*1024);
    // A changed RGB value along the antialiased edge need not
    // erase the row. Require solid grip grey for a fully lost sample.
    const solid=bar&&b.live.readUIntBE(j,3)===0x8a8f96;
    eq(bar,diff(b.noRow,b.noInnerRow,j));
    if(solid){
      covered++;edges.push(u);
      assert(!text&&!diff(b.live,b.noTablet,j));
    }else{
      eq(text,free);assert(diff(b.live,b.noTablet,j));
      if(bar){fringe++;partialPrint+=+text;}
    }
    if(text){printed++;visible.push(u);}
    if(free){
      revealed++;
      const lit=fill(b.noInner,j);light+=+lit;
      if(!text){
        assert(solid);lost.push(u);
        if(lit){hiddenLight++;bright.push(u);}
      }
    }
  }
  eq([pixels,prior.grip.matched,pixels-prior.changed,covered,printed+lost.length],
    [prior.samples,expected,expected,expected,revealed]);
  eq([fringe,partialPrint,printed,revealed,lost.length],
    [[15,6,556,769,213],[41,18,596,799,203]][e]);
  assert(printed>0&&light>0&&grip.pixels>=covered+fringe);
  const extent=a=>a.length?[Math.min(...a),Math.max(...a)]:null;
  return {pixels,covered,fringe,partialPrint,grip,printed,revealed,lost:lost.length,light,hiddenLight,
    barX:extent(edges),visibleX:extent(visible),lostX:extent(lost),brightX:extent(bright)};
}

export async function letters(o){
  const {s,r,b}=o;
  assert(entry(r)&&r.edge.open&&!s.draw.drawn);
  const ink=await readInk(s);
  eq([s.draw.prompt,r.prompt,s.hands,ink.w,ink.h,r.veil.dark],
    [tail,tail.join(' '),2,1024,256,0]);
  assert(s.rigs.length===3&&s.rigs.every(x=>x>0));
  const box=eyes.map(e=>{
    const g=geometry(s,r,e),a=crop(s.draw,s.draw.eyes[e],n,ink);
    const m=mask({...b,barePursuer:b.bareCast},e,g,ink);
    eq([a.runs.map(x=>x.row),!a.margin,a.all,m.count],
      [tail,r.inside[e].whole,ink.light,difference(b.live,b.bare,e).pixels]);
    assert(m.bright>0&&m.count>=m.bright);
    return {...m,whole:!a.margin,clipped:a.out,rows:a.runs.map(x=>x.out),
      right:r.inside[e].across[1],extent:a.runs.map(x=>x.extent)};
  });
  return {i:s.index,k:s.step,yaw:round(r.game.yaw),head:round(r.head.yaw),
    held:!!r.cur?.held,canvas:ink.seal,ink:ink.light,box};
}

// Compare identical packet boundaries, not nearby photographs. The
// unlabelled view, each omission from it and the prompt texture must
// match exactly. Every changed live sample must lie on one of the two
// submitted prompt planes. For other shots even held draws must match.
export function match(a,b){
  const {s,r}=b;
  eq([a.s.index,a.s.step,a.s.age,a.s.draw.eyes,a.s.letters,a.s.rigs,Object.keys(a.b)],
    [s.index,s.step,s.age,s.draw.eyes,s.letters,s.rigs,Object.keys(b.b)]);
  const move=hash([a.r.board,a.r.inside])!==hash([r.board,r.inside]);
  if(move)assert(entry(a.r)&&entry(r)&&s.letters);
  for(const [id,bytes] of Object.entries(b.b)){
    if(a.b[id].equals(bytes))continue;
    assert(move&&['live','held','again','pursuer','edgeOnlyOut','glovesOut'].includes(id),
      s.step+' unexpected change to '+id);
    for(const e of eyes){
      const old=geometry(a.s,a.r,e),next=geometry(s,r,e);
      for(let y=0;y<n;y++)for(let x=0,j=3*n*(2*y+e);x<n;x++,j+=3){
        if(diff(bytes,a.b[id],j))assert(old.inside(x,y)||next.inside(x,y),'outside both labels');
      }
    }
  }
  return move;
}

export function safe(old,now,mode){
  eq(now.map(x=>[x.i,x.k,x.yaw,x.head,x.canvas,x.ink]),old.map(x=>[x.i,x.k,x.yaw,x.head,x.canvas,x.ink]));
  const missed=(rows,key)=>rows.filter(q=>q.box.some(key)).map(q=>q.k);
  eq(missed(old,a=>!a.whole),targets[mode]);
  eq(missed(now,a=>!a.whole||a.clipped>0||a.extreme>0),[]);
  for(const [j,row] of now.entries())for(const e of eyes){
    const a=old[j].box[e],b=row.box[e];
    eq(b.sizes,a.sizes);
    assert(b.ends.flat().every(v=>v>0),'missing line end: '+row.k+':'+e);
    if(affected(mode).includes(row.k)){
      eq(b.over,[0,0,0],'hand, grip or hunter under the moved label');
      assert(b.margin>0&&b.bright>0);
    }else eq(a,b,'unexpected extra change: '+row.k+':'+e);
  }
}

export async function measure(group,side,mode,base=null,log=false){
  const {current}=await build(side),p=schedule(mode,side);
  const {observations}=group,{findings}=original(group,p,false,current);
  const rows=[],moved=[],screens=[];
  for(const [j,o] of observations.entries()){
    const k=o.s.step;
    if(base&&match(base.observations[j],o))moved.push(k);
    if(p.valance.inspect.includes(k)){
      const row=await letters(o);rows.push(row);
      if(log)console.log('Prompt',side,mode,JSON.stringify(row));
    }
    if(k===panel){
      const screen=eyes.map(e=>obstruction(o,e));screens.push(screen);
      if(log)console.log('LCD',side,mode,JSON.stringify(screen));
    }
  }
  eq(rows.map(q=>q.k),p.valance.inspect);eq(screens.length,+!p.caught);
  if(base)eq(moved,affected(mode));
  return {rows,moved,screens,findings};
}
export async function audit(side,dir=folder(side),log=false){
  const both=side==='after'?await pair(dir):null;
  const {store,result}=both?both.after:await open(side,dir),proof={};
  const base=both?.before.result;
  for(const mode of order){
    const old=base?await measure(base[mode],'before',mode):null;
    const visit=await measure(result[mode],side,mode,base?.[mode],log);
    if(old){
      for(const k of ['screen','grips','open','samples','both','tablet','cuts','title','line','office','next'])
        eq(visit.findings[k],old.findings[k],k);
      eq(visit.screens,old.screens);
      safe(old.rows,visit.rows,mode);
    }
    proof[mode]=visit;
  }
  return {store,proof};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [side,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  sharp.cache(false);sharp.concurrency(1);
  const a=await audit(side,dir,true);
  console.log('Views',side,hash(a),hash(a.store));
}
