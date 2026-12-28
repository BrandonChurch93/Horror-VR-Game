import { BASE, merge } from '../sim/night.js';
import { PRE } from '../sim/presets.js';
import { WORDS } from './input.js';

// The tuning panel: hidden until the ` key (or ?tune=1). It shows the Round 15 knobs (wake times, music distance, speeds, hearing
// and sight) with the Easy, Balanced and Hard presets and the "first night" switch, changes them while the night runs, and saves a
// log of the night to send back. Every change is written in the log with the step it was made at, so the night can be replayed.
const KNOBS = [
  ['Wakes', [['wakes.0', 'First wake (seconds into the night)'], ['wakes.1', 'Second wake'], ['wakes.2', 'Third wake']]],
  ['Music', [['music', 'Warning music starts this near (m, walking distance)'], ['sting', 'Hunt sting heard this far (m, walking distance)']]],
  ['Your speeds (m/s)', [['player.sneak', 'Sneak'], ['player.walk', 'Walk'], ['player.run', 'Run']]],
  ['Their speeds (m/s)', [['statue.patrol', 'Statue, patrol'], ['statue.chase', 'Statue, chase'], ['lamp.patrol', 'Lamplighter, patrol'], ['lamp.chase', 'Lamplighter, chase'],
    ['listener.patrol', 'Listener, patrol'], ['listener.investigate', 'Listener, to a sound'], ['listener.charge', 'Listener, charge']]],
  ['Hearing (m)', [['listener.hearSneak', 'Hears a sneak'], ['listener.hearWalk', 'Hears a walk'], ['listener.hearRun', 'Hears a run']]],
  ['Sight (m)', [['statue.seeDark', 'Statue sees you in the dark'], ['statue.seeLit', 'Statue sees you in light'], ['lamp.lampR', 'Lamplighter: its lamp shows you'],
    ['lamp.seeFlash', 'Lamplighter sees your flashlight'], ['lamp.seeTablet', 'Lamplighter sees your tablet'], ['flash.range', 'Your flashlight holds the Statue']]],
  ['Turn-taking', [['solo', 'The others turn away while one hunts (chance, 0 to 1)'], ['pressure', 'Drawn to you on patrol (0 to 1)']]],
];
const get = (o, path) => path.split('.').reduce((a, k) => a?.[k], o);
function put(o, path, v) { const ks = path.split('.'), last = ks.pop(); let a = o; for (const k of ks) a = a[k]; a[last] = v; }

