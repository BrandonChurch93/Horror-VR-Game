// R620: T4, the Lamplighter at a doorway as seen from H6. Controller
// replay from the title. The only layer changes are on stopped diagnostic
// frames AFTER taking the live pair. Never turn a light or an eye off.
import assert from 'node:assert/strict';
import {basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import {tape,fade} from './staff-escape.mjs';
import {design,schedule,load,run,at,code,hook} from './staff-listen-live.mjs';
import {build} from './trolley-right-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {hz,hash,sha} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export const kinds=['bulb','face','neck','body'];
export function firstView(name){
  const c=design('quiet',name),m=c.marks;
  const photos=[m.inarrive,m.outarrive].flatMap(k=>[-2,-1,0].map(d=>k+fade+d));
  return schedule(c,{mode:'slats',end:c.end,photos,pairs:[],who:2,contact:null});
}
export function crossing(name){
  // D8 faces across the field of view; D9 faces back into it.
  // This is a sampling grid, NOT a claim of single-step onset.
  const west=[303.5,303.75,304,306.25,307.25,311.25].map(at);
  const east=Array.from({length:12},(_,i)=>at(359)+6*i);
  const end=at(360.25);
  const extra=[at(302.5),at(303.25),...west,...east];
  const cfg=tape({name,pace:'run',drop:false,depart:298*hz,leave:null,watch:end,dark:true,extra});
  const clear=cfg.marks.inarrive+fade-1;
  const photos=[clear,...extra],pairs=[...west,...east];
  const inspect=[...west.slice(0,3),west.at(-1),...east];
  return {...schedule(cfg,{mode:'cross',end,photos,pairs,who:1,contact:null}),inspect,kinds};
}
function layers(){
  const hub=window.__THREE_DEVTOOLS__??=new EventTarget(),scenes=new Set();
  hub.addEventListener('observe',({detail:s})=>{if(s.isScene)scenes.add(s);});
  let rig;
  window.__lampStudy=()=>{
    const all=new Set();
    for(const s of scenes){
      const group=s.getObjectByName('night creatures');
      if(group)all.add(group.children[1]);
    }
    if(all.size!==1)throw Error('expected one rig, saw '+all.size);
    const [actor]=all;rig??=actor;
    if(actor!==rig||actor.name!=='lamp'||!actor.visible)throw Error('lamp not on patrol');
    const trunk=actor.children[0],torso=trunk.children[0],one=trunk.children[1];
    const two=one.children[1],tip=two.children[1],stalk=tip.children[3].children[0];
    const [head,jaw,maw]=tip.children,[rod,amber,light]=stalk.children;
    if(!amber.material.isMeshBasicMaterial||amber.material.color.getHex()!==0xffb54a||
       !light.isSpotLight||jaw.children[0].name!=='lower jaw'||maw.children[0].name!=='mouth'||
       torso.geometry.parameters.width!==.36||!head.isMesh)throw Error('unexpected lamp parts');
    const groups={bulb:[amber],face:[head,jaw.children[0],maw.children[0]],neck:[one.children[0],two.children[0],rod]};
    const known=new Set(Object.values(groups).flat()),body=[];
    actor.traverse(m=>{if(m.isMesh&&!known.has(m))body.push(m);});
    if(body.length!==5||!body.includes(torso)||known.size!==7)throw Error('limbs');
    groups.body=body;
    const allParts=Object.values(groups).flat(),mark=m=>m.matrixWorld.toArray();
    const state=()=>({matrices:allParts.map(mark),masks:allParts.map(m=>m.layers.mask),
      light:[mark(light),light.layers.mask,light.visible,light.intensity,light.distance,light.angle],
      at:mark(actor).slice(12,15),head:mark(head).slice(12,15),amber:mark(amber).slice(12,15),torso:mark(torso).slice(12,15)});
    return {state,groups};
  };
}
// Called in walk() after the full-actor omission and exact restoration.
async function inspect({shot,draw,match,step,s,X,G,kinds,must}){
  must(s.phase==='night'&&s.game.phase==='hidden'&&s.game.hidden===5&&s.hide.on&&
       !s.game.torch&&!s.veil.cut&&!s.game.tablet,'not in cover');
  const {groups,state}=window.__lampStudy(),normal=state();
  const stamp=JSON.stringify(G.night()),start=JSON.stringify(normal);
  must(normal.masks.every(k=>k!==2**31),'layer already suppressed');
  const readings=[];
  for(const key of [...kinds,'restore']){
    const objects=groups[key]??[],initial=objects.map(o=>o.layers.mask);
    must(objects.length||key==='restore','empty part '+key);
    try{
      for(const o of objects)o.layers.set(31);
      draw.begin(false);
      const [p,q]=await Promise.all([X.picture('image/png'),X.probe()]);
      const d=draw.read();
      const a=p.state;
      must(objects.every(o=>o.layers.mask===2**31)&&a.step===s.step&&a.game.steps===step,'part clock');
      must(JSON.stringify([a.head,a.rig,a.game,a.hide,a.torch,a.words.promptLines,a.veil])===
           JSON.stringify([s.head,s.rig,s.game,s.hide,s.torch,s.words.promptLines,s.veil]),'different view '+key);
      readings.push({...match(p,q),key,count:objects.length,draws:d});
    }finally{objects.forEach((o,i)=>{o.layers.mask=initial[i];});}
    must(stamp===JSON.stringify(G.night())&&start===JSON.stringify(state()),'pose changed '+key);
  }
  shot.study={normal,readings,original:{...shot.frames[0]}};
}
const seam="must(frozen===JSON.stringify(G.night()),'time moved');";
eq(code.split(seam).length,2);
export const observed=code.replace(seam,()=>seam+
  'if(cfg.inspect.includes(step))await ('+inspect.toString()+')({shot,draw,match,step,s,X,G,kinds:cfg.kinds,must});');
export const watched=hook+';('+layers.toString()+')();';
// Reuse the normal GL readback for all part comparisons. Store only a
// lossless difference from that live image, plus a check of the restored
// image. Do not write extra copies of identical full-size pictures.
async function parts(v,save){
  for(const s of v.shots.filter(s=>s.study)){
    const {original,readings}=s.study;
    eq(readings.map(r=>r.key),[...kinds,'restore']);
    for(const frame of readings){
      const both={label:s.label+'-'+frame.key,frames:[{...original},frame]};
      await store(both,(f,bytes)=>{
        if(f===both.label+'.webp')eq(sha(bytes),s.frames[0].image.webp);
        else save(f,bytes);
      },v.config.eye);
      eq(both.frames[0].image,s.frames[0].image);
    }
    delete s.study.original;
  }
}
export function study(mode,dir){
  const name=basename(dir);
  if(mode==='slats')return [dir,firstView(name),code,hook];
  eq(mode,'cross');return [dir,crossing(name),observed,watched];
}
export function open(mode,dir,b){
  const [,cfg,program,watch]=study(mode,dir);
  return load(dir,cfg,b,program,watch);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,mode,dir,...rest]=process.argv.slice(2);eq(rest,[]);
  if(op==='plan'){
    for(const k of ['slats','cross']){
      const [,c,program,watch]=study(k,'test-'+k);
      console.log(k,c.photos,hash(c.rows),sha(program),sha(watch));
    }
  }else{
    assert(['record','read'].includes(op));
    const [,cfg,program,watch]=study(mode,dir),b=await build();
    console.log('Night',mode,hash(cfg.rows),sha(program),sha(watch));
    try{
      if(op==='record')await run(dir,cfg,b,program,watch,mode==='cross'?parts:undefined);
      else open(mode,dir,b);
    }finally{b.site.clean();}
    process.exit(0);
  }
}
