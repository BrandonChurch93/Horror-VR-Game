// R751. Same left-stick input, same head, one different release
// sample. Do the fast withdrawal and the stationary reach separately.
// node tools/lib/drawbar-wake.mjs [left|right]
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {prepare} from './caddy-route.mjs';
import {hash,hz,per} from './listener-walk.mjs';
import {visit} from './regrip-wake.mjs';
import {moving,paces} from './unhook-wake.mjs';
import {copy as prior} from './unhook-copy.mjs';
import {copy} from './drawbar-copy.mjs';
import {compare} from './drawbar-check.mjs';

const eq=assert.deepStrictEqual;
const point=(rows,s)=>rows.at(-1-4140+s);
export async function verify(pool,old,g,hand,late,pace){
  const rows=moving(late,pace),release=3285+Number(late);
  const {r,seen,record:v}=await compare(pool,old,g,hand,{rows,first:3256,last:3296,join:3284,
    n:16,extra:[3267,3269,3275,3278,3279,3280,release,release+7,release+8]});
  eq([v.before,v.after,v.vertical,v.rise],[207.362,36.401,[204.142,0],204.142]);
  eq(v.active,[3275,release+7,release+8-3275]);eq(v.count.between,600);
  for(const [s,pose] of seen){
    if(s<3284)eq(pose.held,false);
    if(s<3275)eq(pose.d,0);
    if(s===3269)eq([pose.distance,pose.offered,pose.button],[351,false,1]);
    if(s===3274)eq([pose.offered,pose.button,pose.curl>.9],[true,1,true]);
    if(s===3275)eq([pose.button,pose.curl,pose.mode],[0,0,'line up']);
    if(s===3279)eq(pose.mode,'down sleeve');
    if(s===release+8)eq([pose.d,pose.gap,pose.held],[0,0,false]);
  }
  eq(r.grabs,[3178,3284]);
  eq(r.throws.map(t=>[t.step,t.speed]),[[3256,0],[release,0]]);
  eq(r.landings.map(([s,,y])=>[s,y]),[[3267,1],[release,1]]);
  eq(v.noise.map(n=>n[0]),[3270,late?3300:3285]);
  eq(r.beats[3300/per].mode,late?'hunt':'patrol');
  const caught=pace==='run'?(late?58.5:60.25):pace==='step'&&late?58:null;
  eq(r.result?[r.result.caughtBy,r.result.endT]:null,caught?['listener',caught]:null);
  if(!caught)eq([r.steps,r.beats.at(-1).step/hz],[4140,68.75]);
  // Also keep the original, non-withdrawing route: its grace period,
  // noise locations, footfalls, chase and give-up events have their own
  // independent checks. Neither controller tape edits a creature.
  const stationary=await visit(pool,old,hand,late,pace);
  const same=await visit(pool,g,hand,late,pace);
  eq(same,stationary);
  for(const k of ['steps','frames','rules','grabs','throws','landings','result'])
    eq(v.run[k],same.record.run[k]);
  const hearing={hand,late,pace,release,heard:v.noise[1][0]/hz,mode:r.beats[3300/per].mode,
    retreat:same.record.back,end:caught,stationary:hash(same),moving:v};
  console.log('Chase',hand,pace,Number(late),hash(hearing),JSON.stringify(hearing));
  return hearing;
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const hands=process.argv[2]?[process.argv[2]]:['left','right'];
  const pool=await prepare(),old=await prior(),g=await copy();
  for(const hand of hands){
    assert(['left','right'].includes(hand));
    const routes=[];
    for(const pace of paces){
      const a=moving(false,pace),b=moving(true,pace);
      eq([point(a,3285).left.buttons[1],point(b,3285).left.buttons[1]],[0,1]);
      point(b,3285).left.buttons[1]=0;eq(a,b);
      for(const late of [false,true])routes.push(await verify(pool,old,g,hand,late,pace));
    }
    console.log('Hearing',hand,routes.length,hash(routes));
  }
}
