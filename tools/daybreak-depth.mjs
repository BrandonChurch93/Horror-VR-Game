// R811. Follow the mounted keys, outstanding fault and door metal
// with two unchanged eye transforms. This is depth, NOT lit contrast.
// node --max-old-space-size=3900 tools/daybreak-depth.mjs full 25140 25200 25497
// node --max-old-space-size=3900 tools/daybreak-depth.mjs late 30930 c0 c18
import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import * as T from 'three';
import {take,fixtures,verify} from './daybreak-check.mjs';
import {mark} from './crossfire-run.mjs';
import {margins,measure,short} from './crossfire-depth.mjs';
import {links,lock,transform} from './lib/redial-metal.mjs';
import {rules,hash,hz} from './lib/listener-walk.mjs';
export {fixtures};
const eq=assert.deepStrictEqual,V=(...a)=>new T.Vector3(...a);
const names=['1','5','9','enter'].map(n=>['reset_key_'+n+'@J6','J6:'+n]);
names.push(['recorder_restart@J11','J11:restart'],['recorder_lamp@J11','J11:lens']);
const signals={75:['J6',.22,1.25,23.3],85:['J11',25.365,1.25,36.186]};
const colours={'#200000':'idle','#ff2a1a':'red','#400000':'dim','#30d060':'green'};
const span=rules.stage.dawn.doors*hz;
eq([links.length,links[0],lock,span],[10,327,336,210]);
function details({pool,game,state,phase,age,p,scene}){
  const parts=new Map(names.map(([s,n])=>[pool.api.propBody(s),n]));
  eq(parts.size,names.length);
  for(const o of parts.keys())assert(o&&o.parent===pool.props.group);
  const tells=game.things.tellLight().tells,labels=[];
  const boxes=game.things.boxes.all;
  assert(boxes===scene.getObjectByName('night things: boxes'));
  const fall=phase==='dawn'&&p.win?T.MathUtils.clamp((age/span-.3)/.4,0,1)**2:0;
  const rings=new Map();
  for(const [code] of Object.values(signals)){
    const piece=state.fix.pieces[code],ring=scene.getObjectByName('ring '+code);
    assert(ring?.isMesh&&ring.geometry instanceof T.TorusGeometry);
    const target=piece.parts[piece.turn];
    eq(!!target?.ring,ring.visible);
    if(!ring.visible||!state.fix.shown)continue;
    assert(target&&piece.real&&piece.broken);
    assert(V().setFromMatrixPosition(ring.matrixWorld).distanceTo(V(...target.face))<1e-5);
    eq(ring.geometry.parameters.radius,piece.ringR);
    rings.set(ring,code+':ring');
  }
  return {
    owner(o,w,j){
      if(parts.has(o.parent))return parts.get(o.parent);
      if(rings.has(o))return rings.get(o);
      if(o!==boxes)return;
      if(links.includes(j)){
        const t=transform(j,fall);
        assert(w.elements.every((v,i)=>Math.abs(v-t.elements[i])<2e-6));
        const c=new T.Color();o.getColorAt(j,c);
        eq(c.getHexString(),j===lock?'b08d3c':'9a9aa0');
        return j===lock?'door:lock':'door:chain';
      }
      if(!Object.hasOwn(signals,j))return;
      const [code,...at]=signals[j],t=tells.find(a=>a.code===code);
      assert(V().setFromMatrixPosition(w).distanceTo(V(...at))<1e-5);
      eq(V().setFromMatrixScale(w).toArray().map(x=>+x.toFixed(6)),[.12,.05,.012]);
      const c=new T.Color();o.getColorAt(j,c);
      eq(['#'+c.getHexString(),t.colour],[t.set,t.set]);
      const colour=colours[t.set],job=game.session.night.jobs.find(q=>q.code===code);
      assert(job?job.fixedAt<0?['red','dim'].includes(colour):colour==='green':colour==='idle');
      const label=code+':'+colour;
      labels.push(label);return label;
    },
    check(have,buttons){
      eq(buttons,[...parts.values()]);eq(labels.length,2);
      for(const k of [...buttons,...labels,...rings.values(),'door:lock','office_floor',
        'lobby_floor','armour_metal','sculpture_floor'])eq(have.filter(v=>v===k).length,1,k);
      eq(have.filter(k=>k==='door:chain').length,9);
      eq(have.filter(k=>k.endsWith(':ring')).sort(),[...rings.values()].sort());
    }
  };
}
const feature=k=>/^(J6:|J11:|door:|hand: left|lamp:bulb)/.test(k);
function brief({notes:d}){
  const readings=d.marks.map(m=>Object.fromEntries(Object.entries(m.count)
    .filter(([k])=>feature(k)).map(([k,n])=>[k,[n,...m.bounds[k]]])));
  console.log('Parts',d.mark,JSON.stringify(readings));
}
export async function visit(f,key,marks,accept){
  const p=take(key),wanted=new Set(marks),frames=[],read=measure(),test=margins();
  eq(wanted.size,marks.length);
  const run=await verify(f,p,ctx=>{
    if(!wanted.delete(mark(ctx)))return;
    const r=read({...ctx,details:details(ctx)}),d=r.notes;
    for(const who of ['lamp','listener'])eq(test(ctx,who),d.marks.map(m=>{
      const {rigPlane,headPlane}=m[who];return {rigPlane,headPlane};
    }));
    const work=code=>{
      const v=ctx.state.fix.pieces[code];
      return [code,v.turn,v.pressed,v.target,v.use];
    };
    d.buttons=['J6','J11'].map(work);
    frames.push(d);accept?.(r);
    console.log('Pair',JSON.stringify([...short(d),d.buttons]));
  });
  eq([...wanted],[]);eq(frames.map(d=>d.mark),marks);
  const rays=frames.reduce((s,d)=>s+d.marks.reduce((z,m)=>z+m.rays.length,0),0);
  console.log('Depth',key,run.stamp,hash(frames),rays);
  return {stamp:run.stamp,frames,rays};
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const [key,...marks]=process.argv.slice(2);assert(key&&marks.length);
  const f=await fixtures();
  await visit(f,key,marks,brief);
}
