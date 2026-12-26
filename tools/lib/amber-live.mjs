// R714. Two ordinary starts, same player, one extra right trigger.
// Only a stopped, bracketed redraw omits the mesh, bulb, light or XR lining.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz,rules} from './listener-walk.mjs';
import {driver,init,record} from './valve-glance-live.mjs';
import {watchLamp,compareShell} from './lattice-live.mjs';
import {followCatch} from './impact-live.mjs';
import {route,order,seed} from './amber-route.mjs';
const eq=assert.deepStrictEqual;
const cut=Math.round((rules.stage.catch.turn+rules.stage.catch.face)*hz);
export const ages=[1,6,12,17,22,42,cut,cut+1];
const shared=[1824,1885,2076,3000,3001,3300,3301,3316,3331,3346,3361,3376,3391,3451,3452,3465,3466];
const under=[3541,3571,3601,3631,3691,3751,3976,4051];
export const pictures={dark:[...shared,...under],light:shared};
const withoutShell=[3571,3601,3631,3691,3751];
const withoutSpot=[3000,3001,3300,3301,3316,3331,3346,3361,3376,3391,3571,3601,3631];
export function schedule(mode){
  const marks=pictures[mode],caught=mode==='light';
  // Split BOTH input tapes at the same boundaries, including the exact
  // stop on contact. No extra controller samples during the lunge.
  const tape=route(mode,{marks:pictures.dark});
  eq([tape.labels.empty,tape.labels.corner,tape.labels.dash,tape.labels.take,tape.labels.stop,cut],
     [1824,2076,3301,3452,4051,84]);
  const a=record({...tape,lattice:true},mode,marks,true,false,caught,{eye:640,letters:true});
  eq(a.last,a.timeline.at(-1).k);
  const observed=watchLamp(a),slots=caught?[]:withoutShell,spot=withoutSpot.filter(k=>marks.includes(k));
  let code=observed.code;
  function once(x,y){
    eq(code.split(x).length,2,x);code=code.replace(x,()=>y);
  }
  // Change only this test's generated observer. Earlier H20 tests and
  // their recorded program hashes must still reproduce byte for byte.
  once('first.seed===12','first.seed==='+seed);
  once('open:n.hideOpen[19],',`open:n.hideOpen[1],other:n.hideOpen[0],
      flash:n.P.flash,tablet:n.P.tablet,own:n.P.own,dockLight:n.roomLitEff(s.R.dock),
      grace:c.graceUntil,ray:[c.px,c.py,n.P.px,n.P.py],
      cast:n.C.map(o=>({id:o.id,awake:o.awake,mode:o.mode,at:n.posOf(o),
        node:o.node,sees:o.sees,knows:o.knowsHide,heard:o.heardAt,heardHide:o.heardHide,
        path:o.dP,direct:o.eP})),`);
  once('inner:w.inner,','inner:w.inner,van:w.grips.given.H2,');
  once(JSON.stringify(compareShell)+'.includes(step)',JSON.stringify(slots)+'.includes(step)');
  once("r.hide.i===19,'not in H20'","r.hide.i===1,'not in H2'");
  once("list.push('again');",`
      s.source.visible=root.visible;
      if(${JSON.stringify(spot)}.includes(step))list.push('noSpot');
      list.push('again');`);
  // A different subtraction to the bulb-only one. Leave the visible
  // filament and all geometry alone, and mute only the hooded spot.
  once("if(/bulb$/i.test(mode))mask(bulb,undo);",`
          if(mode==='noSpot')mask(lamp,undo);
          if(/bulb$/i.test(mode))mask(bulb,undo);`);
  new Function('return '+code);
  const p={...observed,slots,spot,points:[[1763,3.5,3.533333333333333],[2076,7.4,4],
    [3391,3.8,4+37*rules.player.run/hz]],code,program:sha(code)};
  return caught?followCatch(p,ages):p;
}
export function isolate(dark,light){
  eq([dark.mode,light.mode,dark.last,light.last],['dark','light',4051,3466]);
  eq(light.timeline,dark.timeline.slice(0,light.rows.length));
  eq(light.query,dark.query);
  const changed=[];
  for(const {i,k} of light.timeline){
    const x=structuredClone(light.rows[i]),y=dark.rows[i];
    if(x.right.buttons[0]!==y.right.buttons[0]){
      eq([x.n,x.right.buttons[0],y.right.buttons[0]],[1,1,0]);
      x.right.buttons[0]=0;changed.push(k);
    }
    eq(x,y,'unmatched control at '+k);
  }
  eq(changed,[3301]);
  return changed;
}
export function plans(){
  const cases={},list={};
  for(const mode of order){
    const p=list[mode]=schedule(mode);
    const {query,eye,commands,code,program,marks,rows,ages=[],last,caught}=p;
    eq([query,eye,commands,program],[{mode:'live',tier:'quest',seed:7,sound:0,xrlight:'right'},640,hash(rows),sha(code)]);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  isolate(list.dark,list.light);
  return {driver,init,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans();
  for(const [name,p] of Object.entries(doc.cases))console.log(name,p.packets,p.marks.length,p.last,p.commands,p.program);
  console.log('Programs',hash(doc));
}
