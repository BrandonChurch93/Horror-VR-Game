// R807. A shelf is not a floor and a placement is not a distraction.
// Load separate modules for the experiment. Do not replace the report
// drawing (R806), the session, the controller sampler or the room.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {register} from 'node:module';
import {pathToFileURL} from 'node:url';
import {lab} from './lib/matins-room.mjs';
import {map,sha} from './lib/listener-walk.mjs';
import {replay} from './mug-relay.mjs';

const eq=assert.deepStrictEqual,at=p=>new URL(p,import.meta.url).href;
const tag='?r807rest',sources=new Map();
const seal={
  '../src/game/game.js':'4024d1b3245f5c84e761f9eba6fe801cc71dc51f328f933db5d0d69521275488',
  '../src/game/body.js':'3b1e6bb3b762dc0fa6396cd193b7d53cda486a63f23d6e732c9a62f2546e8fea',
  '../src/game/things.js':'c1fd6d4d63b2768ff73805740c1dc2eb633343c711ee4ee144a484616f7b3a3c',
  '../src/xr/index.js':'47302b8df83a0420db03ef493ac1a876dd6d9f26a5b24e1a89bfb76ffbaba569',
  '../src/xr/hands.js':'eebb279e08b76e55a4d8641b42d78a40c99d0a3080c03bf2f950963e4e48ea81',
  './mug-relay.mjs':'0a28224bcd4c1b392b5137a497b5969dd386ac794fbeba5478cb985c08d68b7f'
};
const [game,body,things,xr,hands,file]=Object.keys(seal);
function change(path,...edits){
  let code=readFileSync(new URL(path,import.meta.url),'utf8');
  eq(sha(code),seal[path],path);
  for(const [a,b] of edits){
    eq(code.split(a).length,2,a);code=code.replace(a,()=>b);
  }
  sources.set(at(path+tag),code);
}
const redirect=name=>["from './"+name+".js'","from './"+name+".js"+tag+"'"];
change(game,redirect('body'),redirect('things'));
change(xr,redirect('hands'));
const foot='return [h[0], Math.max(h[1] - tall, s.floor !== null ? XR.hide.handFloor : 0), h[2]];';
change(hands,[foot,`const y = Math.max(h[1] - tall, s.floor !== null ? XR.hide.handFloor : 0);
    // Same footAt for sample and drawing. Never move the controller,
    // move a grip up from below the board or slide sideways to the shelf.
    const top = body.cupTop(i, h[0], h[2]);
    return [h[0], top !== null && h[1] >= top && y < top - 1e-6 ? top : y, h[2]];`]);
const advance='function advanceFlying() {';
const swing='if (wl > 1e-6) { const v = Math.min(hand.throwMax, Math.max(0, i.throw.speed ?? hand.throw)) / wl;';
const fall='p.y += p.vy * BODY_DT;';
change(body,
  [advance,`// Only a whole 55 mm radius foot on the rectangular oak cap.
  // Not a support for other things, partial overhangs or side hits.
  const shelf = map.furn.find(o => o.id === 'kettle' && o.room === 'office' && o.shape === 'rect');
  function cupTop(i, x, z) {
    if (!shelf || makers[i]?.code !== 'N31') return null;
    const r = .055;
    return x >= shelf.x0+r && x <= shelf.x1-r && z >= shelf.y0+r && z <= shelf.y1-r ? shelf.h : null;
  }
  function advanceFlying() {`],
  ['return { state: s, start, step, human, view, put, switches,',
   'return { state: s, start, step, human, view, put, cupTop, switches,'],
  [swing,`const solid = s.held && cupTop(s.holding, from[0], from[2]);
      if (solid != null && Math.abs(from[1] - solid) <= NEAR && wl > 1e-6 && i.throw.speed === 0) {
        // The ordinary grab set moved. Do not put it back at home,
        // start a flight, break it or offer the rules a loud landing.
        const m = makers[s.holding]; m.x = from[0]; m.y = solid; m.z = from[2];
      } else `+swing],
  ['p.vy -= hand.gravity * BODY_DT;','const ox = p.x, oz = p.z; p.vy -= hand.gravity * BODY_DT;'],
  [fall,`const oy = p.y;
      ${fall}
      if (shelf && makers[p.i].code === 'N31' && p.y < oy && oy >= shelf.h - NEAR && p.y <= shelf.h) {
        // Test at contact, not at either end of a fast or glancing step.
        const f = Math.max(0, (oy - shelf.h) / (oy - p.y));
        const x = ox + (p.x - ox) * f, z = oz + (p.z - oz) * f;
        const top = cupTop(p.i, x, z);
        if (top !== null) {
          const m = makers[p.i]; m.x = x; m.y = top; m.z = z; m.broken = true;
          p.done = true; acc.throws.push({ i:p.i, x, y:z }); continue;
        }
      }`]);
change(things,['low = q.home ? v.low : 0;', "low = q.home ? v.low : v.code === 'N31' && q.broken ? q.y : 0;"]);

// Keep the complete first visit, report and Settings assertions. Only
// expand the second-night input vocabulary and its expected outcomes.
// Replay the exact same tape with the normal and experimental modules.
change(file,
  ["const full=label==='take'||label==='hold';",
   "const full=label==='take'||label==='hold'||p.support && i>=p.again && i<p.let;"],
  ["[label==='take',label==='let'],label);",
   "[label==='take'||(p.support&&i===p.again),label==='let'||(p.support&&i===p.let)],label);"],
  ["eq([...drops,fall],[210,212,221,246]);",`eq(drops,[210,212,221]);
    if(p.support){
      assert(fall>=p.let && fall<p.next.length);
      eq(land.length,1);
    }else eq(fall,246);`],
  ['pickup:[...drops,fall,land[0][0]],restart:', 'second,after,pickup:[...drops,fall,land[0][0]],restart:']);
const hook='let src;export function initialize(s){src=s}export function load(u,c,n){return src.has(u)?{format:"module",shortCircuit:true,source:src.get(u)}:n(u,c)}';
register('data:text/javascript,'+encodeURIComponent(hook),{data:sources});

export async function experiment(){
  const stock=await lab();
  const [{makeGame},{installXR},{replay:visit},{makeBody}]=await Promise.all([game,xr,file,body].map(p=>import(at(p+tag))));
  for(const [a,b] of [[makeGame,stock.lib.makeGame],[installXR,stock.lib.installXR],[visit,replay]])assert.notEqual(a,b);
  return {stock,changed:{...stock,lib:{...stock.lib,makeGame,installXR}},visit,makeBody};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const {makeBody}=await experiment();
  const {nav,world,rules}=await import('./lib/listener-walk.mjs');
  const b=makeBody({map,nav,rules,sight:world.sight,free:new Uint8Array(readFileSync('data/free.u8'))});
  eq(b.makers[30].code,'N31');
  const {x0,x1,y0:z0,y1:z1,h}=map.furn.find(q=>q.id==='kettle');
  for(const [x,z] of [[x0,39.5],[x1,39.5],[25,z0],[25,z1]]){
    const dx=Math.sign(25-x),dz=Math.sign(39.5-z);
    for(const r of [-.12,0,.05499,.05501,.1]){
      eq(b.cupTop(30,x+r*dx,z+r*dz),r>.055?h:null);
      eq(b.cupTop(29,x+r*dx,z+r*dz),null);
    }
  }
  console.log('Shelf module seals and 40 footprint checks OK',...Array.from(sources.values(),sha));
}
