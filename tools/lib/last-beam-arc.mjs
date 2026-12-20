// R480. Precompute one mouse and keyboard tape, not a camera path.
// node tools/lib/last-beam-arc.mjs GAME
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {digest} from './locker-night.mjs';
import {model,simulate,hz,period} from './last-beam-plan.mjs';
import {sprint} from './last-beam-sprint.mjs';

const eq=assert.deepEqual,down=k=>['keydown',k],up=k=>['keyup',k];
export const arcDigest='bbd70c7231bff139850c8486629e951eaf49a1e1bb1099eda9dde25579817093';
export const arcLabel='Turning past the Lamplighter and running for the campaign tent';
export function arc(){
  const {commands,off,begin}=sprint(576);
  // Keep the same total mouse travel right, back left and down as in
  // the two sharp turns. Round cumulative distances, never each velocity.
  const tape=new Map(commands.filter(([k])=>k<begin||k>=begin+12*period));
  function group(i,...events){
    const k=begin+i;
    tape.set(k,[...tape.get(k)??[],...events]);
  }
  function sweep(at,steps,x,y=0){
    let a=0,b=0;
    for(let i=1;i<=steps;i++){
      const f=i/steps,u=f*f*(3-2*f),h=Math.round(u*x),v=Math.round(u*y);
      assert(h!==a||v!==b);
      // MouseEvent components are integers. Canonicalize rounded -0
      // here so the frame-by-frame comparisons need no special case.
      group(at+i-1,['mousemove',h-a||0,v-b||0]);
      a=h;b=v;
    }
    eq([a,b],[x,y]);
  }
  // S is already down. Sidestep while turning, then move forward.
  // Lean into the bend with A as the view comes back along the aisle.
  group(0,up('KeyZ'),down('ShiftLeft'));
  group(9,down('KeyD'));group(15,up('KeyS'));
  group(21,down('KeyW'));group(27,up('KeyD'));
  group(32,down('KeyA'));group(52,up('KeyA'));
  group(10*period,up('ShiftLeft'));
  group(11*period,up('KeyW'),down('KeyE'));
  sweep(0,36,714+714);
  sweep(36,27,-357-119);
  sweep(11*period,period,-25,219);
  const all=[...tape].sort(([a],[b])=>a-b);
  const keep=cmd=>cmd.filter(([k])=>k<begin||k>=begin+12*period);
  eq(keep(all),keep(commands));
  const on=cmd=>cmd.flatMap(([k,g])=>g.filter(e=>['KeyE','KeyF','ShiftLeft','Tab'].includes(e[1])).map(e=>[k,e]));
  eq(on(all),on(commands));
  eq([begin,all.length,all.filter(([k])=>k%period).length,digest(all)],[34560,265,72,arcDigest]);
  return {commands:all,off,begin};
}

if(process.argv[1]&&pathToFileURL(resolve(process.argv[1])).href===import.meta.url){
  const [dir,...args]=process.argv.slice(2);eq(args,[]);
  const tape=arc(),{commands,begin}=tape,m=await model(dir);
  try{
    const ref=simulate(m,sprint(576)),s=simulate(m,tape),u=begin/period+1;
    for(const [k,n] of Object.entries({traces:begin,beats:u,raw:u,senses:u})){
      eq(digest(s[k].slice(0,n)),digest(ref[k].slice(0,n)));
    }
    console.log('SIMULATION',digest(commands),commands.length,'groups',commands.flatMap(([,e])=>e).length,'events',
      'used',s.commands.length,'through',s.summary.t,JSON.stringify(s.summary.result));
    for(const b of s.beats.filter(b=>b.t>=begin/hz&&b.t<=581)){
      const {mode,seen,direct}=s.senses[b.body/period];
      console.log(b.t,...b.pose.slice(0,2),b.pose[3],b.pose[5],b.pose[6],mode,seen,+direct.toFixed(4),b.focus[2]);
    }
    console.log('Observed in model only',JSON.stringify(s.story.filter(e=>e.t>=571)),s.summary.changes.filter(c=>c[0]>=begin));
  }finally{m.pkg.site.clean();}
}
