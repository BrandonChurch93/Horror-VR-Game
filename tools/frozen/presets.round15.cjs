// The settings compared in Round 15.
// RULES holds for every setting: no fault ever shortens the warning music (tested in old/warn.jsonl: deaths with under
// 2 s of warning fell from 8% to 0.9% for the average player while wins stayed within 1.5 points).
const { merge } = require('./sim.round15.cjs');
const RULES = { noise: { maskMusic: 1, paMusic: 1 }, wakeClear: 20 };   // and none of them wakes within 20 m of you (old/ and probe2.js: every under-2-s catch at the easy setting was a wake-up beside the player)
const KNOBS = {
  easy:     { music: 18, solo: 1.0, pressure: 0.15, wakes: [60, 300, 540], listener: { hearRun: 20, investigate: 2.4 }, statue: { chase: 3.0 } },
  balanced: { music: 16, solo: 0.75, pressure: 0.25, wakes: [30, 270, 510], listener: { hearRun: 20 } },
  hard:     {},                                                       // the numbers I started from
  brutal:   { music: 12, pressure: 0.5, wakes: [0, 150, 300] },
};
const PRE = {}; for (const k of Object.keys(KNOBS)) PRE[k] = merge(RULES, KNOBS[k]);
module.exports = PRE; module.exports.RULES = RULES; module.exports.KNOBS = KNOBS;
Object.defineProperty(module.exports, 'RULES', { enumerable: false }); Object.defineProperty(module.exports, 'KNOBS', { enumerable: false });
