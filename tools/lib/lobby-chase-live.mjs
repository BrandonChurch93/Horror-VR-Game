// R649. One independent start per visit. The first stereo image is the
// moving picture. Every comparison uses that pose at zero elapsed time.
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {driver,init,record,plans as earlier} from './valve-glance-live.mjs';
import {tape,original} from './lobby-chase-route.mjs';
import {gripOffset} from './tree-xr-route.mjs';
import {hash,sha} from './listener-walk.mjs';
const eq=assert.deepStrictEqual;

// Split constant-input packets, never interpolate recorded player state.
// The control still runs the original long packet. Its first rendered
// catch is 55 lunge steps in; the fine visits end exactly at contact.
const matched=[2669,2672,2675,2678,2681,2684,2687,2690,2693,2696,2711,2726,2741,2756,2760,2761];
const split=[3453,3454,4116,4117,4290,4291,4365,4366];
const samples={
  probe:[2640],
  control:[2640,2756,2761],
  straight:[2387,2541,2613,2631,2634,2640,2641,2642,2654,2660,2663,2666,
    2678,2684,2693,2696,2711,2726,2741,2756,2760,2761],
  look:[2641,2666,...matched],
  reach:[2760,2761],
  quiet:[2291,2907,3261,3283,3303,3304,3305,3362,3381,3401,3453,3454,3761,
    4116,4117,4169,4242,4266,4267,4272,4278,4282,4283,4284,4290,4291,4338,
    4365,4366,4383,4413,4518],
  warn:[2640,2641,2642,2654,2660,2663,2666,...matched],
  expiry:[3303,3304,3305,3362,3381,3401,3453,3454,3761]
};
export const modes=Object.keys(samples);
export const delay={control:55,straight:0,look:0,reach:22,warn:0};

// A tracked head turn does not swing the controllers. With both hands
// held in their original poses the trigger at the empty rail is simply
// too far away. Replay just the left hand nearer; no new button press,
// turn, light movement, step or camera read to steer by.
function reachRail(row,label,quiet){
  const forward=quiet?{turn1:.2,turn2:.4,turn3:.6,turn4:.8,turn5:1}:
    {turn5:.2,turn6:.4,turn7:.6,turn8:.8,turn9:1};
  const t={...forward,press:1,release:1,back1:.8,back2:.6,back3:.4,back4:.2}[label];
  if(!t)return row;
  const left=structuredClone(row.left);
  eq(left.rot,[0,0,0,1]);
  const a=gripOffset('left');
  left.pos=[-.2+.46*t,1.21,-.24+.06*t].map((x,i)=>Math.fround(x-a[i]));
  return {...row,left};
}

export function input(mode){
  assert(modes.includes(mode));
  const hand=mode==='warn'||mode==='expiry',quiet=mode==='quiet'||mode==='expiry';
  const src=tape(quiet?'quiet':['look','reach','warn'].includes(mode)?'look':'straight');
  if(mode==='control'||mode==='probe')eq(src.commands,original);
  const cuts=mode==='straight'?matched:quiet?split:[];
  const rows=[],timeline=[];
  for(const [i,r] of src.rows.entries()){
    const t=src.timeline[i],end=t.k;
    let start=end-r.n;
    for(const k of [...cuts.filter(x=>x>start&&x<end),end]){
      const more=mode==='reach'&&k===2761?delay.reach:0;
      timeline.push({k:k+more,i:rows.length,label:k===end?t.label:''});
      const packet=hand?reachRail(r,t.label,quiet):r;
      rows.push({...packet,n:k-start+more});start=k;
    }
  }
  if(!cuts.length&&mode!=='reach'&&!hand)eq(rows,src.rows);
  return {...src,mode,chase:true,rows,timeline,source:src.commands,commands:hash(rows)};
}

