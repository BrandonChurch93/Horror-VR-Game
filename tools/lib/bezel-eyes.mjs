// R698, rejected. Distinguish a change of visibility at the tablet from a missing
// grip, movement, or a change elsewhere in the museum. "oldGrip" and
// "oldDry" are diagnostic passes only, never frames shown as gameplay.
// DIORAMA=out/work/diorama532 node tools/lib/bezel-eyes.mjs [recording]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {AlwaysDepth,LessEqualDepth,Matrix4,Vector4} from 'three';
import {sha,hash} from './listener-walk.mjs';
import {plane} from './tablet-motion-pixels.mjs';
import {difference} from './awning-eyes.mjs';
import {report} from './recess-run.mjs';
import {sample,inspect,repairLine} from './recess-eyes.mjs';
import {obstruction,letters} from './valance-eyes.mjs';
import {source,project,depths,exposed} from './valance-lcd.mjs';
import {current as previous} from './valance-build.mjs';
import {schedule as last} from './valance-live.mjs';
import {current} from './bezel-build.mjs';
import {lift,schedule,order,panel} from './bezel-live.mjs';
import {pair,folder} from './bezel-run.mjs';

const eq=assert.deepStrictEqual,n=640,eyes=[0,1],grey=0x8a8f96;
const changed=(a,b,j)=>a[j]!==b[j]||a[j+1]!==b[j+1]||a[j+2]!==b[j+2];
const round=a=>a.map(x=>+x.toFixed(6));
const matrix=a=>new Matrix4().fromArray(a);
const where=(x,y,e)=>3*((2*y+e)*n+x);
export function stamped({s,b,r}){
  eq([s.step,r.i,r.phase,r.game.phase,r.player.hidden,r.edge.code,r.edge.mode,r.hide.i,
      r.game.torch,r.veil.dark,r.inner,r.edge.held,r.edge.spent,r.hand],
    [r.game.steps,s.index,'night','hidden','H19','H19','out',18,false,0,r.edge.handle,false,false,s.depth.hand]);
  eq([s.depth.test,s.depth.write,s.depth.func,s.depth.front,s.depth.shown,s.depth.world],
    [s.draw.drawn,false,LessEqualDepth,AlwaysDepth,s.draw.drawn,s.innerWorld]);
  eq(round(s.innerWorld.slice(12,15)),round(r.inner));
  eq(s.frames.map(f=>[f.mode,f.rgb]),Object.entries(b).map(([k,v])=>[k,sha(v)]));
  assert(b.live.equals(b.held)&&b.live.equals(b.again));
  eq(['noBoth','oldDry','noTablet'].map(k=>!!b[k]),Array(3).fill(s.draw.drawn));
  assert(b.noInner&&b.oldGrip&&!b.noInner.equals(b.live));
  if(!s.draw.drawn)assert(b.oldGrip.equals(b.live));
}

