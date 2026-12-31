// R722. Three independent Night 1 visits. Select displays in advance.
// No position, actor, light state or hiding result is fed to the game.
// node tools/lib/clasp-live.mjs
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,hz,per} from './listener-walk.mjs';
import {driver,init} from './valve-glance-live.mjs';
import {recordEnding} from './daybreak-live.mjs';
import {markPackets} from './trolley-pass-play.mjs';
import {first,start} from './turnkey-after.mjs';
import {schedule as quiet} from './turnkey-live.mjs';
import {play} from './turnkey-play.mjs';
import {route,order,before,inspect} from './clasp-route.mjs';
export {order,first,start,before};
const eq=assert.deepStrictEqual;
export const ends={
  run:{offer:38381,entry:38446,last:38461,time:641,enemy:2,who:'listener'},
  sneak:{offer:38897,entry:39016,last:39046,time:650.75,enemy:0,who:'statue'},
  beam:{offer:38970,entry:39031,last:43186,time:719.75,enemy:0,who:null}
};
// The encounter, near passes and last step of the night are sampled
// independently of the 60 Hz movement and 4 Hz decisions.
const sight={
  run:[38326],
  sneak:[38855,38986],
  // 39106 is the rules boundary, not a display in the original tape.
  // Inserting one there advances the headset's recenter by 15 steps.
  // Observe the original display instead and check 39106 in the trace.
  beam:[38210,38431,38626,38761,38831,38926,39121,39181,39361,39421,39661,39901,40801]
};
// Same decision logs. Only the two post-repair use bits changed.
export const traces={
  run:['d858a959f82265c19332f8a52292f5da88d5db69c6e4259323dfab848b781a3b',
       'b8999fd16c244b45cb8da51faa7b0f67339c0ad6502cc59e0bcc224eb4c55d8b'],
  sneak:['b07d427d2577b7e3171404f2938972777ab901d08f8f50542d8f5b77e620e67b',
         '0bc9ec8f99bfd2688f01eedbaacc46dcb355616e79a846748c0a01610229d260'],
  beam:['ce6f103512c265148d99a3e8873f35a6af94c3e58f3fae9045139b5efbd52267',
        'df64cd307d6fa0e02480da1880e1592d05d39f7590541eae5906f031224b4b7a']
};
export function schedule(mode){
  assert(order.includes(mode));
  const raw=route(mode),prior=quiet('sneak'),l=raw.labels;
  const {offer,entry,last,enemy}=ends[mode];
  const samples=['arrive','grasp','pull100','pull199','limit'].map(s=>l['H17-'+s]);
  const marks=[...new Set([...sight[mode],offer,...samples,entry,last-1,last])].sort((a,b)=>a-b);
  const p=markPackets(raw,marks);
  eq(p.timeline.slice(0,first),prior.timeline);
  // recordEnding truncates to the last moving packet and then releases
  // both grips. A new trigger comes only after a full second on title.
  const a=recordEnding(p,mode,marks,{eye:640,letters:true},last,prior.rows,enemy);
  eq(a.timeline.slice(-2).map(t=>t.k),[last-1,last]);
  eq(a.timeline[first-1].k,start);
  eq([a.extra.at(-2).n,a.extra.at(-2).left.buttons[0],a.extra.at(-1).left.buttons[0]],[0,1,0]);
  let code=a.code;
  function once(x,y){eq(code.split(x).length,2,x);code=code.replace(x,()=>y);}
  once('first.seed===666','first.seed===7');
  once('sound:n.sounds,hidden:',`sees:c.sees,knows:c.knowsHide,direct:c.eP,guardNode:n.P.node,
      open:n.hideOpen[1],other:n.hideOpen[0],staff:n.hideOpen[5],lid:n.hideOpen[16],
      flash:n.P.flash,tablet:n.P.tablet,own:n.P.own,dockLight:n.roomLitEff(s.R.dock),
      grace:n.C[1].graceUntil,ray:[n.C[1].px,n.C[1].py,n.P.px,n.P.py],
      cast:n.C.map(o=>({id:o.id,awake:o.awake,mode:o.mode,at:n.posOf(o),
        node:o.node,sees:o.sees,knows:o.knowsHide,heard:o.heardAt,heardHide:o.heardHide,
        path:o.dP,direct:o.eP})),sound:n.sounds,hidden:`);
  once('inner:w.inner,','inner:w.inner,lid:w.grips.given.H17,');
  once('wheel:t.fix.pieces.J4,',`cupboard:t.fix.pieces.J9,phone:t.fix.pieces.J2,
      cabinet:b.steps>=31696?t.fix.pieces.J7:null,`);
  new Function('return '+code);
  return {...a,code,program:sha(code),watchRail:true};
}
export function plans(){
  const cases={};
  for(const mode of order){
    const p=schedule(mode),{query,eye,commands,code,program,marks,rows,last,caught,extra}=p;
    eq([query,eye,commands,program,hz,per],
       [{mode:'live',tier:'quest',seed:7,sound:0,xrlight:'right'},640,hash([...rows,...extra]),sha(code),60,15]);
    eq(hash(rows.slice(0,first)),before);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+extra.length,last,caught};
  }
  return {driver,init,cases};
}
export async function rehearsal(api,p){
  // Reference hashes are from the unsplit physical program. A display
  // split must not change even one body step, rule input, or actor.
  const v=await play(api,{...p,commands:hash(p.rows)}),u=inspect(v),s=v.summary;
  const {offer,entry,last,time,who}=ends[p.mode];
  eq([u.body,u.rules],traces[p.mode],p.mode+' unsampled vs sampled');
  eq([u.offer,u.firstOffer,s.steps,s.t,s.calls,s.result.caughtBy],
     [offer,offer,last,time,Math.ceil(last/per),who]);
  eq(u.changes.map(([k,,phase])=>[k,phase]),[[entry,'entering'],...p.caught?[]:[[39106,'hidden']]]);
  eq(v.events.filter(e=>e.type==='fixed').map(e=>[e.job,e.t]),[['J9',314.5],['J2',359.5],['J7',632.75]]);
  return {v,u};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const doc=plans(),{engine}=await import('./dock-throw-replay.mjs'),{api}=await engine(),result=[];
  console.log('Programs',hash(doc));
  for(const m of order){
    const p=schedule(m),{u}=await rehearsal(api,p);
    console.log('Tape',m,p.rows.length,p.extra.length,p.marks.length,p.commands,p.program,JSON.stringify(u));
    result.push(u);
  }
  console.log('Rehearsal',hash(result));
}
