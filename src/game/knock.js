// Both the sliding carrier and its pickup target settle on this step.
export const CART_TIP_STEPS = 34;

// A new cooldown stamp means the simulation accepted a noise. The
// meshes consume that decision, never issue a second sound or hunt.
// Advance once per body step and sample the same pose for both eyes.
export function animateKnock(model,index){
  let stamp,age,previous,shown;
  function reset(){
    stamp=age=previous=shown=0;
    model.pose(0);
  }
  function step(knocks){
    if(knocks[index]!==stamp){
      stamp=knocks[index];
      age=0;
    }
    previous=age;
    if(stamp&&age<model.duration)age++;
  }
  function show(alpha=1){
    const frame=previous+(age-previous)*alpha;
    if(frame===shown)return;
    shown=frame;
    model.pose(frame);
  }
  reset();
  return {reset,step,show};
}