// c: { live (the numbers in force), base (config/rules.json as shipped), show, project, commit, seed, session (getter), night (getter) }
export function buildTuning(c) {
  const el = (tag, css, text = '') => { const e = document.createElement(tag); e.style.cssText = css; e.textContent = text; return e; };
  const panel = el('div', 'position:fixed;right:10px;top:10px;bottom:10px;width:360px;overflow:auto;padding:10px 12px;background:rgba(8,8,10,.92);border:1px solid #444;color:#d8d2c4;font:12px/1.4 system-ui,sans-serif;z-index:5');
  panel.id = 'tuning'; panel.style.display = c.show ? 'block' : 'none';
  const title = el('div', 'font-weight:600;font-size:14px;margin-bottom:6px', WORDS.keys.tune);          // names the key of whatever fills the intent (R23, R46): source() below
  panel.append(title);
  const fields = {}, changes = [], late = c.live.stage.firstNight;
  let preset = 'balanced', firstNight = false, record = null;
  const presetOf = (k) => merge(BASE, PRE[k]);
  const stepNow = () => (c.session && !c.session.over ? c.session.night.step : -1);

  // one number: into the numbers for the next night, and into the night that is running
  function apply(path, v, why = 'by hand') {
    put(c.live, path, v);
    const s = c.session;
    if (s && !s.over) {
      put(s.cfg, path, v);
      if (path.startsWith('wakes.')) { const k = Number(path.slice(6)), who = s.night.C[s.night.order[k]]; if (!who.awake) who.wakeAt = v; }
    }
    changes.push({ night: c.night, step: stepNow(), path, value: v, why });
    if (fields[path]) fields[path].value = String(v);
    // a number of the panel set by hand, at the page's field or through game.tuning.apply (the headset's board, R78): no preset is in force any more
    if (why === 'by hand' && fields[path]) { preset = 'by hand'; mark(); }
  }
  function usePreset(k) {
    const p = presetOf(k); preset = k;
    for (const [, rows] of KNOBS) for (const [path] of rows) { const v = get(p, path) + (firstNight && (path === 'wakes.1' || path === 'wakes.2') ? late : 0); if (get(c.live, path) !== v) apply(path, v, 'preset ' + k); }
    mark();
  }
  const row = el('div', 'display:flex;gap:6px;margin:6px 0');
  const buttons = {};
  const PRESETS = [['easy', 'Easy'], ['balanced', 'Balanced'], ['hard', 'Hard']];
  // the panel's own words, kept here so that the page and the headset's board show the same ones (R77)
  const SAYS = { firstNight: 'First night: the second and third wake come a minute later', hideTurn: 'Turn to the way out on hiding', hideLightOff: 'Flashlight off once hidden',
    save: 'Save this night\'s log', note: 'The log holds the seed, the settings, every change made here, what happened and what you did, step by step.' };
  for (const [k, label] of PRESETS) { const b = el('button', 'flex:1;padding:4px;background:#222;color:inherit;border:1px solid #555;cursor:pointer', label); b.onclick = () => usePreset(k); buttons[k] = b; row.append(b); }
  panel.append(row);
  const mark = () => { for (const k of Object.keys(buttons)) buttons[k].style.borderColor = k === preset ? '#e6c79a' : '#555'; };
  const fn = el('label', 'display:block;margin:6px 0'); const fb = document.createElement('input'); fb.type = 'checkbox';
  fb.onchange = () => { const d = fb.checked ? late : -late; firstNight = fb.checked; for (const p of ['wakes.1', 'wakes.2']) apply(p, get(c.live, p) + d, 'first night'); };
  const setFirstNight = (on) => { if (!!on !== fb.checked) { fb.checked = !!on; fb.onchange(); } return fb.checked; };
  fn.append(fb, ' ' + SAYS.firstNight); panel.append(fn);
  // one switch that is not a rule (R66): on getting into a hiding spot the view is turned to the spot's way out. The page and the headset read it.
  const hn = el('label', 'display:block;margin:6px 0'); const hb = document.createElement('input'); hb.type = 'checkbox'; hb.checked = c.live.stage.hide.turn !== false;
  hb.onchange = () => apply('stage.hide.turn', hb.checked, 'hiding switch');
  const setHideTurn = (on) => { if (!!on !== hb.checked) { hb.checked = !!on; hb.onchange(); } return hb.checked; };
  hn.append(hb, ' ' + SAYS.hideTurn); panel.append(hn);
  // and one more of the same kind: once in a hiding spot the flashlight is switched off (F switches it on again, at the player's own risk)
  const ln = el('label', 'display:block;margin:6px 0'); const lb = document.createElement('input'); lb.type = 'checkbox'; lb.checked = c.live.stage.hide.lightOff !== false;
  lb.onchange = () => apply('stage.hide.lightOff', lb.checked, 'hiding switch');
  const setHideLightOff = (on) => { if (!!on !== lb.checked) { lb.checked = !!on; lb.onchange(); } return lb.checked; };
  ln.append(lb, ' ' + SAYS.hideLightOff); panel.append(ln);
  for (const [head, rows] of KNOBS) {
    panel.append(el('div', 'margin-top:8px;color:#e6c79a', head));
    for (const [path, label] of rows) {
      const r = el('label', 'display:flex;justify-content:space-between;gap:8px;margin:2px 0'); r.append(el('span', '', label));
      const i = document.createElement('input'); i.type = 'number'; i.step = 'any'; i.value = String(get(c.live, path)); i.style.cssText = 'width:64px;background:#111;color:inherit;border:1px solid #555';
      i.onchange = () => { const v = Number(i.value); if (Number.isFinite(v)) apply(path, v); else i.value = String(get(c.live, path)); };
      i.onkeydown = (e) => e.stopPropagation();
      fields[path] = i; r.append(i); panel.append(r);
    }
  }
  const save = el('button', 'margin-top:10px;width:100%;padding:6px;background:#222;color:inherit;border:1px solid #555;cursor:pointer', SAYS.save);
  const note = el('div', 'margin-top:6px;color:#9a958a', SAYS.note);
  panel.append(save, note);
  document.body.append(panel); mark();
  // ` shows and hides it. Showing it gives the mouse back to the page so the panel can be clicked; a click on the view takes it again.
  addEventListener('keydown', (e) => { if (e.code !== 'Backquote') return; const show = panel.style.display === 'none'; panel.style.display = show ? 'block' : 'none'; if (show && document.pointerLockElement) document.exitPointerLock?.(); });

  // the log of the night in play, or of the last one finished
  function log() {
    const s = c.session; if (!s || !record) return null;
    const M = s.night.result;
    return { project: c.project, commit: c.commit, night: record.night, seed: s.seed, player: s.brain ?? 'a person', preset, firstNight, settingsAtStart: record.settings,
      changes: changes.slice(record.firstChange).filter((x) => x.step >= 0), over: s.over, line: record.line,
      result: s.over ? { win: M.win, reason: M.reason, caughtBy: M.caughtBy, endT: M.endT, jobs: M.jobs, jobsFixed: M.jobsFixed, faultsAtEnd: M.faultsAtEnd, order: M.order, shut: M.shut, hides: M.hides, bumps: M.bumps, lightsOn: M.lightsOn, chases: M.chases, closeCalls: M.closeCalls } : null,
      story: s.story, inputs: s.inputs };
  }
  // saves the log as the button does (the page's button and the headset's board, R77); gives back the line under the button
  function saveLog() {
    const l = log(); if (!l) { note.textContent = 'No night to save yet.'; return note.textContent; }
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(l)], { type: 'application/json' }));
    a.download = `${c.project} - night ${l.night} - seed ${l.seed}.json`; a.click(); URL.revokeObjectURL(a.href);
    note.textContent = `Saved: ${a.download}`;
    return note.textContent;
  }
  save.onclick = saveLog;
  return {
    panel, log, apply, usePreset, setFirstNight, setHideTurn, setHideLightOff, save: saveLog,
    // what the panel shows, without the page: its title, the presets and the one in force, the first-night switch, and every number in its groups;
    // and its own words (R77): presetLabels by preset, says.firstNight, says.hideTurn, says.hideLightOff, says.save (the button), note (the line under it, as it reads now)
    rows: () => ({ title: title.textContent, presets: Object.keys(buttons), presetLabels: Object.fromEntries(PRESETS), says: { firstNight: SAYS.firstNight, hideTurn: SAYS.hideTurn, hideLightOff: SAYS.hideLightOff, save: SAYS.save }, note: note.textContent, preset, firstNight, hideTurn: c.live.stage.hide.turn !== false, hideLightOff: c.live.stage.hide.lightOff !== false, shown: panel.style.display !== 'none',
      groups: KNOBS.map(([head, rows]) => ({ head, rows: rows.map(([path, label]) => ({ path, label, value: get(c.live, path) })) })) }),
    show(on = true) { panel.style.display = on ? 'block' : 'none'; return on; },
    source(words) { title.textContent = words?.tune ?? 'Tuning'; },
    opened(session, night) { record = { night, firstChange: changes.length, settings: structuredClone(session.cfg), line: '' }; },
    closed(session, night, line) { if (record) record.line = line; },
  };
}