// The slab has real thickness. Combine both sides with the front faces
// when bounding every permitted change, including the subpixel edge.
function bounds(s,e){
  const lens=s.draw.eyes[e],f=s.draw.faces.slab;
  const M=matrix(lens.proj).multiply(matrix(lens.view).invert()).multiply(matrix(f.world));
  const pts=['tiles','strip','picture'].flatMap(k=>plane(lens,s.draw.faces[k],n).corners);
  for(const x of [-.5,.5])for(const y of [-.5,.5])for(const z of [-.004,.004]){
    const p=new Vector4(x*f.size[0],y*f.size[1],z,1).applyMatrix4(M);
    assert(p.w>0&&Math.abs(p.z)<p.w);
    pts.push([(1+p.x/p.w)*n/2,(1-p.y/p.w)*n/2]);
  }
  const xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
  return [Math.floor(Math.min(...xs)),Math.floor(Math.min(...ys)),Math.ceil(Math.max(...xs)),Math.ceil(Math.max(...ys))];
}
export function measure({s,b},e){
  const grip=difference(b.live,b.noInner,e);
  assert(grip.pixels>0&&grip.peak>0,'missing exposed handle '+s.step+':'+e);
  const diff=difference(b.live,b.oldGrip,e);
  if(!s.draw.drawn){
    eq(diff.pixels,0);
    return {grip,diff};
  }
  // The two dry views have the same museum and the same grip, but no
  // tablet. Dropping the grip in either pass must not give a false win.
  const dry=difference(b.oldDry,b.noBoth,e);
  const blocked=difference(b.oldGrip,b.noInner,e);
  const [l,t,r,d]=bounds(s,e);
  let outside=0,noBar=0,noScreen=0,restored=0,fringe=0,full=0,remains=0;
  let offSlab=0,unbacked=0,black=0;
  for(let y=0;y<n;y++)for(let x=0,j=where(0,y,e);x<n;x++,j+=3){
    const was=changed(b.oldGrip,b.noInner,j),now=changed(b.live,b.noInner,j);
    if(now&&!was)outside++;
    if(!changed(b.oldGrip,b.live,j))continue;
    if(!was||!changed(b.oldDry,b.noBoth,j))noBar++;
    const off=x<l||x>=r||y<t||y>=d,absent=!changed(b.noInner,b.noBoth,j);
    if(off)offSlab++;
    if(absent){
      unbacked++;
      if(!b.live.readUIntBE(j,3))black++;
    }
    if(off||absent)noScreen++;
    if(!now)restored++;else fringe++;
    if(b.oldGrip.readUIntBE(j,3)===grey)full++;
    if(b.live.readUIntBE(j,3)===grey)remains++;
  }
  const dryMismatch=difference(b.noTablet,b.oldDry,e).pixels;
  const data={grip,diff,dry,blocked,limit:[l,t,r,d],restored,fringe,full,remains,
    dryMismatch,outside,noBar,noScreen,offSlab,unbacked,black,
    tablet:difference(b.noInner,b.noBoth,e).pixels};
  eq([outside,noBar,dryMismatch,remains],[0,0,0,0],s.step+':'+e+' '+JSON.stringify(data));
  eq([blocked.pixels,restored+fringe],[grip.pixels+restored,diff.pixels]);
  assert(dry.pixels>=grip.pixels&&full<=diff.pixels);
  return data;
}
// A tablet that contributes no colour must not erase the handle.
// Keep this gate separate from the rejected fixture below.
export function contact(o,e){
  const m=measure(o,e);
  if(o.s.draw.drawn)eq(m.noScreen,0,'grip lost without tablet coverage');
  return m;
}
// Identify the independent error in the held control: even in the two
// no-grip passes, the camera picture differs. Do not use this as a pass.
export function cameraDelta(a,o,e){
  const {s,b}=o,screen=plane(s.draw.eyes[e],s.draw.faces.picture,n);
  const pairs=[['live','oldGrip'],['noInner','noInner'],['noInnerRow','noInnerRow']];
  assert(b.noTablet.equals(a.b.noTablet));
  const diff=difference(a.b.live,b.oldGrip,e);
  const pixels=[];
  for(let y=0;y<n;y++)for(let x=0,j=where(0,y,e);x<n;x++,j+=3){
    const first=changed(a.b.live,b.oldGrip,j);
    if(!first&&!changed(a.b.noInner,b.noInner,j)&&!changed(a.b.noInnerRow,b.noInnerRow,j))continue;
    assert(first&&screen.inside(x,y),'old-depth delta outside the camera');
    const old=a.b.live.readUIntBE(j,3),now=b.oldGrip.readUIntBE(j,3);
    for(const [p,q] of pairs)eq([a.b[p].readUIntBE(j,3),b[q].readUIntBE(j,3)],[old,now]);
    assert(!changed(b.noTablet,b.noBoth,j),'control delta on grip');
    pixels.push([x,y,old,now]);
  }
  eq(pixels.length,diff.pixels);
  return {...diff,values:hash(pixels)};
}
// Count changes due specifically to the message, not all non-black
// screen pixels. A matching count is insufficient: require the same
// RGB value at each location, with or without the grip, for both the
// printed and the blank row. Check the old evidence independently.
export function message(a,o,e,cells,rejected=false){
  const {s,b}=o,old=obstruction(a,e);
  eq([s.step,s.draw.strip,s.innerWorld,s.draw.eyes,s.draw.faces,s.print],
    [panel,a.s.draw.strip,a.s.innerWorld,a.s.draw.eyes,a.s.draw.faces,a.s.print]);
  for(const k of ['noRow','noInnerRow','noInner','oldGrip','noTablet'])assert(b[k]);
  const camera=cameraDelta(a,o,e);
  if(rejected)assert(camera.pixels>0,'missing control failure');
  else {
    for(const k of ['noInner','noInnerRow','noTablet'])assert(b[k].equals(a.b[k]),k);
    assert(b.oldGrip.equals(a.b.live));
  }
  const depth=depths(s,e),below=exposed(o,e);
  eq(depth,depths(a.s,e));eq(below,exposed(a,e));
  const line=repairLine(o,e),lens=s.draw.eyes[e];
  eq([line.whole,line.tilesWhole,line.overlap,line.grip.matched,line.samples-line.changed],
    [true,true,0,0,0]);
  eq(line.buttons.length,9);assert(line.buttons.every(v=>v>0));eq(line.blocked,Array(9).fill(0));
  const strip=plane(lens,s.draw.faces.strip,n),[l,t,r,d]=strip.box;
  let samples=0,letters=0,was=0,returned=0,light=0,missing=0;
  for(let y=Math.floor(t);y<Math.ceil(d);y++)for(let x=Math.floor(l);x<Math.ceil(r);x++){
    const uv=strip.inside(x,y);
    if(!uv||Math.floor(4*uv[1])!==1)continue;
    samples++;
    const j=where(x,y,e);
    if(changed(b.live,b.noInner,j)||changed(b.noRow,b.noInnerRow,j))missing++;
    const had=changed(a.b.live,a.b.noRow,j),has=changed(b.live,b.noRow,j);
    if(had)was++;
    if(has){
      letters++;if(!had)returned++;
      if(b.live[j+1]>=64&&b.live[j+1]>b.live[j])light++;
    }
  }
  eq([missing,samples,letters,was,returned,light],[0,old.pixels,old.revealed,old.printed,old.lost,old.light]);
  const past=project(a,e,cells),actual=project(o,e,cells);
  assert(past.marks.length>0);eq(actual.marks,[]);
  eq(actual.row.map(q=>q.edge),Array(actual.row.length).fill(0));
  return {e,samples,was,letters,returned,light,missing,depth,below,camera,
    marks:past.marks.map(q=>[q.position,q.c]),now:actual.marks,buttons:line.buttons};
}

