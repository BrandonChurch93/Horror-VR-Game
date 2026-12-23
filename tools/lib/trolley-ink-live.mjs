// R627. Examine the actual ink on a real reach, including untouched
// stereo displays. Do not reposition the player or synthesize a font.
// node tools/lib/trolley-ink-live.mjs plan
// node tools/lib/trolley-ink-live.mjs record left out/work/NEW
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha} from './listener-walk.mjs';
import {early,down} from './trolley-ink-hands.mjs';
import {compose,recordPinned,readPinned} from './between-live.mjs';
import {game,manifest,build} from './after-cover-live.mjs';
import {prefix} from './after-cover-route.mjs';

const eq=assert.deepStrictEqual,j=JSON.stringify;
export const stock={game,manifest};
export const study=[16834,16839,16840,16841,16842];
export const visits=['left','miss','right','deep'];

function watch(){
  const scenes=new Set(),views=new Set(),hub=window.__THREE_DEVTOOLS__??=new EventTarget();
  hub.addEventListener('observe',({detail:o})=>{
    if(o.isScene)scenes.add(o);
    if(o.isWebGLRenderer)views.add(o);
  });
  window.__gripView=()=>{
    const main=[...scenes].filter(s=>s.getObjectByName('night creatures')&&s.getObjectByName('way edge'));
    const clients=[...views].filter(x=>x.xr?.isPresenting);
    if(main.length!==1||clients.length!==1)throw Error('no unique game or stereo view '+main.length+'/'+clients.length);
    const find=name=>{
      const m=main[0].getObjectByName(name);
      if(!m?.isMesh||!m.visible||!m.parent.visible||m.layers.mask===2**31)throw Error('expected '+name);
      return m;
    };
    return {label:find('xr words prompt'),edge:find('way edge'),hand:find('hand: left'),
      cameras:clients[0].xr.getCamera().cameras};
  };
}

// Runs in photograph() after the real draw, two actor omissions and
// full restoration. Record coordinates in the actual eye, not a flat
// fraction of the panel: the upper edge is closer to a stooping guard.
async function inspectInk(){
  const {label:panel,edge,hand,cameras}=window.__gripView(),layers={panel,edge,hand};
  const tex=panel.material.map.image,pose=()=>Object.values(layers).map(o=>({
    name:o.name,mask:o.layers.mask,order:o.renderOrder,matrix:o.matrixWorld.toArray()}));
  const eyes=()=>cameras.map(c=>c.projectionMatrix.clone().multiply(c.matrixWorld.clone().invert())
    .multiply(panel.matrixWorld).toArray());
  const snap=()=>JSON.stringify([G.night(),pose(),eyes(),X.promptIn()]);
  const start=snap(),image=tex.toDataURL('image/png');
  const {width,height}=panel.geometry.parameters;
  check(cameras.length===2&&r.prompt&&r.game.phase==='free'&&s.display.identical,'no original stereo '+s.step);
  check(r.edge?.code==='H9'&&r.edge.mode==='in'&&hand.isSkinnedMesh,'not the grip');
  s.ink={pose:pose(),size:[width,height],texture:image,eyes:eyes()};
  // Each extra pass starts with the same restored RGB and owns its GL
  // read. No controls or clock steps here. Do not switch off any lights.
  for(const [part,o] of Object.entries(layers)){
    const saved=o.layers.mask;
    const q={index:s.index,clock:s.clock,label:part+'-'+s.step,part,step:s.step,
      frames:[{...s.frames[0]}]};
    shots.push(q);
    try{
      for(const off of [true,false]){
        if(off)o.layers.set(31);else o.layers.mask=saved;
        counter.begin(false);
        const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]),a=f.state;
        for(const u of [a,p.state])check(u.game.steps===s.step&&u.step===r.clock&&u.views===2&&
          u.words.prompt===r.prompt&&u.way.pulses===r.pulses&&u.counts.pictures===a.counts.pictures,
          'clock moved '+q.label);
        check(o.layers.mask===(off?2**31:saved),'layer changed '+q.label);
        q.frames.push({mask:off?part:0,draws:counter.read(),url:f.url,gl:p.eyes,
          frame:a.counts.pictures,head:a.head,rig:a.rig,torch:a.torch,veil:a.veil,hide:a.hide,
          catch:a.catch,edge:a.way.drawn,words:a.words.promptLines});
      }
    }finally{o.layers.mask=saved;}
    check(snap()===start&&image===tex.toDataURL('image/png'),'scene moved '+q.label);
    check(q.frames[0].url===q.frames[2].url,'RGB did not return '+q.label);
  }
}

export function schedule(mode){
  assert(visits.includes(mode));
  const base=early();
  eq([base.seed,base.cover,base.rows.length,base.commands],[425,'H9',361,prefix]);
  const marks=[16808,16824,16829,...study,16846,16942,17236];
  const raw={...base,marks,contact:null};
  const p=compose('grip-'+mode,raw,null);
  if(mode!=='left'){
    // The historical route compiler requires a right-hand lamp. Leave
    // it alone; replace exactly the controller payload it serialized.
    // The left-shaped glove is the USE role, mirrored for xrlight=left.
    const next=mode==='deep'?down():mode==='right'?early('right'):early('left','held');
    eq(next.timeline,raw.timeline);
    const last=mode==='miss'?p.timeline.findIndex(t=>t.k===16942)+1:p.rows.length;
    assert(last>0);
    const rows=next.rows.slice(0,last),timeline=next.timeline.slice(0,last);
    const kept=marks.filter(k=>k<=timeline.at(-1).k);
    const payload={...p.payload,rows,marks:kept,liveAt:p.payload.liveAt.filter(i=>i<last)};
    eq(p.code.split(j(p.payload)).length,2);
    p.code=p.code.replace(j(p.payload),()=>j(payload));
    if(mode==='right'){
      eq(p.code.split('r.light==="right"').length,2);
      p.code=p.code.replace('r.light==="right"','r.light==="left"');
    }
    const commands=hash(rows);
    Object.assign(p,{rows,timeline,commands,payload,query:next.query,hand:next.hand,
      source:{...next,rows,timeline,commands,marks:kept,contact:null}});
  }
  eq(p.commands,hash(p.rows));
  eq(p.timeline.filter(t=>marks.includes(t.k)).map(t=>t.k),p.payload.marks);
  assert(!p.timeline.some(q=>q.k===16921));
  let code=p.code;
  const where="check(JSON.stringify(state)===JSON.stringify(G.night()),'night changed during '+label);";
  eq(code.split(where).length,2);
  code=code.replace(where,()=> 'if('+j(study)+'.includes(s.step))await ('+inspectInk.toString()+')();\n    '+where);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|lightOut|hideEye|handsOut|feedAgain)\(/.test(code));
  const observeScene='('+watch.toString()+')();';
  new Function('return '+code);new Function(observeScene);
  return {...p,code,observeScene};
}
export function readVisit(dir,key,pin=stock){
  return readPinned(dir,schedule(key),pin);
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [op,key,dir,...extra]=process.argv.slice(2);eq(extra,[]);
  if(op==='plan'){
    assert(!key&&!dir);
    for(const m of visits){
      const p=schedule(m);
      console.log(m,p.rows.length,p.commands,sha(p.code),sha(p.observeScene),p.payload.marks);
    }
  }else{
    assert(dir);
    if(op==='record')await recordPinned(dir,schedule(key),await build(),stock);
    else eq(op,'read');
    const {visit,observations,v}=readVisit(dir,key);
    console.log(key,visit,observations,v.shots.filter(s=>s.ink).map(s=>s.step));
  }
}
