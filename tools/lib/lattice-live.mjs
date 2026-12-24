// R669. One ordinary night through the installed application's title.
// Replay both sticks and the grip, never feed the world back to the pads.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,rules} from './listener-walk.mjs';
import {record,init,driver} from './valve-glance-live.mjs';
import {followCatch} from './impact-live.mjs';
import {route,isolate,pictures,checkAt} from './lattice-route.mjs';

const eq=assert.deepStrictEqual;
export const order=Object.keys(pictures);
export const compareShell=[4546,4576,4756,4876,4936];
export const ages=[1,4,6,12,16,17,22,42,83,84,85];
export const tests=['dark:4384:4418:4428:4429:4516:4546:4576:4756:4876:4936:5176:5221',
  'read:4384:4576:4800:4801:4876:4890:4891','wait:5055:5056:5114:5116:5174:5176:5221'];

// Predict the two counters separately. Additional stills use existing
// packet ends. No diagnostic is allowed to trigger a new Lobby picture.
export function expectedFeeds(p){
  const {every,pictures:gap}=rules.stage.feed;
  const start=checkAt[p.mode],times=[];
  if(!start)return times;
  let age=0,due=false,last=-Infinity,frame=0;
  for(const {i,k} of p.timeline){
    if(k<start||p.caught&&k===p.last)continue;
    if(k===start)due=true;
    else{
      age+=p.rows[i].n;
      if(age>=every){due=true;age%=every;}
    }
    const displays=p.marks.includes(k)?9:1;
    for(let j=0;j<displays;j++,frame++)if(due&&frame-last>=gap){
      eq(j,0,'feed would change during comparison: '+p.mode+' '+k);
      times.push(k);due=false;last=frame;
    }
  }
  return times;
}

export function schedule(mode,options={}){
  assert(order.includes(mode));
  const marks=options.marks??pictures[mode],caught=mode==='read';
  eq(marks.at(-1),pictures[mode].at(-1));
  eq(marks,pictures[mode].filter(k=>marks.includes(k)));
  const a=record(route(mode),mode,marks,true,false,caught,options);
  eq(a.last,a.timeline.at(-1).k);
  expectedFeeds(a);
  const p=watchLamp(a);
  return caught?followCatch(p,options.marks?[1,22,42,84,85]:ages):p;
}
// R670 reuses the identical held-frame meter on the way out of H20.
// Keep R669's generated programs byte-identical.
export function watchLamp(a){
  const {mode}=a;
  let code=a.code;
  const once=(from,to)=>{
    eq(code.split(from).length,2,from);
    code=code.replace(from,()=>to);
  };
  // Keep the seed restriction specific to this recording. The older
  // title, input and feed observers must remain byte reproducible.
  once('first.seed===666','first.seed===12');
  once("q.id==='listener'","q.id==='lamp'");
  once('sound:n.sounds,hidden:',`sees:c.sees,knows:c.knowsHide,direct:c.eP,
      guardNode:n.P.node,open:n.hideOpen[19],sound:n.sounds,hidden:`);
  once('r.actors?.[2]?.mode','r.actors?.[1]?.mode');
  once('X.headIn(2,64,64)','X.headIn(1,64,64)');
  once('head:rail?null:X.headIn(2,eye,eye)?.map(ranges)??null,',
    'actor:1,head:X.headIn(1,eye,eye).map(ranges),');
  once("if(t.phase==='night'){\n      const list=['held'];",
    "if(t.phase==='night'||t.phase==='caught'){\n      const list=['held'];");
  // Omit only the *mesh*. Its spot light is a sibling, never removed
  // or turned off. A second diagnostic isolates the whole stand-in.
  // For five hidden poses compare the same three images without the
  // provisional XR shell, not with any room geometry taken away.
  once("list.push('again');",`
      const root=find('night creatures').getObjectByName('lamp'),bulbs=[],lights=[];
      root.traverse(o=>{
        if(o.isMesh&&o.material.isMeshBasicMaterial&&o.geometry.parameters?.radius===.06)bulbs.push(o);
        if(o.isSpotLight)lights.push(o);
      });
      check(bulbs.length===1&&lights.length===1&&lights[0].parent===bulbs[0].parent,'wrong bulb');
      const bulb=bulbs[0],lamp=lights[0],pos=o=>o.matrixWorld.elements.slice(12,15);
      check(bulb.children.length===0,'unexpected bulb children');
      s.source={bulb:pos(bulb),root:pos(root),light:pos(lamp),power:lamp.intensity};
      list.push('pursuer','bulb');
      if(draw.drawn)list.push('clearPursuer');
      if(${mode==='dark'}&&${JSON.stringify(compareShell)}.includes(step)){
        check(r.phase==='night'&&r.hide.on&&r.hide.i===19,'not in H20');
        list.push('slot','slotPursuer','slotBulb');
      }
      list.push('again');`);
  once('counter.begin(false);',`
          if(mode.startsWith('slot'))mask(find('xr hide'),undo);
          if(/bulb$/i.test(mode))mask(bulb,undo);
          if(/pursuer$/i.test(mode)){
            const parts=X.leaveOut(1,true);
            undo.push(()=>check(X.leaveOut(1,false)===parts,'restore Lamplighter'));
            s.parts??=parts;check(parts>0&&s.parts===parts,'Lamplighter not isolated');
          }
          check(lamp.intensity===s.source.power,'lamp changed');
          counter.begin(false);`);
  assert(!/\.(stand|put|place|startNight|setSource|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  return {...a,code,program:sha(code),catchDelay:0,enemy:1,slots:mode==='dark'?compareShell:[]};
}
export const managed=m=>schedule(m,{eye:640,letters:true});
export function plans(){
  const cases={},list={};
  for(const mode of order){
    const p=list[mode]=managed(mode);
    const {query,eye,commands,code,program,marks,rows,last,caught,ages=[]}=p;
    eq(query,{mode:'live',tier:'quest',seed:12,sound:0,xrlight:'right'});
    eq([commands,program,eye],[hash(rows),sha(code),640]);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  for(const key of ['probe','read','wait'])isolate(list.dark,list[key]);
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),all=Object.entries(doc.cases);
  for(const [name,p] of all)console.log(name,p.packets,p.last,p.marks.length,p.commands,p.program);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),all.length,
    all.reduce((s,[,p])=>s+p.marks.length,0),all.reduce((s,[,p])=>s+p.packets,0));
}
