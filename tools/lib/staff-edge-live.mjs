// R621. Identical controller replay to the quiet R620 carry. Stop only
// after a real display, to isolate letters, hand and inside edge separately.
// node tools/lib/staff-edge-live.mjs record|read out/work/NEW
import assert from 'node:assert/strict';
import {basename} from 'node:path';
import {pathToFileURL} from 'node:url';
import {design,schedule,at,code,hook,run,load} from './staff-listen-live.mjs';
import {build} from './trolley-right-live.mjs';
import {store} from './van-xr-pixels.mjs';
import {layers} from './sentry-exit-live.mjs';
import {sha,hash} from './listener-walk.mjs';

const eq=assert.deepStrictEqual;
export function action(dir){
  const c=design('quiet',basename(dir)),m=c.marks,see=at(46.5);
  const photos=[see,m.outclose,m.outpull4,m.outpull5];
  eq(photos,[2791,3731,3735,3736]);
  const cfg=schedule(c,{mode:'edge',photos,pairs:[see],end:c.end,who:2,contact:null});
  return {...cfg,layers};
}
function locate(){
  const scenes=new Set(),hub=window.__THREE_DEVTOOLS__??=new EventTarget();
  hub.addEventListener('observe',({detail:s})=>{if(s.isScene)scenes.add(s);});
  window.__insidePair=()=>{
    const matches=[...scenes].filter(s=>s.getObjectByName('night creatures')&&s.getObjectByName('way edge inside'));
    if(matches.length!==1)throw Error('expected one scene with the inside edge');
    return ['xr words prompt','way edge inside'].map(name=>{
      const o=matches[0].getObjectByName(name);
      if(!o?.isMesh||!o.visible||!o.parent.visible||o.layers.mask!==1)throw Error('missing '+name);
      return o;
    });
  };
}
async function isolate({s,X,G,draw,match,shot,must,cfg}){
  const [text,edge]=window.__insidePair();
  const reading=()=>[text,edge].map(m=>[m.name,m.renderOrder,m.layers.mask,m.matrixWorld.toArray()]);
  const poses=reading(),texture=text.material.map.image.toDataURL('image/png');
  const freeze=a=>JSON.stringify([G.night(),a.head,a.rig,a.step,a.game,a.hide,a.torch,a.veil,
    a.temporary,a.words.promptLines,a.hands.left,a.way.inner,a.way.pulses,a.way.cur]);
  const stamp=freeze(s),readings=[];
  must(s.game.phase==='hidden'&&s.game.hidden===5&&!s.veil.cut&&!s.game.tablet&&s.game.holding===9,'not hidden');
  const names=shot.head?['text','restored']:cfg.layers;
  for(const key of names){
    const initial=[text.layers.mask,edge.layers.mask];
    let hands=0;
    try{
      if(key.includes('text'))text.layers.set(31);
      if(key.includes('handle'))edge.layers.set(31);
      if(key.includes('hands')){hands=X.handsOut(true);must(hands>0,'gloves');}
      draw.begin(false);
      const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
      must(freeze(f.state)===stamp&&freeze(p.state)===stamp,'time or pose changed: '+key);
      readings.push({...match(f,p),key,hands,masks:[text.layers.mask,edge.layers.mask],draws:draw.read()});
    }finally{
      [text.layers.mask,edge.layers.mask]=initial;
      if(hands)must(X.handsOut(false)===hands,'restore gloves');
    }
    must(JSON.stringify(poses)===JSON.stringify(reading()),'object moved: '+key);
  }
  must(text.material.map.image.toDataURL('image/png')===texture,'label repainted');
  shot.study={poses,texture,readings,original:{...shot.frames[0]}};
}
const end='    }\n  }\n  return {query,visits:';
eq(code.split(end).length,2);
export const program=code.replace(end,()=>end.replace('  }\n  return',
  '    await ('+isolate.toString()+')({s,X,G,draw,match,shot,must,cfg});\n  }\n  return'));
export const watch=hook+';('+locate.toString()+')();';
// Only one full RGB base per live picture. All the diagnostic frames
// are lossless XORs, and every one must have its own GL reading.
async function saveExtra(v,save){
  for(const s of v.shots){
    const {original,readings}=s.study;
    for(const [i,f] of readings.entries()){
      const pair={label:s.label+'-layer'+i,frames:[{...original},f]};
      await store(pair,(name,b)=>{
        if(name===pair.label+'.webp')eq(sha(b),s.frames[0].image.webp);
        else save(name,b);
      },v.config.eye);
      eq(pair.frames[0].image,s.frames[0].image);
    }
    delete s.study.original;
  }
}
export async function visit(op,dir,b){
  const cfg=action(dir);
  console.log('H6 exit',hash(cfg.rows),sha(program),sha(watch));
  if(op==='record')return run(dir,cfg,b,program,watch,saveExtra);
  eq(op,'read');return load(dir,cfg,b,program,watch);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  const b=await build();
  try{await visit(op,dir,b);}finally{b.site.clean();}
  process.exit(0);
}
