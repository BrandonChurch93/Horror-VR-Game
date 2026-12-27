// R786. Select the movable part by H23 *and* the measured exterior grip.
// Keep the room, the inside exit, the other 22 sites, the catch and the
// player inputs untouched. The old closed body still stands behind it.
import assert from 'node:assert/strict';
import {source,load} from './soffit-room.mjs';
import {hash} from './listener-walk.mjs';
import {prepare} from './tins-route.mjs';
import {target,forward} from './stile-pull.mjs';
import {grip} from './bin-route.mjs';

export async function bench(){
  const stock=await prepare('N29',true,{rest:true});
  const file=source('../../src/xr/way.js','417b16a44536211a57c03baea7fced065932ba934da1793d31a2bab8506db349');
  let text=file.text;
  const change=(was,proposed)=>{
    assert.equal(text.split(was).length,2,was);
    text=text.replace(was,proposed);
  };
  // Use the same look-out transform, step() and frame() as the player.
  // at() remains the single moving point, including during return.
  change('function makeWay({ scene, game, lookOut, opening })',
    'function makeWay({ scene, game, lookOut, opening, design })');
  change('group.add(panel, bar, inner);',
    'group.add(panel, bar, inner); const pull = fittings(group, bar, panel, design);');
  change('const g = gripOf(h);',[
    'const recorded = gripOf(h);',
    '      const raised = h.code === "H23" && recorded?.every((p,i) => p === old[i]);',
    '      const g = raised ? (design === "long" ? forward : target) : recorded;'
  ].join('\n'));
  change('...(kind === \'shut\' ? hingeOf(mid, [lx * sd, lz * sd]) : null),',
    '...(kind === \'shut\' ? hingeOf(mid, [lx * sd, lz * sd]) : null), raised, guide: 0,');
  change('const k = c.wide * (1 - Math.cos', 'const k = (c.raised ? c.guide : 1) * c.wide * (1 - Math.cos');
  change('if (far3(hand, at(c, d)) > W.hold) {',[
    'const prior = c.guide;',
    '    if (c.raised) c.guide = fraction(c,d,hand);',
    '    if (far3(hand, at(c, d)) > W.hold) { if (c.raised) c.guide = prior;'
  ].join('\n'));
  change('panel.visible = bar.visible = inner.visible = false; shown = null;',
    'panel.visible = bar.visible = inner.visible = false; shown = null; pull.reset();');
  change('panel.geometry = box;', 'panel.geometry = box; if (c.raised) { pull.place(p); return; }');
  text+="\nimport {fittings, fraction, target, forward} from '../../tools/lib/stile-pull.mjs';\nconst old = "+JSON.stringify(grip)+";\n";
  const {makeWay}=await load({...file,text});
  assert.notEqual(stock.api.makeWay,makeWay);
  const build=design=>({...stock,api:{...stock.api,makeWay:options=>makeWay({...options,design})}});
  return {stock,twin:build('twin'),trial:build('latch'),long:build('long'),change:hash([text,target,forward])};
}
