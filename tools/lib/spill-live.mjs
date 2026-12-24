// R673. An unchanged game. Nothing after the title trigger except Touch
// Plus packets, clocked pictures and observers. The gap exit is not a save.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {hash,sha,per,hz} from './listener-walk.mjs';
import {driver,init} from './valve-glance-live.mjs';
import {witness} from './relay-office-live.mjs';
import {schedule as old,plans as previous} from './chiller-live.mjs';
import {watchLever} from './fuse-live.mjs';
import {prefix,through,journey,sampled} from './spill-route.mjs';

const eq=assert.deepStrictEqual;
export const options={sprint:{},later:{wait:600},shallow:{pace:'sneak',depth:.005},
  restore:{pace:'sneak'},walk:{pace:'walk'}};
export const contact={sprint:18826,later:19171};
export const pictures={
  probe:[4384],
  sprint:[18390,18661,18735,18780,18810,18820,18825,18826],
  later:[18991,19080,19140,19155,19170,19171],
  shallow:[21741,21981,22216,22356,22403],
  restore:[7964,17476,17477,17537,17584,17604,17610,17611,17626,17671,17750,
    18390,19380,20041,20505,21300,21701,21741,21981,22215,22216,22312,22356,22357,22403],
  walk:[20103,20143,20611,20758,20805]
};
export const order=Object.keys(pictures);
export const tests=['sprint:18780:18825:18826','later:19170:19171',
  'shallow:21741:22403','restore:17537:17610:17671:21741:22216:22356:22357:22403','walk:20805'];
const merge=(...a)=>[...new Set(a.flat())].sort((a,b)=>a-b);
// Equal packet boundaries until the earlier of the two contacts.
const rush=merge(pictures.sprint,pictures.later.map(k=>k-600));
const quiet=merge(pictures.restore,pictures.shallow);
export function marked(mode){
  const opts=options[mode];assert(opts);
  if(contact[mode])return sampled(opts,rush.map(k=>k+(opts.wait??0)));
  // After each press, display two ordinary release frames before the
  // long idle packet. Otherwise a due camera exposure can first reach
  // the three-picture limiter in the middle of a held layer comparison.
  // No extra game time, camera API call or alteration of the moving frame.
  const {readBack,nextCamera}=journey(opts).labels;
  const cuts=merge(opts.pace==='sneak'?quiet:pictures.walk,
    [readBack+1,readBack+2,nextCamera+1,nextCamera+2]);
  return sampled(opts,cuts);
}
export function schedule(mode,opts={}){
  if(mode==='probe')return old(mode,opts);
  const selected=opts.marks??pictures[mode],caught=Object.hasOwn(contact,mode);
  eq(selected,pictures[mode].filter(k=>selected.includes(k)));
  const p={...marked(mode),chase:caught,lattice:false,watchRail:true};
  eq(selected.at(-1),contact[mode]??p.last);
  const a=watchLever(witness(p,mode,selected,caught,opts));
  // The Listener head is the one measured here. Also record the patrol
  // and sight of every other actor on every simulation callback.
  let code=a.code;
  const once=(s,t)=>{eq(code.split(s).length,2,s);code=code.replace(s,()=>t);};
  once('first.seed===666','first.seed===12');
  once('sound:n.sounds,hidden:',`guardNode:n.P.node,open:n.hideOpen[19],gap:n.hideOpen[6],
      cast:n.C.map(o=>({id:o.id,awake:o.awake,mode:o.mode,at:n.posOf(o),
        node:o.node,sees:o.sees,knows:o.knowsHide,heard:o.heardAt,heardHide:o.heardHide,
        path:o.dP,direct:o.eP})),sound:n.sounds,hidden:`);
  assert(!/\.(stand|put|place|startNight|setSource|setPose|carry|feedAgain|lightOut|hideEye|handsOut)\(/.test(code));
  new Function('return '+code);
  return {...a,code,program:sha(code)};
}
export const managed=mode=>schedule(mode,{letters:true,eye:640});

export function controls({sprint,later,shallow,restore,walk}){
  const canonical=old('sprint',{letters:true,eye:640});
  for(const p of [sprint,later,shallow,restore,walk]){
    eq(p.rows.slice(0,434),canonical.rows);
    eq([hash(p.rows.slice(0,434)),p.timeline[433].k],[prefix,through]);
    const clicks=(button)=>p.timeline.slice(434).filter(t=>p.rows[t.i].left.buttons[button]).map(t=>t.k);
    eq(clicks(1),Array.from({length:8},(_,i)=>p.depart+46+i));
    eq(clicks(4),[17477,17538,...p.caught?[]:[p.labels.readBack]]);
    eq(clicks(5),p.caught?[]:[p.labels.nextCamera]);
    eq(p.rows.slice(0,p.timeline.find(t=>t.k===17558).i+1),
      restore.rows.slice(0,restore.timeline.find(t=>t.k===17558).i+1));
  }
  const tail=p=>p.rows.slice(p.timeline.find(t=>t.k===p.depart).i+1);
  eq(later.depart-sprint.depart,10*hz);
  const a=tail(sprint),b=tail(later);
  eq(a.slice(0,b.length),b);
  const same=structuredClone(restore.rows),changed=[];
  for(const {i,k} of restore.timeline){
    const x=same[i].left.pos,y=shallow.rows[i].left.pos;
    if(x[2]!==y[2]){
      changed.push(k);assert(k>21701&&k<restore.labels.backHandHome);
      assert(y[2]>x[2]&&y[2]-x[2]<.003001);x.splice(0,3,...y);
    }
  }
  eq(same,shallow.rows);assert(changed.includes(21741));
  return {common:hash(canonical.rows),delayed:b.length,sticks:hash(b),tip:[changed[0],changed.at(-1),changed.length]};
}
export function plans(){
  const cases={},list={};
  for(const mode of order){
    const p=list[mode]=managed(mode);
    const {query,eye,commands,code,program,marks,rows,last,caught,ages=[]}=p;
    eq(query,{mode:'live',tier:'quest',seed:12,sound:0,xrlight:'right'});
    eq([commands,program,eye],[hash(rows),sha(code),640]);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length+ages.length,last,caught};
  }
  controls(list);return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  eq(sha(JSON.stringify(previous())+'\n'),'ce28aab3595eb14c1a96760c15622142ab7d598f204f26dc42d03f91b85f8981');
  const doc=plans(),cases=Object.values(doc.cases);
  for(const [m,p] of Object.entries(doc.cases)){
    console.log(m,p.packets,p.last,p.marks.length,p.caught,p.commands);
    if(m==='probe')continue;
    const q=managed(m),{labels:l}=q;
    console.log('Route',m,q.legs.map(x=>x[1]).join(','),[l.backReach,l.backPressed,l.readBack,l.screen,l.nextCamera,l.secondScreen]);
  }
  for(const spec of tests){
    const [m,...s]=spec.split(':');eq(schedule(m,{marks:s.map(Number)}).rows,managed(m).rows);
  }
  console.log('Programs',sha(JSON.stringify(doc)+'\n'),cases.length,
    cases.reduce((s,p)=>s+p.marks.length,0),cases.reduce((s,p)=>s+p.packets,0));
}
