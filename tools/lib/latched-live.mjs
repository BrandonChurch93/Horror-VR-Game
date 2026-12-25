// R703. Reproduce one first-hidden-step catch with the same controls
// from the title. Change only the time of the right trigger's off press.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {choices,sample,control,start} from './homeward-route.mjs';
import {observe} from './homeward-live.mjs';
import {hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export const mode='latched',off=39352,hit=39541;
export const options={...choices.locker,off};
export const marks=[start,39135,39270,39351,off,39412,39443,39451,39452,39466,39528,39540,hit];
export const tests=[0,1,6,12,17,18,22,27,42,72,84];
export const probes=['unveiled','noFront','noCase','noFittings','noLining'];

// The baked office mesh also contains metal outside the locker. Select
// triangles by all three vertices, in millimetres, not by colour. The
// front includes the three doors, louvres, pull plates and plinth.
export function lockerFaces(g,check){
  const p=g.getAttribute('position'),idx=g.index;
  check(idx?.count===4356&&p.count===2904,'office mesh changed');
  const front=[],steel=[];
  for(let i=0;i<idx.count;i+=3){
    const v=[i,i+1,i+2].map(k=>{
      const j=idx.getX(k);
      return [p.getX(j),p.getY(j),p.getZ(j)].map(x=>Math.round(x*1000));
    });
    if(!v.every(([x,y,z])=>x>=20300&&x<=22100&&y>=0&&y<=1900&&z>=39150&&z<=39850))continue;
    steel.push(i);
    if(v.every(([,,z])=>z<=39175))front.push(i);
  }
  check(front.length===977&&steel.length===1128,'office locker changed');
  return {front,steel};
}

// Always take the live frame first. Remove the fade in every subsequent
// occluder pair, so black cannot make a door appear to be transparent.
// Repeat each measurement with the Statue omitted, and restore everything.
function probe(name,r,s,find,mask,undo,check,faces){
  const dark=find('xr dark'),panel=find('way panel'),edge=find('way edge');
  const lining=find('xr hide'),inner=find('way edge inside'),metal=find('office_metal');
  const visible=m=>{for(let o=m;o;o=o.parent)if(!o.visible)return false;return true;};
  check(dark.parent.isCamera&&dark.material.opacity===r.veil.dark,'XR cut');
  check(metal.isMesh&&visible(metal)&&metal.parent.name==='office','wrong room');
  s.occluders??={fade:visible(dark),opacity:dark.material.opacity,lining:visible(lining),
    panel:visible(panel),edge:visible(edge),inner:visible(inner),matrix:metal.matrixWorld.toArray()};
  mask(dark,undo);
  if(name==='unveiled')return;
  if(name==='noLining'){mask(lining,undo);return;}
  if(name==='noFittings'){for(const m of [edge,panel,inner])mask(m,undo);return;}
  const geo=metal.geometry,groups=s.faces??=faces(geo,check);
  check(name==='noCase'||name==='noFront','unexpected layer');
  const omitted=new Set(name==='noCase'?groups.steel:groups.front),keep=[];
  for(let i=0;i<geo.index.count;i+=3){
    if(!omitted.has(i))keep.push(geo.index.getX(i),geo.index.getX(i+1),geo.index.getX(i+2));
  }
  const copy=geo.clone();copy.setIndex(keep);
  undo.push(()=>{metal.geometry=geo;copy.dispose();});
  metal.geometry=copy;
}
export function walk(){
  const p={...sample(options,hit,marks),mode,chase:false,caught:true};
  eq(p.rows.slice(0,control.rows.length),control.rows);
  const a=observe(p,mode,marks);
  eq([a.last,a.phase,a.enemy,a.homeward.opening],[hit,'caught',0,[]]);
  return a;
}
export function schedule(id=mode){
  eq(id,mode);
  const a=walk();
  let code=a.code;
  const once=(x,y)=>{eq(code.split(x).length,2,x);code=code.replace(x,()=>y);};
  once("list.push('again');",`
      if((r.phase==='night'&&[39452,39540].includes(step))||
          (r.phase==='caught'&&${JSON.stringify(tests)}.includes(t.catch.steps))){
        check(r.player.room==='office'&&s.head&&s.actor===0,'missing office or actor');
        for(const name of ${JSON.stringify(probes)})list.push(name,name+'Pursuer');
      }
      list.push('again');`);
  once("if(mode==='pursuer'||mode==='unlinedEmpty'){",`
          const name=mode.replace(/Pursuer$/,'');
          if(${JSON.stringify(probes)}.includes(name)){
            (${probe.toString()})(name,r,s,find,mask,undo,check,(${lockerFaces.toString()}));
          }
          if(mode==='pursuer'||mode.endsWith('Pursuer')){`);
  new Function('return '+code);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  eq(hash([...a.rows,...a.extra]),a.commands);
  return {...a,code,program:sha(code),latched:{tests,probes}};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const p=schedule();
  console.log(mode,p.rows.length,p.extra.length,p.marks,p.commands,p.program);
}
