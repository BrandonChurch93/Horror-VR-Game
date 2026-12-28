// The quality clock (kit/shared/quality-bar.md rules 5 to 10). Usage:
//   node tools/clock.cjs                 tick and print
//   node tools/clock.cjs begin <unit>    quality work starts on a unit
//   node tools/clock.cjs end             quality work stops
//   node tools/clock.cjs count <minutes> <from ISO time> <unit>   quality work that was done before the tool was told (logged with its true start)
//   node tools/clock.cjs status          a status was just delivered
//   node tools/clock.cjs builddone       the build work is finished (frees the second half of the hours)
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), file = path.join(root, 'kit/CLOCK.json');
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'config/showcase.json'), 'utf8'));
const c = JSON.parse(fs.readFileSync(file, 'utf8')), q = c.quality;
const now = new Date(), iso = now.toISOString(), CAP_MIN = 50; // one run never counts for more than this
const mt = d => new Date(d).toLocaleString('en-US', { timeZone: cfg.status.timezone, month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + ' MT';
const accrue = () => { if (!q.segment) return 0; const from = new Date(q.segment.lastTickAt || q.segment.startedAt); const min = Math.max(0, Math.min(CAP_MIN, (now - from) / 60000)); q.usedHours = +(q.usedHours + min / 60).toFixed(3); q.segment.lastTickAt = iso; return min; };
const cmd = process.argv[2] || 'tick', arg = process.argv.slice(3).join(' ');
if (cmd === 'begin') { accrue(); if (!q.startedAt) q.startedAt = iso; q.segment = { unit: arg || 'unnamed', startedAt: iso, lastTickAt: iso }; q.running = true; c.log.push({ at: iso, event: 'begin', unit: arg }); }
else if (cmd === 'end') { const m = accrue(); c.log.push({ at: iso, event: 'end', unit: q.segment && q.segment.unit, minutes: +m.toFixed(1), usedHours: q.usedHours }); q.segment = null; q.running = false; }
else if (cmd === 'count') { const [min, from, ...u] = process.argv.slice(3); const m = +min, t = Date.parse(from);
  if (!(m > 0) || m > CAP_MIN || isNaN(t) || t > now) { console.error('count <minutes, at most ' + CAP_MIN + '> <from ISO time, not in the future> <unit>'); process.exit(1); }
  const fromIso = new Date(t).toISOString(); if (!q.startedAt) q.startedAt = fromIso;
  q.usedHours = +(q.usedHours + m / 60).toFixed(3); c.log.push({ at: iso, event: 'count', unit: u.join(' '), from: fromIso, minutes: m, usedHours: q.usedHours }); }
else if (cmd === 'status') { accrue(); c.lastStatusAt = iso; }
else if (cmd === 'builddone') { q.buildTeamDone = true; c.log.push({ at: iso, event: 'builddone' }); }
else accrue();
c.lastTickAt = iso; if (c.log.length > 400) c.log = c.log.slice(-400);
fs.writeFileSync(file, JSON.stringify(c, null, 2) + '\n');
const total = q.hours == null ? null : q.hours + (q.added || []).reduce((a, b) => a + (b.hours || 0), 0);
const lines = [];
if (total == null) lines.push('Quality clock: no hours picked yet. It cannot start.');
else {
  const left = Math.max(0, total - q.usedHours), half = total / 2;
  lines.push(`Quality clock: ${total} hours (picked ${q.pickedOn}). Used ${q.usedHours.toFixed(1)}, left ${left.toFixed(1)}.`);
  if (!q.startedAt) lines.push('Not started: it starts when the first unit has no stand-in left.');
  else lines.push(q.running ? `Running on: ${q.segment.unit}.` : 'Not running now.');
  if (!q.buildTeamDone) lines.push(`Before the build work is finished at most ${half} hours may be used: ${Math.max(0, half - q.usedHours).toFixed(1)} of those are left.`);
  if (left <= 0) lines.push('HOURS USED UP. At 7 or more: quality work is done. Below 7: run the quality check (quality-bar rules 18 to 27).');
}
let S = null; try { S = JSON.parse(fs.readFileSync(path.join(root, 'kit/SCORES.json'), 'utf8')).units; } catch (e) {}
if (S) { const ids = Object.keys(S), scored = ids.filter(k => typeof S[k].score === 'number'); if (!scored.length) lines.push(`Project score: none yet (0 of ${ids.length} units scored).`); else { const low = scored.reduce((a, b) => S[a].score <= S[b].score ? a : b); lines.push(`Project score: ${S[low].score} (the lowest scored unit: ${low}). ${scored.length} of ${ids.length} units scored; an unscored unit is not a pass.`); } }
lines.push(c.lastStatusAt ? `Last status: ${mt(c.lastStatusAt)}, ${Math.round((now - new Date(c.lastStatusAt)) / 60000)} minutes ago.` : 'Last status: none recorded.');
lines.push(`Now: ${mt(now)}.`);
console.log(lines.join('\n'));