export async function inspectPair(sets,log=false){
  const {before,after}=sets,output={};
  for(const mode of order){
    const a=before.result[mode],g=after.result[mode],p=schedule(mode);
    const base=inspect(a,last(mode,'after'),false,previous);
    const end=report(g.v,p,current);
    eq([end.line,end.next],[base.findings.line,base.findings.next]);
    const byIndex=new Map(g.observations.map(o=>[o.s.index,o]));
    const prompt=[],visible=[],motion=[],screens=[];
    for(const [i,old] of a.observations.entries()){
      const o=byIndex.get(old.s.index),k=o.s.step;
      if(k!==panel){
        const row=sample(o,p);
        eq(row,base.seen[i],'view changed: '+mode+':'+k);
        if(row.body?.eyes.every(x=>x.changed))visible.push([k,row.age]);
      }else{
        const {cells,seal}=await source(o.s);
        const lcd=eyes.map(e=>{
          assert.throws(()=>message(old,o,e,cells),/noInner/);
          return message(old,o,e,cells,true);
        });
        if(log)console.log('LCD',seal,JSON.stringify(lcd));
        screens.push({seal,lcd});
      }
      if(p.valance.inspect.includes(k)){
        const text=await letters(o);eq(text,await letters(old));
        for(const box of text.box){
          eq([box.whole,box.clipped,box.extreme],[true,0,0]);
          assert(box.ends.flat().every(v=>v>0));
        }
        prompt.push(k);
      }
    }
    for(const o of g.observations.filter(t=>p.bezel?.includes(t.s.step))){
      stamped(o);
      const row={k:o.s.step,t:o.r.t,up:o.r.game.tablet,shown:o.s.draw.drawn,eyes:eyes.map(e=>{
        if(!o.s.draw.drawn)return contact(o,e);
        assert.throws(()=>contact(o,e),/grip lost without tablet coverage/);
        const data=measure(o,e);
        eq(data.offSlab,0);
        if(o.s.step===33001){
          eq([data.tablet,data.unbacked],[0,data.diff.pixels]);
          assert(o.b.oldGrip.equals(o.b.noTablet));
        }
        return data;
      })};
      motion.push(row);
      if(log)console.log('Lift',JSON.stringify(row));
    }
    eq(visible,base.findings.both);eq(prompt,p.valance.inspect);
    eq(motion.map(o=>o.k),p.caught?[]:lift);eq(screens.length,+!p.caught);
    const route={mode,prompt,visible,ending:end.end,next:end.next,original:a.observations.length};
    if(log)console.log('Same',JSON.stringify(route));
    output[mode]={route,motion,screens};
  }
  return {before:hash(before.store),after:hash(after.store),output};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [dir=folder,...args]=process.argv.slice(2);eq(args,[]);
  sharp.cache(false);sharp.concurrency(1);
  const q=await inspectPair(await pair(dir),true);
  console.log('RejectedViews',hash(q),q.before,q.after);
}
