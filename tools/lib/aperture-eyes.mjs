// R699. Use the strict tests that failed on R698. No exclusions for
// black pixels, no rectangle outside which oldGrip is allowed to differ.
// DIORAMA=out/work/diorama532 node tools/lib/aperture-eyes.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import sharp from 'sharp';
import {hash} from './listener-walk.mjs';
import {report} from './recess-run.mjs';
import {sample,inspect} from './recess-eyes.mjs';
import {letters} from './valance-eyes.mjs';
import {source} from './valance-lcd.mjs';
import {current as previous} from './valance-build.mjs';
import {schedule as last} from './valance-live.mjs';
import {stamped,contact,message} from './bezel-eyes.mjs';
import {lift,schedule,order,panel} from './bezel-live.mjs';
import {current} from './aperture-build.mjs';
import {pair} from './aperture-run.mjs';
import {covered} from './aperture-check.mjs';

const eq=assert.deepStrictEqual,eyes=[0,1];
export function handle(old,o){
  stamped(o);
  const k=o.s.step;
  eq(old.s.depth,{...o.s.depth,test:false});
  eq([old.s.index,old.s.step,old.s.innerWorld,old.r],[o.s.index,k,o.s.innerWorld,o.r]);
  const prev=old.b,b=o.b;
  assert(b.oldGrip.equals(prev.live)&&prev.oldGrip.equals(prev.live),'uncalibrated grip '+k);
  for(const key of ['noInner','noTablet','oldDry','noBoth','clear','noInnerRow']){
    eq(!!b[key],!!prev[key]);
    if(b[key])assert(b[key].equals(prev[key]),key+' differs at '+k);
  }
  const row={k,t:o.r.t,up:o.r.game.tablet,shown:o.s.draw.drawn,eyes:eyes.map(e=>{
    const m=contact(o,e);
    eq(m.diff.pixels>0,covered.includes(k));
    if(o.s.draw.drawn){
      eq([m.noBar,m.offSlab,m.unbacked,m.black,m.dryMismatch],[0,0,0,0,0]);
      if(k===33001){
        eq([m.tablet,m.diff.pixels,m.grip.pixels],[0,0,m.dry.pixels]);
        assert(b.live.equals(b.noTablet));
      }else assert(m.tablet>0&&m.restored>0);
    }
    return m;
  })};
  return row;
}
export async function inspectPair({before,after,original},log=false){
  const output={};
  for(const mode of order){
    const a=before.result[mode],g=after.result[mode],p=schedule(mode);
    const base=inspect(original.result[mode],last(mode,'after'),false,previous);
    const end=report(g.v,p,current),other=report(a.v,p,previous);
    eq(other,end);
    eq([end.line,end.next],[base.findings.line,base.findings.next]);
    const previousByStep=new Map(original.result[mode].observations.map((o,i)=>[o.s.index,base.seen[i]]));
    const prompt=[],visible=[],motion=[],screens=[];
    eq(a.observations.length,g.observations.length);
    for(const [i,old] of a.observations.entries()){
      const o=g.observations[i],k=o.s.step;
      eq(o.s.index,old.s.index);
      if(p.bezel?.includes(k)){
        const row=handle(old,o);motion.push(row);
        if(log)console.log('Lift',JSON.stringify(row));
      }
      if(!o.s.draw.drawn){
        const row=sample(o,p);eq(row,sample(old,p),'view changed: '+mode+':'+k);
        if(previousByStep.has(o.s.index))eq(row,previousByStep.get(o.s.index));
        if(row.body?.eyes.every(x=>x.changed))visible.push([k,row.age]);
      }else if(k===panel){
        const {cells,seal}=await source(o.s);
        eq(seal,(await source(old.s)).seal);
        const lcd=eyes.map(e=>message(old,o,e,cells));
        for(const m of lcd)eq([m.camera.pixels,m.missing,m.now.length],[0,0,0]);
        if(log)console.log('LCD',seal,JSON.stringify(lcd));
        screens.push({seal,lcd});
      }else assert(lift.includes(k));
      if(p.valance.inspect.includes(k)){
        const text=await letters(o);eq(text,await letters(old));
        for(const box of text.box){
          eq([box.whole,box.clipped,box.extreme],[true,0,0]);
          assert(box.ends.flat().every(v=>v>0));
        }
        prompt.push(k);
      }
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
  eq(process.argv.slice(2),[]);sharp.cache(false);sharp.concurrency(1);
  const q=await inspectPair(await pair(),true);
  console.log('Views',hash(q),q.before,q.after);
}