export function inspect(X,G,check,ranges,counter,eye){
  const find=name=>{
    const a=[...window.__motionScenes].map(s=>s.getObjectByName(name)).filter(Boolean);
    check(a.length===1,'expected one '+name+' found '+a.length);return a[0];
  };
  const board=find('xr words prompt'),actor=find('night creatures').getObjectByName('listener');
  const rooms=find('rooms'),scene=board.parent;
  check(scene.isScene&&actor.isGroup,'scene');
  function mask(q,undo){
    q?.traverse(m=>{
      if(!m.isMesh)return;
      const old=m.layers.mask;undo.push(()=>{m.layers.mask=old;});m.layers.set(31);
    });
  }
  function shapes(){
    const list=[];
    actor.traverse(m=>{
      if(!m.isMesh)return;
      const {width,height,depth,radius}=m.geometry.parameters;
      list.push({world:m.matrixWorld.toArray(),bounds:radius?[radius]:[width,height,depth],shown:m.visible});
    });
    return list;
  }
  return async function read(r,t,step,live,probe,draw){
    const stamp=JSON.stringify(G.night()),frames=[],key=new Map();
    const s={index:r.i,label:'step-'+step,step,clock:r.clock,draw,frames,
      head:X.headIn(2,eye,eye).map(ranges),rig:shapes(),shown:actor.visible};
    check(!draw.drawn&&s.rig.length===9,'tablet or different Listener');
    function save(mode,f,p,draws){
      const a=f.state;
      for(const v of [a,p.state])check(v.step===r.clock&&v.counts.pictures===a.counts.pictures&&
        v.game.steps===step&&v.phase===r.phase&&v.views===2&&v.words.prompt===r.prompt&&
        v.catch?.steps===t.catch?.steps&&v.way.pulses===r.pulses,'time moved '+mode);
      check(draws.error===0&&draws.canvas>0&&!draws.skipped&&!draws.omit,'incomplete eyes '+mode);
      const copy=key.get(f.url)??null;
      frames.push({mode,frame:a.counts.pictures,gl:p.eyes,draws,copy,url:copy?null:f.url});
      if(!copy)key.set(f.url,mode);
    }
    save('live',live,probe,r.draws);
    check(r.count===live.state.counts.pictures,'not the live draw');
    async function take(mode){
      const undo=[];
      try{
        if(/^(bare|open)/.test(mode))mask(board,undo);
        if(mode.startsWith('open')){
          // A geometric control, not a player view. Include the render
          // batches, otherwise the room could still be drawn by a join.
          mask(rooms,undo);mask(scene.getObjectByName('joined'),undo);
          mask(scene.getObjectByName('greybox'),undo);mask(scene.getObjectByName('props'),undo);
        }
        if(/enemy$/i.test(mode)){
          const k=X.leaveOut(2,true);
          undo.push(()=>check(X.leaveOut(2,false)===k,'restore Listener'));
          s.parts??=k;check(k>0&&k===s.parts,'changed Listener');
        }
        counter.begin(false);
        const [f,p]=await Promise.all([X.picture('image/png'),X.probe()]);
        save(mode,f,p,counter.read());
        return p.eyes;
      }finally{for(const fn of undo.reverse())fn();}
    }
    let a=await take('held'),b=await take('enemy');
    if(draw.board){a=await take('bare');b=await take('bareEnemy');}
    // Is it behind scenery? Only pay for this pair if a projected
    // head has no image difference at all in an eye with text removed.
    if(r.game.phase==='free'&&r.phase==='night'&&
       s.head.some((runs,j)=>runs.length&&a[j].hash===b[j].hash)){
      await take('open');await take('openEnemy');
    }
    await take('again');
    check((frames[1].copy??'held')===frames.at(-1).copy,'restore failed '+step);
    check(stamp===JSON.stringify(G.night()),'night changed');
    return s;
  };
}

export function schedule(mode,options={}){
  const p=input(mode),marks=options.marks??samples[mode];
  const caught=marks.at(-1)===2761&&Object.hasOwn(delay,mode);
  const result=record(p,mode,marks,true,false,caught,options,inspect);
  if(caught)eq(result.timeline.at(-1).k,2761+delay[mode]);
  return {...result,catchDelay:caught?delay[mode]:null};
}
// Limit the bytes coming back from the managed volume, not the eye
// resolution. Retain all controller packets, including unpictured ones.
// Keep a full sweep of the voluntary look when the warning is active.
const sweep=[2666,2678,2684,2693,2696,2711,2726,2741,2756,2760,2761];
const capture={
  straight:[2387,2541,2634,2641,2660,2663,2666,2696,2741,2756,2760,2761],
  look:[2641,...sweep],
  quiet:[2291,2907,3304,3381,3761,4116,4117,4242,4266,4267,4282,4283,
    4291,4365,4366,4413,4518],
  expiry:[3303,3304,3381,3453,3454,3761]
};
export const managed=mode=>schedule(mode,{eye:640,letters:true,marks:capture[mode]});
export function plans(){
  eq(sha(JSON.stringify(earlier(true))+'\n'),'f542b53842e4a5701c5d51880def43e34d459cd82351275688ffa8e87805e652');
  const cases={};
  for(const mode of modes){
    const {query,eye,commands,code,program,marks,rows,last,caught}=managed(mode);
    eq([query.mode,query.tier,query.seed,query.sound],['live','quest',666,0]);
    cases[mode]={query,eye,commands,code,program,marks,packets:rows.length,last,caught};
  }
  eq(managed('straight').rows.slice(0,81),managed('look').rows.slice(0,81));
  eq(managed('straight').rows.map(r=>r.n),managed('look').rows.map(r=>r.n));
  for(const [key,ref] of [['warn','look'],['expiry','quiet']]){
    const q=managed(key),base=managed(ref).rows.slice(0,q.rows.length);
    const reset=q.rows.map((r,i)=>({...r,left:{...r.left,pos:base[i].left.pos}}));
    eq(reset,base);assert.notEqual(q.commands,hash(base));
  }
  return {init,driver,cases};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const spec=plans();
  for(const [key,p] of Object.entries(spec.cases))console.log(key,p.packets,p.last,p.marks.length,p.commands,p.program);
  console.log('Programs',sha(JSON.stringify(spec)+'\n'));
}
