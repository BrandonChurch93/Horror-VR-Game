// Alternate motion studies share the playable office chair's geometry.
import * as T from 'three';
import {BODY_HZ as hz} from '../../src/core/time.js';
import {duration,radius,sides,stroke} from '../../src/game/chair-model.js';
export {chair,duration,radius,sides,slot,stroke} from '../../src/game/chair-model.js';

const pitch=2*Math.PI/sides,chord=2*radius*Math.sin(pitch/2);

// Roll a polygon exactly on its lowest edge or vertex. The pivot stays
// still on the floor until the next edge touches, even between frames.
// Restrained wheels settle before the spring-loaded saddle returns.
export function pose(model,home,age){
  const {root,upper,wheels}=model;
  const pulse=(peak,end)=>{
    if(age<=0||age>=end)return 0;
    return age<peak?1-(1-age/peak)**2:1-T.MathUtils.smootherstep(age,peak,end);
  };
  const turn=T.MathUtils.degToRad(47)*pulse(.46*hz,duration);
  const roll=stroke*pitch*pulse(.32*hz,1.47*hz);
  const support=Math.round(roll/pitch),delta=roll-support*pitch;
  const distance=support*chord+radius*Math.sin(delta),lift=radius*(Math.cos(delta)-1);
  root.position.set(home.x,home.y+lift,home.z-distance);
  upper.rotation.y=home.rot+turn;
  for(const w of wheels)w.rotation.x=-roll;
  root.updateWorldMatrix(true,true);
  return {turn,roll,distance,lift,support};
}
export function when({session,b},alpha=0){
  const last=session.story.findLast(e=>e.type==='bump'&&e.what==='N30');
  return last?Math.max(0,b.steps-1-last.t*hz+alpha):null;
}
export function instead(q,model,inspect){
  const {pool:{api},things}=q,stock=api.copyAt('N30'),age=when(q);
  if(!stock.shown||stock.kind!=='clatter'||stock.room!=='office'||model.root.parent||
    (age===null)!==(stock.turn[2]===0))throw Error('Unexpected office chair placement');
  try{
    api.showCopy('N30',false);
    if(api.copyAt('N30').shown)throw Error('N30 did not clear');
    things.group.add(model.root);
    return inspect({...q,model,stock,age,...pose(model,stock.home,age??0)});
  }finally{
    model.root.removeFromParent();api.showCopy('N30',true);
  }
}
