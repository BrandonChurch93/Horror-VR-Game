// R685. The normal controller recording from title. All diagnostic
// omissions are AFTER the moving player view and before an exact redraw.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {record,driver,init} from './valve-glance-live.mjs';
import {followCatch} from './impact-live.mjs';
import {hash,sha,hz,rules} from './listener-walk.mjs';
import {route,seed,order,pictures,isolate,contacts} from './diorama-route.mjs';

const eq=assert.deepStrictEqual;
const cut=Math.round((rules.stage.catch.turn+rules.stage.catch.face)*hz);
const ages=[1,6,12,22,42,cut,cut+1];
const through=[4726,4801,5041,5071];

export function schedule(mode,options={}){
  const tape=route(mode),marks=options.marks??pictures[mode],caught=!!contacts[mode];
  eq(marks,pictures[mode].filter(k=>marks.includes(k)));
  eq(marks.at(-1),tape.timeline.at(-1).k);
  const a=record(tape,mode,marks,true,false,caught,{eye:640,...options});
  // Step 4801 is a search from hiding on the long wait, but already
  // contact OUTSIDE on the early exit. Never unmask an absent shell.
  const slots=['still','lean'].includes(mode)?through.filter(k=>marks.includes(k)):[];
  assert(slots.every(k=>k<tape.opts.exit));
  return statueRecording(a,tape,caught,slots);
}

// Reuse the exact H16 observer for a continuation of the same night.
export function statueRecording(a,tape,caught,slots){
  eq(tape.seed,seed);
  let code=a.code;
  const once=(x,y)=>{eq(code.split(x).length,2,x);code=code.replace(x,()=>y);};
  once('first.seed===666','first.seed==='+seed);
  once("q.id==='listener'","q.id==='statue'");
  once('sound:n.sounds,hidden:',`sees:c.sees,knows:c.knowsHide,direct:c.eP,freeze:c.lit,
      guardNode:n.P.node,open:n.hideOpen[15],pace:n.P.mode,lit:n.playerLit(),exit:n.P.exiting,
      cast:n.C.map(o=>({id:o.id,awake:o.awake,mode:o.mode,at:n.posOf(o),
        node:o.node,sees:o.sees,knows:o.knowsHide,heard:o.heardAt,heardHide:o.heardHide,
        path:o.dP,direct:o.eP})),sound:n.sounds,hidden:`);
  once('r.actors?.[2]?.mode','r.actors?.[0]?.mode');
  once('X.headIn(2,64,64)','X.headIn(0,64,64)');
  once('head:rail?null:X.headIn(2,eye,eye)?.map(ranges)??null,',
    'actor:0,head:X.headIn(0,eye,eye).map(ranges),');
  once("if(t.phase==='night'){\n      const list=['held'];",
       "if(t.phase==='night'||t.phase==='caught'){\n      const list=['held'];");
  once("list.push('again');",`
      const root=find('night creatures').getObjectByName('statue'),head=root.getObjectByName('head');
      check(head.isBone&&head.parent.name==='neck','Statue head');
      const pose=o=>o.matrixWorld.elements.slice();
      s.drawnPose={feet:pose(root),head:pose(head),neck:pose(head.parent)};
      check(!draw.drawn,'tablet was not asked for');
      list.push('pursuer');
      if(draw.board)list.push('barePursuer');
      if(${JSON.stringify(slots)}.includes(step)){
        check(r.phase==='night'&&r.hide.on&&r.hide.i===15&&!r.veil.dark,'wrong opening');
        list.push('slot','slotPursuer');
      }
      list.push('again');`);
  once('counter.begin(false);',`
          if(mode.startsWith('slot'))mask(find('xr hide'),undo);
          if(/pursuer$/i.test(mode)){
            const parts=X.leaveOut(0,true);
            undo.push(()=>check(X.leaveOut(0,false)===parts,'restore Statue'));
            s.parts??=parts;check(parts>0&&s.parts===parts,'isolate Statue');
          }
          counter.begin(false);`);
  assert(!/\.(put|stand|place|setSource|startNight|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  eq([a.commands,a.last,cut],[tape.commands,tape.timeline.at(-1).k,84]);
  const p={...a,slots,code,program:sha(code),catchDelay:0,enemy:0,diorama:true};
  return caught?followCatch(p,ages):p;
}
export function plans(){
  const cases={},base=route('still');
  for(const mode of order){
    const p=schedule(mode);
    const {query,eye,commands,code,program,marks,rows,ages=[],last,caught}=p;
    eq([query,eye,commands,program],[{mode:'live',tier:'quest',seed:9,sound:0,xrlight:'right'},640,hash(rows),sha(code)]);
    if(mode!=='still')isolate(base,p,mode);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans();
  for(const [name,v] of Object.entries(doc.cases))
    console.log(name,v.packets,v.last,v.marks.length,v.commands,v.program);
  console.log('Programs',sha(JSON.stringify(doc)+'\n'));
}
