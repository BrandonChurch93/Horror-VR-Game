// R748. Build a private, in-memory A/B copy. Refuse a changed base.
// Keep the original body, both older probes and the input files runnable.
import assert from 'node:assert/strict';
import {readFileSync as read} from 'node:fs';
import {sha,hash} from './listener-walk.mjs';
import {cartSurface,handoff} from './setdown-deck.mjs';

const eq=assert.deepStrictEqual;
const pin={
  'src/game/body.js':'3b1e6bb3b762dc0fa6396cd193b7d53cda486a63f23d6e732c9a62f2546e8fea',
  'src/sim/night.js':'c457916ccbfeb6017194380f19eadaeafd6c6dc9c8a6433b4ba8c9e1706aff2b',
  'src/game/session.js':'a59f0b579615292a287e9ffda1d947e9fa75caf914fedc3b8f306c3338c8d0b6',
  'src/game/things.js':'c1fd6d4d63b2768ff73805740c1dc2eb633343c711ee4ee144a484616f7b3a3c',
  'src/xr/hands.js':'eebb279e08b76e55a4d8641b42d78a40c99d0a3080c03bf2f950963e4e48ea81',
  'src/xr/input.js':'40f1c0ab34ad876985d0e95f8b8734e82c26d81ab083eb03a550d7838039c0c3',
  'tools/lib/caddy-route.mjs':'24175492c391db552d681deed084e17341643a7ea1082b89f08b523f94465920',
  'tools/lib/caddy-object.mjs':'410d9ada41f8d9b27c7c42e9234f418b6fe4fa79f1710f406fdc87f0ac9e0992',
  'tools/lib/trestle-grip.mjs':'4343a64451312d4c38cd0158edb5efc266c75422b442f585cba96c2b32cd4ae6',
  'tools/lib/trestle-input.mjs':'c8822913b81c35b161619fc555efe1f3081a8b178ebee77277751b4009467452',
  'tools/lib/floor-inputs.json':'f17c500b638058482b4a6d757f20eceaab36bd7ba3772321283d534104d52fde',
  'data/props.json':'32a9b1a92456e5434f55eb9b12615f31548cb46b5d41349b74cffc6bca3646d6'
};
const raw={};
for(const [path,digest] of Object.entries(pin)){
  const file=read(path);eq(sha(file),digest,path);raw[path]=file.toString();
}
const {box,place}=JSON.parse(raw['data/props.json']).cart_fallen;
export const fallen={box,place};
const body='src/game/body.js',things='src/game/things.js',replay='tools/lib/caddy-route.mjs',model='tools/lib/trestle-grip.mjs';
function patch(path,edits){
  let text=raw[path];
  for(const [a,b,count=1] of edits){
    eq(text.split(a).length-1,count,a);
    text=text.replaceAll(a,()=>b);
  }
  return text;
}
export function source(simple=false){
  assert.equal(typeof simple,'boolean');
  return patch(body,[
    ['  function start() {',
      '  const deck = cartSurface(map, '+JSON.stringify(fallen)+', NEAR, '+simple+');\n\n  function start() {\n    deck.clear();'],
    ['m.moved = false; m.broken = false;', "m.moved = false; m.broken = false; if (m.code === 'N12') m.restSide = false;"],
    ["    if (s.phase !== 'free') {", "    if (s.phase !== 'free') {\n      deck.clear();"],
    ['s.holding = m.i; m.moved = true;', 's.holding = m.i; deck.take(m, night); m.moved = true;'],
    ['    s.held = anchor();','    s.held = anchor();\n    deck.grip(s.held);'],
    ['      s.holding = -1;', '      deck.letGo(makers[s.holding], night, flying.at(-1));\n      s.holding = -1;'],
    ['advanceFlying();','advanceFlying(night);',2],
    ['  function advanceFlying() {','  function advanceFlying(night) {'],
    ['      p.vy -= hand.gravity * BODY_DT;',
      '      const sx = p.x, sy = p.y, sz = p.z;\n      p.vy -= hand.gravity * BODY_DT;'],
    ['      const m = makers[p.i]; m.x = p.x;',
      '      const m = makers[p.i], onTop = deck.land(deck.surface(m, night), sx, sy, sz, p);\n      m.x = p.x;'],
    // Keep one exit and one existing acc.throws entry for either surface.
    ['if (p.y <= 0) { p.done = true; m.y = 0;', 'if (onTop || p.y <= 0) { p.done = true;']
  ])+'\n'+handoff.toString()+'\n'+cartSurface.toString()+'\n';
}
function shapes(){
  // Use the existing sideways slot for a load that never left the
  // tipped cart. Height now comes from the body, not the original
  // mount. Do not turn m.moved off or re-arm the walking bump.
  return patch(things,[
    ['fallen = home && !m.broken && knocked','fallen = (home || m.restSide === true) && !m.broken && knocked'],
    ['if (box && q.home && down) K.place(v.k, q.x, second.up + second.tall + v.size[0] / 2,',
      'if (box && (q.home || q.fallen) && down) K.place(v.k, q.x, (q.home ? second.up + second.tall : q.y) + v.size[0] / 2,']
  ]);
}
function route(){
  return patch(replay,[
    ['hand=\'left\',mount,observe,each','hand=\'left\',mount,observe,each,bodyFactory=makeBody'],
    ['const body=makeBody({map,nav,rules,sight,free})','const body=bodyFactory({map,nav,rules,sight,free})'],
    ['assert(source.last.throw&&o.air&&b.held);','assert(source.last.throw&&b.held);'],
    ['if(air&&!o.air){eq([o.y,o.broken,b.holding],[0,false,-1]);',
      'if((air||was===i&&b.holding<0)&&!o.air){eq([o.broken,b.holding],[false,-1]);']
  ]);
}
function drawing(){
  // Delete the R747 placement override outright. After release no
  // translation, quaternion, offer or air-state override can survive.
  const a='        // A zero-speed release',b='      }else{\n        home=null;';
  const original=raw[model];
  const start=original.indexOf(a),end=original.indexOf(b,start);assert(start>=0&&end>start);
  const code=patch(model,[
    [original.slice(start,end),[
      '        released=lowGrip&&o.air;lowGrip=false;carrying=null;',
      '      }',
      '      if(!o.air){',
      '        const supported=o.moved&&Math.abs(o.y-state.deck)<1e-6;',
      '        home={...at(mesh),origin:V(o.x,0,o.z),top:!o.moved||supported?state.deck:0};',
      '        open();',
      "        if(supported)state.mode='on deck';",
      ''
    ].join('\n')],
    [',placed,last,',','],['home=carrying=placed=last=null','home=carrying=null'],
    ['placed=null;carrying=null;','carrying=null;'],['!==i&&!placed','!==i'],['===i||!!placed','===i'],
    ['smooth(c.travel,0,Math.min(.48,c.bias.length()+.15))','handoff(c.travel,c.bias.length())'],
    ['previous=held;last=held?{...at(mesh),raw:raw.clone()}:null;','previous=held;']
  ]);
  assert(!code.includes('placed')&&!code.includes('early support'));
  return code+'\n'+handoff.toString()+'\n';
}
// Resolve imports in each copy relative to its original file. No global
// loader hook and no replacement on disk. Never modify the original scene.
async function load(path,code){
  const url=new URL('../../'+path,import.meta.url);
  const resolved=code.replace(/( from |import\()'([^']+)'/g,(_,before,id)=>
    before+JSON.stringify(id.startsWith('.')?new URL(id,url).href:import.meta.resolve(id)));
  const module='data:text/javascript;base64,'+Buffer.from(resolved).toString('base64');
  try{return await import(module);}
  catch(e){throw new Error(path+': '+e.message.slice(0,180));}
}
// Call after prepare() has loaded the room and enabled its JSON imports.
// simple is only the earlier point-contact test, for reproducible A/B.
export async function copy({simple=false}={}){
  const code=source(simple),fixture=route(),appearance=drawing(),slots=shapes();
  const {makeBody}=await load(body,code),{run}=await load(replay,fixture),{mount}=await load(model,appearance);
  const {buildThings}=await load(things,slots);
  const identity={pins:hash(pin),body:sha(code),fixture:sha(fixture),appearance:sha(appearance),slots:sha(slots)};
  return {identity,makeBody,mount,run:(pool,rows,opts)=>run({...pool,api:{...pool.api,buildThings}},rows,
    {...opts,bodyFactory:makeBody})};
}
