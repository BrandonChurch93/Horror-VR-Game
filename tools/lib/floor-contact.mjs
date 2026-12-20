// R491: candidate measurements only. Nothing here drives the game.
// A held thing also has air=false. An unbroken thing can have the text
// "where it landed" while airborne. Neither one identifies contact.
import assert from 'node:assert/strict';

const eq=assert.deepEqual;
export const items={
  N3:{i:2,mode:'swing',hold:'hold',name:'Crate of empty bottles',takes:'bottles',kind:'shatter',
    room:'dock',home:[11.3,0,8.5],mark:[10.6,8.5],height:.3,choice:4,take:1071,before:1109,
    walk:[761,27,52],metres:52.5,flight:41},
  N7:{i:6,mode:'tins',hold:'tins-held',name:'Stack of paint tins',takes:'tins',kind:'clatter',
    room:'workshop',home:[38.7,0,7.7],mark:[39.4,7.7],height:.3377,choice:0,take:1021,before:1049,
    walk:[759,25,4],metres:51.5,flight:26},
  N12:{i:11,mode:'cart',hold:'cart-held',name:'Cleaning cart',takes:'spray bottles',kind:'clatter',
    room:'corridor',home:[15.6,0,10.55],mark:[15.6,11.25],height:.3,choice:2,take:958,before:989,
    walk:[707,17,63],metres:48.75,flight:29}
};

// Strict original distances, including rejection AT the limits.
export function within(code,metres){
  assert(Object.hasOwn(items,code));
  return Number.isFinite(metres)&&metres>=0&&metres<(code==='N3'?.15:.05);
}

// These are plan-view distances. For a drop the target is the position
// of the hand, NOT a prediction that can move with a faulty velocity.
export function range(code,hand,point,target){
  const horizontal=(x,z)=>Math.hypot(point[0]-x,point[2]-z);
  const travel=horizontal(hand[0],hand[2]),off=horizontal(...target);
  assert(Number.isFinite(travel));
  if(code==='N3')assert(travel>.1,'short throw');
  assert(within(code,off),'miss exceeds the original strict limit');
  return {travel,off};
}

// Rows contain observations at completed body steps, after opening only.
// Look for first contact, then a DIFFERENT time and the same 3D point.
// Ignore the object's display label, and never use a held or first
// pre-release pose to establish rest. Reject a slide or a second flight.
export function settle(code,rows){
  const {i}=items[code];
  let last=null,contact=null,confirmed=null,pause=null;
  for(const r of rows){
    const {step,holding,item:o}=r;
    eq([holding,o.code,o.i],[-1,code,i],'wrong or held item');
    assert(Number.isSafeInteger(step)&&step>0&&(!last||step>last.step),'stale step');
    assert([o.x,o.y,o.z].every(Number.isFinite),'invalid position');
    if(o.air===true){
      assert(!contact&&o.y>0,'air after contact or invalid height');
      if(last&&last.item.x===o.x&&last.item.z===o.z)pause??=step;
    }else{
      assert(o.air===false&&o.y===0,'no floor contact');
      if(!contact){
        assert(last?.item.air===true,'missing flight');
        contact=r;
      }else{
        const a=contact.item;
        eq([o.x,o.y,o.z],[a.x,a.y,a.z],'moved after contact');
        confirmed??=step;
      }
    }
    last=r;
  }
  assert(contact,'missing contact');
  assert(confirmed,'no later stationary reading');
  return {step:contact.step,point:[contact.item.x,0,contact.item.z],confirmed,pause};
}

// The reference comes from a separate grip-shut trip. Match its physical
// step, item and controller, not merely a numerically similar height.
export function anchor(code,open,hold){
  const {i,height}=items[code],t=open.thrown;
  const valid=a=>Array.isArray(a)&&a.length===3&&a.every(Number.isFinite);
  const close=(a,b)=>valid(a)&&valid(b)&&Math.hypot(...a.map((x,j)=>x-b[j]))<1e-7;
  assert(t&&valid(t.foot)&&valid(t.from),'missing release anchor');
  assert(hold&&hold.game.steps===open.game.steps&&hold.n===open.n,'missing or stale hold');
  eq([open.item.code,open.item.i,t.thing,open.game.holding,open.wish.grab],[code,i,i,-1,false]);
  const o=hold.item;
  eq([o.code,o.i,o.air,o.drawn,hold.game.holding,hold.wish.grab,hold.thrown],
    [code,i,false,'in the hand',i,true,null]);
  eq([open.item.tall,o.tall],[height,height]);
  const foot=[o.x,o.y,o.z],top=[o.x,o.y+height,o.z],centre=[o.x,o.y+height/2,o.z];
  assert(close(hold.left,open.left)&&close(open.left,t.from),'wrong controller');
  assert(close(hold.left,top)&&close(hold.heldAt,top)&&close(hold.carrier?.at,centre),'wrong held pose');
  assert(close(t.foot,foot)&&close(hold.intent.held,foot),'wrong release anchor');
  return foot;
}
