// R808. Reuse R807's shelf, both controller tapes and the full visit.
// Only the drawing of the empty working glove can differ. No runtime
// imports of this file, hand targets in the input or edits to the room.
import assert from 'node:assert/strict';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import {borrow} from './lib/knuckle-front.mjs';
import {sha,hash} from './lib/listener-walk.mjs';
import {monitor} from './mug-timber.mjs';

const eq=assert.deepStrictEqual;
const {sources,at,tag,xr,hands,experiment}=await borrow('../mug-rest',
  '94b8e261dfdfa302fdf32a19401359f79ff8323fad58a11ad814bbb8ebcacd87','sources,at,tag,xr,hands');
const {extend,watch}=await borrow('../mug-retake',
  '67a14f83f0f3a48ad88315af4d4f4b55474acbe8026fbe4153e53bd7e69fa068','watch');
export {extend};
const suffix='?r808palm',copies=new Map();
function derive(file,...edits){
  let src=sources.get(at(file+tag));
  assert(src);
  for(const [find,put] of edits){
    eq(src.split(find).length,2,find);src=src.replace(find,()=>put);
  }
  copies.set(at(file+suffix),src);
}
derive(xr,["from './hands.js"+tag+"'","from './hands.js"+suffix+"'"]);
const start='if (fact) {\n      if (!cup.on)';
const fingers='g.curl(ci + (C.curl[0] - ci) * w, cr + (C.curl[1] - cr) * w, cr + (C.curl[2] - cr) * w);';
derive(hands,[start,`// Only a stack set down on its board. The first pickup,
    // airborne releases, the report and other objects keep their old fit.
    const put = s.offer >= 0 ? body.makers[s.offer] : null;
    const open = put && put.code === C.code && put.moved && !put.broken && !put.air &&
      b.holding < 0 && !L.gripLost && body.cupTop(s.offer, put.x, put.z) === put.y;
    if (open) {
      // Prepare the existing level pose as the grip approaches from
      // above. No horizontal attraction: the pose remains relative to
      // the controller, never the shelf centre, the lamp or the camera.
      const dy = s.hand[1] - put.y - put.tall, r = C.crest.r;
      const d = Math.hypot(s.hand[0] - put.x, dy, s.hand[2] - put.z);
      cup.on = false; cup.side = 0; cup.vs = -1;
      cup.u = Math.min(1, (3.5 * r - d) / (2.5 * r), (dy + r) / (.75 * r));
      if (cup.u <= 0) return cupRest();
      cup.ry = copyAt(C.code).turn[0];
      cup.off = [0, Math.max(0, -dy), 0];
    } else `+start],
  ['if (!cup.on) { cup.u = Math.max(0, cup.u - 1 / C.ease);',
   'if (!open && !cup.on) { cup.u = Math.max(0, cup.u - 1 / C.ease);'],
  [fingers,'if (open) g.curl(ci, cr, cr); else '+fingers]);
const load='let s;export function initialize(x){s=x}export function load(u,c,n){return s.has(u)?{format:"module",source:s.get(u),shortCircuit:true}:n(u,c)}';
register('data:text/javascript,'+encodeURIComponent(load),{data:copies});
export const seals=Array.from(copies.values(),sha);

export async function fixture(){
  const {changed,visit}=await experiment();
  const {installXR}=await import(at(xr+suffix));
  assert.notEqual(changed.lib.installXR,installXR);
  const palm={...changed,lib:{...changed.lib,installXR}};
  return {prior:changed,palm,visit};
}

// This is an A/B on top of the shelf trial, NOT installed vs trial.
// Keep every assertion in the original restart, support and drop tests.
export async function side(f,p,which,observe=()=>{}){
  assert(['prior','palm'].includes(which));
  const q={...p,support:true},m=monitor();
  const test=watch(q,true,(ctx,trial,obj)=>{
    m.inspect(ctx,trial,obj);observe(ctx,obj,which);
  });
  const r=await f.visit(f[which],q,test.inspect);
  const {trace,...motion}=test.finish(r);
  const {run,controls,report,writes,title,stop,flight,impact}=r;
  const same={run,controls,report,writes,title,stop,flight,impact,...motion};
  eq([controls,p.stop,p.work],[p.controls,stop,r.work]);
  return {same,trace,contacts:m.finish(true)};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [hand,key,where,which]=process.argv.slice(2);
  const p=extend(hand,key,where),r=await side(await fixture(),p,which);
  console.log('R808',which,seals,hash(r),JSON.stringify(r));
}
