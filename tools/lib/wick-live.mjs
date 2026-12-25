// R694. Reproduce the interrupted H6 entry, including the real contact
// picture. Each diagnostic is a held redraw, not a timed controller step.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {schedule as original} from './bolt-live.mjs';
import {cut} from './bolt-route.mjs';
import {sha,hash} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;
export const order=['tablet'];
export const ages=[...Array.from({length:22},(_,i)=>i+1),42,84,85];
export const probes=['pull','lining','fade','plate','case','steel'];
// The extra paired removals are needed at the projected-but-hidden
// pose and either side of the first clear head path. Keep the real
// moving / held / restored frames on approach and every catch sample.
export const tests=[12,17,18];
export const controlProgram='166dbcda71b82bb0f74d43b16964bad4cad12689620f291880a85c68ce078618';

// Classify faces by their measured location, not the material or colour
// alone. The hook and the opening in the headset are separate meshes.
// The large front of the carcass is continuous behind all six plates.
export function metalFaces(geo,check){
  const p=geo.getAttribute('position'),idx=geo.index;
  check(idx?.count===882&&p.count===588,'wrong Staff room');
  const res={plate:[],case:[],steel:[]};
  for(let i=0;i<idx.count;i+=3){
    const v=[i,i+1,i+2].map(k=>{
      const j=idx.getX(k);
      return [p.getX(j),p.getY(j),p.getZ(j)].map(x=>Math.round(x*1000));
    });
    if(!v.every(([x,y,z])=>x>=46800&&x<=49600&&y>=0&&y<=1900&&z>=200&&z<=900))continue;
    res.steel.push(i);
    if(v.every(([x,y,z])=>x>=48810&&x<=49590&&y>=100&&y<=1860&&z>=880))res.plate.push(i);
    if(v.every(([,,z])=>z<=880))res.case.push(i);
  }
  check(res.steel.length===60&&res.case.length===10&&res.plate.length===10,'locker faces');
  return res;
}

// Evaluate in the same scene and with the original projection, lights and
// pose. No change to the room's shared geometry, paint, actor or clock.
function omit(mode,s,find,mask,undo,check,classify){
  const name=mode.replace(/Lamp$/,'');
  const moving=find('way panel'),edge=find('way edge'),lining=find('xr hide'),dark=find('xr dark');
  const visible=m=>{for(let o=m;o;o=o.parent)if(!o.visible)return false;return true;};
  if(!s.occluders)s.occluders={panel:visible(moving),edge:visible(edge),lining:visible(lining),
    fade:visible(dark),opacity:dark.material.opacity};
  if(name==='pull'){mask(moving,undo);mask(edge,undo);return;}
  if(name==='lining'){mask(lining,undo);return;}
  if(name==='fade'){mask(dark,undo);return;}
  const metal=find('staff_metal'),geo=metal.geometry;
  check(metal.isMesh&&visible(metal)&&metal.parent.name==='staff','missing staff metal');
  const groups=s.faces??=classify(geo,check);
  const lost=new Set(groups[name]),keep=[];
  check(lost.size>0,'no faces selected');
  for(let i=0;i<geo.index.count;i+=3){
    if(!lost.has(i))keep.push(geo.index.getX(i),geo.index.getX(i+1),geo.index.getX(i+2));
  }
  const copy=geo.clone();
  copy.setIndex(keep);
  undo.push(()=>{metal.geometry=geo;copy.dispose();});
  metal.geometry=copy;
}
export function schedule(mode){
  eq(mode,order[0]);
  const base=original(mode);
  eq([base.last,base.program,base.ages,base.caught,base.commands],
    [cut,controlProgram,[1,6,12,22,42,84,85],true,hash(base.rows)]);
  let code=base.code;
  const once=(a,b)=>{eq(code.split(a).length,2,a);code=code.replace(a,()=>b);};
  once('"after":'+JSON.stringify(base.ages),'"after":'+JSON.stringify(ages));
  once("list.push('noLamp');",`list.push('noLamp');
        if(t.phase==='caught'&&${JSON.stringify(tests)}.includes(t.catch.steps)){
          check(r.game.phase==='entering'&&r.game.hidden===5&&t.catch.who===1,'not the H6 catch');
          for(const name of ${JSON.stringify(probes)})list.push(name,name+'Lamp');
        }`);
  once("list.push('again');",`if(t.phase!=='caught')list.splice(1);
      list.push('again');`);
  once("if(mode==='noLamp'||mode==='bareLamp'||mode==='clearLamp'||mode==='throughLamp'){",
    `if(${JSON.stringify(probes)}.includes(mode.replace(/Lamp$/,''))){
            (${omit.toString()})(mode,s,find,mask,undo,check,(${metalFaces.toString()}));
          }
          if(mode.endsWith('Lamp')){`);
  new Function('return '+code);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  const marks=[...base.marks.slice(0,-base.ages.length),...ages.map(()=>cut)];
  return {...base,code,program:sha(code),marks,ages,lockerMasks:probes,lockerTests:tests};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const p=schedule('tablet');
  console.log(p.mode,p.commands,p.program,p.rows.length,p.ages,p.marks.length);
}
